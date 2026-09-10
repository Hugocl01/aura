"use client";

/**
 * Pronóstico de 7 días. Cada fila muestra una barra con el rango de temperatura
 * del día situada dentro del rango de toda la semana; al pulsarla se despliega
 * el detalle (sensación, UV, precipitación, viento, orto/ocaso).
 */
import { useState } from "react";
import type { DailyPoint } from "@/lib/open-meteo";
import { formatClock, formatDuration, formatWeekday } from "@/lib/format";
import { windUnitLabel, type UnitSystem } from "@/lib/units";
import { t, type Locale } from "@/lib/i18n";
import WeatherIcon from "@/components/weather-icons";

type Props = {
  days: DailyPoint[];
  isDark: boolean;
  units: UnitSystem;
  locale: Locale;
};

export default function DailyForecast({ days, isDark, units, locale }: Props) {
  const [openDate, setOpenDate] = useState<string | null>(null);
  // Rango de temperaturas de la semana: sirve de escala común para las barras.
  const weekMin = Math.min(...days.map((day) => day.tempMin));
  const weekMax = Math.max(...days.map((day) => day.tempMax));
  const range = weekMax - weekMin || 1;
  const windLabel = windUnitLabel(units);

  const detailLabel = "font-mono text-[10px] uppercase tracking-[0.2em] opacity-50";
  const detailValue = "font-mono text-sm tabular-nums";

  return (
    <section className="w-full pb-2">
      <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.3em] opacity-60">{t(locale, "daily.heading")}</h2>
      <div className="flex flex-col">
        {days.map((day, index) => {
          // Posición y ancho de la barra del día como % del rango semanal
          // (mínimo 8 % para que un día casi isotermo siga siendo visible).
          const left = ((day.tempMin - weekMin) / range) * 100;
          const width = Math.max(((day.tempMax - day.tempMin) / range) * 100, 8);
          const isOpen = openDate === day.date;

          return (
            <div key={day.date}>
              <button
                type="button"
                onClick={() => setOpenDate(isOpen ? null : day.date)}
                aria-expanded={isOpen}
                className={`grid w-full grid-cols-[52px_28px_1fr_auto] items-center gap-3 rounded-xl px-2 py-2.5 text-left transition-colors ${
                  isDark ? "hover:bg-white/5" : "hover:bg-black/5"
                } ${isOpen ? (isDark ? "bg-white/5" : "bg-black/5") : ""}`}
              >
                <span className="font-mono text-xs uppercase tracking-wider opacity-70">
                  {formatWeekday(day.date, index, locale)}
                </span>
                <WeatherIcon code={day.weatherCode} isDay className="h-5 w-5" />
                <div className={`relative h-1 rounded-full ${isDark ? "bg-white/10" : "bg-black/10"}`}>
                  <div
                    className="absolute h-1 rounded-full bg-current"
                    style={{ left: `${left}%`, width: `${width}%` }}
                  />
                </div>
                <span className="font-mono text-xs tabular-nums opacity-80">
                  {Math.round(day.tempMax)}° <span className="opacity-40">{Math.round(day.tempMin)}°</span>
                </span>
              </button>

              {isOpen && (
                <div
                  className={`animate-fade-up mx-2 mb-2 grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl border p-4 sm:grid-cols-3 ${
                    isDark ? "border-white/10 bg-white/5" : "border-black/5 bg-white/40"
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <span className={detailLabel}>{t(locale, "hero.feelsLike")}</span>
                    <span className={detailValue}>
                      {Math.round(day.apparentMax)}° <span className="opacity-40">{Math.round(day.apparentMin)}°</span>
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className={detailLabel}>{t(locale, "stats.uvIndex")}</span>
                    <span className={detailValue}>{Math.round(day.uvIndexMax)}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className={detailLabel}>{t(locale, "daily.precipitation")}</span>
                    <span className={detailValue}>
                      {day.precipitationSum} mm <span className="opacity-50">{day.precipitationProbabilityMax}%</span>
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className={detailLabel}>{t(locale, "stats.wind")}</span>
                    <span className={detailValue}>
                      {Math.round(day.windSpeedMax)} {windLabel}{" "}
                      <span className="opacity-50">{Math.round(day.windDirectionDominant)}°</span>
                    </span>
                    <span className={`${detailLabel} opacity-40`}>
                      {t(locale, "stats.gusts")} {Math.round(day.windGustsMax)} {windLabel}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className={detailLabel}>{t(locale, "daily.sunrise")}</span>
                    <span className={detailValue}>{formatClock(day.sunrise, locale)}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className={detailLabel}>{t(locale, "daily.sunset")}</span>
                    <span className={detailValue}>
                      {formatClock(day.sunset, locale)}{" "}
                      <span className="opacity-40">{formatDuration(day.daylightDuration)}</span>
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
