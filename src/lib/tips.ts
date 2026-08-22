import type { WeatherTheme } from "@/lib/weather-codes";
import type { TranslationKey } from "@/lib/i18n";

type TipParams = {
  theme: WeatherTheme;
  isDay: boolean;
  temperature: number;
  precipitationProbability: number;
  uvIndex: number | null;
  windKmh: number;
};

export function getWeatherTip({
  theme,
  isDay,
  temperature,
  precipitationProbability,
  uvIndex,
  windKmh,
}: TipParams): TranslationKey {
  if (theme === "thunderstorm") return "tip.stayHome";
  if (theme === "snow") return "tip.bundleUpSnow";
  if (theme === "rain" || theme === "drizzle" || precipitationProbability >= 40) return "tip.umbrella";
  if (isDay && uvIndex !== null && uvIndex >= 6) return "tip.sunscreen";
  if (windKmh >= 50) return "tip.windy";
  if (temperature >= 32) return "tip.hydrate";
  if (temperature <= 5) return "tip.bundleUpCold";
  if (theme === "clear" && temperature >= 15 && temperature <= 25 && windKmh < 30) {
    return "tip.niceWalk";
  }
  return "tip.enjoyDay";
}
