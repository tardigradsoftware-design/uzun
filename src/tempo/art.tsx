/** Tempo stili: renk/yazı + kodla çizilmiş nesneler (para, kasa, telefon, kişi, pencere, bina, kart…). Telifli öğe/logo yok. */
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import { TICK, useTick } from '../animations/motion';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';
import { measureText } from '@remotion/layout-utils';

/** AÇIK TEMA (kullanıcı talimatı: video her zaman açık tema). white = yüzey beyazı; fg = sayfa üstü yazı; hi = sayfa üstü vurgu yazısı (gold yalnızca dolgu) */
export const C = { bg: '#EEF2F8', bg2: '#FFFFFF', fg: '#0F172A', hi: '#D96A00', gold: '#FFC53D', gold2: '#E59B00', red: '#E5303D', edv: '#C8102E', teal: '#0FAF93', white: '#FFFFFF', dim: '#5B6585', ink: '#0B1020', blue: '#2F6BFF', purple: '#6B3FD1', green: '#0E8F7A', panel: '#E2E7F1', panel2: '#D9DFEC' };
export const SHADOW = '0 24px 60px rgba(15,23,42,0.18)';
/** güvenli alan: hiçbir yazı bu kenar boşluğunun dışına çıkmaz */
export const SAFE = 48;
export const F = { d: "'Archivo Variable', sans-serif", u: "'Inter Variable', sans-serif", m: "'IBM Plex Mono', monospace" };

/** t anından itibaren d tikte 0→1 */
export const r = (t: number, a: number, d = 8, e: keyof typeof EASE = 'expoOut') => EASE[e](clamp((t - a) / d));

export type SfxName = 'click' | 'key' | 'whoosh' | 'pop' | 'success' | 'stamp' | 'paper' | 'impact' | 'swish' | 'notify' | 'riser' | 'cash' | 'alert' | 'sig' | 'vault' | 'lock' | 'chain' | 'tear' | 'flip' | 'coin' | 'coins' | 'thunder' | 'tick' | 'type' | 'sent' | 'rise' | 'thud' | 'bildirim';
export const Sfx: React.FC<{ at: number; name: SfxName; volume?: number }> = ({ at, name, volume = 0.3 }) => {
  const { fps } = useVideoConfig();
  return <Sequence from={Math.max(0, Math.round((at * fps) / TICK))} durationInFrames={Math.round(fps * 1.6)} layout="none"><Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} /></Sequence>;
};

export const Center: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <AbsoluteFill style={{ display: 'grid', placeItems: 'center', ...style }}>{children}</AbsoluteFill>;

/** iri vuruş yazısı: küçükten büyüyerek gelir (asla 1'i aşmaz); genişliği ekrana sığmazsa punto otomatik küçülür */
export const Slam: React.FC<{ at: number; text: string; size?: number; color?: string; bg?: string; style?: React.CSSProperties; rot?: number }> = ({ at, text, size = 200, color = C.fg, bg, style, rot = 0 }) => {
  const t = useTick(); if (t < at) return null; const p = r(t, at, 7);
  const left = typeof style?.left === 'number' ? style.left : typeof style?.right === 'number' ? style.right : SAFE;
  const avail = 1920 - SAFE - left - (rot ? 40 : 0);
  const fs = fitSize(text, size, avail - (bg ? size * 0.36 : 0));
  return <div style={{ position: 'absolute', fontFamily: F.d, fontWeight: 900, fontSize: fs, lineHeight: 0.92, letterSpacing: '-0.045em', color, background: bg, padding: bg ? '0.06em 0.18em 0.12em' : 0, transform: `scale(${0.55 + 0.45 * p}) rotate(${rot}deg)`, transformOrigin: typeof style?.right === 'number' ? '100% 50%' : '0% 50%', opacity: clamp(p * 2), whiteSpace: 'nowrap', ...style }}>{text}</div>;
};
/** metnin tek satır genişliği (px) */
export const fitWidth = (text: string, size: number, family = F.d, weight = '900') => {
  try { return measureText({ text, fontFamily: family, fontSize: size, fontWeight: weight, letterSpacing: '-0.045em', validateFontIsLoaded: false }).width; } catch { return text.length * size * 0.62; }
};
/** tek satır metin `avail` px'e sığacak en büyük punto (≤ size) */
export const fitSize = (text: string, size: number, avail: number, family = F.d, weight = '900') => {
  try { const w = measureText({ text, fontFamily: family, fontSize: size, fontWeight: weight, letterSpacing: '-0.045em', validateFontIsLoaded: false }).width; return w > avail ? Math.floor(size * (avail / w)) : size; } catch { return size; }
};
/** aşağıdan yaylanarak girer */
export const Pop: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties; from?: number }> = ({ at, children, style, from = 80 }) => {
  const t = useTick(); if (t < at - 1) return null; const p = r(t, at, 9, 'backOut');
  return <div style={{ position: 'absolute', transform: `translateY(${(1 - p) * Math.min(from, 40)}px) scale(${0.7 + 0.3 * Math.min(1, p)})`, opacity: clamp(p * 2.5), ...style }}>{children}</div>;
};

