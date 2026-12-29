const DEFAULT_PHONE =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "919007145812";

function buildUrl(message: string, phone = DEFAULT_PHONE): string {
  const cleanPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(): string {
  return buildUrl(
    "Namaste Dr. Chandrima Lodh, I visited The Empress Healing n Lifestyle website and would like to know more about your offerings."
  );
}

export function buildConsultationWhatsAppUrl(params: {
  name: string;
  service: string;
  preferredSlot?: string;
  notes?: string;
  bookingRef?: string;
  paymentStatus?: string;
}): string {
  const lines = [
    "Namaste Dr. Chandrima Lodh,",
    "I would like to book a 1:1 Consultation at The Empress Healing n Lifestyle.",
    "",
    `Service: ${params.service}`,
    `Name: ${params.name}`,
    params.preferredSlot ? `Preferred Time: ${params.preferredSlot}` : null,
    params.bookingRef ? `Reference ID: ${params.bookingRef}` : null,
    params.paymentStatus ? `Fee Payment Status: ${params.paymentStatus}` : "Fee Payment: Ready to pay via UPI / payment link",
    params.notes ? `Intent / Notes: ${params.notes}` : null,
  ].filter(Boolean);

  return buildUrl(lines.join("\n"));
}

export function buildCourseWaitlistWhatsAppUrl(params: {
  courseTitle: string;
  name?: string;
  type?: "WAITLIST" | "DEMO";
}): string {
  const intro =
    params.type === "DEMO"
      ? `I would like to request a Demo Class for "${params.courseTitle}".`
      : `I would like to join the waitlist for "${params.courseTitle}" and be notified when enrollment opens.`;

  const lines = [
    "Namaste Dr. Chandrima Lodh,",
    intro,
    params.name ? `Name: ${params.name}` : null,
  ].filter(Boolean);

  return buildUrl(lines.join("\n"));
}

export function buildPaymentSupportWhatsAppUrl(params: {
  courseTitle: string;
  orderId?: string;
  razorpayPaymentId?: string;
  email?: string;
  timestamp?: string;
}): string {
  const lines = [
    "Namaste Support Team — The Empress Healing n Lifestyle,",
    "I have completed payment, but my course video is still showing as locked. Please help verify and unlock my access.",
    "",
    `Course: ${params.courseTitle}`,
    params.orderId ? `Order ID: ${params.orderId}` : null,
    params.razorpayPaymentId ? `Payment ID: ${params.razorpayPaymentId}` : null,
    params.email ? `Registered Email: ${params.email}` : null,
    `Time: ${params.timestamp ?? new Date().toISOString()}`,
  ].filter(Boolean);

  return buildUrl(lines.join("\n"));
}
