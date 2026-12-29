---
name: content-seo-compliance
description: >-
  Enforces accurate practitioner credentials for Dr. Chandrima Lodh, calm
  science-meets-spirituality brand voice, non-medical holistic wellness
  disclaimers, calm phrasing for sensitive healing courses, SEO metadata, and
  JSON-LD structured data for The Empress Healing n Lifestyle. Use when writing
  copy, metadata, About pages, course descriptions, legal disclaimers, or blog
  content.
---

# Content, SEO & Regulatory Compliance

Maintain trust, academic integrity, and calm authority across all copy, metadata, and structured data.

## Non-Negotiable Factual Rules (Dr. Chandrima Lodh)

Always render these credentials **verbatim** — never inflate, misstate, or restore crossed-out draft words:

- **Name**: `Dr. Chandrima Lodh`
- **Education**: `MSc in Human Physiology`, `BEd`, `PhD`
- **Universities**: `Calcutta University`, `Presidency University`, `Burdwan University`
- **Former Role**: `Academic Researcher, Royal Research Center` *(confirm exact official spelling per PRD §15)*
- **Current Role**: `Lecturer, Murshidabad Maharaja Krishnanath University` — **NEVER write "Guest Lecturer"** (crossed out in source notes).
- **Spiritual Experience (All 9)**:
  1. `Holistic & Alternative Therapist` — **NEVER write "Medical Therapist"** (crossed out in source notes; critical regulatory boundary).
  2. `Spiritual & Energy Healer`
  3. `Tarot Card Reader`
  4. `Rune Reader`
  5. `Numerologist`
  6. `Reiki Healer`
  7. `Lama Fera Master Healer`
  8. `Angel Therapist (Master Teacher)`
  9. `Marriage Matching Specialist`
- **Contact**: Phone/WhatsApp `9007145812` (`+91 9007145812` once confirmed), Email `chandrima2091@gmail.com`. Keep Facebook/YouTube hidden until real URLs are provided.

## Brand Voice & Phrasing Guidelines

- **Tone**: Warm, grounded, reassuring, scientifically literate, never sensationalist, never fear-based.
- **Science × Spirit Bridge**: Highlight Dr. Lodh's background in Human Physiology when framing stress relief, breathwork, meditation, yoga, and biology classes.
- **Sensitive Offerings (e.g., Course viii — Black Magic Removal)**: Keep calm, empowering, and non-alarming. Include supportive phrasing such as *"Energetic Cleansing & Spiritual Protection"* to reassure seekers and comply with payment gateway risk policies. Never promise guaranteed cures or supernatural outcomes.
- **Coming Soon Copy**: Frame upcoming Biology classes and in-discussion spiritual courses warmly (*"Thoughtfully in curation — join the calm waitlist to be notified first"*), never as broken or unfinished pages.

## Mandatory Legal & Wellness Disclaimer

Display a concise footer disclaimer and a full `/legal/disclaimer` page stating:
- Spiritual healing, Reiki, Lama Fera, Angel Therapy, Numerology, Tarot, Rune Reading, and holistic lifestyle guidance are complementary wellness and self-reflection practices.
- They are **not** a substitute for licensed medical diagnosis, treatment, psychiatric care, or legal/financial advice.
- Never claim to diagnose, treat, or cure diseases.

## SEO & Structured Data Checklist

- Unique `<title>` and `<meta name="description">` per route (`generateMetadata`).
- Open Graph / Twitter cards styled in Moonlight Linen (`#FBF9F4`) + Tranquil Sage (`#5F7A6D`) + Cormorant Garamond typography.
- **JSON-LD schemas**:
  - `Person` on `/about` (Dr. Chandrima Lodh, alumniOf universities, jobTitle, affiliation)
  - `Course` on `/courses/[slug]` (omit `offers` price while `COMING_SOON` / TBD)
  - `Article` on `/blog/[slug]` (Phase 3)
  - `FAQPage` on key service/course pages
- Dynamic `app/sitemap.ts` (exclude `/dashboard/*`, `/admin/*`, `/auth/*`) and `app/robots.ts`.

## Validation Checklist

- Grep codebase for forbidden draft phrases: `"Medical Therapist"` and `"Guest Lecturer"` — must return **zero** matches.
- Confirm every public course & consultation page links to `/legal/disclaimer`.
- Confirm Biology Classes page clearly displays *"Coming Soon"* and waitlist CTA.
- Confirm Open Graph metadata, `sitemap.ts`, and JSON-LD validate cleanly without missing `undefined` fields.
