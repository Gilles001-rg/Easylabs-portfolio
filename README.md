# EASY LABS — Portfolio

Page portfolio bilingue (FR/EN) du studio produit EASY LABS.
Direction artistique : **« L'encre et le plan »** — esthétique d'atelier d'ingénierie
(encre indigo + accent safran, marge technique, signature « le plan qui se dessine »).

Stack : **Vite + React + TypeScript**, CSS vanille (tokens en custom properties), zéro librairie lourde.

## Démarrer

```bash
npm install
npm run dev        # serveur de dev
npm run build      # build de production → dist/
npm run preview    # prévisualise le build
```

## Déploiement Vercel

Aucune configuration nécessaire. Sur Vercel :
- **Framework Preset** : Vite
- **Build Command** : `npm run build`
- **Output Directory** : `dist`

## Système de design (tokens)

Tout est centralisé dans [`src/styles.css`](src/styles.css) sous `:root`.

| Token | Rôle |
|---|---|
| `--encre` `#11142B` | fond principal (indigo-nuit) |
| `--safran` `#F4A93C` | **unique accent** chromatique |
| `--papier` / `--papier-att` | texte principal / secondaire |
| `--trait` | grille, lignes de cote, bordures |

Typo : `Clash Display` (titres) · `General Sans` (corps) · `JetBrains Mono` (annotations).
Polices chargées dans [`index.html`](index.html) (Fontshare + Google Fonts).

## Contenu & traductions

Tous les textes FR/EN sont dans [`src/content.ts`](src/content.ts).
FR est la langue par défaut ; le choix est mémorisé en `localStorage`.

## Assets & images

- **Sources** archivées dans `assets/originals/` (PNG d'origine).
- **Versions web** optimisées dans `public/work/*.webp` (générées, ~100 ko chacune).
- **Marque** : le mark est un SVG vectoriel (inline dans la barre + `public/favicon.svg`),
  fidèle au logo EASY LABS. Image de partage social : `public/og.png`.
- Pour régénérer après ajout/remplacement d'une capture :
  ```bash
  node scripts/optimize-assets.mjs
  ```
  Le script rogne automatiquement ~10 % du bas (supprime le filigrane « Activer Windows »),
  redimensionne en 1600px et exporte en webp.
- **CAE Exchange** : captures **en données de démonstration uniquement** (`demoOnly: true`
  dans [`src/content.ts`](src/content.ts) → filigrane « données de démonstration » affiché).

## ⚠️ À compléter avant mise en ligne

1. **Pied de page.** Remplacer les placeholders dans [`src/content.ts`](src/content.ts) :
   `[TON NOM]` / `[YOUR NAME]`, `[email]`, `[WhatsApp]`, `[LinkedIn]`.
2. **Liens CTA.** Les boutons « Discutons de votre projet » / « Démarrer la conversation »
   pointent vers `#contact` — brancher sur un `mailto:` ou un lien WhatsApp réel.
3. *(Optionnel)* Captures plus propres : les originaux portaient le filigrane Windows
   (rogné automatiquement). Pour un rendu parfait, recapturer sur une machine Windows activée.

## Accessibilité & performance

- Focus clavier visible, contrastes AA, `prefers-reduced-motion` respecté
  (l'animation du hero affiche directement son état final).
- Une seule séquence d'animation (le hero), en CSS/transform.
