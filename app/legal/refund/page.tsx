import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = { title: "Refund & Cancellation Policy" };

export default function RefundPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-5 py-16 sm:px-8 sm:py-20">
      <h1 className="font-display text-5xl font-medium text-ink">
        Refund &amp; Cancellation Policy
      </h1>
      <div className="space-y-4 text-sm leading-relaxed text-ink-muted">
        <p>
          Final course-specific refund windows will be published alongside live
          pricing before checkout opens. Demo classes are offered so learners
          can experience the teaching style calmly prior to enrollment.
        </p>
        <p>
          For duplicate payments or verified payment failures where video access
          could not be provisioned, please contact{" "}
          <a href={`mailto:${BRAND.email}`} className="text-primary underline">
            {BRAND.email}
          </a>{" "}
          or WhatsApp <span className="font-mono text-ink">{BRAND.phoneDisplay}</span>{" "}
          with your Order ID and Razorpay Payment ID for priority assistance.
        </p>
      </div>
    </article>
  );
}
