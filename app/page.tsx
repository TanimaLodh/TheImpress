import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  HeartHandshake,
  Infinity as InfinityIcon,
  MessageCircle,
  Microscope,
  Sparkles,
} from "lucide-react";
import {
  BRAND,
  COURSES_CATALOG,
  FOUNDER,
  YOGA_GALLERY_ITEMS,
} from "@/lib/constants";
import {
  BreathingAura,
  CalmReveal,
  ComingSoonBadge,
  SacredDivider,
} from "@/components/motion/calm-primitives";
import { CalmLinkButton } from "@/components/ui/sanctuary";
import { BreathingPacer } from "@/components/calm/breathing-pacer";
import { CourseCard } from "@/components/domain/course-card";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export default function HomePage() {
  const featured = COURSES_CATALOG.slice(0, 6);

  return (
    <>
      {/* Hero Sanctuary */}
      <section className="sanctuary-hero-bg relative overflow-hidden border-b border-border/70">
        <BreathingAura />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-12 lg:pb-28 lg:pt-24">
          <div className="space-y-7 lg:col-span-7">
            <CalmReveal>
              <div className="flex flex-wrap items-center gap-3">
                <ComingSoonBadge label="Courses & Biology Classes — Coming Soon" />
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
                  Consultations Open
                </span>
              </div>
            </CalmReveal>

            <CalmReveal delay={0.08}>
              <h1 className="font-display text-5xl font-medium leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]">
                {BRAND.name}
              </h1>
            </CalmReveal>

            <CalmReveal delay={0.14}>
              <p className="max-w-xl font-display text-2xl italic leading-relaxed text-primary-hover sm:text-[1.7rem]">
                {BRAND.tagline}
              </p>
            </CalmReveal>

            <CalmReveal delay={0.2}>
              <p className="max-w-xl text-base leading-relaxed text-ink-muted">
                Founded by <strong className="font-medium text-ink">{FOUNDER.name}</strong>{" "}
                ({FOUNDER.education.join(", ")}), this calm digital sanctuary
                bridges academic insight in human physiology with holistic
                spiritual healing, Reiki, Lama Fera, Angel Therapy, Numerology,
                Tarot, Runes, and restorative lifestyle practices.
              </p>
            </CalmReveal>

            <CalmReveal delay={0.26}>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <CalmLinkButton href="/consultations">
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  Book Consultation
                </CalmLinkButton>
                <CalmLinkButton href="/courses" variant="secondary">
                  Explore 16 Courses
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </CalmLinkButton>
                <CalmLinkButton href="/biology" variant="ghost">
                  Biology (Coming Soon)
                </CalmLinkButton>
              </div>
            </CalmReveal>
          </div>

          <div className="lg:col-span-5">
            <CalmReveal delay={0.22}>
              <BreathingPacer />
            </CalmReveal>
          </div>
        </div>
      </section>

      {/* Science × Spirit Credibility Band */}
      <section className="border-b border-border bg-surface/60">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Microscope,
                title: "MSc Human Physiology, BEd, PhD",
                desc: "Calcutta University, Presidency University & Burdwan University",
              },
              {
                icon: BookOpen,
                title: "University Lecturer",
                desc: "Presently at Murshidabad Maharaja Krishnanath University",
              },
              {
                icon: Sparkles,
                title: "9 Spiritual Disciplines",
                desc: "Holistic & Alternative Therapist, Reiki, Lama Fera Master, Angel Master Teacher",
              },
              {
                icon: InfinityIcon,
                title: "Lifetime Course Validity",
                desc: "Demo class option, official bill & QR-verified completion certificate",
              },
            ].map((item, idx) => (
              <CalmReveal key={item.title} delay={idx * 0.06}>
                <div className="flex h-full flex-col gap-3 rounded-2xl border border-border/80 bg-canvas/80 p-5">
                  <item.icon className="h-5 w-5 text-primary" strokeWidth={1.35} />
                  <h2 className="font-display text-xl font-medium text-ink">
                    {item.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {item.desc}
                  </p>
                </div>
              </CalmReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Spiritual Courses */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <CalmReveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-ink">
            Curated Offerings
          </span>
          <h2 className="mt-3 font-display text-4xl font-medium text-ink sm:text-5xl">
            Spiritual Healing & Lifestyle Courses
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Our 16 holistic healing and divination courses are thoughtfully
            being finalized. Join the calm waitlist or request a demo class to
            receive first access when enrollment opens.
          </p>
        </CalmReveal>

        <SacredDivider className="my-10" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((course, idx) => (
            <CalmReveal key={course.slug} delay={(idx % 3) * 0.07}>
              <CourseCard course={course} />
            </CalmReveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <CalmLinkButton href="/courses" variant="secondary">
            View All 16 Spiritual Courses
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </CalmLinkButton>
        </div>
      </section>

      {/* Dedicated Biology Classes Coming Soon Band */}
      <section className="border-y border-border bg-surface-sage/80">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12">
          <CalmReveal className="space-y-5 lg:col-span-7">
            <ComingSoonBadge label="Biology Classes · Coming Soon" />
            <h2 className="font-display text-4xl font-medium leading-tight text-ink sm:text-5xl">
              Biology &amp; Human Physiology, Taught With Quiet Clarity
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-ink-muted">
              Our Biology class curriculum is currently in discussion. Shaped by{" "}
              <strong className="font-medium text-ink">{FOUNDER.name}</strong>&rsquo;s
              years as an Academic Researcher and University Lecturer, these
              classes will blend concept-deep visual clarity with stress-free
              learning.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <CalmLinkButton href="/biology">
                Join Biology Waitlist
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </CalmLinkButton>
              <CalmLinkButton href="/about" variant="secondary">
                Academic Profile
              </CalmLinkButton>
            </div>
          </CalmReveal>

          <CalmReveal delay={0.14} className="lg:col-span-5">
            <div className="rounded-[1.75rem] border border-border bg-canvas/90 p-7">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                Upcoming Pillars (In Discussion)
              </p>
              <ul className="mt-5 space-y-4 text-sm text-ink-muted">
                {[
                  "Human Physiology & Nervous System Foundations",
                  "Cellular, Molecular & Conceptual Biology",
                  "Calm Board, NEET & University Exam Preparation",
                  "Downloadable Study Notes & Recorded Revision",
                ].map((pillar) => (
                  <li key={pillar} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CalmReveal>
        </div>
      </section>

      {/* Yoga Section Preview */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <CalmReveal>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-ink">
              Yoga Section
            </span>
            <h2 className="mt-2 font-display text-4xl font-medium text-ink">
              Photo Gallery &amp; Stillness Moments
            </h2>
          </CalmReveal>
          <CalmLinkButton href="/yoga-gallery" variant="secondary">
            Open Full Gallery
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </CalmLinkButton>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {YOGA_GALLERY_ITEMS.slice(0, 3).map((item, idx) => (
            <CalmReveal key={item.id} delay={idx * 0.08}>
              <Link
                href="/yoga-gallery"
                className="group block overflow-hidden rounded-[1.5rem] border border-border bg-surface/50 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60"
              >
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
                  {item.category}
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {item.caption}
                </p>
              </Link>
            </CalmReveal>
          ))}
        </div>
      </section>

      {/* Calm Consultation & Portal CTA */}
      <section className="border-t border-border bg-spiritual-tint/55">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2">
          <CalmReveal className="space-y-4">
            <HeartHandshake className="h-7 w-7 text-spiritual-ink" strokeWidth={1.35} />
            <h2 className="font-display text-4xl font-medium text-ink">
              Ready for a Calm 1:1 Consultation?
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-ink-muted">
              Connect directly on WhatsApp ({BRAND.phoneDisplay}) for Tarot,
              Rune Reading, Numerology, Marriage Matching, Reiki, Lama Fera, or
              Angel Therapy — with transparent fee payment confirmation.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <CalmLinkButton href="/consultations">
                Request Consultation
              </CalmLinkButton>
              <CalmLinkButton
                href={buildGeneralWhatsAppUrl()}
                variant="secondary"
                external
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                WhatsApp Direct
              </CalmLinkButton>
            </div>
          </CalmReveal>

          <CalmReveal delay={0.1}>
            <div className="rounded-[1.75rem] border border-gold/40 bg-canvas p-8">
              <Award className="mb-3 h-6 w-6 text-gold-ink" strokeWidth={1.4} />
              <h3 className="font-display text-2xl font-medium text-ink">
                Enrolled Student Promise
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                <li>• Demo class available before enrolling</li>
                <li>• Instant downloadable Bill / Payment Receipt PDF</li>
                <li>• Lifetime Validity video library (secure signed streaming)</li>
                <li>• One-tap self-heal &amp; Contact Support if a video stays locked</li>
                <li>• QR-verified Certificate of Completion PDF</li>
              </ul>
              <div className="mt-6">
                <CalmLinkButton href="/dashboard" variant="gold">
                  Open Student Portal Preview
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </CalmLinkButton>
              </div>
            </div>
          </CalmReveal>
        </div>
      </section>
    </>
  );
}
