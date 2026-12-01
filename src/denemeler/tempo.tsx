/**
 * Tempo denemesi: giriş kelime kelime kesilen çekimlerle (≈1 sn), kodla çizilmiş hareketli nesneler, sanal kamera
 * (vuruş yakınlaşması, sarsıntı, odak geçişi), her kesmede ses vuruşu. Seslendirme ve zamanlama VID_001 ile aynı.
 */
import React, { createContext, useContext } from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import raw from '../../videos/VID_001/alignment.json';
import { loadBrandFonts } from '../themes/fonts';
import { TICK, useTick } from '../animations/motion';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';
import { applySpeed } from '../sync/speed';
import { buildCues } from '../sync/captions';
import { findPhrase } from '../sync/timeline';
import { Sfx } from '../dosya/kit';
import { META } from '../compositions/VID_001/storyboard';

loadBrandFonts();

const C = { bg: '#0B1020', bg2: '#141B33', gold: '#FFC53D', gold2: '#E59B00', red: '#FF3B47', teal: '#19C3A6', white: '#F7F8FC', dim: '#7C86A6', ink: '#0B1020', blue: '#3D7BFF' };
const D = "'Archivo Variable', sans-serif";
const U = "'Inter Variable', sans-serif";
const al = applySpeed(raw, META.speed);
type SfxName = React.ComponentProps<typeof Sfx>['name'];
const r = (t: number, a: number, d = 8, e: keyof typeof EASE = 'expoOut') => EASE[e](clamp((t - a) / d));

/* ── çekim zamanı ─────────────────────────────────────────── */
type Ctx = { T: (phrase: string) => number; dur: number };
const ShotCtx = createContext<Ctx>({ T: () => 0, dur: 30 });
const useShot = () => ({ ...useContext(ShotCtx), t: useTick() });

