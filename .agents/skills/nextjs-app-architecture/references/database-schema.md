# Core Database Schema Reference (Drizzle + Supabase PostgreSQL)

## Key Enums
- `user_role`: `'STUDENT' | 'ADMIN'`
- `course_status`: `'COMING_SOON' | 'DEMO_OPEN' | 'PUBLISHED' | 'ARCHIVED'`
- `order_type`: `'COURSE' | 'CONSULTATION' | 'PRODUCT'`
- `order_status`: `'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED'`
- `entitlement_status`: `'ACTIVE' | 'REVOKED'`
- `entitlement_source`: `'WEBHOOK' | 'RECONCILE' | 'ADMIN_OVERRIDE'`
- `ticket_category`: `'VIDEO_LOCKED_AFTER_PAYMENT' | 'PAYMENT' | 'CERTIFICATE' | 'GENERAL'`
- `ticket_status`: `'OPEN' | 'IN_PROGRESS' | 'RESOLVED'`
- `lead_type`: `'CONSULTATION' | 'DEMO_CLASS' | 'BIOLOGY_WAITLIST' | 'COURSE_WAITLIST' | 'CONTACT'`

## Canonical Tables

1. **`users`**: `id` (uuid PK matching `auth.users`), `email` (unique), `full_name`, `phone`, `role`, `created_at`
2. **`courses`**: `id` (uuid PK), `slug` (unique), `title`, `category`, `short_desc`, `full_desc`, `status` (default `'COMING_SOON'`), `is_biology` (bool), `validity_type` (default `'LIFETIME'`), `price_inr` (int nullable while TBD), `demo_available` (bool), `thumbnail_url`, `sort_order`, `updated_at`
3. **`course_tiers`**: `id` (uuid PK), `course_id` (FK), `label`, `price_inr`, `description`, `sort_order`
4. **`course_modules`**: `id` (uuid PK), `course_id` (FK), `title`, `description`, `duration_sec`, `video_provider_id` *(private — never select on public queries!)*, `is_free_preview` (bool), `sort_order`
5. **`orders`**: `id` (uuid PK), `invoice_number` (unique `EHL-INV-YYYY-XXXXX`), `user_id` (FK nullable for guest consultation), `order_type`, `item_ref_id`, `tier_id` (nullable), `amount_inr` (int, authoritative server-side), `currency` (default `'INR'`), `status`, `razorpay_order_id` (unique), `razorpay_payment_id` (unique nullable), `invoice_pdf_path`, `metadata_json`, `created_at`, `paid_at`
6. **`webhook_events`**: `id` (uuid PK), `provider` (default `'RAZORPAY'`), `event_id` (unique idempotency key), `event_type`, `payload_json`, `processed_at`
7. **`entitlements`**: `id` (uuid PK), `user_id` (FK), `course_id` (FK), `order_id` (FK nullable for admin grant), `status`, `granted_by`, `valid_until` (timestamp nullable — `NULL` = **Lifetime Validity**), `granted_at`, unique(`user_id`, `course_id`)
8. **`video_progress`**: `user_id` (FK), `module_id` (FK), `watched_pct` (int 0–100), `completed` (bool), `updated_at`, composite PK(`user_id`, `module_id`)
9. **`certificates`**: `id` (uuid PK), `cert_code` (unique `EHL-CERT-YYYY-XXXXX`), `user_id` (FK), `course_id` (FK), `student_name_snapshot`, `course_title_snapshot`, `issued_at`, `pdf_path`, `status` (`'VALID' | 'REVOKED'`)
10. **`support_tickets`**: `id` (uuid PK), `user_id` (FK nullable), `order_id` (FK nullable), `category`, `email`, `phone`, `razorpay_payment_id`, `message`, `status`, `resolution_note`, `resolved_by` (FK nullable), `created_at`, `resolved_at`
11. **`leads`**: `id` (uuid PK), `type`, `name`, `phone`, `email`, `course_or_service`, `preferred_slot`, `notes`, `status`, `created_at`
12. **`gallery_items`**: `id` (uuid PK), `title`, `category`, `image_path`, `alt_text`, `sort_order`, `is_published`
13. **`blog_posts`** *(Phase 3)*: `id` (uuid PK), `slug` (unique), `title`, `excerpt`, `content_md`, `category`, `cover_url`, `status`, `published_at`
14. **`products`** *(Phase 3)*: `id` (uuid PK), `slug` (unique), `title`, `price_inr`, `stock_qty`, `images_json`, `description`, `status`
15. **`site_settings`**: `key` (PK), `value_json`, `updated_at`

## Row Level Security (RLS) Rules
- Enable RLS on every table exposed through Supabase PostgREST.
- Public read allowed ONLY on `courses` (excluding unpublished drafts), `gallery_items` (`is_published = true`), `blog_posts` (`status = 'PUBLISHED'`), `products` (`status = 'ACTIVE'`), and certificate verification via a dedicated RPC/route returning minimal non-PII fields.
- Never allow public SELECT on `course_modules.video_provider_id`, `orders`, `webhook_events`, `leads`, or `support_tickets`.
- Perform privileged webhook writes, entitlement grants, and PDF uploads server-side using the service role key inside verified route handlers.
