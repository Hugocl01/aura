import type { TranslationKey } from "@/lib/i18n";

export type WeatherTheme =
  | "clear"
  | "cloudy"
  | "fog"
  | "drizzle"
  | "rain"
  | "snow"
  | "thunderstorm";

// Códigos WMO usados por Open-Meteo: https://open-meteo.com/en/docs
export function getCondition(code: number): WeatherTheme {
  if (code === 0) return "clear";
  if ([1, 2, 3].includes(code)) return "cloudy";
  if ([45, 48].includes(code)) return "fog";
  if ([51, 53, 55, 56, 57].includes(code)) return "drizzle";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "rain";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "snow";
  if ([95, 96, 99].includes(code)) return "thunderstorm";
  return "clear";
}

export function conditionLabelKey(theme: WeatherTheme): TranslationKey {
  return `condition.${theme}` as TranslationKey;
}
