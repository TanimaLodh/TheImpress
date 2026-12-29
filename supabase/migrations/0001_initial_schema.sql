-- The Empress Healing n Lifestyle — Initial PostgreSQL / Supabase Migration
-- Run via Supabase SQL Editor or Drizzle push

CREATE TYPE user_role AS ENUM ('STUDENT', 'ADMIN');
CREATE TYPE course_status AS ENUM ('COMING_SOON', 'DEMO_OPEN', 'PUBLISHED', 'ARCHIVED');
CREATE TYPE order_type AS ENUM ('COURSE', 'CONSULTATION', 'PRODUCT');
CREATE TYPE order_status AS ENUM ('PENDING', 'PAID', 'FAILED', 'REFUNDED');
CREATE TYPE entitlement_status AS ENUM ('ACTIVE', 'REVOKED');
CREATE TYPE entitlement_source AS ENUM ('WEBHOOK', 'RECONCILE', 'ADMIN_OVERRIDE');
CREATE TYPE ticket_category AS ENUM ('VIDEO_LOCKED_AFTER_PAYMENT', 'PAYMENT', 'CERTIFICATE', 'GENERAL');
CREATE TYPE ticket_status AS ENUM ('OPEN', 'IN_PROGRESS', 'RESOLVED');
CREATE TYPE lead_type AS ENUM ('CONSULTATION', 'DEMO_CLASS', 'BIOLOGY_WAITLIST', 'COURSE_WAITLIST', 'CONTACT');

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  phone TEXT,
  role user_role NOT NULL DEFAULT 'STUDENT',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  short_desc TEXT NOT NULL,
  full_desc TEXT NOT NULL,
  status course_status NOT NULL DEFAULT 'COMING_SOON',
  is_biology BOOLEAN NOT NULL DEFAULT FALSE,
  validity_type TEXT NOT NULL DEFAULT 'LIFETIME',
  price_inr INTEGER,
  demo_available BOOLEAN NOT NULL DEFAULT TRUE,
  thumbnail_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS course_tiers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  price_inr INTEGER,
  description TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS course_modules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  duration_sec INTEGER NOT NULL DEFAULT 0,
  video_provider_id TEXT,
  is_free_preview BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_number TEXT UNIQUE,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  order_type order_type NOT NULL,
  item_ref_id TEXT NOT NULL,
  tier_id UUID REFERENCES course_tiers(id) ON DELETE SET NULL,
  amount_inr INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'INR',
  status order_status NOT NULL DEFAULT 'PENDING',
  razorpay_order_id TEXT UNIQUE,
  razorpay_payment_id TEXT UNIQUE,
  invoice_pdf_path TEXT,
  metadata_json JSONB,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  paid_at TIMESTAMP
);

CREATE TABLE IF NOT EXISTS webhook_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider TEXT NOT NULL DEFAULT 'RAZORPAY',
  event_id TEXT NOT NULL UNIQUE,
  event_type TEXT NOT NULL,
  payload_json JSONB NOT NULL,
  processed_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS entitlements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
  status entitlement_status NOT NULL DEFAULT 'ACTIVE',
  granted_by entitlement_source NOT NULL,
  valid_until TIMESTAMP,
  granted_at TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, course_id)
);

CREATE TABLE IF NOT EXISTS video_progress (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  module_id UUID NOT NULL REFERENCES course_modules(id) ON DELETE CASCADE,
  watched_pct INTEGER NOT NULL DEFAULT 0,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  PRIMARY KEY(user_id, module_id)
);

CREATE TABLE IF NOT EXISTS certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cert_code TEXT NOT NULL UNIQUE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  student_name_snapshot TEXT NOT NULL,
  course_title_snapshot TEXT NOT NULL,
  issued_at TIMESTAMP NOT NULL DEFAULT NOW(),
  pdf_path TEXT,
  status TEXT NOT NULL DEFAULT 'VALID'
);

CREATE TABLE IF NOT EXISTS support_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
  category ticket_category NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  razorpay_payment_id TEXT,
  message TEXT NOT NULL,
  status ticket_status NOT NULL DEFAULT 'OPEN',
  resolution_note TEXT,
  resolved_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  resolved_at TIMESTAMP
);

CREATE TABLE IF NOT EXISTS leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type lead_type NOT NULL,
  name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  course_or_service TEXT,
  preferred_slot TEXT,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'NEW',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS gallery_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  image_path TEXT NOT NULL,
  alt_text TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content_md TEXT NOT NULL,
  category TEXT NOT NULL,
  cover_url TEXT,
  status TEXT NOT NULL DEFAULT 'DRAFT',
  published_at TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  price_inr INTEGER NOT NULL,
  stock_qty INTEGER NOT NULL DEFAULT 0,
  images_json JSONB,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'COMING_SOON'
);

CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value_json JSONB NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_tiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE webhook_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE entitlements ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Public read-only policies (safe non-PII catalog data)
CREATE POLICY "Public read published courses" ON courses
  FOR SELECT USING (status != 'ARCHIVED');

CREATE POLICY "Public read published gallery" ON gallery_items
  FOR SELECT USING (is_published = TRUE);

CREATE POLICY "Public read published blog" ON blog_posts
  FOR SELECT USING (status = 'PUBLISHED');

CREATE POLICY "Public read active products" ON products
  FOR SELECT USING (status = 'ACTIVE');
