import { describe, expect, it } from "vitest";
import { getMoonPhase } from "./moon";

const SYNODIC_MONTH_MS = 29.530588853 * 86_400_000;
const EPOCH = Date.UTC(2000, 0, 6, 18, 14);

describe("getMoonPhase", () => {
  it("returns phase ~0 and near-zero illumination at the reference new moon", () => {
    const { phase, illumination } = getMoonPhase(new Date(EPOCH));
    expect(phase).toBeCloseTo(0, 2);
    expect(illumination).toBeLessThan(2);
  });

  it("is periodic with the synodic month", () => {
    const a = getMoonPhase(new Date(EPOCH + 5 * 86_400_000));
    const b = getMoonPhase(new Date(EPOCH + 5 * 86_400_000 + SYNODIC_MONTH_MS));
    expect(a.phase).toBeCloseTo(b.phase, 2);
  });

  it("returns phase ~0.5 and near-full illumination halfway through the cycle", () => {
    const { phase, illumination } = getMoonPhase(new Date(EPOCH + SYNODIC_MONTH_MS / 2));
    expect(phase).toBeCloseTo(0.5, 2);
    expect(illumination).toBeGreaterThan(98);
  });

  it('resolves to the "fullMoon" key near phase 0.5', () => {
    const { key } = getMoonPhase(new Date(EPOCH + SYNODIC_MONTH_MS / 2));
    expect(key).toBe("moonPhase.fullMoon");
  });
});
