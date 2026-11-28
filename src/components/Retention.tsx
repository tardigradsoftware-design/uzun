/**
 * İzleyici tutma katmanı (her videoya şablondan otomatik eklenir):
 * TopProgress · TeaserLock · AchievementToast · Confetti · Outro (final ödülü + sıradaki video + abone)
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, alpha } from '../themes/brand';
import { TICK, useTick, SPRING } from '../animations/motion';
import { springStep } from '../core/springs';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';
import { rng } from '../core/random';
import { Sfx } from './System';
import { Flash, GlowField, LightSweep, Particles, RingBurst, SlamText } from './Fx';

/** Thin chapter progress bar at the very top edge. `t` and chapter marks in seconds. */
export const TopProgress: React.FC<{ nowSec: number; totalSec: number; marks: number[]; dark?: boolean }> = ({ nowSec, totalSec, marks, dark }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 7, background: dark ? alpha('#fff', 0.12) : alpha(C.ink, 0.08), zIndex: 95 }}>
    <div style={{ height: '100%', width: `${clamp(nowSec / totalSec) * 100}%`, background: `linear-gradient(90deg, ${C.blue}, ${C.green})`, boxShadow: `0 0 12px ${alpha(C.blue, 0.6)}` }} />
    {marks.map((m, i) => <div key={i} style={{ position: 'absolute', left: `${(m / totalSec) * 100}%`, top: 0, width: 4, height: 7, background: nowSec >= m ? '#fff' : dark ? alpha('#fff', 0.5) : alpha(C.ink, 0.35) }} />)}
  </div>
);

/** Confetti burst from a point (deterministic). */
export const Confetti: React.FC<{ at: number; x?: number; y?: number; n?: number }> = ({ at, x = 960, y = 300, n = 70 }) => {
  const t = useTick(); const d = t - at; if (d < 0 || d > 60) return null; const r = rng('cf' + at);
  const cols = [C.blue, C.green, C.amber, '#F472B6', '#A78BFA', '#FACC15'];
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 92 }}>
      {Array.from({ length: n }, (_, i) => {
        const a = r() * Math.PI * 2, v = 8 + r() * 18, rot = r() * 720;
        const px = x + Math.cos(a) * v * d, py = y + Math.sin(a) * v * d * 0.8 + 0.25 * d * d;
        return <div key={i} style={{ position: 'absolute', left: px, top: py, width: 10 + r() * 8, height: 6 + r() * 6, background: cols[i % cols.length], borderRadius: 2, transform: `rotate(${rot + d * 12}deg)`, opacity: 1 - d / 60 }} />;
      })}
    </AbsoluteFill>
  );
};

/** "ADIM n TAMAMLANDI ✓" achievement toast (tick-local: starts at 0). */
export const AchievementToast: React.FC<{ n: number; total: number; label: string }> = ({ n, total, label }) => {
  const t = useTick(); const p = springStep(t / TICK, SPRING.pop); const out = clamp((t - 48) / 8);
  if (t > 60) return null;
  return (
    <>
      <div style={{ position: 'absolute', left: '50%', top: 110, transform: `translateX(-50%) translateY(${(1 - p) * -60 - out * 40}px) scale(${0.7 + 0.3 * p})`, opacity: clamp(t / 3) * (1 - out), zIndex: 93, display: 'flex', alignItems: 'center', gap: 18, padding: '16px 30px 16px 16px', borderRadius: 999, background: C.ink, boxShadow: `0 20px 60px ${alpha(C.ink, 0.4)}, 0 0 0 3px ${alpha(C.green, 0.6)}`, fontFamily: F.ui, color: '#fff' }}>
        <span style={{ width: 54, height: 54, borderRadius: 99, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 900 }}>✓</span>
        <div><div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', color: '#86EFAC' }}>ADIM {n}/{total} TAMAMLANDI</div><div style={{ fontSize: 24, fontWeight: 750 }}>{label}</div></div>
        <div style={{ marginLeft: 14, display: 'flex', gap: 5 }}>{Array.from({ length: total }, (_, i) => <span key={i} style={{ width: 22, height: 8, borderRadius: 4, background: i < n ? C.green : alpha('#fff', 0.2) }} />)}</div>
      </div>
      <Confetti at={2} y={150} n={50} />
      <Sfx at={0} name="success" volume={0.3} /><Sfx at={2} name="cash" volume={0.22} />
    </>
  );
};

