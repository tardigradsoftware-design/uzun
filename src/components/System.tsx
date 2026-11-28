/**
 * Sistem bileşenleri: SubtitleSystem · TransitionEngine · Sfx · Backdrop · Stage
 */
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { C, F, alpha } from '../themes/brand';
import { EASE } from '../core/easing';
import { clamp } from '../core/timing';
import { TICK, useTick } from '../animations/motion';
import type { Cue } from '../sync/captions';
import { normTok, type TransitionName, type Word } from '../sync/timeline';

/** Synced subtitles: spoken word in ink, upcoming words muted, keywords coloured. Sits in the reserved bottom band. */
export const SubtitleSystem: React.FC<{ words: Word[]; cues: Cue[]; keywords?: Record<string, string>; position?: 'bottom' | 'top' }> = ({ words, cues, keywords = {}, position = 'bottom' }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const cue = cues.find((c) => t >= c.start - 0.05 && t < c.end);
  if (!cue) return null;
  const kw = (s: string) => { const n = normTok(s); for (const [k, col] of Object.entries(keywords)) if (n.startsWith(normTok(k))) return col; return null; };
  const inP = clamp((t - cue.start + 0.05) / 0.12);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, [position === 'bottom' ? 'bottom' : 'top']: position === 'bottom' ? 40 : 30, display: 'flex', justifyContent: 'center', zIndex: 90, pointerEvents: 'none' }}>
      <div style={{ maxWidth: 1500, padding: '12px 30px', borderRadius: 16, background: alpha(C.ink, 0.86), fontFamily: F.sub, fontSize: 42, fontWeight: 600, lineHeight: 1.25, textAlign: 'center', opacity: inP, transform: `translateY(${(1 - inP) * 6}px)` }}>
        {words.slice(cue.i0, cue.i1 + 1).map((w, k) => {
          const spoken = t >= w.start - 0.03; const col = kw(w.text);
          return <span key={k} style={{ color: col ? (spoken ? col : alpha(col, 0.6)) : spoken ? '#FFFFFF' : 'rgba(255,255,255,0.62)', fontWeight: col ? 750 : 600 }}>{w.text}{k < cue.i1 - cue.i0 ? ' ' : ''}</span>;
        })}
      </div>
    </div>
  );
};

export const T_TICKS = 10; // geçiş süresi (0.4 sn)
/** Incoming-scene transition (drawn over the outgoing scene). */
export const TransitionIn: React.FC<{ kind: TransitionName; children: React.ReactNode }> = ({ kind, children }) => {
  const tick = useTick(); const p = EASE.cubicOut(clamp(tick / T_TICKS));
  let style: React.CSSProperties = {};
  if (kind === 'fade') style = { opacity: p };
  else if (kind === 'slide') style = { transform: `translateX(${(1 - p) * 100}%)`, boxShadow: p < 1 ? '-30px 0 60px rgba(15,23,42,0.18)' : undefined };
  else if (kind === 'zoom') style = { opacity: clamp(p * 1.6), transform: `scale(${1.05 - 0.05 * p})` };
  else if (kind === 'mask') style = { clipPath: `circle(${p * 120}% at 50% 50%)` };
  else if (kind === 'wipe') style = { clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` };
  else if (kind === 'whip') { const q = EASE.expoOut(clamp(tick / 9)); style = { transform: `translateX(${(1 - q) * 110}%) skewX(${(1 - q) * -8}deg)`, filter: `blur(${(1 - q) * 28}px)` }; }
  else if (kind === 'smear') { const q = EASE.expoOut(clamp(tick / 8)); style = { transform: `translateX(${(1 - q) * -70}%) scaleX(${1 + (1 - q) * 0.6})`, filter: `blur(${(1 - q) * 40}px)`, opacity: clamp(tick / 2) }; }
  else if (kind === 'zoomThrough') { const q = EASE.expoOut(clamp(tick / 10)); style = { transform: `scale(${1 + (1 - q) * 0.9})`, filter: `blur(${(1 - q) * 22}px)`, opacity: clamp(tick / 3) }; }
  const flashO = kind === 'flash' || kind === 'zoomThrough' ? (tick < 1 ? Math.max(0, tick) : Math.pow(clamp(1 - (tick - 1) / 7), 2)) * 0.85 : 0;
  return (
    <AbsoluteFill style={style}>
      {children}
      {flashO > 0 && <AbsoluteFill style={{ background: '#fff', opacity: flashO, pointerEvents: 'none' }} />}
    </AbsoluteFill>
  );
};

/** One-shot sound effect at a scene-local tick. */
export const Sfx: React.FC<{ at: number; name: 'click' | 'key' | 'whoosh' | 'pop' | 'success' | 'notify' | 'alert' | 'stamp' | 'paper' | 'impact' | 'riser' | 'swish' | 'cash'; volume?: number }> = ({ at, name, volume = 0.35 }) => {
  const { fps } = useVideoConfig();
  return <Sequence from={Math.max(0, Math.round((at * fps) / TICK))} durationInFrames={Math.round(fps * 1)} layout="none"><Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} /></Sequence>;
};
/** Typing ticks while a query is typed (every ~3 chars, quiet). */
export const TypingSfx: React.FC<{ at: number; chars: number; dur?: number }> = ({ at, chars, dur }) => {
  const d = dur ?? Math.min(TICK * 1.8, Math.max(TICK * 0.8, chars * 2)); const n = Math.max(3, Math.round(chars / 3));
  return <>{Array.from({ length: n }, (_, i) => <Sfx key={i} at={at + (d * i) / n} name="key" volume={0.12} />)}</>;
};

/** Light backdrop: soft gradient + faint grid, very slow drift (no flashing). */
export const Backdrop: React.FC<{ tint?: string }> = ({ tint = C.blue }) => {
  const tick = useTick(); const d = (tick / TICK) * 6;
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <AbsoluteFill style={{ background: `radial-gradient(1200px 700px at ${20 + Math.sin(d / 40) * 4}% 0%, ${alpha(tint, 0.08)}, transparent 70%), radial-gradient(900px 600px at 100% 100%, ${alpha(C.green, 0.05)}, transparent 70%)` }} />
      <AbsoluteFill style={{ backgroundImage: `linear-gradient(${alpha(C.ink, 0.035)} 1px, transparent 1px), linear-gradient(90deg, ${alpha(C.ink, 0.035)} 1px, transparent 1px)`, backgroundSize: '48px 48px', maskImage: 'linear-gradient(180deg, black, transparent 85%)' }} />
    </AbsoluteFill>
  );
};

/** Safe content area: everything a scene draws lives between header (top 110) and subtitle band (bottom 150). */
export const SAFE = { top: 120, bottom: 930, left: 110, right: 1810, w: 1700, h: 810 } as const;
