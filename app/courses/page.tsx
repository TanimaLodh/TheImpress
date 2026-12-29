import type { Metadata } from "next";
import { getAllCoursesWithOverrides } from "@/lib/store/local-store";
import { CourseCatalogClient } from "@/components/domain/course-catalog-client";
import { ComingSoonBadge } from "@/components/motion/calm-primitives";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Spiritual Healing Courses",
  description:
    "Explore all 16 spiritual healing, energy work, divination, numerology, meditation, and lifestyle courses curated by Dr. Chandrima Lodh.",
};

export default function CoursesPage() {
  const courses = getAllCoursesWithOverrides().filter((c) => !c.isBiology);

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="mb-12 max-w-3xl space-y-4">
        <ComingSoonBadge label="Syllabus & Dates in Discussion" />
        <h1 className="font-display text-5xl font-medium text-ink sm:text-6xl">
          Courses Offered
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">
          Thoughtfully structured courses across Numerology, Angel Therapy, Lama
          Fera, Reiki, Tarot, Runes, Chakra Healing, Full Moon Rituals, Yoga,
          and more. Once live, each course includes a <strong>Demo Class</strong>{" "}
          option, official <strong>Bill/Invoice PDF</strong>,{" "}
          <strong>Lifetime Validity</strong> video access, and a{" "}
          <strong>Certificate of Completion</strong>.
        </p>
      </div>

      <CourseCatalogClient courses={courses} />
    </section>
  );
}
