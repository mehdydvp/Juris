import penal from "./penal/index.json";
import famille from "./famille/index.json";
import route from "./route/index.json";
import civil from "./civil/index.json";
import travail from "./travail/index.json";
import procedures from "./procedures/index.json";

export type LocaleKey = "fr" | "ar";

export type LawKeywords = {
  fr: string[];
  ar: string[];
};

export type LawText = {
  fr: string;
  ar: string;
};

export type Law = {
  slug: string;
  title: LawText;
  article: LawText;
  peine: LawText;
  joRef: string;
  keywords: LawKeywords;
};

export const lawsByCategory = {
  penal,
  famille,
  route,
  civil,
  travail,
  procedures,
} as const satisfies Record<string, Law[]>;

export type LawCategoryKey = keyof typeof lawsByCategory;

export const allLaws: Array<Law & { category: LawCategoryKey }> = (
  Object.entries(lawsByCategory) as Array<[LawCategoryKey, Law[]]>
).flatMap(([category, laws]) => laws.map((l) => ({ ...l, category })));

export function getLawsByCategory(category: LawCategoryKey): Law[] {
  return lawsByCategory[category] ?? [];
}

export function getLawBySlug(slug: string): (Law & { category: LawCategoryKey }) | undefined {
  return allLaws.find((l) => l.slug === slug);
}

export const categoryOrder: LawCategoryKey[] = [
  "penal",
  "famille",
  "route",
  "civil",
  "travail",
  "procedures",
];

