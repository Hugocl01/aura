/**
 * Traducciones de la interfaz. `es` es la fuente de verdad: define el conjunto
 * de claves. `en` se tipa como `Record<keyof typeof es, string>`, así que el
 * compilador obliga a que tenga exactamente las mismas claves (ni una de más ni
 * de menos). Añadir una cadena = añadir la clave en ambos objetos.
 */
export type Locale = "es" | "en";

const es = {
  "app.name": "Aura",
  "search.placeholder": "Buscar ciudad…",
  "search.noResultsPrefix": "Sin resultados para",
  "location.useMyLocation": "Usar mi ubicación",
  "location.yourLocation": "Tu ubicación",
  "location.defaultPlace": "Madrid, España",
  "location.permissionDenied": "Permiso de ubicación denegado",
  "location.unavailable": "No se pudo obtener tu ubicación",
  "location.usingDefault": "usando ubicación por defecto",
  "share.button": "Compartir",
  "recent.clear": "Borrar",
  "recent.clearAria": "Borrar ciudades recientes",
  "offline.message": "Sin conexión · mostrando la última consulta guardada",
  "footer.updatedAt": "Actualizado a las",
  "footer.legal": "Aviso legal",
  "footer.privacy": "Privacidad",
  "legal.back": "Volver al clima",
  "legal.updated": "Última actualización",
  "hero.feelsLike": "Sensación",
  "hero.max": "Máx",
  "hero.min": "Mín",
  "hero.sameAsYesterday": "Igual que ayer a esta hora",
  "hero.vsYesterday": "que ayer a esta hora",
  "sun.daylight": "de luz",
  "sun.sunriseIn": "Amanece en",
  "sun.sunsetIn": "Anochece en",
  "hourly.heading": "Próximas horas",
  "hourly.now": "Ahora",
  "precip.heading": "Probabilidad de lluvia",
  "precip.none": "Sin lluvia prevista en las próximas horas",
  "daily.heading": "7 días",
  "daily.today": "Hoy",
  "daily.sunrise": "Amanecer",
  "daily.sunset": "Atardecer",
  "daily.precipitation": "Precipitación",
  "stats.heading": "Detalles",
  "stats.humidity": "Humedad",
  "stats.wind": "Viento",
  "stats.gusts": "ráfagas",
  "stats.pressure": "Presión",
  "stats.cloudCover": "Nubosidad",
  "stats.uvIndex": "Índice UV",
  "stats.visibility": "Visibilidad",
  "stats.precipitationToday": "Precipitación hoy",
  "stats.probability": "de probabilidad",
  "stats.maxFeelsLike": "Máx. sensación",
  "stats.airQuality": "Calidad del aire",
  "stats.pollen": "Polen",
  "pollen.alder": "Aliso",
  "pollen.birch": "Abedul",
  "pollen.grass": "Gramíneas",
  "pollen.mugwort": "Artemisa",
  "pollen.olive": "Olivo",
  "pollen.ragweed": "Ambrosía",
  "pollen.unit": "granos/m³",
  "trend.label": "Tendencia",
  "condition.clear": "Cielo despejado",
  "condition.cloudy": "Parcialmente nublado",
  "condition.fog": "Niebla",
  "condition.drizzle": "Llovizna",
  "condition.rain": "Lluvia",
  "condition.snow": "Nieve",
  "condition.thunderstorm": "Tormenta",
  "errors.weatherFetch": "No se pudo obtener el clima",
  "errors.searchFetch": "No se pudo buscar la ubicación",
  "errors.airQualityFetch": "No se pudo obtener la calidad del aire",
  "notFound.message": "No hay clima que mostrar aquí",
  "notFound.back": "Volver al clima",
  "errorPage.title": "Algo se ha nublado",
  "errorPage.body": "No hemos podido cargar el clima. Puede ser un problema temporal de conexión.",
  "errorPage.retry": "Reintentar",
};

