/**
 * Enerji / görsel şölen efektleri (panel DIŞI sahneler için). Hepsi tik bazlı, deterministik.
 * Shake · Flash · Punch · Particles · LightSweep · GlowField · SlamText · RingBurst · Streaks · BigNumber · Parallax
 * Flaş sınırı: saniyede en fazla 3 parlama (ışığa duyarlılık eşiği altında kalır).
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, alpha } from '../themes/brand';
import { TICK, useTick, SPRING } from '../animations/motion';
import { springStep } from '../core/springs';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';
import { rng } from '../core/random';

/** Decaying camera shake from impulses at ticks. */
export function shakeAt(t: number, hits: number[], amp = 18, dur = 9) {
  let x = 0, y = 0, r = 0;
  for (const h of hits) {
    const d = t - h; if (d < 0 || d > dur) continue;
    const e = Math.pow(1 - d / dur, 2);
    x += Math.sin(d * 2.9 + h) * amp * e; y += Math.cos(d * 3.7 + h * 1.3) * amp * 0.75 * e; r += Math.sin(d * 2.2 + h) * 0.6 * e;
  }
  return { x, y, r };
}
export const Shake: React.FC<{ hits: number[]; amp?: number; children: React.ReactNode }> = ({ hits, amp = 18, children }) => {
  const t = useTick(); const s = shakeAt(t, hits, amp);
  return <AbsoluteFill style={{ transform: `translate(${s.x}px, ${s.y}px) rotate(${s.r}deg)` }}>{children}</AbsoluteFill>;
};

/** Brief white (or tinted) flash at ticks; peaks in 1 tick, decays in ~6. Min spacing 10 ticks enforced. */
export const Flash: React.FC<{ at: number[]; color?: string; max?: number }> = ({ at, color = '#FFFFFF', max = 0.85 }) => {
  const t = useTick();
  const spaced = at.filter((a, i) => i === 0 || a - at[i - 1] >= 10);
  let o = 0; for (const a of spaced) { const d = t - a; if (d >= 0 && d < 7) o = Math.max(o, max * (d < 1 ? d : Math.pow(1 - (d - 1) / 6, 2))); }
  return o > 0 ? <AbsoluteFill style={{ background: color, opacity: o, zIndex: 70, pointerEvents: 'none', mixBlendMode: color.toUpperCase() === '#FFFFFF' ? 'screen' : 'normal' }} /> : null;
};

/** Scale impulse (zoom punch) multiplier at ticks. */
export function punchAt(t: number, hits: number[], amt = 0.06) {
  let s = 1; for (const h of hits) { const d = t - h; if (d >= 0 && d < 14) s += amt * Math.sin((d / 14) * Math.PI) * Math.pow(1 - d / 14, 0.5); }
  return s;
}

/** Drifting glowing particles (deterministic). */
export const Particles: React.FC<{ n?: number; seed?: string; color?: string; speed?: number; burstAt?: number }> = ({ n = 60, seed = 'p', color = C.blue, speed = 1, burstAt }) => {
  const t = useTick(); const r = rng(seed);
  const pts = Array.from({ length: n }, () => ({ x: r() * 1920, y: r() * 1080, s: 2 + r() * 5, v: 0.3 + r() * 1.2, ph: r() * 6.28, a: r() }));
  const b = burstAt !== undefined ? EASE.expoOut(clamp((t - burstAt) / 30)) : 0;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {pts.map((p, i) => {
        const dx = (p.x - 960), dy = (p.y - 540);
        const x = p.x + Math.sin(t / 40 + p.ph) * 30 + dx * b * 0.5; const y = ((p.y - t * p.v * speed) % 1180 + 1180) % 1180 - 50 + dy * b * 0.5;
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: p.s, height: p.s, borderRadius: 99, background: color, opacity: 0.25 + 0.5 * p.a, boxShadow: `0 0 ${p.s * 4}px ${color}` }} />;
      })}
    </AbsoluteFill>
  );
};

