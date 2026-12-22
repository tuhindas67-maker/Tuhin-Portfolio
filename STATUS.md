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
- **All Pages & Routes (Redesigned as Interactive Digital Archive — Zero Content Loss):**
  - **Shared Chrome & Motion:** Expanded `max-w-7xl` editorial archive canvas, compositor-only motion utilities (`.archive-preview-panel`, `.index-row-shift`, `.panel-settle`, `.rule-draw`, `.no-scrollbar`) with `prefers-reduced-motion` support, updated `ScrollReveal` (optional `delay` prop), monograph `SectionHeader` plates, `Header` (`Personal Archive: Kiki` in `More` dropdown + accessible touch targets), and numbered `Footer` Archive Index colophon.
  - **Curated Numbered Index (`src/components/ArchiveIndex.tsx`):** Interactive `01–08` homepage index with a sticky desktop Preview Stage cross-fading authentic book covers, FEM thesis figure, inline SVG diagrams (`OlfactoryDiagram`, `OrbitalDiagram`), and serene typographic plates; touch-first vertical list on mobile/tablet.
  - `/` — Broadsheet hero with `🍁`, framed fragment plate, `overflow-x-clip` fluid-stream SVG lines, `ArchiveIndex` (01–08), asymmetric Published Bengali Editions shelf, dual exhibition spread (Academic Case Study with `fig-3-3-thermo-mechanical.png` + `O⁶ Atelier & HUSH`), and Personal Archive / Selected Writing folio links.
  - `/about` — Sticky left language rail (`English / বাংলা / Both` control + accession coordinates), serene `65ch`/`62ch` reading columns, Education & PPS hairline ledgers.
  - `/engineering` — Academic foundations, elevated **Academic Projects → Final-Year Project** featured plate with real preview figure, Disciplines A–D framed equation cards, confidential PPS box, technical notes slot.
  - `/engineering/projects/fem-analysis-cbn-tool-wear` — Full structured case study from Tuhin Das's 56-page June 2025 B.Tech report (*FEM Analysis for Tool Wear (CBN) at Optimum Machining Parameters*), 10 original figures extracted directly into `public/images/projects/fem-cbn/` with click-to-inspect lightbox (`h-11 w-11` close target), scrollable mobile section jump nav, hairline callouts replacing thick left borders, Archard wear equation, Table 4.1, and all 16 verbatim Chapter 6 references (collapsible). Data stored in `src/data/projects.ts`.
  - `/writing`, `/writing/books/:slug`, & `/writing/articles/:slug` — Scrollable mobile genre filter strip, alternating asymmetric book exhibition plates, sticky cover plates & thumbnail cards on detail pages, side-by-side framed unpublished manuscripts (`নীলকান্তের ঘ্রাণ`, `১১:০৩`), **Fragments in Bengali**, framed **Prose Fragments** (`Untitled Fragment`), hairline-ruled **Reading Notes** (Rainer Maria Rilke passage), empty future essays archive. All 5 real front covers attached cleanly at `2:3` aspect ratio with `object-contain`.
  - `/atelier` — Credo strip, sticky HUSH olfactory specimen plate (`OlfactoryDiagram` on blush tint), specification ledger, pyramid, framed founder narrative box, origin story with centered pull-quote, craft disciplines.
  - `/beyond-the-syllabus` — Orbital SVG diagram, Astronomy & Astrophysics, sticky Quantum intro + scientific distinctions panel, paradoxes & complex questions hairline rows.
  - `/mind-meaning-absurd` — Hairline-framed Camus epigraph, 3-column orientation, Psychology/Philosophy lists, Bengali diary fragment, and **Somewhere Between Connection and Withdrawal** with sticky essay rail & `64ch` reading column.
  - `/interests-journal` — Numbered Interests index + chronological **Journal** folio with sticky date rail & framed `29th September` reading plate.
  - `/personal-archive/kiki-a-bond-unbroken` — Quiet `max-w-4xl` centered memorial page for Kiki (`March 2023 – August 2023`), double-hairline reserved real-photo mat (`aspect-[4/5]`, strictly empty until `photoUrl` is set in `src/content/kiki.ts`), `58ch` chronological account, quiet pause around `"দেখা হবে তোমায় আমায় অন্য গানের ভোরে"`, closing quote `"She has gone. She was beautiful, like the wind."`.
  - `/contact` — Minimal editable correspondence ledger + hairline-framed Author Store card with accessible touch targets.
- **Content Integrity Verification:** All 16 content files (`src/content/*.ts` and `src/data/projects.ts`) verified byte-for-byte unchanged via SHA-256 checksums.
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