const en: Record<keyof typeof es, string> = {
  "app.name": "Aura",
  "search.placeholder": "Search city…",
  "search.noResultsPrefix": "No results for",
  "location.useMyLocation": "Use my location",
  "location.yourLocation": "Your location",
  "location.defaultPlace": "Madrid, Spain",
  "location.permissionDenied": "Location permission denied",
  "location.unavailable": "Could not get your location",
  "location.usingDefault": "using default location",
  "share.button": "Share",
  "recent.clear": "Clear",
  "recent.clearAria": "Clear recent cities",
  "offline.message": "Offline · showing the last saved forecast",
  "footer.updatedAt": "Updated at",
  "footer.legal": "Legal notice",
  "footer.privacy": "Privacy",
  "legal.back": "Back to the weather",
  "legal.updated": "Last updated",
  "hero.feelsLike": "Feels like",
  "hero.max": "High",
  "hero.min": "Low",
  "hero.sameAsYesterday": "Same as yesterday at this time",
  "hero.vsYesterday": "vs. yesterday at this time",
  "sun.daylight": "of daylight",
  "sun.sunriseIn": "Sunrise in",
  "sun.sunsetIn": "Sunset in",
  "hourly.heading": "Upcoming hours",
  "hourly.now": "Now",
  "precip.heading": "Chance of rain",
  "precip.none": "No rain expected in the next few hours",
  "daily.heading": "7-day forecast",
  "daily.today": "Today",
  "daily.sunrise": "Sunrise",
  "daily.sunset": "Sunset",
  "daily.precipitation": "Precipitation",
  "stats.heading": "Details",
  "stats.humidity": "Humidity",
  "stats.wind": "Wind",
  "stats.gusts": "gusts",
  "stats.pressure": "Pressure",
  "stats.cloudCover": "Cloud cover",
  "stats.uvIndex": "UV index",
  "stats.visibility": "Visibility",
  "stats.precipitationToday": "Precipitation today",
  "stats.probability": "chance",
  "stats.maxFeelsLike": "Feels-like range",
  "stats.airQuality": "Air quality",
  "stats.pollen": "Pollen",
  "pollen.alder": "Alder",
  "pollen.birch": "Birch",
  "pollen.grass": "Grass",
  "pollen.mugwort": "Mugwort",
  "pollen.olive": "Olive",
  "pollen.ragweed": "Ragweed",
  "pollen.unit": "grains/m³",
  "trend.label": "Trend",
  "condition.clear": "Clear sky",
  "condition.cloudy": "Partly cloudy",
  "condition.fog": "Fog",
  "condition.drizzle": "Drizzle",
  "condition.rain": "Rain",
  "condition.snow": "Snow",
  "condition.thunderstorm": "Thunderstorm",
  "errors.weatherFetch": "Could not load the weather",
  "errors.searchFetch": "Could not search for the location",
  "errors.airQualityFetch": "Could not load air quality",
  "notFound.message": "There's no weather to show here",
  "notFound.back": "Back to the weather",
  "errorPage.title": "Something clouded over",
  "errorPage.body": "We couldn't load the weather. This might be a temporary connection issue.",
  "errorPage.retry": "Retry",
};

export type TranslationKey = keyof typeof es;

const translations: Record<Locale, Record<TranslationKey, string>> = { es, en };

/** Traduce una clave al idioma dado. La clave se valida en tiempo de compilación. */
export function t(locale: Locale, key: TranslationKey): string {
  return translations[locale][key];
}

/** BCP-47 correspondiente, para las APIs de `Intl` y `toLocale*`. */
export function localeTag(locale: Locale): string {
  return locale === "en" ? "en-US" : "es-ES";
}

/** Clave de `localStorage` donde se guarda el idioma elegido. */
export const LOCALE_STORAGE_KEY = "weather-locale";

/**
 * Idioma guardado por la persona usuaria, o `null` si no hay ninguno o si el
 * acceso a `localStorage` falla (modo restringido de algunos navegadores). Solo
 * tiene sentido llamarla en el cliente.
 */
export function readStoredLocale(): Locale | null {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return stored === "es" || stored === "en" ? stored : null;
  } catch {
    return null;
  }
}
