import { describe, expect, it } from "vitest";
import { busesNeeded, packageContents, packageTotal, planTotals, type TravelPlan } from "./travel-plan-cost";
import { findTravelPlan } from "./travel-plan-access.server";

describe("travel plan totals", () => {
  it("150 pax needs 3 regular 59-seat buses and 4 legrest 40-seat buses", () => {
    expect(busesNeeded(150, 59)).toBe(3);
    expect(busesNeeded(150, 40)).toBe(4);
  });
  it("adds bus cost only to bus options and applies the fee", () => {
    const plan = { pax: 10, feePercent: 10, costs: [{ item: "a", detail: "", qty: 10, unit: "pax", price: 100 }],
      buses: [{ id: "b", name: "Bus", capacity: 59, buses: 1, pricePerBusPerDay: 500, days: 2 }] } as unknown as TravelPlan;
    const [noBus, bus] = planTotals(plan);
    expect(noBus?.total).toBe(1100);
    expect(bus?.total).toBe(2200);
    expect(bus?.perPax).toBe(220);
  });
  it("package adds its bus and extras", () => {
    const plan = { pax: 10, feePercent: 10, costs: [{ item: "a", detail: "", qty: 10, unit: "pax", price: 100 }],
      buses: [{ id: "b", name: "Bus", capacity: 59, buses: 1, pricePerBusPerDay: 500, days: 2 }] } as unknown as TravelPlan;
    const pkg = { id: "p", name: "", tagline: "", busId: "b", perks: [], extras: [{ item: "x", detail: "", qty: 1, unit: "", price: 1000 }] };
    expect(packageTotal(plan, pkg).total).toBe(3300);
    expect(packageTotal(plan, { ...pkg, busId: null, extras: [] }).total).toBe(1100);
  });
});

describe("package inclusions follow their priced scope", () => {
  const plan = findTravelPlan("171819");
  it.each(["hemat", "nyaman", "premium"])("%s includes exactly its base and extra priced lines", id => {
    if (!plan) throw new Error("Missing travel plan");
    const pkg = plan.packages.find(p => p.id === id);
    if (!pkg) throw new Error("Missing package");
    const contents = packageContents(plan, pkg);
    expect(contents.included).toEqual([...plan.costs, ...pkg.extras]);
    const subtotal = contents.included.reduce((sum, line) => sum + line.qty * line.price, 0)
      + (contents.bus ? contents.bus.buses * contents.bus.days * contents.bus.pricePerBusPerDay : 0);
    expect(packageTotal(plan, pkg).total).toBe(Math.round(subtotal * 1.1));
  });
  it("keeps transport and documentation differences explicit", () => {
    if (!plan) throw new Error("Missing travel plan");
    const [hemat, nyaman, premium] = plan.packages;
    if (!hemat || !nyaman || !premium) throw new Error("Missing tiers");
    expect(packageContents(plan, hemat).bus).toBeNull();
    expect(packageContents(plan, nyaman).bus?.buses).toBe(3);
    expect(packageContents(plan, premium).bus?.buses).toBe(4);
    expect(packageContents(plan, hemat).included.some(line => line.item.startsWith("Dokumentasi"))).toBe(false);
    expect(packageContents(plan, nyaman).included.find(line => line.item === "Dokumentasi foto")?.price).toBe(4_500_000);
    expect(packageContents(plan, premium).included.find(line => line.item === "Dokumentasi foto & video")?.price).toBe(9_000_000);
    expect(packageContents(plan, premium).excluded).toEqual([]);
  });
});
