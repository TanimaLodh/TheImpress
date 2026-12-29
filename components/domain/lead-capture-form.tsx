"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { CalmButton } from "@/components/ui/sanctuary";
import { buildCourseWaitlistWhatsAppUrl } from "@/lib/whatsapp";

export function LeadCaptureForm({
  type,
  courseOrService,
  submitLabel = "Join Priority Waitlist",
  heading,
  description,
  showSlot = false,
  notesPlaceholder = "Optional note, preferred language, or questions...",
}: {
  type:
    | "CONSULTATION"
    | "DEMO_CLASS"
    | "BIOLOGY_WAITLIST"
    | "COURSE_WAITLIST"
    | "CONTACT";
  courseOrService?: string;
  submitLabel?: string;
  heading?: string;
  description?: string;
  showSlot?: boolean;
  notesPlaceholder?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredSlot, setPreferredSlot] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ id: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          name,
          phone,
          email,
          courseOrService,
          preferredSlot: preferredSlot || undefined,
          notes: notes || undefined,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please check your details and try again.");
      } else {
        setSuccess({ id: data.leadId });
      }
    } catch {
      setError("A gentle connection hiccup occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    const waUrl = buildCourseWaitlistWhatsAppUrl({
      courseTitle: courseOrService || "The Empress Healing n Lifestyle",
      name,
      type: type === "DEMO_CLASS" ? "DEMO" : "WAITLIST",
    });

    return (
      <div className="rounded-[1.5rem] border border-success-border bg-success-bg p-7 text-center">
        <CheckCircle2 className="mx-auto mb-3 h-8 w-8 text-success-ink" strokeWidth={1.4} />
        <h3 className="font-display text-2xl font-medium text-ink">
          Warmly received, {name}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
          Your request has been gently saved (Ref:{" "}
          <span className="font-mono text-xs text-ink">{success.id}</span>). Dr.
          Chandrima Lodh&rsquo;s sanctuary team will notify you as soon as dates open.
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/35 bg-canvas px-5 py-2.5 text-xs font-medium text-primary-hover transition-colors hover:bg-primary hover:text-canvas"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.4} />
          Also connect on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[1.5rem] border border-border bg-canvas p-6 sm:p-8"
    >
      {heading && (
        <div>
          <h3 className="font-display text-2xl font-medium text-ink">{heading}</h3>
          {description && (
            <p className="mt-1 text-sm text-ink-muted">{description}</p>
          )}
        </div>
      )}

      {/* Anti-bot honeypot */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
          Full Name *
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-primary focus:bg-canvas focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
          WhatsApp / Phone Number
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 90071 45812"
            className="w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-primary focus:bg-canvas focus:outline-none"
          />
        </label>
      </div>

      <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
        Email Address
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-primary focus:bg-canvas focus:outline-none"
        />
      </label>

      {showSlot && (
        <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
          Preferred Time Window
          <select
            value={preferredSlot}
            onChange={(e) => setPreferredSlot(e.target.value)}
            className="w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink focus:border-primary focus:bg-canvas focus:outline-none"
          >
            <option value="">Any calm evening / weekend slot</option>
            <option value="Morning (9 AM – 12 PM IST)">Morning (9 AM – 12 PM IST)</option>
            <option value="Afternoon (2 PM – 5 PM IST)">Afternoon (2 PM – 5 PM IST)</option>
            <option value="Evening (6 PM – 9 PM IST)">Evening (6 PM – 9 PM IST)</option>
            <option value="Weekend Batch">Weekend Batch</option>
          </select>
        </label>
      )}

      <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
        Note / Intent
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={notesPlaceholder}
          className="w-full resize-none rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-primary focus:bg-canvas focus:outline-none"
        />
      </label>

      {error && (
        <p className="rounded-xl border border-alert-border bg-alert-bg px-4 py-2.5 text-xs text-alert-ink">
          {error}
        </p>
      )}

      <CalmButton type="submit" disabled={loading} className="w-full sm:w-auto">
        {loading ? "Saving softly..." : submitLabel}
      </CalmButton>
    </form>
  );
}
