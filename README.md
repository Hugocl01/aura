# Aura

Aplicación del tiempo que localiza al usuario con precisión sin comprometer su privacidad, con una estética minimalista y un fondo que reacciona en vivo a la condición meteorológica y la hora del día.

<!--
  Insignia de CI pendiente: una vez subido a GitHub, sustituye <usuario>/<repo> y descomenta:

  ![CI](https://github.com/<usuario>/<repo>/actions/workflows/ci.yml/badge.svg)
-->

<!--
  Capturas pendientes: coloca aquí 2-3 PNG/JPG en docs/screenshots/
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
- **PWA**: instalable, con caché offline de la última consulta y aviso de "sin conexión".
- **Accesible**: navegación por teclado en el buscador, roles ARIA, anuncios en vivo para lectores de pantalla.
- **Responsive**: de móvil a escritorio, con un layout de dos columnas en pantallas grandes.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript + Tailwind CSS
- [SWR](https://swr.vercel.app) para el fetching de datos
- [Open-Meteo](https://open-meteo.com) — clima, calidad del aire y búsqueda de ciudades, gratis y sin API key
- [BigDataCloud](https://www.bigdatacloud.com) — geocodificación inversa (coordenadas → nombre de lugar), gratis y sin API key
- [Vitest](https://vitest.dev) para los tests unitarios, con CI en GitHub Actions ([`.github/workflows/ci.yml`](.github/workflows/ci.yml))

No hay backend propio: todas las llamadas se hacen directamente desde el navegador.

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando         | Qué hace                          |
| --------------- | ---------------------------------- |
| `npm run dev`   | Servidor de desarrollo             |
| `npm run build` | Build de producción                |
| `npm run start` | Sirve el build de producción       |
| `npm run lint`  | ESLint                             |
| `npm test`      | Tests unitarios (Vitest)           |

## Despliegue

Antes de publicar, configura la variable de entorno `NEXT_PUBLIC_SITE_URL` con el dominio real (afecta a `sitemap.xml`, `robots.txt` y las tarjetas Open Graph). Ver [`src/lib/site.ts`](src/lib/site.ts).

## Estructura

```
src/
  app/            rutas, metadatos, manifest, iconos generados, páginas legales
  components/     UI (secciones de la app, iconos SVG propios)
  hooks/          geolocalización, estado de conexión
  lib/            fetch de datos, formateo, unidades, ciudades recientes, consejos
```

## Licencia

[MIT](LICENSE) © Hugo Cayón Laso
