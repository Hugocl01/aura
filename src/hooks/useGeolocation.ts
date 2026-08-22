"use client";

import { useCallback, useState } from "react";
import type { TranslationKey } from "@/lib/i18n";

type Coords = { latitude: number; longitude: number };
type Status = "idle" | "loading" | "success" | "error" | "unsupported";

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
      { enableHighAccuracy: true, timeout: 10_000, maximumAge: 5 * 60 * 1000 },
    );
  }, []);

  return { coords, status, error, locate };
}
