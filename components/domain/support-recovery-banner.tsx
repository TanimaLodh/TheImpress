"use client";

import { useState } from "react";
import {
  CheckCircle2,
  LifeBuoy,
  MessageCircle,
  RefreshCw,
} from "lucide-react";
import { buildPaymentSupportWhatsAppUrl } from "@/lib/whatsapp";

export function SupportRecoveryBanner({
  courseTitle,
  orderId,
  razorpayPaymentId,
  userEmail,
  onUnlocked,
}: {
  courseTitle: string;
  orderId?: string;
  razorpayPaymentId?: string;
  userEmail?: string;
  onUnlocked?: () => void;
}) {
  const [verifying, setVerifying] = useState(false);
  const [raising, setRaising] = useState(false);
  const [feedback, setFeedback] = useState<{
    kind: "success" | "info" | "alert";
    text: string;
  } | null>(null);

  const handleVerify = async () => {
    if (!orderId) {
      setFeedback({
        kind: "info",
        text: "If you completed payment on another device, please contact support on WhatsApp with your payment screenshot or reference ID.",
      });
      return;
    }
    setVerifying(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/payments/reconcile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });
      const data = await res.json();
      if (res.ok && data.unlocked) {
        setFeedback({
          kind: "success",
          text: "Verified gently — your Lifetime Validity access is now unlocked.",
        });
        onUnlocked?.();
      } else {
        setFeedback({
          kind: "alert",
          text:
            data.message ||
            "Your payment is still syncing. Please contact support below so we can unlock your course right away.",
        });
      }
    } catch {
      setFeedback({
        kind: "alert",
        text: "Unable to verify right now. Please tap Contact Support on WhatsApp or raise a ticket below.",
      });
    } finally {
      setVerifying(false);
    }
  };

  const handleRaiseTicket = async () => {
    setRaising(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: "VIDEO_LOCKED_AFTER_PAYMENT",
          email: userEmail || "student@example.com",
          orderId,
          razorpayPaymentId,
          message: `Completed payment for "${courseTitle}", but videos are still showing locked. Please verify and unlock access.`,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setFeedback({
          kind: "success",
          text: `Support ticket ${data.ticketId} raised. Dr. Chandrima's team has been notified and will unlock your course promptly.`,
        });
      } else {
        setFeedback({
          kind: "alert",
          text: data.error || "Could not create ticket. Please message WhatsApp support.",
        });
      }
    } catch {
      setFeedback({
        kind: "alert",
        text: "Could not submit right now. Please contact WhatsApp support directly.",
      });
    } finally {
      setRaising(false);
    }
  };

  const waUrl = buildPaymentSupportWhatsAppUrl({
    courseTitle,
    orderId,
    razorpayPaymentId,
    email: userEmail,
  });

  return (
    <div className="rounded-[1.5rem] border border-alert-border bg-alert-bg/85 p-6">
      <div className="flex items-start gap-3">
        <LifeBuoy className="mt-0.5 h-5 w-5 shrink-0 text-alert-ink" strokeWidth={1.5} />
        <div className="space-y-3">
          <div>
            <h3 className="font-display text-xl font-medium text-ink">
              Payment successful, but video is still disabled?
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">
              Please don&rsquo;t worry — your payment reference is safe. Tap{" "}
              <strong>Refresh &amp; Verify Payment</strong> first, or reach our
              support team directly with your order details auto-attached.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleVerify}
              disabled={verifying}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-medium text-canvas transition-colors hover:bg-primary-hover disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${verifying ? "animate-spin" : ""}`}
                strokeWidth={1.5}
              />
              {verifying ? "Verifying..." : "Refresh & Verify Payment"}
            </button>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-canvas px-5 py-2.5 text-xs font-medium text-ink hover:border-primary"
            >
              <MessageCircle className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />
              Contact Support on WhatsApp
            </a>

            <button
              type="button"
              onClick={handleRaiseTicket}
              disabled={raising}
              className="inline-flex items-center gap-2 rounded-full border border-alert-border bg-canvas px-5 py-2.5 text-xs font-medium text-alert-ink hover:border-alert-ink disabled:opacity-60"
            >
              {raising ? "Sending..." : "Raise Priority Support Ticket"}
            </button>
          </div>

          {feedback && (
            <p
              className={`flex items-start gap-2 rounded-xl border px-4 py-2.5 text-xs ${
                feedback.kind === "success"
                  ? "border-success-border bg-success-bg text-success-ink"
                  : feedback.kind === "info"
                  ? "border-info-border bg-info-bg text-info-ink"
                  : "border-alert-border bg-canvas text-alert-ink"
              }`}
            >
              {feedback.kind === "success" && (
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
              )}
              <span>{feedback.text}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
