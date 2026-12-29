import type { Metadata } from "next";
import { BookOpen, GraduationCap, Microscope } from "lucide-react";
import { BIOLOGY_COURSE_SEED, FOUNDER } from "@/lib/constants";
import { ComingSoonBadge, CalmReveal } from "@/components/motion/calm-primitives";
import { LeadCaptureForm } from "@/components/domain/lead-capture-form";

export const metadata: Metadata = {
  title: "Biology Classes — Coming Soon",
  description:
    "Calm, concept-clear Biology and Human Physiology classes by Dr. Chandrima Lodh (MSc, BEd, PhD; University Lecturer). Currently in discussion — join the waitlist.",
};

export default function BiologyPage() {
  return (
    <>
      <section className="border-b border-border bg-surface-sage/75 py-20">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <CalmReveal className="space-y-5">
            <ComingSoonBadge label="Coming Soon · Currently in Discussion" />
            <h1 className="font-display text-5xl font-medium text-ink sm:text-6xl">
              {BIOLOGY_COURSE_SEED.title}
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-ink-muted">
              {BIOLOGY_COURSE_SEED.fullDesc}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 pt-3 text-xs font-medium text-primary-hover">
              <span className="inline-flex items-center gap-1.5">
                <Microscope className="h-4 w-4" strokeWidth={1.4} />
                MSc in Human Physiology
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4" strokeWidth={1.4} />
                BEd, PhD
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-4 w-4" strokeWidth={1.4} />
                Lecturer, {FOUNDER.presentRole.organization}
              </span>
            </div>
          </CalmReveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <h2 className="font-display text-3xl font-medium text-ink">
              Planned Learning Pillars
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              Because our Biology syllabus is still under discussion, topics
              below represent the gentle foundation we&rsquo;re preparing. Join
              the waitlist to share your target class or exam!
            </p>

            <div className="space-y-4">
              {BIOLOGY_COURSE_SEED.modules.map((mod, idx) => (
                <div
                  key={mod.id}
                  className="rounded-[1.25rem] border border-border bg-canvas p-5"
                >
                  <span className="font-mono text-xs text-gold-ink">
                    Pillar 0{idx + 1} · Syllabus in Discussion
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-medium text-ink">
                    {mod.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">{mod.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <LeadCaptureForm
              type="BIOLOGY_WAITLIST"
              courseOrService="Biology & Human Physiology Classes"
              heading="Join the Priority Waitlist"
              description="Be notified first when class schedules, demo sessions, and syllabus outlines are announced."
              submitLabel="Notify Me When Biology Opens"
              notesPlaceholder="Share your class/exam (e.g. Class 11–12, NEET, BSc Physiology)..."
            />
          </div>
        </div>
      </section>
    </>
  );
}
