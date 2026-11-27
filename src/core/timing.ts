import { interpolate } from 'remotion';
import { EaseFn, EaseName, getEase } from './easing';

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const mix = lerp;
export const invLerp = (a: number, b: number, v: number) => (b === a ? 0 : (v - a) / (b - a));
export const remap = (v: number, a: number, b: number, c: number, d: number) => lerp(c, d, clamp(invLerp(a, b, v)));

export const sec = (s: number, fps: number) => Math.round(s * fps);

/** Eased progress 0→1 of a window [start, start+duration). */
export function progress(frame: number, start: number, duration: number, ease: EaseName | EaseFn = 'standard'): number {
  if (duration <= 0) return frame >= start ? 1 : 0;
  const t = clamp((frame - start) / duration);
  return getEase(ease)(t);
}

/** In-hold-out envelope: 0→1 over `inDur`, hold, 1→0 over `outDur` ending at `end`. */
export function envelope(frame: number, start: number, end: number, inDur: number, outDur: number, easeIn: EaseName = 'cubicOut', easeOut: EaseName = 'cubicIn') {
  const a = progress(frame, start, inDur, easeIn);
  const b = 1 - progress(frame, end - outDur, outDur, easeOut);
  return Math.min(a, b);
}

/** Stagger helper: delay (frames) for item i of n, with optional total spread cap. */
export function stagger(i: number, each: number, opts: { n?: number; maxSpread?: number; from?: 'start' | 'end' | 'center' } = {}) {
  const { n = 1, maxSpread, from = 'start' } = opts;
  let idx = i;
  if (from === 'end') idx = n - 1 - i;
  if (from === 'center') idx = Math.abs(i - (n - 1) / 2);
  let d = idx * each;
  if (maxSpread !== undefined && n > 1) d = Math.min(d, (idx / (n - 1)) * maxSpread);
  return d;
}

/** Multi-stop keyframe interpolation with per-segment easing. */
export function keyframes(frame: number, frames: number[], values: number[], ease: EaseName | EaseFn = 'standard') {
  return interpolate(frame, frames, values, { easing: getEase(ease), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
}

/** Frame-based oscillation helpers (deterministic). */
export const osc = (frame: number, fps: number, hz: number, phase = 0) => Math.sin((frame / fps) * Math.PI * 2 * hz + phase);
