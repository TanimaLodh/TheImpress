import type { Metadata } from "next";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { getCertificateByCode } from "@/lib/store/local-store";
import { BRAND, FOUNDER } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { CalmLinkButton } from "@/components/ui/sanctuary";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Verify Certificate",
  description: "Public authenticity verification for certificates issued by The Empress Healing n Lifestyle.",
};

export default async function VerifyCertificatePage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const cert = getCertificateByCode(code);

  if (!cert) {
    return (
      <section className="mx-auto max-w-xl px-5 py-24 text-center sm:px-8">
        <ShieldAlert className="mx-auto mb-4 h-10 w-10 text-alert-ink" strokeWidth={1.4} />
        <h1 className="font-display text-4xl font-medium text-ink">
          Certificate Not Found
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          No valid certificate matched code{" "}
          <span className="font-mono text-ink">{code}</span>. Please double-check
          the verification ID or contact support.
        </p>
        <div className="mt-8">
          <CalmLinkButton href="/contact" variant="secondary">
            Contact Support
          </CalmLinkButton>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-2xl px-5 py-20 sm:px-8">
      <div className="rounded-[1.75rem] border border-gold/60 bg-canvas p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto mb-4 h-10 w-10 text-success-ink" strokeWidth={1.4} />
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-success-ink">
          {cert.status === "VALID" ? "Verified Authentic Certificate" : "Certificate Revoked"}
        </span>
        <h1 className="mt-3 font-display text-4xl font-medium text-ink">
          {cert.studentNameSnapshot}
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          Completed course:
        </p>
        <p className="mt-1 font-display text-2xl font-medium text-primary-hover">
          {cert.courseTitleSnapshot}
        </p>

        <div className="mt-8 grid gap-4 border-t border-border pt-6 text-xs text-ink-muted sm:grid-cols-3">
          <div>
            <p className="uppercase tracking-wider">Issued By</p>
            <p className="mt-1 font-medium text-ink">{FOUNDER.name}</p>
          </div>
          <div>
            <p className="uppercase tracking-wider">Issued On</p>
            <p className="mt-1 font-medium text-ink">{formatDate(cert.issuedAt)}</p>
          </div>
          <div>
            <p className="uppercase tracking-wider">Verification ID</p>
            <p className="mt-1 font-mono font-medium text-ink">{cert.certCode}</p>
          </div>
        </div>

        <p className="mt-6 text-[11px] text-ink-muted">
          Issued by {BRAND.name}. Minimal non-personal fields are displayed to
          respect student privacy.
        </p>
      </div>
    </section>
  );
}
