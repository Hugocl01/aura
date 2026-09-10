"use client";

import { useEffect, useState } from "react";

/**
 * Estado de conexión del navegador (eventos `online` / `offline`). Parte de
 * `true` y lee el valor real tras el montaje, para que el HTML del servidor y el
 * del cliente coincidan en la primera renderización.
 */
export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    // Diferido para no provocar un desajuste de hidratación.
    const id = setTimeout(() => setIsOnline(navigator.onLine), 0);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      clearTimeout(id);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
}
