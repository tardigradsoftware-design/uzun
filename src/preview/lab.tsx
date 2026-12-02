/** Efekt vitrini (yalnız önizleme): görsel illüzyon hissi veren efekt adayları; her kutu tıklayınca oynar. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { Player } from '@remotion/player';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { loadBrandFonts } from '../themes/fonts';
import { F } from '../tempo/art';
import { BORDER, HARD, INK, MorphCard, RED, YEL } from '../tempo/note';

loadBrandFonts();
const W = 540, H = 540, D = 120;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
const Bg: React.FC<{ children?: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: '#fff', backgroundImage: 'radial-gradient(#E6E8EE 2px, transparent 2.2px)', backgroundSize: '26px 26px' }}>{children}</AbsoluteFill>;
const CardBox: React.FC<{ children?: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <div style={{ position: 'absolute', left: 70, top: 150, width: 400, height: 240, boxSizing: 'border-box', padding: 26, background: '#fff', border: BORDER, borderRadius: 30, boxShadow: HARD, ...style }}>{children}</div>;
const Title: React.FC<{ a: string; b?: string }> = ({ a, b }) => <><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 46, color: INK }}>{a}</div>{b && <div style={{ fontFamily: F.m, fontSize: 22, color: '#8B8E95', marginTop: 8 }}>{b}</div>}</>;

/** 1 · Şekil zinciri morph: daire → kart → hap → kart */
const E1: React.FC = () => { const f = useCurrentFrame(); const step = Math.floor(f / 40); const t = (f % 40);
  return <Bg><MorphCard t={t} at={0} d={18} w={400} h={step % 2 ? 140 : 240} radius={step % 2 ? 70 : 30} from={step % 2 ? 'circle' : 'blob'} style={{ left: 70, top: step % 2 ? 200 : 150 }} pad={26}><Title a={step % 2 ? 'TEK KİLİT' : 'SENİN PARAN'} /></MorphCard></Bg>; };
/** 2 · Sıvı damla geçişi (TIM-81): yapışkan damlalar birleşip yeni sahneyi açar */
const E2: React.FC = () => { const f = useCurrentFrame(); const p = ease((f - 20) / 50);
  return <Bg><CardBox><Title a="ÖNCE" b="eski sahne" /></CardBox>
    <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}><defs><filter id="goo"><feGaussianBlur stdDeviation="14" /><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -12" /></filter><clipPath id="c2"><g filter="url(#goo)">{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={100 + i * 85} cy={270 + Math.sin(i * 2 + f / 6) * 40} r={p * (180 + i * 30)} />)}</g></clipPath></defs>
      <g filter="url(#goo)">{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={100 + i * 85} cy={270 + Math.sin(i * 2 + f / 6) * 40} r={p * (180 + i * 30)} fill={YEL} />)}</g></svg>
    {p > 0.85 && <CardBox style={{ opacity: clamp((p - 0.85) * 7) }}><Title a="SONRA" b="yeni sahne" /></CardBox>}</Bg>; };
/** 3 · Mürekkep yayılması (VFX-99): kart dağınık kenarlı mürekkeple belirir */
const E3: React.FC = () => { const f = useCurrentFrame(); const p = ease(f / 60);
  return <Bg><svg width={0} height={0}><defs><filter id="ink"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="4" /><feDisplacementMap in="SourceGraphic" scale="60" /></filter><mask id="m3"><g filter="url(#ink)"><circle cx="270" cy="270" r={p * 420} fill="#fff" /></g></mask></defs></svg>
    <div style={{ position: 'absolute', inset: 0, mask: 'url(#m3)', WebkitMask: 'url(#m3)' }}><CardBox><Title a="MÜREKKEP" b="kenarlar dağılarak açılır" /></CardBox></div></Bg>; };
/** 4 · Kâğıt katlanma (CMP-63): kart iki yarıdan menteşeyle açılır */
const E4: React.FC = () => { const f = useCurrentFrame(); const p = ease(f / 36);
  const half = (top: boolean) => <div style={{ position: 'absolute', left: 70, top: top ? 150 : 270, width: 400, height: 120, overflow: 'hidden', transformOrigin: top ? '50% 100%' : '50% 0%', transform: `perspective(900px) rotateX(${(top ? 1 : -1) * (1 - p) * 88}deg)` }}><div style={{ position: 'absolute', left: 0, top: top ? 0 : -120, width: 400, height: 240, boxSizing: 'border-box', padding: 26, background: '#fff', border: BORDER, borderRadius: 30 }}><Title a="KATLANAN" b="origami gibi açılır" /></div></div>;
  return <Bg><div style={{ position: 'absolute', left: 84, top: 164, width: 400, height: 240, borderRadius: 30, background: INK, opacity: p }} />{half(true)}{half(false)}</Bg>; };
/** 5 · Jaluzi (CMP-66): kart yatay şeritler hâlinde sırayla belirir */
const E5: React.FC = () => { const f = useCurrentFrame(); const n = 8;
  return <Bg>{Array.from({ length: n }, (_, i) => { const p = ease((f - i * 3) / 14); return <div key={i} style={{ position: 'absolute', left: 70, top: 150 + i * 30, width: 400, height: 30, overflow: 'hidden', transform: `scaleY(${p})` }}><div style={{ position: 'absolute', left: 0, top: -i * 30 }}><div style={{ width: 400, height: 240, boxSizing: 'border-box', padding: 26, background: '#fff', border: BORDER, borderRadius: 30 }}><Title a="JALUZİ" b="şerit şerit açılır" /></div></div></div>; })}</Bg>; };