/* ── çizimler ─────────────────────────────────────────────── */
const Coin: React.FC<{ s?: number; style?: React.CSSProperties }> = ({ s = 90, style }) => (
  <div style={{ position: 'absolute', width: s, height: s, borderRadius: 999, background: `radial-gradient(circle at 35% 30%, #FFE08A, ${C.gold} 45%, ${C.gold2})`, boxShadow: `inset 0 0 0 ${s * 0.07}px #FFD45E, 0 ${s * 0.08}px 0 #B87900`, display: 'grid', placeItems: 'center', fontFamily: D, fontWeight: 900, fontSize: s * 0.48, color: '#B87900', ...style }}>₺</div>
);
const Stack: React.FC<{ n: number; x: number; y: number; s?: number; t: number; at: number }> = ({ n, x, y, s = 110, t, at }) => (
  <>{Array.from({ length: n }, (_, i) => { const p = r(t, at + i * 1.2, 8, 'backOut'); return <div key={i} style={{ position: 'absolute', left: x, top: y - i * s * 0.16 - (1 - p) * 200, opacity: clamp(p * 3), width: s, height: s * 0.3, borderRadius: '50%', background: C.gold, boxShadow: `0 ${s * 0.06}px 0 ${C.gold2}, inset 0 -${s * 0.04}px 0 #FFD45E` }} />; })}</>
);
const Phone: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => (
  <div style={{ position: 'absolute', width: 380, height: 760, borderRadius: 56, background: '#05070D', padding: 14, boxShadow: '0 40px 100px rgba(0,0,0,0.6), inset 0 0 0 2px #2A3147', ...style }}>
    <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 44, overflow: 'hidden', background: C.white }}>{children}</div>
  </div>
);
const Person: React.FC<{ s?: number; color?: string; style?: React.CSSProperties }> = ({ s = 1, color = C.white, style }) => (
  <div style={{ position: 'absolute', width: 120 * s, height: 220 * s, ...style }}>
    <div style={{ position: 'absolute', left: 30 * s, top: 0, width: 60 * s, height: 60 * s, borderRadius: 99, background: color }} />
    <div style={{ position: 'absolute', left: 0, top: 70 * s, width: 120 * s, height: 150 * s, borderRadius: `${60 * s}px ${60 * s}px ${14 * s}px ${14 * s}px`, background: color }} />
  </div>
);
const Win: React.FC<{ w: number; h: number; dark?: boolean; style?: React.CSSProperties; children?: React.ReactNode }> = ({ w, h, dark, style, children }) => (
  <div style={{ position: 'absolute', width: w, height: h, borderRadius: 18, background: dark ? '#1B2340' : C.white, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.45)', ...style }}>
    <div style={{ height: 40, background: dark ? '#232C4F' : '#E8EBF3', display: 'flex', gap: 8, alignItems: 'center', padding: '0 16px' }}>{[C.red, C.gold, C.teal].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: 99, background: dark ? '#3A4470' : c }} />)}</div>
    <div style={{ position: 'relative', height: h - 40 }}>{children}</div>
  </div>
);
const Building: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg width="420" height="400" viewBox="0 0 420 400" style={{ position: 'absolute', ...style }}>
    <path d="M20 120 L210 20 L400 120 Z" fill={C.white} /><rect x="30" y="125" width="360" height="22" fill={C.white} />
    {[60, 140, 220, 300].map((x) => <rect key={x} x={x} y="160" width="40" height="180" rx="6" fill={C.white} />)}
    <rect x="10" y="345" width="400" height="34" fill={C.white} />
  </svg>
);
const Hourglass: React.FC<{ p: number; flip: number }> = ({ p, flip }) => (
  <svg width="360" height="520" viewBox="0 0 360 520" style={{ transform: `rotate(${(1 - flip) * -180}deg)` }}>
    <rect x="20" y="10" width="320" height="34" rx="12" fill={C.gold} /><rect x="20" y="476" width="320" height="34" rx="12" fill={C.gold} />
    <path d="M60 44 C60 180, 170 220, 170 260 C170 300, 60 340, 60 476 L300 476 C300 340, 190 300, 190 260 C190 220, 300 180, 300 44 Z" fill="rgba(255,255,255,0.12)" stroke={C.white} strokeWidth="8" />
    <path d={`M${80 + p * 80} ${60 + p * 170} L${280 - p * 80} ${60 + p * 170} C 250 180, 190 220, 180 250 C 170 220, 110 180, ${80 + p * 80} ${60 + p * 170} Z`} fill={C.gold} opacity={1 - p * 0.95} />
    <rect x="176" y="250" width="8" height={220 * clamp(p * 4)} fill={C.gold} />
    <path d={`M70 470 Q180 ${470 - p * 190} 290 470 Z`} fill={C.gold} />
  </svg>
);
const SrcCard: React.FC<{ label: string; sub: string; color: string; style?: React.CSSProperties; lit?: boolean }> = ({ label, sub, color, style, lit }) => (
  <div style={{ position: 'absolute', width: 420, height: 520, borderRadius: 32, background: color, padding: 40, boxShadow: lit ? `0 0 0 8px ${C.teal}, 0 30px 90px rgba(25,195,166,0.45)` : '0 30px 80px rgba(0,0,0,0.5)', ...style }}>
    <div style={{ fontFamily: D, fontWeight: 900, fontSize: 112, color: C.white, letterSpacing: '-0.03em' }}>{label}</div>
    <div style={{ marginTop: 10, fontFamily: U, fontWeight: 600, fontSize: 34, color: 'rgba(255,255,255,0.85)' }}>{sub}</div>
    {lit && <div style={{ position: 'absolute', right: 34, bottom: 34, width: 90, height: 90, borderRadius: 99, background: C.teal, display: 'grid', placeItems: 'center', fontSize: 58, color: C.ink, fontWeight: 900 }}>✓</div>}
  </div>
);
const BankCard: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div style={{ position: 'absolute', width: 560, height: 350, borderRadius: 30, background: `linear-gradient(135deg, ${C.blue}, #1B3FA8)`, boxShadow: '0 40px 100px rgba(0,0,0,0.55)', padding: 40, ...style }}>
    <div style={{ width: 90, height: 66, borderRadius: 12, background: C.gold }} />
    <div style={{ marginTop: 70, fontFamily: "'IBM Plex Mono', monospace", fontSize: 38, letterSpacing: '0.1em', color: C.white }}>TR•• •••• •••• ••••</div>
    <div style={{ marginTop: 18, fontFamily: U, fontWeight: 700, fontSize: 30, color: 'rgba(255,255,255,0.8)' }}>SENİN IBAN’IN</div>
  </div>
);
/** iri vuruş yazısı */
const Slam: React.FC<{ at: number; text: string; size?: number; color?: string; bg?: string; style?: React.CSSProperties; rot?: number }> = ({ at, text, size = 200, color = C.white, bg, style, rot = 0 }) => {
  const { t } = useShot(); if (t < at) return null; const p = r(t, at, 6);
  return <div style={{ position: 'absolute', fontFamily: D, fontWeight: 900, fontSize: size, lineHeight: 0.92, letterSpacing: '-0.045em', color, background: bg, padding: bg ? '0.06em 0.18em 0.12em' : 0, transform: `scale(${1.6 - 0.6 * p}) rotate(${rot}deg)`, opacity: clamp(p * 2), whiteSpace: 'nowrap', ...style }}>{text}</div>;
};
const Center: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ display: 'grid', placeItems: 'center' }}>{children}</AbsoluteFill>;

