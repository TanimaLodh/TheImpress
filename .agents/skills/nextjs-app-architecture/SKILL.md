---
name: nextjs-app-architecture
description: >-
  Scaffolds and organizes the Next.js 15 App Router architecture, Drizzle ORM +
  Supabase PostgreSQL schema, Zod validation, route groups, and Coming Soon
  feature flags for The Empress Healing n Lifestyle. Use when bootstrapping the
  app, adding routes, creating database tables/migrations, or structuring Server
  Actions and API handlers.
---

# Next.js App Architecture & Database Setup

Build a clean, modular, type-safe Next.js 15+ (App Router) full-stack application backed by Supabase (PostgreSQL, Auth, Storage) and Drizzle ORM.

## Directory Structure

```text
app/
├── (marketing)/             # Public SSG/ISR pages (Home, About, Courses, Biology, Consultations, Yoga Gallery, Blog, Shop, Contact, Verify, Legal)
├── (auth)/auth/login/       # Magic Link & Email/Password login
├── (portal)/dashboard/      # Protected student portal (Courses, Video Player, Billing, Support)
├── (admin)/admin/           # Role-gated admin console (Courses, Orders, Support, Certificates, Gallery, Leads, Settings)
└── api/
    ├── payments/            # create-order, webhook (Razorpay HMAC), reconcile
    ├── video/signed-url/    # Entitlement-checked playback token issuer
    ├── certificates/        # generate PDF + verify lookup
    ├── invoices/[orderId]/  # PDF bill/invoice download
    ├── leads/               # Consultation, Demo RSVP, Biology Waitlist, Contact
    └── support/             # Paid-but-locked & general support tickets
components/
├── ui/                      # shadcn/ui Radix primitives (restyled with sanctuary tokens)
├── motion/                  # CalmReveal, SacredDivider, BreathingAura, CalmOrbButton
├── layout/                  # SanctuaryHeader, SanctuaryFooter, MobileDrawer
└── domain/                  # CourseCard, BiologyWaitlistForm, ConsultationForm, CertificateCard, SupportRecoveryBanner
lib/
├── db/                      # Drizzle client, schema.ts, seed.ts
├── supabase/                # server.ts, client.ts, middleware.ts
├── env.ts                   # Zod-validated environment variables
├── motion.ts                # Shared easing & Framer Motion variants
├── whatsapp.ts              # Context-aware wa.me/919007145812 deep-link builders
└── validators/              # Shared Zod schemas (courses, leads, orders, support)
```

## Implementation Steps

1. Review the canonical entity tables and RLS/status conventions in [database-schema.md](./references/database-schema.md).
2. Validate all environment variables in `lib/env.ts` using Zod (separate server-only secrets from `NEXT_PUBLIC_*` vars).
3. Enforce **Server Components by default**; add `"use client"` strictly for interactive islands (forms, filters, lightbox, video player, Framer Motion wrappers).
4. Implement the **Coming Soon Feature-Flag Pattern**:
   - Every course stores `status`: `COMING_SOON` | `DEMO_OPEN` | `PUBLISHED` | `ARCHIVED`.
   - Biology classes use `is_biology = true` and default to `COMING_SOON` until Dr. Chandrima Lodh confirms syllabus and pricing.
   - Blog and Shop routes render polished calm *Coming Soon* states until Phase 3 flags in `site_settings` are toggled on.
5. Seed all 16 spiritual offerings and initial `site_settings` via `lib/db/seed.ts` (idempotent `onConflictDoNothing`).
6. Protect `/dashboard/*` and `/admin/*` using Supabase SSR session checks in both `middleware.ts` and inside every Server Action / Route Handler (never rely on middleware alone).
7. Prefer Mumbai region (`bom1`) deployment settings on Vercel for low latency to Indian users.

## Validation Checklist

- Run `npm run typecheck` (or `npx tsc --noEmit`) with zero errors in strict mode.
- Confirm no server-only secrets (`RAZORPAY_KEY_SECRET`, `SUPABASE_SERVICE_ROLE_KEY`, video signing keys) appear in client components.
- Verify `lib/db/seed.ts` populates all 16 courses cleanly on repeated runs without duplicates.
- Verify `/courses`, `/biology`, `/consultations`, and `/yoga-gallery` render gracefully even when optional fields (tagline, social URLs, prices) are still `TBD`.
