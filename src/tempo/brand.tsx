/** kanal imzası: "Hukuk Notu" (logo = Kalem maskotu) */
import React from 'react';
import { C, F } from './art';
import { KalemPose } from './host/actor';

export const CHANNEL = 'Hukuk Notu';
/** imza artık kalemin gövdesinde (Kalem.tsx); burada yalnızca ~40 sn'de bir ortada beliren çok soluk dev imza */
export const Brand: React.FC<{ t: number; now: number }> = ({ t, now }) => {
  const w = (now - 20) % 40; const wm = now > 20 && w < 3 ? Math.sin((w / 3) * Math.PI) : 0;
  return <>
    {wm > 0 && <div style={{ position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 170, letterSpacing: '-0.03em', color: C.fg, opacity: 0.06 * wm, transform: 'rotate(-10deg)', pointerEvents: 'none' }}>{CHANNEL.toLocaleUpperCase('tr-TR')}</div>}
  </>;
};
/** kapak rozeti */
export const BrandBadge: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div style={{ position: 'absolute', right: 60, top: 50, padding: '12px 30px', borderRadius: 999, background: C.ink, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#fff', ...style }}>{CHANNEL}</div>
);
