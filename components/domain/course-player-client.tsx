"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  Download,
  Lock,
  PlayCircle,
  ReceiptText,
  Sparkles,
} from "lucide-react";
import type { CourseSeed } from "@/lib/constants";
import type {
  StoredCertificate,
  StoredOrder,
  StoredProgress,
} from "@/lib/store/local-store";
import { SupportRecoveryBanner } from "@/components/domain/support-recovery-banner";
import { CalmButton, StatusPill } from "@/components/ui/sanctuary";
import { formatDuration, formatINR } from "@/lib/utils";

export function CoursePlayerClient({
  course,
  userEmail,
  studentName,
  initialUnlocked,
  initialOrder,
  initialProgress,
  initialCert,
}: {
  course: CourseSeed;
  userEmail: string;
  studentName: string;
  initialUnlocked: boolean;
  initialOrder?: StoredOrder;
  initialProgress: StoredProgress[];
  initialCert?: StoredCertificate;
}) {
  const [unlocked, setUnlocked] = useState(initialUnlocked);
  const [order, setOrder] = useState<StoredOrder | undefined>(initialOrder);
  const [progress, setProgress] = useState<StoredProgress[]>(initialProgress);
  const [cert, setCert] = useState<StoredCertificate | undefined>(initialCert);
  const [activeModId, setActiveModId] = useState(course.modules[0]?.id || "");
  const [streamMsg, setStreamMsg] = useState<string | null>(null);
  const [streamErr, setStreamErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [shimmerKey, setShimmerKey] = useState(0);

  const activeModule = course.modules.find((m) => m.id === activeModId);
  const completedCount = progress.filter((p) => p.completed).length;
  const allDone = completedCount >= course.modules.length;

  const requestPlayback = async (moduleId: string) => {
    setActiveModId(moduleId);
    setStreamMsg(null);
    setStreamErr(null);

    const res = await fetch("/api/video/signed-url", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseSlug: course.slug, moduleId }),
    });
    const data = await res.json();
    if (!res.ok) {
      setStreamErr(data.error || "Video is locked until payment is verified.");
      return;
    }
    setStreamMsg(
      `Signed playback URL issued (${data.provider}, expires ${new Date(
        data.expiresAt
      ).toLocaleTimeString()}).`
    );
  };

  const createOrder = async (
    scenario: "COMPLETE_AND_UNLOCK" | "SIMULATE_DELAYED_WEBHOOK"
  ) => {
    setBusy(true);
    setStreamErr(null);
    try {
      let currentOrder = order;
      if (!currentOrder) {
        const res = await fetch("/api/payments/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderType: "COURSE",
            itemRefId: course.slug,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setStreamErr(data.error || "Unable to create order.");
          return;
        }
        currentOrder = data.order;
        setOrder(currentOrder);
      }

      if (!currentOrder) return;
      const simRes = await fetch("/api/payments/sandbox-action", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: currentOrder.id, scenario }),
      });
      const simData = await simRes.json();
      if (simData.order) setOrder(simData.order);
      if (simData.unlocked) {
        setUnlocked(true);
        setStreamMsg("Payment verified — Lifetime Validity video access unlocked!");
      } else {
        setStreamErr(
          simData.message || "Payment captured on gateway, webhook delayed."
        );
      }
    } finally {
      setBusy(false);
    }
  };

  const markComplete = async (moduleId: string) => {
    const res = await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        courseSlug: course.slug,
        moduleId,
        watchedPct: 100,
      }),
    });
    const data = await res.json();
    if (res.ok && data.progress) {
      setProgress((prev) => {
        const rest = prev.filter((p) => p.moduleId !== moduleId);
        return [...rest, data.progress];
      });
    }
  };

  const handleGenerateCert = async () => {
    setBusy(true);
    setStreamErr(null);
    try {
      const res = await fetch("/api/certificates/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseSlug: course.slug,
          studentName,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStreamErr(data.error || "Unable to generate certificate.");
        return;
      }
      setCert(data.certificate);
      setShimmerKey((k) => k + 1);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface/60 px-6 py-4">
        <div className="flex flex-wrap items-center gap-3">
          <StatusPill status={unlocked ? "ACTIVE" : "PENDING"} />
          <StatusPill status="LIFETIME" />
          <span className="text-xs text-ink-muted">
            Progress: <strong className="text-ink">{completedCount}</strong> /{" "}
            {course.modules.length} modules
          </span>
        </div>

        {order?.status === "PAID" && (
          <a
            href={`/api/invoices/${order.id}`}
            className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gold-tint px-4 py-2 text-xs font-medium text-gold-ink hover:border-gold"
          >
            <ReceiptText className="h-3.5 w-3.5" strokeWidth={1.5} />
            Download Bill PDF ({order.invoiceNumber})
          </a>
        )}
      </div>

      {/* Main Grid */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Video Player Area */}
        <div className="space-y-6 lg:col-span-8">
          <div className="overflow-hidden rounded-[1.5rem] border border-border bg-ink text-canvas">
            <div className="flex aspect-video flex-col items-center justify-center p-8 text-center">
              {unlocked || activeModule?.isFreePreview ? (
                <>
                  <PlayCircle className="mb-3 h-12 w-12 text-gold" strokeWidth={1.25} />
                  <h2 className="font-display text-3xl text-canvas">
                    {activeModule?.title}
                  </h2>
                  <p className="mt-2 max-w-md text-xs text-canvas/75">
                    {streamMsg ||
                      "Tap 'Load Signed Playback' below to verify your short-lived stream token."}
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => activeModule && requestPlayback(activeModule.id)}
                      className="rounded-full bg-gold px-5 py-2 text-xs font-medium text-ink transition-opacity hover:opacity-90"
                    >
                      Load Signed Playback
                    </button>
                    {unlocked && activeModule && (
                      <button
                        type="button"
                        onClick={() => markComplete(activeModule.id)}
                        className="rounded-full border border-canvas/35 px-5 py-2 text-xs font-medium text-canvas hover:bg-canvas/10"
                      >
                        Mark Module Complete
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <Lock className="mb-3 h-11 w-11 text-gold/85" strokeWidth={1.3} />
                  <h2 className="font-display text-3xl text-canvas">
                    This Lesson Is Locked
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-canvas/75">
                    Complete enrollment ({formatINR(course.priceInr ?? 1499)}) to
                    unlock Lifetime Validity video access, official Bill PDF, and
                    Certificate of Completion.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <CalmButton
                      type="button"
                      disabled={busy}
                      onClick={() => createOrder("COMPLETE_AND_UNLOCK")}
                    >
                      Simulate Pay &amp; Unlock Video
                    </CalmButton>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => createOrder("SIMULATE_DELAYED_WEBHOOK")}
                      className="rounded-full border border-canvas/35 px-5 py-2.5 text-xs font-medium text-canvas hover:bg-canvas/10"
                    >
                      Test &ldquo;Paid but Locked&rdquo; Scenario
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {streamErr && (
            <p className="rounded-xl border border-alert-border bg-alert-bg px-4 py-3 text-xs text-alert-ink">
              {streamErr}
            </p>
          )}

          {/* Paid-but-still-locked Self-Heal & Contact Support Banner */}
          {!unlocked && (
            <SupportRecoveryBanner
              courseTitle={course.title}
              orderId={order?.id}
              razorpayPaymentId={order?.razorpayPaymentId}
              userEmail={userEmail}
              onUnlocked={() => {
                setUnlocked(true);
                setOrder((prev) => (prev ? { ...prev, status: "PAID" } : prev));
              }}
            />
          )}

          {/* Certificate Generation Card */}
          <div className="relative overflow-hidden rounded-[1.5rem] border border-gold/50 bg-gold-tint/55 p-7">
            {shimmerKey > 0 && (
              <div
                key={shimmerKey}
                className="animate-shimmer pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-canvas/50 to-transparent"
                aria-hidden="true"
              />
            )}
            <div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <Award className="mt-0.5 h-6 w-6 text-gold-ink" strokeWidth={1.4} />
                <div>
                  <h3 className="font-display text-2xl font-medium text-ink">
                    Certificate of Completion
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {cert
                      ? `Issued · Code ${cert.certCode} (QR verifiable)`
                      : allDone
                      ? "All modules complete — your A4 PDF certificate is ready to generate."
                      : `Complete all ${course.modules.length} modules to unlock your QR-verified certificate.`}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {cert ? (
                  <>
                    <a
                      href={`/api/certificates/generate?slug=${course.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-medium text-canvas hover:bg-primary-hover"
                    >
                      <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                      Download Certificate PDF
                    </a>
                    <Link
                      href={`/verify/${cert.certCode}`}
                      className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-canvas px-4 py-2.5 text-xs font-medium text-gold-ink"
                    >
                      Verify Page
                    </Link>
                  </>
                ) : (
                  <CalmButton
                    type="button"
                    variant="gold"
                    disabled={busy || !unlocked || !allDone}
                    onClick={handleGenerateCert}
                  >
                    <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Generate Certificate
                  </CalmButton>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Module List */}
        <aside className="space-y-3 lg:col-span-4">
          <h3 className="font-display text-2xl font-medium text-ink">
            Course Modules
          </h3>
          {course.modules.map((mod, idx) => {
            const done = progress.some(
              (p) => p.moduleId === mod.id && p.completed
            );
            const active = mod.id === activeModId;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => requestPlayback(mod.id)}
                className={`flex w-full items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-colors ${
                  active
                    ? "border-primary bg-surface-sage/75"
                    : "border-border bg-canvas hover:bg-surface/60"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {done ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success-ink" strokeWidth={1.5} />
                  ) : unlocked || mod.isFreePreview ? (
                    <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
                  ) : (
                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.4} />
                  )}
                  <div>
                    <p className="text-sm font-medium text-ink">
                      {idx + 1}. {mod.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-ink-muted">
                      {mod.isFreePreview ? "Free preview · " : ""}
                      {formatDuration(mod.durationSec)}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </aside>
      </div>
    </div>
  );
}
