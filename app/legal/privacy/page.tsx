import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-5 py-16 sm:px-8 sm:py-20">
      <h1 className="font-display text-5xl font-medium text-ink">Privacy Policy</h1>
      <div className="space-y-4 text-sm leading-relaxed text-ink-muted">
        <p>
          {BRAND.name} respects your calm and privacy. We collect only the
          information you willingly provide when requesting consultations,
          joining course waitlists, booking demo classes, raising support
          tickets, or enrolling in courses (name, email, phone/WhatsApp number,
          and payment references).
        </p>
        <p>
          Payment card or UPI credentials are processed exclusively by Razorpay
          and never stored on our servers. Public certificate verification pages
          expose only the student name snapshot, course title, issue date, and
          verification ID — never email, phone, or billing amounts.
        </p>
        <p>
          To request data correction or deletion, email{" "}
          <a href={`mailto:${BRAND.email}`} className="text-primary underline">
            {BRAND.email}
          </a>.
        </p>
      </div>
    </article>
  );
}
