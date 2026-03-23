import type { Locale } from "./locales";

export const translations = {
  nav: {
    home: { ar: "الرئيسية", fr: "Accueil" },
    categories: { ar: "الفئات", fr: "Catégories" },
    search: { ar: "بحث عن قانون...", fr: "Rechercher une loi..." },
    searchShortcut: { ar: "⌘K", fr: "⌘K" },
    aiAssistant: { ar: "المُوجِّه المحلي", fr: "Aiguilleur" },
    lang: { ar: "اللغة", fr: "Langue" },
  },
  hero: {
    title: {
      ar: "القانون الجزائري، في متناول يديك",
      fr: "Le droit algérien, à portée de main",
    },
    subtitle: {
      ar: "ابحث في التشريعات، استشر المساعد الذكي، صدّر الوثائق. منصة LegalTech للجزائر.",
      fr: "Recherchez les textes, consultez l'assistant IA, exportez vos documents. La LegalTech pour l'Algérie.",
    },
    ctaSearch: { ar: "Rechercher une loi...", fr: "Rechercher une loi..." },
    categories: { ar: "الفئات", fr: "Catégories" },
    tools: { ar: "الأدوات السريعة", fr: "Outils Rapides" },
    assistantHint: {
      ar: "اكتب مشكلتك، وسيرشدك الدليل إلى القسم المناسب.",
      fr: "Décris ton besoin et l’aiguilleur t’emmène vers la bonne catégorie.",
    },
  },
  categories: {
    penal: { ar: "القانون الجنائي", fr: "Droit Pénal" },
    famille: { ar: "قانون الأسرة", fr: "Droit de la Famille" },
    route: { ar: "قانون المرور", fr: "Code de la Route" },
    civil: { ar: "القانون المدني", fr: "Droit Civil" },
    travail: { ar: "قانون العمل", fr: "Droit du Travail" },
    procedures: { ar: "الإجراءات القضائية", fr: "Procédures" },
  },
  footer: {
    tagline: {
      ar: "منصة Juris — القانون الجزائري simplifié",
      fr: "Juris — Le droit algérien simplifié",
    },
    legal: { ar: "معلوماتية فقط، لا تُعتبر استشارة قانونية.", fr: "Informatif uniquement, ne constitue pas un avis juridique." },
  },
  commandPalette: {
    noResults: { ar: "لا توجد نتائج لـ «", fr: "Aucun résultat pour «" },
    noResultsEnd: { ar: "»", fr: "»" },
    escape: { ar: "إغلاق", fr: "Échap" },
  },
  tools: {
    dateCalculator: {
      title: { ar: "حاسب آجال الطعن", fr: "Calculateur de délais" },
      notificationDate: { ar: "تاريخ التبليغ", fr: "Date de notification" },
      addDays: { ar: "إضافة", fr: "Ajouter" },
      days15: { ar: "15 يوماً", fr: "15 jours" },
      days30: { ar: "30 يوماً", fr: "30 jours" },
      deadline: { ar: "الآجال النهائية", fr: "Date limite" },
      disclaimer: { ar: "النتائج تقريبية. تحقّق من النصوص والآجال القانونية.", fr: "Résultats indicatifs. Vérifie les délais prévus par le texte." },
    },
    guide: {
      title: { ar: "المُوجِّه المحلي", fr: "Aiguilleur local" },
      placeholder: { ar: "اكتب كلمات عن مشكلتك… مثل: طلاق / حادث", fr: "Décris ton cas… ex : divorce / accident" },
      send: { ar: "إرسال", fr: "Envoyer" },
      redirectCta: { ar: "الذهاب إلى الفئة المقترحة", fr: "Aller à la catégorie suggérée" },
      suggestionsTitle: { ar: "اقتراحات سريعة", fr: "Suggestions rapides" },
      suggestedPrefix: { ar: "أقرب فئة:", fr: "Catégorie la plus proche :" },
    },
  },
} as const;

type NestedKey = keyof typeof translations | `${keyof typeof translations}.${string}`;

function getNested(obj: unknown, path: string): unknown {
  return path.split(".").reduce((acc: unknown, part) => (acc as Record<string, unknown>)?.[part], obj);
}

export function t(key: NestedKey, locale: Locale): string {
  const node = getNested(translations, key) as Record<Locale, string> | undefined;
  if (node && typeof node === "object" && locale in node) return node[locale] ?? node.fr ?? "";
  return "";
}

