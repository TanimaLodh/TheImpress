# The Empress Healing n Lifestyle

A calm, science-grounded spiritual healing, holistic lifestyle, and upcoming biology education web platform founded by **Dr. Chandrima Lodh** (MSc in Human Physiology, BEd, PhD).

See [docs/PRD.md](./docs/PRD.md) for the complete Product Requirements Document and [.agents/skills/](./.agents/skills/) for Antigravity implementation skills.

## Quick Start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Local Preview Sandbox

Out of the box (`DEMO_SANDBOX_MODE=true`), the platform persists waitlists, demo RSVPs, consultations, orders, entitlements, certificates, and support tickets locally in `.data/sanctuary-store.json` so every flow works before external cloud credentials are attached:

- **Student Portal (`/dashboard`)**: Sign in with any name/email at `/auth/login`, preview **Pay & Unlock**, test the **"Payment succeeded, video still disabled"** delayed-webhook scenario, click **Refresh & Verify Payment** or raise a **Priority Support Ticket**, download real **Bill PDFs** (`pdf-lib`), complete modules, and generate **QR-verified A4 Landscape Certificates** (`/verify/[code]`).
- **Admin Console (`/admin`)**: Sign in with `chandrima2091@gmail.com` to toggle courses between `COMING_SOON` / `DEMO_OPEN` / `PUBLISHED`, review Biology & Course waitlists, and manually unlock videos on support tickets.

## Connecting Production Services

1. **Supabase (PostgreSQL + Auth + Storage)**: Run `supabase/migrations/0001_initial_schema.sql`, set `DATABASE_URL` and Supabase keys in `.env.local`, then run `npm run db:seed`.
2. **Razorpay**: Configure `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET`, and point webhook to `POST /api/payments/webhook` (`payment.captured`, `order.paid`).
3. **Cloudflare Stream**: Add account & RS256 signing keys for short-lived signed HLS playback URLs.
4. **Resend**: Add `RESEND_API_KEY` for support escalation & lead alert emails.
5. **Production Security**: Set `DEMO_SANDBOX_MODE=false` in production.

## Scripts

- `npm run dev` — Local development server
- `npm run typecheck` — Strict TypeScript check (`tsc --noEmit`)
- `npm run lint` — ESLint
- `npm test` — Vitest unit tests (webhook HMAC, code generators, WhatsApp builders, Zod schemas, compliance guardrails)
- `npm run build` — Production Next.js build
- `npm run db:seed` — Idempotent Postgres seed for all 16 spiritual offerings + Biology
