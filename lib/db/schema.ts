import {
  pgTable,
  pgEnum,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  primaryKey,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", ["STUDENT", "ADMIN"]);
export const courseStatusEnum = pgEnum("course_status", [
  "COMING_SOON",
  "DEMO_OPEN",
  "PUBLISHED",
  "ARCHIVED",
]);
export const orderTypeEnum = pgEnum("order_type", [
  "COURSE",
  "CONSULTATION",
  "PRODUCT",
]);
export const orderStatusEnum = pgEnum("order_status", [
  "PENDING",
  "PAID",
  "FAILED",
  "REFUNDED",
]);
export const entitlementStatusEnum = pgEnum("entitlement_status", [
  "ACTIVE",
  "REVOKED",
]);
export const entitlementSourceEnum = pgEnum("entitlement_source", [
  "WEBHOOK",
  "RECONCILE",
  "ADMIN_OVERRIDE",
]);
export const ticketCategoryEnum = pgEnum("ticket_category", [
  "VIDEO_LOCKED_AFTER_PAYMENT",
  "PAYMENT",
  "CERTIFICATE",
  "GENERAL",
]);
export const ticketStatusEnum = pgEnum("ticket_status", [
  "OPEN",
  "IN_PROGRESS",
  "RESOLVED",
]);
export const leadTypeEnum = pgEnum("lead_type", [
  "CONSULTATION",
  "DEMO_CLASS",
  "BIOLOGY_WAITLIST",
  "COURSE_WAITLIST",
  "CONTACT",
]);

export const users = pgTable("users", {
  id: uuid("id").primaryKey(),
  email: text("email").notNull().unique(),
  fullName: text("full_name"),
  phone: text("phone"),
  role: userRoleEnum("role").default("STUDENT").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const courses = pgTable("courses", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  shortDesc: text("short_desc").notNull(),
  fullDesc: text("full_desc").notNull(),
  status: courseStatusEnum("status").default("COMING_SOON").notNull(),
  isBiology: boolean("is_biology").default(false).notNull(),
  validityType: text("validity_type").default("LIFETIME").notNull(),
  priceInr: integer("price_inr"),
  demoAvailable: boolean("demo_available").default(true).notNull(),
  thumbnailUrl: text("thumbnail_url"),
  sortOrder: integer("sort_order").default(0).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const courseTiers = pgTable("course_tiers", {
  id: uuid("id").defaultRandom().primaryKey(),
  courseId: uuid("course_id")
    .notNull()
    .references(() => courses.id, { onDelete: "cascade" }),
  label: text("label").notNull(),
  priceInr: integer("price_inr"),
  description: text("description").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
});

export const courseModules = pgTable("course_modules", {
  id: uuid("id").defaultRandom().primaryKey(),
  courseId: uuid("course_id")
    .notNull()
    .references(() => courses.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description").notNull(),
  durationSec: integer("duration_sec").default(0).notNull(),
  /** Private: never select in public queries */
  videoProviderId: text("video_provider_id"),
  isFreePreview: boolean("is_free_preview").default(false).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
});

export const orders = pgTable("orders", {
  id: uuid("id").defaultRandom().primaryKey(),
  invoiceNumber: text("invoice_number").unique(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  orderType: orderTypeEnum("order_type").notNull(),
  itemRefId: text("item_ref_id").notNull(),
  tierId: uuid("tier_id").references(() => courseTiers.id, {
    onDelete: "set null",
  }),
  amountInr: integer("amount_inr").notNull(),
  currency: text("currency").default("INR").notNull(),
  status: orderStatusEnum("status").default("PENDING").notNull(),
  razorpayOrderId: text("razorpay_order_id").unique(),
  razorpayPaymentId: text("razorpay_payment_id").unique(),
  invoicePdfPath: text("invoice_pdf_path"),
  metadataJson: jsonb("metadata_json"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  paidAt: timestamp("paid_at"),
});

export const webhookEvents = pgTable("webhook_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  provider: text("provider").default("RAZORPAY").notNull(),
  eventId: text("event_id").notNull().unique(),
  eventType: text("event_type").notNull(),
  payloadJson: jsonb("payload_json").notNull(),
  processedAt: timestamp("processed_at").defaultNow().notNull(),
});

export const entitlements = pgTable(
  "entitlements",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    courseId: uuid("course_id")
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    orderId: uuid("order_id").references(() => orders.id, {
      onDelete: "set null",
    }),
    status: entitlementStatusEnum("status").default("ACTIVE").notNull(),
    grantedBy: entitlementSourceEnum("granted_by").notNull(),
    /** NULL means Lifetime Validity */
    validUntil: timestamp("valid_until"),
    grantedAt: timestamp("granted_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("entitlements_user_course_idx").on(table.userId, table.courseId),
  ]
);

export const videoProgress = pgTable(
  "video_progress",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    moduleId: uuid("module_id")
      .notNull()
      .references(() => courseModules.id, { onDelete: "cascade" }),
    watchedPct: integer("watched_pct").default(0).notNull(),
    completed: boolean("completed").default(false).notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [primaryKey({ columns: [table.userId, table.moduleId] })]
);

export const certificates = pgTable("certificates", {
  id: uuid("id").defaultRandom().primaryKey(),
  certCode: text("cert_code").notNull().unique(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  courseId: uuid("course_id")
    .notNull()
    .references(() => courses.id, { onDelete: "cascade" }),
  studentNameSnapshot: text("student_name_snapshot").notNull(),
  courseTitleSnapshot: text("course_title_snapshot").notNull(),
  issuedAt: timestamp("issued_at").defaultNow().notNull(),
  pdfPath: text("pdf_path"),
  status: text("status").default("VALID").notNull(),
});

export const supportTickets = pgTable("support_tickets", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  orderId: uuid("order_id").references(() => orders.id, {
    onDelete: "set null",
  }),
  category: ticketCategoryEnum("category").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  razorpayPaymentId: text("razorpay_payment_id"),
  message: text("message").notNull(),
  status: ticketStatusEnum("status").default("OPEN").notNull(),
  resolutionNote: text("resolution_note"),
  resolvedBy: uuid("resolved_by").references(() => users.id, {
    onDelete: "set null",
  }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  resolvedAt: timestamp("resolved_at"),
});

export const leads = pgTable("leads", {
  id: uuid("id").defaultRandom().primaryKey(),
  type: leadTypeEnum("type").notNull(),
  name: text("name").notNull(),
  phone: text("phone"),
  email: text("email"),
  courseOrService: text("course_or_service"),
  preferredSlot: text("preferred_slot"),
  notes: text("notes"),
  status: text("status").default("NEW").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const galleryItems = pgTable("gallery_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  imagePath: text("image_path").notNull(),
  altText: text("alt_text").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  isPublished: boolean("is_published").default(true).notNull(),
});

export const blogPosts = pgTable("blog_posts", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  contentMd: text("content_md").notNull(),
  category: text("category").notNull(),
  coverUrl: text("cover_url"),
  status: text("status").default("DRAFT").notNull(),
  publishedAt: timestamp("published_at"),
});

export const products = pgTable("products", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  priceInr: integer("price_inr").notNull(),
  stockQty: integer("stock_qty").default(0).notNull(),
  imagesJson: jsonb("images_json"),
  description: text("description").notNull(),
  status: text("status").default("COMING_SOON").notNull(),
});

export const siteSettings = pgTable("site_settings", {
  key: text("key").primaryKey(),
  valueJson: jsonb("value_json").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
