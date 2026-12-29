---
name: video-gating-certificates
description: >-
  Implements payment-gated video streaming with short-lived signed playback URLs,
  module completion tracking, A4 PDF Certificate of Completion generation with
  QR codes, and public /verify/[code] verification for The Empress Healing n
  Lifestyle. Use when building course players, video security, progress tracking,
  or certificate features.
---

# Video Gating & Certificate Generation

Ensure paid course videos stay strictly gated behind verified **Lifetime Validity** entitlements while giving paying students smooth playback and verifiable certificates.

## Secure Video Delivery Architecture

Use a provider-agnostic adapter in `lib/video/provider.ts` (default: **Cloudflare Stream**; swappable to Mux or Bunny Stream without touching UI components).

### Rules
- **Never** expose `video_provider_id` or raw MP4/M3U8 URLs on public course pages or unauthenticated API responses.
- Public preview clips must have `is_free_preview = true` and use separate preview asset IDs.
- Playback tokens must be short-lived (`TTL <= 60 min`, refreshable silently while watching) and domain-restricted in the video provider dashboard.

## Implementation Steps

### 1. Signed Playback URL Endpoint (`POST /api/video/signed-url`)
1. Authenticate user session via Supabase SSR.
2. Load `course_modules` row by `moduleId`.
3. If `is_free_preview === true`, issue signed URL for the preview asset.
4. Otherwise, verify `entitlements` row exists with `user_id = session.user.id`, `course_id = module.course_id`, `status = 'ACTIVE'`, and (`valid_until IS NULL OR valid_until > now()`).
5. If missing: return `403` with `{ code: 'ENTITLEMENT_REQUIRED', hasRecentOrder: boolean }` so the UI can cleanly display either **Enroll** or the **Paid-but-Locked Support Recovery Banner**.
6. If active: call provider adapter to mint short-lived signed HLS URL/token and return it with `Cache-Control: no-store`.

### 2. Course Player & Progress Tracking
- Render calm custom-framed player with soft Warm Alabaster borders and subtle watermark overlay option (student email/masked phone).
- Periodically save `video_progress` (`watched_pct`, `completed = watched_pct >= 85`) via debounced endpoint.
- Support mobile adaptive bitrate (HLS) for smooth playback on Indian 4G/5G networks.
- Show a gentle completion state once all required modules are marked complete (or when `ADMIN` marks a live cohort student eligible).

### 3. Certificate of Completion Generation (`POST /api/certificates/generate`)
1. Verify authenticated user holds an `ACTIVE` entitlement for `courseId`.
2. Verify completion eligibility (`all required modules completed` OR `admin approved`).
3. If a `VALID` certificate already exists for `(user_id, course_id)`, return it idempotently (never duplicate codes on re-download).
4. Generate unique code: `EHL-CERT-YYYY-XXXXX` (using unambiguous alphanumeric chars without `0/O/1/I`).
5. Render serene **A4 Landscape PDF** via `pdf-lib` using the calm brand palette:
   - Moonlight Linen background (`#FBF9F4`), double hairline Sacred Champagne Gold (`#B9975B`) botanical frame, Tranquil Sage accents (`#5F7A6D`).
   - Brand title: **The Empress Healing n Lifestyle**
   - Student Name (snapshot), Course Title (snapshot), Issue Date, Verification Code.
   - Signatory: **Dr. Chandrima Lodh** — *MSc in Human Physiology, BEd, PhD · Holistic & Alternative Therapist* (never write *"Medical Therapist"* or *"Guest Lecturer"*).
   - Embedded digital signature PNG (from private storage / configurable asset).
   - Embedded **QR code** (`qrcode` package) linking to `https://<domain>/verify/EHL-CERT-YYYY-XXXXX`.
6. Upload PDF to Supabase Storage `certificates/`, persist `certificates` row, email ready link via Resend, and trigger one-time champagne shimmer reveal in UI.

### 4. Public Verification Page (`/verify/[code]`)
- Lookup certificate by exact `cert_code`.
- Display **minimal non-PII authenticity card**: Status (`Verified` / `Revoked`), Student Name, Course Title, Issue Date, Issuer (**Dr. Chandrima Lodh**). Do **not** expose email, phone, or payment amounts.
- Return `404` / calm *"Certificate not found"* state for invalid codes.

## Validation Checklist

- Confirm unauthenticated or unpaid requests to `/api/video/signed-url` return `401`/`403` and never leak `video_provider_id`.
- Confirm public course endpoints exclude `video_provider_id` in Drizzle column projections.
- Confirm PDF certificate renders cleanly with long Indian names and multi-line course titles (e.g., *"Switch Words, Zibu Symbol, Divine Healing Code"*).
- Confirm QR code scans directly to `/verify/[code]` and returns non-PII status.
- Confirm re-clicking Download returns the existing certificate code instead of minting a duplicate.
