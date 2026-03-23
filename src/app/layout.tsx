import type { Metadata } from "next";
import { Inter, Readex_Pro } from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { Nav } from "@/components/Nav";
import { CommandPaletteProvider } from "@/components/CommandPalette";
import { PwaRegister } from "@/components/PwaRegister";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const readexPro = Readex_Pro({
  subsets: ["latin", "arabic"],
  variable: "--font-readex",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Juris — Le droit algérien simplifié",
  description: "Plateforme LegalTech pour l'Algérie : recherche de lois, aiguilleur local, export PDF.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" dir="ltr" className="dark">
      <head>
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="theme-color" content="#38bdf8" />
      </head>
      <body className={`${inter.variable} ${readexPro.variable} font-sans min-h-screen`}>
        <LocaleProvider>
          <CommandPaletteProvider>
            <PwaRegister />
            <Nav />
            <main className="min-h-[calc(100vh-4rem)]">{children}</main>
          </CommandPaletteProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
