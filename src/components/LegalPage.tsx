import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Envoltorio común de las páginas legales (aviso legal y privacidad): fondo,
 * cabecera con título y fecha, y estilos tipográficos para `h2`/`a` del
 * contenido. El texto va como `children` en cada página.
 */
type Props = {
  title: string;
  /** Fecha de última actualización, ya formateada (p. ej. "10 de septiembre de 2026"). */
  updated: string;
  children: ReactNode;
};

export default function LegalPage({ title, updated, children }: Props) {
  return (
    <div
      className="min-h-screen w-full text-white"
      style={{ background: "linear-gradient(160deg, #4b6cb7 0%, #182848 100%)" }}
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-6 py-16 sm:px-8">
        <Link
          href="/"
          className="font-mono text-xs uppercase tracking-[0.3em] opacity-60 transition-opacity hover:opacity-100"
        >
          ← Volver al clima
        </Link>

        <header className="flex flex-col gap-2">
          <h1 className="font-mono text-2xl font-medium">{title}</h1>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-50">
            Última actualización: {updated}
          </p>
        </header>

        <div className="flex flex-col gap-6 text-sm leading-relaxed opacity-90 [&_h2]:mt-2 [&_h2]:font-mono [&_h2]:text-xs [&_h2]:uppercase [&_h2]:tracking-[0.25em] [&_h2]:opacity-60 [&_a]:underline [&_a]:underline-offset-2">
          {children}
        </div>
      </div>
    </div>
  );
}