/* ── çekimler (giriş) ─────────────────────────────────────── */
const S_Phone: React.FC = () => { const { t } = useShot(); const blink = Math.floor(t / 4) % 2;
  return <Center><Phone style={{ position: 'relative', transform: `scale(${1.25 - 0.25 * r(t, 0, 10)}) rotate(${-6 + 6 * r(t, 0, 12)}deg)` }}>
    <div style={{ height: 120, background: blink ? C.red : '#C1121F', display: 'grid', placeItems: 'center', fontFamily: U, fontWeight: 800, fontSize: 34, color: '#fff' }}>e-Devlet</div>
    <div style={{ display: 'grid', placeItems: 'center', height: 520 }}><div style={{ width: 170, height: 170, borderRadius: 99, background: C.red, display: 'grid', placeItems: 'center', fontFamily: D, fontWeight: 900, fontSize: 120, color: '#fff', transform: `scale(${1 + 0.08 * blink})` }}>!</div></div>
  </Phone></Center>; };
const S_Vault: React.FC<{ done?: boolean }> = ({ done }) => { const { t: t0 } = useShot(); const t = done ? 999 : t0; const open = r(t, 2, 14, 'cubicOut');
  return <Center><div style={{ position: 'relative', width: 720, height: 620 }}>
    <div style={{ position: 'absolute', inset: 0, borderRadius: 40, background: '#2A3352', boxShadow: 'inset 0 0 0 16px #3A4570' }} />
    <div style={{ position: 'absolute', left: 60, top: 60, right: 60, bottom: 60, borderRadius: 24, background: 'radial-gradient(circle, rgba(255,197,61,0.35), #0E1428 70%)' }} />
    <Stack n={7} x={130} y={440} t={t} at={6} /><Stack n={9} x={300} y={440} t={t} at={8} /><Stack n={6} x={470} y={440} t={t} at={10} />
    <div style={{ position: 'absolute', left: 60, top: 60, right: 60, bottom: 60, borderRadius: 24, background: '#46528A', transformOrigin: '0% 50%', transform: `perspective(1400px) rotateY(${-open * 105}deg)`, display: 'grid', placeItems: 'center', boxShadow: '0 0 0 10px #5866A8 inset' }}>
      <div style={{ width: 230, height: 230, borderRadius: 999, border: '18px solid #8D98CC', transform: `rotate(${t0 * 6}deg)`, background: 'conic-gradient(#8D98CC 0 10%, transparent 10% 25%, #8D98CC 25% 35%, transparent 35% 50%, #8D98CC 50% 60%, transparent 60% 75%, #8D98CC 75% 85%, transparent 85%)' }} />
    </div>
  </div></Center>; };
const S_Dust: React.FC = () => { const { t } = useShot(); const g = r(t, 2, 16, 'cubicOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', filter: `grayscale(${g}) brightness(${1 - 0.35 * g})`, transform: `scale(${1.1 - 0.25 * g})` }}><S_Vault done /></div>
    <svg width="1920" height="1080" style={{ position: 'absolute', opacity: g }}>
      {[0, 1].map((k) => <g key={k} transform={k ? 'translate(1320 260) scale(-1 1)' : 'translate(600 260)'} stroke="#C9CFDF" strokeWidth="3" fill="none">{[0, 25, 50, 75].map((a) => <line key={a} x1="0" y1="0" x2={260 * Math.cos((a * Math.PI) / 180)} y2={260 * Math.sin((a * Math.PI) / 180)} />)}{[70, 140, 210].map((rr) => <path key={rr} d={`M${rr} 0 Q ${rr * 0.75} ${rr * 0.3} ${rr * 0.92} ${rr * 0.38} Q ${rr * 0.55} ${rr * 0.55} ${rr * 0.7} ${rr * 0.7} Q ${rr * 0.3} ${rr * 0.75} ${rr * 0.38} ${rr * 0.92} Q ${rr * 0.1} ${rr * 0.9} 0 ${rr}`} />)}</g>)}
    </svg>
    <Slam at={8} text="HABERİN YOK" size={120} color={C.white} bg={C.red} style={{ left: 640, top: 840 }} rot={-3} />
  </AbsoluteFill>; };
const S_Hourglass: React.FC = () => { const { t, dur } = useShot(); const flip = r(t, 0, 10, 'backOut'); const p = clamp((t - 8) / Math.max(10, dur - 8));
  return <AbsoluteFill><Center><Hourglass p={p} flip={flip} /></Center><Slam at={4} text="ZAMANAŞIMI" size={150} color={C.gold} style={{ left: 120, top: 120 }} rot={-4} /></AbsoluteFill>; };
