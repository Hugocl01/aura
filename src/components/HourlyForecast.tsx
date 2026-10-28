/**
 * Tira horizontal con las próximas 12 horas: hora, icono, temperatura y, si es
 * notable, la probabilidad de lluvia. Scroll horizontal en móvil.
 */
import type { HourlyPoint } from "@/lib/open-meteo";
import { formatHour, formatWeekday } from "@/lib/format";
import { t, type Locale } from "@/lib/i18n";
import WeatherIcon from "@/components/weather-icons";

type Props = {
  hours: HourlyPoint[];
  isDark: boolean;
  locale: Locale;
};

export default function HourlyForecast({ hours, isDark, locale }: Props) {
  return (
    <section className="w-full">
      <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.3em] opacity-60">
        {t(locale, "hourly.heading")}
      </h2>
      {/* Los márgenes negativos igualan el padding del contenedor para que la
          tira llegue de borde a borde en móvil. */}
      <div className="scrollbar-subtle -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
        {hours.map((hour, index) => {
          const isNewDay =
            index > 0 && new Date(hour.time).getDate() !== new Date(hours[index - 1].time).getDate();
          const label =
            index === 0
              ? t(locale, "hourly.now")
              : isNewDay
                ? formatWeekday(hour.time, 1, locale)
                : formatHour(hour.time, locale);

          return (
            <div
              key={hour.time}
              className={`flex min-w-16 shrink-0 flex-col items-center gap-2 rounded-2xl border px-3 py-4 backdrop-blur-md ${
                index === 0
                  ? isDark
                    ? "border-white/30 bg-white/10"
                    : "border-black/15 bg-white/60"
                  : isNewDay
                    ? isDark
                      ? "border-white/15 bg-white/3"
                      : "border-black/10 bg-white/50"
                    : isDark
                      ? "border-white/10 bg-white/5"
                      : "border-black/5 bg-white/40"
              }`}
            >
              <span
                className={`font-mono text-[11px] uppercase tracking-wider ${
                  isNewDay ? "opacity-90" : "opacity-60"
                }`}
              >
                {label}
              </span>
              <WeatherIcon code={hour.weatherCode} isDay={hour.isDay} className="h-6 w-6" />
              <span className="font-mono text-sm tabular-nums">{Math.round(hour.temperature)}°</span>
              <div className="flex h-3 items-center">
                {hour.precipitationProbability > 5 && (
                  <span className="font-mono text-[10px] tabular-nums text-sky-400">
                    {hour.precipitationProbability}%
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
