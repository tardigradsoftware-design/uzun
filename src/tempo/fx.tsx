/**
 * Canlı hareket kütüphanesi (VID_011+; kullanıcı talimatı: "para kuş" gibi hareketli, profesyonel geçişler).
 * Her şey kadrajın içinde kalır; süsler `data-free` (taşma ölçümü dışı). Zaman: tik (saniyede 30), `t` çekim içi.
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useTick } from '../animations/motion';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';
import { C, F, r } from './art';

/** elastik yaylanma (aşıp geri oturur) */
export const elastic = (p: number) => (p <= 0 ? 0 : p >= 1 ? 1 : 1 - Math.cos(p * Math.PI * 3.2) * Math.exp(-p * 6.5));
export const sp = (t: number, at: number, d = 14) => elastic(clamp((t - at) / d));

/** banknot: kanat çırpar (iki yarı ayrı katlanır) */
export const NoteBird: React.FC<{ t: number; s?: number; flap?: number; color?: string }> = ({ t, s = 1, flap = 1, color = '#7ED3A8' }) => {
  const a = (Math.sin(t * 0.9) * 0.5 + 0.5) * flap; // 0 açık – 1 kapalı
  const half = (side: -1 | 1) => (
    <div style={{ position: 'absolute', top: 0, [side < 0 ? 'right' : 'left']: '50%', width: 90 * s, height: 64 * s, background: color, border: `${3 * s}px solid #3E9B6E`, borderRadius: side < 0 ? `${8 * s}px 0 0 ${8 * s}px` : `0 ${8 * s}px ${8 * s}px 0`, transformOrigin: side < 0 ? '100% 50%' : '0% 50%', transform: `perspective(${300 * s}px) rotateY(${side * a * 70}deg)` }}>
      <div style={{ position: 'absolute', [side < 0 ? 'right' : 'left']: 6 * s, top: 14 * s, width: 30 * s, height: 30 * s, borderRadius: 99, border: `${3 * s}px solid #3E9B6E` }} />
    </div>
  );
  return <div data-free style={{ position: 'relative', width: 180 * s, height: 64 * s }}>{half(-1)}{half(1)}<div style={{ position: 'absolute', left: '50%', top: 14 * s, marginLeft: -12 * s, fontFamily: F.d, fontWeight: 900, fontSize: 30 * s, color: '#1E6B48' }}>₺</div></div>;
};
const CoinDot: React.FC<{ s: number }> = ({ s }) => <div data-free style={{ width: s, height: s, borderRadius: 999, background: `radial-gradient(circle at 35% 30%, #FFE08A, ${C.gold} 45%, ${C.gold2})`, boxShadow: `inset 0 0 0 ${s * 0.07}px #FFD45E, 0 ${s * 0.08}px 0 #B87900`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: s * 0.48, color: '#B87900' }}>₺</div>;

/**
 * Sürü: nesneler A'dan B'ye kuş sürüsü gibi kavisli, dalgalanarak uçar; hedefte "pıt" diye kaybolur.
 * kind: 'note' (kanat çırpan banknot) | 'coin' | özel düğüm
 */
