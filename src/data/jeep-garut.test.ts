import { describe, expect, it } from "vitest";
import { jeepGarut, jeepSellPrice } from "./jeep-garut";

describe("harga jual jeep", () => {
  it("selalu lebih tinggi dari harga vendor", () => {
    for (const t of [...jeepGarut.trips, ...jeepGarut.addons]) expect(jeepSellPrice(t.vendor)).toBeGreaterThan(t.vendor);
  });
  it("naik 20% lalu dibulatkan ke atas ke Rp 5.000", () => {
    expect(jeepSellPrice(170000)).toBe(205000);
    expect(jeepSellPrice(150000)).toBe(180000);
    expect(jeepSellPrice(15000)).toBe(20000);
  });
});
