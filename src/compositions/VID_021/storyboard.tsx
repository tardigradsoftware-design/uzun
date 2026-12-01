/** VID_021 · Sahte ihtiyaç tahliyesi — TBK 355 bir yıllık kira tazminatı. Yüksek tempo + efekt kataloğu (kodlar yorumda). */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, Building, C, Doc, F, House, Lock, Person, Phone, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, midCta } from '../../tempo/kits';
import { Flash, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';
import { CalFlip, Caret, Cascade, Freeze, Glitch, Halftone, Holo, InkReveal, LightLeak, Loupe, Nodes, Odometer, Orbit, Polaroid, Ring, Scramble, Scrubber, SplitFlap, StrikeReplace, Typing, Whip, WordSpot, crash, dutch, torn } from '../../tempo/fx2';

export const META: TempoMeta = {
  id: 'VID_021',
  title: 'Sahte İhtiyaç Tahliyesinde 1 Yıllık Kira Tazminatı Nasıl Alınır? (TBK 355 Rehberi)',
  category: 'Kira hukuku · Tahliye',
  speed: { hookEnd: 'alamazsın', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'SAHTE İHTİYAÇ', lines: [{ text: 'SENİ ÇIKARDI' }, { text: 'BAŞKASINA KİRALADI', tone: 'red' }, { text: '1 YIL KİRA AL', tone: 'gold' }], badge: 'TBK 355', coins: true },
  endAt: 'Ekrandaki videoda',
};

/* ── bu videoya özel çizimler ── */
const Boxes: React.FC<{ t: number; style?: React.CSSProperties }> = ({ t, style }) => (
  <div style={{ position: 'absolute', width: 300, height: 260, ...style }}>{[[0, 120, 150], [140, 130, 140], [60, 0, 130]].map(([x, y, s], i) => <div key={i} style={{ position: 'absolute', left: x, top: y, width: s, height: s * 0.85, borderRadius: 10, background: '#D9A45A', boxShadow: 'inset -12px 0 0 rgba(0,0,0,0.08)', transform: `rotate(${Math.sin(t / 5 + i) * 3}deg)` }}><div style={{ position: 'absolute', left: '44%', top: 0, width: '12%', height: '100%', background: '#F4E1B5' }} /></div>)}</div>
);
const Key: React.FC<{ s?: number; color?: string }> = ({ s = 1, color = C.gold }) => (
  <svg width={240 * s} height={110 * s} viewBox="0 0 240 110"><circle cx="50" cy="55" r="42" fill="none" stroke={color} strokeWidth="18" /><rect x="88" y="46" width="146" height="18" rx="8" fill={color} /><rect x="190" y="60" width="16" height="34" rx="4" fill={color} /><rect x="214" y="60" width="16" height="26" rx="4" fill={color} /></svg>
);
const Gavel: React.FC<{ hit: number; style?: React.CSSProperties }> = ({ hit, style }) => (
  <svg data-free width="320" height="240" viewBox="0 0 130 100" style={{ position: 'absolute', transform: `rotate(${-40 + hit * 40}deg)`, transformOrigin: '100% 100%', ...style }}><rect x="10" y="10" width="70" height="34" rx="8" fill="#8A5A12" /><rect x="70" y="20" width="56" height="12" rx="6" fill="#8A5A12" /></svg>
);
const Listing: React.FC<{ price?: string; style?: React.CSSProperties }> = ({ price = '30.000 TL / ay', style }) => (
  <div style={{ position: 'absolute', width: 520, borderRadius: 18, background: '#fff', boxShadow: '0 16px 40px rgba(15,23,42,0.16)', overflow: 'hidden', ...style }}>
    <div style={{ height: 230, background: 'linear-gradient(160deg,#BFD3F2,#E5ECFF)', position: 'relative' }}><House style={{ left: 120, top: 10, transform: 'scale(0.55)', transformOrigin: '0 0' }} /></div>
    <div style={{ padding: 22 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink }}>{price}</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 24, color: C.dim }}>Kiralık daire · Eski adresin (temsilî)</div><div style={{ marginTop: 8, fontFamily: F.m, fontSize: 22, color: C.dim }}>İlan tarihi: ••.••.2025</div></div>
  </div>
);
const Meter: React.FC<{ t: number; kind: 'elk' | 'su' }> = ({ t, kind }) => (
  <div style={{ width: 240, height: 300, borderRadius: 24, background: '#fff', border: `8px solid ${kind === 'elk' ? C.gold : C.blue}`, display: 'grid', placeItems: 'center', boxShadow: '0 16px 40px rgba(15,23,42,0.16)' }}>
    {kind === 'elk' ? <svg width="90" height="130" viewBox="0 0 70 100"><path d="M40 0 L6 56 L32 56 L22 100 L64 36 L38 36 Z" fill={C.gold} /></svg> : <svg width="90" height="130" viewBox="0 0 70 100"><path d="M35 5 Q60 45 60 65 A25 25 0 0 1 10 65 Q10 45 35 5 Z" fill={C.blue} /></svg>}
    <div style={{ fontFamily: F.m, fontWeight: 700, fontSize: 34, color: C.ink }}>{String(Math.floor(t * 7) % 100000).padStart(5, '0')}</div>
  </div>
);
const Card: React.FC<{ s?: number; style?: React.CSSProperties }> = ({ s = 0.55, style }) => <div style={{ position: 'absolute', transform: `scale(${s})`, transformOrigin: '0 0', ...style }}><BankCard glow style={{ position: 'relative' }} /></div>;

