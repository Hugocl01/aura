import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { GITHUB_URL, LINKEDIN_URL, PORTFOLIO_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aviso legal · Aura",
};

export default function AvisoLegalPage() {
  return (
    <LegalPage title="Aviso legal" updated="10 de septiembre de 2026">
      <p>
        En cumplimiento del deber de información del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de
        la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilitan los siguientes datos:
      </p>

      <ul className="list-inside list-disc">
        <li>Titular: Hugo Cayón Laso</li>
        <li>
          Contacto:{" "}
          <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">
            hugocl.es
          </a>{" "}
          ·{" "}
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>{" "}
          ·{" "}
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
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
        El código y el diseño de este sitio son propiedad de su autor. Los datos proceden de servicios externos, cada
        uno bajo su correspondiente licencia de uso:
      </p>
      <ul className="list-inside list-disc">
        <li>
          Datos meteorológicos, calidad del aire y polen:{" "}
          <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer">
            Open-Meteo
          </a>
          . El polen procede del modelo Copernicus (CAMS) a través de Open-Meteo.
        </li>
        <li>
          Búsqueda de ciudades: API de geocodificación de{" "}
          <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer">
            Open-Meteo
          </a>
          .
        </li>
        <li>
          Nombre del lugar a partir de tu ubicación:{" "}
          <a href="https://www.bigdatacloud.com" target="_blank" rel="noopener noreferrer">
            BigDataCloud
          </a>
          .
        </li>
      </ul>

      <h2>Responsabilidad</h2>
      <p>
        Los datos meteorológicos y de calidad del aire se ofrecen &ldquo;tal cual&rdquo;, sin garantía de exactitud
        ni disponibilidad continua. No debe usarse esta información para decisiones que requieran precisión crítica
        (por ejemplo, seguridad aérea, marítima o similar).
      </p>
    </LegalPage>
  );
}