const S_Fly: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Building style={{ right: 180, top: 340, transform: `scale(${0.8 + 0.2 * r(t, 0, 10)})` }} />
    <div style={{ position: 'absolute', right: 230, top: 280, fontFamily: U, fontWeight: 800, fontSize: 40, color: C.dim, letterSpacing: '0.1em' }}>DEVLETE DEVİR</div>
    {Array.from({ length: 14 }, (_, i) => { const p = clamp((t - i * 1.6) / 16); if (p <= 0 || p >= 1) return null; const x = 260 + p * 1180; const y = 700 - Math.sin(p * Math.PI) * (300 + (i % 4) * 60) + (i % 3) * 30; return <Coin key={i} s={80} style={{ left: x, top: y, transform: `rotate(${p * 540}deg) scale(${1 - p * 0.5})` }} />; })}
    <Stack n={Math.max(0, 8 - Math.floor(t / 3))} x={180} y={760} t={99} at={0} />
  </AbsoluteFill>; };
const S_Paran: React.FC = () => { const { t, T } = useShot(); const o = T('olabilir');
  return <AbsoluteFill style={{ background: C.red }}>
    <Center><div style={{ fontFamily: D, fontWeight: 900, fontSize: 420, letterSpacing: '-0.06em', color: C.white, transform: `scale(${1.5 - 0.5 * r(t, 0, 6)})` }}>PARAN</div></Center>
    {t >= o && <div style={{ position: 'absolute', right: 230, bottom: 170, border: `14px solid ${C.ink}`, borderRadius: 16, padding: '6px 32px', fontFamily: D, fontWeight: 900, fontSize: 110, color: C.ink, transform: `rotate(-10deg) scale(${1.8 - 0.8 * r(t, o, 5)})`, opacity: r(t, o, 3) }}>OLABİLİR</div>}
  </AbsoluteFill>; };
const S_Crowd: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>{Array.from({ length: 18 }, (_, i) => { const p = r(t, (i % 6) * 0.8 + Math.floor(i / 6) * 1.2, 8, 'backOut'); return <Person key={i} s={0.9} color={i === 8 ? C.gold : '#5E6A94'} style={{ left: 330 + (i % 6) * 220, top: 160 + Math.floor(i / 6) * 270 + (1 - p) * 60, opacity: clamp(p * 2) }} />; })}
    <Slam at={2} text="ÇOĞU KİŞİ" size={150} bg={C.white} color={C.ink} style={{ left: 120, top: 70 }} rot={-3} /></AbsoluteFill>; };
const S_OneWin: React.FC = () => { const { t, T } = useShot(); const out = T('çıktığı'); const leave = r(t, out, 14, 'cubicIn');
  return <AbsoluteFill>
    <Win w={420} h={300} dark style={{ left: 260, top: 230 }}><Center><div style={{ fontFamily: D, fontWeight: 900, fontSize: 140, color: '#3A4470' }}>?</div></Center></Win>
    <Win w={420} h={300} dark style={{ left: 1240, top: 230 }}><Center><div style={{ fontFamily: D, fontWeight: 900, fontSize: 140, color: '#3A4470' }}>?</div></Center></Win>
    <Win w={460} h={330} style={{ left: 730, top: 200, transform: `scale(${1 + 0.06 * r(t, 0, 8)})` }}><Center><div style={{ fontFamily: D, fontWeight: 900, fontSize: 56, color: C.ink }}>1 EKRAN</div></Center></Win>
    <Person s={1.3} style={{ left: 880 + leave * 900, top: 620, opacity: 1 - leave }} />
    {t >= out && <Slam at={out} text="ÇIKIŞ →" size={90} color={C.red} style={{ left: 1300, top: 860 }} />}
  </AbsoluteFill>; };
const S_Burst: React.FC = () => { const { t } = useShot(); const o = r(t, 0, 8, 'backOut');
  return <AbsoluteFill>
    {[260, 1240].map((x, k) => <Win key={x} w={420} h={430} style={{ left: x, top: 260 - o * 60, transform: `scale(${0.9 + 0.15 * o})` }}><Stack n={10} x={150} y={300} s={120} t={t} at={2 + k * 2} /></Win>)}
    <Slam at={3} text="ASIL BÜYÜK" size={150} color={C.gold} style={{ left: 660, top: 80 }} />
    <Slam at={8} text="BİRİKİMLER" size={110} color={C.white} style={{ left: 700, top: 860 }} />
  </AbsoluteFill>; };