/* ════════ GİRİŞ (1.3x · ~1 sn kesmeler) ════════ */
const SaysIt: React.FC = () => { const { t } = useShot(); // UI-30 Chat Bubble Typing + CAM-06 Parallax
  return <AbsoluteFill>
    <Bob amp={3} speed={0.6} style={{ left: 1100, top: 260 }}><House style={{ position: 'relative', transform: 'scale(0.9)', transformOrigin: '0 0' }} /></Bob>
    <Bob amp={8} speed={1.4} style={{ left: 300, top: 470 }}><Person s={1.6} color="#5E6A94" style={{ position: 'relative' }} /></Bob>
    <div style={{ position: 'absolute', left: 520, top: 260 }}><Typing t={t} at={1} text="“Kendim oturacağım.”" size={56} /></div>
    <Sfx at={1} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const Evicted: React.FC = () => { const { t } = useShot(); const c = crash(t); // CAM-14 Crash Zoom + Shake
  return <AbsoluteFill style={{ transform: `translateX(${c.x}px) scale(${c.s})` }}>
    <div style={{ position: 'absolute', left: 1100, top: 250, width: 340, height: 520, background: '#2A3352', borderRadius: '20px 20px 0 0' }} />
    <div style={{ position: 'absolute', left: 1100, top: 250, width: 340, height: 520, background: '#8A5A12', transformOrigin: '0 50%', transform: `perspective(900px) rotateY(${-70 * (1 - r(t, 4, 5, 'cubicIn'))}deg)`, borderRadius: '20px 20px 0 0' }} />
    <Person s={1.5} style={{ left: 640, top: 520 }} />
    <Boxes t={t} style={{ left: 300, top: 560 }} />
    <Pop3 t={t} at={2} text="ÇIKARILDIN" size={130} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={8} name="impact" volume={0.5} />
  </AbsoluteFill>; };
const Double: React.FC = () => { const { t } = useShot(); // TYP-56 Split-Flap Board
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 300, top: 300, padding: 40, borderRadius: 28, background: '#2A3352' }}><div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#AEB8CC', marginBottom: 20 }}>AYLIK KİRA · temsilî</div><SplitFlap t={t} at={3} from="15.000 TL" to="30.000 TL" size={110} style={{ position: 'relative' }} /></div>
    <Pop3 t={t} at={14} text="2 KATI" size={150} color={C.red} style={{ left: 1420, top: 360 }} />
    <Sfx at={3} name="key" volume={0.35} /><Sfx at={14} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const NewTenant: React.FC = () => { const { t } = useShot(); // VFX-93 Glitch Slice
  return <AbsoluteFill>
    <Glitch t={t} at={6} d={10}><AbsoluteFill><House style={{ left: 640, top: 220 }}><Person s={1} color={C.hi} style={{ left: 130, top: 30 }} /></House></AbsoluteFill></Glitch>
    <Pop3 t={t} at={6} text="BAŞKASINA KİRALADI" size={96} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={6} name="alert" volume={0.4} />
  </AbsoluteFill>; };
const Tbk: React.FC = () => { const { t } = useShot(); const d = dutch(t, 0, -6); // CAM-11 Dutch + VFX-100 Holo
  return <AbsoluteFill style={{ transform: `rotate(${d}deg)` }}>
    <Spring at={0} style={{ left: 660, top: 220 }}><div style={{ position: 'relative', width: 600, height: 640, borderRadius: 24, background: '#1F3FA8', display: 'grid', placeItems: 'center', boxShadow: '0 30px 80px rgba(15,23,42,0.3)' }}><div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, color: '#fff' }}><div style={{ fontSize: 56 }}>BORÇLAR KANUNU</div><div style={{ fontSize: 200, color: C.gold }}>355</div></div><Holo t={t} w={600} h={640} r={24} /></div></Spring>
    <Sfx at={0} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const TwelveMonths: React.FC = () => { const { t } = useShot(); // DAT-43 Calendar Page Flip
  return <AbsoluteFill>
    <CalFlip t={t} at={0} labels={['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']} every={1.4} head="AY" style={{ left: 300, top: 300 }} />
    <Pop3 t={t} at={4} text="1 YILLIK KİRA" size={120} color={C.hi} style={{ left: 800, top: 420 }} />
    <Sfx at={0} name="paper" volume={0.3} />
  </AbsoluteFill>; };
