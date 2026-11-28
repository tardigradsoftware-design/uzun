/**
 * Arayüz simülasyon bileşenleri (§6). Hepsi kare bazlı ve deterministiktir.
 * BrowserSimulation · MobilePhoneSimulation · GovernmentPortalSimulation · AnimatedCursor ·
 * SearchInteraction · DynamicCamera · Spotlight · GuideArrow · RepresentativeBadge
 */
import React from 'react';

import { C, F, R, SHADOW, alpha } from '../themes/brand';
import { stackedSpring, springStep } from '../core/springs';
import { clamp } from '../core/timing';
import { SPRING, TICK, useTick } from '../animations/motion';

export const RepresentativeBadge: React.FC<{ text?: string; style?: React.CSSProperties }> = ({ text = 'Temsili eğitim ekranı', style }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 999, background: alpha(C.ink, 0.78), color: '#fff', fontFamily: F.ui, fontSize: 16, fontWeight: 600, letterSpacing: '0.04em', ...style }}>
    <span style={{ width: 8, height: 8, borderRadius: 99, background: C.amber }} />{text}
  </div>
);

export const BrowserSimulation: React.FC<{ width: number; height: number; url: string; children: React.ReactNode; badge?: string | null; secure?: boolean }> = ({ width, height, url, children, badge = 'Temsili eğitim ekranı', secure = true }) => (
  <div style={{ position: 'relative', width, height, borderRadius: R.lg, overflow: 'hidden', background: C.white, boxShadow: SHADOW.float, border: `1px solid ${C.line}` }}>
    <div style={{ height: 56, display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px', background: '#F1F5F9', borderBottom: `1px solid ${C.line}` }}>
      <div style={{ display: 'flex', gap: 8 }}>{['#F87171', '#FBBF24', '#34D399'].map((c) => <span key={c} style={{ width: 13, height: 13, borderRadius: 99, background: c }} />)}</div>
      <div style={{ flex: 1, maxWidth: width * 0.6, height: 34, borderRadius: 999, background: C.white, border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px', fontFamily: F.ui, fontSize: 17, color: C.ink2 }}>
        {secure && <svg width="14" height="16" viewBox="0 0 24 26"><rect x="3" y="11" width="18" height="13" rx="3" fill="none" stroke={C.green} strokeWidth="2.6" /><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke={C.green} strokeWidth="2.6" /></svg>}
        <span style={{ color: C.faint }}>https://</span><span>{url}</span>
      </div>
    </div>
    <div style={{ position: 'absolute', top: 56, left: 0, right: 0, bottom: 0, background: C.bg, overflow: 'hidden' }}>{children}</div>
    {badge && <RepresentativeBadge text={badge} style={{ position: 'absolute', right: 18, bottom: 16, zIndex: 40 }} />}
  </div>
);

export const MobilePhoneSimulation: React.FC<{ width: number; children: React.ReactNode; badge?: string | null; time?: string; statusColor?: string }> = ({ width, children, badge = 'Temsili eğitim ekranı', time = '09:41', statusColor = C.ink }) => {
  const h = width * 2.05, b = width * 0.035;
  return (
    <div style={{ position: 'relative', width, height: h, borderRadius: width * 0.15, background: '#0B1220', padding: b, boxShadow: SHADOW.float }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: width * 0.12, overflow: 'hidden', background: C.bg }}>
        <div style={{ height: width * 0.11, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `0 ${width * 0.08}px`, fontFamily: F.ui, fontWeight: 650, fontSize: width * 0.04, color: statusColor }}>
          <span>{time}</span><span style={{ width: width * 0.3, height: width * 0.075, borderRadius: 99, background: '#0B1220' }} /><span>●●● ▮</span>
        </div>
        <div style={{ position: 'absolute', top: width * 0.11, left: 0, right: 0, bottom: 0 }}>{children}</div>
        {badge && <RepresentativeBadge text={badge} style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: width * 0.05, fontSize: width * 0.032, zIndex: 40, whiteSpace: 'nowrap' }} />}
      </div>
    </div>
  );
};

/**
 * Generic official-portal shell: brand bar (portal name as text, no copied logo), search bar slot,
 * breadcrumb, content. `brand` colours let each institution keep its own identity.
 */
export const GovernmentPortalSimulation: React.FC<{ name: string; brand?: string; brandInk?: string; breadcrumb?: string; user?: string; children: React.ReactNode }> = ({ name, brand = '#C8102E', brandInk = '#fff', breadcrumb, user = 'Ad SOYAD', children }) => (
  <div style={{ position: 'absolute', inset: 0, background: C.bg, fontFamily: F.ui }}>
    <div style={{ height: 76, background: brand, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: alpha('#FFFFFF', 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={brandInk} strokeWidth="2"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" /></svg>
        </div>
        <span style={{ fontFamily: F.head, fontWeight: 800, fontSize: 26, color: brandInk }}>{name}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: brandInk, fontSize: 18, fontWeight: 600 }}>
        <span style={{ width: 34, height: 34, borderRadius: 99, background: alpha('#fff', 0.22), display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>AS</span>{user}
      </div>
    </div>
    {breadcrumb && <div style={{ padding: '18px 40px 0', fontSize: 17, color: C.muted }}>{breadcrumb}</div>}
    <div style={{ position: 'absolute', top: breadcrumb ? 110 : 76, left: 0, right: 0, bottom: 0 }}>{children}</div>
  </div>
);

export type CursorKey = { frame: number; x: number; y: number; click?: boolean };
/** Animated mouse cursor travelling between targets with natural spring motion and click ripples. */
export const AnimatedCursor: React.FC<{ keys: CursorKey[]; scale?: number }> = ({ keys, scale = 1 }) => {
  const frame = useTick(); const fps = TICK;
  if (!keys.length || frame < keys[0].frame - 6) return null;
  const cfg = { stiffness: 110, damping: 19, mass: 1 };
  const x = stackedSpring(frame, fps, keys.map((k) => ({ frame: k.frame, value: k.x })), cfg);
  const y = stackedSpring(frame, fps, keys.map((k) => ({ frame: k.frame, value: k.y })), cfg);
  let press = 0, ripple = -1;
  for (const k of keys) { if (!k.click) continue; const d = frame - (k.frame + Math.round(fps * 0.5)); if (d >= 0 && d < fps * 0.55) ripple = d / (fps * 0.55); if (d >= -2 && d < 5) press = 1 - Math.abs(d - 1) / 4; }
  return (
    <div style={{ position: 'absolute', left: x, top: y, zIndex: 60, pointerEvents: 'none', opacity: clamp((frame - keys[0].frame + 6) / 6) }}>
      {ripple >= 0 && <div style={{ position: 'absolute', left: -34 * scale, top: -34 * scale, width: 68 * scale, height: 68 * scale, borderRadius: 99, border: `3px solid ${C.blue}`, transform: `scale(${0.3 + ripple})`, opacity: 1 - ripple }} />}
      <svg width={30 * scale} height={38 * scale} viewBox="0 0 30 38" style={{ transform: `scale(${1 - Math.max(0, press) * 0.14})`, transformOrigin: '3px 3px', filter: 'drop-shadow(0 4px 6px rgba(15,23,42,0.35))' }}>
        <path d="M3 2 L3 29 L10 22.5 L14.6 33 L19.2 31 L14.8 20.8 L24.5 20.8 Z" fill={C.ink} stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

/** Search bar that types a query, then drops down results and highlights the chosen one. */
export const SearchInteraction: React.FC<{ x: number; y: number; width: number; query: string; typeAt: number; typeFrames?: number; results?: Array<{ title: string; org?: string }>; resultsAt?: number; pick?: number; pickAt?: number; placeholder?: string; maxChars?: number }> = ({ x, y, width, query, typeAt, typeFrames, results = [], resultsAt, pick = 0, pickAt, placeholder = 'Hizmet, kurum veya belge arayın', maxChars = Math.floor(width / 15) }) => {
  const frame = useTick(); const fps = TICK;
  const dur = typeFrames ?? Math.min(fps * 1.8, Math.max(fps * 0.8, query.length * 2));
  const n = Math.floor(clamp((frame - typeAt) / dur) * query.length);
  const active = frame >= typeAt - 4;
  const caret = Math.floor(frame / (fps * 0.45)) % 2 === 0 && frame < (resultsAt ?? Infinity);
  const rAt = resultsAt ?? typeAt + dur + 6;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width, fontFamily: F.ui }}>
      <div style={{ height: 70, borderRadius: 999, background: C.white, border: `2px solid ${active ? C.blue : C.line}`, boxShadow: active ? SHADOW.focus : SHADOW.card, display: 'flex', alignItems: 'center', gap: 16, padding: '0 28px', fontSize: 25, color: C.ink }}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2.4"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
        {n > 0 ? <span style={{ whiteSpace: 'nowrap' }}>{n > maxChars ? '…' + query.slice(n - maxChars, n) : query.slice(0, n)}</span> : <span style={{ color: C.faint }}>{placeholder}</span>}
        {active && caret && <span style={{ width: 2, height: 28, background: C.blue }} />}
      </div>
      {frame >= rAt && results.length > 0 && (
        <div style={{ marginTop: 10, borderRadius: R.md, background: C.white, boxShadow: SHADOW.float, border: `1px solid ${C.line}`, overflow: 'hidden' }}>
          {results.map((r, i) => {
            const p = springStep((frame - rAt - i * 3) / fps, SPRING.ui);
            const hot = i === pick && pickAt !== undefined && frame >= pickAt;
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '18px 26px', borderTop: i ? `1px solid ${C.line}` : 'none', background: hot ? C.blueSoft : C.white, opacity: clamp(p * 2), transform: `translateY(${(1 - p) * -8}px)` }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={hot ? C.blue : C.faint} strokeWidth="2"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /></svg>
                <div><div style={{ fontSize: 23, fontWeight: hot ? 700 : 550, color: C.ink }}>{r.title}</div>{r.org && <div style={{ fontSize: 17, color: C.muted, marginTop: 2 }}>{r.org}</div>}</div>
                <span style={{ marginLeft: 'auto', color: hot ? C.blue : C.faint, fontSize: 26 }}>›</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export type CamKey = { frame: number; x: number; y: number; zoom: number };
/** Smooth camera over a fixed-size canvas: zooms to a point; blur outside the focus ring when focus set. */
export const DynamicCamera: React.FC<{ width: number; height: number; keys: CamKey[]; children: React.ReactNode }> = ({ width, height, keys, children }) => {
  const frame = useTick(); const fps = TICK;
  const cfg = { stiffness: 70, damping: 18, mass: 1.2 };
  const k0 = keys[0] ?? { frame: 0, x: width / 2, y: height / 2, zoom: 1 };
  const z = stackedSpring(frame, fps, keys.map((k) => ({ frame: k.frame, value: k.zoom })), cfg) || k0.zoom;
  const cx = stackedSpring(frame, fps, keys.map((k) => ({ frame: k.frame, value: k.x })), cfg);
  const cy = stackedSpring(frame, fps, keys.map((k) => ({ frame: k.frame, value: k.y })), cfg);
  // clamp so the zoomed canvas never shows empty edges
  const halfW = width / (2 * z), halfH = height / (2 * z);
  const fx = Math.min(width - halfW, Math.max(halfW, cx)), fy = Math.min(height - halfH, Math.max(halfH, cy));
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width, height, transformOrigin: '0 0', transform: `translate(${width / 2 - fx * z}px, ${height / 2 - fy * z}px) scale(${z})` }}>{children}</div>
    </div>
  );
};

/** Dims & blurs everything except a rounded rectangle (spotlight), with an optional label. */
export const Spotlight: React.FC<{ x: number; y: number; w: number; h: number; at: number; until?: number; label?: string; color?: string }> = ({ x, y, w, h, at, until, label, color = C.blue }) => {
  const frame = useTick();
  const p = clamp((frame - at) / 10) * (until !== undefined ? 1 - clamp((frame - until) / 8) : 1);
  if (p <= 0) return null;
  return (
    <>
      <div style={{ position: 'absolute', left: x - 10, top: y - 10, width: w + 20, height: h + 20, borderRadius: 18, boxShadow: `0 0 0 4000px ${alpha(C.ink, 0.42 * p)}`, border: `3px solid ${alpha(color, p)}`, zIndex: 30, pointerEvents: 'none' }} />
      {label && <div style={{ position: 'absolute', left: x, top: y + h + 22, zIndex: 31, padding: '12px 20px', borderRadius: 14, background: C.white, boxShadow: SHADOW.float, borderLeft: `5px solid ${color}`, fontFamily: F.ui, fontWeight: 650, fontSize: 24, color: C.ink, opacity: p, transform: `translateY(${(1 - p) * 10}px)`, maxWidth: 560 }}>{label}</div>}
    </>
  );
};

/** Animated pointing arrow that draws toward a target point. */
export const GuideArrow: React.FC<{ from: [number, number]; to: [number, number]; at: number; color?: string }> = ({ from, to, at, color = C.blue }) => {
  const frame = useTick();
  const p = clamp((frame - at) / 14);
  if (p <= 0) return null;
  const mx = (from[0] + to[0]) / 2 + (to[1] - from[1]) * 0.25, my = (from[1] + to[1]) / 2 - (to[0] - from[0]) * 0.25;
  const d = `M ${from[0]} ${from[1]} Q ${mx} ${my} ${to[0]} ${to[1]}`;
  const ang = Math.atan2(to[1] - my, to[0] - mx);
  return (
    <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', zIndex: 35, pointerEvents: 'none' }} width="100%" height="100%">
      <path d={d} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
      {p > 0.92 && <path d={`M ${to[0]} ${to[1]} l ${-20 * Math.cos(ang - 0.5)} ${-20 * Math.sin(ang - 0.5)} M ${to[0]} ${to[1]} l ${-20 * Math.cos(ang + 0.5)} ${-20 * Math.sin(ang + 0.5)}`} stroke={color} strokeWidth={5} strokeLinecap="round" />}
    </svg>
  );
};
