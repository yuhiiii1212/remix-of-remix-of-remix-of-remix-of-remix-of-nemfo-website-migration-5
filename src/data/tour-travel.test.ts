import { describe, expect, it } from "vitest";
import { tourTravelConsultUrl } from "./tour-travel";
import { NEMPO_CONSULT_URL } from "@/lib/contact";

describe("tour travel consultation", () => {
  it("uses the official contact and carries the trip details", () => {
    const url = new URL(tourTravelConsultUrl("Private Trip", "Garut", "12", "2027-01-15", "Keluarga"));
    expect(url.origin + url.pathname).toBe(new URL(NEMPO_CONSULT_URL).origin + new URL(NEMPO_CONSULT_URL).pathname);
    expect(url.searchParams.get("text")).toContain("Tujuan: Garut");
    expect(url.searchParams.get("text")).toContain("Jumlah peserta: 12");
    expect(url.searchParams.get("text")).toContain("Rencana tanggal: 2027-01-15");
    expect(url.searchParams.get("text")).toContain("Catatan: Keluarga");
  });
  it("keeps unknown dates and destinations unconfirmed", () => {
    const text = new URL(tourTravelConsultUrl("Custom Trip", " ", "", "", "")).searchParams.get("text");
    expect(text).toContain("Tujuan: Ingin diskusi");
    expect(text).toContain("Rencana tanggal: Fleksibel");
    expect(text).toContain("Jumlah peserta: Belum ditentukan");
  });
});