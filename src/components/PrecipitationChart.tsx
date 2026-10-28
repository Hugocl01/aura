"use client";

/**
 * Barras de probabilidad de lluvia por hora (`precipitation_probability` de
 * Open-Meteo, 0-100 %) para las próximas 12 horas. Si ninguna hora tiene
 * probabilidad, muestra un mensaje en vez de una gráfica vacía.
 */
import { useState } from "react";
import type { HourlyPoint } from "@/lib/open-meteo";
import { formatHour } from "@/lib/format";
import { t, type Locale } from "@/lib/i18n";

type Props = {
  hours: HourlyPoint[];
  isDark: boolean;
  locale: Locale;
};

/** Alto de la zona de barras en px; cada barra ocupa `probability` % de esto. */
const TRACK_HEIGHT = 76;

export default function PrecipitationChart({ hours, isDark, locale }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const maxProbability = Math.max(0, ...hours.map((hour) => hour.precipitationProbability));

  return (
    <section className="w-full">
      <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.3em] opacity-60">
        {t(locale, "precip.heading")}
      </h2>

      {maxProbability === 0 ? (
        <p className="font-mono text-[11px] uppercase tracking-widest opacity-40">{t(locale, "precip.none")}</p>
      ) : (
        <div className="scrollbar-subtle -mx-5 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
          <div className="flex min-w-min gap-2">
            {hours.map((hour, index) => {
              const probability = hour.precipitationProbability;
              const isActive = activeIndex === index;

              return (
                <div
                  key={hour.time}
                  className="flex min-w-10 flex-1 flex-col items-center gap-1.5"
                  onPointerEnter={() => setActiveIndex(index)}
                  onPointerLeave={() => setActiveIndex(null)}
                  onPointerDown={() => setActiveIndex(index)}
                >
                  <span
                    className={`font-mono text-[10px] tabular-nums transition-opacity ${
                      isActive || probability >= 30 ? "opacity-70" : "opacity-0"
                    }`}
                  >
                    {probability}%
                  </span>
                  <div className="flex w-full items-end" style={{ height: TRACK_HEIGHT }}>
                    <div
                      className={`w-full rounded-t transition-colors ${
                        isActive ? "bg-sky-400/70" : isDark ? "bg-sky-400/30" : "bg-sky-500/25"
                      }`}
                      style={{ height: `${Math.max(probability, 1.5)}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider opacity-50">
                    {index === 0 ? t(locale, "hourly.now") : formatHour(hour.time, locale)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
