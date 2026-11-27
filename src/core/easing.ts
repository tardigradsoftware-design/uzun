/**
 * Easing library. All functions map [0,1] → [0,1] (some overshoot by design).
 * Prefer expressive, asymmetric curves: fast-in / long settle reads as "designed".
 */
import { Easing } from 'remotion';

export type EaseFn = (t: number) => number;

const bez = (a: number, b: number, c: number, d: number): EaseFn => Easing.bezier(a, b, c, d);

export const EASE = {
  linear: (t: number) => t,
  /** Material-like standard */
  standard: bez(0.2, 0, 0, 1),
  /** Strong deceleration — hero entrances, camera arrivals */
  emphasized: bez(0.05, 0.7, 0.1, 1),
  /** Expo out — shots that "enter already moving" */
  expoOut: (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  expoIn: (t: number) => (t <= 0 ? 0 : Math.pow(2, 10 * t - 10)),
  expoInOut: (t: number) =>
    t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2,
  quintOut: (t: number) => 1 - Math.pow(1 - t, 5),
  quartOut: (t: number) => 1 - Math.pow(1 - t, 4),
  cubicOut: (t: number) => 1 - Math.pow(1 - t, 3),
  cubicIn: (t: number) => t * t * t,
  cubicInOut: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  sineInOut: (t: number) => -(Math.cos(Math.PI * t) - 1) / 2,
  /** Accelerating exit — "leave on an accelerating move" */
  exit: bez(0.6, 0, 0.9, 0.4),
  /** Anticipation then release */
  anticipate: bez(0.6, -0.28, 0.735, 0.045),
  /** Overshoot settle */
  backOut: (t: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  /** Editorial: calm, precise */
  editorial: bez(0.65, 0, 0.35, 1),
  /** Cinematic: very long tail */
  cinematic: bez(0.16, 1, 0.3, 1),
  /** Snappy UI */
  snappy: bez(0.3, 0, 0, 1),
} satisfies Record<string, EaseFn>;

export type EaseName = keyof typeof EASE;

export const getEase = (e: EaseName | EaseFn | undefined, fallback: EaseName = 'standard'): EaseFn =>
  typeof e === 'function' ? e : EASE[e ?? fallback];

/**
 * Exponential approach: covers `rate` (e.g. 0.12–0.19) of the remaining distance per frame.
 * Closed form of the classic "lerp toward target each frame", so it is still frame-pure.
 */
export const expApproach = (framesElapsed: number, rate = 0.15) =>
  framesElapsed <= 0 ? 0 : 1 - Math.pow(1 - rate, framesElapsed);
