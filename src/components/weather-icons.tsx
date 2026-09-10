/**
 * Iconos meteorológicos SVG propios (trazo, `currentColor`). El componente por
 * defecto `WeatherIcon` elige el icono según el código WMO y si es de día o de
 * noche (p. ej. sol vs. luna para "despejado").
 */
import { getCondition } from "@/lib/weather-codes";

type IconProps = { className?: string };

const CLOUD_PATH =
  "M6.5 17.5a4 4 0 0 1-.5-7.96 5 5 0 0 1 9.71-1.44A3.5 3.5 0 0 1 16 17.5H6.5Z";

function SunIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" className={className}>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2.5v2.5M12 19v2.5M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2.5 12H5M19 12h2.5M4.2 19.8L6 18M18 6l1.8-1.8" />
    </svg>
  );
}

function MoonIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" />
    </svg>
  );
}

function CloudIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={CLOUD_PATH} />
    </svg>
  );
}

function CloudSunIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="16" cy="7" r="2.6" />
      <path d="M16 2.8v1.4M20.2 7h-1.4M19 3.8l-1 1" />
      <path d={CLOUD_PATH} />
    </svg>
  );
}

function CloudMoonIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 8.3a3 3 0 1 1-3.3-3.2A2.4 2.4 0 0 0 19 8.3Z" />
      <path d={CLOUD_PATH} />
    </svg>
  );
}

function FogIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" className={className}>
      <path d="M4 8h13M3 12h16M4 16h13M8 20h9" />
    </svg>
  );
}

function RainIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={CLOUD_PATH} />
      <path d="M8 19.5 7 21.5M12 19.5l-1 2M16 19.5l-1 2" />
    </svg>
  );
}

function SnowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={CLOUD_PATH} />
      <path d="M8 19.5v3M6.6 20l2.8 1M9.4 20l-2.8 1M16 19.5v3M14.6 20l2.8 1M17.4 20l-2.8 1" />
    </svg>
  );
}

function ThunderstormIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={CLOUD_PATH} />
      <path d="M12.5 15.5 10 20h3l-1.5 3.5" />
    </svg>
  );
}

export function LocateIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" />
    </svg>
  );
}

type WeatherIconProps = {
  code: number;
  isDay: boolean;
  className?: string;
};

export default function WeatherIcon({ code, isDay, className = "h-6 w-6" }: WeatherIconProps) {
  const theme = getCondition(code);

  switch (theme) {
    case "clear":
      return isDay ? <SunIcon className={className} /> : <MoonIcon className={className} />;
    case "cloudy":
      return isDay ? <CloudSunIcon className={className} /> : <CloudMoonIcon className={className} />;
    case "fog":
      return <FogIcon className={className} />;
    case "drizzle":
    case "rain":
      return <RainIcon className={className} />;
    case "snow":
      return <SnowIcon className={className} />;
    case "thunderstorm":
      return <ThunderstormIcon className={className} />;
    default:
      return <CloudIcon className={className} />;
  }
}
