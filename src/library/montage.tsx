/**
 * Montaj hook'u (cold open): seslendirme 1–3 kelimelik çekimlere bölünür; her çekim sert kesmeyle farklı
 * düzen/renk/ölçekte gelir (kinetik tipografi + ikon araları + sayı vuruşları). Hook verisini (beats/items/reveal) yeniden kullanır.
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, alpha } from '../themes/brand';
import { TICK, useTick, SPRING } from '../animations/motion';
import { springStep } from '../core/springs';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';
import { useScene } from '../sync/scene';
import { normTok } from '../sync/timeline';
import { Sfx } from '../components/System';
import { Particles, RingBurst, Streaks } from '../components/Fx';
import { BLOCKS, BlockName } from '../components/Editorial';
import { Icon, IconName } from './ui';
import type { HookProps } from './scenes';

type Shot = { t0: number; t1: number; text: string; icon?: IconName; color?: string; big?: boolean };
const STYLES = ['black', 'white', 'accent', 'icon', 'ink', 'outline', 'cream', 'blue'] as const;

export const Montage: React.FC<HookProps & { accent?: string }> = ({ beats, items = [], reveal }) => {
  const sc = useScene(); const t = useTick();
  const ws = sc.words;
  // emphasis colours from hook beats (words that appear in a coloured beat)
  const hot = new Map<string, string>(); beats.forEach((b) => b.color && b.text.split(/\s+/).forEach((w) => hot.set(normTok(w), b.color!)));
  const icons = items.map((x) => ({ key: normTok(x.label.split(' ')[0]), icon: x.icon }));
  const rAt = reveal ? sc.at(reveal.at as string) : 1e9;
  // build shots: break at punctuation, pauses, or every 2–3 words (~0.5 s)
  const shots: Shot[] = []; let cur: typeof ws = [];
  const flush = () => { if (!cur.length) return; const text = cur.map((w) => w.text.replace(/[,.;:!?]+$/, '')).join(' '); const n = normTok(text);
    const ic = icons.find((x) => x.key && n.includes(x.key))?.icon; const col = cur.map((w) => hot.get(normTok(w.text))).find(Boolean);
    shots.push({ t0: cur[0].t0, t1: cur[cur.length - 1].t1, text, icon: ic, color: col, big: /\d/.test(text) || !!col }); cur = []; };
  ws.forEach((w, i) => { if (w.t0 >= rAt - 1 && reveal) return; cur.push(w); const nxt = ws[i + 1]; const len = cur.map((x) => x.text).join(' ').length;
    if (/[,.;:!?]$/.test(w.text) || !nxt || nxt.t0 - w.t1 > 4 || cur.length >= 3 || len > 16 || (cur.length >= 2 && w.t1 - cur[0].t0 > 16)) flush(); });
  flush();
  const k = shots.reduce((a, s, i) => (t >= s.t0 - 1 ? i : a), 0); const s = shots[k];
  const accent = beats.find((b) => b.color)?.color ?? '#EF4433';
  const style = s?.icon ? 'icon' : STYLES[k % STYLES.length];
  const local = s ? t - s.t0 : 0; const e = EASE.expoOut(clamp(local / 6)); const drift = 1 + clamp(local / 40) * 0.07;
  const pal: Record<string, { bg: string; ink: string; hi: string }> = {
    black: { bg: '#07080B', ink: '#FFFFFF', hi: accent }, white: { bg: '#FFFFFF', ink: C.ink, hi: accent }, accent: { bg: accent, ink: '#07080B', hi: '#FFFFFF' },
    icon: { bg: '#0F172A', ink: '#FFFFFF', hi: accent }, ink: { bg: '#0F172A', ink: '#FFFFFF', hi: '#D4FF3A' }, outline: { bg: '#07080B', ink: 'transparent', hi: accent },
    cream: { bg: BLOCKS.cream.bg, ink: '#0B0B0C', hi: '#EF4433' }, blue: { bg: BLOCKS.blue.bg, ink: '#FFFFFF', hi: '#D4FF3A' },
  };
  const P = pal[style]; const flash = local < 2 && k % 2 === 0 ? 1 - local / 2 : 0;
  const len = s ? s.text.length : 4; const size = Math.min(s?.big ? 300 : 240, 1650 / (Math.max(3, len) * 0.62));
  const showReveal = reveal && t >= rAt - 1; const rp = springStep((t - rAt) / TICK, SPRING.pop);
  const tilt = style === 'white' ? -2 : style === 'accent' ? 2 : 0;
  return (
    <AbsoluteFill style={{ background: showReveal ? '#07080B' : P.bg, overflow: 'hidden' }}>
      {!showReveal && s && (
        <AbsoluteFill key={k} style={{ transform: `scale(${drift}) rotate(${tilt}deg)`, alignItems: style === 'white' || style === 'cream' ? 'flex-start' : 'center', justifyContent: 'center', padding: '0 140px' }}>
          {style === 'icon' && s.icon && <div style={{ marginBottom: 30, transform: `scale(${0.6 + 0.4 * springStep(local / TICK, SPRING.pop)}) rotate(${(1 - e) * -20}deg)`, filter: `drop-shadow(0 0 40px ${alpha(accent, 0.6)})` }}><Icon name={s.icon} size={260} color={accent} stroke={1.6} /></div>}
          <div lang="tr" style={{ fontFamily: style === 'cream' ? F.serif : F.display, fontStyle: style === 'cream' ? 'italic' : 'normal', fontWeight: style === 'cream' ? 400 : 900, fontStretch: '125%', fontSize: style === 'cream' ? size * 1.1 : style === 'icon' ? size * 0.6 : size, lineHeight: 0.95, letterSpacing: style === 'cream' ? '-0.01em' : '-0.02em', textTransform: style === 'cream' ? 'none' : 'uppercase',
            color: s.color && style !== 'accent' ? s.color : P.ink, WebkitTextStroke: style === 'outline' ? `3px ${s.color ?? '#FFFFFF'}` : undefined,
            transform: `translateX(${(1 - e) * (k % 2 ? -220 : 220)}px) scale(${1.25 - 0.25 * e})`, filter: `blur(${(1 - e) * 16}px)`, textShadow: style === 'outline' ? `0 0 60px ${alpha(s.color ?? '#FFFFFF', 0.5)}` : undefined, textAlign: style === 'white' || style === 'cream' ? 'left' : 'center' }}>
            {s.text}{(style === 'black' || style === 'blue') && <span style={{ color: P.hi }}>.</span>}
          </div>
          {(style === 'white' || style === 'ink') && <div style={{ marginTop: 26, height: 14, width: `${EASE.expoOut(clamp((local - 2) / 8)) * 60}%`, background: P.hi, borderRadius: 7 }} />}
        </AbsoluteFill>
      )}
      {showReveal && reveal && (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 24 }}>
          <Particles n={90} seed={'mr' + reveal.text} color={reveal.color ?? accent} speed={2} burstAt={rAt} />
          <div lang="tr" style={{ fontFamily: F.display, fontWeight: 900, fontStretch: '125%', fontSize: Math.min(300, 1700 / (reveal.text.length * 0.62)), color: reveal.color ?? accent, textTransform: 'uppercase', textShadow: `0 0 90px ${alpha(reveal.color ?? accent, 0.7)}`, transform: `scale(${2.2 - 1.2 * rp})`, filter: `blur(${Math.max(0, (1 - rp) * 12)}px)` }}>{reveal.text}</div>
          {reveal.sub && <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 72, color: '#E2E8F0', opacity: clamp((t - rAt - 6) / 6) }}>{reveal.sub}</div>}
        </AbsoluteFill>
      )}
      {flash > 0 && <AbsoluteFill style={{ background: '#FFFFFF', opacity: flash * 0.55 }} />}
      {/* cinematic letterbox bars + frame counter for a filmic feel */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 70, background: '#000', opacity: 0.85 }} /><div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 70, background: '#000', opacity: 0.85 }} />
      <div style={{ position: 'absolute', left: 80, bottom: 22, fontFamily: F.mono, fontSize: 18, letterSpacing: '0.2em', color: alpha('#FFFFFF', 0.6) }}>{String(k + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')}</div>
      {reveal && <><RingBurst at={rAt} color={reveal.color ?? accent} size={1600} /><Streaks at={rAt - 2} /></>}
      <Sfx at={0} name="riser" volume={0.25} />
      {shots.map((x, i) => <Sfx key={i} at={x.t0} name={x.big || x.icon ? 'impact' : i % 2 ? 'swish' : 'key'} volume={x.big || x.icon ? 0.3 : 0.22} />)}
      {reveal && <Sfx at={rAt} name="impact" volume={0.45} />}
    </AbsoluteFill>
  );
};
