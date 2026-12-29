import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import QRCode from "qrcode";
import { BRAND, FOUNDER } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

export interface CertificatePdfInput {
  certCode: string;
  studentName: string;
  courseTitle: string;
  issuedAt: string;
  verifyBaseUrl: string;
}

const CANVAS = rgb(251 / 255, 249 / 255, 244 / 255);
const INK = rgb(38 / 255, 50 / 255, 45 / 255);
const MUTED = rgb(84 / 255, 96 / 255, 91 / 255);
const SAGE = rgb(95 / 255, 122 / 255, 109 / 255);
const GOLD = rgb(185 / 255, 151 / 255, 91 / 255);

export async function generateCertificatePdf(
  input: CertificatePdfInput
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  // A4 Landscape
  const page = doc.addPage([841.89, 595.28]);
  const { width, height } = page.getSize();

  const serifBold = await doc.embedFont(StandardFonts.TimesRomanBold);
  const serifItalic = await doc.embedFont(StandardFonts.TimesRomanItalic);
  const sans = await doc.embedFont(StandardFonts.Helvetica);
  const sansBold = await doc.embedFont(StandardFonts.HelveticaBold);

  // Moonlight linen background
  page.drawRectangle({ x: 0, y: 0, width, height, color: CANVAS });

  // Double hairline champagne-gold frame
  page.drawRectangle({
    x: 28,
    y: 28,
    width: width - 56,
    height: height - 56,
    borderColor: GOLD,
    borderWidth: 1.8,
  });
  page.drawRectangle({
    x: 38,
    y: 38,
    width: width - 76,
    height: height - 76,
    borderColor: SAGE,
    borderWidth: 0.75,
  });

  // Top centered helper
  const drawCentered = (
    text: string,
    y: number,
    size: number,
    font: typeof serifBold,
    color = INK
  ) => {
    const textWidth = font.widthOfTextAtSize(text, size);
    page.drawText(text, {
      x: (width - textWidth) / 2,
      y,
      size,
      font,
      color,
    });
  };

  drawCentered(BRAND.name.toUpperCase(), height - 92, 13, sansBold, SAGE);
  page.drawLine({
    start: { x: width / 2 - 90, y: height - 104 },
    end: { x: width / 2 + 90, y: height - 104 },
    thickness: 0.85,
    color: GOLD,
  });

  drawCentered("Certificate of Completion", height - 156, 38, serifBold, INK);
  drawCentered(
    "This gracefully certifies that",
    height - 200,
    14,
    serifItalic,
    MUTED
  );

  const studentSize = input.studentName.length > 26 ? 26 : 32;
  drawCentered(input.studentName, height - 248, studentSize, serifBold, INK);
  page.drawLine({
    start: { x: width / 2 - 170, y: height - 262 },
    end: { x: width / 2 + 170, y: height - 262 },
    thickness: 0.8,
    color: GOLD,
  });

  drawCentered(
    "has thoughtfully completed all modules of",
    height - 294,
    13.5,
    serifItalic,
    MUTED
  );

  // Wrap long course title cleanly across up to 2 lines
  const courseWords = input.courseTitle.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of courseWords) {
    const candidate = current ? `${current} ${word}` : word;
    if (serifBold.widthOfTextAtSize(candidate, 22) > width - 220 && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);

  const startY = lines.length > 1 ? height - 332 : height - 340;
  lines.slice(0, 2).forEach((line, idx) => {
    drawCentered(line, startY - idx * 28, 22, serifBold, SAGE);
  });

  drawCentered(
    `Issued on ${formatDate(input.issuedAt)}`,
    height - 404,
    11,
    sans,
    MUTED
  );

  // Bottom left: Signatory (exact compliance-safe wording)
  page.drawLine({
    start: { x: 86, y: 120 },
    end: { x: 310, y: 120 },
    thickness: 0.8,
    color: GOLD,
  });
  page.drawText(FOUNDER.name, {
    x: 86,
    y: 100,
    size: 13.5,
    font: serifBold,
    color: INK,
  });
  page.drawText(`${FOUNDER.education.join(", ")}`, {
    x: 86,
    y: 84,
    size: 9,
    font: sans,
    color: MUTED,
  });
  page.drawText("Holistic & Alternative Therapist  |  Lecturer", {
    x: 86,
    y: 70,
    size: 8.5,
    font: sans,
    color: MUTED,
  });

  // Bottom center: Seal
  page.drawCircle({
    x: width / 2,
    y: 98,
    size: 32,
    borderColor: GOLD,
    borderWidth: 1.2,
    color: rgb(246 / 255, 239 / 255, 226 / 255),
  });
  drawCentered("EHL", 94, 11, serifBold, GOLD);

  // Bottom right: QR code + verification ID
  const verifyUrl = `${input.verifyBaseUrl.replace(/\/$/, "")}/verify/${input.certCode}`;
  const qrBuffer = await QRCode.toBuffer(verifyUrl, {
    width: 140,
    margin: 1,
    color: { dark: "#26322D", light: "#FBF9F4" },
  });
  const qrImage = await doc.embedPng(qrBuffer);
  page.drawImage(qrImage, {
    x: width - 166,
    y: 78,
    width: 72,
    height: 72,
  });
  page.drawText("Scan to verify", {
    x: width - 160,
    y: 66,
    size: 7.5,
    font: sans,
    color: MUTED,
  });
  page.drawText(input.certCode, {
    x: width - 216,
    y: 52,
    size: 8.5,
    font: sansBold,
    color: INK,
  });

  return doc.save();
}
