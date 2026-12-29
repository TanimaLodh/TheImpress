import type { Metadata } from "next";
import { SHOP_COMING_SOON_COLLECTIONS } from "@/lib/constants";
import { ComingSoonBadge, CalmReveal } from "@/components/motion/calm-primitives";
import { LeadCaptureForm } from "@/components/domain/lead-capture-form";

export const metadata: Metadata = {
  title: "Sacred Store — Product Sell Coming Soon",
  description:
    "Curated holistic lifestyle tools, crystals, tarot & oracle decks, runes, candles, and calm reflection journals — coming soon.",
};

export default function ShopPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <CalmReveal className="mx-auto mb-14 max-w-2xl text-center">
        <ComingSoonBadge label="Sacred Store · Coming Soon" />
        <h1 className="mt-4 font-display text-5xl font-medium text-ink sm:text-6xl">
          Mindful Goods &amp; Tools
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          Our curated spiritual &amp; lifestyle store is thoughtfully coming in
          Phase 3 — featuring crystals, decks, rune sets, candles, and calm
          journals chosen by Dr. Chandrima Lodh.
        </p>
      </CalmReveal>

      <div className="mb-14 grid gap-6 md:grid-cols-3">
        {SHOP_COMING_SOON_COLLECTIONS.map((col, idx) => (
          <CalmReveal key={col.title} delay={idx * 0.08}>
            <div className="flex h-full flex-col justify-between rounded-[1.5rem] border border-border bg-canvas p-7">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-ink">
                  {col.category}
                </span>
                <h2 className="mt-2 font-display text-2xl font-medium text-ink">
                  {col.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {col.desc}
                </p>
              </div>
              <p className="mt-6 text-xs font-medium text-primary">
                Opening in Phase 3
              </p>
            </div>
          </CalmReveal>
        ))}
      </div>

      <div className="mx-auto max-w-xl">
        <LeadCaptureForm
          type="CONTACT"
          courseOrService="Sacred Store Launch Waitlist"
          heading="Join the Store Preview List"
          description="Be invited calmly when curated wellness products become available."
          submitLabel="Notify Me"
        />
      </div>
    </section>
  );
}
