/**
 * Arco semicircular con la posición del sol y una cuenta atrás al próximo evento
 * (orto o ocaso). La posición y la cuenta atrás son diferencias entre horas
 * exactas de la API, no una estimación.
 */
import { formatClock, formatCountdown, formatDuration } from "@/lib/format";
import { t, type Locale } from "@/lib/i18n";

type Props = {
  now: string;
  sunrise: string;
  sunset: string;
  daylightDuration: number;
  /** Orto del día siguiente, para la cuenta atrás cuando ya ha anochecido. */
  nextSunrise?: string;
  locale: Locale;
};

const WIDTH = 280;
const HEIGHT = 110;
const CX = WIDTH / 2;
const CY = HEIGHT - 8;
const RADIUS = WIDTH / 2 - 24;

export default function SunArc({ now, sunrise, sunset, daylightDuration, nextSunrise, locale }: Props) {
  const current = new Date(now).getTime();
  const rise = new Date(sunrise).getTime();
  const set = new Date(sunset).getTime();
  // progress 0 = orto, 1 = ocaso; se mapea al ángulo π..0 para recorrer el arco
  // de izquierda a derecha.
  const progress = Math.min(Math.max((current - rise) / (set - rise), 0), 1);
  const angle = Math.PI - progress * Math.PI;
  const sunX = CX + RADIUS * Math.cos(angle);
  const sunY = CY - RADIUS * Math.sin(angle);
  const pathD = `M ${CX - RADIUS} ${CY} A ${RADIUS} ${RADIUS} 0 0 1 ${CX + RADIUS} ${CY}`;
  const isDaytime = current >= rise && current <= set;

  let countdown: string | null = null;
  if (current < rise) {
    countdown = `${t(locale, "sun.sunriseIn")} ${formatCountdown((rise - current) / 1000)}`;
  } else if (isDaytime) {
    countdown = `${t(locale, "sun.sunsetIn")} ${formatCountdown((set - current) / 1000)}`;
  } else if (nextSunrise) {
    const nextRise = new Date(nextSunrise).getTime();
    if (Number.isFinite(nextRise) && nextRise > current) {
      countdown = `${t(locale, "sun.sunriseIn")} ${formatCountdown((nextRise - current) / 1000)}`;
    }
  }

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-2">
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="h-auto max-w-full overflow-visible">
        <line x1={28} y1={CY} x2={WIDTH - 28} y2={CY} stroke="currentColor" strokeOpacity={0.15} strokeWidth={1} />
        <path
          d={pathD}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.25}
          strokeWidth={1.5}
          strokeDasharray="2 6"
          strokeLinecap="round"
        />
        <circle cx={sunX} cy={sunY} r={5.5} fill="currentColor" opacity={isDaytime ? 1 : 0.4} />
      </svg>
      <div className="flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-widest opacity-60">
        <span>{formatClock(sunrise, locale)}</span>
        <span>
          {formatDuration(daylightDuration)} {t(locale, "sun.daylight")}
        </span>
        <span>{formatClock(sunset, locale)}</span>
      </div>
      {countdown && (
        <p className="font-mono text-[11px] uppercase tracking-widest opacity-40">{countdown}</p>
      )}
    </div>
  );
}
