/** VID_004 · Özel hastane acil servis ücreti iadesi — videoya özel çekimler; her çekim seslendirmedeki ifadeyle başlar. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { clamp } from '../../core/timing';
import { EASE } from '../../core/easing';
import { BankCard, Bubble, C, Center, Coin, CoinFlow, Doc, F, Lock, Mark, Person, Phone, Pop, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, search, table, typed } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_004',
  title: 'Özel Hastane Acil Servis Ücreti Nasıl Geri Alınır? e-Nabız ve SGK İade Rehberi',
  category: 'Sağlık · Hasta hakları',
  speed: { hookEnd: 'tuzağı bozalım', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'ÖZEL HASTANE', lines: [{ text: 'ACİL ÜCRETİ' }, { text: 'GERİ AL', tone: 'gold' }, { text: 'e-NABIZ TUZAĞI', tone: 'red' }], badge: 'SGK İADE', coins: true },
  endAt: 'Ekrandaki videoda',
  brand: 'flat',
};

/* ── bu videoya özel çizimler ── */
const Hospital: React.FC<{ s?: number; tint?: string; sign?: string; siren?: number; style?: React.CSSProperties }> = ({ s = 1, tint = '#FFFFFF', sign = 'ÖZEL HASTANE', siren, style }) => (
  <div style={{ position: 'absolute', width: 460 * s, height: 520 * s, ...style }}>
    <div style={{ position: 'absolute', left: 0, top: 120 * s, width: 460 * s, height: 400 * s, borderRadius: 18 * s, background: tint, border: `${8 * s}px solid #2A3352` }}>
      {Array.from({ length: 6 }, (_, i) => <div key={i} style={{ position: 'absolute', left: (40 + (i % 3) * 130) * s, top: (40 + Math.floor(i / 3) * 110) * s, width: 90 * s, height: 70 * s, borderRadius: 8 * s, background: '#BFD3F2' }} />)}
      <div style={{ position: 'absolute', left: 170 * s, bottom: 0, width: 120 * s, height: 130 * s, background: '#2A3352', borderRadius: `${10 * s}px ${10 * s}px 0 0` }} />
    </div>
    <div style={{ position: 'absolute', left: 150 * s, top: 0, width: 160 * s, height: 160 * s, borderRadius: 99, background: '#fff', border: `${8 * s}px solid ${C.edv}`, display: 'grid', placeItems: 'center' }}>
      <div style={{ position: 'relative', width: 80 * s, height: 80 * s }}><div style={{ position: 'absolute', left: 28 * s, top: 0, width: 24 * s, height: 80 * s, background: C.edv }} /><div style={{ position: 'absolute', left: 0, top: 28 * s, width: 80 * s, height: 24 * s, background: C.edv }} /></div>
    </div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 165 * s, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 34 * s, color: '#2A3352' }}>{sign}</div>
    {siren !== undefined && <div style={{ position: 'absolute', left: 205 * s, top: -40 * s, width: 50 * s, height: 40 * s, borderRadius: `${25 * s}px ${25 * s}px 6px 6px`, background: Math.floor(siren / 4) % 2 ? C.red : C.blue, boxShadow: `0 0 ${60 * s}px ${20 * s}px ${Math.floor(siren / 4) % 2 ? 'rgba(229,48,61,0.45)' : 'rgba(47,107,255,0.45)'}` }} />}
  </div>
);
const Clock: React.FC<{ t: number; s?: number }> = ({ t, s = 1 }) => {
  const h = 90 + Math.min(1, t / 14) * 360 * 1.0, m = Math.min(1, t / 14) * 360 * 12;
  return (
    <svg width={360 * s} height={360 * s} viewBox="0 0 360 360">
      <circle cx="180" cy="180" r="160" fill="#fff" stroke="#2A3352" strokeWidth="16" />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1="180" y1="38" x2="180" y2="62" stroke="#2A3352" strokeWidth="8" transform={`rotate(${i * 30} 180 180)`} />)}
      <line x1="180" y1="180" x2="180" y2="95" stroke="#2A3352" strokeWidth="14" strokeLinecap="round" transform={`rotate(${h} 180 180)`} />
      <line x1="180" y1="180" x2="180" y2="60" stroke={C.red} strokeWidth="8" strokeLinecap="round" transform={`rotate(${m} 180 180)`} />
      <circle cx="180" cy="180" r="14" fill="#2A3352" />
    </svg>
  );
};

/* ════════ GİRİŞ (1.3x) ════════ */
const Midnight: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Center><div style={{ transform: `scale(${0.7 + 0.3 * r(t, 0, 8, 'backOut')})` }}><Clock t={t} /></div></Center>
    <svg width="160" height="160" viewBox="0 0 100 100" style={{ position: 'absolute', left: 1180, top: 200, transform: `rotate(${-20 + r(t, 0, 10) * 20}deg)` }}><path d="M70 10 A42 42 0 1 0 90 70 A34 34 0 1 1 70 10 Z" fill={C.gold} /></svg>
    <Slam at={2} text="GECE YARISI" size={110} color={C.hi} style={{ left: 170, top: 110 }} />
  </AbsoluteFill>; };
const ToHospital: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Center><div style={{ position: 'relative', width: 460, height: 520, transform: `scale(${0.7 + 0.3 * r(t, 0, 8, 'backOut')})` }}><Hospital siren={t} style={{ left: 0, top: 0 }} /></div></Center><Sfx at={0} name="alert" volume={0.25} /></AbsoluteFill>; };
const EmergencyDoor: React.FC = () => { const { t } = useShot(); const open = r(t, 4, 14, 'cubicInOut'); const walk = r(t, 14, 20, 'cubicIn');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 560, top: 140, width: 800, height: 100, borderRadius: 16, background: C.edv, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 70, color: '#fff' }}>ACİL</div>
    <div style={{ position: 'absolute', left: 560, top: 260, width: 800, height: 640, background: '#FFF6D8', overflow: 'hidden', borderRadius: 12 }}>
      <div style={{ position: 'absolute', left: -400 * open, top: 0, width: 400, height: 640, background: 'rgba(160,190,230,0.9)', borderRight: '6px solid #2A3352' }} />
      <div style={{ position: 'absolute', left: 400 + 400 * open, top: 0, width: 400, height: 640, background: 'rgba(160,190,230,0.9)', borderLeft: '6px solid #2A3352' }} />
    </div>
    <Person s={1.5} style={{ left: 870, top: 560 - walk * 120, transform: `scale(${1 - walk * 0.5})`, opacity: 1 - walk * 0.7 }} />
    <Sfx at={4} name="swish" volume={0.25} />
  </AbsoluteFill>; };