export const Coin: React.FC<{ s?: number; style?: React.CSSProperties }> = ({ s = 90, style }) => (
  <div data-free style={{ position: 'absolute', width: s, height: s, borderRadius: 999, background: `radial-gradient(circle at 35% 30%, #FFE08A, ${C.gold} 45%, ${C.gold2})`, boxShadow: `inset 0 0 0 ${s * 0.07}px #FFD45E, 0 ${s * 0.08}px 0 #B87900`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: s * 0.48, color: '#B87900', ...style }}>₺</div>
);
export const Stack: React.FC<{ n: number; x: number; y: number; s?: number; t: number; at: number }> = ({ n, x, y, s = 110, t, at }) => (
  <>{Array.from({ length: n }, (_, i) => { const p = r(t, at + i * 1.2, 8, 'backOut'); return <div key={i} style={{ position: 'absolute', left: x, top: y - i * s * 0.16 - (1 - p) * 200, opacity: clamp(p * 3), width: s, height: s * 0.3, borderRadius: '50%', background: C.gold, boxShadow: `0 ${s * 0.06}px 0 ${C.gold2}, inset 0 -${s * 0.04}px 0 #FFD45E` }} />; })}</>
);
/** kaynaktan hedefe kavisli para akışı */
export const CoinFlow: React.FC<{ t: number; at: number; from: [number, number]; to: [number, number]; n?: number; s?: number; arc?: number; every?: number }> = ({ t, at, from, to, n = 12, s = 70, arc = 220, every = 1.4 }) => (
  <>{Array.from({ length: n }, (_, i) => { const p = clamp((t - at - i * every) / 16); if (p <= 0 || p >= 1) return null; const x = from[0] + (to[0] - from[0]) * p; const y = from[1] + (to[1] - from[1]) * EASE.cubicInOut(p) - Math.sin(p * Math.PI) * arc * (0.7 + (i % 3) * 0.15); return <Coin key={i} s={s} style={{ left: x - s / 2, top: y - s / 2, transform: `rotate(${p * 540}deg) scale(${1 - p * 0.35})` }} />; })}</>
);

