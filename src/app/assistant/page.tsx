"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { LocalGuideAgent } from "../../components/LocalGuideAgent";
import { DelayCalculator } from "../../components/DelayCalculator";
import { t } from "@/lib/i18n/translations";

export default function AssistantPage() {
  const { locale, dir } = useLocale();

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8" dir={dir}>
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
        <div className="rounded-2xl border border-juris-border bg-juris-card p-5 sm:p-6">
          <LocalGuideAgent />
        </div>
        <div className="rounded-2xl border border-juris-border bg-juris-card p-5 sm:p-6">
          <DelayCalculator />
        </div>
      </motion.div>
    </div>
  );
}
