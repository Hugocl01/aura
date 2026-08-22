import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aviso legal · Aura",
};

export default function AvisoLegalPage() {
  return (
    <LegalPage title="Aviso legal" updated="20 de agosto de 2026">
      <p>
        En cumplimiento del deber de información del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de
        la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilitan los siguientes datos:
      </p>

      <ul className="list-inside list-disc">
        <li>Titular: Hugo Cayón Laso</li>
        <li>
          Contacto:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </li>
        <li>Finalidad del sitio: proyecto personal de portfolio, aplicación informativa del tiempo.</li>
      </ul>

      <h2>Objeto</h2>
      <p>
        Este sitio web es un proyecto personal sin finalidad comercial, desarrollado con fines demostrativos y de
        portfolio como desarrollador.
      </p>

      <h2>Propiedad intelectual</h2>
      <p>
        El código y el diseño de este sitio son propiedad de su autor. Los datos meteorológicos proceden de{" "}
        <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer">
          Open-Meteo
        </a>
        , y los nombres de lugar a partir de tu ubicación proceden de{" "}
        <a href="https://www.bigdatacloud.com" target="_blank" rel="noopener noreferrer">
          BigDataCloud
        </a>
        , cada uno bajo su correspondiente licencia de uso.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        Los datos meteorológicos se ofrecen &ldquo;tal cual&rdquo;, sin garantía de exactitud ni disponibilidad
        continua. No debe usarse esta información para decisiones que requieran precisión crítica (por ejemplo,
        seguridad aérea, marítima o similar).
      </p>
    </LegalPage>
  );
}
