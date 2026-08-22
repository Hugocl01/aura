import type { SeverityLevel } from "@/lib/format";

export type AirQuality = {
  europeanAqi: number | null;
  pm2_5: number | null;
  pm10: number | null;
  ozone: number | null;
};

const AIR_QUALITY_URL = "https://air-quality-api.open-meteo.com/v1/air-quality";

export async function fetchAirQuality(latitude: number, longitude: number): Promise<AirQuality> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    timezone: "auto",
    current: "european_aqi,pm2_5,pm10,ozone",
  });

  const res = await fetch(`${AIR_QUALITY_URL}?${params.toString()}`);
  if (!res.ok) throw new Error("errors.airQualityFetch");
  const data = await res.json();

  return {
    europeanAqi: data.current.european_aqi ?? null,
    pm2_5: data.current.pm2_5 ?? null,
    pm10: data.current.pm10 ?? null,
    ozone: data.current.ozone ?? null,
  };
}

export function aqiDescriptor(aqi: number): SeverityLevel {
  if (aqi < 20) return { key: "aqi.good", colorDark: "#4ade80", colorLight: "#15803d" };
  if (aqi < 40) return { key: "aqi.fair", colorDark: "#a3e635", colorLight: "#4d7c0f" };
  if (aqi < 60) return { key: "aqi.moderate", colorDark: "#facc15", colorLight: "#a16207" };
  if (aqi < 80) return { key: "aqi.poor", colorDark: "#fb923c", colorLight: "#c2410c" };
  if (aqi < 100) return { key: "aqi.veryPoor", colorDark: "#f87171", colorLight: "#b91c1c" };
  return { key: "aqi.extreme", colorDark: "#c084fc", colorLight: "#7e22ce" };
}
