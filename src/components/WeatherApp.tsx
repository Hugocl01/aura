"use client";

/**
 * Componente raíz de la app. Orquesta:
 *  - ubicación (geolocalización → ciudad buscada → ciudad reciente → Madrid por defecto),
 *  - la descarga del tiempo y la calidad del aire con SWR (refresco cada 10 min),
 *  - las preferencias persistidas (unidades, idioma, marca de tiempo),
 *  - el fondo reactivo con transición suave entre gradientes,
 *  - y el layout de todas las secciones.
 *
 * Las preferencias de `localStorage` se leen tras el montaje (no en el render)
 * para que el HTML del servidor coincida con el del primer render del cliente.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import useSWR from "swr";
import { useGeolocation } from "@/hooks/useGeolocation";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { fetchWeather, type GeoResult } from "@/lib/open-meteo";
import { reverseGeocode } from "@/lib/reverse-geocode";
import { fetchAirQuality } from "@/lib/air-quality";
import { getCondition, conditionLabelKey } from "@/lib/weather-codes";
import { THEMES } from "@/lib/themes";
import { formatClock, formatRelativeTime } from "@/lib/format";
import type { UnitSystem } from "@/lib/units";
import { LOCALE_STORAGE_KEY, readStoredLocale, t, type Locale, type TranslationKey } from "@/lib/i18n";
import { clearRecentPlaces, pushRecentPlace, readRecentPlaces, type RecentPlace } from "@/lib/recent-places";
import SearchBar from "@/components/SearchBar";
import WeatherIcon, { LocateIcon } from "@/components/weather-icons";
import { ShareIcon, CheckIcon } from "@/components/stat-icons";
import SunArc from "@/components/SunArc";
import TemperatureTrend from "@/components/TemperatureTrend";
import HourlyForecast from "@/components/HourlyForecast";
import PrecipitationChart from "@/components/PrecipitationChart";
import StatGrid from "@/components/StatGrid";
import DailyForecast from "@/components/DailyForecast";
import WeatherBackground from "@/components/WeatherBackground";
import WeatherSkeleton from "@/components/WeatherSkeleton";

type Place = { latitude: number; longitude: number; label: string };
type BgLayer = { id: number; background: string };

/** Ubicación por defecto (Madrid) cuando se deniega o falla la geolocalización. */
const DEFAULT_COORDS = { latitude: 40.4168, longitude: -3.7038 };
const UNITS_STORAGE_KEY = "weather-units";
const LAST_FETCH_STORAGE_KEY = "weather-last-fetch";
/** Intervalo de revalidación automática de SWR. */
const REFRESH_MS = 10 * 60 * 1000;

