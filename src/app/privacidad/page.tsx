import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { GITHUB_URL, LINKEDIN_URL, PORTFOLIO_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacidad · Aura",
};

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad" updated="10 de septiembre de 2026">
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
          <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer">
            Open-Meteo
          </a>
          : el tiempo y la calidad del aire (recibe tus coordenadas), el polen (coordenadas; los datos proceden del
          servicio Copernicus CAMS a través de Open-Meteo) y la búsqueda de ciudades (recibe el texto que escribes,
          no tu ubicación).
        </li>
        <li>
          <a href="https://www.bigdatacloud.com" target="_blank" rel="noopener noreferrer">
            BigDataCloud
          </a>
          : traduce tus coordenadas al nombre del lugar, solo si usas la geolocalización.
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
        <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">
          portfolio
        </a>
        , de{" "}
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>{" "}
        o de{" "}
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        .
      </p>
    </LegalPage>
  );
}
