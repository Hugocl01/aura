# Aura

Aplicación del tiempo que localiza al usuario con precisión sin comprometer su privacidad, con una estética minimalista y un fondo que reacciona en vivo a la condición meteorológica y la hora del día.

![CI](https://github.com/Hugocl01/aura/actions/workflows/ci.yml/badge.svg)

<!--
  Capturas pendientes: coloca 2-3 PNG/JPG en docs/screenshots/
  (p. ej. desktop-light.png, desktop-dark.png, mobile.png) y descomenta:

  ![Vista de escritorio](docs/screenshots/desktop-light.png)
  ![Vista de escritorio en oscuro](docs/screenshots/desktop-dark.png)
  ![Vista móvil](docs/screenshots/mobile.png)
-->

## Características

- **Ubicación precisa y privada**: Geolocation API nativa del navegador (con permiso explícito), sin trackers ni cuentas.
- **Datos completos**: temperatura, sensación térmica, humedad, viento (velocidad, dirección en grados, ráfagas), presión, nubosidad, índice UV, calidad del aire (AQI + PM2.5), polen, visibilidad, precipitación, amanecer/atardecer y comparación con el mismo momento de ayer. Todos los valores provienen directamente de Open-Meteo, sin estimaciones ni clasificaciones propias.
- **Pronóstico**: próximas 12 horas, tendencia de temperatura interactiva, gráfica de probabilidad de lluvia por hora y 7 días con detalle por día.
- **Fondo reactivo**: gradiente por condición y día/noche, con lluvia, nieve, niebla o tormenta animadas en CSS puro.
- **Unidades**: toggle °C/°F y km/h · mph, persistente.
- **Ciudades recientes**: guardadas localmente, sin servidor.
- **PWA**: instalable, con caché offline de la última consulta (Service Worker) y aviso de "sin conexión" con la hora de la última actualización.
- **Accesible**: navegación por teclado en el buscador, roles ARIA, anuncios en vivo para lectores de pantalla.
- **Responsive**: de móvil a escritorio, con un layout de dos columnas en pantallas grandes.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript + Tailwind CSS
- [SWR](https://swr.vercel.app) para el fetching de datos
- [Vitest](https://vitest.dev) para los tests unitarios, con CI en GitHub Actions ([`.github/workflows/ci.yml`](.github/workflows/ci.yml))

## Datos y APIs

No hay backend propio: todas las llamadas se hacen directamente desde el navegador, sin API key y sin almacenar nada en un servidor.

| Servicio | Endpoint | Uso | Qué se envía |
| --- | --- | --- | --- |
| [Open-Meteo](https://open-meteo.com) | `api.open-meteo.com/v1/forecast` | Tiempo actual, por horas y 7 días | Coordenadas |
| [Open-Meteo](https://open-meteo.com/en/docs/air-quality-api) | `air-quality-api.open-meteo.com/v1/air-quality` | Calidad del aire (AQI europeo, PM2.5, PM10, ozono) y polen (6 tipos) | Coordenadas |
| [Open-Meteo](https://open-meteo.com/en/docs/geocoding-api) | `geocoding-api.open-meteo.com/v1/search` | Búsqueda de ciudades | El texto que se escribe |
| [BigDataCloud](https://www.bigdatacloud.com) | `api.bigdatacloud.net/data/reverse-geocode-client` | Geocodificación inversa (coordenadas → nombre de lugar) | Coordenadas |

Los datos de polen proceden del modelo [Copernicus CAMS](https://atmosphere.copernicus.eu/) a través de Open-Meteo y solo están disponibles en Europa. Todos los valores se muestran tal cual los devuelve cada API, sin estimaciones ni clasificaciones propias. Cada servicio opera bajo su propia política de privacidad.

## Compatibilidad

Navegadores actuales (Chrome/Edge ≥ 111, Firefox ≥ 128, Safari ≥ 16.4, todos de 2023 en adelante). Tailwind CSS v4 usa `color-mix()` y `@property`, que no se pueden emular en versiones anteriores. Los efectos animados y las transiciones respetan `prefers-reduced-motion`, y la app funciona sin conexión con la última consulta cacheada.

## Desarrollo

Requiere Node.js ≥ 20.9.

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando             | Qué hace                                    |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | Servidor de desarrollo                      |
| `npm run build`     | Build de producción                         |
| `npm run start`     | Sirve el build de producción                |
| `npm run lint`      | ESLint                                      |
| `npm run typecheck` | Comprueba los tipos (`tsc --noEmit`)        |
| `npm test`          | Tests unitarios (Vitest)                    |

La CI ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) ejecuta `lint`, `typecheck`, `test` y `build` en cada push y pull request contra `main`.

## Despliegue

Antes de publicar, define la variable de entorno `NEXT_PUBLIC_SITE_URL` con el dominio real (afecta a `sitemap.xml`, `robots.txt` y las tarjetas Open Graph). Ver [`.env.example`](.env.example) y [`src/lib/site.ts`](src/lib/site.ts).

Al no haber backend, se puede desplegar como sitio estático o en cualquier hosting con soporte para Next.js (Vercel, Netlify, etc.).

## Estructura

```
src/
  app/            rutas, metadatos, manifest, iconos generados, páginas legales
  components/     UI (secciones de la app, iconos SVG propios)
  hooks/          geolocalización, estado de conexión
  lib/            fetch de datos (Open-Meteo, BigDataCloud), formateo, unidades, ciudades recientes
```

## Licencia

[MIT](LICENSE) © Hugo Cayón Laso
