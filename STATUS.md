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
- **All Pages & Routes (Radical Digital Exhibition Redesign — Zero Content Loss):**
  - **Shared Shell & Motion:** Architectural 3-zone `Header` with numbered primary links (`01 About`, `02 Engineering`, `03 Writing`, `04 O⁶ Atelier`) and a **Full-Viewport Exhibition Directory Overlay** (`INDEX`) with live chapter preview stage; `ChapterPager` (previous/next exhibition room footer across all inner pages); monumental `Footer` colophon; 5-tier compositor-only motion system in `src/index.css` (Opening, Navigation/Directory, Browsing, Reading, Tier-5 quiet Memorial) with full `prefers-reduced-motion` support and zero typography/token changes.
  - **Curated Coordinates (`src/components/ArchiveIndex.tsx`):** Full-bleed desktop Exhibition Desk (`01 About`–`08 Contact` + `∞ Personal Archive: Kiki`) with dynamic polarity-shifting Preview Stage (porcelain drafting sheet, inverted dark book gallery, blush Atelier room, inverted dark Observatory, quiet journal & memorial plates); **touch-first inline expandable accordion** on mobile/tablet (`grid-template-rows` smooth transition, zero hover dependency).
  - `/` — 6-movement full-bleed broadsheet exhibition: asymmetric split poster opening (`A Flowing Absurdist. 🍁`, right tonal fragment wall, tactile `01–08` quick-jump squares, seam-spanning `HeroFlowLine`), inverted polarity transition band, full-bleed `ArchiveIndex`, staggered museum-matted published Bengali editions (horizontal snap-scroll carousel on mobile), drafting-grid 3-plate FEM contact sheet, interactive blush `O⁶ Atelier` scent room with live pyramid highlighting, and 2×2 crosshair Personal Archive vitrine.
  - `/about` — Inverted split monograph masthead, sticky `English / বাংলা / Both` language ribbon, dual-column or centered broadsheet reading room, horizontal Education & PPS archival record strip.
  - `/engineering` — Drafting-grid technical masthead, 4-plate authentic FEM thesis contact sheet, 2×2 crosshair discipline blueprint matrix with recessed equation plates, confidential PPS box, technical notes slot.
  - `/engineering/projects/fem-analysis-cbn-tool-wear` — Drafting-grid research cover sheet, 10 original figures with lightbox, Archard wear equation, Table 4.1, transparent methodological note, 16 verbatim Chapter 6 references, and bottom `ChapterPager`. Data in `src/data/projects.ts`.
  - `/writing`, `/writing/books/:slug`, & `/writing/articles/:slug` — Gallery header, sticky genre filter rail, alternating full-bleed book spreads, **inverted dark diptych** for unpublished manuscripts (`নীলকান্তের ঘ্রাণ`, `১১:০৩`), broadsheet **Fragments in Bengali**, centered chapbook leaf for **Untitled Fragment**, blush pinned slip for **Reading Notes** (Rilke), split-backdrop book detail page, and `ChapterPager`.
  - `/atelier` — Full-bleed blush sensory archive, 3-column credo ribbon, interactive `OlfactoryDiagram` phase highlighting, floating founder narrative sheet, centered origin story monograph, and `ChapterPager`.
  - `/beyond-the-syllabus` — **Inverted dark Observatory** masthead with theme-safe `OrbitalDiagram`, planetary margin layout for astronomy, 2-column scientific distinctions glossary matrix, numbered open-questions ledger, and `ChapterPager`.
  - `/mind-meaning-absurd` — Monumental Camus epigraph broadsheet, unboxed 3-column orientation triad, opposing Psychology/Philosophy ledger, isolated centered Bengali diary fragment, distraction-free single-column essay room (`Somewhere Between Connection and Withdrawal`), and `ChapterPager`.
  - `/interests-journal` — 2×3 hairline contact matrix + pinned loose-leaf journal folio (`29th September`) on a tonal desk, and `ChapterPager`.
  - `/personal-archive/kiki-a-bond-unbroken` — Tier-5 hushed sanctuary (`memorial-still` opacity only, zero transforms), double-matted empty real-photo plinth (`photoUrl` in `src/content/kiki.ts`), complete chronological account, quiet pause around `"দেখা হবে তোমায় আমায় অন্য গানের ভোরে"`, closing quote `"She has gone. She was beautiful, like the wind."`.
  - `/contact` — Full-bleed correspondence desk with floating ledger sheet and inverted Author Store plinth, plus `ChapterPager`.
- **Content Integrity Verification:** All 16 content files (`src/content/*.ts` and `src/data/projects.ts`) verified byte-for-byte unchanged via SHA-256 checksums.
- **SEO & Deployment Config:** Dynamic per-route titles/descriptions/canonicals/OG tags, `Person`, `Book`, and `TechArticle` JSON-LD schemas, `public/sitemap.xml`, `public/robots.txt`, `public/_redirects`, `public/_headers`.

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