export const Flock: React.FC<{ t: number; at: number; from: [number, number]; to: [number, number]; n?: number; kind?: 'note' | 'coin'; node?: React.ReactNode; s?: number; arc?: number; every?: number; dur?: number; spread?: number }> = ({ t, at, from, to, n = 8, kind = 'note', node, s = 1, arc = 260, every = 2, dur = 26, spread = 70 }) => (
  <>{Array.from({ length: n }, (_, i) => {
    const p = clamp((t - at - i * every) / dur); if (p <= 0 || p >= 1) return null;
    const e = EASE.cubicInOut(p); const off = ((i * 37) % 7 - 3) / 3; // her kuş kendi şeridinde
    const cx = (from[0] + to[0]) / 2 + off * spread, cy = Math.min(from[1], to[1]) - arc - off * spread * 0.5;
    const x = (1 - e) ** 2 * from[0] + 2 * (1 - e) * e * cx + e * e * to[0] + Math.sin(t / 4 + i) * 10 * Math.sin(p * Math.PI);
    const y = (1 - e) ** 2 * from[1] + 2 * (1 - e) * e * cy + e * e * to[1] + Math.cos(t / 3 + i) * 8 * Math.sin(p * Math.PI);
    const dx = 2 * (1 - e) * (cx - from[0]) + 2 * e * (to[0] - cx), dy = 2 * (1 - e) * (cy - from[1]) + 2 * e * (to[1] - cy);
    const ang = (Math.atan2(dy, dx) * 180) / Math.PI; const sc = (p < 0.12 ? p / 0.12 : p > 0.9 ? (1 - p) / 0.1 : 1) * s;
    const body = node ?? (kind === 'note' ? <NoteBird t={t + i * 3} s={0.8} /> : <CoinDot s={64} />);
    return <div key={i} data-free style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${kind === 'coin' && !node ? p * 540 : ang * 0.35}deg) scale(${sc})` }}>{body}</div>;
  })}</>
);

/** patlama: noktadan saçılan parçacıklar (vurgu anı) */
export const Burst: React.FC<{ t: number; at: number; x: number; y: number; n?: number; colors?: string[]; size?: number; reach?: number }> = ({ t, at, x, y, n = 14, colors = [C.gold, C.hi, C.teal, C.red], size = 16, reach = 220 }) => {
  const p = clamp((t - at) / 18); if (p <= 0 || p >= 1) return null;
  return <>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + i; const d = reach * EASE.expoOut(p) * (0.6 + (i % 3) * 0.2); return <div key={i} data-free style={{ position: 'absolute', left: x + Math.cos(a) * d - size / 2, top: y + Math.sin(a) * d + p * p * 80 - size / 2, width: size, height: i % 2 ? size : size * 0.5, borderRadius: i % 3 ? 99 : 3, background: colors[i % colors.length], opacity: 1 - p, transform: `rotate(${p * 400 + i * 30}deg)` }} />; })}</>;
};
/** yayılan halkalar (dikkat noktası) */
export const Rings: React.FC<{ t: number; x: number; y: number; color?: string; n?: number; max?: number; from?: number }> = ({ t, x, y, color = C.hi, n = 3, max = 220, from = 0 }) => {
  if (t < from) return null;
  return <>{Array.from({ length: n }, (_, i) => { const k = ((t - from) / 26 + i / n) % 1; return <div key={i} data-free style={{ position: 'absolute', left: x - max * k, top: y - max * k, width: max * 2 * k, height: max * 2 * k, borderRadius: 999, border: `${6 * (1 - k)}px solid ${color}`, opacity: 1 - k }} />; })}</>;
};
/** dairesel açılış: içerik bir noktadan genişleyen daireyle belirir */
export const Reveal: React.FC<{ t: number; at: number; x?: string; y?: string; d?: number; children: React.ReactNode }> = ({ t, at, x = '50%', y = '50%', d = 14, children }) => {
  const p = EASE.cubicInOut(clamp((t - at) / d)); if (p <= 0) return null;
  return <AbsoluteFill style={{ clipPath: `circle(${p * 150}% at ${x} ${y})` }}>{children}</AbsoluteFill>;
};
/** sürekli canlılık: hafif süzülme + salınım (hiçbir nesne donuk durmaz) */
export const Bob: React.FC<{ amp?: number; rot?: number; speed?: number; phase?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ amp = 10, rot = 2, speed = 1, phase = 0, children, style }) => {
  const t = useTick() * speed + phase * 20;
  return <div style={{ position: 'absolute', transform: `translateY(${Math.sin(t / 16) * amp}px) rotate(${Math.sin(t / 22) * rot}deg)`, ...style }}>{children}</div>;
};
/** elastik giriş (yerinde büyür, aşıp oturur) */
export const Spring: React.FC<{ at: number; d?: number; children: React.ReactNode; style?: React.CSSProperties; origin?: string }> = ({ at, d = 14, children, style, origin = '50% 50%' }) => {
  const t = useTick(); if (t < at) return null;
  return <div style={{ position: 'absolute', transform: `scale(${Math.max(0, sp(t, at, d))})`, transformOrigin: origin, ...style }}>{children}</div>;
};
/** parlama süpürmesi (kart/düğme üstünde ışık geçer) */
export const Shine: React.FC<{ t: number; at: number; w: number; h: number; r?: number }> = ({ t, at, w, h, r: rad = 20 }) => {
  const p = clamp((t - at) / 16); if (p <= 0 || p >= 1) return null;
  return <div data-free style={{ position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: rad, overflow: 'hidden', pointerEvents: 'none' }}><div style={{ position: 'absolute', top: -h, left: -w * 0.5 + p * w * 2, width: w * 0.25, height: h * 3, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.75), transparent)', transform: 'rotate(20deg)' }} /></div>;
};
/** kendini çizen yol (ok/rota) */
export const Trail: React.FC<{ t: number; at: number; d: string; dur?: number; color?: string; w?: number }> = ({ t, at, d, dur = 20, color = C.hi, w = 10 }) => {
  const p = EASE.cubicInOut(clamp((t - at) / dur)); if (p <= 0) return null;
  return <svg data-free width="1920" height="1080" style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}><path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" pathLength={1000} strokeDasharray="1000 1000" strokeDashoffset={1000 * (1 - p)} /></svg>;
};
/** sayaç: hedef değere yaylanarak gelir */
export const Count: React.FC<{ t: number; at: number; to: number; d?: number; suffix?: string; style?: React.CSSProperties }> = ({ t, at, to, d = 20, suffix = '', style }) => (
  <div style={{ position: 'absolute', fontFamily: F.d, fontWeight: 900, fontVariantNumeric: 'tabular-nums', ...style }}>{Math.round(to * EASE.expoOut(clamp((t - at) / d))).toLocaleString('tr-TR')}{suffix}</div>
);
/** sarsıntı (olay anında kısa titreşim) */
export const jolt = (t: number, at: number, amp = 14) => (t >= at && t < at + 10 ? Math.sin((t - at) * 3.1) * amp * (1 - (t - at) / 10) : 0);
/** yazının harf harf yaylanarak gelmesi */
export const Pop3: React.FC<{ t: number; at: number; text: string; size: number; color?: string; style?: React.CSSProperties; step?: number }> = ({ t, at, text, size, color = C.fg, style, step = 1.2 }) => (
  <div style={{ position: 'absolute', display: 'flex', fontFamily: F.d, fontWeight: 900, fontSize: size, letterSpacing: '-0.04em', color, whiteSpace: 'pre', lineHeight: 1, ...style }}>
    {[...text].map((ch, i) => { const q = sp(t, at + i * step, 12); return <span key={i} style={{ display: 'inline-block', transform: `translateY(${(1 - Math.min(1, q)) * 40}px) scale(${Math.max(0, q)})`, opacity: clamp(q * 3) }}>{ch}</span>; })}
  </div>
);
export { r };
