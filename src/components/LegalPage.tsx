"use client";

/**
 * Aviso legal y política de privacidad en el idioma elegido. Es un componente
 * cliente porque la preferencia de idioma solo vive en `localStorage`; se lee
 * tras el montaje (con `navigator.language` como respaldo), igual que en las
 * páginas de error y 404. Para un visitante en inglés hay un breve instante en
 * español antes de la hidratación, algo asumible en páginas legales.
 */
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { localeTag, readStoredLocale, t, type Locale } from "@/lib/i18n";
import { GITHUB_URL, LINKEDIN_URL, PORTFOLIO_URL } from "@/lib/site";

/**
 * Fecha de la última revisión de los textos legales. Con hora explícita para que
 * `new Date` la interprete como local y no como UTC (que adelantaría un día en
 * husos al oeste de Greenwich).
 */
const UPDATED_ISO = "2026-09-10T00:00:00";

type Doc = "legal" | "privacy";

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function ContactLinks() {
  return (
    <>
      <Ext href={PORTFOLIO_URL}>hugocl.es</Ext> · <Ext href={LINKEDIN_URL}>LinkedIn</Ext> ·{" "}
      <Ext href={GITHUB_URL}>GitHub</Ext>
    </>
  );
}

export default function LegalPage({ doc }: { doc: Doc }) {
  const [locale, setLocale] = useState<Locale>("es");

  useEffect(() => {
    const id = setTimeout(() => {
      const stored = readStoredLocale();
      if (stored) setLocale(stored);
      else if (navigator.language?.toLowerCase().startsWith("en")) setLocale("en");
    }, 0);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const updated = new Date(UPDATED_ISO).toLocaleDateString(localeTag(locale), {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const article = doc === "legal" ? legalNotice(locale) : privacyPolicy(locale);

  return (
    <div
      className="safe-area min-h-dvh w-full text-white"
      style={{ background: "linear-gradient(160deg, #4b6cb7 0%, #182848 100%)" }}
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-6 py-16 sm:px-8">
        <Link
          href="/"
          className="font-mono text-xs uppercase tracking-[0.3em] opacity-60 transition-opacity hover:opacity-100"
        >
          ← {t(locale, "legal.back")}
        </Link>

        <header className="flex flex-col gap-2">
          <h1 className="font-mono text-2xl font-medium">{article.title}</h1>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-50">
            {t(locale, "legal.updated")}: {updated}
          </p>
        </header>

        <div className="flex flex-col gap-6 text-sm leading-relaxed opacity-90 [&_h2]:mt-2 [&_h2]:font-mono [&_h2]:text-xs [&_h2]:uppercase [&_h2]:tracking-[0.25em] [&_h2]:opacity-60 [&_a]:underline [&_a]:underline-offset-2">
          {article.body}
        </div>
      </div>
    </div>
  );
}

function legalNotice(locale: Locale): { title: string; body: ReactNode } {
  if (locale === "en") {
    return {
      title: "Legal notice",
      body: (
        <>
          <p>
            In compliance with the information duty under Article 10 of Spanish Law 34/2002 of 11 July, on
            Information Society Services and Electronic Commerce (LSSI-CE), the following details are provided:
          </p>

          <ul className="list-inside list-disc">
            <li>Owner: Hugo Cayón Laso</li>
            <li>
              Contact: <ContactLinks />
            </li>
            <li>Purpose of the site: personal portfolio project, informational weather app.</li>
          </ul>

          <h2>Purpose</h2>
          <p>
            This website is a personal, non-commercial project, built for demonstration and developer-portfolio
            purposes.
          </p>

          <h2>Intellectual property and data sources</h2>
          <p>
            The code and design of this site belong to its author. The data comes from external services, each under
            its own terms of use:
          </p>
          <ul className="list-inside list-disc">
            <li>
              Weather, air quality and pollen: <Ext href="https://open-meteo.com">Open-Meteo</Ext>. Pollen data comes
              from the Copernicus (CAMS) model via Open-Meteo.
            </li>
            <li>
              City search: <Ext href="https://open-meteo.com">Open-Meteo</Ext> geocoding API.
            </li>
            <li>
              Place name from your location: <Ext href="https://www.bigdatacloud.com">BigDataCloud</Ext>.
            </li>
          </ul>

          <h2>Liability</h2>
          <p>
            Weather and air-quality data are provided &ldquo;as is&rdquo;, with no guarantee of accuracy or
            continuous availability. This information must not be used for decisions requiring critical precision
            (for example, air, maritime or similar safety).
          </p>
        </>
      ),
    };
  }

  return {
    title: "Aviso legal",
    body: (
      <>
        <p>
          En cumplimiento del deber de información del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de
          la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilitan los siguientes datos:
        </p>

        <ul className="list-inside list-disc">
          <li>Titular: Hugo Cayón Laso</li>
          <li>
            Contacto: <ContactLinks />
          </li>
          <li>Finalidad del sitio: proyecto personal de portfolio, aplicación informativa del tiempo.</li>
        </ul>

        <h2>Objeto</h2>
        <p>
          Este sitio web es un proyecto personal sin finalidad comercial, desarrollado con fines demostrativos y de
          portfolio como desarrollador.
        </p>

        <h2>Propiedad intelectual y fuentes de datos</h2>
        <p>
          El código y el diseño de este sitio son propiedad de su autor. Los datos proceden de servicios externos,
          cada uno bajo su correspondiente licencia de uso:
        </p>
        <ul className="list-inside list-disc">
          <li>
            Datos meteorológicos, calidad del aire y polen: <Ext href="https://open-meteo.com">Open-Meteo</Ext>. El
            polen procede del modelo Copernicus (CAMS) a través de Open-Meteo.
          </li>
          <li>
            Búsqueda de ciudades: API de geocodificación de <Ext href="https://open-meteo.com">Open-Meteo</Ext>.
          </li>
          <li>
            Nombre del lugar a partir de tu ubicación:{" "}
            <Ext href="https://www.bigdatacloud.com">BigDataCloud</Ext>.
          </li>
        </ul>

        <h2>Responsabilidad</h2>
        <p>
          Los datos meteorológicos y de calidad del aire se ofrecen &ldquo;tal cual&rdquo;, sin garantía de exactitud
          ni disponibilidad continua. No debe usarse esta información para decisiones que requieran precisión crítica
          (por ejemplo, seguridad aérea, marítima o similar).
        </p>
      </>
    ),
  };
}

function privacyPolicy(locale: Locale): { title: string; body: ReactNode } {
  if (locale === "en") {
    return {
      title: "Privacy policy",
      body: (
        <>
          <p>
            This app is designed to work without collecting personal data. No cookies, no analytics, no ads and no
            user accounts.
          </p>

          <h2>Location</h2>
          <p>
            If you grant permission, your browser shares your approximate location, directly from your device, with
            Open-Meteo (for weather and air quality) and with BigDataCloud (only to turn your coordinates into the
            name of the nearest city and show it on screen). None of these requests go through a server of ours.
          </p>

          <h2>Local storage</h2>
          <p>
            The app stores a few preferences in your browser&rsquo;s local storage (<code>localStorage</code>), never
            on a server of ours:
          </p>
          <ul className="list-inside list-disc">
            <li>Units (°C/°F and km/h · mph).</li>
            <li>Interface language.</li>
            <li>Your list of recent cities, if you use it.</li>
            <li>The time of your last check, to tell you how long ago it was updated when you&rsquo;re offline.</li>
          </ul>
          <p>
            In addition, so it can work offline, the Service Worker keeps in your browser&rsquo;s cache the latest
            responses from Open-Meteo (whose URL includes your coordinates). All of this stays on your device; you
            can delete it at any time by clearing the site&rsquo;s data.
          </p>

          <h2>Third parties</h2>
          <p>Every request goes directly from your browser, without passing through a server of ours:</p>
          <ul className="list-inside list-disc">
            <li>
              <Ext href="https://open-meteo.com">Open-Meteo</Ext>: weather and air quality (receives your
              coordinates), pollen (coordinates; the data comes from the Copernicus CAMS service via Open-Meteo) and
              city search (receives the text you type, not your location).
            </li>
            <li>
              <Ext href="https://www.bigdatacloud.com">BigDataCloud</Ext>: turns your coordinates into the place
              name, only if you use geolocation.
            </li>
          </ul>
          <p>
            Each service operates under its own privacy policy; we do not share any other data of yours with them.
          </p>

          <h2>Your rights</h2>
          <p>
            Since we don&rsquo;t store personal data on our own servers, there is nothing for us to rectify or
            delete. You can remove the saved preferences at any time by clearing your browser&rsquo;s local storage
            for this site.
          </p>

          <h2>Contact</h2>
          <p>
            For any questions about this policy you can contact the owner via their{" "}
            <Ext href={PORTFOLIO_URL}>portfolio</Ext>, <Ext href={LINKEDIN_URL}>LinkedIn</Ext> or{" "}
            <Ext href={GITHUB_URL}>GitHub</Ext>.
          </p>
        </>
      ),
    };
  }

  return {
    title: "Política de privacidad",
    body: (
      <>
        <p>
          Esta aplicación está diseñada para funcionar sin recopilar datos personales. No usamos cookies, no hay
          analítica, no hay publicidad y no existen cuentas de usuario.
        </p>

        <h2>Ubicación</h2>
        <p>
          Si concedes permiso, tu navegador comparte tu ubicación aproximada, directamente desde tu dispositivo, con
          Open-Meteo (para el tiempo y la calidad del aire) y con BigDataCloud (únicamente para traducir tus
          coordenadas al nombre de la ciudad más cercana y mostrártelo en pantalla). Ninguna de esas consultas pasa
          por un servidor nuestro.
        </p>

        <h2>Almacenamiento local</h2>
        <p>
          La aplicación guarda unas pocas preferencias en el almacenamiento local de tu navegador (
          <code>localStorage</code>), nunca en un servidor nuestro:
        </p>
        <ul className="list-inside list-disc">
          <li>Unidades (°C/°F y km/h · mph).</li>
          <li>Idioma de la interfaz.</li>
          <li>Lista de ciudades recientes, si la usas.</li>
          <li>La hora de tu última consulta, para indicarte cuánto hace que se actualizó cuando estás sin conexión.</li>
        </ul>
        <p>
          Además, para poder funcionar sin conexión, el Service Worker guarda en la caché de tu navegador las últimas
          respuestas de Open-Meteo (cuya dirección incluye tus coordenadas). Todo ello permanece en tu dispositivo;
          puedes borrarlo en cualquier momento limpiando los datos del sitio.
        </p>

        <h2>Terceros</h2>
        <p>Todas las consultas salen directamente de tu navegador, sin pasar por un servidor nuestro:</p>
        <ul className="list-inside list-disc">
          <li>
            <Ext href="https://open-meteo.com">Open-Meteo</Ext>: el tiempo y la calidad del aire (recibe tus
            coordenadas), el polen (coordenadas; los datos proceden del servicio Copernicus CAMS a través de
            Open-Meteo) y la búsqueda de ciudades (recibe el texto que escribes, no tu ubicación).
          </li>
          <li>
            <Ext href="https://www.bigdatacloud.com">BigDataCloud</Ext>: traduce tus coordenadas al nombre del
            lugar, solo si usas la geolocalización.
          </li>
        </ul>
        <p>
          Cada servicio opera bajo su propia política de privacidad; no compartimos con ellos ningún otro dato tuyo.
        </p>

        <h2>Tus derechos</h2>
        <p>
          Como no almacenamos datos personales en servidores propios, no hay datos que rectificar o eliminar por
          nuestra parte. Puedes borrar en cualquier momento las preferencias guardadas limpiando el almacenamiento
          local de tu navegador para este sitio.
        </p>

        <h2>Contacto</h2>
        <p>
          Para cualquier duda sobre esta política puedes contactar con el titular a través de su{" "}
          <Ext href={PORTFOLIO_URL}>portfolio</Ext>, de <Ext href={LINKEDIN_URL}>LinkedIn</Ext> o de{" "}
          <Ext href={GITHUB_URL}>GitHub</Ext>.
        </p>
      </>
    ),
  };
}
