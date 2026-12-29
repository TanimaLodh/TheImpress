---
name: razorpay-entitlement-flow
description: >-
  Implements Razorpay checkout, HMAC-SHA256 webhook verification, idempotency,
  Lifetime Validity course entitlements, consultation WhatsApp + fee payment
  handoffs, PDF Bill/Invoice generation, and the payment-succeeded-but-video-locked
  self-heal & Contact Support workflow. Use whenever building or debugging
  payments, billing, orders, refunds, WhatsApp booking, or support escalations.
---

# Razorpay Payment, Billing & Recovery Flow

Handle money and access entitlements with strict server-side verification, idempotency, and calm user recovery UX.

## Core Requirements (From PRD)

1. **Consultation Booking**: Direct to WhatsApp (`wa.me/919007145812`) with pre-filled service summary + optional online fee payment flow.
2. **Course Booking Flow**: `Demo Class → Course Option → Pay Fee → Generate Bill → Lifetime Validity`.
3. **Resilience Mandate**: *"If payment is successful and video is still disabled, then contact support option."*

## Implementation Steps

### 1. Server-Side Order Creation (`POST /api/payments/create-order`)
- Authenticate user (for courses) or validate guest details (for consultations).
- Look up **authoritative price** from `courses` / `course_tiers` / `site_settings` in PostgreSQL. Never accept `amount` from the client.
- Convert INR rupees to paise (`amount_inr * 100`) for Razorpay.
- Create Razorpay order with `receipt: order.id`, save local row in `orders` with `status: 'PENDING'`, and return `{ razorpayOrderId, amount, currency, keyId }`.

### 2. Idempotent Webhook Verification (`POST /api/payments/webhook`)
- Read raw request body (`await req.text()`) — do NOT parse JSON before signature check.
- Compute HMAC-SHA256 of raw body using `RAZORPAY_WEBHOOK_SECRET` and compare with `X-Razorpay-Signature` using `crypto.timingSafeEqual`. Reject invalid signatures with `400`.
- Handle `payment.captured` and `order.paid` events.
- Insert `event_id` into `webhook_events` (`UNIQUE` constraint). If already processed, return `200 OK` immediately (idempotent replay safety).
- Inside a single DB transaction:
  1. Mark `orders.status = 'PAID'`, save `razorpay_payment_id` and `paid_at`, assign sequential `invoice_number` (`EHL-INV-YYYY-XXXXX`).
  2. For `order_type === 'COURSE'`, upsert `entitlements` with `status = 'ACTIVE'`, `granted_by = 'WEBHOOK'`, `valid_until = NULL` (**Lifetime Validity**).
- Outside transaction (non-blocking / retryable): generate Bill PDF (`pdf-lib`), upload to private Supabase Storage bucket `invoices/`, store `invoice_pdf_path`, and send confirmation email via Resend with download link / attachment.

### 3. Self-Heal Reconciliation (`POST /api/payments/reconcile`)
- Invoked automatically on checkout return AND manually when the user clicks **"Refresh & Verify Payment"** on a locked course or billing page.
- Authenticate user and confirm order belongs to `user.id`.
- Fetch authoritative payment status from Razorpay API (`razorpay.orders.fetchPayments(order.razorpay_order_id)`).
- If Razorpay reports `captured` and local entitlement is missing, run the exact same atomic unlock helper with `granted_by = 'RECONCILE'`.
- Log discrepancies to Sentry.

### 4. Paid-but-Locked Contact Support Recovery UX
- Always render a calm, reassuring `SupportRecoveryBanner` on `/dashboard/courses/[slug]` (when locked with a pending/paid order) and `/dashboard/billing`:
  - Message: *"Completed payment but video is still locked? Please don't worry — your payment reference is safe."*
  - Primary button: **Refresh & Verify Payment** (calls `/api/payments/reconcile`).
  - Secondary buttons:
    - **Contact Support on WhatsApp** — opens `wa.me/919007145812?text=` pre-filled with `Order ID`, `Razorpay Payment ID`, `Course Title`, `Email`, and `Timestamp`.
    - **Raise Support Ticket** — inserts `support_tickets` row with `category: 'VIDEO_LOCKED_AFTER_PAYMENT'`, sends urgent email to `chandrima2091@gmail.com`, and surfaces in `/admin/support` with a priority badge.
- In `/admin/orders`, provide a **Manual Unlock Video** action (writes `entitlements.granted_by = 'ADMIN_OVERRIDE'` and records audit note in the support ticket).

### 5. Bill / Invoice PDF (`GET /api/invoices/[orderId]`)
- Verify requester owns the order (or is `ADMIN`).
- Include: **The Empress Healing n Lifestyle**, Dr. Chandrima Lodh details, Invoice #, Date, Student Name/Email, Item Title, **Validity: Lifetime**, Amount (INR), Payment Ref ID, optional GST fields from `site_settings`, and Non-Medical Holistic footnote.

## Validation Checklist

- Unit-test HMAC signature verification (valid, tampered body, missing header, wrong secret).
- Unit-test webhook replay idempotency (second delivery does not duplicate invoice or fail).
- Confirm client cannot tamper with course price or call entitlement unlock directly.
- Verify `VIDEO_LOCKED_AFTER_PAYMENT` ticket auto-attaches Order ID & Payment ID and pre-fills WhatsApp message cleanly.
- Verify failed/delayed webhook recovers via `/api/payments/reconcile`.
