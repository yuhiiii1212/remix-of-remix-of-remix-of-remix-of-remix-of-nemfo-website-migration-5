import { describe, expect, it } from "vitest";
import { findTravelPlan } from "./travel-plan-access.server";

const plan = findTravelPlan("171819");

describe("client travel plan documentation bonus", () => {
  it("offers the digital documentation link bonus", () => {
    const bonus = plan?.bonus?.find(b => b.id === "dokumentasi-digital");
    expect(bonus?.title).toContain("tautan");
    expect(bonus?.description).toContain("halaman website");
  });
  it("offers the same-day live report bonus", () => {
    const bonus = plan?.bonus?.find(b => b.id === "live-report");
    expect(bonus?.title).toContain("hari yang sama");
    expect(bonus?.description).toContain("meliput");
  });
});

describe("client travel plan entertainment and MC choices", () => {
  it("lists the four entertainment choices", () => {
    expect(plan?.entertainment?.map(o => o.name)).toEqual(["Bajidoran + penari", "Akustik", "Full band", "Dangdut"]);
  });
  it("lists five MC formations using pria and wanita", () => {
    expect(plan?.mcOptions?.map(o => o.name)).toEqual(["Pria 2", "Pria 1 + Wanita 1", "Wanita 2", "Pria 1", "Wanita 1"]);
    for (const option of plan?.mcOptions ?? []) {
      expect(option.name).not.toMatch(/cowok|cewek|perempuan|laki/i);
    }
  });
});
