import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { BRAND, FOUNDER } from "@/lib/constants";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { LeadCaptureForm } from "@/components/domain/lead-capture-form";

export const metadata: Metadata = {
  title: "Contact & Support",
  description:
    "Connect with Dr. Chandrima Lodh via WhatsApp (9007145812) or email (chandrima2091@gmail.com) for consultations, courses, and student support.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-ink">
            Reach Out Gently
          </span>
          <h1 className="font-display text-5xl font-medium text-ink">
            Contact {FOUNDER.name}
          </h1>
          <p className="text-base leading-relaxed text-ink-muted">
            Questions about upcoming spiritual courses, Biology classes, 1:1
            consultations, or course video access? We respond with care.
          </p>

          <div className="space-y-3 pt-2">
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-border bg-canvas p-5 transition-colors hover:border-primary"
            >
              <MessageCircle className="h-5 w-5 text-primary" strokeWidth={1.4} />
              <div>
                <p className="text-xs uppercase tracking-wider text-ink-muted">WhatsApp</p>
                <p className="font-mono text-sm font-medium text-ink">{BRAND.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={BRAND.phoneHref}
              className="flex items-center gap-3 rounded-2xl border border-border bg-canvas p-5 transition-colors hover:border-primary"
            >
              <Phone className="h-5 w-5 text-primary" strokeWidth={1.4} />
              <div>
                <p className="text-xs uppercase tracking-wider text-ink-muted">Phone</p>
                <p className="font-mono text-sm font-medium text-ink">{BRAND.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={`mailto:${BRAND.email}`}
              className="flex items-center gap-3 rounded-2xl border border-border bg-canvas p-5 transition-colors hover:border-primary"
            >
              <Mail className="h-5 w-5 text-primary" strokeWidth={1.4} />
              <div>
                <p className="text-xs uppercase tracking-wider text-ink-muted">Email</p>
                <p className="break-all text-sm font-medium text-ink">{BRAND.email}</p>
              </div>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <LeadCaptureForm
            type="CONTACT"
            courseOrService="General Inquiry"
            heading="Send a Calm Note"
            description="We'll get back to you via email or WhatsApp."
            submitLabel="Send Message"
            notesPlaceholder="Tell us how we can support you..."
          />
        </div>
      </div>
    </section>
  );
}
