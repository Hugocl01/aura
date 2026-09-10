/**
 * Cliente de las APIs de Open-Meteo (pronóstico y geocodificación). Se llama
 * directamente desde el navegador; no hay backend propio ni API key.
 *
 * Todos los valores se devuelven tal cual los da la API. Lo único que hace este
 * módulo es seleccionar la ventana temporal relevante (la hora actual y las
 * siguientes) dentro de los arrays que Open-Meteo devuelve para el día completo.
 */
import { temperatureUnitParam, windSpeedUnitParam, type UnitSystem } from "@/lib/units";
import type { Locale } from "@/lib/i18n";

export type GeoResult = {
  id: number;
  name: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
};

export type CurrentWeather = {
  time: string;
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  precipitation: number;
  weatherCode: number;
  isDay: boolean;
  cloudCover: number;
  pressure: number;
  windSpeed: number;
  windDirection: number;
  windGusts: number;
  uvIndex: number | null;
  visibility: number | null;
  yesterdayTemperature: number | null;
};

export type HourlyPoint = {
  time: string;
  temperature: number;
  weatherCode: number;
  precipitationProbability: number;
  isDay: boolean;
};

export type DailyPoint = {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  apparentMax: number;
  apparentMin: number;
  sunrise: string;
  sunset: string;
  daylightDuration: number;
  uvIndexMax: number;
  precipitationSum: number;
  precipitationProbabilityMax: number;
  windSpeedMax: number;
  windGustsMax: number;
  windDirectionDominant: number;
};

export type TrendPoint = { time: string; temperature: number };

export type WeatherBundle = {
  current: CurrentWeather;
  /** Próximas 12 horas desde la hora actual. */
  hourly: HourlyPoint[];
  /** Próximos 7 días (el día de hoy incluido en la posición 0). */
  daily: DailyPoint[];
  /** Ventana de -6 h a +12 h para la mini-gráfica de tendencia. */
  temperatureTrend: TrendPoint[];
};

const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

const CURRENT_FIELDS = [
  "temperature_2m",
  "relative_humidity_2m",
  "apparent_temperature",
  "is_day",
  "precipitation",
  "weather_code",
  "cloud_cover",
  "pressure_msl",
  "wind_speed_10m",
  "wind_direction_10m",
  "wind_gusts_10m",
];

const HOURLY_FIELDS = [
  "temperature_2m",
  "weather_code",
  "precipitation_probability",
  "uv_index",
  "visibility",
  "is_day",
];

const DAILY_FIELDS = [
  "weather_code",
  "temperature_2m_max",
  "temperature_2m_min",
  "apparent_temperature_max",
  "apparent_temperature_min",
  "sunrise",
  "sunset",
  "daylight_duration",
  "uv_index_max",
  "precipitation_sum",
  "precipitation_probability_max",
  "wind_speed_10m_max",
  "wind_gusts_10m_max",
  "wind_direction_10m_dominant",
];

/**
 * Descarga el pronóstico completo para unas coordenadas y lo recorta a lo que
 * muestra la app. Lanza `Error("errors.weatherFetch")` (una clave de i18n) si la
 * petición falla.
 *
 * `past_days: 1` trae también el día de ayer: se usa para comparar con la misma
 * hora de ayer y no se muestra en el pronóstico de 7 días.
 */
