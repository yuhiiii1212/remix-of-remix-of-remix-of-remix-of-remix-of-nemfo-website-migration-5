import { describe, expect, it } from "vitest";
import { busesNeeded, packageTotal, planTotals, type TravelPlan } from "./travel-plan-cost";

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