/** 6 · Sonsuz yakınlaşma (Droste): kart kendi içindeki karta dalar, döngü */
const E6: React.FC = () => { const f = useCurrentFrame(); const z = Math.pow(2.6, (f % 40) / 40);
  return <Bg>{[0, 1, 2, 3].map((k) => { const s = z / Math.pow(2.6, k); if (s < 0.06) return null; return <div key={k} style={{ position: 'absolute', left: 270 - 200 * s, top: 270 - 130 * s, width: 400 * s, height: 260 * s, boxSizing: 'border-box', background: k % 2 ? YEL : '#fff', border: `${Math.max(2, 7 * s)}px solid ${INK}`, borderRadius: 30 * s, display: 'grid', placeItems: 'center', opacity: s > 2.4 ? Math.max(0, 1 - (s - 2.4) * 2) : 1 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 40 * s, color: INK, transform: `translateY(${-70 * s}px)` }}>DOSYA</div></div>; })}</Bg>; };
/** 7 · El çizimi titreşimi (VFX-86 Doodle Boil): çizgiler 3 karede bir hafif değişir, canlı kalem hissi */
const E7: React.FC = () => { const f = useCurrentFrame(); const seed = Math.floor(f / 3) % 6;
  return <Bg><svg width={W} height={H}><defs><filter id={`b${seed}`}><feTurbulence type="turbulence" baseFrequency="0.03" numOctaves="2" seed={seed} /><feDisplacementMap in="SourceGraphic" scale="6" /></filter></defs>
    <g filter={`url(#b${seed})`} fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"><rect x="90" y="150" width="360" height="230" rx="28" fill="#fff" /><path d="M140 300 L200 250 L250 290 L330 210 L400 240" stroke={RED} /><circle cx="160" cy="205" r="22" fill={YEL} /></g></svg></Bg>; };
/** 8 · Hayalet iz (TIM-83): hareket eden etiket arkasında yankı bırakır */
const E8: React.FC = () => { const f = useCurrentFrame(); const x = (u: number) => 60 + (Math.sin(u / 14) * 0.5 + 0.5) * 260;
  return <Bg>{[6, 4, 2, 0].map((k) => <div key={k} style={{ position: 'absolute', left: x(f - k * 3), top: 230, padding: '14px 26px', background: RED, border: BORDER, borderRadius: 18, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff', opacity: k ? 0.18 + (6 - k) * 0.08 : 1, boxShadow: k ? 'none' : `8px 8px 0 ${INK}` }}>HIZLI</div>)}</Bg>; };
/** 9 · Ezil-uza yazı (TYP-55): kelime zıplayıp yere çarpınca ezilir */
const E9: React.FC = () => { const f = useCurrentFrame(); const u = (f % 40) / 40; const y = Math.abs(Math.sin(u * Math.PI)) * -160; const hit = u < 0.08 || u > 0.92; 
  return <Bg><div style={{ position: 'absolute', left: 0, right: 0, top: 300 + y, textAlign: 'center', transformOrigin: '50% 100%', transform: `scale(${hit ? 1.25 : 0.92}, ${hit ? 0.72 : 1.1})`, fontFamily: F.d, fontWeight: 900, fontSize: 96, color: INK }}>ZIPLA</div><div style={{ position: 'absolute', left: 150, right: 150, top: 410, height: 8, borderRadius: 4, background: INK, opacity: 0.15 }} /></Bg>; };
/** 10 · Yarım ton dağılma (VFX-88): kart noktalara bölünüp kaybolur, tersine birleşir */
const E10: React.FC = () => { const f = useCurrentFrame(); const p = Math.abs(Math.sin((f / D) * Math.PI));
  return <Bg>{Array.from({ length: 12 * 8 }, (_, i) => { const cx = 82 + (i % 12) * 34, cy = 162 + Math.floor(i / 12) * 30; const d = Math.hypot(cx - 270, cy - 270) / 300; const q = clamp(p * 1.6 - d * 0.6); return <div key={i} style={{ position: 'absolute', left: cx - 15, top: cy - 15, width: 30, height: 30, borderRadius: 99 * q, background: i % 7 === 0 ? RED : INK, transform: `scale(${1 - q * 0.75}) translate(${(cx - 270) * q * 0.4}px, ${(cy - 270) * q * 0.4}px)`, opacity: 1 - q * 0.3 }} />; })}</Bg>; };

const ITEMS: Array<[string, string, React.FC]> = [
  ['1', 'Şekil zinciri morph', E1], ['2', 'Sıvı damla geçişi', E2], ['3', 'Mürekkep yayılması', E3], ['4', 'Kâğıt katlanma', E4], ['5', 'Jaluzi açılışı', E5],
  ['6', 'Sonsuz yakınlaşma', E6], ['7', 'El çizimi titreşimi', E7], ['8', 'Hayalet iz', E8], ['9', 'Ezil-uza yazı', E9], ['10', 'Yarım ton dağılma', E10],
];
const App: React.FC = () => <div style={{ maxWidth: 1100, margin: '0 auto', padding: 12, fontFamily: 'system-ui, sans-serif' }}>
  <b style={{ fontSize: 18 }}>Efekt vitrini</b><p style={{ fontSize: 13, color: '#667', marginTop: 4 }}>Kutuya dokun, oynasın. Beğendiklerinin numarasını yaz.</p>
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: 14 }}>
    {ITEMS.map(([n, name, C]) => <div key={n}><div style={{ fontWeight: 700, fontSize: 15, margin: '6px 0' }}>{n} · {name}</div>
      <Player component={C} durationInFrames={D} fps={30} compositionWidth={W} compositionHeight={H} loop clickToPlay controls acknowledgeRemotionLicense style={{ width: '100%', aspectRatio: '1', borderRadius: 12, overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.12)' }} /></div>)}
  </div></div>;
createRoot(document.getElementById('root')!).render(<App />);
