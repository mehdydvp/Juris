"use client";

import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, FileText } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { t } from "@/lib/i18n/translations";
import Link from "next/link";
import { allLaws } from "@/data/laws";

type CommandPaletteContextType = {
  open: () => void;
  close: () => void;
  isOpen: boolean;
};

const CommandPaletteContext = createContext<CommandPaletteContextType | null>(null);

export function useCommandPalette() {
  const ctx = useContext(CommandPaletteContext);
  if (!ctx) throw new Error("useCommandPalette must be used within CommandPaletteProvider");
  return ctx;
}

function filterLaws(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return allLaws;

  return allLaws.filter((law) => {
    const haystack = [
      law.slug,
      law.title.fr,
      law.title.ar,
      law.article.fr,
      law.article.ar,
      ...law.keywords.fr,
      ...law.keywords.ar,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function CommandPaletteProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { locale, dir } = useLocale();

  const open = useCallback(() => {
    setIsOpen(true);
    setQuery("");
    setTimeout(() => inputRef.current?.focus(), 50);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    if (isOpen) window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, close]);

  const results = filterLaws(query);

  return (
    <CommandPaletteContext.Provider value={{ open, close, isOpen }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 command-palette-backdrop"
              onClick={close}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", duration: 0.3 }}
              className="fixed left-1/2 top-[20%] z-50 w-full max-w-xl -translate-x-1/2 px-4"
              role="dialog"
              aria-label="Recherche"
              dir={dir}
            >
              <div className="overflow-hidden rounded-2xl border border-juris-border bg-juris-card shadow-2xl">
                <div className="flex items-center gap-3 border-b border-juris-border px-4 py-3">
                  <Search className="h-5 w-5 shrink-0 text-zinc-500" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t("nav.search", locale)}
                    className="flex-1 bg-transparent text-white placeholder-zinc-500 outline-none"
                    autoComplete="off"
                  />
                  <kbd className="hidden rounded bg-zinc-800 px-2 py-1 text-xs text-zinc-500 sm:inline">
                    {t("commandPalette.escape", locale)}
                  </kbd>
                </div>
                <div className="max-h-[min(60vh,400px)] overflow-y-auto py-2">
                  {results.length === 0 ? (
                    <p className="px-4 py-8 text-center text-sm text-zinc-500">
                      {t("commandPalette.noResults", locale)}{query}{t("commandPalette.noResultsEnd", locale)}
                    </p>
                  ) : (
                    <ul className="space-y-0.5">
                      {results.map((law) => (
                        <li key={law.slug}>
                          <Link
                            href={`/loi/${law.slug}`}
                            onClick={close}
                            className="flex items-center gap-3 px-4 py-2.5 text-left text-sm text-zinc-300 transition hover:bg-zinc-800/80 hover:text-white"
                          >
                            <FileText className="h-4 w-4 shrink-0 text-indigo-400" />
                            <span className="min-w-0 flex-1 font-medium">
                              {locale === "ar" ? law.title.ar : law.title.fr}
                            </span>
                            <span className="shrink-0 text-zinc-500">
                              {t(`categories.${law.category}`, locale)}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </CommandPaletteContext.Provider>
  );
}
