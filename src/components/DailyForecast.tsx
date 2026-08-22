import type { DailyPoint } from "@/lib/open-meteo";
import { formatWeekday } from "@/lib/format";
import { t, type Locale } from "@/lib/i18n";
import WeatherIcon from "@/components/weather-icons";

type Props = {
  days: DailyPoint[];
  isDark: boolean;
  locale: Locale;
};

export default function DailyForecast({ days, isDark, locale }: Props) {
  const weekMin = Math.min(...days.map((day) => day.tempMin));
  const weekMax = Math.max(...days.map((day) => day.tempMax));
  const range = weekMax - weekMin || 1;

  return (
    <section className="w-full pb-2">
      <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.3em] opacity-60">{t(locale, "daily.heading")}</h2>
      <div className="flex flex-col">
        {days.map((day, index) => {
          const left = ((day.tempMin - weekMin) / range) * 100;
          const width = Math.max(((day.tempMax - day.tempMin) / range) * 100, 8);
          return (
            <div
              key={day.date}
              className={`grid grid-cols-[52px_28px_1fr_auto] items-center gap-3 rounded-xl px-2 py-2.5 transition-colors ${
                isDark ? "hover:bg-white/5" : "hover:bg-black/5"
              }`}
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
            </div>
          );
        })}
      </div>
    </section>
  );
}
