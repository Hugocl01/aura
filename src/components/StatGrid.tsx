import type { CurrentWeather, DailyPoint } from "@/lib/open-meteo";
import type { AirQuality } from "@/lib/air-quality";
import { aqiDescriptor } from "@/lib/air-quality";
import { beaufortKey, degreesToCompass, uvDescriptor } from "@/lib/format";
import { toKmh, windUnitLabel, type UnitSystem } from "@/lib/units";
import { t, type Locale } from "@/lib/i18n";
import {
  ThermometerIcon,
  DropletIcon,
  GaugeIcon,
  EyeIcon,
  UmbrellaIcon,
  CloudCoverIcon,
  SunHazeIcon,
  WindArrowIcon,
  AirIcon,
} from "@/components/stat-icons";

type Props = {
  current: CurrentWeather;
  today: DailyPoint;
  isDark: boolean;
  units: UnitSystem;
  locale: Locale;
  airQuality?: AirQuality;
};

export default function StatGrid({ current, today, isDark, units, locale, airQuality }: Props) {
  const uv = uvDescriptor(current.uvIndex ?? 0);
  const aqi = airQuality?.europeanAqi != null ? aqiDescriptor(airQuality.europeanAqi) : null;
  const windLabel = windUnitLabel(units);
  const beaufort = t(locale, beaufortKey(toKmh(current.windSpeed, units)));
  const cardClass = `flex flex-col justify-between gap-3 rounded-2xl border p-4 backdrop-blur-md ${
    isDark ? "border-white/10 bg-white/5" : "border-black/5 bg-white/40"
  }`;
  const labelClass = "flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] opacity-50";
  const valueClass = "font-mono text-2xl tabular-nums";
  const subClass = "font-mono text-[11px] opacity-50";
  const iconClass = "h-3.5 w-3.5 shrink-0";

  return (
    <section className="w-full">
      <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.3em] opacity-60">{t(locale, "stats.heading")}</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
        <div className={cardClass}>
          <span className={labelClass}>
            <ThermometerIcon className={iconClass} /> {t(locale, "hero.feelsLike")}
          </span>
          <span className={valueClass}>{Math.round(current.apparentTemperature)}°</span>
        </div>

        <div className={cardClass}>
          <span className={labelClass}>
            <DropletIcon className={iconClass} /> {t(locale, "stats.humidity")}
          </span>
          <span className={valueClass}>{current.humidity}%</span>
        </div>

        <div className={cardClass}>
          <span className={labelClass}>
            <WindArrowIcon className={iconClass} degrees={current.windDirection} /> {t(locale, "stats.wind")}
          </span>
          <span className={valueClass}>
            {Math.round(current.windSpeed)} <span className="text-sm">{windLabel}</span>
          </span>
          <span className={subClass}>
            {degreesToCompass(current.windDirection, locale)} · {beaufort}
          </span>
          <span className={subClass}>
            {t(locale, "stats.gusts")} {Math.round(current.windGusts)} {windLabel}
          </span>
        </div>

        <div className={cardClass}>
          <span className={labelClass}>
            <GaugeIcon className={iconClass} /> {t(locale, "stats.pressure")}
          </span>
          <span className={valueClass}>
            {Math.round(current.pressure)} <span className="text-sm">hPa</span>
          </span>
        </div>

        <div className={cardClass}>
          <span className={labelClass}>
            <CloudCoverIcon className={iconClass} /> {t(locale, "stats.cloudCover")}
          </span>
          <span className={valueClass}>{current.cloudCover}%</span>
        </div>

        <div className={cardClass}>
          <span className={labelClass}>
            <SunHazeIcon className={iconClass} /> {t(locale, "stats.uvIndex")}
          </span>
          <div className="flex items-center gap-2">
            <span className={valueClass}>{current.uvIndex !== null ? Math.round(current.uvIndex) : "–"}</span>
            <span
              className="rounded-full px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider"
              style={{
                backgroundColor: `${uv.colorDark}33`,
                color: isDark ? uv.colorDark : uv.colorLight,
              }}
            >
              {t(locale, uv.key)}
            </span>
          </div>
        </div>

        {current.visibility !== null && (
          <div className={cardClass}>
            <span className={labelClass}>
              <EyeIcon className={iconClass} /> {t(locale, "stats.visibility")}
            </span>
            <span className={valueClass}>
              {Math.round(current.visibility / 1000)} <span className="text-sm">km</span>
            </span>
          </div>
        )}

        <div className={cardClass}>
          <span className={labelClass}>
            <UmbrellaIcon className={iconClass} /> {t(locale, "stats.precipitationToday")}
          </span>
          <span className={valueClass}>
            {today.precipitationSum} <span className="text-sm">mm</span>
          </span>
          <span className={subClass}>
            {today.precipitationProbabilityMax}% {t(locale, "stats.probability")}
          </span>
        </div>

        <div className={cardClass}>
          <span className={labelClass}>
            <ThermometerIcon className={iconClass} /> {t(locale, "stats.maxFeelsLike")}
          </span>
          <span className={valueClass}>
            {Math.round(today.apparentMax)}° <span className="opacity-50">{Math.round(today.apparentMin)}°</span>
          </span>
        </div>

        {aqi && (
          <div className={cardClass}>
            <span className={labelClass}>
              <AirIcon className={iconClass} /> {t(locale, "stats.airQuality")}
            </span>
            <div className="flex items-center gap-2">
              <span className={valueClass}>{Math.round(airQuality!.europeanAqi!)}</span>
              <span
                className="rounded-full px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider"
                style={{
                  backgroundColor: `${aqi.colorDark}33`,
                  color: isDark ? aqi.colorDark : aqi.colorLight,
                }}
              >
                {t(locale, aqi.key)}
              </span>
            </div>
            {airQuality?.pm2_5 != null && (
              <span className={subClass}>PM2.5 {Math.round(airQuality.pm2_5)} µg/m³</span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
