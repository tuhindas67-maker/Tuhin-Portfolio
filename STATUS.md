# A Flowing Absurdist — Editing & Handoff Checkpoint

**Last verified state:** Clean build (`npm run build` → `dist/`) and clean TypeScript check (`tsc --noEmit`). Zero synthetic/AI images, zero fabricated entries, zero legacy brand references.

## What Is Complete & Locked
- **Identity & Personal Signature:** Bespoke monochrome unfinished circle + `δS = 0` SVG mark (`src/components/SignatureMark.tsx`) in header, homepage hero, footer colophon, and adaptive favicon (`public/favicon.svg`).
- **Theme & Palette:** `PAPER` (light: `#F3F0EC` / `#211D1F` / `#713746`) and `INK` (dark: `#151315` / `#F2ECEB` / `#D6A2AE`), persisted in `localStorage` under `afa-theme`.
- **Typography:** `Bodoni Moda`, `Instrument Serif`, `EB Garamond`, `DM Sans`, `Noto Serif Bengali`, `Noto Sans Bengali`, `JetBrains Mono`.
- **Header & Navigation:** Left signature mark · Centered nav (`About`, `Engineering`, `Writing & Publications`, `O⁶ Atelier`, and `More` dropdown for `Beyond the Syllabus`, `Mind, Meaning & the Absurd`, `Interests & Journal`, `Contact`) · Right independent `PAPER / INK` switch + mobile drawer.
- **All 9 Pages + Book Detail & Article Routes:**
  - `/` — Home (hero with `δS = 0` mark, SVG flow line, `"Not soul. Flow."`, Camus epigraph, 00–08 overview, 3 published books preview, clean O⁶ Atelier & HUSH section with OPENING / HEART / BASE teaser).
  - `/about` — English, বাংলা, and side-by-side biographies, B.Tech Mechanical Engineering (2025), secondary `PPS` record, plain editorial identity & coordinates.
  - `/engineering` — Fluid Mechanics, Thermodynamics (`Brayton`, `Carnot`, `Reversed Carnot`), Heat Transfer, Classical Physics, accurate equations, secondary confidential `PPS` record.
  - `/writing` & `/writing/books/:slug` — Genre filter, 3 published Bengali books (`১৮.৯ হার্জ`, `আরিগাতো`, `ভাঁটার সময়`) with exact Pothi & Google Play Books links, Amazon Author Store link, 2 unpublished manuscripts (`নীলকান্তের ঘ্রাণ`, `১১:০৩`), verbatim **Fragments in Bengali**, empty future essays archive.
  - `/atelier` — Origin story (with Kiki & mentor quote), credo, HUSH (*Extrait de Parfum — 25%, 30 ml, Eau Lactée, Limited Edition*), SVG olfactory pyramid diagram, founder narrative.
  - `/beyond-the-syllabus` — Orbital SVG diagram, Astronomy & Astrophysics, Quantum Mechanics scientific distinctions, properly classified paradoxes & complex questions.
  - `/mind-meaning-absurd` — Essay-driven psychology & philosophy layout, coordinates, Camus epigraph, Bengali diary fragment.
  - `/interests-journal` — Literature, Music, Audio Technology, Psychology, Philosophy, Coffee + empty Journal (`"Notes will appear here as they are written."`).
  - `/contact` — Minimal editable correspondence ledger + Amazon Author Store link.
- **SEO & Deployment Config:** Dynamic per-route titles/descriptions/canonicals/OG tags, `Person` schema, `Book` schema for published books only, `public/sitemap.xml`, `public/robots.txt`, `public/_redirects`, `public/_headers`.

## Next Items When You Resume
1. **Authentic book covers:** Place real cover files in `public/images/` and set `coverImageUrl` in `src/content/publications.ts`.
2. **Real O⁶ Atelier / HUSH photographs:** Place real images in `public/images/` and set `photoUrl` in `src/content/atelier.ts`.
3. **HUSH availability status:** Update `availabilityStatus` in `src/content/atelier.ts` when ready.
4. **Public contact details:** Add `email`, `location`, or `profiles` in `src/content/contact.ts`.
5. **Future writing & notes:** Append entries to `src/content/journal.ts`, `src/content/engineering.ts`, or `src/content/psychology.ts`.
6. **Before public deploy to Cloudflare Pages Free:**
   - Remove or exclude `public/assets/aistudio/` from your public build/repo.
   - Update `SITE_URL` in `src/content/site.ts`, `public/sitemap.xml`, and `public/robots.txt` with your final `*.pages.dev` or custom domain.