const CashOdo: React.FC = () => { const { t } = useShot(); // DAT-32 Odometer + Flock
  return <AbsoluteFill>
    <Odometer t={t} at={0} value={180000} size={170} color={C.green} suffix="TL" style={{ left: 300, top: 360 }} />
    <div style={{ position: 'absolute', left: 300, top: 580, fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>12 × aylık kira · temsilî</div>
    <Flock t={t} at={4} from={[1700, 200]} to={[900, 470]} n={8} kind="note" every={1} dur={14} arc={160} />
    <Sfx at={4} name="cash" volume={0.4} />
  </AbsoluteFill>; };
const Stop: React.FC = () => { const { t } = useShot(); // TIM-76 Freeze Frame
  return <Freeze t={t} at={2} label="AMA DUR">
    <AbsoluteFill><Person s={1.4} style={{ left: 640, top: 520 }} /><Boxes t={0} style={{ left: 900, top: 600 }} /><House style={{ left: 1200, top: 300, transform: 'scale(0.8)', transformOrigin: '0 0' }} /></AbsoluteFill>
  </Freeze>; };
const OneCondition: React.FC = () => { const { t } = useShot(); // UI rings + Key
  return <AbsoluteFill>
    <Rings t={t} x={960} y={520} color={C.red} max={300} n={3} />
    <Spring at={0} style={{ left: 840, top: 460 }}><Key s={1.2} color={C.red} /></Spring>
    <Pop3 t={t} at={3} text="TEK ÖN ŞART" size={120} color={C.red} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const ZeroPay: React.FC = () => { const { t } = useShot(); // TYP-53 Strikethrough & Replace
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, 10)}px)` }}>
    <StrikeReplace t={t} at={4} from="180.000 TL TAZMİNAT" to="0 TL" size={110} style={{ left: 200, top: 360 }} />
    <Burst t={t} at={12} x={400} y={620} n={14} colors={[C.red, '#9AA6C0']} />
    <Sfx at={4} name="swish" volume={0.3} /><Sfx at={12} name="impact" volume={0.45} />
  </AbsoluteFill>; };

/* ════════ GÖVDE (yüksek tempo · ~2 sn) ════════ */
const DecisionLoupe: React.FC = () => { const { t } = useShot(); const hit = r(t, 0, 6, 'cubicIn'); // CMP-68 Magnifying Loupe
  const doc = <div style={{ width: 760, padding: 40, borderRadius: 16, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.18)' }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink }}>YARGITAY KARARI</div>{['…', 'Tahliye, kiraya verenin', 'yazılı bildirimi üzerine', 'gerçekleşmiş olmalıdır.', '…'].map((x, i) => <div key={i} style={{ marginTop: 14, fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.fg }}>{x}</div>)}</div>;
  return <AbsoluteFill>
    <Gavel hit={hit} style={{ left: 120, top: 120 + hit * 60 }} />
    <div style={{ position: 'absolute', left: 560, top: 260 }}>{doc}</div>
    {t >= 6 && <Loupe x={960 + Math.sin(t / 10) * 60} y={520} r={150} zoom={1.8} ox={560} oy={260}>{doc}</Loupe>}
    <Sfx at={6} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const NotByPhone: React.FC = () => { const { t } = useShot(); // TYP-53 + phone
  return <AbsoluteFill>
    <Bob amp={6} style={{ left: 200, top: 200 }}><Phone head="Ev sahibi" style={{ position: 'relative', transform: `scale(0.75) rotate(${Math.sin(t * 2) * 3}deg)`, transformOrigin: '0 0' }}><div style={{ margin: 22, padding: 18, borderRadius: 14, background: '#F6F7FB', fontFamily: F.u, fontWeight: 800, fontSize: 26 }}>“Telefonda anlaştık ya…”</div></Phone></Bob>
    <StrikeReplace t={t} at={4} from="SÖZLÜ RIZA" to="YAZILI BİLDİRİM" size={100} style={{ left: 760, top: 360 }} />
  </AbsoluteFill>; };
const DOCS: Array<[string, string]> = [['NOTER İHTARNAMESİ', '#E5ECFF'], ['ARABULUCULUK TUTANAĞI', '#F3E9FF'], ['TAHLİYE PROTOKOLÜ', '#DDF6EE'], ['MAHKEME KARARI', '#FFF1CC']];
const Board: React.FC<{ n: number }> = ({ n }) => { const { t } = useShot(); // CMP-67 Polaroid Scatter (her kesmede biri eklenir)
  return <AbsoluteFill>
    <Halftone opacity={0.05} />
    {DOCS.slice(0, n).map(([l, c], i) => { const fresh = i === n - 1; return <div key={l} style={{ position: 'absolute', left: 180 + i * 400, top: 300 + (i % 2) * 60, transform: `scale(${fresh ? Math.max(0, sp(t, 0, 12)) : 1})` }}><Polaroid label={l} color={c} rot={[-6, 4, -3, 6][i]} w={340}><Doc title="" style={{ position: 'relative', transform: 'scale(0.55)' }} /></Polaroid></div>; })}
    <Sfx at={0} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const Board1: React.FC = () => <Board n={1} />; const Board2: React.FC = () => <Board n={2} />; const Board3: React.FC = () => <Board n={3} />; const Board4: React.FC = () => <Board n={4} />;
const AskWritten: React.FC = () => { const { t, T } = useShot(); const n = T('noterden'); // UI-25 toggles
  return <AbsoluteFill>
    <Whip dir={1}><AbsoluteFill>
      <Spring at={n} style={{ left: 300, top: 320 }}><div style={{ width: 520, height: 320, borderRadius: 18, background: '#fff', border: '6px solid #2A3352', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.purple }}>NOTER</div></Spring>
      <Spring at={n + 4} style={{ left: 1000, top: 320 }}><div style={{ width: 520, height: 320, borderRadius: 18, background: '#fff', border: '6px solid #2A3352', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.blue }}>YAZILI</div></Spring>
      <Pop3 t={t} at={2} text="YAZILI İSTE" size={120} color={C.hi} style={{ left: 170, top: 100 }} />
    </AbsoluteFill></Whip>
    <Sfx at={0} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const KeyHandover: React.FC = () => { const { t, T } = useShot(); const i = T('İhtiyaç bildirimi'); // TYP-58 Typewriter + UI-28 Highlighter
  return <AbsoluteFill>
    <Bob amp={6} style={{ left: 160, top: 320 }}><Key s={1.1} /></Bob>
    <Spring at={0} style={{ left: 560, top: 220 }}><div style={{ width: 1160, padding: 44, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.18)', clipPath: torn() }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 46, color: C.ink }}>ANAHTAR TESLİM TUTANAĞI</div>
      <div style={{ marginTop: 30, padding: '14px 18px', borderRadius: 10, fontFamily: F.u, fontWeight: 800, fontSize: 44, lineHeight: 1.3, color: C.fg, background: `linear-gradient(90deg, rgba(255,197,61,0.55) ${r(t, i + 24, 14) * 100}%, transparent 0)` }}><Caret t={t} at={i} end={i + 22} text="“İhtiyaç bildirimi üzerine tahliye edilmiştir.”" /></div>
      <div style={{ height: 80 }} />
    </div></Spring>
    <Sfx at={i} name="key" volume={0.3} />
  </AbsoluteFill>; };
const ThreeYears: React.FC = () => { const { t } = useShot(); const p = r(t, 2, 30, 'linear'); // DAT-34 Timeline Scrubber
  return <AbsoluteFill>
    <Pop3 t={t} at={0} text="3 YIL KİRALAMA YASAĞI" size={96} color={C.red} style={{ left: 170, top: 100 }} />
    <Scrubber p={p} w={1400} marks={[{ at: 0, label: 'ÇIKIŞ', color: C.ink }, { at: 0.333, label: '1. YIL' }, { at: 0.666, label: '2. YIL' }, { at: 1, label: '3. YIL', color: C.green }]} style={{ left: 260, top: 420 }} />
    <Bob amp={6} style={{ left: 260 + 1400 * p - 100, top: 640 }}><Lock s={0.7} style={{ position: 'relative' }} /></Bob>
  </AbsoluteFill>; };
const NoReason: React.FC = () => { const { t } = useShot(); // TYP-59 Stamp + CAM-08 micro shake
  return <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 1.7) * 2}px, ${Math.cos(t * 2.1) * 2}px)` }}>
    <House style={{ left: 300, top: 280 }} />
    <Spring at={2} style={{ left: 420, top: 220 }}><Lock s={0.9} style={{ position: 'relative' }} /></Spring>
    <Stamp t={t} at={6} text="BAŞKASINA KİRALAYAMAZ" size={58} style={{ left: 700, top: 460 }} />
    <Sfx at={6} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const Excuses: React.FC = () => { const { t, T } = useShot(); const a = [T('oğlum'), T('ekonomik'), T('kime')]; // UI-30 Typing cascade
  return <AbsoluteFill>
    <Bob amp={4} style={{ left: 150, top: 380 }}><Person s={1.3} color="#5E6A94" style={{ position: 'relative' }} /></Bob>
    {['“Oğlum vazgeçti.”', '“Ekonomik şartlar değişti.”', '“Evimi kime istersem kiralarım!”'].map((x, i) => <div key={x} style={{ position: 'absolute', left: 420 + i * 120, top: 200 + i * 200 }}><Typing t={t} at={a[i] - 6} text={x} size={46} w={900} /></div>)}
    {a.map((x, i) => <Sfx key={i} at={x} name="notify" volume={0.25} />)}
  </AbsoluteFill>; };
