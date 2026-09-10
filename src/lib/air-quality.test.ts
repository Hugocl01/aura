import { describe, expect, it } from "vitest";
import { pollenTypeKey } from "./air-quality";

describe("pollenTypeKey", () => {
  it("maps a pollen type to its translation key", () => {
    expect(pollenTypeKey("grass")).toBe("pollen.grass");
    expect(pollenTypeKey("ragweed")).toBe("pollen.ragweed");
  });
});