/** Locked secret chip: appears (lockAt) → waits in the corner → unlocks with burst (unlockAt). Ticks are global-video ticks. */
export const TeaserLock: React.FC<{ text: string; lockAt: number; unlockAt: number }> = ({ text, lockAt, unlockAt }) => {
  const t = useTick(); if (t < lockAt || t > unlockAt + 70) return null;
  const intro = t - lockAt; const big = 1 - EASE.cubicInOut(clamp((intro - 45) / 18)); // first big in center, then flies to corner
  const p = springStep(intro / TICK, SPRING.pop); const unlocked = t >= unlockAt; const u = springStep((t - unlockAt) / TICK, SPRING.pop);
  const wob = !unlocked && t > unlockAt - 45 ? Math.sin(t * 1.4) * 4 * clamp((t - unlockAt + 45) / 45) : 0; // tension: shakes just before unlock
  const x = 960 + (1600 - 960) * (1 - big), y = 520 + (62 - 520) * (1 - big), sc = (0.55 + 0.45 * big) * (0.6 + 0.4 * p) * (unlocked ? 1 + 0.25 * Math.sin(Math.min(1, u) * Math.PI) : 1);
  const fade = unlocked ? 1 - clamp((t - unlockAt - 55) / 15) : 1;
  return (
    <>
      <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${sc}) rotate(${wob}deg)`, zIndex: 94, opacity: clamp(intro / 4) * fade, display: 'flex', alignItems: 'center', gap: 18, padding: '18px 28px', borderRadius: 24, background: unlocked ? `linear-gradient(135deg, ${C.green}, #15803D)` : 'linear-gradient(135deg, #111827, #1E293B)', border: `2px solid ${unlocked ? '#86EFAC' : alpha('#FACC15', 0.7)}`, boxShadow: `0 24px 60px rgba(0,0,0,0.45), 0 0 40px ${alpha(unlocked ? C.green : '#FACC15', 0.35)}`, fontFamily: F.ui, color: '#fff', whiteSpace: 'nowrap' }}>
        <span style={{ fontSize: 40 }}>{unlocked ? '🔓' : '🔒'}</span>
        <div><div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', color: unlocked ? '#DCFCE7' : '#FACC15' }}>{unlocked ? 'KİLİT AÇILDI' : 'VİDEONUN SONUNDA'}</div><div style={{ fontSize: 26, fontWeight: 800, filter: unlocked ? 'none' : 'blur(0px)' }}>{text}</div></div>
      </div>
      {intro >= 0 && intro < 2 && <Sfx at={0} name="pop" volume={0.3} />}
      {unlocked && <><RingBurst at={unlockAt} x={1600} y={62} color="#86EFAC" size={700} /><Confetti at={unlockAt} x={1600} y={62} /></>}
    </>
  );
};

/**
 * TEK bitiş ekranı (YouTube end screen). Son narasyon sahnesinde başlar, kapanış 10 sn ile kesintisiz devam eder.
 * Ölçüler (1280×720 ×1.5): video öğesi 922×518 @170,300; abone dairesi 441 @1290,338 — içleri boş, YouTube doldurur.
 */
export const EndScreen: React.FC<{ light?: boolean; intro?: boolean }> = ({ light, intro }) => {
  const t = useTick(); const V = { x: 170, y: 300, w: 922, h: 518 }, S = { x: 1290, y: 338, d: 441 };
  const q = intro ? springStep(t / TICK, SPRING.ui) : 1; const glow = 0.35 + 0.15 * Math.sin(t / 8);
  const ink = light ? C.ink : '#fff', sub = light ? C.muted : '#CBD5E1', slot = light ? alpha(C.ink, 0.035) : alpha('#000', 0.35), edge = light ? C.blue : '#93C5FD';
  const ang = (t * 2.2) % 360;
  const slotStyle = (r: number | string): React.CSSProperties => ({ borderRadius: r, background: slot, boxShadow: `0 0 0 3px ${alpha(edge, glow + 0.25)}, 0 0 60px ${alpha(edge, glow * 0.6)}, 0 30px 80px ${alpha(light ? C.ink : '#000', 0.16)}` });
  return (
    <AbsoluteFill style={{ clipPath: intro ? `circle(${EASE.expoOut(clamp(t / 14)) * 130}% at 50% 50%)` : undefined }}>
      <GlowField hue={C.blue} hue2={C.green} light={light} intensity={0.8} />
      <Particles n={40} seed="end" color={edge} speed={0.8} />
      <AbsoluteFill style={{ opacity: intro ? clamp(t / 8) : 1 }}>
        <div style={{ position: 'absolute', left: V.x, top: V.y - 84, fontFamily: F.head, fontSize: 44, fontWeight: 800, color: ink, letterSpacing: '-0.02em', transform: `translateY(${(1 - q) * 20}px)` }}>İzlemeye devam et <span style={{ color: edge }}>▶</span></div>
        <div style={{ position: 'absolute', left: V.x, top: V.y, width: V.w, height: V.h, ...slotStyle(20), transform: `scale(${0.94 + 0.06 * q})`, overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: -400, background: `conic-gradient(from ${ang}deg, transparent 0deg, ${alpha(edge, 0.22)} 40deg, transparent 80deg)` }} />
        </div>
        <div style={{ position: 'absolute', left: S.x, top: S.y, width: S.d, height: S.d, ...slotStyle(999), transform: `scale(${(0.94 + 0.06 * q) * (1 + 0.02 * Math.sin(t / 6))})` }} />
        <svg width={S.d + 60} height={S.d + 60} style={{ position: 'absolute', left: S.x - 30, top: S.y - 30, transform: `rotate(${ang}deg)` }}><circle cx={(S.d + 60) / 2} cy={(S.d + 60) / 2} r={S.d / 2 + 22} fill="none" stroke={edge} strokeWidth={3} strokeDasharray="14 18" opacity={0.6} /></svg>
        <div style={{ position: 'absolute', left: S.x - 60, width: S.d + 120, top: S.y + S.d + 34, textAlign: 'center', fontFamily: F.head, fontSize: 34, fontWeight: 800, color: ink }}>Abone ol</div>
        <div style={{ position: 'absolute', left: S.x - 60, width: S.d + 120, top: S.y + S.d + 82, textAlign: 'center', fontFamily: F.ui, fontSize: 22, fontWeight: 600, color: sub }}>Her hafta yeni hak rehberi</div>
      </AbsoluteFill>
      {intro && <><LightSweep at={6} opacity={light ? 0.35 : 0.55} /><Sfx at={0} name="swish" volume={0.25} /></>}
    </AbsoluteFill>
  );
};
export const Outro: React.FC<{ steps: string[]; nextTitle?: string; light?: boolean }> = ({ light }) => <EndScreen light={light} intro />;