const NetAnswer: React.FC = () => { const { t, T } = useShot(); const e = T('zorundasınız'); const ans = 'İhtiyaç gerekçesiyle çıkarıldığım için üç yıl kiralama yasağı vardır, haklı sebep yoksa bir yıllık kira tazminatı ödemek zorundasınız.'; // TYP-60 Word Spotlight
  return <AbsoluteFill>
    <Spring at={0} d={12} origin="0% 0%" style={{ left: 200, top: 220 }}><div style={{ width: 1300, padding: '40px 50px', borderRadius: 28, background: '#fff', borderLeft: `16px solid ${C.green}`, boxShadow: '0 30px 80px rgba(15,23,42,0.18)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 16, fontFamily: F.u, fontWeight: 800, fontSize: 52, lineHeight: 1.3 }}><WordSpot t={t} at={0} end={e + 4} text={ans} /></div>
    </div></Spring>
    <Stamp t={t} at={e} text="1 YIL KİRA" color={C.green} size={64} style={{ left: 1260, top: 780 }} />
    <Sfx at={e} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const ToEvidence: React.FC = () => { const { t } = useShot(); // VFX-99 Ink Bleed Mask
  return <AbsoluteFill>
    <InkReveal t={t} at={2} d={18}><AbsoluteFill style={{ background: '#FFF6D8' }}>
      {[[300, 300, -6], [760, 260, 5], [1200, 320, -3]].map(([x, y, rr], i) => <div key={i} style={{ position: 'absolute', left: x, top: y }}><Polaroid label={['İLAN', 'ZİL', 'TANIK'][i]} rot={rr} w={300} /></div>)}
      <svg data-free width="1920" height="1080" style={{ position: 'absolute' }}><path d="M450 500 L910 470 L1350 520" stroke={C.red} strokeWidth="6" fill="none" /></svg>
    </AbsoluteFill></InkReveal>
    <Pop3 t={t} at={6} text="ÇÜRÜTÜLEMEZ DELİL" size={96} color={C.red} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const ListingScroll: React.FC = () => { const { t } = useShot(); const sc = r(t, 2, 24, 'cubicInOut') * 520; // UI-24 Web Scroll
  return <AbsoluteFill>
    <Win w={1200} h={720} style={{ left: 360, top: 170 }}>
      <div style={{ height: 70, background: C.hi, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: '#fff' }}>İlan sitesi · Kiralık (temsilî)</div>
      <div style={{ position: 'relative', height: 610, overflow: 'hidden' }}><div data-free style={{ transform: `translateY(${-sc}px)`, padding: 30, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>{Array.from({ length: 6 }, (_, i) => <div key={i} style={{ height: 300, borderRadius: 16, background: i === 4 ? '#FFF1CC' : '#F6F7FB', border: i === 4 ? `6px solid ${C.red}` : 'none', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 34, color: i === 4 ? C.red : '#9AA6C0' }}>{i === 4 ? 'ESKİ EVİN!' : 'İlan'}</div>)}</div></div>
    </Win>
    <Sfx at={2} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const ListingLoupe: React.FC = () => { const { t, T } = useShot(); const a = T('adres'); const f = T('fiyat'); const g = T('ekran görüntüsünü'); // CMP-68 + flash
  const card = <Listing />;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 300, top: 220 }}>{card}</div>
    <Loupe x={t < a ? 470 : t < f ? 560 : 520} y={t < f ? 620 : 600} r={140} zoom={2} ox={300} oy={220}>{card}</Loupe>
    {[['TARİH ✓', 0], ['ADRES ✓', a], ['FİYAT ✓', f]].map(([l, at], i) => t < (at as number) ? null : <Spring key={l as string} at={at as number} style={{ left: 1180, top: 300 + i * 130 }}><div style={{ padding: '16px 30px', borderRadius: 14, background: C.hi, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#fff' }}>{l}</div></Spring>)}
    <Flash t={t} at={g} />
    <Sfx at={g} name="click" volume={0.45} />
  </AbsoluteFill>; };
const ETespit: React.FC = () => { const { t } = useShot(); // VFX-100 Holo + TYP-59
  return <AbsoluteFill>
    <Orbit style={{ left: 700, top: 240 }}><div style={{ position: 'relative' }}><Doc title="NOTER e-TESPİT" style={{ position: 'relative', transform: 'scale(1.3)', transformOrigin: '0 0' }} /><Holo t={t} w={416} h={546} r={14} /></div></Orbit>
    <Stamp t={t} at={6} text="RESMİ KAYIT" color={C.green} size={60} style={{ left: 740, top: 700 }} />
    <Sfx at={6} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const Doorbell: React.FC = () => { const { t } = useShot(); // CMP-67 + flash
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 640, top: 200 }}><Polaroid label="APARTMAN ZİLİ" color="#E5ECFF" rot={-4} w={520}><div style={{ width: 200, height: 300, borderRadius: 16, background: '#2A3352', padding: 20 }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ marginTop: 14, height: 44, borderRadius: 8, background: i === 2 ? C.gold : '#5E6A94', fontFamily: F.m, fontSize: 18, color: C.ink, display: 'grid', placeItems: 'center' }}>{i === 2 ? 'YENİ İSİM' : ''}</div>)}</div></Polaroid></Spring>
    <Flash t={t} at={2} />
    <Sfx at={2} name="click" volume={0.45} />
  </AbsoluteFill>; };
const Witnesses: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    {['KAPICI', 'KOMŞU'].map((l, i) => <Spring key={l} at={i * 4} style={{ left: 420 + i * 640, top: 380 }}><div style={{ textAlign: 'center' }}><Person s={1.4} color={[C.purple, C.teal][i]} style={{ position: 'relative', margin: '0 auto' }} /><div style={{ marginTop: 20, padding: '10px 24px', borderRadius: 999, background: [C.purple, C.teal][i], fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>{l} TANIKLIĞI</div></div></Spring>)}
    <Sfx at={0} name="pop" volume={0.3} /><Sfx at={4} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const Utilities: React.FC = () => { const { t, T } = useShot(); const k = T('kesin'); // DAT-36 Node Network
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 260, top: 300 }}><Meter t={t} kind="elk" /></div>
    <div style={{ position: 'absolute', left: 580, top: 300 }}><Meter t={t} kind="su" /></div>
    <Nodes t={t} at={6} pts={[{ x: 1100, y: 300, label: 'ABONELİK', color: C.blue }, { x: 1400, y: 560, label: 'MAHKEME', color: '#2A3352' }, { x: 1100, y: 800, label: 'YENİ KİRACI', color: C.red }]} links={[[0, 1], [2, 1]]} />
    {t >= k && <Spring at={k} style={{ left: 1500, top: 260 }}><Shield s={0.8} style={{ position: 'relative' }} /></Spring>}
    <Pop3 t={t} at={k} text="KESİN İSPAT" size={96} color={C.green} style={{ left: 260, top: 120 }} />
  </AbsoluteFill>; };
const Mediation: React.FC = () => { const { t } = useShot(); // Flock docs → building
  return <AbsoluteFill>
    <Bob amp={4} style={{ left: 1200, top: 260 }}><Building label="ARABULUCULUK" color={C.purple} style={{ position: 'relative' }} /></Bob>
    <Flock t={t} at={2} from={[300, 700]} to={[1400, 420]} n={4} kind="note" node={<div style={{ width: 90, height: 116, borderRadius: 10, background: '#fff', border: '4px solid #2A3352' }} />} every={2} dur={14} arc={240} />
    <Spring at={10} style={{ left: 1180, top: 720 }}><div style={{ padding: '18px 34px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 52, color: '#fff' }}>ÜCRETSİZ</div></Spring>
    <Sfx at={2} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const Claim355: React.FC = () => { const { t } = useShot(); // TYP-51 Scramble decode
  return <AbsoluteFill>
    <Scramble t={t} at={0} text="TBK 355 TAZMİNAT TALEBİ" size={96} color={C.ink} style={{ left: 220, top: 440 }} d={14} />
    <LightLeak t={t} at={10} />
  </AbsoluteFill>; };
const TornCard: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta'); const tear = r(t, k - 6, 10, 'cubicIn'); // CMP-69 Torn Paper
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 480, top: 300, width: 960, height: 200, background: '#E8B970', clipPath: torn(), transform: `translateY(${-tear * 120}px) rotate(${-tear * 8}deg)`, opacity: 1 - tear }} />
    {t >= k && <Spring at={k} d={16} style={{ left: 480, top: 300 }}><div style={{ width: 960, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)', position: 'relative' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>TBK 355 KARTI</div>
      {['Yazılı bildirimle tahliye', '3 yıl kiralama yasağı', 'İlan + e-Tespit + tanık + abonelik'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 36, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 3, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
      <Shine t={t} at={k + 20} w={960} h={380} r={28} />
    </div></Spring>}
    <Sfx at={k - 6} name="paper" volume={0.35} />
  </AbsoluteFill>; };
const OrderTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="FAİZİYLE NASIL?" size={110} color={C.hi} style={{ left: 140, top: 170 }} />
    <Gavel hit={Math.abs(Math.sin(t / 6))} style={{ left: 220, top: 400 }} />
    {t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.hi }}>SIRALAMA</div></Spring>}
  </AbsoluteFill>; };
const Order: React.FC = () => { const { t } = useShot(); // DAT-36 sıra ağı
  return <AbsoluteFill>
    <Nodes t={t} at={2} step={5} pts={[{ x: 380, y: 520, label: 'DELİLLER', color: C.blue }, { x: 960, y: 360, label: 'ARABULUCU', color: C.purple }, { x: 1540, y: 520, label: 'MAHKEME', color: '#2A3352' }]} links={[[0, 1], [1, 2]]} />
    <Pop3 t={t} at={14} text="HANGİ SIRAYLA?" size={96} color={C.hi} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const NoDeal: React.FC = () => { const { t } = useShot(); const gap = r(t, 4, 8, 'backOut'); // CAM-11 + split
  return <AbsoluteFill style={{ transform: `rotate(${dutch(t, 8, 5)}deg)` }}>
    <Person s={1.3} style={{ left: 640 - gap * 120, top: 480 }} /><Person s={1.3} color="#5E6A94" style={{ left: 1100 + gap * 120, top: 480 }} />
    {t >= 8 && <div style={{ position: 'absolute', left: 860, top: 360, fontFamily: F.d, fontWeight: 900, fontSize: 160, color: C.red, transform: `scale(${Math.max(0, sp(t, 8, 10))})` }}>✕</div>}
    <Pop3 t={t} at={8} text="ANLAŞMA YOK" size={100} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={8} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const Court: React.FC = () => { const { t } = useShot(); const hit = r(t, 4, 6, 'cubicIn'); const c = crash(t, 0); // CAM-14
  return <AbsoluteFill style={{ transform: `translateX(${c.x + jolt(t, 10)}px) scale(${c.s})` }}>
    <Building label="SULH HUKUK" color="#2A3352" style={{ left: 300, top: 300 }} />
    <Gavel hit={hit} style={{ left: 980, top: 240 + hit * 80 }} />
    <div style={{ position: 'absolute', left: 960, top: 560, width: 440, height: 34, borderRadius: 10, background: '#8A5A12' }} />
    <Pop3 t={t} at={6} text="DAVA AÇ" size={130} color={C.hi} style={{ left: 1000, top: 700 }} />
    <Sfx at={10} name="impact" volume={0.5} />
  </AbsoluteFill>; };
const Compensation: React.FC = () => { const { t } = useShot(); // DAT-32 + DAT-33
  return <AbsoluteFill>
    <Ring p={r(t, 0, 24)} size={360} color={C.green} label="12" sub="AYLIK KİRA" style={{ left: 200, top: 330 }} />
    <div style={{ position: 'absolute', left: 640, top: 420, fontFamily: F.d, fontWeight: 900, fontSize: 120, color: C.dim }}>=</div>
    <Odometer t={t} at={6} value={180000} size={140} color={C.green} suffix="TL" style={{ left: 760, top: 400 }} />
    <div style={{ position: 'absolute', left: 760, top: 580, fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>son 1 yılın kirasından az olamaz · temsilî</div>
    <Sfx at={6} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const Interest: React.FC = () => { const { t } = useShot(); // DAT-31 Chart Grow
  return <AbsoluteFill>
    <Card s={0.6} style={{ left: 200, top: 400 }} />
    {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: 'absolute', left: 900 + i * 140, top: 820 - (120 + i * 70) * r(t, i * 2, 12, 'backOut'), width: 100, height: (120 + i * 70) * r(t, i * 2, 12, 'backOut'), borderRadius: '14px 14px 0 0', background: C.green }} />)}
    <Pop3 t={t} at={4} text="+ YASAL FAİZ" size={110} color={C.green} style={{ left: 900, top: 120 }} />
    <Flock t={t} at={6} from={[1500, 300]} to={[400, 500]} n={6} kind="note" every={1.2} dur={14} arc={200} />
    <Sfx at={6} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const h = T('3 ila 4'); const p = t >= h ? 0.5 * r(t, h, 16) : 0;
  return <AbsoluteFill>
    <Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    <Scrubber p={p} w={1400} marks={[{ at: 0, label: 'BAŞVURU', color: C.ink }, { at: 0.5, label: '3–4 HAFTA', color: C.purple }, { at: 1, label: 'MAHKEME', color: C.green }]} style={{ left: 260, top: 440 }} />
  </AbsoluteFill>; };
const Collect: React.FC = () => { const { t } = useShot(); const p = 0.5 + 0.5 * r(t, 0, 20);
  return <AbsoluteFill>
    <Scrubber p={p} w={1400} marks={[{ at: 0, label: 'BAŞVURU', color: C.ink }, { at: 0.5, label: '3–4 HAFTA', color: C.purple }, { at: 1, label: 'MAHKEME', color: C.green }]} style={{ left: 260, top: 300 }} />
    <Card s={0.5} style={{ left: 760, top: 620 }} />
    <Flock t={t} at={8} from={[1600, 380]} to={[900, 700]} n={7} kind="note" every={1} dur={14} arc={160} />
    <Pop3 t={t} at={8} text="FAİZİYLE TAHSİL" size={96} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={8} name="cash" volume={0.4} />
  </AbsoluteFill>; };
const Bridge1: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 300, top: 320 }}><House style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0' }} /></Spring>
    <Spring at={4} style={{ left: 760, top: 300 }}><Shield s={1.1} style={{ position: 'relative' }} /></Spring>
    <Pop3 t={t} at={6} text="1 YIL KİRA HAKKIN" size={72} color={C.green} style={{ left: 1060, top: 460 }} />
    <Burst t={t} at={6} x={900} y={460} n={14} colors={[C.teal, C.gold]} />
  </AbsoluteFill>; };
const Bridge2: React.FC = () => { const { t } = useShot(); // DAT-31 TÜFE tavanı
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 400, top: 300, width: 1100, height: 20, borderRadius: 10, background: C.hi }} />
    <div style={{ position: 'absolute', left: 400, top: 240, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.hi }}>TÜFE TAVANI</div>
    <div style={{ position: 'absolute', left: 900, top: 320 + (1 - r(t, 2, 10, 'backOut')) * 300, width: 220, height: 500 - (1 - r(t, 2, 10, 'backOut')) * 300, borderRadius: '20px 20px 0 0', background: C.red }} />
    <Pop3 t={t} at={6} text="ÜSTÜ ZAM? DUR" size={96} color={C.red} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş (≈1 sn) ──
  { at: 'Ev sahibin', C: SaysIt, sfx: 'pop', host: [{ g: 'point', e: 'normal' }] },
  { at: 'diyerek seni', C: Evicted, flash: true, host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'iki katı', C: Double, host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'başkasına kiraya', C: NewTenant, shake: true, host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'Türk Borçlar', C: Tbk, flash: true, host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'tam bir yıllık', C: TwelveMonths, sfx: 'whoosh', host: [{ g: 'explain', e: 'mutlu' }] },
  { at: 'nakit tazminat', C: CashOdo, sfx: 'cash', host: [{ g: 'celebrate', e: 'mutlu' }] },
  { at: 'Fakat evi', C: Stop, sfx: 'impact', host: [{ g: 'stop', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'tek bir ön', C: OneCondition, sfx: 'riser', host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'tek kuruş', C: ZeroPay, host: [{ g: 'facepalm', e: 'uzgun' }] },
  // ── ön şart ──
  chapter('Başlangıçta', { kicker: 'Başlangıçta', title: 'En kritik ön şartı baştan sağla', titleAt: 'kritik' }),
  { at: 'Yargıtay kararlarına', C: DecisionLoupe, host: [{ g: 'explain', e: 'ciddi' }] },
  { at: 'sadece telefon', C: NotByPhone, sfx: 'swish', host: [{ g: 'stop', e: 'ciddi' }] },
  { at: 'ev sahibinin gönderdiği', C: Board1, host: [{ g: 'point' }] },
  { at: 'arabuluculuk tutanağı', C: Board2, host: [{ g: 'point' }] },
  { at: 'yazılı tahliye', C: Board3, host: [{ g: 'point' }] },
  { at: 'mahkeme kararı', C: Board4, host: [{ g: 'thumbs', e: 'mutlu' }] },
  { at: 'Bu yüzden ev sahibi', C: AskWritten, uses: ['noterden'], host: [{ g: 'explain' }] },
  { at: 'anahtar teslim', C: KeyHandover, uses: ['İhtiyaç bildirimi'], host: [{ g: 'point', e: 'goz-kirp' }] },
  // ── 3 yıl ──
  chapter('Devamında', { kicker: 'Devamında', title: 'Üç yıl kiralama yasağını takip et', titleAt: 'üç' }),
  { at: 'Ev sahibi seni çıkardığı', C: ThreeYears, host: [{ g: 'explain' }] },
  { at: 'haklı bir sebep', C: NoReason, host: [{ g: 'slam', e: 'ciddi' }] },
  { at: 'Ev sahibin sana oğlum', C: Excuses, caption: false, uses: ['oğlum', 'ekonomik', 'kime'], host: [{ g: 'shrug', e: 'suphe', place: 'corner' }] },
  { at: 'İhtiyaç gerekçesiyle çıkarıldığım', C: NetAnswer, caption: false, uses: ['zorundasınız'], host: [{ g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Şimdi mahkemede', C: ToEvidence, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  // ── deliller ──
  chapter('Bundan sonra', { kicker: 'Bundan sonra', title: 'İhlal delillerini eksiksiz topla', titleAt: 'ihlal' }),
  { at: 'Eski evin ilan', C: ListingScroll, host: [{ g: 'think', e: 'suphe' }] },
  { at: 'ilanın tarih', C: ListingLoupe, uses: ['adres', 'fiyat', 'ekran görüntüsünü'], host: [{ g: 'explain' }] },
  { at: 'noter e-Tespit', C: ETespit, host: [{ g: 'thumbs', e: 'mutlu' }] },
  { at: 'Eve yeni kiracı', C: Doorbell, host: [{ g: 'point' }] },
  { at: 'kapıcı veya', C: Witnesses, host: [{ g: 'explain' }] },
  { at: 'elektrik-su', C: Utilities, uses: ['kesin'], host: [{ g: 'explain' }, { at: 'kesin', g: 'celebrate', e: 'mutlu' }] },
  ask('Senin veya bir yakınının', { question: 'Ev sahibi “kendim oturacağım” deyip seni çıkardıktan sonra evi başkasına kiraladı mı?', hintAt: 'Aşağıya' }),
  // ── arabuluculuk ──
  chapter('Unutmaman gereken', { kicker: 'Unutmaman gereken nokta', title: 'Zorunlu kira arabuluculuğuna başvur', titleAt: 'arabuluculuğuna', tone: 'red' }),
  { at: 'Kanıtlarınla birlikte', C: Mediation, host: [{ g: 'explain' }] },
  { at: 'TBK 355 gereği', C: Claim355, sfx: 'riser', host: [{ g: 'slam', e: 'ciddi' }] },
  { at: 'Çoğu rehber', C: TornCard, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('TBK 355 şartlarını', {
    title: 'TBK 355 KONTROL KARTI',
    items: [
      { text: 'Yazılı bildirimle tahliye', at: 'TBK' },
      { text: 'Teslim tutanağına not', at: 'şartlarını' },
      { text: '3 yıl kiralama yasağı', at: 'delil' },
      { text: 'İlan + e-Tespit + tanık', at: 'listesini' },
      { text: 'Arabuluculuk → dava', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'FAİZLE TAHSİL',
  }),
  midCta('Hak kaybı', { at: 'abone', next: 'FAİZLE TAHSİL', Teaser: OrderTeaser }),
  { at: 'Tüm deliller toplandığında', C: Order, host: [{ g: 'think', e: 'suphe' }] },
  // ── dava ──
  chapter('Kapanışta', { kicker: 'Kapanışta', title: 'Tazminat hesabı ve dava', titleAt: 'tazminat' }),
  { at: 'Arabuluculukta anlaşma', C: NoDeal, host: [{ g: 'shrug', e: 'uzgun' }] },
  { at: 'dava aç', C: Court, host: [{ g: 'slam', e: 'ciddi' }] },
  { at: 'ihlal kanıtlandığında', C: Compensation, host: [{ g: 'explain', e: 'mutlu' }] },
  { at: 'yasal faiziyle', C: Interest, host: [{ g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['3 ila 4'], host: [{ g: 'explain' }] },
  { at: 'anlaşma sağlanamazsa', C: Collect, host: [{ g: 'thumbs', e: 'mutlu' }] },
  { at: 'Sahte ihtiyaç', C: Bridge1, host: [{ g: 'thumbs', e: 'mutlu' }] },
  { at: 'kira yenileme', C: Bridge2, host: [{ g: 'point', e: 'saskin' }] },
];
