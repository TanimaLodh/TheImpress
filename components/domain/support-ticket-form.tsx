"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { CalmButton } from "@/components/ui/sanctuary";

export function SupportTicketForm({ defaultEmail }: { defaultEmail?: string }) {
  const [category, setCategory] = useState<
    "VIDEO_LOCKED_AFTER_PAYMENT" | "PAYMENT" | "CERTIFICATE" | "GENERAL"
  >("VIDEO_LOCKED_AFTER_PAYMENT");
  const [email, setEmail] = useState(defaultEmail || "");
  const [phone, setPhone] = useState("");
  const [orderId, setOrderId] = useState("");
  const [razorpayPaymentId, setRazorpayPaymentId] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          email,
          phone,
          orderId: orderId || undefined,
          razorpayPaymentId: razorpayPaymentId || undefined,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please check your details.");
        return;
      }
      setTicketId(data.ticketId);
    } catch {
      setError("Could not send support ticket right now.");
    } finally {
      setLoading(false);
    }
  };

  if (ticketId) {
    return (
      <div className="rounded-2xl border border-success-border bg-success-bg p-7 text-center">
        <CheckCircle2 className="mx-auto mb-3 h-8 w-8 text-success-ink" strokeWidth={1.4} />
        <h2 className="font-display text-2xl font-medium text-ink">
          Support Request Received
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Ticket ID: <span className="font-mono text-ink">{ticketId}</span>. We
          will review your details and respond calmly as soon as possible.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="space-y-4 rounded-[1.5rem] border border-border bg-canvas p-7"
    >
      <h2 className="font-display text-2xl font-medium text-ink">
        Raise a Support Ticket
      </h2>

      <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
        Issue Category
        <select
          value={category}
          onChange={(e) =>
            setCategory(
              e.target.value as
                | "VIDEO_LOCKED_AFTER_PAYMENT"
                | "PAYMENT"
                | "CERTIFICATE"
                | "GENERAL"
            )
          }
          className="w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink focus:border-primary focus:bg-canvas focus:outline-none"
        >
          <option value="VIDEO_LOCKED_AFTER_PAYMENT">
            Payment successful, video still disabled (Priority)
          </option>
          <option value="PAYMENT">Billing / Invoice Issue</option>
          <option value="CERTIFICATE">Certificate Download / Name Fix</option>
          <option value="GENERAL">General Help</option>
        </select>
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
          Registered Email *
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink focus:border-primary focus:bg-canvas focus:outline-none"
          />
        </label>
        <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
          WhatsApp / Phone
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink focus:border-primary focus:bg-canvas focus:outline-none"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
          Order ID (Optional)
          <input
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="e.g. EHL-ORD-2026-..."
            className="w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink focus:border-primary focus:bg-canvas focus:outline-none"
          />
        </label>
        <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
          Payment Reference ID (Optional)
          <input
            type="text"
            value={razorpayPaymentId}
            onChange={(e) => setRazorpayPaymentId(e.target.value)}
            placeholder="e.g. pay_..."
            className="w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink focus:border-primary focus:bg-canvas focus:outline-none"
          />
        </label>
      </div>

      <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
        Describe what happened *
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Please share the course name and payment details so we can help quickly..."
          className="w-full resize-none rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink focus:border-primary focus:bg-canvas focus:outline-none"
        />
      </label>

      {error && (
        <p className="rounded-xl border border-alert-border bg-alert-bg px-4 py-2.5 text-xs text-alert-ink">
          {error}
        </p>
      )}

      <CalmButton type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit Support Ticket"}
      </CalmButton>
    </form>
  );
}
