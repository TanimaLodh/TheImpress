import crypto from "node:crypto";

const SAFE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomSafeChars(length: number): string {
  const bytes = crypto.randomBytes(length);
  let out = "";
  for (let i = 0; i < length; i++) {
    const idx = (bytes[i] ?? 0) % SAFE_ALPHABET.length;
    out += SAFE_ALPHABET[idx];
  }
  return out;
}

export function generateInvoiceNumber(date = new Date()): string {
  const year = date.getFullYear();
  return `EHL-INV-${year}-${randomSafeChars(6)}`;
}

export function generateCertificateCode(date = new Date()): string {
  const year = date.getFullYear();
  return `EHL-CERT-${year}-${randomSafeChars(6)}`;
}

export function generateOrderRef(date = new Date()): string {
  const year = date.getFullYear();
  return `EHL-ORD-${year}-${randomSafeChars(6)}`;
}
