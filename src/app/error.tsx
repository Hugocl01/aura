"use client";

/** Pantalla de error de segmento (Next.js). Ofrece reintentar y respeta el idioma guardado. */
import { useEffect, useState } from "react";
import { t, type Locale } from "@/lib/i18n";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const [locale, setLocale] = useState<Locale>("es");

  useEffect(() => {
    const id = setTimeout(() => {
      const stored = window.localStorage.getItem("weather-locale");
      if (stored === "es" || stored === "en") setLocale(stored);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  return (
    <div
      className="flex min-h-screen w-full flex-col items-center justify-center gap-4 px-6 text-center text-white"
      style={{ background: "linear-gradient(160deg, #232526 0%, #414345 100%)" }}
    >
      <p className="font-mono text-sm uppercase tracking-[0.3em] opacity-60">{t(locale, "errorPage.title")}</p>
      <p className="max-w-xs text-sm opacity-70">{t(locale, "errorPage.body")}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 rounded-full border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-widest transition-colors hover:bg-white/10"
      >
        {t(locale, "errorPage.retry")}
      </button>
    </div>
  );
}
