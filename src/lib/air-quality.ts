import type { TranslationKey } from "@/lib/i18n";

export type PollenType = "alder" | "birch" | "grass" | "mugwort" | "olive" | "ragweed";
export type PollenReading = { type: PollenType; value: number };

export type AirQuality = {
  europeanAqi: number | null;
  pm2_5: number | null;
  pm10: number | null;
  ozone: number | null;
  pollen: PollenReading | null;
};

const AIR_QUALITY_URL = "https://air-quality-api.open-meteo.com/v1/air-quality";

const POLLEN_FIELDS: { type: PollenType; field: string }[] = [
  { type: "alder", field: "alder_pollen" },
  { type: "birch", field: "birch_pollen" },
  { type: "grass", field: "grass_pollen" },
  { type: "mugwort", field: "mugwort_pollen" },
  { type: "olive", field: "olive_pollen" },
  { type: "ragweed", field: "ragweed_pollen" },
];

const CURRENT_FIELDS = [
  "european_aqi",
  "pm2_5",
  "pm10",
  "ozone",
  ...POLLEN_FIELDS.map(({ field }) => field),
];

export async function fetchAirQuality(latitude: number, longitude: number): Promise<AirQuality> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    timezone: "auto",
    current: CURRENT_FIELDS.join(","),
  });

  const res = await fetch(`${AIR_QUALITY_URL}?${params.toString()}`);
  if (!res.ok) throw new Error("errors.airQualityFetch");
  const data = await res.json();

  const pollen =
    POLLEN_FIELDS.map(({ type, field }) => ({ type, value: data.current[field] as number | null }))
      .filter((reading): reading is PollenReading => typeof reading.value === "number" && reading.value > 0)
      .sort((a, b) => b.value - a.value)[0] ?? null;

  return {
    europeanAqi: data.current.european_aqi ?? null,
    pm2_5: data.current.pm2_5 ?? null,
    pm10: data.current.pm10 ?? null,
    ozone: data.current.ozone ?? null,
    pollen,
  };
}

export function pollenTypeKey(type: PollenType): TranslationKey {
  return `pollen.${type}` as TranslationKey;
}
