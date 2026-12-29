"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { YOGA_GALLERY_ITEMS } from "@/lib/constants";
import { calmModal } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "All",
  "Yoga & Movement",
  "Breathwork & Calm",
  "Meditation",
  "Workshops",
];

function ToneArtwork({
  tone,
  title,
}: {
  tone: "sage" | "linen" | "lavender" | "gold" | "blush";
  title: string;
}) {
  const bgMap = {
    sage: "from-[#E1EBE4] via-[#EBF0EC] to-[#F4EFE6]",
    linen: "from-[#F4EFE6] via-[#FBF9F4] to-[#EDE5D6]",
    lavender: "from-[#ECE8F3] via-[#F2EFF6] to-[#FBF9F4]",
    gold: "from-[#F6EFE2] via-[#FBF9F4] to-[#EADFC8]",
    blush: "from-[#F7EFEC] via-[#FBF9F4] to-[#EFE2DD]",
  };
  const strokeMap = {
    sage: "#5F7A6D",
    linen: "#8E7A56",
    lavender: "#6D6280",
    gold: "#B9975B",
    blush: "#A67C71",
  };

  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br p-8 text-center",
        bgMap[tone]
      )}
    >
      <svg
        viewBox="0 0 180 180"
        className="h-32 w-32 opacity-75 transition-transform duration-700 group-hover:scale-105"
        fill="none"
        aria-label={title}
      >
        <circle cx="90" cy="90" r="68" stroke={strokeMap[tone]} strokeWidth="0.9" strokeOpacity="0.45" />
        <circle cx="90" cy="90" r="46" stroke={strokeMap[tone]} strokeWidth="0.8" strokeOpacity="0.35" strokeDasharray="3 5" />
        <path
          d="M90 36C72 62 72 118 90 144C108 118 108 62 90 36Z"
          stroke={strokeMap[tone]}
          strokeWidth="1.2"
          fill={strokeMap[tone]}
          fillOpacity="0.08"
        />
        <path
          d="M44 90C68 74 112 74 136 90C112 106 68 106 44 90Z"
          stroke={strokeMap[tone]}
          strokeWidth="1.1"
          fill={strokeMap[tone]}
          fillOpacity="0.05"
        />
        <circle cx="90" cy="90" r="4.5" fill={strokeMap[tone]} fillOpacity="0.55" />
      </svg>
      <span className="mt-2 font-accent text-[10px] uppercase tracking-[0.22em] text-ink-muted/80">
        Curated Placeholder · Photo Ready
      </span>
    </div>
  );
}

export function YogaGalleryClient() {
  const [category, setCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items =
    category === "All"
      ? YOGA_GALLERY_ITEMS
      : YOGA_GALLERY_ITEMS.filter((i) => i.category === category);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx - 1 + items.length) % items.length
    );
  }, [items.length]);
  const next = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, close, prev, next]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-center gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat);
              setActiveIndex(null);
            }}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide transition-colors",
              category === cat
                ? "border-primary bg-primary text-canvas"
                : "border-border bg-canvas text-ink-muted hover:border-primary/40 hover:text-ink"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group overflow-hidden rounded-[1.5rem] border border-border bg-canvas text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60"
          >
            <div
              className={cn(
                "w-full overflow-hidden",
                item.aspect === "tall" ? "h-72" : "h-60"
              )}
            >
              <ToneArtwork tone={item.tone} title={item.title} />
            </div>
            <div className="p-5">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-ink">
                {item.category}
              </span>
              <h3 className="mt-1 font-display text-xl font-medium text-ink">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm"
            onClick={close}
          >
            <motion.div
              variants={calmModal}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[1.75rem] border border-gold/40 bg-canvas shadow-2xl"
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-canvas/90 text-ink hover:bg-surface"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <div className="h-80 w-full">
                <ToneArtwork tone={activeItem.tone} title={activeItem.title} />
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-border p-6">
                <div>
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-gold-ink">
                    {activeItem.category}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-medium text-ink">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">{activeItem.caption}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous image"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink hover:border-primary"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next image"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink hover:border-primary"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
