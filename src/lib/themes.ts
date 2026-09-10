/**
 * Gradiente de fondo por condición meteorológica y momento (día/noche, según el
 * flag `is_day` de la API). `isDark` indica si sobre ese fondo el texto debe ir
 * en claro; algunas condiciones (lluvia, tormenta) son oscuras también de día.
 */
import type { WeatherTheme } from "@/lib/weather-codes";

type ThemeVariant = {
  background: string;
  isDark: boolean;
};

export const THEMES: Record<WeatherTheme, { day: ThemeVariant; night: ThemeVariant }> = {
  clear: {
    day: { background: "linear-gradient(160deg, #8ec5fc 0%, #e0f7fa 100%)", isDark: false },
    night: { background: "linear-gradient(160deg, #0f172a 0%, #1e293b 100%)", isDark: true },
  },
  cloudy: {
    day: { background: "linear-gradient(160deg, #b6c3cf 0%, #e2ebf0 100%)", isDark: false },
    night: { background: "linear-gradient(160deg, #23272f 0%, #3a3f47 100%)", isDark: true },
  },
  fog: {
    day: { background: "linear-gradient(160deg, #c9c4bd 0%, #eef0f2 100%)", isDark: false },
    night: { background: "linear-gradient(160deg, #2b2b2b 0%, #4a4a4a 100%)", isDark: true },
  },
  drizzle: {
    day: { background: "linear-gradient(160deg, #7f97c4 0%, #e4efe9 100%)", isDark: false },
    night: { background: "linear-gradient(160deg, #1a1f2b 0%, #2b3245 100%)", isDark: true },
  },
  rain: {
    day: { background: "linear-gradient(160deg, #4b6cb7 0%, #182848 100%)", isDark: true },
    night: { background: "linear-gradient(160deg, #0f2027 0%, #203a43 60%, #2c5364 100%)", isDark: true },
  },
  snow: {
    day: { background: "linear-gradient(160deg, #cfd9e8 0%, #ffffff 100%)", isDark: false },
    night: { background: "linear-gradient(160deg, #3a3d5c 0%, #6a6f9c 100%)", isDark: true },
  },
  thunderstorm: {
    day: { background: "linear-gradient(160deg, #232526 0%, #414345 100%)", isDark: true },
    night: { background: "linear-gradient(160deg, #000000 0%, #232526 100%)", isDark: true },
  },
};
