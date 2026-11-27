/**
 * Custom @remotion/transitions presentations.
 * Each one is a pure function of presentationProgress (0→1), so it renders identically in any frame order.
 */
import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import { noise2D } from '@remotion/noise';
import { rng } from '../../core/random';
import { EASE } from '../../core/easing';
import { clamp } from '../../core/timing';

type P<T extends Record<string, unknown>> = TransitionPresentationComponentProps<T>;
const make = <T extends Record<string, unknown>>(component: React.FC<P<T>>) => (props: T): TransitionPresentation<T> => ({ component, props });

/* ---------- blur dissolve ---------- */
type BlurProps = { blur?: number; scale?: number };
const BlurDissolveC: React.FC<P<BlurProps>> = ({ children, presentationDirection, presentationProgress: p, passedProps }) => {
  const b = passedProps.blur ?? 24;
  const s = passedProps.scale ?? 0.05;
  const entering = presentationDirection === 'entering';
  const k = entering ? 1 - p : p;
  return (
    <AbsoluteFill style={{ opacity: entering ? EASE.cubicOut(p) : 1 - EASE.cubicIn(p), filter: `blur(${k * b}px)`, transform: `scale(${entering ? 1 + s * (1 - p) : 1 + s * 0.6 * p})` }}>{children}</AbsoluteFill>
  );
};
export const blurDissolve = make(BlurDissolveC);

/* ---------- zoom through ---------- */
type ZoomProps = { origin?: string; depth?: number };
const ZoomThroughC: React.FC<P<ZoomProps>> = ({ children, presentationDirection, presentationProgress: p, passedProps }) => {
  const depth = passedProps.depth ?? 2.2;
  const entering = presentationDirection === 'entering';
  const scale = entering ? 0.55 + 0.45 * EASE.expoOut(p) : 1 + (depth - 1) * EASE.expoIn(p);
  const opacity = entering ? clamp(p * 2.2) : 1 - clamp((p - 0.45) * 2.2);
  const blur = entering ? (1 - p) * 16 : EASE.expoIn(p) * 22;
  return <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: passedProps.origin ?? '50% 50%', opacity, filter: `blur(${blur}px)` }}>{children}</AbsoluteFill>;
};
export const zoomThrough = make(ZoomThroughC);

/* ---------- whip pan (directional motion blur) ---------- */
type WhipProps = { direction?: 'left' | 'right' | 'up' | 'down'; blur?: number };
const WhipPanC: React.FC<P<WhipProps>> = ({ children, presentationDirection, presentationProgress: p, passedProps }) => {
  const dir = passedProps.direction ?? 'left';
  const horizontal = dir === 'left' || dir === 'right';
  const sign = dir === 'left' || dir === 'up' ? -1 : 1;
  const e = EASE.expoInOut(p);
  const entering = presentationDirection === 'entering';
  const offset = entering ? (1 - e) * -sign * 100 : e * sign * 100;
  const speed = Math.sin(Math.PI * p); // peak mid-transition
  const blurPx = speed * (passedProps.blur ?? 60);
  const id = `whip-${React.useId().replace(/:/g, "")}`;
  return (
    <AbsoluteFill style={{ transform: horizontal ? `translateX(${offset}%)` : `translateY(${offset}%)`, filter: blurPx > 0.5 ? `url(#${id})` : undefined }}>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={horizontal ? `${blurPx} 0` : `0 ${blurPx}`} />
        </filter>
      </svg>
      {children}
    </AbsoluteFill>
  );
};
export const whipPan = make(WhipPanC);

/* ---------- iris (circle) ---------- */
type IrisProps = { cx?: number; cy?: number; feather?: boolean };
const IrisC: React.FC<P<IrisProps>> = ({ children, presentationDirection, presentationProgress: p, passedProps }) => {
  if (presentationDirection === 'exiting') return <AbsoluteFill style={{ transform: `scale(${1 + 0.06 * p})` }}>{children}</AbsoluteFill>;
  const r = EASE.cubicInOut(p) * 150;
  return <AbsoluteFill style={{ clipPath: `circle(${r}% at ${(passedProps.cx ?? 0.5) * 100}% ${(passedProps.cy ?? 0.5) * 100}%)` }}>{children}</AbsoluteFill>;
};
export const iris = make(IrisC);

