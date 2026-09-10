/**
 * Tira horizontal con las próximas 12 horas (hora, icono, temperatura y % de
 * lluvia si es notable), con una `<Sparkline>` de temperatura encima alineada
 * con las celdas. Scroll horizontal en móvil.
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

/** Ancho de una celda + su separación: `min-w-16` (64px) + `gap-2` (8px). */
const CELL_STRIDE = 72;
const SPARK_HEIGHT = 30;

/** Línea de temperatura dibujada sobre la tira, con la x de cada punto centrada en su celda. */
function Sparkline({ hours }: { hours: HourlyPoint[] }) {
  if (hours.length < 2) return null;

  const temps = hours.map((hour) => hour.temperature);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const range = max - min || 1;
  // Igual que el ancho natural de la fila de celdas (n celdas menos el último gap).
  const width = hours.length * CELL_STRIDE - (CELL_STRIDE - 64);

  const coords = temps.map((temp, i) => ({
    x: i * CELL_STRIDE + 32, // 32 = mitad de una celda de 64px
    y: SPARK_HEIGHT - 4 - ((temp - min) / range) * (SPARK_HEIGHT - 8),
  }));
  const line = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(" ");
  const area = `${line} L ${coords[coords.length - 1].x} ${SPARK_HEIGHT} L ${coords[0].x} ${SPARK_HEIGHT} Z`;

  return (
    <svg
      width={width}
      height={SPARK_HEIGHT}
      viewBox={`0 0 ${width} ${SPARK_HEIGHT}`}
      className="mb-1 block"
      aria-hidden="true"
    >
      <path d={area} fill="currentColor" opacity={0.07} />
      <path
        d={line}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.45}
      />
      <circle cx={coords[0].x} cy={coords[0].y} r={2.5} fill="currentColor" opacity={0.7} />
    </svg>
  );
}

export default function HourlyForecast({ hours, isDark, locale }: Props) {
  return (
    <section className="w-full">
      <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.3em] opacity-60">
        {t(locale, "hourly.heading")}
      </h2>
      <div className="scrollbar-none -mx-6 overflow-x-auto px-6 pb-2 lg:mx-0 lg:px-0">
        <div className="min-w-min">
          <Sparkline hours={hours} />
          <div className="flex gap-2">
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
        </div>
      </div>
    </section>
  );
}
