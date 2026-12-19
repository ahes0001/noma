# Noma Landing Website

A calm, bilingual (English / Arabic) landing site for Noma — a licensed Saudi travel and tourism company offering nature-rooted hiking journeys and retreats.

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS 4** and **Motion**.

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for English and [http://localhost:3000/ar](http://localhost:3000/ar) for Arabic.

---

## Scripts

- `npm run dev` – start the development server
- `npm run build` – production build
- `npm run lint` – run ESLint
- `npm run test` – run Vitest tests
- `npm run test:watch` – run tests in watch mode

---

## How to update journeys

1. Open the **Noma Journeys (website)** Google Sheet.
2. Edit the rows. Each row is one journey.
3. Make sure the `status` column is set to `open` for journeys you want to show. Set it to `close` or `closed` to hide them.
4. Publish the sheet as CSV:
   - File → Share → Publish to web
   - Select the correct sheet and choose **Comma-separated values (.csv)**
   - Copy the published CSV link
5. Set the link as the `JOURNEYS_CSV_URL` environment variable in Vercel, or update `config/site.ts`.
6. The site revalidates the data every **5 minutes**, so changes appear automatically without a redeploy.

### Sheet columns

| Column | Meaning |
|---|---|
| `id` | Unique identifier, used for deep links like `#book/<id>` |
| `status` | `open` = show, `close`/`closed` = hide |
| `title_en` / `title_ar` | Journey title |
| `start_date` / `end_date` | `YYYY-MM-DD` |
| `nights` | Number of nights; `0` = day trip |
| `location_en` / `location_ar` | Location |
| `description_en` / `description_ar` | Two short lines |
| `activities_en` / `activities_ar` | Comma-separated tags |
| `instagram_embed` | Instagram embed code or post URL |
| `form_url` | Google Form link; empty = "Sign-up is not open yet" |

---

## Deploy to Vercel

1. Push the repository to GitHub.
2. In Vercel, import the project and connect the Git repository.
3. Set the environment variables:
   - `JOURNEYS_CSV_URL` – the published CSV link (optional; falls back to `config/site.ts`)
4. Add the custom domain `noma.sa` in the Vercel project settings.
5. Deploy.

---

## Project structure

```
src/
  app/             # Next.js App Router pages
  components/      # Reusable React components
  content/         # English and Arabic dictionaries
  config/          # Site configuration
  lib/             # Helpers, data fetching and tests
public/            # Static assets
```

---

## RTL / bilingual notes

- English lives at `/` and renders `<html lang="en" dir="ltr">`.
- Arabic lives at `/ar` and renders `<html lang="ar" dir="rtl">`.
- Each language has its own root layout via Next.js route groups: `(en)` and `(ar)`.
- Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start`, `end`) are used throughout.

