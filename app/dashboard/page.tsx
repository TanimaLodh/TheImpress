import Link from "next/link";
import { Award, LifeBuoy, PlayCircle, ReceiptText } from "lucide-react";
import { getSessionUser } from "@/lib/auth/session";
import {
  getAllCoursesWithOverrides,
  listCertificates,
  listEntitlements,
  listOrders,
} from "@/lib/store/local-store";
import { CalmLinkButton, StatusPill } from "@/components/ui/sanctuary";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getSessionUser();

  if (!user) {
    return (
      <section className="mx-auto max-w-xl px-5 py-24 text-center sm:px-8">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-ink">
          Student Portal
        </span>
        <h1 className="mt-3 font-display text-5xl font-medium text-ink">
          Your Learning Sanctuary
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
          Sign in to access unlocked Lifetime Validity courses, downloadable
          bills, payment recovery support, and Certificates of Completion.
        </p>
        <div className="mt-8">
          <CalmLinkButton href="/auth/login?next=/dashboard">
            Sign In to Portal
          </CalmLinkButton>
        </div>
      </section>
    );
  }

  const allCourses = getAllCoursesWithOverrides().filter((c) => !c.isBiology);
  const entitlements = listEntitlements(user.email);
  const orders = listOrders(user.email);
  const certificates = listCertificates(user.email);

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-ink">
            Welcome back, {user.fullName}
          </span>
          <h1 className="mt-2 font-display text-4xl font-medium text-ink sm:text-5xl">
            Student Portal
          </h1>
          <p className="mt-1 text-sm text-ink-muted">{user.email}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <CalmLinkButton href="/dashboard/billing" variant="secondary">
            <ReceiptText className="h-4 w-4" strokeWidth={1.4} />
            Bills &amp; Orders ({orders.length})
          </CalmLinkButton>
          <CalmLinkButton href="/dashboard/support" variant="secondary">
            <LifeBuoy className="h-4 w-4" strokeWidth={1.4} />
            Support
          </CalmLinkButton>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-canvas p-6">
          <PlayCircle className="h-5 w-5 text-primary" strokeWidth={1.4} />
          <p className="mt-3 font-display text-3xl text-ink">{entitlements.length}</p>
          <p className="text-xs text-ink-muted">Unlocked Lifetime Courses</p>
        </div>
        <div className="rounded-2xl border border-border bg-canvas p-6">
          <ReceiptText className="h-5 w-5 text-primary" strokeWidth={1.4} />
          <p className="mt-3 font-display text-3xl text-ink">{orders.length}</p>
          <p className="text-xs text-ink-muted">Orders &amp; Bills</p>
        </div>
        <div className="rounded-2xl border border-border bg-canvas p-6">
          <Award className="h-5 w-5 text-gold-ink" strokeWidth={1.4} />
          <p className="mt-3 font-display text-3xl text-ink">{certificates.length}</p>
          <p className="text-xs text-ink-muted">Certificates Issued</p>
        </div>
      </div>

      {/* Interactive Course Preview Grid */}
      <div className="mt-12">
        <h2 className="font-display text-3xl font-medium text-ink">
          Course Access &amp; Sandbox Flow
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Open any course below to experience payment gating, Bill PDF generation,
          paid-but-locked recovery &amp; Contact Support, and Certificate PDF download.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {allCourses.slice(0, 6).map((course) => {
            const isUnlocked = entitlements.some(
              (e) => e.courseSlug === course.slug && e.status === "ACTIVE"
            );
            return (
              <Link
                key={course.slug}
                href={`/dashboard/courses/${course.slug}`}
                className="flex flex-col justify-between rounded-[1.25rem] border border-border bg-canvas p-6 transition-all hover:-translate-y-0.5 hover:border-gold/60"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-accent text-xs uppercase tracking-[0.18em] text-gold-ink">
                      Course {course.romanIndex}
                    </span>
                    <StatusPill status={isUnlocked ? "ACTIVE" : course.status} />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-ink">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-xs text-ink-muted">
                    {course.modules.length} modules ·{" "}
                    {course.priceInr ? formatINR(course.priceInr) : "Sandbox preview ₹1,499"}
                  </p>
                </div>
                <p className="mt-5 text-xs font-medium text-primary">
                  {isUnlocked ? "Continue Learning →" : "Open Player & Test Unlock →"}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