const Counter: React.FC = () => { const { t } = useShot(); const up = r(t, 0, 8, 'backOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 360, top: 600 + (1 - up) * 300, width: 1200, height: 260, borderRadius: '20px 20px 0 0', background: '#2A3352' }}>
      <div style={{ position: 'absolute', left: 40, top: 30, padding: '10px 30px', borderRadius: 12, background: C.gold, fontFamily: F.d, fontWeight: 900, fontSize: 56, color: C.ink }}>VEZNE</div>
    </div>
    <Person s={1.2} color="#5E6A94" style={{ left: 880, top: 360 }} />
  </AbsoluteFill>; };
const Receipt: React.FC = () => { const { t, T } = useShot(); const b = T('binlerce'); const len = r(t, 0, 26, 'cubicOut'); const total = Math.round(12480 * r(t, b, 22, 'cubicOut'));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 960, top: 120, width: 600, height: 70, borderRadius: 14, background: '#2A3352' }} />
    <div style={{ position: 'absolute', left: 1000, top: 160, width: 520, height: 820 * len, overflow: 'hidden', background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.2)' }}>
      <div style={{ padding: '40px 36px', fontFamily: F.m, fontSize: 28, color: C.fg }}>
        <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 40 }}>FATURA</div>
        {['Muayene', 'Tahlil', 'Serum', 'Görüntüleme', 'Hizmet bedeli'].map((x, i) => <div key={x} style={{ marginTop: 22, display: 'flex', justifyContent: 'space-between' }}><span>{x}</span><span>•••,••</span></div>)}
        <div style={{ marginTop: 40, borderTop: '4px dashed #C9CFDF', paddingTop: 24, display: 'flex', justifyContent: 'space-between', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.red }}><span>TOPLAM</span><span>{total.toLocaleString('tr-TR')} TL</span></div>
        <div style={{ marginTop: 6, fontSize: 20, color: C.dim, textAlign: 'right' }}>temsilî</div>
      </div>
    </div>
    <Slam at={b} text="BİNLERCE LİRA" size={100} color={C.red} style={{ left: 120, top: 380 }} rot={-4} />
    <Sfx at={0} name="paper" volume={0.3} /><Sfx at={b} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const RuleBook: React.FC = () => { const { t } = useShot(); const drop = r(t, 0, 7, 'cubicIn'); const hit = t >= 7;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 620, top: 160, transform: `scale(${0.4 + 0.6 * drop}) rotate(${(1 - drop) * -8}deg)`, transformOrigin: '50% 50%' }}><Doc title="SAĞLIK UYGULAMA TEBLİĞİ" style={{ position: 'relative', transform: 'scale(1.3)', transformOrigin: '0 0' }} /></div>
    {hit && <div style={{ position: 'absolute', left: 1120, top: 520, border: `14px solid ${C.green}`, borderRadius: 16, padding: '6px 30px', fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.green, background: 'rgba(255,255,255,0.9)', transform: `rotate(-8deg) scale(${0.6 + 0.4 * r(t, 7, 6)})` }}>TEBLİĞ</div>}
    <Sfx at={7} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const BothHospitals: React.FC = () => { const { t, T } = useShot(); const o = T('olsun'); const n = T('olmasın');
  const tag = (txt: string, ok: boolean, at: number, x: number) => t >= at ? <div style={{ position: 'absolute', left: x, top: 820, padding: '14px 30px', borderRadius: 16, background: ok ? C.green : C.red, fontFamily: F.d, fontWeight: 900, fontSize: 52, color: '#fff', transform: `scale(${r(t, at, 8, 'backOut')})` }}>{txt}</div> : null;
  return <AbsoluteFill>
    <div style={{ position: 'relative' }}><Hospital s={0.8} sign="SGK’LI" style={{ left: 260, top: 260 }} /><Hospital s={0.8} sign="SGK’SIZ" style={{ left: 1180, top: 260 }} /></div>
    {tag('SGK ✓', true, o, 300)}{tag('SGK ✕', false, n, 1220)}
    {t >= n + 8 && <Slam at={n + 8} text="=" size={240} color={C.fg} style={{ left: 900, top: 380 }} />}
    <Sfx at={o} name="pop" volume={0.3} /><Sfx at={n} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const Siren: React.FC = () => { const { t } = useShot(); const a = (t * 14) % 360;
  return <AbsoluteFill>
    <svg width="1920" height="1080" style={{ position: 'absolute' }}>
      <g transform={`rotate(${a} 960 620)`}><path d="M960 620 L1960 420 L1960 820 Z" fill="rgba(229,48,61,0.14)" /></g>
      <g transform={`rotate(${a + 180} 960 620)`}><path d="M960 620 L1960 420 L1960 820 Z" fill="rgba(47,107,255,0.14)" /></g>
    </svg>
    <Center><div style={{ width: 260, height: 200, borderRadius: '130px 130px 20px 20px', background: Math.floor(t / 4) % 2 ? C.red : C.blue, marginTop: 120 }} /></Center>
    <Slam at={1} text="ACİL HALLERDE" size={130} color={C.red} style={{ left: 170, top: 110 }} />
  </AbsoluteFill>; };
const Forbidden: React.FC = () => { const { t, T } = useShot(); const il = T('ilave'); const y = T('yasak'); const flip = Math.sin(t / 2.2);
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 860, top: 380 - Math.abs(Math.sin(t / 7)) * 120, width: 200, height: 200, transform: `scaleX(${flip})` }}><Coin s={200} style={{ left: 0, top: 0 }} /></div>
    {t >= il && <div style={{ position: 'absolute', left: 1100, top: 360, padding: '18px 30px', borderRadius: 18, background: C.gold, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.ink, transform: `rotate(8deg) scale(${r(t, il, 8, 'backOut')})` }}>+ İLAVE ÜCRET</div>}
    {t >= y && <svg width="620" height="620" viewBox="0 0 100 100" style={{ position: 'absolute', left: 650, top: 160, transform: `scale(${1.2 - 0.2 * r(t, y, 6)})`, opacity: r(t, y, 4) }}><circle cx="50" cy="50" r="42" fill="none" stroke={C.red} strokeWidth="9" /><path d="M20 20 L80 80" stroke={C.red} strokeWidth="9" /></svg>}
    <Slam at={y} text="YASAK" size={170} color={C.red} style={{ left: 170, top: 760 }} />
    <Sfx at={y} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const ManyHospitals: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: 'absolute', left: 120 + i * 340, top: 380, filter: t >= 6 + i * 3 && i !== 2 ? 'sepia(1) saturate(6) hue-rotate(-30deg)' : 'none', transform: `scale(${r(t, i * 1.5, 8, 'backOut')})`, transformOrigin: '50% 100%' }}><Hospital s={0.55} sign="" style={{ left: 0, top: 0 }} /></div>)}
    <Slam at={2} text="ÖNEMLİ BİR KISMI" size={110} color={C.red} style={{ left: 170, top: 110 }} />
  </AbsoluteFill>; };