const S_OldBank: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Building style={{ left: 300, top: 320, filter: 'grayscale(1) brightness(0.6)' }} />
    {[0, 1, 2].map((i) => { const p = r(t, 3 + i * 3, 8, 'backOut'); return <div key={i} style={{ position: 'absolute', left: 880 + i * 60, top: 300 + i * 120, width: 520, height: 150, borderRadius: 16, background: '#C9B98F', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', transform: `rotate(${-6 + i * 5}deg) translateX(${(1 - p) * 500}px)`, opacity: p, padding: 22, fontFamily: "'IBM Plex Mono', monospace", fontSize: 30, color: '#5A4A2A' }}>ESKİ HESAP · {['2013', '2016', '2018'][i]}<div style={{ fontSize: 24, opacity: 0.7, marginTop: 10 }}>son işlem: yıllar önce</div></div>; })}
    <Slam at={1} text="ESKİ BANKA HESAPLARI" size={100} color={C.white} style={{ left: 140, top: 110 }} />
  </AbsoluteFill>; };
const S_Locked: React.FC = () => { const { t } = useShot(); const shut = r(t, 0, 6, 'expoOut');
  return <AbsoluteFill style={{ background: '#05070D' }}>
    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 960 * shut, background: '#2A3352' }} /><div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 960 * shut, background: '#2A3352' }} />
    <Center><div style={{ width: 200, height: 240, transform: `scale(${r(t, 6, 8, 'backOut')})` }}><div style={{ width: 140, height: 120, margin: '0 auto', border: `26px solid ${C.gold}`, borderBottom: 'none', borderRadius: '90px 90px 0 0' }} /><div style={{ width: 200, height: 150, borderRadius: 24, background: C.gold }} /></div></Center>
    <Slam at={10} text="İÇERİDE KALIYOR" size={130} color={C.white} bg={C.red} style={{ left: 470, top: 820 }} rot={-2} />
  </AbsoluteFill>; };
const S_Three: React.FC = () => { const { t, T } = useShot(); const a = [T('üç'), T('farklı'), T('kaynağı')];
  const lit = T('tek seferde'); const sweep = clamp((t - lit) / 18);
  return <AbsoluteFill>
    {[['SGK', 'Şahıs ödemeleri', '#C8102E'], ['BES', 'Otomatik katılım', '#6B3FD1'], ['BANKA', 'Zamanaşımı', '#0E8F7A']].map(([l, s, c], i) => { const p = r(t, a[i], 7, 'backOut'); return t >= a[i] ? <SrcCard key={l} label={l} sub={s} color={c} lit={t >= lit && sweep * 3 > i} style={{ left: 170 + i * 540, top: 260, transform: `translateY(${(1 - p) * -500}px) rotate(${(1 - p) * 12 + (i - 1) * 2}deg)` }} /> : null; })}
    {t >= lit && sweep < 1 && <div style={{ position: 'absolute', left: 120 + sweep * 1680, top: 200, width: 14, height: 680, background: C.teal, boxShadow: `0 0 60px 20px rgba(25,195,166,0.6)` }} />}
    <Slam at={a[0]} text="3 KAYNAK" size={120} color={C.gold} style={{ left: 170, top: 90 }} />
  </AbsoluteFill>; };
const S_Flow: React.FC = () => { const { t, T } = useShot(); const k = T('kendi');
  return <AbsoluteFill>
    {['#C8102E', '#6B3FD1', '#0E8F7A'].map((c, i) => <div key={c} style={{ position: 'absolute', left: 140 + i * 0, top: 160 + i * 270, width: 260, height: 200, borderRadius: 24, background: c, fontFamily: D, fontWeight: 900, fontSize: 64, color: '#fff', display: 'grid', placeItems: 'center' }}>{['SGK', 'BES', 'BANKA'][i]}</div>)}
    {Array.from({ length: 24 }, (_, i) => { const p = clamp((t - i * 1.3) / 16); if (p <= 0 || p >= 1) return null; const y0 = 230 + (i % 3) * 270; return <Coin key={i} s={70} style={{ left: 420 + p * 900, top: y0 + (520 - y0) * EASE.cubicInOut(p), transform: `rotate(${p * 360}deg)` }} />; })}
    <BankCard style={{ left: 1250, top: 380, transform: `scale(${t >= k ? 1.12 - 0.1 * r(t, k, 8) : 0.95})`, boxShadow: t >= k ? `0 0 0 8px ${C.gold}, 0 40px 100px rgba(0,0,0,0.55)` : undefined }} />
    <Slam at={k} text="DOĞRUDAN IBAN’INA" size={96} color={C.gold} style={{ left: 980, top: 150 }} />
  </AbsoluteFill>; };
const S_Into: React.FC = () => { const { t, dur } = useShot(); const z = EASE.expoIn(clamp((t - (dur - 16)) / 16));
  return <AbsoluteFill>
    <Center><div style={{ transform: `scale(${1 + z * 9})`, opacity: 1 - z * 0.6 }}><BankCard style={{ position: 'relative' }} /></div></Center>
    <Slam at={2} text="NASIL ÇEKECEĞİNE" size={110} color={C.white} style={{ left: 300, top: 110 }} />
    <Slam at={8} text="GEÇİYORUZ" size={160} color={C.ink} bg={C.gold} style={{ left: 560, top: 820 }} rot={-3} />
  </AbsoluteFill>; };

