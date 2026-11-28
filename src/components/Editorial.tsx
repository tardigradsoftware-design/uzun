/**
 * Editoryal hareket dili (referans: color-block showreel): tam ekran düz renk blokları, ekstra geniş/kalın vitrin tipi,
 * italik serif vurgu, HUD çerçeve (köşe çizgileri + mono etiketler), smear (hareket bulanıklığı) girişleri.
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { C, F, alpha } from '../themes/brand';
import { TICK, useTick, SPRING } from '../animations/motion';
import { springStep } from '../core/springs';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';

export const BLOCKS = {
  coral: { bg: '#EF4433', ink: '#0B0B0C', accent: '#FFFFFF' },
  black: { bg: '#0B0B0C', ink: '#F2EEE6', accent: '#EF4433' },
  cream: { bg: '#F2EEE6', ink: '#0B0B0C', accent: '#EF4433' },
  blue: { bg: '#2B2EF0', ink: '#FFFFFF', accent: '#D4FF3A' },
  lime: { bg: '#D4FF3A', ink: '#0B0B0C', accent: '#2B2EF0' },
  ink: { bg: '#0F172A', ink: '#FFFFFF', accent: '#60A5FA' },
} as const;
export type BlockName = keyof typeof BLOCKS;

/** Giant extended display word(s): enters with horizontal smear (motion blur) + overshoot. */
export const DisplayType: React.FC<{ text: string; at: number; size?: number; color: string; dot?: string; align?: 'left' | 'center'; dir?: 1 | -1; maxWidth?: number }> = ({ text, at, size = 220, color, dot, align = 'center', dir = 1, maxWidth = 1700 }) => {
  const t = useTick(); const p = springStep((t - at) / TICK, SPRING.pop); const e = EASE.expoOut(clamp((t - at) / 9));
  if (t < at - 1) return null;
  const fit = Math.min(size, maxWidth / (Math.max(4, text.length) * 0.82));
  return (
    <div lang="tr" style={{ fontFamily: F.display, fontWeight: 900, fontStretch: '125%', fontSize: fit, lineHeight: 0.92, letterSpacing: '-0.02em', textTransform: 'uppercase', color, textAlign: align, whiteSpace: 'nowrap',
      transform: `translateX(${(1 - e) * 260 * dir}px) scaleX(${1 + (1 - e) * 0.35})`, filter: `blur(${(1 - e) * 18}px)`, opacity: clamp((t - at + 1) / 3) }}>
      {text}{dot && <span style={{ color: dot, display: 'inline-block', transform: `scale(${p})` }}>.</span>}
    </div>
  );
};

/** Editorial italic serif line. */
export const SerifLine: React.FC<{ text: string; at: number; size?: number; color: string; align?: 'left' | 'center' }> = ({ text, at, size = 64, color, align = 'center' }) => {
  const t = useTick(); const p = springStep((t - at) / TICK, SPRING.ui);
  return <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: size, color, textAlign: align, opacity: clamp((t - at) / 6), transform: `translateY(${(1 - p) * 24}px)` }}>{text}</div>;
};

/** HUD frame: corner brackets + small mono labels (timecode, label). Always on, very subtle. */
export const HudFrame: React.FC<{ label: string; right?: string; dark?: boolean }> = ({ label, right = '1080P · 30 FPS', dark }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const col = dark ? alpha('#FFFFFF', 0.55) : alpha(C.ink, 0.4);
  const s = Math.floor(frame / fps); const tc = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}:${String(frame % fps).padStart(2, '0')}`;
  const corner = (pos: React.CSSProperties, bt: string, bl: string) => <div style={{ position: 'absolute', width: 34, height: 34, ...pos, [bt]: `2px solid ${col}`, [bl]: `2px solid ${col}` } as React.CSSProperties} />;
  const mono: React.CSSProperties = { position: 'absolute', fontFamily: F.mono, fontSize: 15, letterSpacing: '0.12em', color: col, textTransform: 'uppercase' };
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 84 }}>
      {corner({ left: 22, top: 22 }, 'borderTop', 'borderLeft')}{corner({ right: 22, top: 22 }, 'borderTop', 'borderRight')}
      {corner({ left: 22, bottom: 22 }, 'borderBottom', 'borderLeft')}{corner({ right: 22, bottom: 22 }, 'borderBottom', 'borderRight')}
      <div style={{ ...mono, left: 70, bottom: 30 }}>{tc}</div>
      <div style={{ ...mono, right: 70, bottom: 30 }}>{label} · {right}</div>
    </AbsoluteFill>
  );
};

/** Solid color block background with a slow sweeping line motif (keeps motion alive). */
export const BlockBg: React.FC<{ name: BlockName }> = ({ name }) => {
  const t = useTick(); const b = BLOCKS[name];
  return (
    <AbsoluteFill style={{ background: b.bg, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 80, right: 80, top: 250, height: 2, background: alpha(b.ink, 0.25), transformOrigin: 'left', transform: `scaleX(${EASE.expoOut(clamp(t / 18))})` }} />
      <div style={{ position: 'absolute', left: 80, right: 80, bottom: 250, height: 2, background: alpha(b.ink, 0.25), transformOrigin: 'right', transform: `scaleX(${EASE.expoOut(clamp((t - 4) / 18))})` }} />
    </AbsoluteFill>
  );
};
