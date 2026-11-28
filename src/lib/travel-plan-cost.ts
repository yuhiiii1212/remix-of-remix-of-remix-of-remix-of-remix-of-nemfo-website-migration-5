/** Shared, browser-safe shapes and math for locked client travel plans. */
export type CostLine = { item: string; detail: string; qty: number; unit: string; price: number };
export type BusOption = { id: string; name: string; capacity: number; buses: number; pricePerBusPerDay: number; days: number };
export type TravelPackage = { id: string; name: string; tagline: string; busId: string | null; recommended?: boolean; extras: CostLine[]; perks: string[] };
export type TravelBonus = { id: string; title: string; description: string; detail: string };
export type PlanOption = { id: string; name: string; description: string };
export type TravelPlan = {
  client: string; title: string; dates: string; pax: number; status: string;
  itinerary: { day: string; items: string[] }[];
  rooms: string; extraActivities: string[]; souvenir: string;
  concepts: { name: string; mood: string; description: string; highlights: string[] }[]; packages: TravelPackage[]; advantages: string[];
  bonus?: TravelBonus[];
  entertainment?: PlanOption[];
  mcOptions?: PlanOption[];
  costs: CostLine[]; feePercent: number; buses: BusOption[]; notes: string[];
};

export const lineTotal = (l: CostLine) => l.qty * l.price;
export const busesNeeded = (pax: number, capacity: number) => Math.ceil(pax / capacity);
export const busTotal = (b: BusOption) => b.buses * b.pricePerBusPerDay * b.days;

/** Read inclusion details from the same priced lines used by packageTotal. */
export function packageContents(plan: TravelPlan, pkg: TravelPackage) {
  const bus = plan.buses.find(b => b.id === pkg.busId);
  const included = [...plan.costs, ...pkg.extras];
  const hasDocumentation = pkg.extras.some(line => line.item.startsWith("Dokumentasi"));
  const otherExtras = Array.from(new Map(plan.packages.flatMap(p => p.extras).map(line => [line.item, line])).values());
  const excluded = otherExtras.filter(line => !pkg.extras.some(extra => extra.item === line.item)
    && !(hasDocumentation && line.item.startsWith("Dokumentasi")));
  return { included, excluded, bus: bus ?? null };
}

/** Total without bus, and with each bus option; EO fee applies to every subtotal. */
export function planTotals(plan: TravelPlan) {
  const withFee = (n: number) => Math.round(n * (1 + plan.feePercent / 100));
  const base = plan.costs.reduce((s, l) => s + lineTotal(l), 0);
  const options = [{ id: "tanpa-bus", label: "Tanpa bus", subtotal: base }, ...plan.buses.map(b => ({ id: b.id, label: `Dengan ${b.name}`, subtotal: base + busTotal(b) }))];
  return options.map(o => ({ ...o, total: withFee(o.subtotal), perPax: Math.round(withFee(o.subtotal) / plan.pax) }));
}

/** Package total = base costs + chosen bus + package extras, plus the EO fee. */
export function packageTotal(plan: TravelPlan, pkg: TravelPackage) {
  const bus = plan.buses.find(b => b.id === pkg.busId);
  const subtotal = plan.costs.reduce((s, l) => s + lineTotal(l), 0) + (bus ? busTotal(bus) : 0) + pkg.extras.reduce((s, l) => s + lineTotal(l), 0);
  const total = Math.round(subtotal * (1 + plan.feePercent / 100));
  const base = plan.costs.reduce((s, l) => s + lineTotal(l), 0);
  return { total, perPax: Math.round(total / plan.pax), base, bus: bus ? busTotal(bus) : 0, busName: bus?.name ?? null, fee: total - subtotal };
}
