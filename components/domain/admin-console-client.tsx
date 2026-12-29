"use client";

import { useState } from "react";
import { Unlock } from "lucide-react";
import type { CourseSeed, CourseStatus } from "@/lib/constants";
import type {
  StoredLead,
  StoredOrder,
  StoredSupportTicket,
} from "@/lib/store/local-store";
import { StatusPill } from "@/components/ui/sanctuary";
import { formatINR } from "@/lib/utils";

export function AdminConsoleClient({
  initialCourses,
  initialLeads,
  initialOrders,
  initialTickets,
}: {
  initialCourses: CourseSeed[];
  initialLeads: StoredLead[];
  initialOrders: StoredOrder[];
  initialTickets: StoredSupportTicket[];
}) {
  const [courses, setCourses] = useState(initialCourses);
  const [orders, setOrders] = useState(initialOrders);
  const [tickets, setTickets] = useState(initialTickets);
  const [toast, setToast] = useState<string | null>(null);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const updateStatus = async (slug: string, status: CourseStatus) => {
    const res = await fetch("/api/admin/courses", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, status }),
    });
    const data = await res.json();
    if (res.ok && data.course) {
      setCourses((prev) =>
        prev.map((c) => (c.slug === slug ? { ...c, status: data.course.status } : c))
      );
      flash(`Updated "${data.course.title}" → ${status}`);
    }
  };

  const manualUnlock = async (orderId: string, ticketId?: string) => {
    const res = await fetch("/api/admin/unlock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, ticketId }),
    });
    const data = await res.json();
    if (res.ok) {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId ? { ...o, status: "PAID", invoiceNumber: data.order?.invoiceNumber } : o
        )
      );
      if (ticketId) {
        setTickets((prev) =>
          prev.map((t) =>
            t.id === ticketId
              ? {
                  ...t,
                  status: "RESOLVED",
                  resolutionNote: "Manually unlocked by Admin.",
                }
              : t
          )
        );
      }
      flash(`Manually verified & unlocked Lifetime access for ${orderId}`);
    }
  };

  return (
    <div className="space-y-12">
      {toast && (
        <div className="rounded-xl border border-success-border bg-success-bg px-5 py-3 text-xs font-medium text-success-ink">
          {toast}
        </div>
      )}

      {/* Priority Support Tickets */}
      <section className="space-y-4">
        <h2 className="font-display text-3xl font-medium text-ink">
          Support Tickets ({tickets.length})
        </h2>
        {tickets.length === 0 ? (
          <p className="rounded-2xl border border-border bg-surface/50 p-6 text-sm text-ink-muted">
            All quiet — no support tickets right now.
          </p>
        ) : (
          <div className="space-y-3">
            {tickets.map((t) => (
              <div
                key={t.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-canvas p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-ink-muted">{t.id}</span>
                    <StatusPill status={t.status === "RESOLVED" ? "RESOLVED" : "OPEN"} />
                    {t.category === "VIDEO_LOCKED_AFTER_PAYMENT" && (
                      <span className="rounded-full bg-alert-bg px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-alert-ink">
                        Priority: Video Locked
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-ink">{t.email}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{t.message}</p>
                  {t.orderId && (
                    <p className="mt-1 font-mono text-[11px] text-primary">
                      Order: {t.orderId}
                    </p>
                  )}
                </div>

                {t.status !== "RESOLVED" && t.orderId && (
                  <button
                    type="button"
                    onClick={() => manualUnlock(t.orderId!, t.id)}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-medium text-canvas hover:bg-primary-hover"
                  >
                    <Unlock className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Unlock Video &amp; Resolve
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Orders */}
      <section className="space-y-4">
        <h2 className="font-display text-3xl font-medium text-ink">
          Orders &amp; Entitlements ({orders.length})
        </h2>
        {orders.length === 0 ? (
          <p className="rounded-2xl border border-border bg-surface/50 p-6 text-sm text-ink-muted">
            No orders created yet.
          </p>
        ) : (
          <div className="space-y-3">
            {orders.map((o) => (
              <div
                key={o.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-canvas p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-ink-muted">{o.orderRef}</span>
                    <StatusPill status={o.status === "PAID" ? "PAID" : "PENDING"} />
                    {o.gatewayCaptured && o.status !== "PAID" && (
                      <span className="text-[11px] font-medium text-alert-ink">
                        Gateway captured · Webhook delayed
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {o.itemTitle} — {formatINR(o.amountInr)}
                  </p>
                  <p className="text-xs text-ink-muted">
                    {o.studentName} ({o.userEmail})
                  </p>
                </div>

                {o.status !== "PAID" && (
                  <button
                    type="button"
                    onClick={() => manualUnlock(o.id)}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-primary bg-surface-sage px-4 py-2 text-xs font-medium text-primary-hover hover:bg-primary hover:text-canvas"
                  >
                    <Unlock className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Manual Unlock Video
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Course Feature Flags (Coming Soon toggles) */}
      <section className="space-y-4">
        <h2 className="font-display text-3xl font-medium text-ink">
          Course Status &amp; Coming Soon Controls
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-border bg-canvas">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-border bg-surface/60 text-xs uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-5 py-3">Course</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Toggle Visibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {courses.map((c) => (
                <tr key={c.slug}>
                  <td className="px-5 py-3 font-medium text-ink">
                    {c.isBiology ? "🧬 " : ""}
                    {c.title}
                  </td>
                  <td className="px-5 py-3 text-xs text-ink-muted">{c.category}</td>
                  <td className="px-5 py-3">
                    <StatusPill status={c.status} />
                  </td>
                  <td className="px-5 py-3">
                    <select
                      aria-label={`Change status for ${c.title}`}
                      value={c.status}
                      onChange={(e) =>
                        updateStatus(c.slug, e.target.value as CourseStatus)
                      }
                      className="rounded-lg border border-border bg-surface/40 px-3 py-1.5 text-xs text-ink"
                    >
                      <option value="COMING_SOON">Coming Soon</option>
                      <option value="DEMO_OPEN">Demo Open</option>
                      <option value="PUBLISHED">Enrolling Now</option>
                      <option value="ARCHIVED">Archived</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Leads */}
      <section className="space-y-4">
        <h2 className="font-display text-3xl font-medium text-ink">
          Waitlist, Demo &amp; Consultation Leads ({initialLeads.length})
        </h2>
        {initialLeads.length === 0 ? (
          <p className="rounded-2xl border border-border bg-surface/50 p-6 text-sm text-ink-muted">
            No leads captured yet.
          </p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {initialLeads.map((l) => (
              <div
                key={l.id}
                className="rounded-2xl border border-border bg-canvas p-5 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold uppercase tracking-wider text-primary">
                    {l.type.replace(/_/g, " ")}
                  </span>
                  <span className="font-mono text-ink-muted">{l.id}</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-ink">{l.name}</p>
                <p className="text-ink-muted">
                  {l.courseOrService || "General"}
                </p>
                {(l.phone || l.email) && (
                  <p className="mt-1 text-ink-muted">
                    {l.phone} {l.email ? `· ${l.email}` : ""}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
