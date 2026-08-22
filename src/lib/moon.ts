import type { TranslationKey } from "@/lib/i18n";

const SYNODIC_MONTH = 29.530588853;
const KNOWN_NEW_MOON_UTC = Date.UTC(2000, 0, 6, 18, 14);

export type MoonPhase = {
  phase: number;
  key: TranslationKey;
  illumination: number;
};

const PHASE_KEYS: TranslationKey[] = [
  "moonPhase.newMoon",
  "moonPhase.waxingCrescent",
  "moonPhase.firstQuarter",
  "moonPhase.waxingGibbous",
  "moonPhase.fullMoon",
  "moonPhase.waningGibbous",
  "moonPhase.lastQuarter",
  "moonPhase.waningCrescent",
];

export function getMoonPhase(date: Date): MoonPhase {
  const days = (date.getTime() - KNOWN_NEW_MOON_UTC) / 86_400_000;
  const phase = (((days % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH) / SYNODIC_MONTH;
  const index = Math.round(phase * 8) % 8;
  const illumination = (1 - Math.cos(2 * Math.PI * phase)) / 2;

  return {
    phase,
    key: PHASE_KEYS[index],
    illumination: Math.round(illumination * 100),
  };
}
