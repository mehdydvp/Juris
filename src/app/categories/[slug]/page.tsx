"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { t } from "@/lib/i18n/translations";
import { categoryOrder, getLawsByCategory, type LawCategoryKey } from "@/data/laws";

export default function CategoryPage() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const { locale, dir } = useLocale();
  const categoryKey: LawCategoryKey = (categoryOrder as string[]).includes(slug)
    ? (slug as LawCategoryKey)
    : "penal";
  const laws = getLawsByCategory(categoryKey);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8" dir={dir}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("nav.home", locale)}
        </Link>
        <h1 className="text-3xl font-bold text-white rtl:font-arabic">
          {t(`categories.${categoryKey}`, locale)}
        </h1>
        <ul className="space-y-2">
          {laws.map((law, i) => (
            <motion.li
              key={law.slug}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={`/loi/${law.slug}`}
                className="flex items-center gap-3 rounded-xl border border-juris-border bg-juris-card/50 px-4 py-3 text-zinc-300 transition hover:border-indigo-500/30 hover:bg-juris-card hover:text-white"
              >
                <FileText className="h-5 w-5 text-indigo-400" />
                <span className="font-medium">{locale === "ar" ? law.title.ar : law.title.fr}</span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
