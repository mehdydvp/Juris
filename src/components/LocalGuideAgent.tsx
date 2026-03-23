"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowRight, SendHorizontal } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { t } from "@/lib/i18n/translations";
import { type LawCategoryKey } from "@/data/laws";

type ChatMessage = { id: string; role: "user" | "assistant"; text: string };

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    // Compatible remove diacritics without unicode property escapes.
    .replace(/[\u0300-\u036f]/g, "");
}

const CATEGORY_KEYWORDS: Array<{
  category: LawCategoryKey;
  fr: string[];
  ar: string[];
}> = [
  { category: "penal", fr: ["pénal", "amende", "prison", "vol", "recel", "infraction"], ar: ["قانون جنائي", "غرامة", "سجن", "سرقة", "إخفاء"] },
  { category: "famille", fr: ["divorce", "mariage", "famille", "garde", "époux"], ar: ["طلاق", "زواج", "أسرة", "حضانة", "زوج"] },
  { category: "route", fr: ["accident", "vitesse", "permis", "route", "points"], ar: ["حادث", "سرعة", "رخصة", "طريق", "نقاط"] },
  { category: "civil", fr: ["responsabilité", "dommages", "contrat", "réparation", "inexécution"], ar: ["مسؤولية", "أضرار", "عقد", "تعويض", "إخلال"] },
  { category: "travail", fr: ["travail", "licenciement", "salaire", "employeur", "accident du travail"], ar: ["عمل", "فصل", "تعويض", "صاحب عمل", "حادث عمل"] },
  { category: "procedures", fr: ["procédure", "recours", "délai", "notification", "mise en demeure"], ar: ["إجراء", "طعن", "أجل", "تبليغ", "إنذار"] },
];

function detectCategory(text: string): LawCategoryKey | null {
  const qRaw = text.trim();
  if (!qRaw) return null;

  const qFr = normalize(qRaw);

  for (const item of CATEGORY_KEYWORDS) {
    if (item.fr.some((k) => qFr.includes(normalize(k)))) return item.category;
    if (item.ar.some((k) => qRaw.includes(k))) return item.category;
  }
  return null;
}

export function LocalGuideAgent({ compact }: { compact?: boolean }) {
  const router = useRouter();
  const { locale } = useLocale();

  const uid = () => {
    try {
      if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
    } catch (_) {}
    return Math.random().toString(16).slice(2);
  };

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "m1",
      role: "assistant",
      text:
        locale === "ar"
          ? "مرحباً بك في Juris. اكتب مشكلتك بكلمات بسيطة (مثال: طلاق / حادث / عمل)."
          : "Bienvenue sur Juris. Décris ton besoin en quelques mots (ex : divorce / accident / travail).",
    },
  ]);
  const [input, setInput] = useState("");
  const [suggested, setSuggested] = useState<LawCategoryKey | null>(null);

  const suggestedLabel = useMemo(() => {
    if (!suggested) return "";
    return t(`categories.${suggested}`, locale);
  }, [suggested, locale]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;

    const detected = detectCategory(text);
    const userMsg: ChatMessage = { id: uid(), role: "user", text };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    if (detected) {
      setSuggested(detected);
      if (compact) {
        router.push(`/categories/${detected}`);
        return;
      }
      const assistantText =
        locale === "ar"
          ? `أقرب فئة: ${t(`categories.${detected}`, locale)}. هل تريد الذهاب؟`
          : `Catégorie la plus proche : ${t(`categories.${detected}`, locale)}. Tu veux y aller ?`;
      const assistantMsg: ChatMessage = { id: uid(), role: "assistant", text: assistantText };
      setMessages((prev) => [...prev, assistantMsg]);
    } else {
      setSuggested(null);
      const assistantText =
        locale === "ar"
          ? "لم أستطع تحديد الفئة بدقة. جرّب كلمات مثل: طلاق / حادث / عمل / إجراء…"
          : "Je n’ai pas identifié la catégorie avec certitude. Essaie : divorce / accident / travail / procédure…";
      const assistantMsg: ChatMessage = { id: uid(), role: "assistant", text: assistantText };
      setMessages((prev) => [...prev, assistantMsg]);
    }
  };

  const goToSuggestion = () => {
    if (!suggested) return;
    router.push(`/categories/${suggested}`);
  };

  return (
    <div>
      <div className="flex items-center gap-2">
        <div className="rounded-xl border border-juris-border bg-juris-dark px-3 py-2">
          <Sparkles className="h-4 w-4 text-amber-400/90" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-white">{t("tools.guide.title", locale)}</h3>
          <p className="text-xs text-zinc-400">{t("hero.assistantHint", locale)}</p>
        </div>
      </div>

      <div className={`mt-3 space-y-3 ${compact ? "max-h-56 overflow-y-auto" : "max-h-96 overflow-y-auto"}`}>
        {messages.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-2xl border px-3 py-2 text-sm ${
              m.role === "user"
                ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-100"
                : "border-juris-border bg-juris-dark/20 text-zinc-200"
            }`}
          >
            {m.text}
          </motion.div>
        ))}
      </div>

      {suggested && (
        <div className="mt-3">
          <p className="text-xs text-zinc-400">
            {t("tools.guide.suggestedPrefix", locale)} {suggestedLabel}
          </p>
          <button
            type="button"
            onClick={goToSuggestion}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-juris-border bg-indigo-500/10 px-4 py-2.5 text-sm font-medium text-indigo-300 transition hover:border-indigo-500/30"
          >
            {t("tools.guide.redirectCta", locale)} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="mt-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("tools.guide.placeholder", locale)}
          className="flex-1 rounded-xl border border-juris-border bg-juris-dark px-3 py-2 text-sm text-white placeholder:text-zinc-500"
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
        />
        <button
          type="button"
          onClick={handleSend}
          className="rounded-xl border border-juris-border bg-juris-card p-2 text-zinc-200 transition hover:bg-juris-card/70"
          aria-label="send"
        >
          <SendHorizontal className="h-4 w-4 text-cyan-400" />
        </button>
      </div>
    </div>
  );
}

