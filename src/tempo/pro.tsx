/**
 * "Pro" motion-graphics kütüphanesi (yalnızca kısa videolar): oyuncak çizim yerine gerçekçi arayüz, cam paneller,
 * temiz tipografi, ince film greni / ışık sızması / metal parlama. Her bileşen EFEKT_KATALOGU kodunu taşır.
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, r } from './art';
import { sp } from './fx';

/** arka plan: açık tema, yavaş kayan yumuşak renk lekeleri (aurora) */
export const Aurora: React.FC<{ t: number; a?: string; b?: string; c?: string }> = ({ t, a = '#FFD9DE', b = '#DCE6FF', c = '#FFF1C9' }) => (
  <AbsoluteFill style={{ background: '#F6F7FB', overflow: 'hidden' }}>
    {[[a, 200, 300, 0], [b, 800, 700, 2], [c, 400, 1300, 4]].map(([col, x, y, ph], i) => (
      <div key={i} data-free style={{ position: 'absolute', left: (x as number) - 450 + Math.sin(t / 60 + (ph as number)) * 80, top: (y as number) - 450 + Math.cos(t / 70 + (ph as number)) * 80, width: 900, height: 900, borderRadius: 999, background: col as string, filter: 'blur(120px)', opacity: 0.9 }} />
    ))}
  </AbsoluteFill>
);
/** VFX-90 Film Grain: çok ince, her karede değişen gren */
export const Grain: React.FC<{ t: number; o?: number }> = ({ t, o = 0.07 }) => (
  <svg data-free width="1080" height="1920" style={{ position: 'absolute', inset: 0, opacity: o, mixBlendMode: 'multiply', pointerEvents: 'none' }}>
    <filter id={`g${Math.floor(t) % 8}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(t) % 8} /><feColorMatrix type="saturate" values="0" /></filter>
    <rect width="1080" height="1920" filter={`url(#g${Math.floor(t) % 8})`} />
  </svg>
);
/** VFX-95 Frosted Glass: buzlu cam panel */
export const Glass: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode; tint?: string }> = ({ style, children, tint = 'rgba(255,255,255,0.62)' }) => (
  <div style={{ position: 'absolute', borderRadius: 36, background: tint, backdropFilter: 'blur(28px) saturate(1.4)', border: '1.5px solid rgba(255,255,255,0.85)', boxShadow: '0 30px 80px rgba(15,23,42,0.14), inset 0 1px 0 rgba(255,255,255,0.9)', ...style }}>{children}</div>
);
/** VFX-96 Metallic Sheen: çapraz parlama geçişi */
export const Sheen: React.FC<{ t: number; at: number; r?: number }> = ({ t, at, r: rad = 36 }) => {
  const p = (t - at) / 18; if (p < 0 || p > 1) return null;
  return <div data-free style={{ position: 'absolute', inset: 0, borderRadius: rad, overflow: 'hidden', pointerEvents: 'none' }}><div style={{ position: 'absolute', top: '-50%', bottom: '-50%', width: '30%', left: `${-40 + p * 150}%`, transform: 'rotate(20deg)', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)' }} /></div>;
};
/** UI-18 Phone Mockup: ince çerçeve, dinamik ada, cam yansıma */
export const ProPhone: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode; w?: number; h?: number; bg?: string }> = ({ style, children, w = 640, h = 900, bg = '#FFFFFF' }) => (
  <div style={{ position: 'absolute', width: w, height: h, borderRadius: 86, padding: 12, background: 'linear-gradient(145deg,#2B2F3A,#0E1016)', boxShadow: '0 50px 120px rgba(15,23,42,0.35), inset 0 0 0 2px #3A3F4C', ...style }}>
    <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 74, overflow: 'hidden', background: bg }}>
      <div style={{ position: 'absolute', left: '50%', top: 18, width: 170, height: 46, marginLeft: -85, borderRadius: 30, background: '#0B0D12', zIndex: 5 }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '22px 52px 0', fontFamily: F.u, fontWeight: 700, fontSize: 26, color: C.fg }}><span>09:41</span><span>5G ▮▮▮</span></div>
      {children}
      <div data-free style={{ position: 'absolute', inset: 0, background: 'linear-gradient(125deg, rgba(255,255,255,0.18) 0%, transparent 35%)', pointerEvents: 'none' }} />
    </div>
  </div>
);
/** UI-21 Notification Cascade: cam bildirim kartı (genel uygulama simgesi, logo yok) */
export const ProNotif: React.FC<{ t: number; at: number; app: string; icon: string; color: string; title: string; body: string; style?: React.CSSProperties }> = ({ t, at, app, icon, color, title, body, style }) => {
  if (t < at) return null; const p = sp(t, at, 12); const o = Math.min(1, (t - at) / 5);
  return <div style={{ position: 'absolute', left: 22, right: 22, padding: '20px 24px', borderRadius: 30, background: 'rgba(255,255,255,0.78)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.9)', boxShadow: '0 18px 40px rgba(15,23,42,0.16)', transform: `translateY(${(1 - p) * -60}px) scale(${0.92 + 0.08 * p})`, opacity: o, ...style }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ width: 52, height: 52, borderRadius: 14, background: color, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 28, color: '#fff' }}>{icon}</div>
      <div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 24, color: C.dim, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{app}</div>
      <div style={{ marginLeft: 'auto', fontFamily: F.u, fontSize: 22, color: C.dim }}>şimdi</div>
    </div>
    <div style={{ marginTop: 12, fontFamily: F.u, fontWeight: 800, fontSize: 32, color: C.ink }}>{title}</div>
    <div style={{ marginTop: 4, fontFamily: F.u, fontWeight: 500, fontSize: 28, color: C.fg }}>{body}</div>
  </div>;
};
/** UI-27 Redaction Bar: metin satırlarının üstüne siyah bant çekilir */
export const Redact: React.FC<{ t: number; at: number; lines: string[]; size?: number; style?: React.CSSProperties; hide?: number[] }> = ({ t, at, lines, size = 40, style, hide }) => (
  <div style={{ position: 'absolute', ...style }}>
    {lines.map((l, i) => { const p = r(t, at + i * 3, 7); const on = !hide || hide.includes(i); return <div key={i} style={{ position: 'relative', marginTop: 18, fontFamily: F.m, fontWeight: 700, fontSize: size, color: C.fg, whiteSpace: 'nowrap' }}>{l}{on && <div style={{ position: 'absolute', left: -6, top: 4, bottom: 4, width: `calc(${p * 100}% + 12px)`, background: C.ink, borderRadius: 4 }} />}</div>; })}
  </div>
);
/** VFX-87 Chromatic Aberration: kırmızı/camgöbeği kanal kayması (vurgu anında açılıp söner) */
export const Chroma: React.FC<{ t: number; at: number; text: string; size: number; color?: string; style?: React.CSSProperties }> = ({ t, at, text, size, color = C.ink, style }) => {
  const k = Math.max(0, 1 - Math.abs(t - at) / 8) * 10;
  return <div style={{ position: 'absolute', fontFamily: F.d, fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: '-0.03em', color, textShadow: `${k}px 0 rgba(229,48,61,0.75), ${-k}px 0 rgba(15,175,200,0.75)`, ...style }}>{text}</div>;
};
/** TYP-57 Outline-to-Fill: kontur yazı soldan sağa dolar */
export const OutlineFill: React.FC<{ t: number; at: number; text: string; size: number; color?: string; style?: React.CSSProperties }> = ({ t, at, text, size, color = C.green, style }) => {
  const p = r(t, at, 16);
  const base: React.CSSProperties = { fontFamily: F.d, fontWeight: 900, fontSize: size, lineHeight: 1.02, letterSpacing: '-0.03em', whiteSpace: 'nowrap' };
  return <div style={{ position: 'absolute', ...style }}>
    <div style={{ ...base, color: 'transparent', WebkitTextStroke: `3px ${color}` }}>{text}</div>
    <div data-free style={{ ...base, position: 'absolute', inset: 0, color, clipPath: `inset(0 ${100 - p * 100}% 0 0)` }}>{text}</div>
  </div>;
};
/** TYP-50 Variable Font Pulse: kalınlık nefes alır */
export const VarPulse: React.FC<{ t: number; text: string; size: number; color?: string; style?: React.CSSProperties }> = ({ t, text, size, color = C.ink, style }) => (
  <div style={{ position: 'absolute', fontFamily: F.d, fontSize: size, lineHeight: 1, letterSpacing: '-0.02em', color, fontVariationSettings: `'wght' ${Math.round(650 + 250 * (0.5 + 0.5 * Math.sin(t / 5)))}`, ...style }}>{text}</div>
);
/** UI-25 Toggle Switch */
export const Toggle: React.FC<{ p: number; w?: number }> = ({ p, w = 120 }) => (
  <div style={{ position: 'relative', width: w, height: w * 0.6, borderRadius: 999, background: p > 0.5 ? C.green : '#D5DBE7', transition: 'none' }}>
    <div style={{ position: 'absolute', top: w * 0.05, left: w * 0.05 + p * w * 0.4, width: w * 0.5, height: w * 0.5, borderRadius: 999, background: '#fff', boxShadow: '0 4px 10px rgba(15,23,42,0.25)' }} />
  </div>
);
/** UI-22 Cursor Click & Ripple: dokunma halkası */
export const Ripple: React.FC<{ t: number; at: number; x: number; y: number; color?: string }> = ({ t, at, x, y, color = C.blue }) => {
  const p = (t - at) / 14; if (p < 0 || p > 1) return null;
  return <div data-free style={{ position: 'absolute', left: x - 60, top: y - 60, width: 120, height: 120, borderRadius: 999, border: `6px solid ${color}`, opacity: 1 - p, transform: `scale(${0.3 + p * 1.2})` }} />;
};
/** UI-20 Headline Wall: temsilî manşet kartları kademeli düşer (gerçek yayın adı yok) */
export const HeadlineWall: React.FC<{ t: number; items: string[]; style?: React.CSSProperties }> = ({ t, items, style }) => (
  <div style={{ position: 'absolute', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, width: 960, ...style }}>
    {items.map((h, i) => { const p = sp(t, i * 3, 10); return <div key={i} style={{ padding: '22px 24px', borderRadius: 18, background: '#fff', boxShadow: '0 14px 34px rgba(15,23,42,0.12)', transform: `translateY(${(1 - Math.min(1, p)) * -40}px) rotate(${(i % 2 ? 1 : -1) * 1.5}deg) scale(${Math.min(1, 0.9 + 0.1 * p)})`, opacity: Math.min(1, p * 1.5) }}>
      <div style={{ width: 90, height: 10, borderRadius: 5, background: C.red }} />
      <div style={{ marginTop: 12, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 32, lineHeight: 1.15, color: C.ink }}>{h}</div>
      {[0, 1].map((k) => <div key={k} style={{ marginTop: 10, height: 8, width: `${85 - k * 20}%`, borderRadius: 4, background: '#E2E7F1' }} />)}
    </div>; })}
  </div>
);
/** TIM-82 Slide Push + Blur: çekim girişi (yerinde, kenardan değil: kısa kayma + bulanıklık söner) */
export const PushIn: React.FC<{ t: number; children: React.ReactNode; dir?: 1 | -1 }> = ({ t, children, dir = 1 }) => {
  const p = r(t, 0, 9); return <AbsoluteFill style={{ transform: `translateX(${(1 - p) * 60 * dir}px)`, filter: `blur(${(1 - p) * 14}px)` }}>{children}</AbsoluteFill>;
};
