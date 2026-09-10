/**
 * Lista de las últimas ciudades consultadas, persistida en `localStorage`.
 * Nunca sale del dispositivo. Todas las funciones son seguras de llamar aunque
 * `localStorage` no esté disponible o tenga contenido inválido.
 */
export type RecentPlace = { latitude: number; longitude: number; label: string };

const KEY = "weather-recent-places";
const MAX = 5;

export function readRecentPlaces(): RecentPlace[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Añade `place` al principio de la lista, elimina un duplicado previo (mismo
 * `label`) y recorta a {@link MAX}. Persiste y devuelve la lista resultante.
 */
export function pushRecentPlace(current: RecentPlace[], place: RecentPlace): RecentPlace[] {
  const next = [place, ...current.filter((p) => p.label !== place.label)].slice(0, MAX);
  window.localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function clearRecentPlaces(): RecentPlace[] {
  window.localStorage.removeItem(KEY);
  return [];
}
