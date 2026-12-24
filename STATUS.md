# A Flowing Absurdist — Editing & Handoff Checkpoint

**Last verified state:** Clean production build (`npm run build` → `dist/`), clean TypeScript check (`tsc --noEmit`), and zero public-facing placeholder or backstage instructions across `src/`.

## What Is Complete & Locked
- **Identity & Singular Personal Signature:**
  - Bespoke monochrome unfinished circle + `δS = 0` SVG mark (`src/components/SignatureMark.tsx`) consolidated exclusively in the header (clickable to `/`) and adaptive favicon (`public/favicon.svg`, `#292622` light / `#F2ECEB` dark).
  - Footer closes with a refined typographic signature (`TUHIN DAS`, hairline rule, `A Flowing Absurdist 🍁`).
  - Personal identity accent emoji: `🍁` (`src/content/site.ts`, `src/content/identity.ts`).
- **Theme & Palette:**
  - **PAPER (light)** and **INK (dark)** persisted in `localStorage` under `afa-theme`.
- **Typography (Locked):** `Bodoni Moda`, `Instrument Serif`, `EB Garamond`, `DM Sans`, `Noto Serif Bengali`, `Noto Sans Bengali`, `JetBrains Mono`.
- **All Pages & Routes (Launch-Ready Editorial State):**
  - `/` — 6-movement broadsheet exhibition with Movement VI linking directly to **The Imperfect Business of Being Human** (English), **Nirbak** (`/writing#nirbak`), **29th September**, and **Kiki: A Bond Unbroken**.
  - `/about` — Complete English and Bengali biographies, Education & PPS archival record strip.
  - `/engineering` — Drafting-grid masthead, 4-plate authentic FEM thesis contact sheet, 2×2 discipline matrix (`Clausius–Clapeyron equation` under Thermodynamics cross-linked to Collection D), confidential PPS record. Empty **Technical Notes** section removed from public display (`TECHNICAL_NOTES` kept extensible in `src/content/engineering.ts`).
  - `/engineering/projects/fem-analysis-cbn-tool-wear` — 10 original thesis figures, Archard equation, Table 4.1, transparent methodological note, 16 Chapter 6 references.
  - `/writing`, `/writing/books/:slug`, & `/writing/articles/:slug` — 3 published Bengali editions, inverted dark diptych for unpublished manuscripts (`নীলকান্তের ঘ্রাণ`, `১১:০৩`), **Fragments in Bengali**, **Reading Notes** (Rilke), and **Collection C · Prose & Essays** publishing **Nirbak** verbatim in Bengali (copyright `© তুহিন'২৬`, also accessible at `/writing/articles/nirbak`, zero duplicate entries).
  - `/atelier` — Full-bleed blush sensory archive, interactive `OlfactoryDiagram`, founder narrative, origin story monograph.
  - `/beyond-the-syllabus` — Inverted dark Observatory masthead with `OrbitalDiagram`, astronomy, quantum framing glossary, open-questions ledger.
  - `/mind-meaning-absurd` — Structured Intellectual Archive (`src/content/intellectualArchive.ts`) with Collections **A–H**: completed standalone essay **The Manufacture of Belonging** (`Society, Power & Belonging`), completed literary essay **Why I Admire Edgar Allan Poe** (with inline **The Dupin Stories** and cross-reference to `১৮.৯ হার্জ`), and English-only personal reflection **The Imperfect Business of Being Human** (*Somewhere Between Connection and Withdrawal*, `© Tuhin '26`).
  - `/interests-journal` — 2×3 hairline contact matrix and pinned loose-leaf journal folio (`29th September`). Empty placeholder fallbacks removed.
  - `/personal-archive/kiki-a-bond-unbroken` — Quiet memorial sanctuary with Kiki's supplied 3:2 memorial image double-matted cleanly without cropping (`src/content/kiki.ts`).
  - `/contact` — Live correspondence details populated in `src/content/contact.ts` (`tuhindas67@gmail.com`, Instagram `@gentleabsurdist_`, Facebook `Tuhin Das`, Amazon Author Store). Empty-state component `src/components/EmptyArchiveNotice.tsx` deleted.
- **SEO & Deployment Config:** Dynamic per-route metadata, JSON-LD schemas, `public/sitemap.xml`, `public/robots.txt`, `public/_redirects`, `public/_headers`.

## Assets Actively Used
- **Extracted B.Tech Report Figures (`public/images/projects/fem-cbn/`):** all 10 thesis figures verified present.
- **Book & Manuscript Covers (`public/assets/aistudio/`):**
  - `18.9_Hz_Front_Cover_18edcaf7.jpeg` → ১৮.৯ হার্জ (`18-9-hz`)
  - `Arigatow_116774ce.png` → আরিগাতো (`arigato`)
  - `Front_cover_06b6051b.png` → ভাঁটার সময় (`bhatar-somoy`)
  - `WhatsApp_Image_2026-12-22_at_10.04.33_AM__1__bd901e23.jpeg` → নীলকান্তের ঘ্রাণ (`nilkanther-ghran`)
  - `WhatsApp_Image_2026-12-22_at_10.04.33_AM_c1aa1c68.jpeg` → ১১:০৩ (`11-03`)
  - `WhatsApp_Image_2026-12-25_at_3.13.11_AM_7d9ced92.jpeg` → Kiki: A Bond Unbroken (`kiki-a-bond-unbroken`)

## Before Final Public Hosting Deployment
- Remove the unused raw uploads inside `public/assets/aistudio/` (`FEM_tuhin_f9ca7975.pdf`, `Paste_December_22__2026_-_12_54AM_86ec50d2`, `Paste_December_25__2026_-_3_01AM_4789b4ad`). Keep the 5 book/manuscript cover image files and Kiki's memorial image.
- Update `SITE_URL` in `src/content/site.ts`, `public/sitemap.xml`, and `public/robots.txt` with your final custom domain or `*.pages.dev` URL.
- Optional future additions: real photograph for O⁶ Atelier (`src/content/atelier.ts`).