/* ── gövde çekimleri ─────────────────────────────────────── */
const S_Chapter: React.FC = () => { const { t, T } = useShot(); const s = T('SGK'); const strobe = t < 10 && Math.floor(t / 2) % 2 === 0;
  return <AbsoluteFill style={{ background: strobe ? C.gold : C.bg }}>
    <Slam at={0} text="İLK HAMLE" size={240} color={strobe ? C.ink : C.gold} style={{ left: 170, top: 200 }} />
    {t >= s && <div style={{ position: 'absolute', left: 175, top: 520, width: 1500, fontFamily: D, fontWeight: 850, fontSize: 104, lineHeight: 1, letterSpacing: '-0.03em', color: C.white, clipPath: `inset(0 ${(1 - r(t, s, 12)) * 100}% 0 0)` }}>SGK şahıs ödemelerini kontrol et</div>}
    <div style={{ position: 'absolute', left: 175, top: 760, height: 14, width: 700 * r(t, s + 6, 14), background: C.red }} />
  </AbsoluteFill>; };
const S_Devices: React.FC = () => { const { t, T } = useShot(); const m = T('mobil');
  return <AbsoluteFill>
    <Win w={820} h={520} style={{ left: 170, top: 260, transform: `translateX(${(1 - r(t, 0, 10)) * -400}px)` }}><div style={{ height: 90, background: '#C8102E', display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: U, fontWeight: 800, fontSize: 34, color: '#fff' }}>e-Devlet Kapısı</div></Win>
    <Slam at={m - 6} text="VEYA" size={90} color={C.gold} style={{ left: 1040, top: 460 }} />
    {t >= m && <Phone style={{ left: 1360, top: 160, transform: `translateY(${(1 - r(t, m, 10, 'backOut')) * 600}px) scale(0.95)` }}><div style={{ height: 110, background: '#C8102E', display: 'grid', placeItems: 'center', fontFamily: U, fontWeight: 800, fontSize: 30, color: '#fff' }}>e-Devlet</div></Phone>}
    <Slam at={0} text="TARAYICI" size={80} color={C.white} style={{ left: 170, top: 140 }} />
  </AbsoluteFill>; };

/** odak kamerası: anahtar karelerle (x, y, z) yumuşak geçiş */
const FocusCam: React.FC<{ keys: Array<{ t: number; x: number; y: number; z: number }>; children: React.ReactNode }> = ({ keys, children }) => {
  const { t } = useShot(); let k = keys[0];
  for (let i = 1; i < keys.length; i++) { const a = keys[i - 1], b = keys[i]; const p = EASE.cubicInOut(clamp((t - b.t + 10) / 14)); if (t >= b.t - 10) k = { t: 0, x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, z: a.z + (b.z - a.z) * p }; }
  return <AbsoluteFill style={{ transform: `translate(${960 - k.x * k.z}px, ${540 - k.y * k.z}px) scale(${k.z})`, transformOrigin: '0 0' }}>{children}</AbsoluteFill>;
};
const Badge: React.FC = () => <div style={{ position: 'absolute', left: 1210, top: 958, fontFamily: U, fontWeight: 700, fontSize: 22, letterSpacing: '0.08em', color: C.dim }}>TEMSİLİ EĞİTİM EKRANI</div>;
const typed = (text: string, t: number, a: number, b: number) => text.slice(0, Math.round(clamp((t - a) / Math.max(1, b - a)) * text.length));
const S_Login: React.FC = () => { const { t, T } = useShot(); const a = T('T.C.'), b = T('şifrenle'), g = T('giriş');
  return <AbsoluteFill>
    <FocusCam keys={[{ t: 0, x: 960, y: 540, z: 1 }, { t: a, x: 760, y: 470, z: 1.55 }, { t: b, x: 760, y: 640, z: 1.55 }, { t: g, x: 960, y: 560, z: 1.2 }]}>
      <Win w={1300} h={760} style={{ left: 310, top: 170 }}>
        <div style={{ height: 96, background: '#C8102E', display: 'flex', alignItems: 'center', padding: '0 44px', fontFamily: U, fontWeight: 800, fontSize: 36, color: '#fff' }}>e-Devlet Kapısı · Giriş</div>
        {[['T.C. Kimlik No', '•••••••••••', a], ['e-Devlet Şifresi', '••••••••', b]].map(([l, v, at], i) => (
          <div key={i} style={{ position: 'absolute', left: 120, top: 150 + i * 170, width: 820 }}>
            <div style={{ fontFamily: U, fontWeight: 600, fontSize: 28, color: '#4A5268' }}>{l}</div>
            <div style={{ marginTop: 10, height: 84, borderRadius: 14, border: `4px solid ${t >= (at as number) ? C.blue : '#D5D9E2'}`, display: 'flex', alignItems: 'center', padding: '0 24px', fontFamily: "'IBM Plex Mono', monospace", fontSize: 40, letterSpacing: '0.22em', color: C.ink }}>{typed(v as string, t, at as number, (at as number) + 14)}</div>
          </div>))}
        <div style={{ position: 'absolute', left: 120, top: 520, width: 360, height: 88, borderRadius: 14, background: t >= g ? '#8E0B16' : '#C8102E', display: 'grid', placeItems: 'center', fontFamily: U, fontWeight: 800, fontSize: 34, color: '#fff', transform: `scale(${t >= g && t < g + 5 ? 0.94 : 1})` }}>Giriş Yap</div>
      </Win>
    </FocusCam>
    <Badge /><Sfx at={a} name="key" volume={0.2} /><Sfx at={b} name="key" volume={0.2} /><Sfx at={g} name="click" volume={0.35} /><Sfx at={g + 6} name="success" volume={0.2} />
  </AbsoluteFill>; };