export const Phone: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode; head?: string }> = ({ style, children, head }) => (
  <div style={{ position: 'absolute', width: 380, height: 760, borderRadius: 56, background: '#05070D', padding: 14, boxShadow: '0 40px 100px rgba(0,0,0,0.6), inset 0 0 0 2px #2A3147', ...style }}>
    <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 44, overflow: 'hidden', background: C.white }}>
      {head && <div style={{ height: 110, background: C.edv, display: 'grid', placeItems: 'center', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>{head}</div>}
      {children}
    </div>
  </div>
);
export const Person: React.FC<{ s?: number; color?: string; style?: React.CSSProperties }> = ({ s = 1, color = '#2A3352', style }) => (
  <div style={{ position: 'absolute', width: 120 * s, height: 220 * s, ...style }}>
    <div style={{ position: 'absolute', left: 30 * s, top: 0, width: 60 * s, height: 60 * s, borderRadius: 99, background: color }} />
    <div style={{ position: 'absolute', left: 0, top: 70 * s, width: 120 * s, height: 150 * s, borderRadius: `${60 * s}px ${60 * s}px ${14 * s}px ${14 * s}px`, background: color }} />
  </div>
);
export const Win: React.FC<{ w: number; h: number; dark?: boolean; style?: React.CSSProperties; children?: React.ReactNode }> = ({ w, h, dark, style, children }) => (
  <div style={{ position: 'absolute', width: w, height: h, borderRadius: 18, background: dark ? C.panel : C.white, overflow: 'hidden', boxShadow: SHADOW, border: '1px solid #D5DBE7', ...style }}>
    <div style={{ height: 40, background: dark ? '#CDD5E4' : '#E8EBF3', display: 'flex', gap: 8, alignItems: 'center', padding: '0 16px' }}>{[C.red, C.gold, C.teal].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: 99, background: dark ? '#AEB8CC' : c }} />)}</div>
    <div style={{ position: 'relative', height: h - 40 }}>{children}</div>
  </div>
);
export const Building: React.FC<{ style?: React.CSSProperties; color?: string; label?: string }> = ({ style, color = '#2A3352', label }) => (
  <div style={{ position: 'absolute', width: 420, height: 400, ...style }}>
    <svg width="420" height="400" viewBox="0 0 420 400">
      <path d="M20 120 L210 20 L400 120 Z" fill={color} /><rect x="30" y="125" width="360" height="22" fill={color} />
      {[60, 140, 220, 300].map((x) => <rect key={x} x={x} y="160" width="40" height="180" rx="6" fill={color} />)}
      <rect x="10" y="345" width="400" height="34" fill={color} />
    </svg>
    {label && <div style={{ position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: fitSize(label, 40, 300), whiteSpace: 'nowrap', color: isLight(color) ? C.ink : '#fff' }}>{label}</div>}
  </div>
);
/** açık renk mi (etiket yazı rengi için) */
const isLight = (hex: string) => { const n = parseInt(hex.replace('#', '').slice(0, 6), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 160; };

export const Office: React.FC<{ style?: React.CSSProperties; color?: string }> = ({ style, color = '#5E6A94' }) => (
  <div style={{ position: 'absolute', width: 220, height: 320, background: color, borderRadius: '10px 10px 0 0', ...style }}>
    {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 26 + (i % 3) * 62, top: 28 + Math.floor(i / 3) * 70, width: 42, height: 44, borderRadius: 6, background: 'rgba(255,255,255,0.25)' }} />)}
  </div>
);
export const Hourglass: React.FC<{ p: number; flip: number; s?: number }> = ({ p, flip, s = 1 }) => (
  <svg width={360 * s} height={520 * s} viewBox="0 0 360 520" style={{ transform: `rotate(${(1 - flip) * -180}deg)` }}>
    <rect x="20" y="10" width="320" height="34" rx="12" fill={C.gold} /><rect x="20" y="476" width="320" height="34" rx="12" fill={C.gold} />
    <path d="M60 44 C60 180, 170 220, 170 260 C170 300, 60 340, 60 476 L300 476 C300 340, 190 300, 190 260 C190 220, 300 180, 300 44 Z" fill="rgba(15,23,42,0.05)" stroke={C.fg} strokeWidth="8" />
    <path d={`M${80 + p * 80} ${60 + p * 170} L${280 - p * 80} ${60 + p * 170} C 250 180, 190 220, 180 250 C 170 220, 110 180, ${80 + p * 80} ${60 + p * 170} Z`} fill={C.gold} opacity={1 - p * 0.95} />
    <rect x="176" y="250" width="8" height={220 * clamp(p * 4)} fill={C.gold} />
    <path d={`M70 470 Q180 ${470 - p * 190} 290 470 Z`} fill={C.gold} />
  </svg>
);
export const SrcCard: React.FC<{ label: string; sub: string; color: string; style?: React.CSSProperties; lit?: boolean; w?: number; h?: number }> = ({ label, sub, color, style, lit, w = 420, h = 520 }) => (
  <div style={{ position: 'absolute', width: w, height: h, borderRadius: 32, background: color, padding: 40, boxShadow: lit ? `0 0 0 8px ${C.teal}, 0 30px 90px rgba(25,195,166,0.45)` : '0 30px 80px rgba(15,23,42,0.2)', ...style }}>
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: w * 0.25, lineHeight: 1, color: C.white, letterSpacing: '-0.03em' }}>{label}</div>
    <div style={{ marginTop: 12, fontFamily: F.u, fontWeight: 600, fontSize: w * 0.08, color: 'rgba(255,255,255,0.85)' }}>{sub}</div>
    {lit && <div style={{ position: 'absolute', right: 34, bottom: 34, width: 90, height: 90, borderRadius: 99, background: C.teal, display: 'grid', placeItems: 'center', fontSize: 58, color: C.ink, fontWeight: 900 }}>✓</div>}
  </div>
);
export const BankCard: React.FC<{ style?: React.CSSProperties; glow?: boolean }> = ({ style, glow }) => (
  <div style={{ position: 'absolute', width: 560, height: 350, borderRadius: 30, background: `linear-gradient(135deg, ${C.blue}, #1B3FA8)`, boxShadow: glow ? `0 0 0 8px ${C.gold}, 0 40px 100px rgba(15,23,42,0.22)` : '0 40px 100px rgba(15,23,42,0.22)', padding: 40, ...style }}>
    <div style={{ width: 90, height: 66, borderRadius: 12, background: C.gold }} />
    <div style={{ marginTop: 70, fontFamily: F.m, fontSize: 38, letterSpacing: '0.1em', color: C.white }}>TR•• •••• •••• ••••</div>
    <div style={{ marginTop: 18, fontFamily: F.u, fontWeight: 700, fontSize: 30, color: 'rgba(255,255,255,0.8)' }}>SENİN IBAN’IN</div>
  </div>
);
export const IdCard: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div style={{ position: 'absolute', width: 460, height: 290, borderRadius: 24, background: '#E9EEF8', boxShadow: '0 30px 80px rgba(15,23,42,0.2)', padding: 30, display: 'flex', gap: 28, ...style }}>
    <div style={{ width: 140, height: 180, borderRadius: 14, background: '#B8C2DA', display: 'grid', placeItems: 'end center', overflow: 'hidden' }}><Person s={0.85} color="#7C86A6" style={{ position: 'relative' }} /></div>
    <div style={{ flex: 1 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 34, color: C.edv }}>KİMLİK</div>{[0, 1, 2, 3].map((i) => <div key={i} style={{ marginTop: 18, height: 14, width: `${90 - i * 14}%`, borderRadius: 7, background: '#B8C2DA' }} />)}</div>
  </div>
);
export const Doc: React.FC<{ title: string; style?: React.CSSProperties; color?: string }> = ({ title, style, color = C.white }) => (
  <div style={{ position: 'absolute', width: 320, height: 420, borderRadius: 14, background: color, boxShadow: '0 30px 80px rgba(15,23,42,0.2)', padding: 30, ...style }}>
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 38, color: C.ink }}>{title}</div>
    {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ marginTop: 20, height: 12, width: `${95 - (i % 3) * 18}%`, borderRadius: 6, background: '#C9CFDF' }} />)}
  </div>
);
export const Calendar: React.FC<{ month: string; day?: string; style?: React.CSSProperties }> = ({ month, day, style }) => (
  <div style={{ position: 'absolute', width: 380, height: 400, borderRadius: 28, background: C.white, overflow: 'hidden', boxShadow: '0 30px 80px rgba(15,23,42,0.2)', ...style }}>
    <div style={{ height: 110, background: C.red, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 56, color: '#fff' }}>{month}</div>
    <div style={{ display: 'grid', placeItems: 'center', height: 290, fontFamily: F.d, fontWeight: 900, fontSize: 170, color: C.ink }}>{day}</div>
  </div>
);
export const Bubble: React.FC<{ text: string; style?: React.CSSProperties; w?: number }> = ({ text, style, w = 760 }) => (
  <div style={{ position: 'absolute', width: w, padding: '34px 44px', borderRadius: 40, background: C.white, fontFamily: F.u, fontWeight: 700, fontSize: 50, lineHeight: 1.2, color: C.ink, boxShadow: '0 30px 80px rgba(15,23,42,0.2)', ...style }}>
    {text}
    <div style={{ position: 'absolute', left: 80, bottom: -34, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: `40px solid ${C.white}` }} />
  </div>
);
export const Mark: React.FC<{ ok?: boolean; s?: number; style?: React.CSSProperties }> = ({ ok, s = 120, style }) => (
  <div style={{ position: 'absolute', width: s, height: s, borderRadius: 99, background: ok ? C.teal : C.red, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: s * 0.6, color: ok ? C.ink : '#fff', boxShadow: '0 20px 50px rgba(0,0,0,0.4)', ...style }}>{ok ? '✓' : '✕'}</div>
);
export const Lock: React.FC<{ s?: number; style?: React.CSSProperties }> = ({ s = 1, style }) => (
  <div style={{ position: 'absolute', width: 200 * s, height: 240 * s, ...style }}>
    <div style={{ width: 140 * s, height: 120 * s, margin: '0 auto', border: `${26 * s}px solid ${C.gold}`, borderBottom: 'none', borderRadius: `${90 * s}px ${90 * s}px 0 0` }} />
    <div style={{ width: 200 * s, height: 150 * s, borderRadius: 24 * s, background: C.gold }} />
  </div>
);

