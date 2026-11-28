import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { eventPortfolioItems } from "@/data/event-portfolio";

const migration = readFileSync(
  `${process.cwd()}/drizzle/migrations/0001_seed_builtin_site_content.sql`,
  "utf8",
);
const manualRestore = readFileSync(
  `${process.cwd()}/database/restore-after-remix.sql`,
  "utf8",
);

describe("pemulihan konten bawaan setelah remix", () => {
  it("memuat setiap acara bawaan di pemulihan otomatis dan manual", () => {
    for (const item of eventPortfolioItems) {
      expect(migration).toContain(`'${item.id}'`);
      expect(manualRestore).toContain(`'${item.id}'`);
    }
  });

  it("tidak menimpa acara yang sudah diubah admin", () => {
    expect(migration).toContain("on conflict (slug) do nothing;");
    expect(manualRestore).toContain("on conflict (slug) do nothing;");
  });
});