const S_Search: React.FC = () => { const { t, T } = useShot(); const a = T('Şahıs'), y = T('yaz'), s = T('Sosyal'), k = T('tıkla'); const q = 'Şahıs Ödemeleri Sorgulama';
  return <AbsoluteFill>
    <FocusCam keys={[{ t: 0, x: 960, y: 540, z: 1 }, { t: a, x: 900, y: 330, z: 1.6 }, { t: s, x: 900, y: 560, z: 1.35 }, { t: k, x: 900, y: 560, z: 1.6 }]}>
      <Win w={1300} h={760} style={{ left: 310, top: 170 }}>
        <div style={{ height: 96, background: '#C8102E', display: 'flex', alignItems: 'center', padding: '0 44px', fontFamily: U, fontWeight: 800, fontSize: 36, color: '#fff' }}>e-Devlet Kapısı</div>
        <div style={{ position: 'absolute', left: 80, top: 130, width: 1140, height: 96, borderRadius: 48, border: `4px solid ${t >= a ? C.blue : '#D5D9E2'}`, display: 'flex', alignItems: 'center', padding: '0 36px', fontFamily: U, fontWeight: 500, fontSize: 42, color: C.ink }}>⌕&nbsp;&nbsp;{typed(q, t, a, y + 4)}<span style={{ color: C.blue, opacity: Math.floor(t / 8) % 2 }}>|</span></div>
        {t >= s && <div style={{ position: 'absolute', left: 80, top: 290, width: 1140, padding: '30px 36px', borderRadius: 20, background: t >= k ? '#FDE8EA' : '#F3F5FA', border: `4px solid ${t >= k ? '#C8102E' : 'transparent'}`, transform: `translateY(${(1 - r(t, s, 8, 'backOut')) * 40}px)`, opacity: r(t, s, 6) }}>
          <div style={{ fontFamily: U, fontWeight: 800, fontSize: 42, color: C.ink }}>Şahıs Ödemeleri Sorgulama</div>
          <div style={{ marginTop: 8, fontFamily: U, fontSize: 30, color: '#4A5268' }}>Sosyal Güvenlik Kurumu</div>
        </div>}
      </Win>
    </FocusCam>
    <Badge /><Sfx at={a} name="key" volume={0.2} /><Sfx at={s} name="pop" volume={0.25} /><Sfx at={k} name="click" volume={0.35} />
  </AbsoluteFill>; };

