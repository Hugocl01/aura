import type { TrendPoint } from "@/lib/open-meteo";
import { t, type Locale } from "@/lib/i18n";

type Props = {
  points: TrendPoint[];
  now: string;
  locale: Locale;
};

const WIDTH = 280;
const HEIGHT = 56;

export default function TemperatureTrend({ points, now, locale }: Props) {
  if (points.length < 2) return null;

  const temps = points.map((p) => p.temperature);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const range = max - min || 1;
  const stepX = WIDTH / (points.length - 1);

  const coords = points.map((p, i) => ({
    x: i * stepX,
    y: HEIGHT - ((p.temperature - min) / range) * (HEIGHT - 8) - 4,
  }));

  const pathD = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(" ");
  const areaD = `${pathD} L ${WIDTH} ${HEIGHT} L 0 ${HEIGHT} Z`;

  const nowIndex = points.findIndex((p) => p.time === now);
  const nowPoint = nowIndex >= 0 ? coords[nowIndex] : null;

  return (
    <div className="flex w-full max-w-xs flex-col gap-1">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full overflow-visible">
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
      </svg>
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest opacity-40">
        <span>{Math.round(min)}°</span>
        <span>{t(locale, "trend.label")}</span>
        <span>{Math.round(max)}°</span>
      </div>
    </div>
  );
}
