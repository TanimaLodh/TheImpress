---
name: qa-accessibility-verification
description: >-
  Guides automated testing (Vitest + Playwright), accessibility auditing (WCAG
  AA+, keyboard navigation, prefers-reduced-motion), payment/unlock failure
  recovery verification, and mobile performance checks for The Empress Healing n
  Lifestyle. Use before marking any feature or release phase complete.
---

# QA, Accessibility & Verification Workflow

Verify functional correctness, nervous-system-calm UX quality, payment safety, and accessibility before completing any phase.

## 1. Unit Tests (`Vitest`)

Write and execute focused unit tests covering critical business logic:
- Razorpay HMAC-SHA256 webhook signature verification (valid, tampered body, missing header, wrong secret).
- Webhook idempotency helper (duplicate `event_id` returns safe no-op).
- Invoice & certificate code generators (`EHL-INV-YYYY-XXXXX`, `EHL-CERT-YYYY-XXXXX`, uniqueness, unambiguous charset).
- WhatsApp deep-link builder (`lib/whatsapp.ts`) — verify URL encoding of Order ID, Course Name, Service, and Indian phone prefix.
- Zod validators for consultation booking, Biology waitlist, course creation, and support tickets.

## 2. End-to-End Tests (`Playwright`)

Cover both desktop (`1440×900`) and mobile (`390×844`) viewports:
1. **Phase 1 Core Flows**:
   - Home → About verifies exact credentials (no `"Medical Therapist"`, no `"Guest Lecturer"`).
   - Courses catalog filters all 16 items cleanly; `COMING_SOON` items display waitlist CTA instead of broken payment buttons.
   - `/biology` shows *"Coming Soon"* badge and submits waitlist form cleanly.
   - `/consultations` constructs valid `wa.me` deep link containing selected service & user details.
   - `/yoga-gallery` opens lightbox modal and supports keyboard `ArrowRight`, `ArrowLeft`, and `Escape`.
2. **Phase 2 Commerce & Resilience Flows**:
   - Book Demo Class → persists lead & renders confirmation.
   - Mocked paid webhook → `orders.status = PAID`, Bill PDF downloadable, video route unlocks (`200`).
   - **Critical Edge Case**: Payment succeeded in Razorpay mock while local entitlement missing → `SupportRecoveryBanner` visible → clicking **Refresh & Verify Payment** reconciles and unlocks; unresolved path submits `VIDEO_LOCKED_AFTER_PAYMENT` support ticket with Order ID + Payment ID pre-attached.
   - Completed course → Generate Certificate PDF → `/verify/[code]` renders minimal non-PII `Verified` card.

## 3. Accessibility & Calm Motion Checks

- Run keyboard-only traversal across header, mobile drawer, course filters, modals, lightbox, and forms (`Tab`, `Shift+Tab`, `Enter`, `Esc`).
- Enable Playwright `reducedMotion: 'reduce'` (emulating `prefers-reduced-motion: reduce`): confirm ambient aura/pulse CSS animations pause and no element stays trapped at `opacity: 0`.
- Verify WCAG AA+ contrast (`>= 4.5:1` body, `>= 3:1` large text) on Moonlight Linen (`#FBF9F4`), Warm Alabaster (`#F4EFE6`), and Misty Sage (`#EBF0EC`).
- Confirm all images in Yoga Gallery & Course cards carry descriptive `alt` text.

## 4. Build, Type & Security Gates

Run checks in sequence before sign-off:
- `npx tsc --noEmit` (zero strict TypeScript errors)
- `npm run lint` (zero ESLint errors)
- `npm test` (Vitest passing)
- `npm run build` (clean Next.js production build)
- Secret scan: verify zero `.env` secrets or `video_provider_id` leaked into client bundles.
- Performance target: Mobile Lighthouse Performance `>= 90`, Accessibility `>= 95`, SEO `>= 95`, CLS `< 0.05`.
