"use client";

/** Página 404. Respeta el idioma guardado en `localStorage`. */
import { useEffect, useState } from "react";
import Link from "next/link";
import { t, type Locale } from "@/lib/i18n";

export default function NotFound() {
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
      style={{ background: "linear-gradient(160deg, #4b6cb7 0%, #182848 100%)" }}
    >
      <p className="font-mono text-8xl font-medium tabular-nums opacity-90">404</p>
      <p className="font-mono text-sm uppercase tracking-[0.3em] opacity-60">{t(locale, "notFound.message")}</p>
      <Link
        href="/"
        className="mt-4 rounded-full border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-widest transition-colors hover:bg-white/10"
      >
        {t(locale, "notFound.back")}
      </Link>
    </div>
  );
}
