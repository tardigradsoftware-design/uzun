/** YouTube küçük resmi (1920×1080 tasarlanır, 1280×720 alınır). Koyu, yüksek kontrast, 3–5 kelime. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { F, alpha } from '../themes/brand';
import { loadBrandFonts } from '../themes/fonts';
import { GlowField, Particles } from '../components/Fx';

loadBrandFonts();
export type ThumbSpec = { kicker: string; lines: Array<{ text: string; color?: string }>; badge?: string; big?: string; bigColor?: string };

export const Thumbnail: React.FC<{ spec: ThumbSpec }> = ({ spec }) => (
  <AbsoluteFill>
    <GlowField intensity={1.3} />
    <Particles n={50} seed="thumb" color="#93C5FD" />
    <div style={{ position: 'absolute', left: 110, top: 130, width: 1150 }}>
      <div style={{ display: 'inline-block', padding: '14px 28px', borderRadius: 16, background: '#DC2626', color: '#fff', fontFamily: F.head, fontWeight: 800, fontSize: 52, transform: 'rotate(-2deg)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>{spec.kicker}</div>
      {spec.lines.map((l, i) => <div key={i} style={{ marginTop: i ? 0 : 30, fontFamily: F.head, fontWeight: 800, fontSize: 150, lineHeight: 0.98, letterSpacing: '-0.04em', color: l.color ?? '#fff', textShadow: `0 8px 0 rgba(0,0,0,0.35), 0 0 60px ${alpha(l.color ?? '#60A5FA', 0.5)}`, WebkitTextStroke: '2px rgba(0,0,0,0.25)' }}>{l.text}</div>)}
    </div>
    {spec.big && <div style={{ position: 'absolute', right: 90, top: 300, fontFamily: F.head, fontWeight: 800, fontSize: 250, color: spec.bigColor ?? '#4ADE80', textShadow: `0 0 90px ${alpha(spec.bigColor ?? '#22C55E', 0.8)}, 0 10px 0 rgba(0,0,0,0.4)`, transform: 'rotate(4deg)' }}>{spec.big}</div>}
    {spec.badge && <div style={{ position: 'absolute', right: 110, bottom: 110, padding: '22px 40px', borderRadius: 999, background: '#FACC15', color: '#111827', fontFamily: F.head, fontWeight: 800, fontSize: 64, boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>{spec.badge}</div>}
  </AbsoluteFill>
);
