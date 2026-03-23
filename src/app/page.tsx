"use client";

import { motion } from "framer-motion";
import { Search, Scale, Users, Car, Building2, Briefcase, Gavel } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { useCommandPalette } from "@/components/CommandPalette";
import { t } from "@/lib/i18n/translations";
import Link from "next/link";
import { LocalGuideAgent } from "../components/LocalGuideAgent";
import { DelayCalculator } from "../components/DelayCalculator";

const categoryConfig = [
  { key: "penal" as const, href: "/categories/penal", icon: Scale, color: "from-cyan-500/20 to-blue-500/10 border-cyan-500/30" },
  { key: "famille" as const, href: "/categories/famille", icon: Users, color: "from-sky-500/20 to-cyan-500/10 border-sky-500/30" },
  { key: "route" as const, href: "/categories/route", icon: Car, color: "from-blue-500/20 to-indigo-500/10 border-blue-500/30" },
  { key: "civil" as const, href: "/categories/civil", icon: Building2, color: "from-cyan-500/15 to-emerald-500/10 border-cyan-500/25" },
  { key: "travail" as const, href: "/categories/travail", icon: Briefcase, color: "from-indigo-500/20 to-cyan-500/10 border-indigo-500/30" },
  { key: "procedures" as const, href: "/categories/procedures", icon: Gavel, color: "from-amber-400/20 to-yellow-400/10 border-amber-400/30" },
];

export default function HomePage() {
  const { locale, dir } = useLocale();
  const { open: openPalette } = useCommandPalette();

  return (
    <div className="relative overflow-hidden" dir={dir}>
      {/* Subtle grid background */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.06)_1px,transparent_1px)] bg-[size:64px_64px]"
        aria-hidden
      />

      <section className="relative mx-auto max-w-5xl px-4 pt-16 pb-24 sm:px-6 sm:pt-24 sm:pb-32 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl rtl:font-arabic">
            {t("hero.title", locale)}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400 sm:text-xl"
          >
            {t("hero.subtitle", locale)}
          </motion.p>

          {/* Central search CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.4 }}
            className="mx-auto mt-10 max-w-xl"
          >
            <button
              type="button"
              onClick={openPalette}
              className="flex w-full items-center gap-3 rounded-2xl border border-juris-border bg-juris-card/80 px-5 py-4 text-left text-zinc-400 shadow-lg ring-1 ring-white/5 transition hover:border-indigo-500/50 hover:bg-juris-card hover:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            >
              <Search className="h-5 w-5 shrink-0 text-indigo-400" />
              <span className="flex-1">{t("hero.ctaSearch", locale)}</span>
              <kbd className="rounded-lg bg-zinc-800 px-2.5 py-1 text-xs text-zinc-500">⌘K</kbd>
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Categories */}
      <section className="relative mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8" aria-labelledby="categories-heading">
        <motion.h2
          id="categories-heading"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-2xl font-semibold text-white sm:text-3xl"
        >
          {t("hero.categories", locale)}
        </motion.h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categoryConfig.map(({ key, href, icon: Icon, color }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                href={href}
                className={`group block rounded-2xl border bg-gradient-to-br p-6 transition hover:scale-[1.02] hover:shadow-xl ${color}`}
              >
                <Icon className="h-10 w-10 text-white/90" />
                <h3 className="mt-4 font-semibold text-white group-hover:text-white">
                  {t(`categories.${key}`, locale)}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  {locale === "ar" ? "استكشف النصوص" : "Explorer les textes"}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section className="relative mx-auto max-w-6xl px-4 pb-28 sm:px-6 lg:px-8" aria-labelledby="tools-heading">
        <motion.h2
          id="tools-heading"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-2xl font-semibold text-white sm:text-3xl"
        >
          {t("hero.tools", locale)}
        </motion.h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-juris-border bg-juris-card/50 p-4 sm:p-5">
            <LocalGuideAgent compact />
          </div>
          <div className="rounded-2xl border border-juris-border bg-juris-card/50 p-4 sm:p-5">
            <DelayCalculator />
          </div>
          <div className="rounded-2xl border border-juris-border bg-juris-card/50 p-4 sm:p-5">
            <h3 className="text-base font-semibold text-white">{locale === "ar" ? "بحث rapide" : "Recherche rapide"}</h3>
            <p className="mt-2 text-sm text-zinc-400">{locale === "ar" ? "اكتب كلمة مفتاحية وستظهر لك الفئة المناسبة." : "Tape un mot-clé et retrouve la fiche rapidement."}</p>
            <button
              type="button"
              onClick={openPalette}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-juris-border bg-juris-dark px-4 py-3 text-sm font-medium text-zinc-200 transition hover:border-cyan-500/40 hover:bg-indigo-500/10"
            >
              <Search className="h-4 w-4 text-cyan-400" />
              {locale === "ar" ? "فتح البحث" : "Ouvrir la recherche"}
            </button>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { key: locale === "ar" ? "طلاق" : "divorce", hint: "famille" },
                { key: locale === "ar" ? "حادث" : "accident", hint: "route" },
                { key: locale === "ar" ? "عمل" : "travail", hint: "travail" },
              ].map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => openPalette()}
                  className="rounded-full border border-juris-border bg-juris-dark/30 px-3 py-1 text-xs text-zinc-300 transition hover:bg-juris-card"
                >
                  {chip.key}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-zinc-500">
              {locale === "ar" ? "نصيحة: استخدم ⌘K في أي وقت." : "Astuce: ⌘K à tout moment."}
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-juris-border py-8">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-zinc-400">{t("footer.tagline", locale)}</p>
          <p className="mt-1 text-xs text-zinc-500">{t("footer.legal", locale)}</p>
        </div>
      </footer>
    </div>
  );
}
