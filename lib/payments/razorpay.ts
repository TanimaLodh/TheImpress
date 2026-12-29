import crypto from "node:crypto";
import Razorpay from "razorpay";

export function verifyRazorpayWebhookSignature(
  rawBody: string,
  signatureHeader: string | null,
  webhookSecret: string
): boolean {
  if (!signatureHeader || !webhookSecret) return false;
  const expected = crypto
    .createHmac("sha256", webhookSecret)
    .update(rawBody, "utf8")
    .digest("hex");

  const sigBuf = Buffer.from(signatureHeader, "utf8");
  const expBuf = Buffer.from(expected, "utf8");
  if (sigBuf.length !== expBuf.length) return false;

  return crypto.timingSafeEqual(sigBuf, expBuf);
}

export function getRazorpayClient(): Razorpay | null {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return null;

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
}

export interface RazorpayOrderResult {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
  mode: "live" | "sandbox";
}

export async function createPaymentOrder(params: {
  amountInr: number;
  receipt: string;
  notes?: Record<string, string>;
}): Promise<RazorpayOrderResult> {
  const client = getRazorpayClient();
  const amountPaise = Math.round(params.amountInr * 100);

  if (!client) {
    return {
      id: `order_sandbox_${crypto.randomBytes(6).toString("hex")}`,
      amount: amountPaise,
      currency: "INR",
      receipt: params.receipt,
      mode: "sandbox",
    };
  }

  const order = await client.orders.create({
    amount: amountPaise,
    currency: "INR",
    receipt: params.receipt,
    notes: params.notes,
  });

  return {
    id: order.id,
    amount: Number(order.amount),
    currency: order.currency,
    receipt: order.receipt ?? params.receipt,
    mode: "live",
  };
}

export async function fetchRazorpayOrderCapturedPayment(
  razorpayOrderId: string
): Promise<{ captured: boolean; paymentId?: string }> {
  const client = getRazorpayClient();
  if (!client) {
    return { captured: false };
  }

  const payments = await client.orders.fetchPayments(razorpayOrderId);
  const items = payments?.items ?? [];
  const captured = items.find((p) => p.status === "captured");
  return captured
    ? { captured: true, paymentId: captured.id }
    : { captured: false };
}
