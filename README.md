# OHC – Plant to Planet One Health Centre

Marketing website for **OHC – Plant to Planet One Health Centre**, an initiative of Biofac Inputs Private Limited. It presents OHC to farmers, agricultural brands and technology partners: soil testing, crop advisory, sustainable inputs, farm technology and market linkages in one centre.

## Tech stack

| Area | Tool |
| --- | --- |
| UI | React 19 + TypeScript |
| Build / dev server | Vite 8 |
| Styling | Tailwind CSS v4 (theme tokens + custom CSS in `src/index.css`) |
| Routing | react-router-dom 7 |
| Translation | i18next + react-i18next (Telugu on the For Farmers page) |
| Lint | oxlint |

Font: Sora. Images are loaded from Unsplash through the `img(id, width)` helper.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
npm run lint
```

## Pages

| Route | File | Highlights |
| --- | --- | --- |
| `/` | `src/pages/Home.tsx`, `src/components/Hero.tsx`, `Sections.tsx` | Animated hero artwork, ecosystem stages with a growing vine, auto-playing services deck, pillars, gallery |
| `/farmers` | `src/pages/Farmers.tsx` | Support steps, guided journey, crop and category explorer, featured brand, English ⇄ Telugu toggle |
| `/partners` | `src/pages/Partners.tsx` | Partner-hub orbit, benefit cards, category picker, wave path to partnership, value triangle |
| `/solutions` | `src/pages/Solutions.tsx` | Solution explorer rail, flip cards |
| `/beyond-organic` | `src/pages/BeyondOrganic.tsx` | Feature cards, farm-to-market roles |
| `/knowledge` | `src/pages/Knowledge.tsx` | Animated hero artwork, searchable topic cards |
| `/about` | `src/pages/About.tsx` | Ecosystem wheel, vision network map, mission cards, belief photo cards |
| `/connect` | `src/pages/Connect.tsx` | Enquiry type picker, grouped form with floating labels, visit card |

## Project structure

```
src/
  App.tsx              routes, layout, page transitions
  i18n.ts              Telugu strings for the For Farmers page
  hooks.ts             useInView, useParallax, useCountUp
  index.css            theme tokens + all component and animation CSS
  components/
    Header.tsx         fixed navbar (line only under the active item)
    Hero.tsx           Home hero
    Shared.tsx         PageHero, HeroArt, Slideshow (guided journey), ClosingCTA
    Sections.tsx       Home page sections
    ui.tsx             Button, Eyebrow, Reveal, SectionHead, img()
    Icon.tsx           inline SVG icon set
    Living.tsx         grass, pollen and light-sweep layers
  pages/               one file per route
```

## Design rules

- **Colours:** forest-900/800/700, moss, sage, sage-light, lime, cream, cream-2, paper (defined in `src/index.css`).
- **Heroes:** every hero is the same height as Home (`.hero-h`) and is padded below the fixed navbar. The right side of each hero is an animation, not a photo: `HeroArt` (Home, Beyond Organic, About, Knowledge), the partner-hub orbit (Partners, Connect), soil layers (Solutions) and growing crop rows (Farmers).
- **Icons never move on their own.** Rings, lines, glows and cards animate; icons stay still.
- **Reveal on scroll:** sections animate in once with `useInView` / `<Reveal>`.
- **Reduced motion:** looping animations stop under `prefers-reduced-motion: reduce`.
- **Spacing:** sections use `py-12 md:py-12 lg:py-16`.

## Telugu translation (For Farmers)

The "తెలుగులో చదవండి" button in the For Farmers hero switches the whole page to Telugu; it then reads "Read in English". The page always opens in English.

To add or change a string, edit `src/i18n.ts`. Keys are the English text itself, so a missing translation shows the English. In a component:

```tsx
const { t } = useTranslation()
<h2>{t('WHY CHOOSE OHC')}</h2>
```

The shared header, footer and closing call-to-action are not translated.