export const House: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => (
  <div style={{ position: 'absolute', width: 520, height: 460, ...style }}>
    <svg width="520" height="460" viewBox="0 0 520 460" style={{ position: 'absolute' }}>
      <path d="M30 210 L260 30 L490 210" fill="none" stroke="#2A3352" strokeWidth="26" strokeLinejoin="round" strokeLinecap="round" />
      <rect x="80" y="190" width="360" height="250" rx="16" fill="#FFFFFF" stroke="#2A3352" strokeWidth="12" />
      <rect x="380" y="60" width="44" height="90" fill="#2A3352" />
    </svg>
    <div style={{ position: 'absolute', left: 80, top: 190, width: 360, height: 250 }}>{children}</div>
  </div>
);
/** onay kutusu (işaretli / boş / hatalı) */
export const Check: React.FC<{ on: boolean; label: string; bad?: boolean; s?: number; style?: React.CSSProperties }> = ({ on, label, bad, s = 1, style }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 22 * s, ...style }}>
    <div style={{ width: 72 * s, height: 72 * s, borderRadius: 14 * s, border: `${6 * s}px solid ${bad ? C.red : on ? C.teal : '#8A93AD'}`, background: on ? C.teal : bad ? '#FDE2E4' : '#fff', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 52 * s, color: '#fff' }}>{on ? '✓' : ''}</div>
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 58 * s, color: bad ? C.red : C.fg }}>{label}</div>
  </div>
);
export const Shield: React.FC<{ s?: number; style?: React.CSSProperties; ok?: boolean }> = ({ s = 1, style, ok = true }) => (
  <svg width={260 * s} height={300 * s} viewBox="0 0 260 300" style={{ position: 'absolute', ...style }}>
    <path d="M130 12 L240 52 V140 C240 214 190 262 130 288 C70 262 20 214 20 140 V52 Z" fill={ok ? C.teal : C.red} stroke="#fff" strokeWidth="10" />
    <path d={ok ? 'M78 150 L118 190 L186 112' : 'M90 100 L170 200 M170 100 L90 200'} fill="none" stroke="#fff" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
