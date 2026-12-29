import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { getSessionUser } from "@/lib/auth/session";
import { listSupportTickets } from "@/lib/store/local-store";
import { SupportTicketForm } from "@/components/domain/support-ticket-form";
import { StatusPill } from "@/components/ui/sanctuary";
import { BRAND } from "@/lib/constants";
import { buildPaymentSupportWhatsAppUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export default async function SupportPage() {
  const user = await getSessionUser();
  const tickets = user ? listSupportTickets(user.email) : [];

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
      <Link
        href="/dashboard"
        className="mb-5 inline-flex items-center gap-2 text-xs font-medium text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
        Back to Student Portal
      </Link>

      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-4xl font-medium text-ink sm:text-5xl">
            Payment &amp; Video Support
          </h1>
          <p className="mt-2 max-w-xl text-sm text-ink-muted">
            If your payment succeeded and your video still appears locked, we
            prioritize your ticket so your Lifetime Validity access is restored
            quickly.
          </p>
        </div>
        <a
          href={buildPaymentSupportWhatsAppUrl({
            courseTitle: "Course Access Support",
            email: user?.email,
          })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-medium text-canvas hover:bg-primary-hover"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
          WhatsApp Support ({BRAND.phoneDisplay})
        </a>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SupportTicketForm defaultEmail={user?.email} />
        </div>

        <div className="space-y-4 lg:col-span-5">
          <h2 className="font-display text-2xl font-medium text-ink">
            Your Recent Tickets
          </h2>
          {tickets.length === 0 ? (
            <p className="rounded-2xl border border-border bg-surface/50 p-6 text-sm text-ink-muted">
              No support tickets raised yet.
            </p>
          ) : (
            tickets.map((t) => (
              <div
                key={t.id}
                className="rounded-2xl border border-border bg-canvas p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-ink-muted">{t.id}</span>
                  <StatusPill status={t.status === "RESOLVED" ? "RESOLVED" : "OPEN"} />
                </div>
                <p className="mt-2 text-xs font-medium text-ink">{t.category}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {t.message}
                </p>
                {t.resolutionNote && (
                  <p className="mt-3 rounded-lg bg-success-bg px-3 py-2 text-xs text-success-ink">
                    {t.resolutionNote}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