/* ---------- shape wipe (polygon/star grows & rotates) ---------- */
type ShapeProps = { sides?: number; star?: boolean; rotate?: number; cx?: number; cy?: number };
function polygonPoints(sides: number, star: boolean, r: number, rot: number, cx: number, cy: number) {
  const n = star ? sides * 2 : sides;
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rot - Math.PI / 2;
    const rr = star && i % 2 === 1 ? r * 0.5 : r;
    pts.push(`${cx + Math.cos(a) * rr}% ${cy + Math.sin(a) * rr * (16 / 9)}%`);
  }
  return `polygon(${pts.join(',')})`;
}
const ShapeWipeC: React.FC<P<ShapeProps>> = ({ children, presentationDirection, presentationProgress: p, passedProps }) => {
  if (presentationDirection === 'exiting') return <AbsoluteFill style={{ transform: `scale(${1 - 0.05 * p})`, filter: `brightness(${1 - 0.3 * p})` }}>{children}</AbsoluteFill>;
  const e = EASE.expoInOut(p);
  const r = e * 260;
  const clip = polygonPoints(passedProps.sides ?? 6, passedProps.star ?? false, r, (passedProps.rotate ?? 1) * e * Math.PI * 0.6, (passedProps.cx ?? 0.5) * 100, (passedProps.cy ?? 0.5) * 100);
  return <AbsoluteFill style={{ clipPath: p >= 0.999 ? undefined : clip }}>{children}</AbsoluteFill>;
};
export const shapeWipe = make(ShapeWipeC);

/* ---------- ink bleed (organic noisy blob) ---------- */
type InkProps = { cx?: number; cy?: number; seed?: string };
const InkBleedC: React.FC<P<InkProps>> = ({ children, presentationDirection, presentationProgress: p, passedProps }) => {
  if (presentationDirection === 'exiting') return <AbsoluteFill>{children}</AbsoluteFill>;
  const e = EASE.cubicInOut(p);
  const seed = passedProps.seed ?? 'ink';
  const pts: string[] = [];
  const N = 72;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const n = noise2D(seed, Math.cos(a) * 1.4 + p * 0.8, Math.sin(a) * 1.4);
    const r = e * 160 * (1 + 0.22 * n);
    pts.push(`${(passedProps.cx ?? 0.5) * 100 + Math.cos(a) * r * 0.5625}% ${(passedProps.cy ?? 0.5) * 100 + Math.sin(a) * r}%`);
  }
  return <AbsoluteFill style={{ clipPath: p >= 0.999 ? undefined : `polygon(${pts.join(',')})` }}>{children}</AbsoluteFill>;
};
export const inkBleed = make(InkBleedC);

/* ---------- glitch cut ---------- */
type GlitchProps = { slices?: number; seed?: number; intensity?: number };
const GlitchC: React.FC<P<GlitchProps>> = ({ children, presentationDirection, presentationProgress: p, passedProps }) => {
  const frame = useCurrentFrame();
  const entering = presentationDirection === 'entering';
  const visible = entering ? p >= 0.5 : p < 0.5;
  if (!visible) return null;
  const amt = Math.sin(Math.PI * p) * (passedProps.intensity ?? 1);
  if (amt < 0.08) return <AbsoluteFill>{children}</AbsoluteFill>;
  const n = passedProps.slices ?? 7;
  const r = rng((passedProps.seed ?? 11) * 97 + frame);
  const cuts = [0, ...Array.from({ length: n - 1 }, () => r()).sort(), 1];
  return (
    <AbsoluteFill>
      {cuts.slice(0, -1).map((c, i) => {
        const dx = (r() - 0.5) * 18 * amt;
        return (
          <AbsoluteFill key={i} style={{ clipPath: `inset(${c * 100}% 0 ${(1 - cuts[i + 1]) * 100}% 0)`, transform: `translateX(${dx}%)`, filter: i % 3 === 0 ? `hue-rotate(${amt * 90}deg) saturate(${1 + amt * 2})` : undefined }}>
            {children}
          </AbsoluteFill>
        );
      })}
      <AbsoluteFill style={{ background: `repeating-linear-gradient(0deg, rgba(255,255,255,${0.06 * amt}) 0 2px, transparent 2px 5px)`, mixBlendMode: 'overlay' }} />
    </AbsoluteFill>
  );
};
export const glitch = make(GlitchC);

