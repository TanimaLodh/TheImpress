"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { CONSULTATION_SERVICES } from "@/lib/constants";
import { buildConsultationWhatsAppUrl } from "@/lib/whatsapp";
import { CalmButton } from "@/components/ui/sanctuary";

export function ConsultationForm() {
  const [service, setService] = useState<string>(CONSULTATION_SERVICES[0].name);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredSlot, setPreferredSlot] = useState("Evening (6 PM – 9 PM IST)");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    bookingRef: string;
    waUrl: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "CONSULTATION",
          name,
          phone,
          email,
          courseOrService: service,
          preferredSlot,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please double-check your details.");
        return;
      }

      const waUrl = buildConsultationWhatsAppUrl({
        name,
        service,
        preferredSlot,
        notes,
        bookingRef: data.leadId,
      });

      setResult({ bookingRef: data.leadId, waUrl });
    } catch {
      setError("Could not prepare your consultation request right now.");
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <div className="rounded-[1.5rem] border border-success-border bg-success-bg p-8 text-center">
        <CheckCircle2 className="mx-auto mb-3 h-9 w-9 text-success-ink" strokeWidth={1.4} />
        <h3 className="font-display text-3xl font-medium text-ink">
          Your Consultation Summary is Ready
        </h3>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-muted">
          Reference ID: <span className="font-mono text-xs text-ink">{result.bookingRef}</span>
          . Tap below to open WhatsApp directly with Dr. Chandrima Lodh to confirm
          your session time and complete the consultation fee payment.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={result.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-canvas transition-all hover:-translate-y-0.5 hover:bg-primary-hover"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
            Open WhatsApp & Confirm Fee
          </a>
          <button
            type="button"
            onClick={() => setResult(null)}
            className="rounded-full border border-border bg-canvas px-5 py-3 text-xs font-medium text-ink-muted hover:text-ink"
          >
            Book Another Service
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-[1.5rem] border border-border bg-canvas p-6 sm:p-8"
    >
      <div>
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-ink">
          Direct to WhatsApp + Fee Payment
        </span>
        <h2 className="mt-1 font-display text-3xl font-medium text-ink">
          Request Your 1:1 Session
        </h2>
        <p className="mt-1.5 text-sm text-ink-muted">
          Share a few calm details below to generate a pre-filled WhatsApp booking
          note directly for Dr. Chandrima Lodh (9007145812).
        </p>
      </div>

      <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
        Select Service *
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full rounded-xl border border-border bg-surface/40 px-4 py-3 text-sm text-ink focus:border-primary focus:bg-canvas focus:outline-none"
        >
          {CONSULTATION_SERVICES.map((s) => (
            <option key={s.id} value={s.name}>
              {s.name} ({s.duration})
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
          Full Name *
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink focus:border-primary focus:bg-canvas focus:outline-none"
          />
        </label>
        <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
          WhatsApp Number *
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 98765 43210"
            className="w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink focus:border-primary focus:bg-canvas focus:outline-none"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
          Email (Optional)
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink focus:border-primary focus:bg-canvas focus:outline-none"
          />
        </label>
        <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
          Preferred Time Window
          <select
            value={preferredSlot}
            onChange={(e) => setPreferredSlot(e.target.value)}
            className="w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink focus:border-primary focus:bg-canvas focus:outline-none"
          >
            <option>Morning (9 AM – 12 PM IST)</option>
            <option>Afternoon (2 PM – 5 PM IST)</option>
            <option>Evening (6 PM – 9 PM IST)</option>
            <option>Weekend Flexible</option>
          </select>
        </label>
      </div>

      <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
        What would you gently like guidance with?
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Optional intention or questions (kept completely private)..."
          className="w-full resize-none rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink focus:border-primary focus:bg-canvas focus:outline-none"
        />
      </label>

      {error && (
        <p className="rounded-xl border border-alert-border bg-alert-bg px-4 py-2.5 text-xs text-alert-ink">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-xs text-ink-muted">
          Consultation fee details are shared transparently on WhatsApp before payment.
        </p>
        <CalmButton type="submit" disabled={loading}>
          <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
          {loading ? "Preparing..." : "Continue to WhatsApp"}
        </CalmButton>
      </div>
    </form>
  );
}
