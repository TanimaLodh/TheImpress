import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Download } from "lucide-react";
import { getSessionUser } from "@/lib/auth/session";
import { listOrders } from "@/lib/store/local-store";
import { StatusPill } from "@/components/ui/sanctuary";
import { formatDate, formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function BillingPage() {
  const user = await getSessionUser();
  if (!user) redirect("/auth/login?next=/dashboard/billing");

  const orders = listOrders(user.email);

  return (
    <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
      <Link
        href="/dashboard"
        className="mb-5 inline-flex items-center gap-2 text-xs font-medium text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
        Back to Portal
      </Link>

      <h1 className="font-display text-4xl font-medium text-ink sm:text-5xl">
        Orders &amp; Bills
      </h1>
      <p className="mt-2 text-sm text-ink-muted">
        Download official PDF receipts for your Lifetime Validity enrollments.
      </p>

      <div className="mt-8 space-y-4">
        {orders.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface/50 p-10 text-center text-sm text-ink-muted">
            No orders yet. Visit any course inside the portal to preview checkout
            and bill generation.
          </div>
        ) : (
          orders.map((ord) => (
            <div
              key={ord.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-canvas p-6 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-ink-muted">
                    {ord.orderRef}
                  </span>
                  <StatusPill status={ord.status === "PAID" ? "PAID" : "PENDING"} />
                </div>
                <h2 className="mt-1.5 font-display text-2xl font-medium text-ink">
                  {ord.itemTitle}
                </h2>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {formatINR(ord.amountInr)} · {formatDate(ord.createdAt)}
                  {ord.razorpayPaymentId ? ` · Ref: ${ord.razorpayPaymentId}` : ""}
                </p>
              </div>

              <div className="flex gap-2">
                {ord.status === "PAID" ? (
                  <a
                    href={`/api/invoices/${ord.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gold-tint px-4 py-2 text-xs font-medium text-gold-ink"
                  >
                    <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Download Bill PDF
                  </a>
                ) : (
                  <Link
                    href={`/dashboard/courses/${ord.itemRefId}`}
                    className="rounded-full bg-primary px-4 py-2 text-xs font-medium text-canvas"
                  >
                    Verify / Contact Support
                  </Link>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
