import { localeTag, t, type Locale } from "@/lib/i18n";

export function formatHour(iso: string, locale: Locale) {
  return new Date(iso).toLocaleTimeString(localeTag(locale), { hour: "2-digit", hour12: false });
}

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

export function formatDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.round((seconds % 3600) / 60);
  return `${hours}h ${minutes}m`;
}

export function formatCountdown(seconds: number) {
  const totalMinutes = Math.max(Math.round(seconds / 60), 0);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours === 0 ? `${minutes} min` : `${hours} h ${minutes} min`;
}

export function formatRelativeTime(fromMs: number, locale: Locale, nowMs = Date.now()) {
  const diffMinutes = Math.round((fromMs - nowMs) / 60000);
  const rtf = new Intl.RelativeTimeFormat(localeTag(locale), { numeric: "auto" });
  if (Math.abs(diffMinutes) < 60) return rtf.format(diffMinutes, "minute");
  if (Math.abs(diffMinutes) < 60 * 24) return rtf.format(Math.round(diffMinutes / 60), "hour");
  return rtf.format(Math.round(diffMinutes / (60 * 24)), "day");
}
