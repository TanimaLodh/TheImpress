import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { BRAND, FOUNDER, HOLISTIC_DISCLAIMER_SHORT } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

export interface InvoicePdfInput {
  invoiceNumber: string;
  orderId: string;
  studentName: string;
  studentEmail: string;
  itemTitle: string;
  orderType: "COURSE" | "CONSULTATION" | "PRODUCT";
  amountInr: number;
  razorpayPaymentId?: string;
  paidAt: string;
}

const CANVAS = rgb(251 / 255, 249 / 255, 244 / 255);
const INK = rgb(38 / 255, 50 / 255, 45 / 255);
const MUTED = rgb(84 / 255, 96 / 255, 91 / 255);
const SAGE = rgb(95 / 255, 122 / 255, 109 / 255);
const GOLD = rgb(185 / 255, 151 / 255, 91 / 255);
const SURFACE = rgb(244 / 255, 239 / 255, 230 / 255);
const BORDER = rgb(228 / 255, 221 / 255, 208 / 255);

export async function generateInvoicePdf(
  input: InvoicePdfInput
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]); // A4 portrait
  const { width, height } = page.getSize();

  const serifBold = await doc.embedFont(StandardFonts.TimesRomanBold);
  const serif = await doc.embedFont(StandardFonts.TimesRoman);
  const sans = await doc.embedFont(StandardFonts.Helvetica);
  const sansBold = await doc.embedFont(StandardFonts.HelveticaBold);

  // Moonlight linen background
  page.drawRectangle({ x: 0, y: 0, width, height, color: CANVAS });

  // Calm border frame
  page.drawRectangle({
    x: 34,
    y: 34,
    width: width - 68,
    height: height - 68,
    borderColor: GOLD,
    borderWidth: 1,
  });

  // Header band
  page.drawText(BRAND.name, {
    x: 56,
    y: height - 86,
    size: 23,
    font: serifBold,
    color: INK,
  });
  page.drawText(
    `${FOUNDER.name}  |  ${FOUNDER.education.join(", ")}`,
    {
      x: 56,
      y: height - 108,
      size: 10,
      font: sans,
      color: MUTED,
    }
  );
  page.drawText(
    `WhatsApp: +91 ${BRAND.phoneDisplay}  |  ${BRAND.email}`,
    {
      x: 56,
      y: height - 124,
      size: 9.5,
      font: sans,
      color: MUTED,
    }
  );

  // Invoice badge
  page.drawText("PAYMENT RECEIPT / BILL", {
    x: width - 210,
    y: height - 82,
    size: 10.5,
    font: sansBold,
    color: SAGE,
  });
  page.drawText(input.invoiceNumber, {
    x: width - 210,
    y: height - 100,
    size: 11,
    font: sansBold,
    color: INK,
  });
  page.drawText(`Issued: ${formatDate(input.paidAt)}`, {
    x: width - 210,
    y: height - 116,
    size: 9.5,
    font: sans,
    color: MUTED,
  });

  // Divider line
  page.drawLine({
    start: { x: 56, y: height - 148 },
    end: { x: width - 56, y: height - 148 },
    thickness: 0.75,
    color: BORDER,
  });

  // Billed to
  page.drawText("BILLED TO", {
    x: 56,
    y: height - 178,
    size: 8.5,
    font: sansBold,
    color: SAGE,
  });
  page.drawText(input.studentName, {
    x: 56,
    y: height - 196,
    size: 12.5,
    font: serifBold,
    color: INK,
  });
  page.drawText(input.studentEmail, {
    x: 56,
    y: height - 213,
    size: 10,
    font: sans,
    color: MUTED,
  });

  // Order metadata
  page.drawText("REFERENCE DETAILS", {
    x: width - 230,
    y: height - 178,
    size: 8.5,
    font: sansBold,
    color: SAGE,
  });
  page.drawText(`Order Ref: ${input.orderId}`, {
    x: width - 230,
    y: height - 196,
    size: 9.5,
    font: sans,
    color: INK,
  });
  page.drawText(
    `Payment ID: ${input.razorpayPaymentId || "Verified"}`,
    {
      x: width - 230,
      y: height - 212,
      size: 9.5,
      font: sans,
      color: MUTED,
    }
  );
  page.drawText(
    input.orderType === "COURSE"
      ? "Access Validity: Lifetime Validity"
      : "Type: Consultation / Wellness",
    {
      x: width - 230,
      y: height - 228,
      size: 9.5,
      font: sansBold,
      color: SAGE,
    }
  );

  // Table header
  const tableTop = height - 270;
  page.drawRectangle({
    x: 56,
    y: tableTop - 28,
    width: width - 112,
    height: 28,
    color: SURFACE,
    borderColor: BORDER,
    borderWidth: 0.75,
  });
  page.drawText("DESCRIPTION", {
    x: 70,
    y: tableTop - 18,
    size: 8.5,
    font: sansBold,
    color: MUTED,
  });
  page.drawText("VALIDITY", {
    x: 340,
    y: tableTop - 18,
    size: 8.5,
    font: sansBold,
    color: MUTED,
  });
  page.drawText("AMOUNT (INR)", {
    x: width - 135,
    y: tableTop - 18,
    size: 8.5,
    font: sansBold,
    color: MUTED,
  });

  // Table row
  const rowY = tableTop - 68;
  page.drawRectangle({
    x: 56,
    y: rowY,
    width: width - 112,
    height: 40,
    borderColor: BORDER,
    borderWidth: 0.75,
  });
  const titleTrimmed =
    input.itemTitle.length > 44
      ? `${input.itemTitle.slice(0, 41)}...`
      : input.itemTitle;
  page.drawText(titleTrimmed, {
    x: 70,
    y: rowY + 15,
    size: 10.5,
    font: sansBold,
    color: INK,
  });
  page.drawText(input.orderType === "COURSE" ? "Lifetime" : "Single Session", {
    x: 340,
    y: rowY + 15,
    size: 10,
    font: sans,
    color: SAGE,
  });
  page.drawText(`INR ${input.amountInr.toLocaleString("en-IN")}`, {
    x: width - 135,
    y: rowY + 15,
    size: 10.5,
    font: sansBold,
    color: INK,
  });

  // Total box
  page.drawRectangle({
    x: width - 246,
    y: rowY - 58,
    width: 190,
    height: 42,
    color: SURFACE,
    borderColor: GOLD,
    borderWidth: 0.85,
  });
  page.drawText("TOTAL PAID", {
    x: width - 230,
    y: rowY - 41,
    size: 9,
    font: sansBold,
    color: MUTED,
  });
  page.drawText(`INR ${input.amountInr.toLocaleString("en-IN")}`, {
    x: width - 142,
    y: rowY - 42,
    size: 12,
    font: sansBold,
    color: INK,
  });

  // Blessing note
  page.drawText(
    "Thank you for trusting The Empress Healing n Lifestyle on your journey toward calm clarity.",
    {
      x: 56,
      y: rowY - 125,
      size: 11,
      font: serif,
      color: SAGE,
    }
  );
  page.drawText(
    "If you ever experience a delay unlocking your course videos, visit your Dashboard and tap 'Refresh & Verify Payment' or contact support.",
    {
      x: 56,
      y: rowY - 144,
      size: 8.8,
      font: sans,
      color: MUTED,
    }
  );

  // Footer disclaimer
  page.drawLine({
    start: { x: 56, y: 92 },
    end: { x: width - 56, y: 92 },
    thickness: 0.6,
    color: BORDER,
  });
  page.drawText(HOLISTIC_DISCLAIMER_SHORT.slice(0, 98), {
    x: 56,
    y: 74,
    size: 7.5,
    font: sans,
    color: MUTED,
  });
  page.drawText(HOLISTIC_DISCLAIMER_SHORT.slice(98), {
    x: 56,
    y: 62,
    size: 7.5,
    font: sans,
    color: MUTED,
  });

  return doc.save();
}
