import type { Metadata } from "next";
import { PatternStudio } from "@/components/PatternStudio";

export const metadata: Metadata = {
  title: "Motifs abstraits — Juris",
  description: "Générateur de motifs abstraits SVG paramétriques",
};

export default function MotifsPage() {
  return <PatternStudio />;
}
