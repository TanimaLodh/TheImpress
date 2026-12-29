import { Resend } from "resend";
import { BRAND } from "@/lib/constants";

function getResend(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL ||
  `${BRAND.name} <noreply@empresshealing.in>`;

export async function sendSupportEscalationEmail(params: {
  ticketId: string;
  category: string;
  email: string;
  phone?: string;
  orderId?: string;
  razorpayPaymentId?: string;
  message: string;
}): Promise<boolean> {
  const resend = getResend();
  if (!resend) return false;

  await resend.emails.send({
    from: FROM_EMAIL,
    to: [BRAND.email],
    replyTo: params.email,
    subject:
      params.category === "VIDEO_LOCKED_AFTER_PAYMENT"
        ? `[PRIORITY] Video Still Locked After Payment — ${params.orderId ?? params.ticketId}`
        : `Support Request (${params.category}) — ${params.ticketId}`,
    text: [
      `Ticket ID: ${params.ticketId}`,
      `Category: ${params.category}`,
      `Student Email: ${params.email}`,
      params.phone ? `Phone: ${params.phone}` : null,
      params.orderId ? `Order ID: ${params.orderId}` : null,
      params.razorpayPaymentId ? `Payment ID: ${params.razorpayPaymentId}` : null,
      "",
      "Message:",
      params.message,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  return true;
}

export async function sendLeadNotificationEmail(params: {
  type: string;
  name: string;
  email?: string;
  phone?: string;
  courseOrService?: string;
  preferredSlot?: string;
  notes?: string;
}): Promise<boolean> {
  const resend = getResend();
  if (!resend) return false;

  await resend.emails.send({
    from: FROM_EMAIL,
    to: [BRAND.email],
    subject: `New ${params.type.replace(/_/g, " ")} — ${params.name}`,
    text: [
      `Type: ${params.type}`,
      `Name: ${params.name}`,
      params.phone ? `Phone / WhatsApp: ${params.phone}` : null,
      params.email ? `Email: ${params.email}` : null,
      params.courseOrService ? `Course / Service: ${params.courseOrService}` : null,
      params.preferredSlot ? `Preferred Slot: ${params.preferredSlot}` : null,
      params.notes ? `Notes: ${params.notes}` : null,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  return true;
}
