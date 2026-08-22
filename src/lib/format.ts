import { localeTag, t, type Locale, type TranslationKey } from "@/lib/i18n";

export function formatHour(iso: string, locale: Locale) {
  return new Date(iso).toLocaleTimeString(localeTag(locale), { hour: "2-digit", hour12: false });
}

export function formatWeekday(iso: string, index: number, locale: Locale) {
  if (index === 0) return t(locale, "daily.today");
  const label = new Date(iso).toLocaleDateString(localeTag(locale), { weekday: "short" });
  return label.replace(".", "");
}

export function formatClock(iso: string, locale: Locale) {
  return new Date(iso).toLocaleTimeString(localeTag(locale), {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function formatDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.round((seconds % 3600) / 60);
  return `${hours}h ${minutes}m`;
}

const COMPASS_POINTS: Record<Locale, string[]> = {
  es: ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSO", "SO", "OSO", "O", "ONO", "NO", "NNO"],
  en: ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"],
};

export function degreesToCompass(degrees: number, locale: Locale) {
  return COMPASS_POINTS[locale][Math.round(degrees / 22.5) % 16];
}

const BEAUFORT_SCALE: { max: number; key: TranslationKey }[] = [
  { max: 1, key: "beaufort.calm" },
  { max: 5, key: "beaufort.lightAir" },
  { max: 11, key: "beaufort.lightBreeze" },
  { max: 19, key: "beaufort.gentleBreeze" },
  { max: 28, key: "beaufort.moderateBreeze" },
  { max: 38, key: "beaufort.freshBreeze" },
  { max: 49, key: "beaufort.strongBreeze" },
  { max: 61, key: "beaufort.nearGale" },
  { max: 74, key: "beaufort.gale" },
  { max: 88, key: "beaufort.strongGale" },
  { max: 102, key: "beaufort.storm" },
  { max: 117, key: "beaufort.violentStorm" },
];

export function beaufortKey(windKmh: number): TranslationKey {
  const step = BEAUFORT_SCALE.find((s) => windKmh < s.max);
  return step ? step.key : "beaufort.hurricane";
}

export type SeverityLevel = { key: TranslationKey; colorDark: string; colorLight: string };

export function uvDescriptor(uv: number): SeverityLevel {
  if (uv < 3) return { key: "uv.low", colorDark: "#4ade80", colorLight: "#15803d" };
  if (uv < 6) return { key: "uv.moderate", colorDark: "#facc15", colorLight: "#a16207" };
  if (uv < 8) return { key: "uv.high", colorDark: "#fb923c", colorLight: "#c2410c" };
  if (uv < 11) return { key: "uv.veryHigh", colorDark: "#f87171", colorLight: "#b91c1c" };
  return { key: "uv.extreme", colorDark: "#c084fc", colorLight: "#7e22ce" };
}
