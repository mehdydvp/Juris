"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, FileText, Download } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { getLawBySlug } from "@/data/laws";
import { useEffect, useMemo, useRef, useState } from "react";

// Placeholder data for law card (bilingual FR/AR for PDF later)
const PLACEHOLDER_LAW: Record<string, { titleFr: string; titleAr: string; article: string; articleAr: string; peine: string; peineAr: string; joRef: string }> = {
  "penal-article-264": {
    titleFr: "Travail forcé",
    titleAr: "السخرة",
    article: "Quiconque contraint une personne à accomplir un travail sans son consentement est puni de cinq à dix ans d'emprisonnement.",
    articleAr: "كل من أجبر شخصاً على القيام بعمل دون موافقته يعاقب بالسجن من خمس إلى عشر سنوات.",
    peine: "5 à 10 ans d'emprisonnement.",
    peineAr: "السجن من 5 إلى 10 سنوات.",
    joRef: "JO n° 66 du 22 décembre 2022",
  },
  "famille-divorce": {
    titleFr: "Divorce - Procédures",
    titleAr: "الطلاق - الإجراءات",
    article: "Le divorce peut être prononcé par le juge à la demande de l'un des époux pour cause déterminée ou par consentement mutuel selon les conditions prévues par la loi.",
    articleAr: "يمكن للقاضي أن يوقع الطلاق بطلب من أحد الزوجين لسبب محدد أو بالتراضي وفق الشروط التي يحددها القانون.",
    peine: "Procédure civile — pas de peine pénale.",
    peineAr: "إجراء مدني — لا عقوبة جنائية.",
    joRef: "JO n° 12 du 27 février 2005",
  },
  "route-vitesse": {
    titleFr: "Vitesse et permis",
    titleAr: "السرعة ورخصة القيادة",
    article: "Le dépassement des vitesses maximales autorisées est sanctionné par une amende et un retrait de points du permis de conduire.",
    articleAr: "يتعرض تجاوز السرعة القصوى المسموح بها لغرامة وسحب نقاط من رخصة القيادة.",
    peine: "Amende et retrait de points.",
    peineAr: "غرامة وسحب النقاط.",
    joRef: "JO n° 44 du 10 juillet 2010",
  },
  "immobilier-vente": {
    titleFr: "Vente immobilière",
    titleAr: "بيع العقارات",
    article: "La vente d'un immeuble doit être constatée par un acte authentique dressé par un notaire ou un officier public habilité.",
    articleAr: "يجب إثبات بيع العقار بوثيقة رسمية يحررها كاتب عدل أو موظف عام مؤهل.",
    peine: "Nullité de l'acte si conditions non respectées.",
    peineAr: "بطلان العقد في حال عدم احترام الشروط.",
    joRef: "JO n° 28 du 15 juillet 1990",
  },
  "penal-vol": {
    titleFr: "Vol et recel",
    titleAr: "السرقة وإخفاء المسروقات",
    article: "Le vol est la soustraction frauduleuse de la chose d'autrui. Il est puni selon la gravité des circonstances.",
    articleAr: "السرقة هي أخذ مال الغير خلسة. يعاقب عليها حسب خطورة الظروف.",
    peine: "Emprisonnement et/ou amende selon les cas.",
    peineAr: "السجن و/أو الغرامة حسب الحالات.",
    joRef: "JO n° 66 du 22 décembre 2022",
  },
};

