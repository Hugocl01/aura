/**
 * Geocodificación inversa con BigDataCloud: coordenadas → nombre de lugar
 * legible ("Ciudad, Región, País"). Se usa solo para etiquetar la ubicación del
 * usuario; no se envían coordenadas a ningún otro sitio. Devuelve `null` si la
 * petición falla o no hay nombre.
 */
import type { Locale } from "@/lib/i18n";

export async function reverseGeocode(latitude: number, longitude: number, locale: Locale): Promise<string | null> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    localityLanguage: locale,
  });

  const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?${params.toString()}`);
  if (!res.ok) return null;

  const data = await res.json();
  const city = data.city || data.locality;
  // Descarta partes vacías y repetidas (p. ej. ciudad-estado donde ciudad = región).
  const parts = [city, data.principalSubdivision, data.countryName].filter(
    (part, index, all) => Boolean(part) && all.indexOf(part) === index,
  );
  return parts.join(", ") || null;
}
