import type { Metadata } from "next";
import { BRAND, FOUNDER } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Holistic Wellness Disclaimer",
};

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-5 py-16 sm:px-8 sm:py-20">
      <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-ink">
        Important Notice
      </span>
      <h1 className="font-display text-5xl font-medium text-ink">
        Holistic &amp; Non-Medical Wellness Disclaimer
      </h1>
      <div className="space-y-4 text-sm leading-relaxed text-ink-muted">
        <p>
          All spiritual healing practices, holistic consultations, and
          educational courses offered on <strong className="text-ink">{BRAND.name}</strong>{" "}
          by <strong className="text-ink">{FOUNDER.name}</strong> — including
          Reiki Healing, Lama Fera, Angel Therapy, Numerology, Tarot Card
          Reading, Angel Oracle Reading, Rune Reading, Chakra Healing, Emotional
          Empowerment Technique, Switch Words, Full Moon Rituals, Ancestral
          Healing, Energetic Cleansing, Meditation, and Yoga — are intended
          solely for personal growth, mindfulness, self-reflection, and holistic
          wellbeing.
        </p>
        <p>
          {FOUNDER.name} offers these services as a{" "}
          <strong className="text-ink">Holistic &amp; Alternative Therapist</strong>{" "}
          and educator, <strong className="text-ink">not</strong> as a licensed
          medical physician, psychiatrist, clinical psychologist, or legal/financial
          advisor.
        </p>
        <p>
          Nothing on this platform diagnoses, treats, cures, or prevents any
          medical or psychiatric condition. Always consult a qualified
          healthcare professional regarding any physical or mental health
          concerns, and never discontinue prescribed medical treatment based on
          holistic guidance.
        </p>
      </div>
    </article>
  );
}
