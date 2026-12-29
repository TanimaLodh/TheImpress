"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { COURSE_CATEGORIES, type CourseSeed } from "@/lib/constants";
import { CourseCard } from "@/components/domain/course-card";
import { cn } from "@/lib/utils";

export function CourseCatalogClient({ courses }: { courses: CourseSeed[] }) {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((course) => {
      const catMatch = category === "All" || course.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.shortDesc.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        (course.subtitle?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [courses, category, query]);

  return (
    <div className="space-y-8">
      {/* Calm Search + Category Pills */}
      <div className="flex flex-col gap-5 rounded-[1.5rem] border border-border bg-surface/60 p-5 sm:p-6">
        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            strokeWidth={1.4}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Reiki, Tarot, Numerology, Yoga..."
            aria-label="Search spiritual healing courses"
            className="w-full rounded-full border border-border bg-canvas py-2.5 pl-11 pr-4 text-sm text-ink placeholder:text-ink-muted/75 focus:border-primary focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter courses by category">
          {COURSE_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide transition-all duration-200",
                  active
                    ? "border-primary bg-primary text-canvas"
                    : "border-border bg-canvas text-ink-muted hover:border-primary/40 hover:text-ink"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs tracking-wide text-ink-muted">
        Showing <span className="font-medium text-ink">{filtered.length}</span> of{" "}
        {courses.length} spiritual healing offerings
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      ) : (
        <div className="rounded-[1.5rem] border border-border bg-surface/50 px-6 py-14 text-center">
          <p className="font-display text-2xl text-ink">No matching courses found</p>
          <p className="mt-2 text-sm text-ink-muted">
            Try clearing your search or selecting &ldquo;All&rdquo; categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-5 rounded-full border border-border bg-canvas px-5 py-2 text-xs font-medium text-primary hover:border-primary"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
