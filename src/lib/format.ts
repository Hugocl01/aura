/**
 * Formateo localizado de fechas y horas para la UI. Las cadenas ISO de
 * Open-Meteo vienen sin zona horaria (hora local del lugar consultado, gracias a
 * `timezone=auto`), así que `new Date(iso)` las interpreta como hora local del
 * dispositivo; las diferencias entre dos de esas fechas siguen siendo correctas.
 */
import { localeTag, t, type Locale } from "@/lib/i18n";

/** Hora en formato 24 h, p. ej. "18". */
export function formatHour(iso: string, locale: Locale) {
  return new Date(iso).toLocaleTimeString(localeTag(locale), { hour: "2-digit", hour12: false });
}

/** Día de la semana abreviado; `index === 0` devuelve "Hoy" / "Today". */
export function formatWeekday(iso: string, index: number, locale: Locale) {
  if (index === 0) return t(locale, "daily.today");
  const label = new Date(iso).toLocaleDateString(localeTag(locale), { weekday: "short" });
  return label.replace(".", "");
}

export function formatClock(iso: string, locale: Locale) {
  return new Date(iso).toLocaleTimeString(localeTag(locale), {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

/** Duración compacta a partir de segundos, p. ej. "9h 41m" (para las horas de luz). */
export function formatDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.round((seconds % 3600) / 60);
  return `${hours}h ${minutes}m`;
}

/** Cuenta atrás legible, p. ej. "20 min" o "2 h 14 min". Nunca negativa. */
export function formatCountdown(seconds: number) {
  const totalMinutes = Math.max(Math.round(seconds / 60), 0);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours === 0 ? `${minutes} min` : `${hours} h ${minutes} min`;
}

/**
 * Tiempo relativo localizado ("hace 5 minutos" / "5 minutes ago"), vía
 * `Intl.RelativeTimeFormat`. Se usa para indicar la antigüedad de la caché
 * offline. `nowMs` es inyectable para los tests.
 */
export function formatRelativeTime(fromMs: number, locale: Locale, nowMs = Date.now()) {
  const diffMinutes = Math.round((fromMs - nowMs) / 60000);
  const rtf = new Intl.RelativeTimeFormat(localeTag(locale), { numeric: "auto" });
  if (Math.abs(diffMinutes) < 60) return rtf.format(diffMinutes, "minute");
  if (Math.abs(diffMinutes) < 60 * 24) return rtf.format(Math.round(diffMinutes / 60), "hour");
  return rtf.format(Math.round(diffMinutes / (60 * 24)), "day");
}
