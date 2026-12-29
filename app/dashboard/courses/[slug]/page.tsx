import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getSessionUser } from "@/lib/auth/session";
import {
  getCourseBySlug,
  hasActiveEntitlement,
  listCertificates,
  listCourseProgress,
  listOrders,
} from "@/lib/store/local-store";
import { CoursePlayerClient } from "@/components/domain/course-player-client";

export const dynamic = "force-dynamic";

export default async function DashboardCoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const user = await getSessionUser();
  const { slug } = await params;

  if (!user) {
    redirect(`/auth/login?next=/dashboard/courses/${slug}`);
  }

  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const unlocked =
    user.role === "ADMIN" || hasActiveEntitlement(user.email, course.slug);
  const order = listOrders(user.email).find((o) => o.itemRefId === course.slug);
  const progress = listCourseProgress(user.email, course.slug);
  const cert = listCertificates(user.email).find(
    (c) => c.courseSlug === course.slug
  );

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <Link
        href="/dashboard"
        className="mb-5 inline-flex items-center gap-2 text-xs font-medium text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
        Back to Student Portal
      </Link>

      <h1 className="mb-6 font-display text-4xl font-medium text-ink sm:text-5xl">
        {course.title}
      </h1>

      <CoursePlayerClient
        course={course}
        userEmail={user.email}
        studentName={user.fullName}
        initialUnlocked={unlocked}
        initialOrder={order}
        initialProgress={progress}
        initialCert={cert}
      />
    </section>
  );
}