/** Diagonal light sweep across the frame (or a box). */
export const LightSweep: React.FC<{ at: number; dur?: number; width?: number; opacity?: number }> = ({ at, dur = 20, width = 380, opacity = 0.55 }) => {
  const t = useTick(); const p = (t - at) / dur; if (p < 0 || p > 1) return null;
  return <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden', zIndex: 60 }}><div style={{ position: 'absolute', top: -400, left: -600 + EASE.cubicInOut(p) * 3200, width, height: 1900, transform: 'rotate(18deg)', background: `linear-gradient(90deg, transparent, rgba(255,255,255,${opacity}), transparent)`, mixBlendMode: 'screen' }} /></AbsoluteFill>;
};

/** Deep animated backdrop for hooks: navy + moving glow orbs + perspective grid. */
export const GlowField: React.FC<{ hue?: string; hue2?: string; intensity?: number; light?: boolean }> = ({ hue = C.blue, hue2 = '#7C3AED', intensity = 1, light }) => {
  const t = useTick(); const s = t / TICK;
  if (light) return (
    <AbsoluteFill style={{ background: 'linear-gradient(160deg, #FFFFFF 0%, #F1F5F9 100%)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 960 + Math.sin(s * 0.7) * 420 - 750, top: 540 + Math.cos(s * 0.5) * 240 - 750, width: 1500, height: 1500, borderRadius: 999, background: `radial-gradient(circle, ${alpha(hue, 0.22 * intensity)}, transparent 62%)` }} />
      <div style={{ position: 'absolute', left: 960 + Math.cos(s * 0.6) * 560 - 650, top: 540 + Math.sin(s * 0.8) * 280 - 650, width: 1300, height: 1300, borderRadius: 999, background: `radial-gradient(circle, ${alpha(hue2, 0.18 * intensity)}, transparent 62%)` }} />
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${alpha(C.ink, 0.09)} 1.6px, transparent 1.6px)`, backgroundSize: '34px 34px', backgroundPosition: `${(t * 0.6) % 34}px 0`, maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)' }} />
      <div style={{ position: 'absolute', left: -960, right: -960, bottom: -260, height: 620, transform: 'perspective(600px) rotateX(64deg)', transformOrigin: '50% 100%', backgroundImage: `linear-gradient(${alpha(hue, 0.18)} 2px, transparent 2px), linear-gradient(90deg, ${alpha(hue, 0.18)} 2px, transparent 2px)`, backgroundSize: '90px 90px', backgroundPosition: `0 ${(t * 3) % 90}px`, maskImage: 'linear-gradient(0deg, black, transparent)' }} />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{ background: '#060B1A', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 960 + Math.sin(s * 0.7) * 380 - 700, top: 540 + Math.cos(s * 0.5) * 220 - 700, width: 1400, height: 1400, borderRadius: 999, background: `radial-gradient(circle, ${alpha(hue, 0.55 * intensity)}, transparent 62%)` }} />
      <div style={{ position: 'absolute', left: 960 + Math.cos(s * 0.6) * 520 - 600, top: 540 + Math.sin(s * 0.8) * 260 - 600, width: 1200, height: 1200, borderRadius: 999, background: `radial-gradient(circle, ${alpha(hue2, 0.4 * intensity)}, transparent 62%)` }} />
      <div style={{ position: 'absolute', left: -960, right: -960, bottom: -200, height: 700, transform: 'perspective(600px) rotateX(62deg)', transformOrigin: '50% 100%', backgroundImage: `linear-gradient(${alpha('#93C5FD', 0.22)} 2px, transparent 2px), linear-gradient(90deg, ${alpha('#93C5FD', 0.22)} 2px, transparent 2px)`, backgroundSize: '90px 90px', backgroundPosition: `0 ${(t * 3) % 90}px`, maskImage: 'linear-gradient(0deg, black, transparent)' }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.55))' }} />
    </AbsoluteFill>
  );
};

/** Kinetic slam typography: each word drops from scale 2.4 with blur, lands with overshoot. Returns landing ticks via onLand for shake/flash. */
export const SlamText: React.FC<{ words: Array<{ text: string; at: number; color?: string; glow?: boolean }>; size?: number; color?: string; align?: 'left' | 'center'; style?: React.CSSProperties; maxWidth?: number }> = ({ words, size = 120, color = '#fff', align = 'center', style, maxWidth = 1700 }) => {
  const t = useTick();
  return (
    <div style={{ fontFamily: F.head, fontWeight: 800, fontSize: size, lineHeight: 1.02, letterSpacing: '-0.035em', color, textAlign: align, maxWidth, ...style }}>
      {words.map((w, i) => {
        const p = springStep((t - w.at) / TICK, SPRING.pop); const vis = t >= w.at - 1;
        return (
          <span key={i} style={{ display: 'inline-block', marginRight: '0.22em', opacity: vis ? clamp((t - w.at + 1) / 3) : 0, transform: `scale(${2.4 - 1.4 * p})`, filter: `blur(${Math.max(0, (1 - p) * 14)}px)`, color: w.color ?? color, textShadow: w.glow ? `0 0 40px ${alpha(w.color ?? '#60A5FA', 0.8)}` : undefined }}>{w.text}</span>
        );
      })}
    </div>
  );
};

/** Expanding shockwave ring. */
export const RingBurst: React.FC<{ at: number; x?: number; y?: number; color?: string; size?: number }> = ({ at, x = 960, y = 540, color = '#60A5FA', size = 900 }) => {
  const t = useTick(); const p = clamp((t - at) / 22); if (p <= 0 || p >= 1) return null;
  const e = EASE.expoOut(p);
  return <div style={{ position: 'absolute', left: x - (size * e) / 2, top: y - (size * e) / 2, width: size * e, height: size * e, borderRadius: 999, border: `${6 * (1 - p) + 1}px solid ${color}`, opacity: 1 - p, pointerEvents: 'none', zIndex: 55 }} />;
};

/** Speed streaks (radial lines) for zoom-through moments. */
export const Streaks: React.FC<{ at: number; dur?: number; color?: string }> = ({ at, dur = 14, color = '#fff' }) => {
  const t = useTick(); const p = (t - at) / dur; if (p < 0 || p > 1) return null; const r = rng('streak' + at);
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, zIndex: 58, pointerEvents: 'none' }}>
      {Array.from({ length: 48 }, (_, i) => { const a = r() * Math.PI * 2, r0 = 200 + r() * 500 + p * 700, l = 120 + r() * 260; return <line key={i} x1={960 + Math.cos(a) * r0} y1={540 + Math.sin(a) * r0} x2={960 + Math.cos(a) * (r0 + l)} y2={540 + Math.sin(a) * (r0 + l)} stroke={color} strokeWidth={2 + r() * 3} opacity={(1 - p) * 0.7} />; })}
    </svg>
  );
};

/** Big counting number with glow (money / count). */
export const BigNumber: React.FC<{ value: number; at: number; dur?: number; decimals?: number; prefix?: string; suffix?: string; size?: number; color?: string }> = ({ value, at, dur = 26, decimals = 0, prefix = '', suffix = '', size = 200, color = '#4ADE80' }) => {
  const t = useTick(); const p = EASE.expoOut(clamp((t - at) / dur)); const s = springStep((t - at) / TICK, SPRING.pop);
  return <div style={{ fontFamily: F.head, fontWeight: 800, fontSize: size, color, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums', textShadow: `0 0 60px ${alpha(color, 0.6)}`, opacity: clamp((t - at) / 4), transform: `scale(${0.6 + 0.4 * s})` }}>{prefix}{(value * p).toLocaleString('tr-TR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</div>;
};

/** 3D tilt card floating with parallax. */
export const TiltCard: React.FC<{ at: number; depth?: number; children: React.ReactNode; style?: React.CSSProperties; from?: 'left' | 'right' | 'bottom' }> = ({ at, depth = 1, children, style, from = 'bottom' }) => {
  const t = useTick(); const p = springStep((t - at) / TICK, SPRING.pop); const s = t / TICK;
  const ry = Math.sin(s * 0.9 + depth) * 8 * depth + (1 - p) * (from === 'left' ? -60 : from === 'right' ? 60 : 0);
  const rx = Math.cos(s * 0.7 + depth) * 5 * depth + (from === 'bottom' ? (1 - p) * 50 : 0);
  return <div style={{ transform: `perspective(1400px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(${(1 - p) * 200 + Math.sin(s + depth) * 10}px) scale(${0.7 + 0.3 * p})`, opacity: clamp((t - at) / 5), ...style }}>{children}</div>;
};
