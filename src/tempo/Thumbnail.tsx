/** Tempo küçük resmi (1920×1080 tasarlanır, 1280×720 alınır): koyu zemin, iri sarı/beyaz yazı, para yığını. */
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { loadBrandFonts } from '../themes/fonts';
import { C, Coin, F } from './art';
import { KalemPose } from './host/actor';
import type { ThumbSpec } from './engine';

loadBrandFonts();
const TONE = { white: C.fg, gold: C.hi, red: C.red } as const;

/** Fotoğraflı küçük resim (kullanıcının görseli public/thumbs/<ID>.png): solda iri başlık, telefondan çıkan temsilî kanıt kartı, kırmızı daire + ok. */
const PhotoThumb: React.FC<{ spec: ThumbSpec }> = ({ spec }) => {
  const p = spec.photo!;
  return (
    <AbsoluteFill>
      <Img src={staticFile(p.src)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.75) 34%, rgba(255,255,255,0) 52%)' }} />
      <div style={{ position: 'absolute', left: 80, top: 90, padding: '14px 30px', borderRadius: 14, background: C.edv, fontFamily: F.d, fontWeight: 900, fontSize: 58, color: '#fff', transform: 'rotate(-2deg)' }}>{spec.kicker}</div>
      <div style={{ position: 'absolute', left: 80, top: 230 }}>
        {spec.lines.map((l, i) => <div key={i} style={{ fontFamily: F.d, fontWeight: 900, fontSize: 190, lineHeight: 0.95, letterSpacing: '-0.05em', color: TONE[l.tone ?? 'white'], textShadow: '0 8px 0 rgba(255,255,255,0.9)' }}>{l.text}</div>)}
      </div>
      {p.card && (
        <div style={{ position: 'absolute', left: p.card.x, top: p.card.y, transform: 'rotate(-3deg)' }}>
          <div style={{ padding: '22px 28px', borderRadius: 20, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.35)', border: '3px solid #E3E7EF' }}>
            <div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: '#4A5268' }}>{p.card.label}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 8 }}>
              <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, letterSpacing: '-0.03em', color: C.fg }}>{p.card.amount}</div>
              <div style={{ padding: '8px 18px', borderRadius: 99, background: '#FFF1CC', color: '#8A5A00', fontFamily: F.u, fontWeight: 800, fontSize: 30 }}>{p.card.status}</div>
            </div>
            <div style={{ marginTop: 4, fontFamily: F.u, fontWeight: 600, fontSize: 20, color: '#8A92A8' }}>temsilî</div>
          </div>
          {/* kırmızı el çizimi daire */}
<svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', left: -46, top: -40, width: 'calc(100% + 92px)', height: 'calc(100% + 80px)', overflow: 'visible' }}>
            <path d="M6 52 C 4 10, 96 4, 97 48 C 98 92, 8 98, 3 56 C 2 40, 14 22, 30 16" fill="none" stroke={C.red} strokeWidth="14" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      )}
      {p.arrow && (
        <svg width="1920" height="1080" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
          <path d={p.arrow} fill="none" stroke={C.red} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </AbsoluteFill>
  );
};

export const Thumbnail: React.FC<{ spec: ThumbSpec; id?: string }> = ({ spec }) => spec.photo ? <PhotoThumb spec={spec} /> : (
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
