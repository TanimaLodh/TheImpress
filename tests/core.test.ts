import crypto from "node:crypto";
import { describe, expect, it } from "vitest";
import { verifyRazorpayWebhookSignature } from "@/lib/payments/razorpay";
import {
  generateCertificateCode,
  generateInvoiceNumber,
  generateOrderRef,
} from "@/lib/codes";
import {
  buildConsultationWhatsAppUrl,
  buildPaymentSupportWhatsAppUrl,
} from "@/lib/whatsapp";
import {
  consultationSchema,
  leadSchema,
  supportTicketSchema,
} from "@/lib/validators";
import { COURSES_CATALOG, FOUNDER } from "@/lib/constants";

describe("Razorpay HMAC-SHA256 webhook verification", () => {
  const secret = "test_whsec_empress_123";
  const body = JSON.stringify({ event: "payment.captured", id: "evt_1" });
  const validSig = crypto
    .createHmac("sha256", secret)
    .update(body, "utf8")
    .digest("hex");

  it("accepts a valid signature", () => {
    expect(verifyRazorpayWebhookSignature(body, validSig, secret)).toBe(true);
  });

  it("rejects a tampered body", () => {
    expect(
      verifyRazorpayWebhookSignature(body + " ", validSig, secret)
    ).toBe(false);
  });

  it("rejects missing header or wrong secret", () => {
    expect(verifyRazorpayWebhookSignature(body, null, secret)).toBe(false);
    expect(verifyRazorpayWebhookSignature(body, validSig, "wrong")).toBe(false);
  });
});

describe("Code generators", () => {
  it("generates unambiguous invoice, order, and certificate codes", () => {
    const d = new Date("2026-12-29T00:00:00Z");
    const inv = generateInvoiceNumber(d);
    const cert = generateCertificateCode(d);
    const ord = generateOrderRef(d);

    expect(inv).toMatch(/^EHL-INV-2026-[A-HJ-NP-Z2-9]{6}$/);
    expect(cert).toMatch(/^EHL-CERT-2026-[A-HJ-NP-Z2-9]{6}$/);
    expect(ord).toMatch(/^EHL-ORD-2026-[A-HJ-NP-Z2-9]{6}$/);
  });
});

describe("WhatsApp deep-link builders", () => {
  it("encodes consultation details and target number", () => {
    const url = buildConsultationWhatsAppUrl({
      name: "Ananya Sen",
      service: "Tarot Card Reading",
      bookingRef: "lead_abc123",
    });
    expect(url).toContain("https://wa.me/919007145812?text=");
    expect(decodeURIComponent(url)).toContain("Tarot Card Reading");
    expect(decodeURIComponent(url)).toContain("lead_abc123");
  });

  it("encodes paid-but-locked support context", () => {
    const url = buildPaymentSupportWhatsAppUrl({
      courseTitle: "Basic & Advance Numerology",
      orderId: "ord_123",
      razorpayPaymentId: "pay_999",
    });
    const decoded = decodeURIComponent(url);
    expect(decoded).toContain("ord_123");
    expect(decoded).toContain("pay_999");
    expect(decoded).toContain("Basic & Advance Numerology");
  });
});

describe("Zod validation schemas", () => {
  it("validates Biology waitlist lead", () => {
    const ok = leadSchema.safeParse({
      type: "BIOLOGY_WAITLIST",
      name: "Riya Das",
      email: "riya@example.com",
      courseOrService: "Biology & Human Physiology Classes",
    });
    expect(ok.success).toBe(true);
  });

  it("rejects consultation without phone number", () => {
    const bad = consultationSchema.safeParse({
      name: "Test",
      phone: "123",
      service: "Reiki Healing Session",
    });
    expect(bad.success).toBe(false);
  });

  it("validates VIDEO_LOCKED_AFTER_PAYMENT support ticket", () => {
    const ok = supportTicketSchema.safeParse({
      category: "VIDEO_LOCKED_AFTER_PAYMENT",
      email: "student@example.com",
      orderId: "ord_abc",
      message: "Paid successfully via UPI but video is still disabled.",
    });
    expect(ok.success).toBe(true);
  });
});

describe("PRD factual accuracy & compliance guardrails", () => {
  it("includes all 16 spiritual courses defaulting to COMING_SOON", () => {
    expect(COURSES_CATALOG.length).toBe(16);
    expect(COURSES_CATALOG.every((c) => c.status === "COMING_SOON")).toBe(true);
  });

  it("never contains struck-through draft titles", () => {
    const serialized = JSON.stringify(FOUNDER);
    expect(serialized).not.toMatch(/Medical Therapist/i);
    expect(serialized).not.toMatch(/Guest Lecturer/i);
    expect(serialized).toContain("Holistic & Alternative Therapist");
    expect(serialized).toContain("Lecturer");
  });
});
