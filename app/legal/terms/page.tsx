import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = { title: "Terms & Lifetime Validity Policy" };

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-5 py-16 sm:px-8 sm:py-20">
      <h1 className="font-display text-5xl font-medium text-ink">
        Terms of Service &amp; Lifetime Validity
      </h1>
      <div className="space-y-4 text-sm leading-relaxed text-ink-muted">
        <p>
          Enrollments in live paid courses on {BRAND.name} grant{" "}
          <strong className="text-ink">Lifetime Validity</strong> for the
          life of the course platform, enabling students to revisit unlocked
          course videos, downloadable bills, and verified certificates anytime.
        </p>
        <p>
          Course videos are delivered through signed, expiring streaming links
          for personal learning only. Sharing account credentials, recording,
          redistributing, or reselling course content is prohibited.
        </p>
        <p>
          If a technical delay ever keeps a paid course video locked, our
          Self-Heal verification tool and Contact Support option are provided so
          access can be restored promptly.
        </p>
      </div>
    </article>
  );
}
