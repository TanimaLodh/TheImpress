import type { Metadata } from "next";
import { YogaGalleryClient } from "@/components/domain/yoga-gallery-client";
import { CalmReveal } from "@/components/motion/calm-primitives";

export const metadata: Metadata = {
  title: "Yoga Section — Photo Gallery",
  description:
    "Serene visual sanctuary showcasing yoga sessions, pranayama breathwork, meditation circles, and holistic workshops.",
};

export default function YogaGalleryPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <CalmReveal className="mx-auto mb-12 max-w-2xl text-center">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-ink">
          Yoga Section
        </span>
        <h1 className="mt-3 font-display text-5xl font-medium text-ink sm:text-6xl">
          Photo Gallery
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          A calm visual space celebrating breath, gentle posture, meditation, and
          community stillness. Curated placeholders are shown until Dr. Chandrima
          Lodh shares her official session photography.
        </p>
      </CalmReveal>

      <YogaGalleryClient />
    </section>
  );
}
