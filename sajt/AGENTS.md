# RETROTEKA — uputstvo za AI agenta (Antigravity)

Projekat: timski projekat iz predmeta Multimediji (FON 2026/27) — "Digitalni muzej retro računara". Ovo je folder `sajt/` u repou `vuklaketic/multimediji-digitalni-muzej`. Odgovoran za sajt: Vuk Laketić.

## Stanje
Početna strana je već programirana (Next.js 15 App Router + TypeScript, GSAP, običan CSS u `app/globals.css`). Dizajn: `docs/figma-homepage.png`. Trenutni izgled: `docs/trenutno-desktop.png`. Figma: https://www.figma.com/design/VXzAhwdpkX51EkbmlN5EYn/ (node 2:2 homepage, 2:3 brand board).
Sav sadržaj je u `data/exhibits.json`. Ne hardkoduj tekstove u komponente.

## Tokeni dizajna
Boje: bg `#0b0d0c`, tekst `#f4f0e8`, prigušeno `#b7beb3`, linija `#303730`, lime `#a7ff4f`, ljubičasta `#8b5cf6`, plava `#4fd1ff`, kartica `#141815`, traka `#141a14`, svetla sekcija `#f4f0e8`.
Fontovi: Inter (naslovi bold, negativan letter-spacing), Space Mono (oznake, 12px, velika slova).

## Šta treba uraditi (redom, po jedan commit za svaki korak)
1. `npm install`, `npm run build` — mora da prolazi.
2. Stranice eksponata `app/eksponat/[slug]/page.tsx` generisane iz `exhibits.json` (`generateStaticParams`), sa slikom, tekstom, audio plejerom (klik za start, bez autoplay) i video prilogom.
3. Prošireni `exhibits.json`: 10–12 eksponata (račnari, video-igre, uređaji), polja: slug, kategorija, naziv, godina, opis, slika, audio, video.
4. Stranica Zbirka sa filterom po kategoriji, i stranica Hronologija.
5. Radi i na telefonu (390px) i tabletu; testiraj `lazy` učitavanje slika (`next/image`).
6. Pristupačnost: alt tekstovi, fokus, kontrast, `prefers-reduced-motion`.
7. Deploy na Vercel (root `sajt`).
Slike/audio/video dolaze od tima u `../fotografije`, `../audio`, `../video` — kopiraj optimizovane u `public/`.

## Pravila za Git (važno)
- Komituj direktno na GitHub u repo, po jedna logična celina = jedan commit, poruke na srpskom, kratke ("Dodaj stranicu eksponata").
- Autor commit-a je samo Vuk Laketić. NE dodavati `Co-authored-by`, ni potpis AI alata, ni "Generated with" u poruke.
- Ne komituj `node_modules`, `.next`, `.env`.
- Pre svakog commit-a: `npm run build`.
