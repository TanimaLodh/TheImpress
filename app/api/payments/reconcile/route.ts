import { NextResponse } from "next/server";
import { reconcileOrderSchema } from "@/lib/validators";
import { getSessionUser } from "@/lib/auth/session";
import {
  getOrderById,
  markOrderPaidAndGrantEntitlement,
} from "@/lib/store/local-store";
import { fetchRazorpayOrderCapturedPayment } from "@/lib/payments/razorpay";
import { hasRazorpayConfigured } from "@/lib/env";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = reconcileOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid order ID" }, { status: 400 });
    }

    const order = getOrderById(parsed.data.orderId);
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    if (user.role !== "ADMIN" && order.userEmail !== user.email.toLowerCase()) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    if (order.status === "PAID") {
      return NextResponse.json({
        ok: true,
        unlocked: true,
        order,
        message: "Order is already verified and unlocked.",
      });
    }

    // Check live Razorpay gateway if configured
    if (hasRazorpayConfigured()) {
      const check = await fetchRazorpayOrderCapturedPayment(order.razorpayOrderId);
      if (check.captured && check.paymentId) {
        const result = markOrderPaidAndGrantEntitlement({
          orderId: order.id,
          razorpayPaymentId: check.paymentId,
          grantedBy: "RECONCILE",
        });
        return NextResponse.json({
          ok: true,
          unlocked: true,
          order: result?.order,
          entitlement: result?.entitlement,
        });
      }
    } else if (order.gatewayCaptured) {
      // Sandbox recovery when simulated gateway captured but webhook was delayed
      const result = markOrderPaidAndGrantEntitlement({
        orderId: order.id,
        razorpayPaymentId: order.razorpayPaymentId || "pay_sandbox_reconciled",
        grantedBy: "RECONCILE",
      });
      return NextResponse.json({
        ok: true,
        unlocked: true,
        order: result?.order,
        entitlement: result?.entitlement,
      });
    }

    return NextResponse.json({
      ok: true,
      unlocked: false,
      message:
        "Payment confirmation has not reached us yet. Please tap Contact Support below so we can unlock your course promptly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to verify payment right now." },
      { status: 500 }
    );
  }
}
