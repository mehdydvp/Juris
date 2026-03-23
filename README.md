# Juris — LegalTech pour l'Algérie

Plateforme LegalTech moderne : recherche de lois, assistant IA, export PDF bilingue (Arabe/Français).

## Stack

- **Next.js 14** (App Router) + **Tailwind CSS**
- **i18n** : Arabe (RTL), Français, Anglais — bascule instantanée
- **Typographie** : Inter (FR/EN), Readex Pro (Arabe)
- **UI** : lucide-react, framer-motion
- **PDF** : jspdf + html2canvas

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Fonctionnalités

- **Layout & Navigation** : Barre fixe, recherche centrale (⌘K), sélecteur de langue (AR/FR/EN), lien Assistant IA
- **Landing** : Hero, barre de recherche type Command Palette, 4 catégories (Droit Pénal, Famille, Immobilier, Code de la Route)
- **Command Palette** : Recherche par mot-clé (ex. travail, pénal, divorce) → résultats vers fiches loi
- **Fiche Loi** : Article, Peine, Référence JO + **Export PDF** bilingue (FR/AR) avec style document officiel
- **Assistant IA** : Page dédiée (interface chat à brancher ensuite)

## Structure

- `src/app/` — Pages (App Router)
- `src/components/` — Nav, CommandPalette
- `src/contexts/` — LocaleContext
- `src/lib/i18n/` — locales, translations