// `localStorage` puede lanzar (modo restringido de algunos navegadores, cuota
// agotada): estas ayudas lo dejan pasar sin romper la interacción.
function readStored(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStored(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {}
}

export default function WeatherApp() {
  const { coords, status: geoStatus, error: geoError, locate } = useGeolocation();
  const isOnline = useOnlineStatus();
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [units, setUnits] = useState<UnitSystem>("metric");
  const [locale, setLocale] = useState<Locale>("es");
  const [recentPlaces, setRecentPlaces] = useState<RecentPlace[]>([]);
  const [shareCopied, setShareCopied] = useState(false);
  const [lastUpdatedAt, setLastUpdatedAt] = useState<number | null>(null);

  useEffect(() => {
    locate();
  }, [locate]);

  // Carga inicial de preferencias. Diferida (setTimeout 0) para no desincronizar
  // servidor y cliente en la hidratación. Sin idioma guardado, se intenta
  // deducir de `navigator.language`.
  useEffect(() => {
    const id = setTimeout(() => {
      const storedUnits = readStored(UNITS_STORAGE_KEY);
      if (storedUnits === "metric" || storedUnits === "imperial") setUnits(storedUnits);
      const storedLocale = readStoredLocale();
      if (storedLocale) setLocale(storedLocale);
      else if (navigator.language?.toLowerCase().startsWith("en")) setLocale("en");
      setRecentPlaces(readRecentPlaces());
      const storedFetch = readStored(LAST_FETCH_STORAGE_KEY);
      if (storedFetch) setLastUpdatedAt(Number(storedFetch));
    }, 0);
    return () => clearTimeout(id);
  }, []);

  const handleSetUnits = useCallback((next: UnitSystem) => {
    setUnits(next);
    writeStored(UNITS_STORAGE_KEY, next);
  }, []);

  const handleSetLocale = useCallback((next: Locale) => {
    setLocale(next);
    writeStored(LOCALE_STORAGE_KEY, next);
  }, []);

  const { data: geoLabel } = useSWR(
    coords && !selectedPlace ? (["reverse-geocode", coords.latitude, coords.longitude, locale] as const) : null,
    ([, latitude, longitude, loc]) => reverseGeocode(latitude, longitude, loc),
  );

  const defaultPlace: Place = useMemo(
    () => ({ ...DEFAULT_COORDS, label: t(locale, "location.defaultPlace") }),
    [locale],
  );

  // Prioridad de ubicación: ciudad elegida a mano > geolocalización > por
  // defecto (solo si la geolocalización ha fallado). `null` mientras se decide.
  const place: Place | null = useMemo(() => {
    if (selectedPlace) return selectedPlace;
    if (coords) return { ...coords, label: geoLabel ?? t(locale, "location.yourLocation") };
    if (geoStatus === "error" || geoStatus === "unsupported") return defaultPlace;
    return null;
  }, [selectedPlace, coords, geoStatus, geoLabel, locale, defaultPlace]);

  const {
    data: weather,
    error: weatherError,
    isLoading: loadingWeather,
  } = useSWR(
    place ? (["weather", place.latitude, place.longitude, units] as const) : null,
    ([, latitude, longitude, unitSystem]) => fetchWeather(latitude, longitude, unitSystem),
    {
      refreshInterval: REFRESH_MS,
      revalidateOnReconnect: true,
      // Guarda cuándo se obtuvieron datos frescos por última vez, para poder
      // mostrar "hace X" en el aviso de sin conexión.
      onSuccess: () => {
        const now = Date.now();
        setLastUpdatedAt(now);
        writeStored(LAST_FETCH_STORAGE_KEY, String(now));
      },
    },
  );

  const { data: airQuality } = useSWR(
    place ? (["air-quality", place.latitude, place.longitude] as const) : null,
    ([, latitude, longitude]) => fetchAirQuality(latitude, longitude),
    { refreshInterval: REFRESH_MS, revalidateOnReconnect: true },
  );

  const handleSelectPlace = useCallback((result: GeoResult) => {
    const label = [result.name, result.admin1, result.country].filter(Boolean).join(", ");
    const next = { latitude: result.latitude, longitude: result.longitude, label };
    setSelectedPlace(next);
    setRecentPlaces((prev) => pushRecentPlace(prev, next));
  }, []);

  const handleSelectRecent = useCallback((recent: RecentPlace) => {
    setSelectedPlace(recent);
  }, []);

  const handleClearRecent = useCallback(() => {
    setRecentPlaces(clearRecentPlaces());
  }, []);

  const handleUseMyLocation = useCallback(() => {
    setSelectedPlace(null);
    locate();
  }, [locate]);

  const condition = weather ? getCondition(weather.current.weatherCode) : null;
  const today = weather?.daily[0];
  const variant = condition
    ? THEMES[condition][weather!.current.isDay ? "day" : "night"]
    : THEMES.clear.day;
  const conditionLabel = condition ? t(locale, conditionLabelKey(condition)) : "";

  const yesterdayDiff =
    weather?.current.yesterdayTemperature != null
      ? Math.round(weather.current.temperature - weather.current.yesterdayTemperature)
      : null;

  function handleShare() {
    if (!weather || !place || !condition) return;
    const text = `${place.label}: ${Math.round(weather.current.temperature)}° · ${conditionLabel}`;

    if (navigator.share) {
      navigator.share({ title: t(locale, "app.name"), text, url: window.location.href }).catch(() => {});
      return;
    }

    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${text} — ${window.location.href}`).then(() => {
        setShareCopied(true);
        setTimeout(() => setShareCopied(false), 2000);
      });
    }
  }

  // Transición de fondo: al cambiar el gradiente se apila una capa nueva que
  // aparece con un fundido (`animate-crossfade`); 850 ms después se descartan las
  // capas viejas y solo queda la última.
  const [bgLayers, setBgLayers] = useState<BgLayer[]>(() => [{ id: 0, background: variant.background }]);

  useEffect(() => {
    const addLayer = setTimeout(() => {
      setBgLayers((prev) => {
        if (prev[prev.length - 1].background === variant.background) return prev;
        return [...prev, { id: prev[prev.length - 1].id + 1, background: variant.background }];
      });
    }, 0);
    return () => clearTimeout(addLayer);
  }, [variant.background]);

  useEffect(() => {
    if (bgLayers.length < 2) return;
    const timeout = setTimeout(() => setBgLayers((prev) => prev.slice(-1)), 850);
    return () => clearTimeout(timeout);
  }, [bgLayers]);

  useEffect(() => {
    if (!weather || !place) return;
    document.title = `${Math.round(weather.current.temperature)}° ${place.label} · ${t(locale, "app.name")}`;
    return () => {
      document.title = t(locale, "app.name");
    };
  }, [weather, place, locale]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Ajusta la barra del navegador / marco de la PWA al color del cielo actual
  // (primer color hex del gradiente).
  useEffect(() => {
    const color = variant.background.match(/#[0-9a-fA-F]{6}/)?.[0];
    if (!color) return;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = color;
  }, [variant.background]);

  return (
    <div className="safe-area relative min-h-dvh w-full">
      <div className="absolute inset-0">
        {bgLayers.map((layer) => (
          <div key={layer.id} className="animate-crossfade absolute inset-0" style={{ background: layer.background }} />
        ))}
      </div>

      <WeatherBackground theme={condition ?? "clear"} />

      <div
        className={`relative z-10 mx-auto grid min-h-dvh w-full max-w-2xl grid-cols-1 gap-9 px-5 py-10 sm:px-8 sm:py-12 lg:max-w-5xl lg:grid-cols-2 lg:items-start lg:gap-x-14 lg:px-10 xl:max-w-6xl ${
          variant.isDark ? "text-white" : "text-zinc-900"
        }`}
      >
        <header className="flex flex-col gap-3 lg:col-span-2">
          {/* En móvil: buscador en una fila y los controles debajo, alineados a
              la derecha. A partir de `sm`: todo en una sola fila. */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <SearchBar onSelect={handleSelectPlace} isDark={variant.isDark} locale={locale} />

            <div className="flex items-center gap-2 self-end sm:gap-3 sm:self-auto">
              <div
                className={`flex h-10 shrink-0 items-center rounded-full border p-0.5 font-mono text-xs ${
                  variant.isDark ? "border-white/20" : "border-black/10"
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSetLocale("es")}
                  aria-pressed={locale === "es"}
                  className={`rounded-full px-3 py-1.5 min-w-10 h-8 uppercase transition-colors ${
                    locale === "es" ? (variant.isDark ? "bg-white/20" : "bg-black/10") : "opacity-50"
                  }`}
                >
                  Es
                </button>
                <button
                  type="button"
                  onClick={() => handleSetLocale("en")}
                  aria-pressed={locale === "en"}
                  className={`rounded-full px-3 py-1.5 min-w-10 h-8 uppercase transition-colors ${
                    locale === "en" ? (variant.isDark ? "bg-white/20" : "bg-black/10") : "opacity-50"
                  }`}
                >
                  En
                </button>
              </div>

              <div
                className={`flex h-10 shrink-0 items-center rounded-full border p-0.5 font-mono text-xs ${
                  variant.isDark ? "border-white/20" : "border-black/10"
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSetUnits("metric")}
                  aria-pressed={units === "metric"}
                  className={`rounded-full px-3 py-1.5 min-w-10 h-8 transition-colors ${
                    units === "metric" ? (variant.isDark ? "bg-white/20" : "bg-black/10") : "opacity-50"
                  }`}
                >
                  °C
                </button>
                <button
                  type="button"
                  onClick={() => handleSetUnits("imperial")}
                  aria-pressed={units === "imperial"}
                  className={`rounded-full px-3 py-1.5 min-w-10 h-8 transition-colors ${
                    units === "imperial" ? (variant.isDark ? "bg-white/20" : "bg-black/10") : "opacity-50"
                  }`}
                >
                  °F
                </button>
              </div>

              {weather && (
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label={t(locale, "share.button")}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    variant.isDark ? "border-white/20 hover:bg-white/10" : "border-black/10 hover:bg-black/5"
                  }`}
                >
                  {shareCopied ? <CheckIcon className="h-4 w-4" /> : <ShareIcon className="h-4 w-4" />}
                </button>
              )}

              <button
                type="button"
                onClick={handleUseMyLocation}
                aria-label={t(locale, "location.useMyLocation")}
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  variant.isDark ? "border-white/20 hover:bg-white/10" : "border-black/10 hover:bg-black/5"
                }`}
              >
                <LocateIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          {recentPlaces.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {recentPlaces.map((recent) => (
                <button
                  key={recent.label}
                  type="button"
                  onClick={() => handleSelectRecent(recent)}
                  title={recent.label}
                  className={`max-w-full truncate rounded-full border px-3 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    variant.isDark
                      ? "border-white/15 opacity-70 hover:opacity-100"
                      : "border-black/10 opacity-70 hover:opacity-100"
                  }`}
                >
                  {recent.label.split(",")[0]}
                </button>
              ))}
              <button
                type="button"
                onClick={handleClearRecent}
                aria-label={t(locale, "recent.clearAria")}
                className="rounded-full px-2 py-2 font-mono text-[11px] uppercase tracking-wider opacity-40 transition-opacity hover:opacity-80"
              >
                {t(locale, "recent.clear")}
              </button>
            </div>
          )}
        </header>

        {!isOnline && (
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.2em] opacity-60 lg:col-span-2">
            {t(locale, "offline.message")}
            {lastUpdatedAt && ` · ${formatRelativeTime(lastUpdatedAt, locale)}`}
          </p>
        )}

        {loadingWeather && !weather && <WeatherSkeleton />}

        {weatherError && (
          <p className="text-center font-mono text-sm text-red-400 lg:col-span-2">
            {t(locale, weatherError.message as TranslationKey)}
          </p>
        )}

        {geoStatus === "error" && geoError && (
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.2em] opacity-50 lg:col-span-2">
            {t(locale, geoError)} · {t(locale, "location.usingDefault")}
          </p>
        )}

        {weather && condition && today && (
          <>
            <div className="flex flex-col gap-9">
              <section
                key={`hero-${place?.label}`}
                aria-live="polite"
                className="animate-fade-up flex flex-col items-center gap-2 text-center lg:items-start lg:text-left"
              >
                <p className="max-w-full wrap-break-word font-mono text-xs uppercase tracking-[0.2em] opacity-70 sm:text-sm sm:tracking-[0.3em]">
                  {place?.label}
                </p>
                <WeatherIcon
                  code={weather.current.weatherCode}
                  isDay={weather.current.isDay}
                  className="h-16 w-16 md:h-20 md:w-20"
                />
                <p className="font-mono text-7xl font-medium leading-none tabular-nums sm:text-8xl md:text-9xl">
                  {Math.round(weather.current.temperature)}°
                </p>
                <p className="text-lg opacity-80">{conditionLabel}</p>
                <p className="text-balance font-mono text-xs uppercase tracking-widest opacity-50">
                  {t(locale, "hero.feelsLike")} {Math.round(weather.current.apparentTemperature)}° ·{" "}
                  {t(locale, "hero.max")} {Math.round(today.tempMax)}° · {t(locale, "hero.min")}{" "}
                  {Math.round(today.tempMin)}°
                </p>
                {yesterdayDiff !== null && (
                  <p className="font-mono text-[11px] uppercase tracking-widest opacity-40">
                    {yesterdayDiff === 0
                      ? t(locale, "hero.sameAsYesterday")
                      : `${yesterdayDiff > 0 ? "+" : ""}${yesterdayDiff}° ${t(locale, "hero.vsYesterday")}`}
                  </p>
                )}
                <div className="mt-3">
                  <TemperatureTrend
                    points={weather.temperatureTrend}
                    now={weather.hourly[0]?.time ?? ""}
                    locale={locale}
                  />
                </div>
              </section>

              <section
                key={`sun-${place?.label}`}
                className="animate-fade-up flex flex-col items-center gap-6 lg:items-start"
                style={{ animationDelay: "80ms" }}
              >
                <SunArc
                  now={weather.current.time}
                  sunrise={today.sunrise}
                  sunset={today.sunset}
                  daylightDuration={today.daylightDuration}
                  nextSunrise={weather.daily[1]?.sunrise}
                  locale={locale}
                />
              </section>

              <div key={`hourly-${place?.label}`} className="animate-fade-up" style={{ animationDelay: "140ms" }}>
                <HourlyForecast hours={weather.hourly} isDark={variant.isDark} locale={locale} />
              </div>

              <div key={`precip-${place?.label}`} className="animate-fade-up" style={{ animationDelay: "170ms" }}>
                <PrecipitationChart hours={weather.hourly} isDark={variant.isDark} locale={locale} />
              </div>
            </div>

            <div className="flex flex-col gap-9">
              <div key={`stats-${place?.label}`} className="animate-fade-up" style={{ animationDelay: "200ms" }}>
                <StatGrid
                  current={weather.current}
                  today={today}
                  isDark={variant.isDark}
                  units={units}
                  locale={locale}
                  airQuality={airQuality}
                />
              </div>

              <div key={`daily-${place?.label}`} className="animate-fade-up" style={{ animationDelay: "260ms" }}>
                <DailyForecast days={weather.daily} isDark={variant.isDark} units={units} locale={locale} />
              </div>
            </div>

            <footer className="flex flex-col items-center gap-2 pb-2 text-center font-mono text-[10px] uppercase tracking-[0.2em] opacity-40 lg:col-span-2">
              <span>
                {t(locale, "footer.updatedAt")} {formatClock(weather.current.time, locale)}
              </span>
              <span className="flex gap-1">
                <Link href="/aviso-legal" className="px-2 py-2.5 hover:opacity-100">
                  {t(locale, "footer.legal")}
                </Link>
                <Link href="/privacidad" className="px-2 py-2.5 hover:opacity-100">
                  {t(locale, "footer.privacy")}
                </Link>
              </span>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}
