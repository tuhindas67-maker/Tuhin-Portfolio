# A Flowing Absurdist — Editing & Handoff Checkpoint

**Last verified state:** Clean production build (`npm run build` → `dist/`) and clean TypeScript check (`tsc --noEmit`). Zero synthetic/AI images, zero fabricated entries, zero legacy brand references.

## What Is Complete & Locked
- **Identity & Singular Personal Signature:**
  - Bespoke monochrome unfinished circle + `δS = 0` SVG mark (`src/components/SignatureMark.tsx`) consolidated exclusively in the header (clickable to `/`, with mobile drawer mirror) and adaptive favicon (`public/favicon.svg`, `#292622` light / `#F2ECEB` dark).
  - Removed repeated `δS = 0` marks from the hero and footer. Hero uses a restrained oxblood hairline + dusty-rose micro-marker; footer closes with a refined typographic signature (`TUHIN DAS`, hairline rule, `A Flowing Absurdist 🍁`).
  - Personal identity accent emoji updated to `🍁` (`src/content/site.ts`, `src/content/identity.ts`).
- **Theme & Palette:**
  - **PAPER (light):** Warm porcelain `#F3EFE8`, soft ivory `#FAF8F4`, tonal inset `#EDE7DD`, soft charcoal `#292622`, warm grey `#77716A`, warm stone border `#DED7CC`, deep muted oxblood `#843D46`, dusty rose secondary micro-accent `#D9B9B3`, soft rose wash `#F3E9E6`.
  - **INK (dark):** Graphite `#151315`, surface `#211D20`, alt `#2B252A`, soft ivory `#F2ECEB`, muted rose `#D6A2AE`, subtle secondary `#6B4D54`.
  - Persisted in `localStorage` under `afa-theme`.
- **Typography (Locked):** `Bodoni Moda`, `Instrument Serif`, `EB Garamond`, `DM Sans`, `Noto Serif Bengali`, `Noto Sans Bengali`, `JetBrains Mono`.
- **Header & Navigation:** Left `δS = 0` mark · Centered nav (`About`, `Engineering`, `Writing & Publications`, `O⁶ Atelier`, and `More` dropdown for `Beyond the Syllabus`, `Mind, Meaning & the Absurd`, `Interests & Journal`, `Contact`) with restrained oxblood active/hover states · Right `PAPER / INK` switch + mobile drawer.
- **All Pages & Routes:**
  - `/` — Art-directed editorial homepage (hero with `🍁`, oxblood/dusty-rose flow lines, `"Not soul. Flow."`, Camus epigraph, framed soft-ivory `Eight open chapters` TOC, 3 published books with real covers, tactile O⁶ Atelier & HUSH split panel, restrained Personal Archive / Selected Writing preview links).
  - `/about` — Refined, understated **English** biography and simple, natural, contemporary **বাংলা** biography (zero dashes/hyphens, smooth paragraph transitions, consistent spelling), bilingual `English / বাংলা / Both` toggle, B.Tech Mechanical Engineering (2025), secondary `PPS` record.
  - `/engineering` — Academic foundations (Fluid Mechanics, Thermodynamics with Brayton/Carnot/Reversed Carnot, Heat Transfer, Classical Physics), **Academic Projects → Final-Year Project** showcase linking to the B.Tech thesis page, secondary confidential `PPS` record.
  - `/engineering/projects/fem-analysis-cbn-tool-wear` — Full structured case study from Tuhin Das's 56-page June 2025 B.Tech report (*FEM Analysis for Tool Wear (CBN) at Optimum Machining Parameters*), 10 original figures extracted directly into `public/images/projects/fem-cbn/` with click-to-inspect lightbox, Archard wear equation, Table 4.1, transparent methodological note flagging Ch. 3 *proposed* validation vs. Ch. 4–5 reported comparisons, and all 16 verbatim Chapter 6 references (collapsible). Data stored in `src/data/projects.ts`.
  - `/writing` & `/writing/books/:slug` — Genre filter, 3 published Bengali books (`১৮.৯ হার্জ`, `আরিগাতো`, `ভাঁটার সময়`) with exact Pothi/Google Play links, Amazon Author Store link, 2 unpublished manuscripts (`নীলকান্তের ঘ্রাণ`, `১১:০৩`), verbatim **Fragments in Bengali**, standalone **Prose Fragments** (`Untitled Fragment`), separated **Reading Notes** (Rainer Maria Rilke passage), empty future essays archive. All 5 real front covers attached cleanly at `2:3` aspect ratio with `object-contain`.
  - `/atelier` — Origin story, credo, HUSH (*Extrait de Parfum — 25%, 30 ml, Eau Lactée, Limited Edition*), SVG olfactory pyramid diagram, founder narrative.
  - `/beyond-the-syllabus` — Orbital SVG diagram, Astronomy & Astrophysics, Quantum Mechanics distinctions, paradoxes & complex questions.
  - `/mind-meaning-absurd` — Essay-driven psychology & philosophy layout, coordinates, Camus epigraph, Bengali diary fragment, and full bilingual personal reflection essay (`Somewhere Between Connection and Withdrawal`).
  - `/interests-journal` — Literature, Music, Audio Technology, Psychology, Philosophy, Coffee + multi-paragraph Journal (`29th September` dream journal entry).
  - `/personal-archive/kiki-a-bond-unbroken` — Dedicated quiet memorial page for Kiki (`March 2023 – August 2023`), empty optional real-photo slot (`photoUrl` in `src/content/kiki.ts`), full chronological account, quiet pause around `"দেখা হবে তোমায় আমায় অন্য গানের ভোরে"`, closing quote `"She has gone. She was beautiful, like the wind."`.
  - `/contact` — Minimal editable correspondence ledger + Amazon Author Store link.
