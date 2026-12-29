# Color Tokens, Typography & Motion Primitives Reference

## Tailwind v4 `@theme` Tokens (`app/globals.css`)

```css
@import "tailwindcss";

@theme {
  /* Core Sanctuary Palette (Light - Default) */
  --color-canvas: #fbf9f4;          /* Moonlight Linen */
  --color-surface: #f4efe6;         /* Warm Alabaster */
  --color-surface-sage: #ebf0ec;    /* Misty Sage Wash (Biology / Yoga bands) */
  --color-ink: #26322d;             /* Sacred Ink (13.1:1 on canvas) */
  --color-ink-muted: #54605b;       /* Soft Stone (6.1:1 on canvas) */
  --color-border: #e4ddd0;          /* Silk Sand */

  /* Brand & Spiritual Accents */
  --color-primary: #5f7a6d;         /* Tranquil Sage (4.7:1 w/ #FBF9F4) */
  --color-primary-hover: #465d52;   /* Deep Eucalyptus (6.9:1 w/ #FBF9F4) */
  --color-spiritual: #8c829e;       /* Crown Lavender Mist */
  --color-spiritual-tint: #f2eff6;  /* Lavender Wash */
  --color-spiritual-ink: #494058;   /* Dark Lavender Text */
  --color-gold: #b9975b;            /* Sacred Champagne Gold (borders/seals) */
  --color-gold-ink: #6f562b;        /* Accessible Gold Text (6.3:1 on canvas) */
  --color-gold-tint: #f6efe2;       /* Champagne Wash */
  --color-blush: #c9a59b;           /* Warm Clay / Lotus */
  --color-blush-tint: #f7efec;      /* Lotus Wash */

  /* Calm Semantic States */
  --color-success-ink: #355b48;
  --color-success-bg: #ebf4ee;
  --color-success-border: #c6dec9;

  --color-pending-ink: #6e562c;
  --color-pending-bg: #f8f1e4;
  --color-pending-border: #e8d8b8;

  --color-info-ink: #3f586c;
  --color-info-bg: #edf2f6;
  --color-info-border: #cbd8e3;

  --color-alert-ink: #7e433e;
  --color-alert-bg: #f9eceb;
  --color-alert-border: #e6c9c6;

  /* Fonts */
  --font-display: var(--font-cormorant), Georgia, serif;
  --font-sans: var(--font-jakarta), system-ui, sans-serif;
  --font-accent: var(--font-cinzel), Georgia, serif;
  --font-mono: var(--font-jetbrains), ui-monospace, monospace;

  /* Radii & Calm Timing */
  --radius-card: 1.25rem;
  --radius-pill: 9999px;
  --ease-calm: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-breath: cubic-bezier(0.37, 0, 0.63, 1);
}

/* Optional Evening Sanctuary Theme (Full Moon Dark Mode - Phase 2/3) */
.dark {
  --color-canvas: #161e1b;
  --color-surface: #1f2a25;
  --color-surface-sage: #1a2621;
  --color-ink: #ece6da;
  --color-ink-muted: #b5bdb8;
  --color-border: #2e3d36;
  --color-primary: #84a495;
  --color-primary-hover: #9bb8aa;
  --color-spiritual: #a99fbc;
  --color-gold: #d4b47a;
}

@keyframes aura-breathe {
  0%, 100% { transform: scale(1); opacity: 0.3; }
  50% { transform: scale(1.06); opacity: 0.48; }
}

@keyframes halo-whisper {
  0%, 100% { transform: scale(1); opacity: 0.45; }
  50% { transform: scale(1.45); opacity: 0; }
}

@keyframes gold-shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

@media (prefers-reduced-motion: reduce) {
  .animate-aura,
  .animate-halo,
  .animate-shimmer {
    animation: none !important;
  }
}
```

## Reusable Framer Motion Constants (`lib/motion.ts`)

```ts
export const CALM_EASE = [0.22, 1, 0.36, 1] as const;
export const BREATH_EASE = [0.37, 0, 0.63, 1] as const;

export const calmFadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, delay, ease: CALM_EASE },
  }),
};

export const calmStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.075 },
  },
};

export const calmModal = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.28, ease: CALM_EASE },
  },
  exit: {
    opacity: 0,
    scale: 0.985,
    transition: { duration: 0.2, ease: CALM_EASE },
  },
};

export const sacredLineDraw = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.9, ease: CALM_EASE },
  },
};
```

## Usage Notes
- Use `viewport={{ once: true, amount: "some" }}` on tall mobile cards so below-the-fold sections never remain stuck at `opacity: 0`.
- Keep interactive button hovers subtle (`y: -1`, soft tonal shift, `260ms`).
- Avoid continuous bouncing, shaking, or aggressive blur animations.
