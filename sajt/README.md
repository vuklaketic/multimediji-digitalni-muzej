# Sajt — RETROTEKA (Next.js)

Izvorni kod sajta (React/Next.js, GSAP). Zadužen: Vuk Laketić.

Kod sajta po Figma dizajnu. Sav sadržaj je u `data/exhibits.json` (tekstovi, kategorije, hronologija) — dodavanje eksponata ne traži izmenu koda.

## Pokretanje
```
npm install
npm run dev      # http://localhost:3000
npm run build    # provera pred objavu
```

## Struktura
- `app/` — početna strana, `/zbirka`, `/hronologija`, `/eksponat/[slug]`, `not-found.tsx` i globalni CSS (boje i tipografija iz Figme)
- `components/` — Nav, Hero, Ribbon, Collection, Featured, Timeline, Invite, Footer, Animations (GSAP), AudioPlayer, ZbirkaGrid
- `public/art/` — SVG ilustracije izvezene iz Figme

## Objava
Live: https://retroteka.vercel.app (Vercel → root directory `sajt`).
