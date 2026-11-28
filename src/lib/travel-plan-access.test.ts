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
