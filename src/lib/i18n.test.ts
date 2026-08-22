import { describe, expect, it } from "vitest";
import { t, type TranslationKey } from "./i18n";

const keys: TranslationKey[] = [
  "app.name",
  "condition.clear",
  "beaufort.calm",
  "uv.low",
  "aqi.good",
  "moonPhase.newMoon",
  "tip.enjoyDay",
];

describe("i18n", () => {
  it("has a non-empty translation for every sampled key in both locales", () => {
    for (const key of keys) {
      expect(t("es", key).length).toBeGreaterThan(0);
      expect(t("en", key).length).toBeGreaterThan(0);
    }
  });

  it("returns different text for es and en on a translated key", () => {
    expect(t("es", "hourly.now")).not.toBe(t("en", "hourly.now"));
  });
});
