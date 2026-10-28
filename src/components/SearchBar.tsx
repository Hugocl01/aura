"use client";

/**
 * Buscador de ciudades con autocompletado. Combobox accesible (navegable con
 * flechas, Enter y Escape). Debounce de 300 ms y cancelación de la petición
 * anterior con `AbortController` para evitar resultados obsoletos.
 */
import { useEffect, useRef, useState } from "react";
import { searchPlaces, type GeoResult } from "@/lib/open-meteo";
import { t, type Locale } from "@/lib/i18n";

type Props = {
  onSelect: (result: GeoResult) => void;
  isDark: boolean;
  locale: Locale;
};

export default function SearchBar({ onSelect, isDark, locale }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeoResult[]>([]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    setQuery(value);
    setActiveIndex(-1);
    if (value.trim().length < 2) {
      setResults([]);
      setOpen(false);
    }
  }

  function selectResult(result: GeoResult) {
    onSelect(result);
    setQuery("");
    setResults([]);
    setOpen(false);
    setActiveIndex(-1);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!open || results.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (event.key === "Enter") {
      if (activeIndex >= 0) {
        event.preventDefault();
        selectResult(results[activeIndex]);
      }
    } else if (event.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    }
  }

  // Busca 300 ms después de la última tecla; al cambiar `query` se aborta la
  // búsqueda en curso y se cancela el temporizador pendiente.
  useEffect(() => {
    if (query.trim().length < 2) return;
    const controller = new AbortController();
    const handle = setTimeout(() => {
      searchPlaces(query, locale, controller.signal)
        .then((data) => {
          setResults(data);
          setOpen(true);
          setActiveIndex(-1);
        })
        .catch((error) => {
          if (error?.name === "AbortError") return;
          setResults([]);
          setOpen(true);
        });
    }, 300);
    return () => {
      clearTimeout(handle);
      controller.abort();
    };
  }, [query, locale]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative flex-1">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => results.length > 0 && setOpen(true)}
        placeholder={t(locale, "search.placeholder")}
        role="combobox"
        aria-expanded={open}
        aria-controls="search-results"
        aria-autocomplete="list"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        enterKeyHint="search"
        // 16 px en táctil: por debajo, Safari iOS hace zoom al enfocar el campo.
        className={`w-full border-b bg-transparent px-1 py-2 font-mono text-sm uppercase tracking-widest outline-none placeholder:opacity-50 pointer-coarse:text-base ${
          isDark ? "border-white/30 text-white" : "border-zinc-900/30 text-zinc-900"
        }`}
      />
      {open && results.length > 0 && (
        <ul
          id="search-results"
          role="listbox"
          className={`absolute left-0 right-0 top-full z-20 mt-2 max-h-[60dvh] overflow-y-auto rounded-md border font-mono text-sm backdrop-blur-md ${
            isDark ? "border-white/20 bg-slate-900/95 text-white" : "border-zinc-900/10 bg-white/95 text-zinc-900"
          }`}
        >
          {results.map((result, index) => (
            <li key={result.id} role="option" aria-selected={index === activeIndex}>
              <button
                type="button"
                onClick={() => selectResult(result)}
                onMouseEnter={() => setActiveIndex(index)}
                className={`block w-full px-3 py-3 text-left wrap-anywhere sm:py-2 ${
                  index === activeIndex
                    ? isDark
                      ? "bg-white/15"
                      : "bg-black/10"
                    : isDark
                      ? "hover:bg-white/10"
                      : "hover:bg-black/5"
                }`}
              >
                {[result.name, result.admin1, result.country].filter(Boolean).join(", ")}
              </button>
            </li>
          ))}
        </ul>
      )}
      {open && results.length === 0 && query.trim().length >= 2 && (
        <div
          role="status"
          className={`absolute left-0 right-0 top-full z-20 mt-2 rounded-md border px-3 py-2 font-mono text-sm wrap-anywhere backdrop-blur-md ${
            isDark ? "border-white/20 bg-slate-900/95 text-white" : "border-zinc-900/10 bg-white/95 text-zinc-900"
          }`}
        >
          {t(locale, "search.noResultsPrefix")} &ldquo;{query}&rdquo;
        </div>
      )}
    </div>
  );
}
