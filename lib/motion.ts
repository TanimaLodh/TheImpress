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
