/** kanal imzası: "Hukuk Notu" (logo = Kalem maskotu) */
import React from 'react';
import { C, F } from './art';
import { KalemPose } from './host/actor';

export const CHANNEL = 'Hukuk Notu';
/** video boyunca küçük, yarı saydam imza (kameradan bağımsız). Kırpılamasın diye 25 sn'de bir yer değiştirir;
 *  ayrıca ~40 sn'de bir ekranın ortasında çok soluk dev imza belirip kaybolur. */
const SPOTS = [28, 1100, 640];
export const Brand: React.FC<{ t: number; now: number }> = ({ t, now }) => {
  const k = Math.floor(now / 25); const ph = now - k * 25; const fade = Math.min(1, ph / 0.5, (25 - ph) / 0.5);
  const w = (now - 20) % 40; const wm = now > 20 && w < 3 ? Math.sin((w / 3) * Math.PI) : 0;
  return <>
    {wm > 0 && <div style={{ position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 170, letterSpacing: '-0.03em', color: C.fg, opacity: 0.06 * wm, transform: 'rotate(-10deg)', pointerEvents: 'none' }}>{CHANNEL.toLocaleUpperCase('tr-TR')}</div>}
    <div style={{ position: 'absolute', left: SPOTS[k % SPOTS.length], top: 22, height: 52, display: 'flex', alignItems: 'center', gap: 8, padding: '0 20px 0 6px', borderRadius: 999, background: 'rgba(255,255,255,0.78)', boxShadow: '0 4px 14px rgba(15,23,42,0.10)', opacity: 0.85 * Math.max(0, fade) }}>
      <div style={{ width: 40, height: 52, overflow: 'hidden', display: 'grid', placeItems: 'start center' }}><KalemPose g="idle" e="normal" size={40} t={t} /></div>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 26, letterSpacing: '-0.01em', color: C.fg, whiteSpace: 'nowrap' }}>{CHANNEL}</div>
    </div>
  </>;
};
/** kapak rozeti */
export const BrandBadge: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div style={{ position: 'absolute', right: 60, top: 50, padding: '12px 30px', borderRadius: 999, background: C.ink, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#fff', ...style }}>{CHANNEL}</div>
);
