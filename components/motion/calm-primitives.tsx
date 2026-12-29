"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { CALM_EASE, calmFadeUp, sacredLineDraw } from "@/lib/motion";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function CalmReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      custom={delay}
      variants={calmFadeUp}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SacredDivider({ className }: { className?: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={sacredLineDraw}
      className={cn(
        "mx-auto h-px w-full max-w-xs origin-center bg-gradient-to-r from-transparent via-gold/70 to-transparent",
        className
      )}
      aria-hidden="true"
    />
  );
}

export function BreathingAura({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      <div
        className="animate-aura absolute -top-24 left-[12%] h-[28rem] w-[28rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(95,122,109,0.22) 0%, rgba(235,240,236,0) 70%)",
        }}
      />
      <div
        className="animate-aura-delayed absolute right-[8%] top-8 h-[24rem] w-[24rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(140,130,158,0.2) 0%, rgba(242,239,246,0) 72%)",
        }}
      />
      <div
        className="animate-aura absolute bottom-[-8rem] left-[42%] h-[22rem] w-[22rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(185,151,91,0.16) 0%, rgba(246,239,226,0) 72%)",
        }}
      />
    </div>
  );
}

export function ComingSoonBadge({
  label = "Coming Soon",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-pending-border bg-pending-bg px-3 py-1 text-xs font-medium tracking-wide text-pending-ink",
        className
      )}
    >
      <span
        className="animate-moon-pulse h-1.5 w-1.5 rounded-full bg-gold"
        aria-hidden="true"
      />
      {label}
    </span>
  );
}

export function CalmOrbButton() {
  return (
    <motion.a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Connect on WhatsApp with Dr. Chandrima Lodh"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.4, ease: CALM_EASE }}
      className="group fixed bottom-6 right-6 z-40 flex h-13 w-13 items-center justify-center rounded-full border border-gold/40 bg-primary text-canvas shadow-[0_10px_30px_-10px_rgba(38,50,45,0.38)] transition-colors duration-300 hover:bg-primary-hover"
    >
      <span
        className="animate-halo pointer-events-none absolute inset-0 rounded-full border border-gold/50"
        aria-hidden="true"
      />
      <MessageCircle className="h-5 w-5 transition-transform duration-300 group-hover:scale-105" strokeWidth={1.5} />
    </motion.a>
  );
}
