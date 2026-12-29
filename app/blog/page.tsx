import type { Metadata } from "next";
import { BLOG_COMING_SOON_TOPICS } from "@/lib/constants";
import { ComingSoonBadge, CalmReveal } from "@/components/motion/calm-primitives";
import { LeadCaptureForm } from "@/components/domain/lead-capture-form";

export const metadata: Metadata = {
  title: "Blog — Coming Soon",
  description:
    "Science × Spirit essays connecting human physiology, nervous-system calm, yoga, and holistic healing by Dr. Chandrima Lodh.",
};

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <CalmReveal className="mx-auto mb-14 max-w-2xl text-center">
        <ComingSoonBadge label="Phase 3 Journal · Coming Soon" />
        <h1 className="mt-4 font-display text-5xl font-medium text-ink sm:text-6xl">
          Science × Spirit Journal
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          Thoughtful essays bridging human physiology, sleep, breathwork, and
          gentle spirituality are currently being drafted. Leave your email to
          read our first issue calmly in your inbox.
        </p>
      </CalmReveal>

      <div className="mb-14 grid gap-6 md:grid-cols-3">
        {BLOG_COMING_SOON_TOPICS.map((topic, idx) => (
          <CalmReveal key={topic.title} delay={idx * 0.08}>
            <article className="flex h-full flex-col justify-between rounded-[1.5rem] border border-border bg-surface/50 p-6">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
                  {topic.category}
                </span>
                <h2 className="mt-3 font-display text-2xl font-medium leading-snug text-ink">
                  {topic.title}
                </h2>
              </div>
              <p className="mt-6 text-xs font-medium text-gold-ink">
                {topic.readTime}
              </p>
            </article>
          </CalmReveal>
        ))}
      </div>

      <div className="mx-auto max-w-xl">
        <LeadCaptureForm
          type="CONTACT"
          courseOrService="Blog Launch Notification"
          heading="Receive First Essays"
          description="No noisy newsletters — only calm, occasional reads once the blog opens."
          submitLabel="Notify Me"
        />
      </div>
    </section>
  );
}
