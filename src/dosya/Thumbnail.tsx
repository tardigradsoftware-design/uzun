/** Vaka Dosyası küçük resmi (1920×1080 tasarlanır, 1280×720 alınır): krem kâğıt, siyah iri yazı, kırmızı mühür. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { loadBrandFonts } from '../themes/fonts';
import type { ThumbSpec } from './board';
import { Paper } from './kit';
import { FONT, P } from './theme';

loadBrandFonts();

export const Thumbnail: React.FC<{ spec: ThumbSpec; id?: string }> = ({ spec, id }) => (
  <AbsoluteFill>
    <Paper />
    <div style={{ position: 'absolute', left: 120, top: 0, bottom: 0, width: 6, background: P.red }} />
    <div style={{ position: 'absolute', left: 190, top: 110, display: 'inline-block', background: P.ink, color: P.paper, fontFamily: FONT.mono, fontSize: 46, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '14px 30px', borderRadius: '12px 12px 0 0' }}>{spec.kicker}</div>
    <div style={{ position: 'absolute', left: 190, top: 194, width: 1560, height: 8, background: P.ink }} />
    <div style={{ position: 'absolute', left: 190, top: 250, display: 'flex', flexDirection: 'column', gap: 14 }}>
      {spec.lines.map((l, i) => (
        <div key={i} style={{ alignSelf: 'flex-start', fontFamily: FONT.display, fontWeight: 900, fontStretch: '115%', fontSize: 168, lineHeight: 0.98, letterSpacing: '-0.035em', textTransform: 'uppercase', color: l.tone === 'block' ? P.paper : l.tone === 'red' ? P.red : P.ink, background: l.tone === 'block' ? P.ink : 'transparent', padding: l.tone === 'block' ? '4px 26px 14px' : 0 }}>{l.text}</div>
      ))}
    </div>
    {spec.stamp && (
      <div style={{ position: 'absolute', right: 120, bottom: 110, transform: 'rotate(-9deg)', border: `14px solid ${P.red}`, borderRadius: 14, padding: '14px 40px', color: P.red, fontFamily: FONT.display, fontWeight: 900, fontStretch: '115%', fontSize: 96, letterSpacing: '0.04em', textTransform: 'uppercase', mixBlendMode: 'multiply' }}>{spec.stamp}</div>
    )}
    {id && <div style={{ position: 'absolute', left: 190, bottom: 90, fontFamily: FONT.mono, fontSize: 40, letterSpacing: '0.14em', color: P.muted }}>DOSYA № {id.replace('VID_', '')}</div>}
  </AbsoluteFill>
);