export default function LoiPage() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const { locale, dir } = useLocale();
  const law = useMemo(() => getLawBySlug(slug), [slug]);
  const pdfRef = useRef<HTMLDivElement>(null);
  const [recipient, setRecipient] = useState(locale === "ar" ? "اسم/شركة الطرف الآخر" : "Nom/Entreprise du destinataire");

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

  // Keep recipient label in sync if locale changes.
  useEffect(() => {
    setRecipient(locale === "ar" ? "اسم/شركة الطرف الآخر" : "Nom/Entreprise du destinataire");
  }, [locale]);

  if (!law) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8" dir={dir}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            {locale === "ar" ? "الرئيسية" : "Accueil"}
          </Link>
          <h1 className="text-2xl font-bold text-white">Texte introuvable</h1>
          <p className="text-zinc-400">Le contenu de cette fiche n’est pas disponible (placeholder).</p>
        </motion.div>
      </div>
    );
  }

  const title = locale === "ar" ? law.title.ar : law.title.fr;
  const article = locale === "ar" ? law.article.ar : law.article.fr;
  const peine = locale === "ar" ? law.peine.ar : law.peine.fr;
  const joRef = law.joRef;

  const todayStr = formatDate(new Date());

  const subjectFr = `Mise en demeure — ${law.title.fr}`;
  const subjectAr = `إنذار — ${law.title.ar}`;

  const bodyFr = `Je vous mets en demeure de régulariser la situation conformément aux obligations visées par les textes ci-dessus. À défaut, je me verrai contraint d'engager les démarches nécessaires.`;
  const bodyAr = `أحيطكم علماً بضرورة تسوية الوضع وفقاً للالتزامات المنصوص عليها في النصوص أعلاه. وفي حال عدم الاستجابة، سأضطر إلى اتخاذ الإجراءات اللازمة.`;

  const handleExportPdf = async () => {
    const { default: html2canvas } = await import("html2canvas");
    const { jsPDF } = await import("jspdf");
    const el = pdfRef.current;
    if (!el) return;
    const clone = el.cloneNode(true) as HTMLElement;
    // Remove sr-only styles so html2canvas captures full layout.
    clone.className = "";
    clone.style.position = "fixed";
    clone.style.left = "-9999px";
    clone.style.top = "0";
    clone.style.width = "210mm";
    clone.style.height = "auto";
    clone.style.overflow = "visible";
    clone.style.background = "white";
    clone.style.color = "black";
    clone.style.padding = "20px";
    clone.style.display = "block";
    clone.style.margin = "0";
    document.body.appendChild(clone);
    try {
      const canvas = await html2canvas(clone, { scale: 2, useCORS: true, logging: false });
      const img = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const w = pdf.internal.pageSize.getWidth();
      const h = (canvas.height * w) / canvas.width;
      pdf.addImage(img, "PNG", 0, 0, w, Math.min(h, 297));
      pdf.save(`Juris-${slug}.pdf`);
    } finally {
      document.body.removeChild(clone);
    }
  };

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
          {locale === "ar" ? "الرئيسية" : "Accueil"}
        </Link>

        {/* Hidden block for PDF content (bilingual); cloned off-screen when exporting */}
        <div ref={pdfRef} className="rounded-xl border border-juris-border bg-white p-8 text-black sr-only" aria-hidden>
          <div className="mb-6 text-center">
            <p className="text-2xl font-bold">Juris</p>
            <p className="text-sm text-gray-600">Document officiel (bilingue)</p>
          </div>

          <div>
            <h2 className="text-lg font-bold">Version Française</h2>
            <p className="mt-1 text-sm"><strong>Objet :</strong> {subjectFr}</p>
            <p className="mt-1 text-sm"><strong>Destinataire :</strong> {recipient}</p>
            <p className="mt-1 text-sm"><strong>Date :</strong> {todayStr}</p>
            <p className="mt-3 text-sm text-gray-700">{bodyFr}</p>

            <hr className="my-6" />

            <h3 className="text-base font-bold">{law.title.fr}</h3>
            <p className="mt-2 text-sm text-gray-700"><strong>Article :</strong> {law.article.fr}</p>
            <p className="mt-2 text-sm text-gray-700"><strong>Peine :</strong> {law.peine.fr}</p>
            <p className="mt-3 text-xs text-gray-500"><strong>Référence JO :</strong> {law.joRef}</p>
          </div>

          <div className="mt-8" dir="rtl">
            <h2 className="text-lg font-bold" style={{ fontFamily: "var(--font-readex)" }}>النسخة العربية</h2>
            <p className="mt-1 text-sm" style={{ fontFamily: "var(--font-readex)" }}><strong>الموضوع :</strong> {subjectAr}</p>
            <p className="mt-1 text-sm" style={{ fontFamily: "var(--font-readex)" }}><strong>الطرف الموجَّه :</strong> {recipient}</p>
            <p className="mt-1 text-sm" style={{ fontFamily: "var(--font-readex)" }}><strong>التاريخ :</strong> {todayStr}</p>
            <p className="mt-3 text-sm text-gray-700" style={{ fontFamily: "var(--font-readex)" }}>{bodyAr}</p>

            <hr className="my-6" />

            <h3 className="text-base font-bold" style={{ fontFamily: "var(--font-readex)" }}>{law.title.ar}</h3>
            <p className="mt-2 text-sm text-gray-700" style={{ fontFamily: "var(--font-readex)" }}><strong>المادة :</strong> {law.article.ar}</p>
            <p className="mt-2 text-sm text-gray-700" style={{ fontFamily: "var(--font-readex)" }}><strong>العقوبة :</strong> {law.peine.ar}</p>
            <p className="mt-3 text-xs text-gray-500" style={{ fontFamily: "var(--font-readex)" }}><strong>مرجع JO :</strong> {law.joRef}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-juris-border bg-juris-card p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-indigo-500/20 p-2">
                <FileText className="h-6 w-6 text-indigo-400" />
              </div>
              <h1 className="text-2xl font-bold text-white rtl:font-arabic">{title}</h1>
            </div>
            <button
              type="button"
              onClick={handleExportPdf}
              className="flex items-center gap-2 rounded-xl border border-juris-border bg-juris-dark px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:text-white"
            >
              <Download className="h-4 w-4" />
              {locale === "ar" ? "تصدير PDF" : "Exporter en PDF"}
            </button>
          </div>

          <dl className="mt-8 space-y-6">
            <div>
              <dt className="text-sm font-medium uppercase tracking-wider text-zinc-500">
                {locale === "ar" ? "المادة" : "Article"}
              </dt>
              <dd className="mt-2 text-zinc-200 rtl:font-arabic leading-relaxed">{article}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium uppercase tracking-wider text-zinc-500">
                {locale === "ar" ? "العقوبة" : "Peine"}
              </dt>
              <dd className="mt-2 text-zinc-200 rtl:font-arabic">{peine}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium uppercase tracking-wider text-zinc-500">
                {locale === "ar" ? "مرجع — الجريدة الرسمية" : "Référence — Journal Officiel"}
              </dt>
              <dd className="mt-2 text-sm text-indigo-300">{joRef}</dd>
            </div>
          </dl>
        </div>

        <section className="rounded-2xl border border-juris-border bg-juris-card p-6 sm:p-8">
          <h2 className="text-lg font-bold text-white">{locale === "ar" ? "Mise en demeure" : "Mise en demeure"}</h2>
          <p className="mt-2 text-sm text-zinc-400">
            {locale === "ar"
              ? "هذه صيغة مُعدّة سلفاً يمكنك تعديلها قبل التصدير."
              : "Modèle pré-rempli que tu peux ajuster avant export."}
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-zinc-300">
                {locale === "ar" ? "الطرف الموجَّه" : "Destinataire"}
              </span>
              <input
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full rounded-xl border border-juris-border bg-juris-dark px-4 py-3 text-sm text-white placeholder:text-zinc-500"
                placeholder={locale === "ar" ? "مثال: شركة X" : "Ex: Société Y"}
              />
            </label>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-zinc-300">
                {locale === "ar" ? "التاريخ" : "Date"}
              </span>
              <div className="rounded-xl border border-juris-border bg-juris-dark px-4 py-3 text-sm text-zinc-200">
                {todayStr}
              </div>
            </div>
          </div>
        </section>
      </motion.div>
    </div>
  );
}