const RecordSwap: React.FC = () => { const { t, T } = useShot(); const k = T('kayıt'); const swapped = t >= k + 4; const g = t >= k && t < k + 8;
  return <AbsoluteFill>
    <Phone head="e-Nabız" style={{ left: 300, top: 160 }}>
      <div style={{ padding: 26, fontFamily: F.u, fontWeight: 700, fontSize: 24, color: C.dim }}>Ziyaret kaydı</div>
      <div style={{ margin: '0 22px', padding: 22, borderRadius: 16, background: swapped ? '#FDE2E4' : '#DDF6EE', fontFamily: F.d, fontWeight: 900, fontSize: 34, color: swapped ? C.red : C.green, transform: g ? `translateX(${Math.sin(t * 9) * 10}px)` : undefined }}>{swapped ? 'POLİKLİNİK' : 'ACİL SERVİS'}</div>
    </Phone>
    <Slam at={k} text="TEK BİR KAYIT OYUNU" size={100} color={C.red} style={{ left: 760, top: 380 }} />
    <Sfx at={k + 4} name="alert" volume={0.35} />
  </AbsoluteFill>; };
const Crumple: React.FC = () => { const { t, T } = useShot(); const rd = T('reddettiriyor'); const c = r(t, rd + 8, 12, 'cubicIn');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 660, top: 180, transform: `scale(${1 - c * 0.7}) rotate(${c * 40}deg)`, opacity: 1 - c * 0.6, transformOrigin: '50% 50%' }}><Doc title="İADE TALEBİ" style={{ position: 'relative', transform: 'scale(1.4)', transformOrigin: '0 0' }} /></div>
    {t >= rd && <div style={{ position: 'absolute', left: 760, top: 420, border: `14px solid ${C.red}`, borderRadius: 16, padding: '6px 30px', fontFamily: F.d, fontWeight: 900, fontSize: 100, color: C.red, background: 'rgba(255,255,255,0.9)', transform: `rotate(-10deg) scale(${(0.6 + 0.4 * r(t, rd, 5)) * (1 - c * 0.7)})` }}>RED</div>}
    <Sfx at={rd} name="stamp" volume={0.45} /><Sfx at={rd + 8} name="paper" volume={0.3} />
  </AbsoluteFill>; };
