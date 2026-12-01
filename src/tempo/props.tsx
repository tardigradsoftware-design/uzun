/** küçük ortak yardımcılar (damga, flaş) — çekimler videoya özel kalır */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, r } from './art';

export const Stamp: React.FC<{ t: number; at: number; text: string; color?: string; size?: number; rot?: number; style?: React.CSSProperties }> = ({ t, at, text, color = C.red, size = 80, rot = -8, style }) => t < at ? null : (
  <div style={{ position: 'absolute', border: `${size * 0.14}px solid ${color}`, borderRadius: size * 0.18, padding: `${size * 0.06}px ${size * 0.3}px`, fontFamily: F.d, fontWeight: 900, fontSize: size, color, background: 'rgba(255,255,255,0.92)', whiteSpace: 'nowrap', transform: `rotate(${rot}deg) scale(${1.25 - 0.25 * r(t, at, 5, 'cubicOut')})`, opacity: r(t, at, 3), ...style }}>{text}</div>
);
export const Flash: React.FC<{ t: number; at: number }> = ({ t, at }) => t >= at && t < at + 6 ? <AbsoluteFill style={{ background: '#fff', opacity: 1 - r(t, at, 6) }} /> : null;
export const Label: React.FC<{ style?: React.CSSProperties }> = ({ style }) => <div style={{ position: 'absolute', fontFamily: F.u, fontWeight: 700, fontSize: 22, letterSpacing: '0.08em', color: C.dim, ...style }}>TEMSİLİ EĞİTİM EKRANI · HUKUK NOTU</div>;
/** alevler (yanma anı) */
export const Flames: React.FC<{ t: number; w?: number; h?: number; style?: React.CSSProperties }> = ({ t, w = 600, h = 300, style }) => (
  <svg width={w} height={h} viewBox="0 0 600 300" style={{ position: 'absolute', ...style }}>
    {Array.from({ length: 7 }, (_, i) => { const k = Math.sin(t / 2 + i * 1.7); const x = 40 + i * 85; const hh = 170 + k * 50 + (i % 2) * 40;
      return <g key={i}><path d={`M${x - 50} 300 Q${x - 40} ${300 - hh * 0.6} ${x} ${300 - hh} Q${x + 40} ${300 - hh * 0.6} ${x + 50} 300 Z`} fill="#FF8A1F" /><path d={`M${x - 26} 300 Q${x - 20} ${300 - hh * 0.4} ${x} ${300 - hh * 0.65} Q${x + 20} ${300 - hh * 0.4} ${x + 26} 300 Z`} fill={C.gold} /></g>; })}
  </svg>
);
