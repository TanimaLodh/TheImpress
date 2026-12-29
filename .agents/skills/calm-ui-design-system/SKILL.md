---
name: calm-ui-design-system
description: >-
  Implements the nervous-system-calming spiritual design system, Tailwind v4 color
  tokens, serif/sans typography pairing, and soft pranayama-paced Framer Motion
  micro-animations for The Empress Healing n Lifestyle. Use whenever creating,
  styling, or reviewing UI components, layouts, pages, modals, badges, or
  animations in this project.
---

# Calm UI Design System

Enforce visual serenity and parasympathetic calm across every screen of **The Empress Healing n Lifestyle**. Never produce harsh high-contrast `#000`/`#FFF` layouts, neon mystical palettes, cluttered drop shadows, or frantic bouncing animations.

## Core Design Principles

1. **Warm Organic Neutrals Over Stark White/Black**: Use Moonlight Linen (`#FBF9F4`) for canvas, Warm Alabaster (`#F4EFE6`) for cards, Misty Sage Wash (`#EBF0EC`) for biology/yoga sections, and Sacred Ink (`#26322D`) for headings.
2. **Tranquil Sage + Crown Lavender + Champagne Gold**: Anchor CTAs in Tranquil Sage (`#5F7A6D`), whisper spiritual accents in muted Crown Lavender (`#8C829E`), and draw thin dividers/seals in Sacred Champagne Gold (`#B9975B`).
3. **Calm Semantics**: Never use alarming bright red or traffic-light green. Use the muted semantic palette for Unlocked, Coming Soon, Demo Open, and Support Needed states.
4. **Hairlines Over Heavy Shadows**: Prefer `1px` Silk Sand (`#E4DDD0`) borders and subtle warm elevation.
5. **Generous Whitespace & Reading Comfort**: Body copy at `16px`, `line-height: 1.7`, max paragraph width `65ch`, thin Lucide icons (`strokeWidth={1.35}`).
6. **Pranayama-Paced Motion**: All micro-animations mirror slow breathing (`cubic-bezier(0.22, 1, 0.36, 1)` settle, `6s–12s` ambient loops, GPU-composited `transform`/`opacity` only). Always honor `prefers-reduced-motion`.

## Implementation Steps

1. Load the ready-to-use CSS `@theme` tokens, typography setup, WCAG contrast pairings, and Framer Motion primitives from [tokens-and-motion.md](./references/tokens-and-motion.md).
2. Configure `next/font/google` in `app/layout.tsx` with `Cormorant Garamond` (`--font-display`), `Plus Jakarta Sans` (`--font-sans`), `Cinzel` (`--font-serif-accent`), and `JetBrains Mono` (`--font-mono`).
3. Wrap the root application in `<MotionConfig reducedMotion="user">` before adding any animated components.
4. Build reusable serene primitives in `components/motion/`:
   - `CalmReveal` (scroll fade-up `y: 16 → 0`, `viewport={{ once: true, amount: "some" }}`, stagger `<= 80ms`)
   - `SacredDivider` (champagne gold `1px` hairline drawing outward from center)
   - `BreathingAura` (slow `8s` ambient hero radial glow)
   - `CalmOrbButton` (floating WhatsApp orb with slow `5s` halo pulse — never bouncing)
   - `ComingSoonPulse` (whisper-soft dot pulse badge for Biology & in-discussion courses)
5. Build a clean interactive **4-4-6 Breathing Pacer** widget (`components/calm/breathing-pacer.tsx`) for hero/footer/meditation sections.

## Validation Checklist

- Verify zero raw `#000000`, `#FFFFFF`, or neon purple (`#800080`/`#9333EA`) utility classes exist in `app/` or `components/`.
- Confirm body text contrast is `>= 4.5:1` (`#26322D` / `#54605B` on `#FBF9F4` exceeds WCAG AA).
- Test with OS/DevTools `prefers-reduced-motion: reduce`: verify ambient loops stop and content remains immediately visible.
- Confirm only `transform` and `opacity` are animated (no `width`, `height`, `top`, `left` keyframes).
- Verify mobile viewport (`390×844`) keeps generous padding and zero horizontal overflow.
