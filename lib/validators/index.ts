import { z } from "zod";

export const leadTypeEnum = z.enum([
  "CONSULTATION",
  "DEMO_CLASS",
  "BIOLOGY_WAITLIST",
  "COURSE_WAITLIST",
  "CONTACT",
]);

export const leadSchema = z.object({
  type: leadTypeEnum,
  name: z.string().trim().min(2, "Please share your name").max(120),
  phone: z
    .string()
    .trim()
    .min(8, "Please share a valid WhatsApp or phone number")
    .max(20)
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  courseOrService: z.string().trim().max(180).optional(),
  preferredSlot: z.string().trim().max(120).optional(),
  notes: z.string().trim().max(1000).optional(),
  /** Anti-bot honeypot field; must stay empty */
  website: z.string().max(0).optional(),
});

export const consultationSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid WhatsApp number")
    .max(20),
  email: z.string().trim().email("Enter a valid email").optional().or(z.literal("")),
  service: z.string().trim().min(2, "Please choose a consultation service").max(120),
  preferredSlot: z.string().trim().max(120).optional(),
  notes: z.string().trim().max(800).optional(),
});

export const supportTicketSchema = z.object({
  category: z.enum([
    "VIDEO_LOCKED_AFTER_PAYMENT",
    "PAYMENT",
    "CERTIFICATE",
    "GENERAL",
  ]),
  email: z.string().trim().email("Please enter your registered email"),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  orderId: z.string().trim().max(100).optional(),
  razorpayPaymentId: z.string().trim().max(100).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief note so we can help you quickly")
    .max(2000),
});

export const createOrderSchema = z.object({
  orderType: z.enum(["COURSE", "CONSULTATION", "PRODUCT"]),
  itemRefId: z.string().trim().min(1),
  tierLabel: z.string().trim().optional(),
  customerName: z.string().trim().min(2).max(120).optional(),
  customerEmail: z.string().trim().email().optional(),
  customerPhone: z.string().trim().max(20).optional(),
});

export const reconcileOrderSchema = z.object({
  orderId: z.string().trim().min(1),
});

export const signedUrlSchema = z.object({
  courseSlug: z.string().trim().min(1),
  moduleId: z.string().trim().min(1),
});

export const progressSchema = z.object({
  courseSlug: z.string().trim().min(1),
  moduleId: z.string().trim().min(1),
  watchedPct: z.number().int().min(0).max(100),
});

export const generateCertificateSchema = z.object({
  courseSlug: z.string().trim().min(1),
  studentName: z.string().trim().min(2).max(120).optional(),
});

export const courseStatusUpdateSchema = z.object({
  slug: z.string().trim().min(1),
  status: z.enum(["COMING_SOON", "DEMO_OPEN", "PUBLISHED", "ARCHIVED"]),
  priceInr: z.number().int().min(0).nullable().optional(),
});
