import type { Metadata } from "next";
import { GraduationCap, Landmark, Sparkles } from "lucide-react";
import { BRAND, FOUNDER } from "@/lib/constants";
import { CalmReveal, SacredDivider } from "@/components/motion/calm-primitives";
import { CalmLinkButton } from "@/components/ui/sanctuary";

export const metadata: Metadata = {
  title: `About ${FOUNDER.name}`,
  description:
    "Academic credentials and spiritual healing experience of Dr. Chandrima Lodh — MSc in Human Physiology, BEd, PhD; Lecturer at Murshidabad Maharaja Krishnanath University; Holistic & Alternative Therapist.",
};

export default function AboutPage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: FOUNDER.name,
    jobTitle: "Lecturer & Holistic & Alternative Therapist",
    affiliation: {
      "@type": "Organization",
      name: FOUNDER.presentRole.organization,
    },
    alumniOf: FOUNDER.universities.map((u) => ({
      "@type": "CollegeOrUniversity",
      name: u,
    })),
    email: `mailto:${BRAND.email}`,
    telephone: `+91${BRAND.phoneDisplay}`,
    url: `${BRAND.siteUrl}/about`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <section className="sanctuary-hero-bg border-b border-border py-20">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <CalmReveal>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-ink">
              Founder &amp; Guide
            </span>
            <h1 className="mt-3 font-display text-5xl font-medium text-ink sm:text-6xl">
              {FOUNDER.name}
            </h1>
            <p className="mt-4 font-display text-2xl italic text-primary-hover">
              {FOUNDER.education.join(" · ")}
            </p>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-muted">
              A rare harmony of academic rigor in human physiology and deep
              compassion in holistic spiritual healing — offering grounded calm
              to seekers, healers, and students alike.
            </p>
          </CalmReveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Academic Foundations */}
          <CalmReveal>
            <div className="h-full rounded-[1.5rem] border border-border bg-canvas p-8">
              <div className="mb-5 flex items-center gap-3">
                <GraduationCap className="h-6 w-6 text-primary" strokeWidth={1.4} />
                <h2 className="font-display text-3xl font-medium text-ink">
                  Academic Education
                </h2>
              </div>
              <ul className="space-y-3 text-sm text-ink">
                {FOUNDER.education.map((deg) => (
                  <li
                    key={deg}
                    className="rounded-xl border border-border/70 bg-surface/50 px-4 py-3 font-medium"
                  >
                    {deg}
                  </li>
                ))}
              </ul>

              <h3 className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
                Studied At
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                {FOUNDER.universities.map((uni) => (
                  <li key={uni} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                    {uni}
                  </li>
                ))}
              </ul>
            </div>
          </CalmReveal>

          {/* Academic Experience */}
          <CalmReveal delay={0.08}>
            <div className="h-full rounded-[1.5rem] border border-border bg-surface-sage/55 p-8">
              <div className="mb-5 flex items-center gap-3">
                <Landmark className="h-6 w-6 text-primary" strokeWidth={1.4} />
                <h2 className="font-display text-3xl font-medium text-ink">
                  Academic Experience
                </h2>
              </div>

              <div className="space-y-5">
                <div className="rounded-2xl border border-border bg-canvas p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                    {FOUNDER.presentRole.label}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-medium text-ink">
                    {FOUNDER.presentRole.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    {FOUNDER.presentRole.organization}
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-canvas p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
                    {FOUNDER.formerRole.label}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-medium text-ink">
                    {FOUNDER.formerRole.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    {FOUNDER.formerRole.organization}
                  </p>
                </div>
              </div>
            </div>
          </CalmReveal>
        </div>

        <SacredDivider className="my-16" />

        {/* Experience in Spirituality (All 9) */}
        <CalmReveal className="text-center">
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-spiritual-ink">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.4} />
            Experience in Spirituality
          </div>
          <h2 className="mt-3 font-display text-4xl font-medium text-ink">
            Nine Holistic &amp; Intuitive Disciplines
          </h2>
        </CalmReveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FOUNDER.spiritualExperience.map((role, idx) => (
            <CalmReveal key={role.title} delay={(idx % 3) * 0.06}>
              <div className="h-full rounded-[1.25rem] border border-border bg-canvas p-6 transition-colors hover:border-gold/60">
                <span className="font-mono text-xs text-gold-ink">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium text-ink">
                  {role.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {role.desc}
                </p>
              </div>
            </CalmReveal>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <CalmLinkButton href="/consultations">
            Book a Consultation
          </CalmLinkButton>
          <CalmLinkButton href="/courses" variant="secondary">
            Explore Courses
          </CalmLinkButton>
        </div>
      </section>
    </>
  );
}
