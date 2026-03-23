"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";
import { t } from "@/lib/i18n/translations";

function addDays(base: Date, days: number) {
  const d = new Date(base.getTime());
  d.setDate(d.getDate() + days);
  return d;
}

export function DelayCalculator() {
  const { locale } = useLocale();
  const [notificationDate, setNotificationDate] = useState<string>("");
  const [daysChoice, setDaysChoice] = useState<15 | 30>(15);

  const deadline = useMemo(() => {
    if (!notificationDate) return null;
    const [y, m, d] = notificationDate.split("-").map((x) => Number(x));
    if (!y || !m || !d) return null;
    const base = new Date(y, m - 1, d, 0, 0, 0, 0);
    return addDays(base, daysChoice);
  }, [notificationDate, daysChoice]);

  const formatDate = (d: Date) => {
    try {
      return new Intl.DateTimeFormat(locale === "ar" ? "ar-DZ" : "fr-DZ", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(d);
    } catch {
      return d.toISOString().slice(0, 10);
    }
  };

  return (
    <div>
      <motion.h3 initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="text-base font-semibold text-white">
        {t("tools.dateCalculator.title", locale)}
      </motion.h3>

      <div className="mt-4 space-y-3">
        <label className="block">
          <div className="text-sm font-medium text-zinc-300">{t("tools.dateCalculator.notificationDate", locale)}</div>
          <input
            type="date"
            value={notificationDate}
            onChange={(e) => setNotificationDate(e.target.value)}
            className="mt-2 w-full rounded-xl border border-juris-border bg-juris-dark px-3 py-2 text-sm text-white"
          />
        </label>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setDaysChoice(15)}
            className={`flex-1 rounded-xl border px-3 py-2 text-sm transition ${
              daysChoice === 15
                ? "border-cyan-500/50 bg-cyan-500/10 text-cyan-200"
                : "border-juris-border bg-juris-dark text-zinc-200 hover:bg-juris-card"
            }`}
          >
            {t("tools.dateCalculator.days15", locale)}
          </button>
          <button
            type="button"
            onClick={() => setDaysChoice(30)}
            className={`flex-1 rounded-xl border px-3 py-2 text-sm transition ${
              daysChoice === 30
                ? "border-cyan-500/50 bg-cyan-500/10 text-cyan-200"
                : "border-juris-border bg-juris-dark text-zinc-200 hover:bg-juris-card"
            }`}
          >
            {t("tools.dateCalculator.days30", locale)}
          </button>
        </div>

        <div className="rounded-xl border border-juris-border bg-juris-dark px-4 py-3">
          <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">{t("tools.dateCalculator.deadline", locale)}</div>
          <div className="mt-2 text-sm text-white">
            {deadline ? formatDate(deadline) : locale === "ar" ? "—" : "—"}
          </div>
          <p className="mt-2 text-xs text-zinc-500">{t("tools.dateCalculator.disclaimer", locale)}</p>
        </div>
      </div>
    </div>
  );
}

