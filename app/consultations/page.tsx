import type { Metadata } from "next";
import Link from "next/link";
import {
  BRAND,
  CONSULTATION_SERVICES,
  FOUNDER,
  HOLISTIC_DISCLAIMER_SHORT,
} from "@/lib/constants";
import { ConsultationForm } from "@/components/domain/consultation-form";
import { CalmReveal } from "@/components/motion/calm-primitives";

export const metadata: Metadata = {
  title: "1:1 Consultations",
  description:
    "Book a calm 1:1 spiritual healing or divination consultation with Dr. Chandrima Lodh directly via WhatsApp (9007145812) with transparent fee confirmation.",
};

export default function ConsultationsPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-5">
          <CalmReveal className="space-y-4">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-ink">
              Personal Guidance
            </span>
            <h1 className="font-display text-5xl font-medium text-ink">
              1:1 Consultation Booking
            </h1>
            <p className="text-base leading-relaxed text-ink-muted">
              Every session with{" "}
              <strong className="font-medium text-ink">{FOUNDER.name}</strong> is
              private, calm, and unhurried. Bookings flow directly to WhatsApp (
              <span className="font-mono text-sm text-ink">
                {BRAND.phoneDisplay}
              </span>
              ) to confirm your preferred slot and consultation fee payment.
            </p>
          </CalmReveal>

          <div className="space-y-3">
            {CONSULTATION_SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="rounded-2xl border border-border bg-surface/50 px-5 py-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-medium text-ink">
                    {srv.name}
                  </h2>
                  <span className="text-xs font-medium text-primary">
                    {srv.duration}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {srv.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs leading-relaxed text-ink-muted">
            {HOLISTIC_DISCLAIMER_SHORT}{" "}
            <Link
              href="/legal/disclaimer"
              className="text-primary underline underline-offset-4"
            >
              Full Disclaimer
            </Link>
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="sticky top-28">
            <ConsultationForm />
          </div>
        </div>
      </div>
    </section>
  );
}
