/** Tempo küçük resmi (1920×1080 tasarlanır, 1280×720 alınır): koyu zemin, iri sarı/beyaz yazı, para yığını. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { loadBrandFonts } from '../themes/fonts';
import { C, Coin, F } from './art';
import type { ThumbSpec } from './engine';

loadBrandFonts();
const TONE = { white: C.white, gold: C.gold, red: C.red } as const;

export const Thumbnail: React.FC<{ spec: ThumbSpec; id?: string }> = ({ spec }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 70% 50%, ${C.bg2}, ${C.bg} 70%)` }}>
    {[[1380, 520, 260], [1600, 380, 200], [1540, 700, 230], [1250, 760, 170]].map(([x, y, s], i) => <Coin key={i} s={s} style={{ left: x, top: y, transform: `rotate(${i * 23 - 20}deg)` }} />)}
    <div style={{ position: 'absolute', left: 110, top: 110, display: 'inline-block', padding: '14px 30px', borderRadius: 14, background: C.edv, fontFamily: F.d, fontWeight: 900, fontSize: 56, color: '#fff', transform: 'rotate(-2deg)' }}>{spec.kicker}</div>
    <div style={{ position: 'absolute', left: 110, top: 250 }}>
      {spec.lines.map((l, i) => <div key={i} style={{ fontFamily: F.d, fontWeight: 900, fontSize: 150, lineHeight: 0.98, letterSpacing: '-0.045em', color: TONE[l.tone ?? 'white'], textShadow: '0 10px 0 rgba(0,0,0,0.35)' }}>{l.text}</div>)}
    </div>
    {spec.badge && <div style={{ position: 'absolute', right: 100, top: 110, padding: '18px 36px', borderRadius: 999, background: C.gold, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.ink }}>{spec.badge}</div>}
  </AbsoluteFill>
);