- **SEO & Deployment Config:** Dynamic per-route titles/descriptions/canonicals/OG tags, `Person`, `Book`, and `TechArticle` JSON-LD schemas, `public/sitemap.xml` (includes `/engineering/projects/fem-analysis-cbn-tool-wear` and `/personal-archive/kiki-a-bond-unbroken`), `public/robots.txt`, `public/_redirects`, `public/_headers`.

## Assets Actively Used
- **Extracted B.Tech Report Figures (`public/images/projects/fem-cbn/`):** `fig-1-1-tool-wear.png`, `fig-1-2-fem-concept.png`, `fig-1-4-cbn-geometry.png`, `fig-1-7-hard-turning.png`, `fig-1-9-interrupted-cutting.png`, `fig-3-1-chamfered-edge.png`, `fig-3-2-fem-formulation.png`, `fig-3-3-thermo-mechanical.png`, `fig-3-4-archard-wear.png`, `fig-3-5-stress-strain.png`.
- **Book & Manuscript Covers (`public/assets/aistudio/`):**
  - `18.9_Hz_Front_Cover_18edcaf7.jpeg` → ১৮.৯ হার্জ (`18-9-hz`)
  - `Arigatow_116774ce.png` → আরিগাতো (`arigato`)
  - `Front_cover_06b6051b.png` → ভাঁটার সময় (`bhatar-somoy`)
  - `WhatsApp_Image_2026-12-22_at_10.04.33_AM__1__bd901e23.jpeg` → নীলকান্তের ঘ্রাণ (`nilkanther-ghran`)
  - `WhatsApp_Image_2026-12-22_at_10.04.33_AM_c1aa1c68.jpeg` → ১১:০৩ (`11-03`)

## Next Items When You Resume
1. **Kiki's photograph:** Place Kiki's real photo in `public/images/` and set `photoUrl` in `src/content/kiki.ts`.
2. **Real O⁶ Atelier / HUSH photographs:** Place real images in `public/images/` and set `photoUrl` in `src/content/atelier.ts`.
3. **HUSH availability status:** Update `availabilityStatus` in `src/content/atelier.ts` when ready.
4. **Public contact details:** Add `email`, `location`, or `profiles` in `src/content/contact.ts`.
5. **Future writing & notes:** Append entries to `src/content/journal.ts`, `src/content/engineering.ts`, or `src/content/psychology.ts`.
6. **Before public deploy to Cloudflare Pages Free:**
   - Remove ONLY the unused raw uploads inside `public/assets/aistudio/` (`FEM_tuhin_f9ca7975.pdf` and `Paste_December_22__2026_-_12_54AM_86ec50d2`). **Keep the 5 book cover image files** referenced by `src/content/publications.ts` and `src/content/manuscripts.ts`!
   - Update `SITE_URL` in `src/content/site.ts`, `public/sitemap.xml`, and `public/robots.txt` with your final `*.pages.dev` or custom domain.
