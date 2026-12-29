"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play, Wind } from "lucide-react";
import { BREATH_EASE } from "@/lib/motion";

type Phase = {
  label: string;
  seconds: number;
  scale: number;
  hint: string;
};

const PHASES: Phase[] = [
  { label: "Inhale", seconds: 4, scale: 1.24, hint: "Breathe in gently through your nose" },
  { label: "Hold", seconds: 4, scale: 1.24, hint: "Rest softly in stillness" },
  { label: "Exhale", seconds: 6, scale: 0.9, hint: "Release tension through a slow exhale" },
];

export function BreathingPacer() {
  const [active, setActive] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [remaining, setRemaining] = useState(PHASES[0]!.seconds);

  const phase = PHASES[phaseIdx] ?? PHASES[0]!;

  useEffect(() => {
    if (!active) return;

    const timer = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev > 1) return prev - 1;
        const nextIdx = (phaseIdx + 1) % PHASES.length;
        setPhaseIdx(nextIdx);
        return PHASES[nextIdx]!.seconds;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [active, phaseIdx]);

  const toggle = () => {
    if (active) {
      setActive(false);
      setPhaseIdx(0);
      setRemaining(PHASES[0]!.seconds);
    } else {
      setActive(true);
    }
  };

  return (
    <div className="flex flex-col items-center rounded-[1.5rem] border border-border bg-canvas/85 p-8 text-center backdrop-blur-sm">
      <span className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-spiritual-ink">
        <Wind className="h-3.5 w-3.5" strokeWidth={1.4} />
        4 · 4 · 6 Parasympathetic Breath
      </span>
      <h3 className="font-display text-2xl font-medium text-ink">
        Pause for one quiet cycle
      </h3>

      <div className="relative my-7 flex h-40 w-40 items-center justify-center">
        <motion.div
          animate={{
            scale: active ? phase.scale : 1,
            opacity: active ? 0.55 : 0.3,
          }}
          transition={{
            duration: active ? phase.seconds : 0.6,
            ease: BREATH_EASE,
          }}
          className="absolute inset-4 rounded-full bg-gradient-to-br from-surface-sage via-spiritual-tint to-gold-tint"
          aria-hidden="true"
        />
        <motion.div
          animate={{
            scale: active ? phase.scale * 0.92 : 0.92,
          }}
          transition={{
            duration: active ? phase.seconds : 0.6,
            ease: BREATH_EASE,
          }}
          className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full border border-gold/45 bg-canvas/90 shadow-sm"
        >
          <span className="font-display text-xl text-ink">
            {active ? phase.label : "Still"}
          </span>
          <span className="font-mono text-xs text-ink-muted">
            {active ? `${remaining}s` : "4·4·6"}
          </span>
        </motion.div>
      </div>

      <p className="mb-5 min-h-[1.5rem] text-sm text-ink-muted">
        {active ? phase.hint : "A gentle rhythm that signals safety to the nervous system."}
      </p>

      <button
        type="button"
        onClick={toggle}
        className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-surface-sage px-5 py-2.5 text-xs font-medium tracking-wide text-primary-hover transition-colors hover:bg-primary hover:text-canvas"
      >
        {active ? (
          <>
            <Pause className="h-3.5 w-3.5" strokeWidth={1.5} />
            End Breath Pause
          </>
        ) : (
          <>
            <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
            Begin Gentle Breath
          </>
        )}
      </button>
    </div>
  );
}
