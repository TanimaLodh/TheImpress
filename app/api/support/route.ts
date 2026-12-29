import { NextResponse } from "next/server";
import { supportTicketSchema } from "@/lib/validators";
import { createSupportTicket, listSupportTickets } from "@/lib/store/local-store";
import { sendSupportEscalationEmail } from "@/lib/email/resend";
import { getSessionUser } from "@/lib/auth/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const tickets =
    user.role === "ADMIN"
      ? listSupportTickets()
      : listSupportTickets(user.email);
  return NextResponse.json({ tickets });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = supportTicketSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid support request" },
        { status: 400 }
      );
    }

    const ticket = createSupportTicket({
      category: parsed.data.category,
      email: parsed.data.email,
      phone: parsed.data.phone || undefined,
      orderId: parsed.data.orderId,
      razorpayPaymentId: parsed.data.razorpayPaymentId,
      message: parsed.data.message,
    });

    sendSupportEscalationEmail({
      ticketId: ticket.id,
      category: ticket.category,
      email: ticket.email,
      phone: ticket.phone,
      orderId: ticket.orderId,
      razorpayPaymentId: ticket.razorpayPaymentId,
      message: ticket.message,
    }).catch(() => {});

    return NextResponse.json(
      { ok: true, ticketId: ticket.id, ticket },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to create support ticket right now." },
      { status: 500 }
    );
  }
}
