// Service Worker de Aura (PWA). Estrategias:
//  - App shell ("/"): precache en install; en runtime, cache-first con
//    revalidación en segundo plano (stale-while-revalidate).
//  - APIs de Open-Meteo (*.open-meteo.com): network-first con fallback a caché,
//    para que la última consulta siga disponible sin conexión.
//  - Todo lo demás y `/_next/*`: se deja pasar a la red.
//
// Sube el número de versión al cambiar este archivo: al activarse, el Service
// Worker borra las cachés cuyo nombre no coincida con CACHE_NAME.
const CACHE_NAME = "aura-v1";
const APP_SHELL = ["/"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const isWeatherApi = url.hostname.endsWith("open-meteo.com");

  if (isWeatherApi) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request)),
    );
    return;
  }

  if (url.origin === self.location.origin && !url.pathname.startsWith("/_next/")) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const network = fetch(request)
          .then((response) => {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            return response;
          })
          .catch(() => cached);
        return cached || network;
      }),
    );
  }
});
