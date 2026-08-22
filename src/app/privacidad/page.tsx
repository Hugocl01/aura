import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacidad · Aura",
};

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad" updated="20 de agosto de 2026">
      <p>
        Esta aplicación está diseñada para funcionar sin recopilar datos personales. No usamos cookies, no hay
        analítica, no hay publicidad y no existen cuentas de usuario.
      </p>

      <h2>Ubicación</h2>
      <p>
        Si concedes permiso, tu navegador comparte tu ubicación aproximada con dos servicios, directamente desde tu
        dispositivo: Open-Meteo, para consultar el tiempo, y BigDataCloud, únicamente para traducir tus coordenadas
        al nombre de la ciudad más cercana y mostrártelo en pantalla. Ninguna de esas consultas pasa por un servidor
        nuestro ni se almacena en ninguna parte.
      </p>

      <h2>Almacenamiento local</h2>
      <p>
        Tu preferencia de unidades (°C/°F) y, si la usas, tu lista de ciudades recientes se guardan únicamente en el
        almacenamiento local de tu navegador (<code>localStorage</code>). Esta información nunca sale de tu
        dispositivo ni se envía a ningún servidor nuestro.
      </p>

      <h2>Terceros</h2>
      <p>
        Las consultas del tiempo y de búsqueda de ciudades se envían directamente a{" "}
        <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer">
          Open-Meteo
        </a>{" "}
        desde tu navegador. Si usas la geolocalización, tus coordenadas se envían también directamente a{" "}
        <a href="https://www.bigdatacloud.com" target="_blank" rel="noopener noreferrer">
          BigDataCloud
        </a>{" "}
        para obtener el nombre del lugar. Ambos servicios operan bajo su propia política de privacidad; no
        compartimos con ellos ningún otro dato tuyo.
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