/* ---------- split panels ---------- */
type SplitProps = { panels?: number; vertical?: boolean };
const SplitC: React.FC<P<SplitProps>> = ({ children, presentationDirection, presentationProgress: p, passedProps }) => {
  if (presentationDirection === 'entering') return <AbsoluteFill style={{ transform: `scale(${1.08 - 0.08 * EASE.expoOut(p)})` }}>{children}</AbsoluteFill>;
  const n = passedProps.panels ?? 2;
  const vertical = passedProps.vertical ?? true;
  const e = EASE.expoIn(p);
  return (
    <AbsoluteFill>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * 100;
        const b = ((i + 1) / n) * 100;
        const dir = i % 2 === 0 ? -1 : 1;
        const clip = vertical ? `inset(0 ${100 - b}% 0 ${a}%)` : `inset(${a}% 0 ${100 - b}% 0)`;
        return (
          <AbsoluteFill key={i} style={{ clipPath: clip, transform: vertical ? `translateY(${dir * e * 105}%)` : `translateX(${dir * e * 105}%)` }}>{children}</AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};
export const splitPanels = make(SplitC);

/* ---------- light sweep ---------- */
type LightProps = { color?: string; angle?: number };
const LightSweepC: React.FC<P<LightProps>> = ({ children, presentationDirection, presentationProgress: p, passedProps }) => {
  const entering = presentationDirection === 'entering';
  const pos = -40 + EASE.cubicInOut(p) * 180;
  const color = passedProps.color ?? 'rgba(255,244,220,1)';
  const angle = passedProps.angle ?? 105;
  if (!entering) return <AbsoluteFill style={{ opacity: 1 - clamp((p - 0.35) * 3), filter: `brightness(${1 + p * 0.8})` }}>{children}</AbsoluteFill>;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: clamp((p - 0.4) * 3), filter: `brightness(${1 + (1 - p) * 0.8})` }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(${angle}deg, transparent ${pos - 30}%, ${color} ${pos}%, transparent ${pos + 30}%)`, mixBlendMode: 'screen', opacity: Math.sin(Math.PI * p) }} />
    </AbsoluteFill>
  );
};
export const lightSweep = make(LightSweepC);

/* ---------- perspective flip & cube ---------- */
type FlipProps = { axis?: 'x' | 'y' };
const FlipC: React.FC<P<FlipProps>> = ({ children, presentationDirection, presentationProgress: p, passedProps }) => {
  const e = EASE.cubicInOut(p);
  const ax = passedProps.axis === 'x' ? 'rotateX' : 'rotateY';
  const entering = presentationDirection === 'entering';
  const angle = entering ? -90 + e * 90 : e * 90;
  const show = entering ? p >= 0.5 : p < 0.5;
  return (
    <AbsoluteFill style={{ perspective: 2000 }}>
      <AbsoluteFill style={{ transform: `${ax}(${angle}deg) scale(${1 - Math.sin(Math.PI * p) * 0.12})`, backfaceVisibility: 'hidden', opacity: show ? 1 : 0 }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
export const perspectiveFlip = make(FlipC);

const CubeC: React.FC<P<{ direction?: 'left' | 'right' }>> = ({ children, presentationDirection, presentationProgress: p, passedProps }) => {
  const e = EASE.cubicInOut(p);
  const s = passedProps.direction === 'right' ? -1 : 1;
  const entering = presentationDirection === 'entering';
  const angle = entering ? s * (90 - e * 90) : s * -e * 90;
  const origin = entering ? (s > 0 ? '0% 50%' : '100% 50%') : s > 0 ? '100% 50%' : '0% 50%';
  return (
    <AbsoluteFill style={{ perspective: 2400 }}>
      <AbsoluteFill style={{ transformOrigin: origin, transform: `translateX(${entering ? s * (1 - e) * 100 : -s * e * 100}%) rotateY(${angle}deg)`, filter: `brightness(${1 - Math.abs(angle) / 160})` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
export const cube = make(CubeC);

/* ---------- mask reveal (accent bar leads, content follows) ---------- */
type MaskProps = { color?: string; direction?: 'left' | 'right' | 'up' | 'down' };
const MaskRevealC: React.FC<P<MaskProps>> = ({ children, presentationDirection, presentationProgress: p, passedProps }) => {
  if (presentationDirection === 'exiting') return <AbsoluteFill style={{ transform: `translateX(${-EASE.expoIn(p) * 8}%)` }}>{children}</AbsoluteFill>;
  const bar = EASE.expoInOut(clamp(p / 0.7));
  const reveal = EASE.expoInOut(clamp((p - 0.25) / 0.75));
  const dir = passedProps.direction ?? 'left';
  const ins = (v: number) => {
    const r = (1 - v) * 100;
    return dir === 'left' ? `inset(0 ${r}% 0 0)` : dir === 'right' ? `inset(0 0 0 ${r}%)` : dir === 'up' ? `inset(${r}% 0 0 0)` : `inset(0 0 ${r}% 0)`;
  };
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: passedProps.color ?? '#E8B84B', clipPath: ins(bar), opacity: reveal >= 0.999 ? 0 : 1 }} />
      <AbsoluteFill style={{ clipPath: ins(reveal) }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
export const maskReveal = make(MaskRevealC);

/* ---------- pixel dissolve ---------- */
type PixelProps = { cols?: number; rows?: number; seed?: number };
const PixelC: React.FC<P<PixelProps>> = ({ children, presentationDirection, presentationProgress: p, passedProps }) => {
  const cols = passedProps.cols ?? 24;
  const rows = passedProps.rows ?? 14;
  const thresholds = useMemo(() => { const r = rng(passedProps.seed ?? 5); return Array.from({ length: cols * rows }, () => r()); }, [cols, rows, passedProps.seed]);
  if (presentationDirection === 'exiting') return <AbsoluteFill>{children}</AbsoluteFill>;
  const rects = thresholds.map((t, i) => (t < p ? `<rect x='${i % cols}' y='${Math.floor(i / cols)}' width='1.02' height='1.02'/>` : '')).join('');
  const svg = `url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${cols} ${rows}' preserveAspectRatio='none'>${rects}</svg>`)}")`;
  return <AbsoluteFill style={{ WebkitMaskImage: p >= 0.999 ? undefined : svg, maskImage: p >= 0.999 ? undefined : svg, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' }}>{children}</AbsoluteFill>;
};
export const pixelDissolve = make(PixelC);

/* ---------- type wipe: a giant word / numeral sweeps across and carries the cut ---------- */
type TypeWipeProps = { text?: string; color?: string; ink?: string; font?: string; weight?: number };
const TypeWipeC: React.FC<P<TypeWipeProps>> = ({ children, presentationDirection, presentationProgress: p, passedProps }) => {
  const entering = presentationDirection === 'entering';
  const e = EASE.expoInOut(p);
  // band (150% wide) travels fully off-frame: +160% → -160%; the cut happens behind it at midpoint
  const x = 160 - e * 320;
  if (!entering) return <AbsoluteFill style={{ opacity: p < 0.5 ? 1 : 0 }}>{children}</AbsoluteFill>;
  if (p >= 0.999) return <AbsoluteFill>{children}</AbsoluteFill>;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: p >= 0.5 ? 1 : 0 }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', transform: `translateX(${x}%)` }}>
        <div style={{ position: 'absolute', inset: '-10% -25%', background: passedProps.color ?? '#14213D', transform: 'skewX(-12deg)' }} />
        <div style={{ position: 'relative', fontFamily: `'${passedProps.font ?? 'Inter Tight Variable'}'`, fontWeight: passedProps.weight ?? 900, fontSize: '62vh', lineHeight: 0.8, letterSpacing: '-0.06em', color: passedProps.ink ?? '#FFFFFF', whiteSpace: 'nowrap' }}>{passedProps.text ?? ''}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export const typeWipe = make(TypeWipeC);
