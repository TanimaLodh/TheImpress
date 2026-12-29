import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Infinity as InfinityIcon,
  Lock,
  PlayCircle,
  ReceiptText,
} from "lucide-react";
import { getCourseBySlug } from "@/lib/store/local-store";
import { BRAND, FOUNDER, HOLISTIC_DISCLAIMER_SHORT } from "@/lib/constants";
import { StatusPill, CalmLinkButton } from "@/components/ui/sanctuary";
import { LeadCaptureForm } from "@/components/domain/lead-capture-form";
import { formatDuration, formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "Course Not Found" };
  return {
    title: course.title,
    description: course.shortDesc,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course || course.isBiology) notFound();

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.shortDesc,
    provider: {
      "@type": "Person",
      name: FOUNDER.name,
      url: `${BRAND.siteUrl}/about`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />

      <section className="sanctuary-hero-bg border-b border-border py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Link
            href="/courses"
            className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-ink-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            Back to all 16 courses
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-accent text-xs uppercase tracking-[0.2em] text-gold-ink">
              Course {course.romanIndex} · {course.category}
            </span>
            <StatusPill status={course.status} />
            <StatusPill status="LIFETIME" />
          </div>

          <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-tight text-ink sm:text-6xl">
            {course.title}
          </h1>
          {course.subtitle && (
            <p className="mt-2 font-display text-2xl italic text-spiritual-ink">
              {course.subtitle}
            </p>
          )}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted">
            {course.fullDesc}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <CalmLinkButton href={`/dashboard/courses/${course.slug}`} variant="secondary">
              Preview Course Portal &amp; Player
            </CalmLinkButton>
            {course.priceInr && course.status === "PUBLISHED" && (
              <span className="inline-flex items-center rounded-full border border-gold/45 bg-gold-tint px-5 py-2.5 text-sm font-medium text-gold-ink">
                Fee: {formatINR(course.priceInr)} · Lifetime Access
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Highlights & Modules */}
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-[1.5rem] border border-border bg-canvas p-7">
              <h2 className="font-display text-2xl font-medium text-ink">
                What You&rsquo;ll Receive
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {course.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
                    <span>{h}</span>
                  </div>
                ))}
                <div className="flex items-start gap-2.5 text-sm text-ink-muted">
                  <ReceiptText className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
                  <span>Official downloadable Bill / Receipt</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-ink-muted">
                  <InfinityIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
                  <span>Lifetime Validity access once unlocked</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-ink-muted">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
                  <span>QR-verified Certificate of Completion</span>
                </div>
              </div>
            </div>

            {/* Module outline */}
            <div className="rounded-[1.5rem] border border-border bg-surface/50 p-7">
              <h2 className="font-display text-2xl font-medium text-ink">
                Planned Curriculum Outline
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                Final lesson count and timing are being thoughtfully curated.
              </p>

              <div className="mt-5 space-y-3">
                {course.modules.map((mod, idx) => (
                  <div
                    key={mod.id}
                    className="flex items-start justify-between gap-4 rounded-xl border border-border bg-canvas p-4"
                  >
                    <div className="flex items-start gap-3">
                      {mod.isFreePreview ? (
                        <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
                      ) : (
                        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.4} />
                      )}
                      <div>
                        <p className="text-sm font-medium text-ink">
                          {idx + 1}. {mod.title}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {mod.description}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                      {mod.isFreePreview ? "Preview · " : ""}
                      {formatDuration(mod.durationSec)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs leading-relaxed text-ink-muted">
              {HOLISTIC_DISCLAIMER_SHORT}{" "}
              <Link href="/legal/disclaimer" className="text-primary underline underline-offset-4">
                Full Disclaimer
              </Link>
            </p>
          </div>

          {/* Right: Demo / Waitlist Form */}
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <LeadCaptureForm
                type={course.demoAvailable ? "DEMO_CLASS" : "COURSE_WAITLIST"}
                courseOrService={course.title}
                showSlot={course.demoAvailable}
                heading={
                  course.status === "COMING_SOON"
                    ? "Join Waitlist / Request Demo"
                    : "Book Free Demo Class"
                }
                description="Leave your details below to receive the calm syllabus, fee details, and next demo class invite."
                submitLabel={
                  course.demoAvailable
                    ? "Request Demo / Notify Me"
                    : "Notify Me When Open"
                }
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
