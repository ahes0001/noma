# TODO List

This file tracks every placeholder and task that must be resolved before the Noma website is considered launch-ready.

## Content

- [ ] **Arabic copy review** — `src/content/ar.ts` is a first draft marked `TODO: Arabic copy to be reviewed by the Noma team`.
- [ ] **Email address** — `src/config/site.ts` EMAIL uses `$P.H$` placeholder and points to `#`.
- [ ] **CR and VAT numbers** — `src/config/site.ts` COMPANY_NUMBERS uses placeholders `$P.H$`.
- [ ] **Licensing body confirmation** — `src/config/site.ts` LICENSE.body is "Ministry of Tourism of Saudi Arabia" with a TODO.

## Journeys / Google Forms / Instagram

- [ ] **Real Google Form links** — replace placeholder form URLs in the sheet (`src/config/site.ts` has a fallback placeholder).
- [ ] **Real Instagram posts** — replace `TODO:` Instagram embeds in the sheet; current placeholder is another account's post.
- [ ] **Testimonials** — `src/content/en.ts` and `src/content/ar.ts` testimonials are made up and marked `$P.H$`. Hide via `FEATURE_FLAGS.showTestimonials` if none are ready at launch.
- [ ] **Group size and guide-to-guest ratio** — `src/content/en.ts` and `src/content/ar.ts` safety section uses made-up numbers `$P.H$`.
- [ ] **FAQ answers** — all FAQ answers are realistic placeholders marked `$P.H$`.

## Legal

- [ ] **Privacy Policy legal review** — `src/content/en.ts` / `src/content/ar.ts` `legal.privacy.review`.
- [ ] **Cancellation & Refund Policy text** — `src/content/en.ts` / `src/content/ar.ts` `legal.cancellation`.
- [ ] **Terms of Service legal review** — `src/content/en.ts` / `src/content/ar.ts` `legal.terms.review`.

## Design / Assets

- [x] **29LT Azer font files** — converted to `.woff2`; `.otf` originals kept. TODO: confirm licensing.
- [ ] **Square logo mark** — temporary favicon `src/app/icon.png` is a crop of `og-image.png`; replace with real square mark.
- [ ] **Hero slideshow photos** — currently read dynamically from `public/heroslideshow/`; ensure all final photos are there and correctly named for sort order.
- [ ] **Pattern SVG optimization** — run `public/images/pattern.svg` through SVGO to reduce size.

## Domain / SEO

- [ ] **Domain confirmation** — `src/config/site.ts` SITE_DOMAIN is `https://noma.sa`.

## Technical

- [ ] **Build and test** — run `npm run build`, `npm run lint`, `npm run test` and fix any remaining errors before launch.

## Every `$P.H$` occurrence on the site

| File | Line | Text |
|---|---|---|
| `src/config/site.ts` | 33 | Email display: `hello@noma.sa $P.H$` |
| `src/config/site.ts` | 49 | CR number: `CR No. 1010XXXXXX $P.H$` |
| `src/config/site.ts` | 50 | VAT number: `VAT No. 3XXXXXXXXXXXXX3 $P.H$` |
| `src/content/en.ts` | 103 | Safety group size: `Small groups: max 14 guests, 1 guide per 7 guests $P.H$` |
| `src/content/en.ts` | 141 | FAQ: Do I need hiking experience? |
| `src/content/en.ts` | 145 | FAQ: What should I bring? |
| `src/content/en.ts` | 149 | FAQ: Are there women-only journeys? |
| `src/content/en.ts` | 153 | FAQ: What age is allowed? |
| `src/content/en.ts` | 157 | FAQ: Are there family-friendly journeys for children? |
| `src/content/en.ts` | 161 | FAQ: What is the cancellation policy? |
| `src/content/en.ts` | 165 | FAQ: How do I book? |
| `src/content/en.ts` | 169 | FAQ: Is transport included? |
| `src/content/en.ts` | 173 | FAQ: What happens if the weather changes? |
| `src/content/en.ts` | 199 | Privacy Policy body (placeholder legal wording) |
| `src/content/en.ts` | 209 | Cancellation & Refund Policy body |
| `src/content/en.ts` | 214 | Terms of Service body |
| `src/content/ar.ts` | 100 | Safety group size (Arabic) |
| `src/content/ar.ts` | 137–169 | All 9 FAQ answers (Arabic) |
| `src/content/ar.ts` | 195 | Privacy Policy body (Arabic) |
| `src/content/ar.ts` | 205 | Cancellation & Refund Policy body (Arabic) |
| `src/content/ar.ts` | 210 | Terms of Service body (Arabic) |

Testimonials are also placeholder content but are controlled by `FEATURE_FLAGS.showTestimonials` and marked `$P.H$` inside `src/content/en.ts` and `src/content/ar.ts` `testimonials.items`.

