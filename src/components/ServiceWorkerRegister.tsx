"use client";

import { useEffect } from "react";

/**
 * Registra el Service Worker (`public/sw.js`) solo en producción. En desarrollo
 * elimina cualquier registro previo para que el código nuevo no quede tapado por
 * una versión cacheada. No renderiza nada.
 */
export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    if (process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    } else {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        registrations.forEach((registration) => registration.unregister());
      });
    }
  }, []);

  return null;
}
