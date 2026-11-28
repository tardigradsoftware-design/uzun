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

/** Final reward + next video + subscribe (after narration, OUTRO_SEC long, tick-local). */
export const Outro: React.FC<{ steps: string[]; nextTitle?: string }> = ({ steps }) => {
  const t = useTick(); const n = steps.length; const tick = (i: number) => 10 + i * 5; const done = tick(n) + 4;
  const show2 = t >= 120;
  return (
    <AbsoluteFill>
      <GlowField hue="#16A34A" hue2="#2563EB" />
      <Particles n={70} seed="outro" color="#86EFAC" burstAt={done} />
      {!show2 && (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: 1 - clamp((t - 112) / 8) }}>
          <div style={{ fontSize: 120, transform: `scale(${0.5 + 0.5 * springStep((t - done) / TICK, SPRING.pop)})`, opacity: clamp((t - done) / 3) }}>🏆</div>
          <SlamText size={96} words={[{ text: 'REHBERİ', at: done + 4, color: '#fff' }, { text: 'TAMAMLADIN', at: done + 7, color: '#86EFAC', glow: true }]} />
          <div style={{ display: 'flex', gap: 16, marginTop: 40 }}>
            {steps.map((s, i) => { const p = springStep((t - tick(i)) / TICK, SPRING.pop); return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 18px', borderRadius: 999, background: alpha('#fff', 0.1), border: `1.5px solid ${alpha('#86EFAC', 0.5)}`, color: '#fff', fontFamily: F.ui, fontSize: 21, fontWeight: 700, transform: `scale(${0.6 + 0.4 * p})`, opacity: clamp((t - tick(i)) / 3) }}>
                <span style={{ width: 30, height: 30, borderRadius: 99, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900 }}>✓</span>{s}
              </div>); })}
          </div>
        </AbsoluteFill>
      )}
      {show2 && (() => {
        // YouTube bitiş ekranı ölçüleri (1280×720 referansı ×1.5): video öğesi 615×345 → 922×518, abone öğesi 294×294 → 441×441.
        // Bu alanların İÇİ boş bırakılır: YouTube kendi küçük resmini ve kanal fotoğrafını üstüne koyar.
        const V = { x: 170, y: 300, w: 922, h: 518 }, S = { x: 1290, y: 338, d: 441 };
        const q = springStep((t - 120) / TICK, SPRING.ui); const glow = 0.35 + 0.15 * Math.sin(t / 8);
        return (
          <AbsoluteFill style={{ opacity: clamp((t - 120) / 6) }}>
            <div style={{ position: 'absolute', left: V.x, top: V.y - 70, fontFamily: F.head, fontSize: 40, fontWeight: 800, color: '#fff', letterSpacing: '-0.01em' }}>Sıradaki rehber <span style={{ color: '#93C5FD' }}>▶</span></div>
            <div style={{ position: 'absolute', left: V.x, top: V.y, width: V.w, height: V.h, borderRadius: 18, background: alpha('#000', 0.35), boxShadow: `0 0 0 3px ${alpha('#93C5FD', glow + 0.2)}, 0 0 80px ${alpha('#60A5FA', glow)}`, transform: `scale(${0.92 + 0.08 * q})` }} />
            <div style={{ position: 'absolute', left: S.x, top: S.y, width: S.d, height: S.d, borderRadius: 999, background: alpha('#000', 0.35), boxShadow: `0 0 0 3px ${alpha('#fff', glow + 0.2)}, 0 0 80px ${alpha('#fff', glow * 0.6)}`, transform: `scale(${0.92 + 0.08 * q})` }} />
            <div style={{ position: 'absolute', left: S.x - 40, width: S.d + 80, top: S.y + S.d + 34, textAlign: 'center', fontFamily: F.head, fontSize: 34, fontWeight: 800, color: '#fff' }}>Kanala katıl</div>
          </AbsoluteFill>
        );
      })()}
      <LightSweep at={done + 8} /><RingBurst at={done} y={420} color="#86EFAC" size={1400} />
      <Flash at={[done]} max={0.6} />
      {steps.map((_, i) => <Sfx key={i} at={tick(i)} name="pop" volume={0.25} />)}
      <Sfx at={done} name="impact" volume={0.4} /><Sfx at={done + 4} name="success" volume={0.35} /><Sfx at={120} name="swish" volume={0.3} />
    </AbsoluteFill>
  );
};