export async function fetchWeather(
  latitude: number,
  longitude: number,
  units: UnitSystem,
): Promise<WeatherBundle> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    timezone: "auto",
    forecast_days: "7",
    past_days: "1",
    temperature_unit: temperatureUnitParam(units),
    wind_speed_unit: windSpeedUnitParam(units),
    current: CURRENT_FIELDS.join(","),
    hourly: HOURLY_FIELDS.join(","),
    daily: DAILY_FIELDS.join(","),
  });

  const res = await fetch(`${FORECAST_URL}?${params.toString()}`);
  if (!res.ok) throw new Error("errors.weatherFetch");
  const data = await res.json();

  // `hourly` cubre desde ayer 00:00 hasta el final del pronóstico. Localizamos la
  // hora actual dentro del array para poder recortar desde ahí.
  const currentHour = `${data.current.time.slice(0, 13)}:00`;
  const hourIndex = Math.max(data.hourly.time.indexOf(currentHour), 0);

  const current: CurrentWeather = {
    time: data.current.time,
    temperature: data.current.temperature_2m,
    apparentTemperature: data.current.apparent_temperature,
    humidity: data.current.relative_humidity_2m,
    precipitation: data.current.precipitation,
    weatherCode: data.current.weather_code,
    isDay: data.current.is_day === 1,
    cloudCover: data.current.cloud_cover,
    pressure: data.current.pressure_msl,
    windSpeed: data.current.wind_speed_10m,
    windDirection: data.current.wind_direction_10m,
    windGusts: data.current.wind_gusts_10m,
    // El índice UV y la visibilidad solo vienen en el bloque horario, no en `current`.
    uvIndex: data.hourly.uv_index[hourIndex] ?? null,
    visibility: data.hourly.visibility[hourIndex] ?? null,
    // 24 posiciones antes = la misma hora de ayer (null en las primeras horas del rango).
    yesterdayTemperature: hourIndex >= 24 ? data.hourly.temperature_2m[hourIndex - 24] : null,
  };

  const hourly: HourlyPoint[] = data.hourly.time
    .slice(hourIndex, hourIndex + 12)
    .map((time: string, i: number) => ({
      time,
      temperature: data.hourly.temperature_2m[hourIndex + i],
      weatherCode: data.hourly.weather_code[hourIndex + i],
      precipitationProbability: data.hourly.precipitation_probability[hourIndex + i],
      isDay: data.hourly.is_day[hourIndex + i] === 1,
    }));

  // `daily[0]` es ayer (por `past_days`); lo saltamos para que el primer día sea hoy.
  const daily: DailyPoint[] = data.daily.time.slice(1).map((date: string, i: number) => {
    const idx = i + 1;
    return {
      date,
      weatherCode: data.daily.weather_code[idx],
      tempMax: data.daily.temperature_2m_max[idx],
      tempMin: data.daily.temperature_2m_min[idx],
      apparentMax: data.daily.apparent_temperature_max[idx],
      apparentMin: data.daily.apparent_temperature_min[idx],
      sunrise: data.daily.sunrise[idx],
      sunset: data.daily.sunset[idx],
      daylightDuration: data.daily.daylight_duration[idx],
      uvIndexMax: data.daily.uv_index_max[idx],
      precipitationSum: data.daily.precipitation_sum[idx],
      precipitationProbabilityMax: data.daily.precipitation_probability_max[idx],
      windSpeedMax: data.daily.wind_speed_10m_max[idx],
      windGustsMax: data.daily.wind_gusts_10m_max[idx],
      windDirectionDominant: data.daily.wind_direction_10m_dominant[idx],
    };
  });

  // Tendencia: 6 h pasadas + la hora actual + 12 h siguientes.
  const trendStart = Math.max(hourIndex - 6, 0);
  const trendEnd = Math.min(hourIndex + 13, data.hourly.time.length);
  const temperatureTrend: TrendPoint[] = data.hourly.time
    .slice(trendStart, trendEnd)
    .map((time: string, i: number) => ({
      time,
      temperature: data.hourly.temperature_2m[trendStart + i],
    }));

  return { current, hourly, daily, temperatureTrend };
}

/**
 * Busca ciudades por nombre con la API de geocodificación de Open-Meteo.
 * Devuelve `[]` para menos de 2 caracteres. Acepta un `AbortSignal` para
 * cancelar la petición anterior mientras se teclea.
 */
export async function searchPlaces(
  query: string,
  locale: Locale,
  signal?: AbortSignal,
): Promise<GeoResult[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const params = new URLSearchParams({
    name: trimmed,
    count: "6",
    language: locale,
    format: "json",
  });

  const res = await fetch(`${GEOCODING_URL}?${params.toString()}`, { signal });
  if (!res.ok) throw new Error("errors.searchFetch");
  const data = await res.json();
  return data.results ?? [];
}
