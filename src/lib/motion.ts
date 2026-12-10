export const EASE_OUT_CUBIC = [0.215, 0.61, 0.355, 1] as const;
export const EASE_OUT_QUART = [0.165, 0.84, 0.44, 1] as const;

export const OVERLAY_TRANSITION = {
  duration: 0.25,
  ease: EASE_OUT_QUART,
} as const;

export const TAB_SPRING = {
  type: "spring",
  duration: 0.36,
  bounce: 0.14,
} as const;
