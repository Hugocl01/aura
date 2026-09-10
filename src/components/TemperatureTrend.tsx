"use client";

/**
 * Mini-gráfica de la evolución de la temperatura (-6 h a +12 h). Al pasar el
 * puntero o el dedo se marca el punto más cercano y se muestra su hora y su
 * temperatura exactas. El coordenado del sistema SVG es fijo (`viewBox`) y el
 * `<svg>` escala con `width: 100%`.
 */
import { useState } from "react";
import type { TrendPoint } from "@/lib/open-meteo";
import { formatClock, formatWeekday } from "@/lib/format";
import { t, type Locale } from "@/lib/i18n";

type Props = {
  points: TrendPoint[];
  /** Hora exacta del punto "ahora" (para el marcador fijo). */
  now: string;
  locale: Locale;
};

const WIDTH = 280;
const HEIGHT = 56;

export default function TemperatureTrend({ points, now, locale }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (points.length < 2) return null;

  const temps = points.map((p) => p.temperature);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const range = max - min || 1;
  const stepX = WIDTH / (points.length - 1);

  // Puntos repartidos a lo ancho; y invertida (SVG crece hacia abajo) con 4 px
  // de margen arriba y abajo para que el trazo no se corte.
  const coords = points.map((p, i) => ({
    x: i * stepX,
    y: HEIGHT - ((p.temperature - min) / range) * (HEIGHT - 8) - 4,
  }));

  const pathD = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(" ");
  const areaD = `${pathD} L ${WIDTH} ${HEIGHT} L 0 ${HEIGHT} Z`;

  const nowIndex = points.findIndex((p) => p.time === now);
  const nowPoint = nowIndex >= 0 ? coords[nowIndex] : null;

  const active = activeIndex !== null ? { point: coords[activeIndex], data: points[activeIndex] } : null;

  // Traduce la x del puntero (en píxeles de pantalla) al índice de punto más
  // cercano. `touch-pan-y` deja el scroll vertical libre en móvil.
  function handlePointer(event: React.PointerEvent<SVGSVGElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const fraction = (event.clientX - rect.left) / rect.width;
    const index = Math.min(Math.max(Math.round(fraction * (points.length - 1)), 0), points.length - 1);
    setActiveIndex(index);
  }

  const activeDay =
    active && new Date(active.data.time).getDate() !== new Date(now).getDate()
      ? `${formatWeekday(active.data.time, 1, locale)} `
      : "";

  return (
    <div className="flex w-full max-w-xs flex-col gap-1">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="w-full touch-pan-y overflow-visible"
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
        onPointerLeave={() => setActiveIndex(null)}
        role="img"
        aria-label={t(locale, "trend.label")}
      >
        <path d={areaD} fill="currentColor" opacity={0.08} />
        <path
          d={pathD}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.6}
        />
        {nowPoint && <circle cx={nowPoint.x} cy={nowPoint.y} r={3} fill="currentColor" />}
        {active && (
          <g>
            <line
              x1={active.point.x}
              y1={0}
              x2={active.point.x}
              y2={HEIGHT}
              stroke="currentColor"
              strokeWidth={1}
              strokeOpacity={0.35}
            />
            <circle cx={active.point.x} cy={active.point.y} r={3.5} fill="currentColor" />
          </g>
        )}
      </svg>
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest opacity-40">
        <span>{Math.round(min)}°</span>
        <span className={active ? "opacity-100" : ""}>
          {active
            ? `${activeDay}${formatClock(active.data.time, locale)} · ${Math.round(active.data.temperature)}°`
            : t(locale, "trend.label")}
        </span>
        <span>{Math.round(max)}°</span>
      </div>
    </div>
  );
}
