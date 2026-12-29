import { NextResponse } from "next/server";
import { verifyRazorpayWebhookSignature } from "@/lib/payments/razorpay";
import {
  hasProcessedWebhook,
  markOrderPaidAndGrantEntitlement,
  recordWebhookEvent,
} from "@/lib/store/local-store";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET || "";

    if (!verifyRazorpayWebhookSignature(rawBody, signature, secret)) {
      return NextResponse.json(
        { error: "Invalid webhook signature" },
        { status: 400 }
      );
    }

    const payload = JSON.parse(rawBody) as {
      event?: string;
      payload?: {
        payment?: {
          entity?: {
            id?: string;
            order_id?: string;
          };
        };
        order?: {
          entity?: {
            id?: string;
          };
        };
      };
    };

    const eventType = payload.event ?? "unknown";
    const paymentEntity = payload.payload?.payment?.entity;
    const orderId =
      paymentEntity?.order_id ?? payload.payload?.order?.entity?.id;
    const paymentId = paymentEntity?.id ?? "pay_webhook_verified";
    const eventId =
      req.headers.get("x-razorpay-event-id") ||
      `${eventType}:${orderId ?? ""}:${paymentId}`;

    // Idempotency guard
    if (hasProcessedWebhook(eventId)) {
      return NextResponse.json({ ok: true, idempotent: true });
    }

    if ((eventType === "payment.captured" || eventType === "order.paid") && orderId) {
      markOrderPaidAndGrantEntitlement({
        orderId,
        razorpayPaymentId: paymentId,
        grantedBy: "WEBHOOK",
      });
    }

    recordWebhookEvent(eventId, eventType);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Webhook processing error" },
      { status: 500 }
    );
  }
}
