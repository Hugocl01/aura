/**
 * Constantes del sitio para metadatos, SEO y páginas legales.
 *
 * En producción hay que definir `NEXT_PUBLIC_SITE_URL` con el dominio real: de
 * ella dependen `sitemap.xml`, `robots.txt` y las tarjetas Open Graph.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const SITE_NAME = "Aura";
export const SITE_DESCRIPTION = "El tiempo en tu ubicación, al instante.";

/** Enlaces de contacto del titular, usados en el aviso legal y la privacidad. */
export const PORTFOLIO_URL = "https://hugocl.es/";
export const LINKEDIN_URL = "https://www.linkedin.com/in/hugo-cayon-laso/";
export const GITHUB_URL = "https://github.com/Hugocl01";
