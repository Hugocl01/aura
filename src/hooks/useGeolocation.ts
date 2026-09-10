"use client";

import { useCallback, useState } from "react";
import type { TranslationKey } from "@/lib/i18n";

type Coords = { latitude: number; longitude: number };
type Status = "idle" | "loading" | "success" | "error" | "unsupported";

/**
 * Envuelve la Geolocation API del navegador. No pide permiso hasta que se llama
 * a `locate()`. `error` es una clave de i18n lista para pasar a `t()`.
 */
export function useGeolocation() {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<TranslationKey | null>(null);

  const locate = useCallback(() => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      setStatus("unsupported");
      return;
    }

    setStatus("loading");
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setStatus("success");
      },
      (err) => {
        setError(err.code === err.PERMISSION_DENIED ? "location.permissionDenied" : "location.unavailable");
        setStatus("error");
      },
      // maximumAge: acepta una posición de hasta 5 min; para el tiempo sobra.
      { enableHighAccuracy: true, timeout: 10_000, maximumAge: 5 * 60 * 1000 },
    );
  }, []);

  return { coords, status, error, locate };
}
