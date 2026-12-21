# A Flowing Absurdist — Editing & Deployment Guide

Personal digital archive of **Tuhin Das**.

This website is built as a lightweight static site with **React, TypeScript, and Vite**. It requires no database, no paid APIs, no login system, and no server backend. All text, books, quotations, and settings live in plain files inside `src/content/`.

---

## 1. Where Your Content Lives

| File | What it controls |
| --- | --- |
| `src/content/site.ts` | Site URL (`SITE_URL`), brand name, default SEO description |
| `src/content/identity.ts` | Hero title, tagline, intellectual coordinates, epigraph, literary fragment |
| `src/content/biography.ts` | English biography, Bengali biography, education, secondary PPS record |
| `src/content/engineering.ts` | Fluid mechanics, thermodynamics, heat transfer, classical physics, future technical notes |
| `src/content/science.ts` | Astronomy, quantum mechanics notes, paradoxes & complex questions |
| `src/content/psychology.ts` | Mind, Meaning & the Absurd themes and future essays |
| `src/content/publications.ts` | Published Bengali books, Pothi / Google Play links, Amazon Author Store |
| `src/content/manuscripts.ts` | Unpublished manuscripts (`নীলকান্তের ঘ্রাণ`, `১১:০৩`) |
| `src/content/quotations.ts` | Verbatim Bengali literary fragments and English quotations |
| `src/content/atelier.ts` | O⁶ Atelier origin story, credo, HUSH release notes & availability status |
| `src/content/interests.ts` | Literature, Music, Audio Technology, Psychology, Philosophy, Coffee |
| `src/content/journal.ts` | Future essays/articles and journal entries |
| `src/content/contact.ts` | Public email, location, and social profile links |
| `src/content/navigation.ts` | Top bar and directory menu links (`00` – `08`) |

---

## 2. How to Edit Common Things (No Coding Required)

### Edit your biography (English or Bengali)
Open `src/content/biography.ts`.
- Edit paragraphs inside `BIOGRAPHY_ENGLISH` or `BIOGRAPHY_BENGALI`.
- Keep each paragraph inside quotes and end each line with a comma.

### Add a published book
Open `src/content/publications.ts` and add a new block inside `PUBLISHED_BOOKS`:

```ts
{
  slug: 'your-book-url-slug',
  index: '04',
  title: 'বইয়ের শিরোনাম',
  subtitle: 'উপশিরোনাম',
  author: 'Tuhin Das',
  language: 'Bengali',
  genres: ['Genre One', 'Genre Two'],
  description: 'Short description of the book.',
  pothiUrl: 'https://...',
  googlePlayUrl: 'https://...',
  coverImageUrl: '',
}
```

### Add a new article, essay, or poem
Open `src/content/journal.ts` and add an entry inside `FUTURE_ARTICLES`. It will automatically appear on the Writing & Publications page and open on its own reading page at `/writing/articles/your-slug`.

### Add a journal entry
Open `src/content/journal.ts` and add an entry inside `JOURNAL_ENTRIES`.

### Add a quotation or Bengali fragment
Open `src/content/quotations.ts` and add an item to `BENGALI_FRAGMENTS` or `ENGLISH_QUOTATIONS`.

### Add a real photograph or book cover
1. Place your real image file inside `public/images/` (for example: `public/images/hush.jpg`).
2. Reference it as `'/images/hush.jpg'` in the relevant content file (`coverImageUrl` in `publications.ts`, `photoUrl` in `atelier.ts`).
3. Leave the field empty (`''`) to keep the refined typographic cover or diagram.

### Update contact details
Open `src/content/contact.ts`. Add your `email`, `location`, or entries in `profiles`. Only details you explicitly enter will be displayed publicly.

### Change the website title or colour palette
- **Title & URL**: Edit `src/content/site.ts` and `index.html`, then update `public/sitemap.xml` and `public/robots.txt`.
- **Colours**: Open `src/index.css`. Light theme (`PAPER`) values are under `:root` and dark theme (`INK`) values are under `.dark`.

---

## 3. Hosting for Free on GitHub + Cloudflare Pages

1. Push this project to a **private GitHub repository**.
2. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Select your repository and enter these settings:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Click **Save and Deploy**.
5. Once live, copy your free `*.pages.dev` URL (or future custom domain) into:
   - `SITE_URL` in `src/content/site.ts`
   - `public/sitemap.xml`
   - `public/robots.txt`

The included `public/_redirects` file automatically handles direct page refreshes on every route (e.g., `/about`, `/atelier`, `/writing/books/18-9-hz`), and `public/_headers` adds standard security headers.
