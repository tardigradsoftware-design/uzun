/**
 * Efekt kataloğu (docs/EFEKT_KATALOGU.md) — fx.tsx'e ek profesyonel efektler. Her bileşen kadraj içinde kalır.
 * Kodlar: TYP-56 SplitFlap, TYP-51 Scramble, TYP-53 StrikeReplace, TYP-58 Caret, TYP-60 WordSpot, DAT-32 Odometer, DAT-33 Ring,
 * DAT-34 Scrubber, DAT-36 Nodes, DAT-43 CalFlip, CMP-67 Polaroid, CMP-68 Loupe, CMP-69 Torn, VFX-99 InkReveal, VFX-93 Glitch,
 * VFX-100 Holo, VFX-91 LightLeak, VFX-88 Halftone, TIM-76 Freeze, CAM-14 Crash, CAM-11 Dutch, CAM-07 Whip, UI-30 Typing, UI-21 Cascade, CAM-01 Orbit.
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useTick } from '../animations/motion';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';
import { C, F, r } from './art';
import { sp } from './fx';

/** TYP-56 · Split-flap pano: harfler tek tek çevrilerek yeni değere döner */
export const SplitFlap: React.FC<{ t: number; at: number; from: string; to: string; size?: number; style?: React.CSSProperties; color?: string }> = ({ t, at, from, to, size = 90, style, color = '#fff' }) => {
  const n = Math.max(from.length, to.length);
  return <div style={{ position: 'absolute', display: 'flex', gap: size * 0.08, ...style }}>{Array.from({ length: n }, (_, i) => {
    const p = clamp((t - at - i * 1.2) / 5); const ch = p >= 0.5 ? (to[i] ?? ' ') : (from[i] ?? ' ');
    const fold = p > 0 && p < 1 ? Math.abs(Math.cos(p * Math.PI)) : 1;
    return <div key={i} style={{ width: size * 0.72, height: size * 1.2, borderRadius: size * 0.1, background: '#1A2036', display: 'grid', placeItems: 'center', fontFamily: F.m, fontWeight: 700, fontSize: size, color, transform: `scaleY(${fold})`, boxShadow: 'inset 0 -2px 0 rgba(255,255,255,0.12)', position: 'relative' }}>{ch}<div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 3, background: '#0B0F1C' }} /></div>;
  })}</div>;
};
/** TYP-51 · Karıştırılmış harflerden gerçek metne çözülme */
const GL = 'ABCDEFGHİJKLMNOPRSTUVYZ0123456789#%&';
export const Scramble: React.FC<{ t: number; at: number; text: string; size?: number; color?: string; style?: React.CSSProperties; d?: number }> = ({ t, at, text, size = 80, color = C.fg, style, d = 18 }) => {
  if (t < at) return null; const p = clamp((t - at) / d);
  const out = [...text].map((ch, i) => (ch === ' ' || i / text.length < p ? ch : GL[(Math.floor(t * 3) + i * 7) % GL.length])).join('');
  return <div style={{ position: 'absolute', fontFamily: F.m, fontWeight: 700, fontSize: size, color, whiteSpace: 'nowrap', ...style }}>{out}</div>;
};
/** TYP-53 · Üstü çizilip yerine doğrusu yazılır */
export const StrikeReplace: React.FC<{ t: number; at: number; from: string; to: string; size?: number; style?: React.CSSProperties }> = ({ t, at, from, to, size = 90, style }) => {
  const s = r(t, at, 8, 'cubicOut'); const n = sp(t, at + 8, 12);
  return <div style={{ position: 'absolute', fontFamily: F.d, fontWeight: 900, fontSize: size, lineHeight: 1.05, whiteSpace: 'nowrap', ...style }}>
    <div style={{ position: 'relative', display: 'inline-block', color: t >= at ? '#9AA6C0' : C.fg }}>{from}<div style={{ position: 'absolute', left: -6, top: '52%', height: size * 0.12, width: `calc(${s * 100}% + 12px)`, borderRadius: 6, background: C.red }} /></div>
    {t >= at + 8 && <div style={{ color: C.green, transform: `scale(${Math.max(0, n)})`, transformOrigin: '0 50%' }}>{to}</div>}
  </div>;
};
/** TYP-58 · Daktilo + yanıp sönen imleç */
export const Caret: React.FC<{ t: number; at: number; end: number; text: string; style?: React.CSSProperties }> = ({ t, at, end, text, style }) => {
  const k = Math.round(text.length * clamp((t - at) / Math.max(1, end - at)));
  return <span style={style}>{text.slice(0, k)}<span style={{ display: 'inline-block', width: '0.08em', height: '1em', marginLeft: 4, verticalAlign: '-0.12em', background: C.hi, opacity: Math.floor(t / 8) % 2 ? 0 : 1 }} /></span>;
};
/** TYP-60 · Cümle kelime kelime aydınlanır (söylenen kelimeyle) */
export const WordSpot: React.FC<{ t: number; at: number; end: number; text: string; color?: string; dim?: string }> = ({ t, at, end, text, color = C.fg, dim = '#C3CADB' }) => {
  const words = text.split(' '); const k = (words.length * clamp((t - at) / Math.max(1, end - at)));
  return <>{words.map((w, i) => <span key={i} style={{ color: i < k ? color : dim, background: i < k && i >= k - 1 ? 'rgba(255,197,61,0.45)' : 'transparent', borderRadius: 6, padding: '0 3px' }}>{w} </span>)}</>;
};
/** DAT-32 · Odometre: rakamlar dikey yuvarlanarak hedefe gelir */
export const Odometer: React.FC<{ t: number; at: number; value: number; size?: number; color?: string; suffix?: string; d?: number; style?: React.CSSProperties }> = ({ t, at, value, size = 120, color = C.fg, suffix = '', d = 24, style }) => {
  const str = value.toLocaleString('tr-TR'); const p = EASE.cubicOut(clamp((t - at) / d));
  return <div style={{ position: 'absolute', display: 'flex', alignItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: size, color, fontVariantNumeric: 'tabular-nums', ...style }}>{[...str].map((ch, i) => {
    if (!/\d/.test(ch)) return <span key={i}>{ch}</span>;
    const target = Number(ch) + 10 * (2 + (str.length - i)); const pos = target * clamp(p * (1 + (str.length - i) * 0.04));
    return <span key={i} style={{ display: 'inline-block', height: size * 1.05, overflow: 'hidden' }}><span data-free style={{ display: 'block', transform: `translateY(${-(pos % 10) * size * 1.05}px)` }}>{Array.from({ length: 11 }, (_, k) => <div key={k} style={{ height: size * 1.05, lineHeight: `${size * 1.05}px` }}>{k % 10}</div>)}</span></span>;
  })}<span style={{ marginLeft: size * 0.2 }}>{suffix}</span></div>;
};
/** DAT-33 · Dairesel ilerleme halkası */
export const Ring: React.FC<{ p: number; size?: number; color?: string; label?: string; sub?: string; style?: React.CSSProperties }> = ({ p, size = 320, color = C.teal, label, sub, style }) => (
  <div style={{ position: 'absolute', width: size, height: size, ...style }}>
    <svg width={size} height={size} viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#fff" stroke="#E3E7EF" strokeWidth="9" /><circle cx="50" cy="50" r="42" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeDasharray={`${264 * clamp(p)} 264`} transform="rotate(-90 50 50)" /></svg>
    <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center' }}><div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: size * 0.24, color: C.ink, lineHeight: 1 }}>{label}</div>{sub && <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: size * 0.08, color: C.dim }}>{sub}</div>}</div></div>
  </div>
);
/** DAT-34 · Zaman çizelgesi oynatıcısı (başlık + işaretler + ilerleyen kafa) */
export const Scrubber: React.FC<{ p: number; marks: Array<{ at: number; label: string; color?: string }>; style?: React.CSSProperties; w?: number }> = ({ p, marks, style, w = 1400 }) => (
  <div style={{ position: 'absolute', width: w, height: 160, ...style }}>
    <div style={{ position: 'absolute', left: 0, top: 70, width: w, height: 20, borderRadius: 10, background: C.panel2 }} />
    <div style={{ position: 'absolute', left: 0, top: 70, width: w * clamp(p), height: 20, borderRadius: 10, background: C.teal }} />
    {marks.map((m) => <div key={m.label} style={{ position: 'absolute', left: w * m.at - 2, top: 40, width: 4, height: 80, background: m.color ?? C.dim }}><div style={{ position: 'absolute', left: -80, top: 90, width: 160, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 30, color: m.color ?? C.dim, opacity: p >= m.at ? 1 : 0.35 }}>{m.label}</div></div>)}
    <div style={{ position: 'absolute', left: w * clamp(p) - 26, top: 54, width: 52, height: 52, borderRadius: 99, background: '#fff', border: `8px solid ${C.teal}` }} />
  </div>
);
/** DAT-36 · Düğüm ağı: noktalar sırayla bağlanır */
export const Nodes: React.FC<{ t: number; at: number; pts: Array<{ x: number; y: number; label: string; color?: string }>; links: Array<[number, number]>; step?: number }> = ({ t, at, pts, links, step = 4 }) => (
  <>
    <svg data-free width="1920" height="1080" style={{ position: 'absolute', left: 0, top: 0 }}>{links.map(([a, b], i) => { const p = EASE.cubicInOut(clamp((t - at - i * step) / 10)); const A = pts[a], B = pts[b]; return <line key={i} x1={A.x} y1={A.y} x2={A.x + (B.x - A.x) * p} y2={A.y + (B.y - A.y) * p} stroke={C.hi} strokeWidth="8" strokeLinecap="round" strokeDasharray="2 16" />; })}</svg>
    {pts.map((q, i) => <div key={q.label} style={{ position: 'absolute', left: q.x - 110, top: q.y - 40, width: 220, padding: '14px 0', borderRadius: 999, background: q.color ?? C.blue, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 28, color: '#fff', transform: `scale(${Math.max(0, sp(t, at + i * step - 2, 12))})`, boxShadow: '0 10px 24px rgba(15,23,42,0.18)' }}>{q.label}</div>)}
  </>
);
/** DAT-43 · Takvim yaprakları çevrilir */
export const CalFlip: React.FC<{ t: number; at: number; labels: string[]; every?: number; head?: string; size?: number; style?: React.CSSProperties }> = ({ t, at, labels, every = 3, head = 'AY', size = 1, style }) => {
  const i = Math.min(labels.length - 1, Math.max(0, Math.floor((t - at) / every))); const ph = clamp(((t - at) % every) / 2);
  return <div style={{ position: 'absolute', width: 380 * size, height: 400 * size, ...style }}>
    <div style={{ position: 'absolute', inset: 0, borderRadius: 26 * size, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.18)', overflow: 'hidden' }}><div style={{ height: 100 * size, background: C.red, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 44 * size, color: '#fff' }}>{head}</div><div style={{ display: 'grid', placeItems: 'center', height: 300 * size, fontFamily: F.d, fontWeight: 900, fontSize: 150 * size, color: C.ink }}>{labels[i]}</div></div>
    {i < labels.length - 1 && t >= at && <div style={{ position: 'absolute', left: 0, top: 100 * size, width: '100%', height: 300 * size, background: '#fff', transformOrigin: '50% 0', transform: `perspective(900px) rotateX(${ph * 100}deg)`, opacity: 1 - ph, borderRadius: `0 0 ${26 * size}px ${26 * size}px` }} />}
  </div>;
};
/** CMP-67 · Polaroid (kanıt fotoğrafı) */
export const Polaroid: React.FC<{ label: string; color?: string; rot?: number; children?: React.ReactNode; w?: number }> = ({ label, color = '#BFD3F2', rot = 0, children, w = 320 }) => (
  <div style={{ width: w, padding: `${w * 0.05}px ${w * 0.05}px ${w * 0.2}px`, background: '#fff', boxShadow: '0 18px 40px rgba(15,23,42,0.22)', transform: `rotate(${rot}deg)`, position: 'relative' }}>
    <div style={{ height: w * 0.75, background: color, display: 'grid', placeItems: 'center', overflow: 'hidden' }}>{children}</div>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: w * 0.05, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: w * 0.075, color: C.ink }}>{label}</div>
    <div style={{ position: 'absolute', left: '42%', top: -14, width: '16%', height: 28, background: 'rgba(255,197,61,0.7)' }} />
  </div>
);
/** CMP-68 · Büyüteç: altındaki içeriği büyütülmüş gösterir (kadraj içinde) */
export const Loupe: React.FC<{ x: number; y: number; r?: number; zoom?: number; children: React.ReactNode; ox: number; oy: number }> = ({ x, y, r: R = 150, zoom = 2, children, ox, oy }) => (
  <div style={{ position: 'absolute', left: x - R, top: y - R, width: R * 2, height: R * 2 }}>
    <div style={{ position: 'absolute', inset: 0, borderRadius: 999, overflow: 'hidden', border: '12px solid #2A3352', background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.3)' }}>
      <div data-zoom style={{ position: 'absolute', left: R - (x - ox) * zoom, top: R - (y - oy) * zoom, transform: `scale(${zoom})`, transformOrigin: '0 0' }}>{children}</div>
    </div>
    <div style={{ position: 'absolute', left: R * 1.55, top: R * 1.55, width: 30, height: R * 0.9, borderRadius: 15, background: '#2A3352', transform: 'rotate(-45deg)', transformOrigin: '50% 0' }} />
  </div>
);
/** CMP-69 · Yırtık kâğıt kenarı (alt kenar) */
export const torn = (n = 18, depth = 14) => `polygon(0 0, 100% 0, ${Array.from({ length: n + 1 }, (_, i) => `${100 - (i * 100) / n}% calc(100% - ${(i * 37) % 2 ? depth : 0}px)`).join(', ')})`;
/** VFX-99 · Mürekkep yayılarak açılan maske */
export const InkReveal: React.FC<{ t: number; at: number; d?: number; children: React.ReactNode }> = ({ t, at, d = 18, children }) => {
  const p = EASE.cubicInOut(clamp((t - at) / d)); if (p <= 0) return null;
  const blobs = [[30, 40], [70, 30], [50, 70], [15, 80], [85, 75], [60, 50]];
  const id = `ink${at}`;
  return <AbsoluteFill><svg width="0" height="0" style={{ position: 'absolute' }}><defs><clipPath id={id} clipPathUnits="objectBoundingBox">{blobs.map(([x, y], i) => <circle key={i} cx={x / 100} cy={y / 100} r={Math.max(0, p * 1.3 - i * 0.06)} />)}</clipPath></defs></svg><AbsoluteFill style={{ clipPath: `url(#${id})` }}>{children}</AbsoluteFill></AbsoluteFill>;
};
/** VFX-93 · Glitch dilimleri (kısa an) */
export const Glitch: React.FC<{ t: number; at: number; d?: number; children: React.ReactNode }> = ({ t, at, d = 10, children }) => {
  const on = t >= at && t < at + d; if (!on) return <>{children}</>;
  const k = Math.floor(t * 2);
  return <div style={{ position: 'relative' }}>
    <div style={{ filter: 'drop-shadow(6px 0 0 rgba(229,48,61,0.7)) drop-shadow(-6px 0 0 rgba(47,107,255,0.7))', transform: `translateX(${(k % 3 - 1) * 10}px)` }}>{children}</div>
    <div style={{ position: 'absolute', inset: 0, clipPath: `inset(${(k * 17) % 70}% 0 ${(100 - ((k * 17) % 70) - 12)}% 0)`, transform: `translateX(${(k % 2 ? 1 : -1) * 30}px)` }}>{children}</div>
  </div>;
};
/** VFX-100 · Holografik (resmi belge/kart) parlaması */
export const Holo: React.FC<{ t: number; w: number; h: number; r?: number }> = ({ t, w, h, r: rad = 20 }) => (
  <div data-free style={{ position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: rad, pointerEvents: 'none', mixBlendMode: 'overlay', opacity: 0.55, background: `linear-gradient(${110 + Math.sin(t / 10) * 30}deg, rgba(255,0,150,0.5), rgba(0,200,255,0.5) ${40 + Math.sin(t / 8) * 20}%, rgba(255,230,0,0.5) 80%)` }} />
);
/** VFX-91 · Işık sızıntısı geçişi */
export const LightLeak: React.FC<{ t: number; at: number }> = ({ t, at }) => { const p = clamp((t - at) / 14); if (p <= 0 || p >= 1) return null;
  return <AbsoluteFill data-free style={{ pointerEvents: 'none', background: `radial-gradient(ellipse at ${p * 120 - 10}% 40%, rgba(255,180,80,${0.55 * Math.sin(p * Math.PI)}), transparent 55%)` }} />; };
/** VFX-88 · Halftone nokta dokusu (arka plan) */
export const Halftone: React.FC<{ color?: string; opacity?: number }> = ({ color = '#2A3352', opacity = 0.08 }) => <AbsoluteFill data-free style={{ pointerEvents: 'none', opacity, backgroundImage: `radial-gradient(${color} 22%, transparent 24%)`, backgroundSize: '22px 22px' }} />;
/** TIM-76 · Donmuş kare: renk solar, çerçeve + etiket */
export const Freeze: React.FC<{ t: number; at: number; label?: string; children: React.ReactNode }> = ({ t, at, label = 'DUR', children }) => {
  const on = t >= at;
  return <AbsoluteFill>
    <AbsoluteFill style={{ filter: on ? 'grayscale(0.85) contrast(1.05)' : undefined }}>{children}</AbsoluteFill>
    {on && <AbsoluteFill data-free style={{ boxShadow: `inset 0 0 0 ${18 * Math.min(1, sp(t, at, 10))}px ${C.red}` }} />}
    {on && <div style={{ position: 'absolute', left: 80, top: 70, padding: '10px 28px', borderRadius: 12, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 56, color: '#fff', transform: `scale(${Math.max(0, sp(t, at, 10))})`, transformOrigin: '0 0' }}>{label}</div>}
  </AbsoluteFill>;
};
/** CAM-14 · Crash zoom (içerik ölçeklenir, kadraj değil) + sarsıntı değeri */
export const crash = (t: number, at = 0) => ({ s: 0.55 + 0.45 * EASE.expoOut(clamp((t - at) / 6)), x: t >= at && t < at + 10 ? Math.sin((t - at) * 3.3) * 14 * (1 - (t - at) / 10) : 0 });
/** CAM-11 · Dutch açı (eğik kadraj) — ani kırılma */
export const dutch = (t: number, at: number, deg = -7) => (t >= at ? deg * Math.min(1.1, sp(t, at, 8)) : 0);
/** CAM-07 · Whip pan girişi: bulanık hızlı kayma, kısa (kadraja yakın) */
export const Whip: React.FC<{ dir?: 1 | -1; children: React.ReactNode }> = ({ dir = 1, children }) => { const t = useTick(); const p = EASE.expoOut(clamp(t / 7));
  return <AbsoluteFill style={{ transform: `translateX(${(1 - p) * 140 * dir}px)`, filter: p < 0.95 ? `blur(${(1 - p) * 14}px)` : undefined }}>{children}</AbsoluteFill>; };
/** CAM-01 · Orbit: nesne etrafında dönüyormuş gibi Y ekseni salınımı */
export const Orbit: React.FC<{ children: React.ReactNode; amp?: number; style?: React.CSSProperties }> = ({ children, amp = 28, style }) => { const t = useTick();
  return <div style={{ position: 'absolute', transform: `perspective(1400px) rotateY(${Math.sin(t / 14) * amp}deg) rotateX(${Math.cos(t / 18) * 6}deg)`, ...style }}>{children}</div>; };
/** UI-30 · Sohbet balonu: önce "yazıyor…" noktaları, sonra metin */
export const Typing: React.FC<{ t: number; at: number; text: string; mine?: boolean; w?: number; size?: number }> = ({ t, at, text, mine, w = 760, size = 38 }) => {
  if (t < at) return null; const typing = t < at + 10;
  return <div style={{ maxWidth: w, padding: '20px 28px', borderRadius: mine ? '26px 26px 6px 26px' : '26px 26px 26px 6px', background: mine ? '#DDF6EE' : '#fff', boxShadow: '0 12px 30px rgba(15,23,42,0.14)', fontFamily: F.u, fontWeight: 800, fontSize: size, lineHeight: 1.3, color: C.fg, transform: `scale(${Math.max(0, sp(t, at, 10))})`, transformOrigin: mine ? '100% 100%' : '0 100%' }}>
    {typing ? <div style={{ display: 'flex', gap: 10, padding: '6px 0' }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 16, height: 16, borderRadius: 99, background: '#9AA6C0', transform: `translateY(${Math.sin(t / 2 + i) * 5}px)` }} />)}</div> : text}
  </div>;
};
/** UI-21 · Bildirim yağmuru (üst üste düşen kartlar, sınırlı) */
export const Cascade: React.FC<{ t: number; at: number; items: string[]; every?: number; x: number; y: number; w?: number; color?: string }> = ({ t, at, items, every = 3, x, y, w = 560, color = '#fff' }) => (
  <>{items.map((m, i) => { const a = at + i * every; if (t < a) return null; const p = sp(t, a, 10); const shown = Math.min(items.length, Math.floor((t - at) / every) + 1); const pos = shown - 1 - i;
    return <div key={i} style={{ position: 'absolute', left: x, top: y + pos * 96, width: w, padding: '18px 24px', borderRadius: 20, background: color, boxShadow: '0 12px 30px rgba(15,23,42,0.16)', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: C.fg, transform: `scale(${Math.max(0, p)})`, opacity: pos > 4 ? 0 : 1 - pos * 0.12 }}>{m}</div>; })}</>
);
