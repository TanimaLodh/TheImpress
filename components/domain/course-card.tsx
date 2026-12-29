import Link from "next/link";
import { ArrowRight, Infinity as InfinityIcon, Sparkles } from "lucide-react";
import type { CourseSeed } from "@/lib/constants";
import { StatusPill } from "@/components/ui/sanctuary";
import { formatINR } from "@/lib/utils";

export function CourseCard({ course }: { course: CourseSeed }) {
  return (
    <Link
      href={course.isBiology ? "/biology" : `/courses/${course.slug}`}
      className="group relative flex h-full flex-col justify-between rounded-[1.25rem] border border-border bg-canvas p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-gold/60 hover:bg-surface/40"
    >
      <div>
        <div className="mb-4 flex items-start justify-between gap-3">
          <span className="font-accent text-xs uppercase tracking-[0.2em] text-gold-ink">
            {course.isBiology ? "Biology" : `Course ${course.romanIndex}`}
          </span>
          <StatusPill status={course.status} />
        </div>

        <h3 className="font-display text-[1.5rem] font-medium leading-snug text-ink transition-colors group-hover:text-primary-hover">
          {course.title}
        </h3>

        {course.subtitle && (
          <p className="mt-1 text-xs font-medium text-spiritual-ink">
            {course.subtitle}
          </p>
        )}

        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {course.shortDesc}
        </p>
      </div>

      <div className="mt-6 border-t border-border/70 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            {course.status === "COMING_SOON" ? (
              <>
                <Sparkles className="h-3.5 w-3.5 text-gold" strokeWidth={1.4} />
                {course.category}
              </>
            ) : (
              <>
                <InfinityIcon className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />
                Lifetime Validity
                {course.priceInr ? ` · ${formatINR(course.priceInr)}` : ""}
              </>
            )}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-primary transition-transform duration-300 group-hover:translate-x-1">
            {course.status === "COMING_SOON" ? "Join Waitlist" : "Explore"}
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </span>
        </div>
      </div>
    </Link>
  );
}
