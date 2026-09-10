/**
 * Capa de partículas animadas sobre el gradiente de fondo: lluvia, nieve,
 * niebla o nubes a la deriva según la condición. Todo en CSS (keyframes en
 * `globals.css`) y oculto con `motion-reduce`.
 */
import type { WeatherTheme } from "@/lib/weather-codes";

type Props = {
  theme: WeatherTheme;
};

const RAIN_COUNT = 36;
const SNOW_COUNT = 26;

// Generador determinista: las posiciones deben ser idénticas en servidor y
// cliente para no romper la hidratación (Math.random no valdría).
function pseudoRandom(i: number, salt: number) {
  return ((i * 53 + salt * 17) % 997) / 997;
}

const raindrops = Array.from({ length: RAIN_COUNT }, (_, i) => ({
  left: pseudoRandom(i, 1) * 100,
  duration: 0.6 + pseudoRandom(i, 2) * 0.7,
  delay: pseudoRandom(i, 3) * 2,
}));

const snowflakes = Array.from({ length: SNOW_COUNT }, (_, i) => ({
  left: pseudoRandom(i, 4) * 100,
  duration: 7 + pseudoRandom(i, 5) * 6,
  delay: pseudoRandom(i, 6) * 6,
  size: 2 + pseudoRandom(i, 7) * 3,
}));

export default function WeatherBackground({ theme }: Props) {
  if (theme === "rain" || theme === "drizzle" || theme === "thunderstorm") {
    const isLight = theme === "drizzle";
    return (
      <div className="pointer-events-none fixed inset-0 overflow-hidden motion-reduce:hidden">
        {raindrops.map((drop, i) => (
          <span
            key={i}
            className="absolute top-[-8%] w-px bg-current"
            style={{
              left: `${drop.left}%`,
              height: isLight ? 9 : 20,
              opacity: isLight ? 0.25 : 0.4,
              animation: `rainfall ${drop.duration}s linear ${drop.delay}s infinite`,
            }}
          />
        ))}
        {theme === "thunderstorm" && (
          <div className="animate-lightning absolute inset-0 bg-white" />
        )}
      </div>
    );
  }

  if (theme === "snow") {
    return (
      <div className="pointer-events-none fixed inset-0 overflow-hidden motion-reduce:hidden">
        {snowflakes.map((flake, i) => (
          <span
            key={i}
            className="absolute top-[-5%] rounded-full bg-current opacity-70"
            style={{
              left: `${flake.left}%`,
              width: flake.size,
              height: flake.size,
              animation: `snowfall ${flake.duration}s linear ${flake.delay}s infinite`,
            }}
          />
        ))}
      </div>
    );
  }

  if (theme === "fog") {
    return (
      <div className="pointer-events-none fixed inset-0 overflow-hidden opacity-[0.14] motion-reduce:hidden">
        <div className="animate-drift-slow absolute inset-x-[-20%] top-[30%] h-24 rounded-full bg-current blur-3xl" />
        <div className="animate-drift-slower absolute inset-x-[-20%] top-[65%] h-32 rounded-full bg-current blur-3xl" />
      </div>
    );
  }

  if (theme === "cloudy") {
    return (
      <div className="pointer-events-none fixed inset-0 overflow-hidden opacity-[0.08] motion-reduce:hidden">
        <div className="animate-drift-slow absolute -left-1/4 top-[20%] h-40 w-2/3 rounded-full bg-current blur-3xl" />
        <div className="animate-drift-slower absolute -right-1/4 top-[68%] h-32 w-1/2 rounded-full bg-current blur-3xl" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 opacity-[0.05] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:22px_22px]" />
  );
}
