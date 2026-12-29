import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth/session";
import {
  markOrderPaidAndGrantEntitlement,
  resolveSupportTicket,
} from "@/lib/store/local-store";

const unlockSchema = z.object({
  orderId: z.string().min(1),
  ticketId: z.string().optional(),
  note: z.string().max(400).optional(),
});

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = unlockSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid unlock payload" }, { status: 400 });
  }

  const result = markOrderPaidAndGrantEntitlement({
    orderId: parsed.data.orderId,
    razorpayPaymentId: "admin_manual_verified",
    grantedBy: "ADMIN_OVERRIDE",
  });

  if (!result) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  if (parsed.data.ticketId) {
    resolveSupportTicket(
      parsed.data.ticketId,
      parsed.data.note || "Manually verified and Lifetime access unlocked by Admin."
    );
  }

  return NextResponse.json({ ok: true, ...result });
}
