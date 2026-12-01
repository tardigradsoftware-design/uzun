/** kanal imzası: "Hukuk Notu" (logo = Kalem maskotu) */
import React from 'react';
import { C, F } from './art';
import { KalemPose } from './host/actor';

export const CHANNEL = 'Hukuk Notu';
/** video boyunca sol üst köşede küçük, yarı saydam imza (kameradan bağımsız) */
export const Brand: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', left: 28, top: 22, height: 52, display: 'flex', alignItems: 'center', gap: 8, padding: '0 20px 0 6px', borderRadius: 999, background: 'rgba(255,255,255,0.78)', boxShadow: '0 4px 14px rgba(15,23,42,0.10)', opacity: 0.85 }}>
    <div style={{ width: 40, height: 52, overflow: 'hidden', display: 'grid', placeItems: 'start center' }}><KalemPose g="idle" e="normal" size={40} t={t} /></div>
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 26, letterSpacing: '-0.01em', color: C.fg, whiteSpace: 'nowrap' }}>{CHANNEL}</div>
  </div>
);
/** kapak rozeti */
export const BrandBadge: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div style={{ position: 'absolute', right: 60, top: 50, padding: '12px 30px', borderRadius: 999, background: C.ink, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#fff', ...style }}>{CHANNEL}</div>
);
