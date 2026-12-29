"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CalmButton } from "@/components/ui/sanctuary";

export function LoginForm({ redirectTo = "/dashboard" }: { redirectTo?: string }) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signIn = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/demo-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to sign in.");
        return;
      }
      router.push(redirectTo);
      router.refresh();
    } catch {
      setError("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={signIn}
      className="space-y-4 rounded-[1.75rem] border border-border bg-canvas p-8"
    >
      <div className="space-y-1">
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-ink">
          Sanctuary Access
        </span>
        <h1 className="font-display text-4xl font-medium text-ink">
          Sign In
        </h1>
        <p className="text-sm text-ink-muted">
          Enter your name and email to open the local Student / Admin portal
          preview. (Tip: use <span className="font-mono text-xs text-ink">chandrima2091@gmail.com</span>{" "}
          to preview the Admin Console.)
        </p>
      </div>

      <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
        Full Name *
        <input
          type="text"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Your name"
          className="w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink focus:border-primary focus:bg-canvas focus:outline-none"
        />
      </label>

      <label className="block space-y-1.5 text-xs font-medium text-ink-muted">
        Email Address *
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-xl border border-border bg-surface/40 px-4 py-2.5 text-sm text-ink focus:border-primary focus:bg-canvas focus:outline-none"
        />
      </label>

      {error && (
        <p className="rounded-xl border border-alert-border bg-alert-bg px-4 py-2.5 text-xs text-alert-ink">
          {error}
        </p>
      )}

      <CalmButton type="submit" disabled={loading} className="w-full">
        {loading ? "Opening portal..." : "Continue to Sanctuary Portal"}
      </CalmButton>
    </form>
  );
}
