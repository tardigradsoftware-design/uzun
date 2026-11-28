/** Animasyon eğrileri ve yardımcıları — doğal hızlanma/yavaşlama, mekanik hareket yok. */
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { springStep, SPRINGS, SpringConfig } from '../core/springs';
import { EASE, EaseName } from '../core/easing';
import { clamp } from '../core/timing';

export const SPRING = { ui: { stiffness: 210, damping: 26, mass: 1 }, soft: SPRINGS.gentle, firm: SPRINGS.critical, pop: { stiffness: 260, damping: 20, mass: 1 } } satisfies Record<string, SpringConfig>;

export function useSpring(at: number, cfg: SpringConfig = SPRING.ui) {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return springStep((f - at) / fps, cfg);
}
export function useProgress(at: number, dur: number, ease: EaseName = 'standard') {
  const f = useCurrentFrame();
  return EASE[ease](clamp((f - at) / Math.max(1, dur)));
}
/** standard element entrance: rises 24px, fades in */
export function useEnter(at: number, dy = 24, cfg: SpringConfig = SPRING.ui) {
  const p = useSpring(at, cfg); const f = useCurrentFrame();
  return { opacity: clamp((f - at) / 8), transform: `translateY(${(1 - p) * dy}px)` } as React.CSSProperties;
}

/** Zaman birimi: 30 tik = 1 saniye, kare hızından bağımsız (30/60 fps aynı hareketi verir). */
export const TICK = 30;
export function useTick() { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return (f * TICK) / fps; }
