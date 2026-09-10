import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/lib/site";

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
        Además, para poder funcionar sin conexión, el Service Worker guarda en la caché de tu navegador la última
        respuesta del tiempo (cuya dirección incluye tus coordenadas). Todo ello permanece en tu dispositivo; puedes
        borrarlo en cualquier momento limpiando los datos del sitio.
      </p>

      <h2>Terceros</h2>
      <p>
        Las consultas del tiempo, de calidad del aire y polen, y de búsqueda de ciudades se envían directamente a{" "}
        <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer">
          Open-Meteo
        </a>{" "}
        desde tu navegador; los datos de polen proceden del servicio Copernicus (CAMS) a través de Open-Meteo. Si
        usas la geolocalización, tus coordenadas se envían también directamente a{" "}
        <a href="https://www.bigdatacloud.com" target="_blank" rel="noopener noreferrer">
          BigDataCloud
        </a>{" "}
        para obtener el nombre del lugar. Cada servicio opera bajo su propia política de privacidad; no compartimos
        con ellos ningún otro dato tuyo.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Como no almacenamos datos personales en servidores propios, no hay datos que rectificar o eliminar por
        nuestra parte. Puedes borrar en cualquier momento las preferencias guardadas limpiando el almacenamiento
        local de tu navegador para este sitio.
      </p>

      <h2>Contacto</h2>
      <p>
        Para cualquier duda sobre esta política, escribe a{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
