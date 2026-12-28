export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  fast: 0.18,
  medium: 0.22,
  reveal: 0.5,
  heroLine: 0.42,
  heroItem: 0.48,
  heroPhoto: 0.55,
  heroAside: 0.5,
} as const;

export const HERO_DELAY = {
  line: 0.05,
  headline: 0.16,
  body: 0.28,
  cta: 0.38,
  photo: 0.26,
  aside: 0.52,
} as const;

export const OFFSET = {
  revealY: 16,
  heroY: 18,
  heroAsideX: 16,
  parallaxY: 18,
} as const;

export const STAGGER = {
  items: 0.08,
  maxBatch: 4,
} as const;

export const VIEWPORT_MARGIN = "0px 0px -48px 0px";

/** Overdamped spring for scroll-linked indicators: smooth with zero bounce */
export const SCROLL_SPRING = {
  stiffness: 260,
  damping: 36,
  restDelta: 0.001,
} as const;
