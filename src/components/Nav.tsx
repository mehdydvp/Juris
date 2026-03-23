"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, Globe, Sparkles, X } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { useCommandPalette } from "@/components/CommandPalette";
import { locales, localeNames, type Locale } from "@/lib/i18n/locales";
import { t } from "@/lib/i18n/translations";
import Link from "next/link";

export function Nav() {
  const { locale, setLocale, dir } = useLocale();
  const { open: openPalette } = useCommandPalette();
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        openPalette();
      }
    },
    [openPalette]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <header
      className="sticky top-0 z-40 border-b border-juris-border bg-juris-dark/80 backdrop-blur-xl"
      dir={dir}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-xl font-semibold tracking-tight text-white">Juris</span>
          <span className="hidden text-sm text-juris-muted sm:inline">LegalTech</span>
        </Link>

        {/* Central search — desktop */}
        <button
          type="button"
          onClick={openPalette}
          className="hidden md:flex w-full max-w-xl items-center gap-3 rounded-xl border border-juris-border bg-juris-card/80 px-4 py-2.5 text-left text-sm text-zinc-400 transition hover:border-zinc-600 hover:bg-juris-card focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
        >
          <Search className="h-4 w-4 shrink-0 text-zinc-500" />
          <span className="flex-1">{t("nav.search", locale)}</span>
          <kbd className="hidden rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-500 lg:inline">
            ⌘K
          </kbd>
        </button>

        <div className="flex items-center gap-2">
          <Link
            href="/assistant"
            className="hidden sm:flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-300 transition hover:bg-juris-card hover:text-white"
          >
            <Sparkles className="h-4 w-4 text-amber-400/90" />
            <span>{t("nav.aiAssistant", locale)}</span>
          </Link>

          {/* Language selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              className="flex items-center gap-2 rounded-lg border border-juris-border bg-juris-card/50 px-3 py-2 text-sm text-zinc-300 transition hover:border-zinc-600 hover:bg-juris-card"
              aria-expanded={langOpen}
              aria-haspopup="listbox"
            >
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">{localeNames[locale]}</span>
            </button>
            <AnimatePresence>
              {langOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    aria-hidden
                    onClick={() => setLangOpen(false)}
                  />
                  <motion.ul
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute end-0 top-full z-20 mt-1 min-w-[10rem] list-none rounded-xl border border-juris-border bg-juris-card py-1 shadow-xl"
                    role="listbox"
                  >
                    {locales.map((l) => (
                      <li key={l} role="option" aria-selected={locale === l}>
                        <button
                          type="button"
                          onClick={() => {
                            setLocale(l);
                            setLangOpen(false);
                          }}
                          className={`w-full px-4 py-2 text-start text-sm transition ${
                            locale === l
                              ? "bg-indigo-500/20 text-indigo-300"
                              : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
                          }`}
                        >
                          {localeNames[l]}
                        </button>
                      </li>
                    ))}
                  </motion.ul>
                </>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden rounded-lg p-2 text-zinc-400 hover:bg-juris-card hover:text-white"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile: search bar + menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-juris-border bg-juris-card/50 px-4 py-3"
          >
            <button
              type="button"
              onClick={() => {
                openPalette();
                setMobileOpen(false);
              }}
              className="flex w-full items-center gap-3 rounded-xl border border-juris-border bg-juris-dark px-4 py-3 text-left text-sm text-zinc-400"
            >
              <Search className="h-4 w-4" />
              {t("nav.search", locale)}
            </button>
            <Link
              href="/assistant"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-300"
            >
              <Sparkles className="h-4 w-4 text-amber-400/90" />
              {t("nav.aiAssistant", locale)}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