const TrapBreak: React.FC = () => { const { t } = useShot(); const close = r(t, 0, 6, 'cubicIn'); const brk = r(t, 10, 10, 'expoOut');
  return <AbsoluteFill>
    <svg width="900" height="600" viewBox="0 0 900 600" style={{ position: 'absolute', left: 510, top: 220 }}>
      <g transform={`translate(${-brk * 220} ${brk * 80}) rotate(${-brk * 25} 450 300)`}><path d={`M150 ${300 - 140 * (1 - close)} L450 300 L150 300 Z`} fill="#8A93AD" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${180 + i * 65} 300 l30 -60 l30 60 Z`} fill="#5E6A94" transform={`rotate(${-35 * (1 - close)} 450 300)`} />)}</g>
      <g transform={`translate(${brk * 220} ${brk * 80}) rotate(${brk * 25} 450 300)`}><path d={`M750 ${300 - 140 * (1 - close)} L450 300 L750 300 Z`} fill="#8A93AD" /></g>
      <circle cx="450" cy="300" r="40" fill={C.gold} />
    </svg>
    <Slam at={10} text="TUZAĞI BOZALIM" size={130} color={C.green} style={{ left: 300, top: 100 }} />
    <Sfx at={6} name="impact" volume={0.35} /><Sfx at={10} name="stamp" volume={0.3} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const PosSlip: React.FC = () => { const { t, T } = useShot(); const k = T('kartla'); const a = T('asla'); const slip = r(t, k + 6, 18, 'cubicOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 300, top: 300, width: 340, height: 520, borderRadius: 36, background: '#2A3352' }}>
      <div style={{ margin: 34, height: 150, borderRadius: 14, background: '#BFE3D0', display: 'grid', placeItems: 'center', fontFamily: F.m, fontSize: 30, color: C.ink }}>{t >= k ? 'ONAY ✓' : 'POS'}</div>
      {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 50 + (i % 3) * 85, top: 230 + Math.floor(i / 3) * 80, width: 70, height: 60, borderRadius: 10, background: '#3A4470' }} />)}
    </div>
    <div style={{ position: 'absolute', left: 370, top: 300 - 280 * slip, width: 200, height: 280 * slip, background: '#fff', overflow: 'hidden', boxShadow: '0 10px 30px rgba(15,23,42,0.2)' }}><div style={{ padding: 16, fontFamily: F.m, fontSize: 22 }}>SLİP<br />••••<br />TL</div></div>
    {t >= k && <div style={{ position: 'absolute', left: 520, top: 520, transform: `rotate(-14deg) translateX(${(1 - r(t, k, 8)) * 140}px)` }}><BankCard style={{ position: 'relative', transform: 'scale(0.45)', transformOrigin: '0 0' }} /></div>}
    {t >= a && <Mark s={150} style={{ left: 390, top: 120, transform: `scale(${r(t, a, 8, 'backOut')})` }} />}
    <Slam at={a} text="SADECE SLİPLE ÇIKMA" size={100} color={C.red} style={{ left: 760, top: 420 }} />
    <Sfx at={k} name="click" volume={0.3} />
  </AbsoluteFill>; };
const ThreeDocs: React.FC = () => { const { t, T } = useShot(); const a = [T('detaylı'), T('dekontu'), T('epikriz')]; const labels = ['DETAYLI FATURA', 'ÖDEME DEKONTU', 'EPİKRİZ RAPORU'];
  return <AbsoluteFill>
    <Slam at={0} text="3 BELGE İSTE" size={120} color={C.hi} style={{ left: 170, top: 90 }} />
    <div style={{ position: 'absolute', left: 1300, top: 380, width: 460, height: 380, borderRadius: 24, background: C.gold, boxShadow: '0 20px 50px rgba(15,23,42,0.2)' }}><div style={{ position: 'absolute', left: 30, top: -40, width: 200, height: 60, borderRadius: '16px 16px 0 0', background: '#E5A800' }} /><div style={{ position: 'absolute', left: 30, bottom: 30, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink }}>DOSYAM</div></div>
    {a.map((at, i) => { if (t < at) return null; const p = r(t, at, 14, 'backOut'); const fly = r(t, at + 30, 14, 'cubicInOut');
      return <div key={i} style={{ position: 'absolute', left: 220 + i * 330 + fly * (1360 - 220 - i * 330), top: 300 + fly * 120, transform: `scale(${(0.6 + 0.4 * p) * (1 - fly * 0.5)}) rotate(${(i - 1) * 4}deg)`, opacity: 1 - fly * 0.9 }}>
        <Doc title={labels[i]} style={{ position: 'relative' }} />
        <Mark ok s={90} style={{ left: 230, top: -30, transform: `scale(${r(t, at + 8, 8, 'backOut')})` }} />
      </div>; })}
    {a.map((at, i) => <Sfx key={i} at={at} name="pop" volume={0.3} />)}
  </AbsoluteFill>; };
const MedicalRecordRight: React.FC = () => { const { t, T } = useShot(); const k = T('kaçınırlarsa'); const h = T('Hasta'); const tb = T('tıbbi'); const open = r(t, h, 12);
  return <AbsoluteFill>
    <Person s={1.2} color="#5E6A94" style={{ left: 180, top: 520 }} />
    <Pop at={k} style={{ left: 120, top: 220 }}><Bubble text="“Epikriz veremeyiz.”" w={560} /></Pop>
    <div style={{ position: 'absolute', left: 820, top: 220, width: 900, height: 600, perspective: 1600 }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 18, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.18)', padding: 50 }}>
        <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.edv }}>HASTA HAKLARI YÖNETMELİĞİ</div>
        {[0, 1, 2].map((i) => <div key={i} style={{ marginTop: 26, height: 16, width: `${90 - i * 14}%`, borderRadius: 8, background: '#D5DBE7' }} />)}
        {t >= tb && <div style={{ marginTop: 34, padding: '16px 20px', borderRadius: 12, fontFamily: F.u, fontWeight: 800, fontSize: 40, color: C.fg, background: `linear-gradient(90deg, rgba(255,197,61,0.7) ${r(t, tb, 14) * 100}%, transparent 0)` }}>Tıbbi kayıt örneği almak yasal hakkın</div>}
      </div>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 18, background: C.edv, transformOrigin: '0% 50%', transform: `scaleX(${1 - open})`, opacity: 1 - open, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 60, color: '#fff' }}>YÖNETMELİK</div>
    </div>
    <Sfx at={h} name="paper" volume={0.35} />
  </AbsoluteFill>; };
const EntryMorph: React.FC = () => { const { t, T } = useShot(); const u = T('ücret'); const p = T('poliklinik'); const y = T('yeşil');
  const label = t >= y ? ['YEŞİL ALAN', C.green] : t >= p ? ['POLİKLİNİK', C.red] : ['ACİL', C.edv];
  return <AbsoluteFill>
    <Hospital s={0.7} sign="" style={{ left: 1300, top: 340 }} />
    <CoinFlow t={t} at={u} from={[700, 760]} to={[1460, 640]} n={8} arc={160} />
    <div style={{ position: 'absolute', left: 200, top: 260, width: 900, padding: '40px 50px', borderRadius: 24, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.18)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Sisteme giriş türü</div>
      <div key={label[0]} style={{ marginTop: 14, fontFamily: F.d, fontWeight: 900, fontSize: 110, color: label[1], transform: `scale(${t >= p && t < p + 6 ? 1.1 : 1})` }}>{label[0]}</div>
    </div>
    <Slam at={0} text="KAYIT OYUNU" size={110} color={C.red} style={{ left: 200, top: 100 }} />
    <Sfx at={p} name="alert" volume={0.3} /><Sfx at={y} name="alert" volume={0.3} />
  </AbsoluteFill>; };
const Mismatch: React.FC = () => { const { t, T } = useShot(); const u = T('usulsüzlüğü');
  return <AbsoluteFill>
    <Pop at={0} style={{ left: 160, top: 300 }}><div style={{ width: 640, padding: '36px 40px', borderRadius: 24, background: '#DDF6EE', fontFamily: F.d, fontWeight: 900, fontSize: 54, color: C.green }}>GERÇEK: ACİL</div></Pop>
    <Slam at={6} text="≠" size={220} color={C.red} style={{ left: 860, top: 260 }} />
    <Pop at={10} style={{ left: 1080, top: 300 }}><div style={{ width: 680, padding: '36px 40px', borderRadius: 24, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 54, color: C.red }}>KAYIT: POLİKLİNİK</div></Pop>
    {t >= u && <div style={{ position: 'absolute', left: 160, top: 640, padding: '20px 30px', borderRadius: 16, fontFamily: F.u, fontWeight: 800, fontSize: 44, color: C.fg, background: `linear-gradient(90deg, rgba(255,197,61,0.7) ${r(t, u, 14) * 100}%, rgba(255,255,255,0.9) 0)` }}>Şikayette bu usulsüzlüğü vurgula</div>}
  </AbsoluteFill>; };
const CashierAnswer: React.FC = () => { const { t, T } = useShot(); const n = T('net cevap'); const a = T('Acil giriş'); const e = T('verin'); const ans = 'Acil giriş kaydımı ve bu reddi gösteren kaşeli belgeyi yazılı olarak verin.';
  return <AbsoluteFill>
    <Person s={1.1} color="#5E6A94" style={{ left: 160, top: 120 }} />
    <Pop at={2} style={{ left: 330, top: 90 }}><Bubble text="“Acil servisimiz sistemde ücretli görünüyor, iade yapamıyoruz.”" w={900} /></Pop>
    {t >= n - 4 && <div style={{ position: 'absolute', left: 260, top: 460, width: 1240, padding: '34px 44px', borderRadius: 24, background: C.white, borderLeft: `14px solid ${C.green}`, boxShadow: '0 24px 60px rgba(15,23,42,0.18)', transform: `scale(${0.8 + 0.2 * r(t, n - 4, 8)})`, transformOrigin: '0 0' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 14, fontFamily: F.u, fontWeight: 700, fontSize: 46, lineHeight: 1.3, color: C.fg }}>{typed(ans, t, a, e + 6)}</div>
    </div>}
    {t >= e && <div style={{ position: 'absolute', left: 1180, top: 400, border: `10px solid ${C.green}`, borderRadius: 14, padding: '6px 24px', fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.green, transform: `rotate(-8deg) scale(${0.6 + 0.4 * r(t, e, 6)})`, background: 'rgba(255,255,255,0.9)' }}>NET CEVAP</div>}
    <Sfx at={e} name="stamp" volume={0.35} />
  </AbsoluteFill>; };
const PaperPlane: React.FC = () => { const { t } = useShot(); const f = r(t, 6, 26, 'cubicInOut');
  return <AbsoluteFill>
    <Phone head="e-Devlet" style={{ left: 260, top: 160, transform: 'scale(0.85)' }}><Center><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.fg }}>ŞİKAYET</div></Center></Phone>
    <svg width="180" height="140" viewBox="0 0 100 80" style={{ position: 'absolute', left: 600 + f * 900, top: 600 - Math.sin(f * Math.PI) * 300 - f * 120, transform: `rotate(${-20 + f * 10}deg)` }}><path d="M2 40 L98 2 L60 78 L48 50 Z" fill="#fff" stroke={C.fg} strokeWidth="4" strokeLinejoin="round" /><path d="M48 50 L98 2" stroke={C.fg} strokeWidth="3" /></svg>
    <Slam at={2} text="RESMİ ŞİKAYET" size={120} color={C.hi} style={{ left: 760, top: 160 }} />
    <Sfx at={6} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const Upload: React.FC = () => { const { t, T } = useShot(); const files = [['FATURA', T('fatura')], ['DEKONT', T('dekont')], ['EPİKRİZ', T('epikriz')], ['e-NABIZ', T('e-Nabız')]] as const; const s = T('Sosyal'); const o = T('onayla');
  const done = files.filter(([, a]) => t >= a + 10).length;
  return <AbsoluteFill>
    <Win w={1100} h={640} style={{ left: 410, top: 200 }}>
      <div style={{ height: 84, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 36px', fontFamily: F.u, fontWeight: 800, fontSize: 32, color: '#fff' }}>CİMER · Dosya Ekle</div>
      <div style={{ margin: 40, height: 220, borderRadius: 20, border: '5px dashed #9AA6C0', display: 'grid', placeItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 32, color: C.dim }}>Dosyaları buraya bırak</div>
      <div style={{ margin: '0 40px', height: 24, borderRadius: 12, background: '#E3E7EF', overflow: 'hidden' }}><div style={{ height: '100%', width: `${(done / 4) * 100}%`, background: C.teal }} /></div>
      {t >= s && <div style={{ margin: '30px 40px', display: 'inline-block', padding: '14px 26px', borderRadius: 14, background: '#E5ECFF', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#2846A8' }}>Kurum: Sosyal Güvenlik Kurumu ✓</div>}
      {t >= o && <div style={{ position: 'absolute', right: 40, bottom: 40, padding: '18px 40px', borderRadius: 14, background: C.green, fontFamily: F.u, fontWeight: 800, fontSize: 32, color: '#fff', transform: `scale(${t < o + 5 ? 0.92 : 1})` }}>Onayla ✓</div>}
    </Win>
    {files.map(([l, a], i) => { if (t < a) return null; const p = r(t, a, 10, 'cubicInOut'); return p < 1 ? <div key={l} style={{ position: 'absolute', left: 120 + (1 - p) * 0 + p * (700 + i * 90), top: 300 + i * 120 - p * (60 + i * 120), padding: '14px 24px', borderRadius: 12, background: [C.edv, C.purple, C.green, C.blue][i], fontFamily: F.d, fontWeight: 900, fontSize: 34, color: '#fff', transform: `scale(${1 - p * 0.4})` }}>{l}</div> : null; })}
    {files.map(([l, a]) => <Sfx key={l} at={a} name="swish" volume={0.2} />)}<Sfx at={o} name="success" volume={0.3} />
  </AbsoluteFill>; };
const Dial184: React.FC = () => { const { t, T } = useShot(); const f = T('fatura'); const c = T('çift'); const h = T('hızla');
  return <AbsoluteFill>
    <Phone head="Arama" style={{ left: 200, top: 160, transform: 'scale(0.85)' }}>
      <div style={{ textAlign: 'center', marginTop: 60, fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.fg }}>{typed('184', t, 0, 10)}</div>
      <div style={{ textAlign: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 26, color: C.dim }}>SABİM</div>
      {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: '50%', top: 330, width: 60 + ((t * 3 + i * 40) % 160), height: 60 + ((t * 3 + i * 40) % 160), marginLeft: -(30 + ((t * 3 + i * 40) % 160) / 2), marginTop: -(30 + ((t * 3 + i * 40) % 160) / 2), borderRadius: 999, border: `4px solid ${C.teal}`, opacity: 1 - ((t * 3 + i * 40) % 160) / 160 }} />)}
    </Phone>
    {t >= f && <div style={{ position: 'absolute', left: 700, top: 220, padding: '20px 30px', borderRadius: 16, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', fontFamily: F.m, fontSize: 36, color: C.fg, transform: `scale(${r(t, f, 8, 'backOut')})` }}>Fatura No: ••••••</div>}
    {t >= c && <><Hospital s={0.6} sign="" style={{ left: 1300, top: 380 }} /><div style={{ position: 'absolute', left: 1000, top: 460, padding: '14px 24px', borderRadius: 14, background: C.edv, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff', transform: `translateX(${(1 - r(t, c, 10)) * -200}px)` }}>CİMER</div><div style={{ position: 'absolute', left: 1000, top: 560, padding: '14px 24px', borderRadius: 14, background: C.purple, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff', transform: `translateX(${(1 - r(t, c + 4, 10)) * -200}px)` }}>SABİM</div></>}
    {t >= h && <CoinFlow t={t} at={h} from={[1400, 500]} to={[700, 820]} n={8} arc={160} />}
    <Slam at={h} text="HIZLA İADE" size={110} color={C.green} style={{ left: 700, top: 760 }} />
    <Sfx at={0} name="key" volume={0.25} /><Sfx at={h} name="cash" volume={0.3} />
  </AbsoluteFill>; };
const OneCard: React.FC = () => { const { t, T } = useShot(); const a = T('ama'); const k = T('tek kartta');
  return <AbsoluteFill>
    {[0, 1, 2, 3, 4].map((i) => { const g = r(t, a + i * 2, 14, 'cubicIn'); return <div key={i} style={{ position: 'absolute', left: 200 + i * 60, top: 260 + i * 40, width: 420, height: 540, borderRadius: 18, background: C.panel2, transform: `rotate(${(i - 2) * 6}deg) scale(${1 - g * 0.6})`, opacity: 1 - g }}><div style={{ margin: 30, fontFamily: F.d, fontWeight: 900, fontSize: 36, color: C.dim }}>REHBER</div></div>; })}
    <Slam at={T('asıl')} text="ASIL FARK" size={140} color={C.hi} style={{ left: 840, top: 140 }} />
    {t >= k && <div style={{ position: 'absolute', left: 880, top: 360, width: 700, borderRadius: 28, background: '#fff', padding: 44, boxShadow: '0 30px 80px rgba(15,23,42,0.2)', transform: `scale(${r(t, k, 10, 'backOut')}) rotate(${2 - 2 * r(t, k, 10)}deg)` }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>ACİL ÜCRETİ KARTI</div>
      {['3 belge', 'e-Nabız: Acil Servis', 'CİMER + SABİM'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 34, opacity: r(t, k + 6 + i * 4, 6) }}><div style={{ width: 40, height: 40, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
    </div>}
    <Sfx at={a} name="whoosh" volume={0.3} /><Sfx at={k} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const DelayTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="İADE GECİKİRSE?" size={120} color={C.red} style={{ left: 140, top: 170 }} />
    <div style={{ position: 'absolute', left: 180, top: 380 }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ position: 'absolute', left: i * 18, top: i * 14, width: 380, height: 400, borderRadius: 24, background: '#fff', boxShadow: '0 10px 30px rgba(15,23,42,0.15)', transform: `rotate(${Math.sin(t / 6 + i) * 4}deg)` }}><div style={{ height: 100, borderRadius: '24px 24px 0 0', background: C.red, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#fff' }}>GÜN {7 + i * 7}</div></div>)}</div>
    {t >= 12 && <div style={{ position: 'absolute', left: 1040, top: 300, width: 540, height: 480, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', transform: `scale(${r(t, 12, 9, 'backOut')})` }}><div style={{ position: 'absolute', top: 50, fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.hi }}>B PLANI</div><div style={{ position: 'relative', width: 200, height: 240, marginTop: 90 }}><Lock /></div></div>}
  </AbsoluteFill>; };
const CalendarFlip: React.FC = () => { const { t, T } = useShot(); const day = Math.min(30, Math.floor(t / 2));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 220, top: 260, width: 420, height: 440, borderRadius: 28, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.18)', overflow: 'hidden' }}><div style={{ height: 110, background: C.red, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 50, color: '#fff' }}>GECİKME</div><div style={{ display: 'grid', placeItems: 'center', height: 330, fontFamily: F.d, fontWeight: 900, fontSize: 180, color: C.fg }}>{day}</div></div>
    <Slam at={T('kesin')} text="KESİN SONUÇ?" size={130} color={C.hi} style={{ left: 760, top: 420 }} />
  </AbsoluteFill>; };
const Verdict: React.FC = () => { const { t, T } = useShot(); const p = T('paran'); const c = T('idari'); const hit = r(t, 0, 6, 'cubicIn');
  return <AbsoluteFill>
    <Doc title="HAKEM HEYETİ KARARI" style={{ left: 200, top: 300 }} />
    <svg width="260" height="200" viewBox="0 0 130 100" style={{ position: 'absolute', left: 420, top: 120 + hit * 80, transform: `rotate(${-40 + hit * 40}deg)`, transformOrigin: '100% 100%' }}><rect x="10" y="10" width="70" height="34" rx="8" fill="#8A5A12" /><rect x="70" y="20" width="56" height="12" rx="6" fill="#8A5A12" /></svg>
    <CoinFlow t={t} at={p} from={[520, 600]} to={[1280, 560]} n={10} arc={200} />
    {t >= p && <div style={{ position: 'absolute', left: 1160, top: 400, transform: `scale(${0.6 * r(t, p, 8, 'backOut')})`, transformOrigin: '0 0' }}><BankCard glow /></div>}
    {t >= c && <><Hospital s={0.5} sign="" style={{ left: 1500, top: 620 }} /><div style={{ position: 'absolute', left: 1380, top: 860, border: `10px solid ${C.red}`, borderRadius: 12, padding: '4px 20px', fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.red, background: 'rgba(255,255,255,0.9)', transform: `rotate(-8deg) scale(${0.6 + 0.4 * r(t, c, 6)})` }}>İDARİ CEZA</div></>}
    <Sfx at={6} name="impact" volume={0.4} /><Sfx at={p} name="cash" volume={0.35} /><Sfx at={c} name="stamp" volume={0.35} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const s = T('7'); const h = T('hakem'); const prog = t >= h ? 0.5 + 0.5 * r(t, h, 30) : t >= s ? 0.5 * r(t, s, 24) : 0;
  return <AbsoluteFill>
    <Slam at={0} text="SÜREÇ TAKVİMİ" size={120} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1520, height: 20, borderRadius: 10, background: C.panel2 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1520 * prog, height: 20, borderRadius: 10, background: C.teal }} />
    <div style={{ position: 'absolute', left: 200 + 1520 * prog - 30, top: 490, width: 80, height: 80, borderRadius: 99, background: '#fff', border: `8px solid ${C.teal}` }} />
    {t >= s && <Pop at={s} style={{ left: 760, top: 270 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.green }}>7–15 GÜN</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Hastane genellikle arayıp iade teklif eder</div></Pop>}
    {t >= h && <Pop at={h} style={{ left: 1300, top: 620 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.purple }}>2–4 AY</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Hakem heyeti: kesin iade</div></Pop>}
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const a = T('rapor');
  return <AbsoluteFill>
    {t < a && <div style={{ position: 'absolute', left: 300, top: 300, transform: `scale(${r(t, 0, 10, 'backOut')})` }}><Shield s={1.2} style={{ position: 'relative' }} /></div>}
    {t < a && <Slam at={4} text="ACİL ÜCRETİ GERİ" size={110} color={C.green} style={{ left: 700, top: 420 }} />}
    {t >= a && <Win w={1200} h={420} style={{ left: 360, top: 220, transform: `scale(${r(t, a, 10, 'backOut')})` }}>
      <div style={{ height: 80, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 34px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>e-Devlet · SGK Şahıs Ödemeleri</div>
      {['Rapor parası', 'Sağlık iadesi'].map((x, i) => <div key={x} style={{ margin: '24px 34px 0', padding: '20px 26px', borderRadius: 14, background: '#F6F7FB', display: 'flex', justifyContent: 'space-between', fontFamily: F.u, fontWeight: 700, fontSize: 32, opacity: r(t, a + i * 8, 6) }}><span>{x}</span><span style={{ padding: '6px 18px', borderRadius: 99, background: '#FFF1CC', color: '#8A5A00' }}>Bekliyor</span></div>)}
    </Win>}
    {t >= a && <div style={{ position: 'absolute', left: 360, top: 660, fontFamily: F.u, fontWeight: 700, fontSize: 22, letterSpacing: '0.08em', color: C.dim }}>TEMSİLİ EĞİTİM EKRANI · HUKUK NOTU</div>}
    <Slam at={T('adına')} text="ADINA BEKLEYEN TUTARLAR" size={80} color={C.hi} style={{ left: 360, top: 740 }} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş (her vurguda yeni çekim) ──
  { at: 'Gece yarısı', C: Midnight, sfx: 'impact', host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'özel hastanenin', C: ToHospital, host: [{ g: 'point', e: 'normal' }] },
  { at: 'acil servisine', C: EmergencyDoor, host: [{ g: 'explain' }] },
  { at: 'çıkışta', C: Counter, sfx: 'whoosh', host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'binlerce', C: Receipt, shake: true, sfx: 'impact', uses: ['binlerce'], host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'Sağlık Uygulama', C: RuleBook, host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'hastanenin SGK', C: BothHospitals, uses: ['olsun', 'olmasın'], host: [{ g: 'explain' }] },
  { at: 'acil hallerde', C: Siren, sfx: 'riser', host: [{ g: 'stop', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'tek kuruş', C: Forbidden, uses: ['ilave', 'yasak'], host: [{ g: 'slam', e: 'ciddi' }] },
  { at: 'Ama hastanelerin', C: ManyHospitals, shake: true, sfx: 'impact', host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'e-Nabız’daki', C: RecordSwap, uses: ['kayıt'], host: [{ g: 'shrug', e: 'saskin' }] },
  { at: 'ilk iade', C: Crumple, uses: ['reddettiriyor'], host: [{ g: 'stop', e: 'ciddi' }] },
  { at: 'şimdi o tuzağı', C: TrapBreak, flash: true, sfx: 'whoosh', host: [{ g: 'thumbs', e: 'goz-kirp' }] },
  // ── üç belge ──
  chapter('İlk kural', { kicker: 'İlk kural', title: 'Hastaneden çıkarken üç belgeyi eksiksiz al', titleAt: 'üç' }),
  { at: 'Acil anda', C: PosSlip, uses: ['kartla', 'asla'], host: [{ g: 'explain' }, { at: 'asla', g: 'stop', e: 'ciddi' }] },
  { at: 'Vezneye gidip', C: ThreeDocs, uses: ['detaylı', 'dekontu', 'epikriz'], host: [{ g: 'point' }, { at: 'epikriz', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Epikriz vermekten', C: MedicalRecordRight, uses: ['kaçınırlarsa', 'Hasta', 'tıbbi'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'tıbbi', g: 'point', e: 'mutlu' }] },
  // ── e-Nabız ──
  chapter('İkinci kritik', { kicker: 'İkinci kritik nokta', title: 'Yeşil alan ve poliklinik tuzağını e-Nabız’dan yakala', titleAt: 'yeşil', tone: 'red' }),
  { at: 'Bazı hastaneler', C: EntryMorph, uses: ['ücret', 'poliklinik', 'yeşil'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'yeşil', g: 'facepalm' }] },
  table('e-Nabız’a gir', {
    brand: 'e-Nabız', title: 'Ziyaretlerim', columns: ['Tarih', 'Hastane', 'Bölüm', 'Tanı'], widths: [20, 34, 26, 20],
    rows: [{ cells: ['••.••.2025', 'Örnek Özel Hastane', { pill: 'Acil Servis', tone: 'ok' }, 'temsilî'], at: 'ilgili' }],
    cols: [{ col: 2, at: 'Bölüm' }, { col: 3, at: 'tanı' }], focus: { row: 0, at: 'ekran' }, slam: { text: 'EKRAN GÖRÜNTÜSÜ AL', at: 'ekran' },
  }),
  { at: 'acil gittiğin', C: Mismatch, uses: ['usulsüzlüğü'], host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'Hastane veznesi', C: CashierAnswer, caption: false, uses: ['net cevap', 'Acil giriş', 'verin'], host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] },
  { at: 'Şimdi e-Devlet', C: PaperPlane, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  // ── CİMER ──
  chapter('Üçüncü hamle', { kicker: 'Üçüncü hamle', title: 'e-Devlet üzerinden SGK şikayeti oluştur', titleAt: 'SGK' }),
  search('e-Devlet’te CİMER', { query: 'CİMER', type: 'CİMER', typeEnd: 'yazıp', result: { title: 'CİMER Başvurusu · Şikayet', org: 'Cumhurbaşkanlığı İletişim Merkezi', at: 'uygulamaya' }, click: 'Şikayet' }),
  form('Metin kutusuna', {
    title: 'Başvuru Metni',
    fields: [
      { label: 'Tarih ve hastane', value: '••.••.2025 · Örnek Özel Hastane acil servisi', at: 'şu tarihte' },
      { label: 'Haksız ilave ücret', value: 'Sağlık Uygulama Tebliği’ne aykırı (temsilî tutar)', at: 'aykırı' },
      { label: 'Talep', value: 'Kendi IBAN’ıma iade + hastaneye yaptırım', at: 'IBAN' },
    ],
    save: { label: 'Devam', at: 'yaz.' }, success: 'Metin hazır',
  }),
  { at: 'Dosya Ekle', C: Upload, uses: ['fatura', 'dekont', 'epikriz', 'e-Nabız', 'Sosyal', 'onayla'], host: [{ g: 'explain' }, { at: 'onayla', g: 'thumbs', e: 'mutlu' }] },
  ask('Senden de', { question: 'Özel hastane acilinde senden de muayene, tahlil ya da serum ücreti istendi mi?', hintAt: 'aşağıya' }),
  // ── SABİM ──
  chapter('Dördüncü detay', { kicker: 'Dördüncü detay', title: '184 SABİM paralel kaydı aç', titleAt: '184' }),
  { at: 'Aynı gün 184', C: Dial184, uses: ['fatura', 'çift', 'hızla'], host: [{ g: 'explain' }, { at: 'hızla', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Çoğu rehber', C: OneCard, uses: ['ama', 'tek kartta', 'asıl'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Unutmamak için', {
    title: 'ACİL ÜCRETİ İADE KARTI',
    items: [
      { text: 'Detaylı fatura + dekont', at: 'Unutmamak' },
      { text: 'Acil epikriz raporu', at: 'ekranda' },
      { text: 'e-Nabız: Bölüm = Acil Servis', at: 'üç belge' },
      { text: 'CİMER şikayeti (SGK)', at: 'çifte' },
      { text: '184 SABİM kaydı', at: 'şikayet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'B PLANI',
  }),
  midCta('Bu tür acil', { at: 'abone', next: 'B PLANI', Teaser: DelayTeaser }),
  { at: 'Peki çift denetime', C: CalendarFlip, uses: ['kesin'], host: [{ g: 'think', e: 'suphe' }] },
  // ── B planı ──
  chapter('İşte B planı', { kicker: 'İşte', title: 'B planı', titleAt: 'B' }),
  search('İade gecikirse', { query: 'Tüketici Hakem Heyetlerine Başvuru', type: 'Tüketici', typeEnd: 'ekranına', result: { title: 'Tüketici Hakem Heyetlerine Başvuru', org: 'Ticaret Bakanlığı' } }),
  { at: 'karar çıktığında', C: Verdict, sfx: 'swish', uses: ['paran', 'idari'], host: [{ g: 'slam', e: 'ciddi' }, { at: 'paran', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['7', 'hakem'], host: [{ g: 'explain' }] },
  { at: 'Özel hastanede ödediğin', C: Bridge, uses: ['rapor', 'adına'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'rapor', g: 'point', e: 'saskin' }] },
];
