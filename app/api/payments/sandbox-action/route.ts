import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth/session";
import { isSandboxAllowed } from "@/lib/env";
import {
  getOrderById,
  markOrderGatewayCapturedOnly,
  markOrderPaidAndGrantEntitlement,
} from "@/lib/store/local-store";

const actionSchema = z.object({
  orderId: z.string().min(1),
  scenario: z.enum(["COMPLETE_AND_UNLOCK", "SIMULATE_DELAYED_WEBHOOK"]),
});

export async function POST(req: Request) {
  if (!isSandboxAllowed()) {
    return NextResponse.json(
      { error: "Sandbox payment simulator disabled." },
      { status: 403 }
    );
  }

  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = actionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const order = getOrderById(parsed.data.orderId);
  if (!order || (order.userEmail !== user.email && user.role !== "ADMIN")) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  const paymentId = `pay_sandbox_${crypto.randomBytes(5).toString("hex")}`;

  if (parsed.data.scenario === "COMPLETE_AND_UNLOCK") {
    const result = markOrderPaidAndGrantEntitlement({
      orderId: order.id,
      razorpayPaymentId: paymentId,
      grantedBy: "WEBHOOK",
    });
    return NextResponse.json({ ok: true, unlocked: true, ...result });
  }

  // Simulates payment captured at gateway while webhook is delayed (video remains locked!)
  const updated = markOrderGatewayCapturedOnly(order.id, paymentId);
  return NextResponse.json({
    ok: true,
    unlocked: false,
    order: updated,
    message:
      "Simulated gateway capture with delayed webhook. Video remains locked until reconciled or unlocked by support.",
  });
}
