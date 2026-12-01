/** Tempo küçük resmi (1920×1080 tasarlanır, 1280×720 alınır): koyu zemin, iri sarı/beyaz yazı, para yığını. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { loadBrandFonts } from '../themes/fonts';
import { C, Coin, F } from './art';
import { KalemPose } from './host/actor';
import type { ThumbSpec } from './engine';

loadBrandFonts();
const TONE = { white: C.fg, gold: C.hi, red: C.red } as const;

export const Thumbnail: React.FC<{ spec: ThumbSpec; id?: string }> = ({ spec }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 70% 50%, ${C.bg2}, ${C.bg} 70%)` }}>
    {spec.coins && [[1250, 780, 190], [1730, 860, 150]].map(([x, y, s], i) => <Coin key={i} s={s} style={{ left: x, top: y, transform: `rotate(${i * 23 - 20}deg)` }} />)}
    <div style={{ position: 'absolute', left: 1390, top: 170 }}><KalemPose g="point" e="saskin" size={480} flip mouth={0.6} /></div>
    <div style={{ position: 'absolute', left: 110, top: 110, display: 'inline-block', padding: '14px 30px', borderRadius: 14, background: C.edv, fontFamily: F.d, fontWeight: 900, fontSize: 56, color: '#fff', transform: 'rotate(-2deg)' }}>{spec.kicker}</div>
    <div style={{ position: 'absolute', left: 110, top: 250 }}>
      {spec.lines.map((l, i) => <div key={i} style={{ fontFamily: F.d, fontWeight: 900, fontSize: 124, lineHeight: 1, letterSpacing: '-0.045em', color: TONE[l.tone ?? 'white'], textShadow: '0 6px 0 rgba(15,23,42,0.12)' }}>{l.text}</div>)}
    </div>
    {spec.badge && <div style={{ position: 'absolute', left: 110, bottom: 90, padding: '18px 36px', borderRadius: 999, background: C.gold, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.ink }}>{spec.badge}</div>}
  </AbsoluteFill>
);