/* ── çekim listesi: her biri seslendirmedeki ifadeyle başlar ── */
type Shot = { at: string; C: React.FC; bg?: string; sfx?: SfxName; shake?: boolean; flash?: boolean };
const SHOTS: Shot[] = [
  { at: 'Şu an', C: S_Phone, sfx: 'impact', shake: true },
  { at: 'adına bekleyen', C: S_Vault, sfx: 'whoosh' },
  { at: 'haberin', C: S_Dust, sfx: 'swish' },
  { at: 'zamanaşımına', C: S_Hourglass, bg: '#1A1030', sfx: 'whoosh' },
  { at: 'devlete', C: S_Fly, sfx: 'whoosh' },
  { at: 'paran olabilir', C: S_Paran, sfx: 'impact', shake: true, flash: true },
  { at: 'Üstelik', C: S_Crowd, sfx: 'swish' },
  { at: 'tek bir', C: S_OneWin, sfx: 'whoosh' },
  { at: 'asıl büyük', C: S_Burst, sfx: 'cash', flash: true },
  { at: 'eski banka', C: S_OldBank, sfx: 'whoosh' },
  { at: 'içeride', C: S_Locked, sfx: 'impact', shake: true },
  { at: 'Şimdi üç', C: S_Three, bg: '#0D1530', sfx: 'whoosh' },
  { at: 'bu paraları', C: S_Flow, sfx: 'cash' },
  { at: 'nasıl çekeceğine', C: S_Into, sfx: 'riser' },
  { at: 'İlk hamle', C: S_Chapter, sfx: 'impact', shake: true, flash: true },
  { at: 'Tarayıcıdan', C: S_Devices, sfx: 'whoosh' },
  { at: 'e-Devlet’e T.C.', C: S_Login, sfx: 'swish' },
  { at: 'Üstteki arama', C: S_Search, sfx: 'swish' },
  { at: 'Açılan tabloda', C: () => null },
];
const timedShots = (() => {
  let cur = 0;
  const idx = SHOTS.map((s) => { const i = findPhrase(al.words, s.at, cur); if (i < 0) throw new Error(`çekim ifadesi yok: ${s.at}`); cur = i + 1; return i; });
  return SHOTS.slice(0, -1).map((s, k) => ({ ...s, w0: idx[k], w1: idx[k + 1] - 1, start: k === 0 ? 0 : al.words[idx[k]].start - 0.04, end: al.words[idx[k + 1]].start - 0.04 }));
})();
export const TEMPO_SEC = timedShots[timedShots.length - 1].end + 0.3;
const BODY_FROM = timedShots.findIndex((s) => s.at === 'Tarayıcıdan');

/** çekim kabı: vuruş yakınlaşması + yavaş kayma + sarsıntı + flaş */
const ShotCam: React.FC<{ shot: (typeof timedShots)[number]; k: number; children: React.ReactNode }> = ({ shot, k, children }) => {
  const t = useTick(); const punch = 1 + 0.14 * (1 - EASE.expoOut(clamp(t / 8))); const drift = 1 + t * 0.0012;
  const sh = shot.shake ? Math.max(0, 1 - t / 12) * 22 : 0; const dx = Math.sin(t * 2.7) * sh, dy = Math.cos(t * 3.1) * sh;
  const dirX = k % 2 ? 1 : -1;
  return (
    <AbsoluteFill style={{ background: shot.bg ?? `radial-gradient(ellipse at 50% 45%, ${C.bg2}, ${C.bg} 70%)`, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `translate(${dx + dirX * t * 0.25}px, ${dy}px) scale(${punch * drift})` }}>{children}</AbsoluteFill>
      {shot.flash && t < 4 && <AbsoluteFill style={{ background: '#fff', opacity: 1 - t / 4 }} />}
    </AbsoluteFill>
  );
};

const Caption: React.FC<{ now: number }> = ({ now }) => {
  const cue = buildCues(al.words).find((q) => now >= q.start && now < q.end); if (!cue) return null;
  const ws = al.words.slice(cue.i0, cue.i1 + 1);
  return <div style={{ position: 'absolute', left: 0, right: 0, bottom: 40, display: 'flex', justifyContent: 'center' }}><div style={{ background: 'rgba(5,7,13,0.82)', borderRadius: 12, padding: '10px 26px', fontFamily: U, fontWeight: 700, fontSize: 40, color: C.white }}>
    {ws.map((w, i) => <span key={i} style={{ color: now >= w.start && now < w.end + 0.05 ? C.gold : C.white }}>{w.text}{i < ws.length - 1 ? ' ' : ''}</span>)}</div></div>;
};

export const Tempo: React.FC = () => {
  const { fps } = useVideoConfig(); const now = useCurrentFrame() / fps;
  return (
    <AbsoluteFill lang="tr" style={{ background: C.bg }}>
      {timedShots.map((s, k) => {
        const from = Math.round(s.start * fps); const to = Math.round((k === timedShots.length - 1 ? TEMPO_SEC : s.end) * fps);
        const T = (p: string) => { const i = findPhrase(al.words, p, s.w0, s.w1 + 1); if (i < 0) throw new Error(`[${s.at}] ifade yok: ${p}`); return (al.words[i].start - from / fps) * TICK; };
        return (
          <Sequence key={k} name={s.at} from={from} durationInFrames={Math.max(1, to - from)}>
            <ShotCtx.Provider value={{ T, dur: ((to - from) / fps) * TICK }}>
              <ShotCam shot={s} k={k}><s.C /></ShotCam>
              {s.sfx && <Sfx at={0} name={s.sfx} volume={s.sfx === 'impact' ? 0.4 : s.sfx === 'riser' ? 0.3 : 0.22} />}
            </ShotCtx.Provider>
          </Sequence>
        );
      })}
      {now >= timedShots[BODY_FROM].start && <Caption now={now} />}
      <Audio src={staticFile('voice/VID_001.mp3')} />
    </AbsoluteFill>
  );
};
