/** VID_020 · Uçuş rötarı/iptal tazminatı (SHY-Yolcu, SHGM) — videoya özel, canlı hareketli çekimler. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, Building, C, Doc, F, Person, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, search, typed } from '../../tempo/kits';
import { Flash, Stamp } from '../../tempo/props';
import { Bob, Burst, Count, Flock, Pop3, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';

export const META: TempoMeta = {
  id: 'VID_020',
  title: 'Uçuş Rötarı ve İptal Tazminatı Nasıl Alınır? SHGM Yolcu Hakları Başvuru Rehberi',
  category: 'Seyahat · Yolcu hakları',
  speed: { hookEnd: 'yoluna geçelim', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'UÇUŞ RÖTARI', lines: [{ text: '600 €’YA KADAR' }, { text: 'NAKİT TAZMİNAT', tone: 'gold' }, { text: 'KUPONU REDDET', tone: 'red' }], badge: 'SHGM', coins: true },
  endAt: 'Ekrandaki videoda',
};

/* ── bu videoya özel çizimler ── */
const Plane: React.FC<{ s?: number; color?: string }> = ({ s = 1, color = C.blue }) => (
  <svg width={300 * s} height={140 * s} viewBox="0 0 300 140"><path d="M10 70 Q10 50 40 50 L230 50 Q290 50 295 70 Q290 90 230 90 L40 90 Q10 90 10 70 Z" fill="#fff" stroke="#2A3352" strokeWidth="6" /><path d="M120 50 L170 5 L195 5 L165 50 Z M120 90 L170 135 L195 135 L165 90 Z M20 50 L35 20 L55 20 L55 50 Z" fill={color} />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={90 + i * 26} cy="66" r="6" fill="#BFD3F2" />)}</svg>
);
const Board: React.FC<{ t: number; rows: Array<[string, string, string]> }> = ({ t, rows }) => (
  <div style={{ width: 1100, padding: 24, borderRadius: 20, background: '#1A2036', boxShadow: '0 30px 80px rgba(15,23,42,0.3)' }}>
    {rows.map(([a, b, c], i) => <div key={i} style={{ display: 'flex', gap: 14, marginTop: i ? 12 : 0 }}>{[a, b, c].map((x, k) => <div key={k} style={{ flex: k === 1 ? 2 : 1, padding: '14px 18px', borderRadius: 8, background: '#2A3352', fontFamily: F.m, fontWeight: 700, fontSize: 36, color: k === 2 ? (x.includes('İPTAL') ? '#FF6B76' : x.includes('+') ? C.gold : '#7CF0C9') : '#fff', transform: k === 2 && Math.floor(t * 2) % 7 === i ? 'scaleY(0.6)' : undefined }}>{x}</div>)}</div>)}
  </div>
);
const Euro: React.FC<{ s?: number }> = ({ s = 64 }) => <div data-free style={{ width: s, height: s, borderRadius: 999, background: `radial-gradient(circle at 35% 30%, #FFE08A, ${C.gold} 45%, ${C.gold2})`, boxShadow: `inset 0 0 0 ${s * 0.07}px #FFD45E, 0 ${s * 0.08}px 0 #B87900`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: s * 0.5, color: '#B87900' }}>€</div>;
const Pass: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <div style={{ display: 'flex', width: 620 * s, height: 260 * s, borderRadius: 22 * s, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.18)', overflow: 'hidden' }}>
    <div style={{ flex: 1, padding: 26 * s, borderTop: `${14 * s}px solid ${C.blue}` }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 34 * s, color: C.ink }}>BİNİŞ KARTI</div><div style={{ marginTop: 10 * s, fontFamily: F.m, fontWeight: 700, fontSize: 28 * s, color: C.fg }}>IST → ••• · 14C</div><div style={{ marginTop: 14 * s, display: 'flex', gap: 3 * s, height: 50 * s }}>{Array.from({ length: 30 }, (_, i) => <div key={i} style={{ width: ((i * 7) % 3 + 1) * 2 * s, background: C.ink }} />)}</div></div>
    <div style={{ width: 150 * s, borderLeft: `${5 * s}px dashed ${C.panel2}`, background: '#E5ECFF', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 40 * s, color: C.blue }}>14C</div>
  </div>
);
const Coupon: React.FC<{ s?: number }> = ({ s = 1 }) => <div style={{ width: 380 * s, height: 180 * s, borderRadius: 18 * s, background: '#FFF1CC', border: `${5 * s}px dashed ${C.hi}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 40 * s, color: C.hi }}>UÇUŞ KUPONU</div>;

/* ════════ GİRİŞ (1.3x) ════════ */
const Delayed: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 410, top: 280 }}><Board t={t} rows={[['TK •••', 'İSTANBUL → •••', t >= 6 ? '+3:00' : 'ZAMANINDA'], ['PC •••', 'ANKARA → •••', 'ZAMANINDA']]} /></Spring>
    <Bob amp={4} style={{ left: 760, top: 640 }}><Plane s={1.2} /></Bob>
    <Pop3 t={t} at={6} text="3 SAAT RÖTAR" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    <Sfx at={6} name="alert" volume={0.4} />
  </AbsoluteFill>; };
const Cancelled: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, 2, 16)}px)` }}>
    <div style={{ position: 'absolute', left: 410, top: 360 }}><Board t={t} rows={[['TK •••', 'İSTANBUL → •••', t >= 2 ? 'İPTAL' : '+3:00']]} /></div>
    <Slam at={2} text="İPTAL" size={170} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={2} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const Sandwich: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 300, top: 360 }}><svg width="360" height="240" viewBox="0 0 180 120"><path d="M10 90 L90 20 L170 90 Z" fill="#E8B970" stroke="#B87900" strokeWidth="4" /><path d="M20 82 L160 82" stroke="#7ED3A8" strokeWidth="10" /><path d="M24 72 L156 72" stroke="#F2A7B5" strokeWidth="8" /></svg></Spring>
    <Spring at={5} style={{ left: 820, top: 400 }}><div style={{ transform: `rotate(${Math.sin(t / 4) * 6}deg)` }}><Coupon /></div></Spring>
    <Pop3 t={t} at={3} text="GEÇİŞTİRME" size={110} color={C.fg} style={{ left: 170, top: 100 }} />
    <Sfx at={5} name="paper" volume={0.3} />
  </AbsoluteFill>; };
const Rule600: React.FC = () => { const { t, T } = useShot(); const a = T('100'); const b = T('600');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 300 }}><Doc title="SHY-YOLCU YÖNETMELİĞİ" style={{ position: 'relative' }} /></Spring>
    {t >= a && <Count t={t} at={a} to={t >= b ? 600 : 100} d={t >= b ? 14 : 8} suffix=" €" style={{ left: 760, top: 340, fontSize: 220, color: C.hi, letterSpacing: '-0.04em' }} />}
    <Flock t={t} at={b} from={[1700, 200]} to={[1000, 480]} n={8} kind="coin" node={<Euro />} every={1.2} dur={14} arc={160} />
    <Pop3 t={t} at={b + 4} text="NAKİT TAZMİNAT" size={90} color={C.green} style={{ left: 760, top: 640 }} />
    <Sfx at={b} name="cash" volume={0.4} />
  </AbsoluteFill>; };
const TearCoupon: React.FC = () => { const { t, T } = useShot(); const n = T('nakit'); const tear = r(t, 2, 10, 'cubicIn');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 560, top: 380, clipPath: 'inset(0 50% 0 0)', transform: `translate(${-tear * 120}px, ${tear * 60}px) rotate(${-tear * 20}deg)` }}><Coupon s={1.4} /></div>
    <div style={{ position: 'absolute', left: 560, top: 380, clipPath: 'inset(0 0 0 50%)', transform: `translate(${tear * 120}px, ${tear * 60}px) rotate(${tear * 20}deg)` }}><Coupon s={1.4} /></div>
    <Burst t={t} at={8} x={830} y={500} n={14} colors={[C.hi, C.gold]} />
    {t >= n && <Flock t={t} at={n} from={[1700, 200]} to={[900, 520]} n={8} kind="note" every={1.2} dur={16} arc={180} />}
    <Pop3 t={t} at={4} text="KUPONA HAYIR" size={110} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={2} name="paper" volume={0.4} /><Sfx at={n} name="cash" volume={0.35} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const Exceptions: React.FC = () => { const { t, T } = useShot(); const k = T('teknik arıza');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 300 }}><div style={{ width: 640, height: 420, borderRadius: 30, background: '#F6F7FB', padding: 30, opacity: 0.85 }}><svg width="300" height="200" viewBox="0 0 150 100"><path d="M30 70 Q10 70 14 52 Q14 34 36 36 Q44 14 70 20 Q94 10 104 34 Q130 32 128 56 Q130 72 108 72 Z" fill="#8A93AD" /><path d="M70 72 L58 96 L76 86 L66 104" stroke={C.gold} strokeWidth="6" fill="none" /></svg><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.dim }}>Olağanüstü hal · hariç</div></div></Spring>
    {t >= k && <Spring at={k} style={{ left: 1000, top: 300 }}><div style={{ width: 700, height: 420, borderRadius: 30, background: '#DDF6EE', padding: 30, boxShadow: `0 0 0 ${8 + Math.sin(t / 2) * 6}px rgba(15,175,147,0.25)` }}><svg width="200" height="200" viewBox="0 0 100 100" style={{ transform: `rotate(${Math.sin(t / 3) * 14}deg)` }}><path d="M64 10 A24 24 0 0 0 44 42 L10 76 A8 8 0 0 0 24 90 L58 56 A24 24 0 0 0 90 36 L76 46 L62 38 L54 24 Z" fill={C.teal} /></svg><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.green }}>Teknik / operasyonel → HAK VAR</div></div></Spring>}
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const Distances: React.FC = () => { const { t, T } = useShot(); const a = [['İÇ HAT', 100, T('iç hatlarda')], ['≤1500 KM', 250, T('1500')], ['≤3500 KM', 400, T('3500')], ['DAHA UZUN', 600, T('daha uzun')]] as const;
  return <AbsoluteFill>
    <Trail t={t} at={a[0][2]} d="M200 760 Q900 200 1700 700" color={C.blue} w={8} dur={Math.max(20, a[3][2] - a[0][2])} />
    {a.map(([l, v, at], i) => t < at ? null : <Spring key={l} at={at} style={{ left: 170 + i * 420, top: 300 + (i % 2) * 80 }}><div style={{ width: 360, padding: 26, borderRadius: 24, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', borderTop: `12px solid ${[C.teal, C.blue, C.purple, C.hi][i]}` }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 34, color: C.dim }}>{l}</div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.ink }}>{v} €</div></div></Spring>)}
    {t >= a[3][2] && <Flock t={t} at={a[3][2]} from={[1600, 200]} to={[1500, 560]} n={4} kind="coin" node={<Euro s={56} />} every={1.4} dur={12} arc={80} />}
    <div style={{ position: 'absolute', left: 200, top: 820, fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>karşılığı TL nakit</div>
    {a.map(([l, , at]) => <Sfx key={l} at={at} name="pop" volume={0.3} />)}
  </AbsoluteFill>; };
const Evidence: React.FC = () => { const { t, T } = useShot(); const f = T('fotoğrafla'); const y = T('yazılı belge');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 260 }}><Pass s={0.9} /></Spring>
    <Stamp t={t} at={4} text="ATMA!" size={70} style={{ left: 420, top: 520 }} />
    {t >= f - 4 && <Spring at={f - 4} style={{ left: 820, top: 200 }}><div style={{ transform: 'scale(0.75)', transformOrigin: '0 0' }}><Board t={t} rows={[['TK •••', 'İSTANBUL → •••', '+3:20']]} /></div></Spring>}
    <Flash t={t} at={f} />
    {t >= y && <Spring at={y} style={{ left: 1200, top: 420 }}><Doc title="GECİKME NEDENİ YAZISI" style={{ position: 'relative', transform: 'scale(0.9)', transformOrigin: '0 0' }} /></Spring>}
    <Sfx at={f} name="click" volume={0.45} /><Sfx at={y} name="paper" volume={0.3} />
  </AbsoluteFill>; };
const Care: React.FC = () => { const { t, T } = useShot(); const items = [['YEMEK-İÇECEK', T('2 saati'), C.hi], ['OTEL', T('otel'), C.purple], ['TRANSFER', T('transfer'), C.teal]] as const;
  return <AbsoluteFill>
    {items.map(([l, a, c], i) => t < a ? null : <Spring key={l} at={a} style={{ left: 200 + i * 540, top: 320 }}><div style={{ width: 460, height: 420, borderRadius: 30, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.14)', display: 'grid', placeItems: 'center', borderTop: `14px solid ${c}` }}>
      <div style={{ height: 200, display: 'grid', placeItems: 'center' }}>{i === 0 ? <svg width="220" height="160" viewBox="0 0 110 80"><rect x="6" y="40" width="98" height="10" rx="5" fill="#8A93AD" /><circle cx="40" cy="30" r="16" fill={C.hi} /><rect x="66" y="14" width="18" height="26" rx="4" fill={C.blue} /></svg> : i === 1 ? <svg width="220" height="160" viewBox="0 0 110 80"><rect x="6" y="40" width="98" height="24" rx="6" fill={C.purple} /><rect x="10" y="28" width="30" height="14" rx="6" fill="#fff" stroke="#8A93AD" strokeWidth="3" /><rect x="4" y="20" width="6" height="56" fill="#2A3352" /><rect x="100" y="40" width="6" height="36" fill="#2A3352" /></svg> : <svg width="240" height="160" viewBox="0 0 120 80" style={{ transform: `translateX(${Math.sin(t / 4) * 10}px)` }}><rect x="6" y="14" width="104" height="46" rx="10" fill={C.teal} />{[0, 1, 2, 3].map((k) => <rect key={k} x={14 + k * 24} y="22" width="18" height="14" rx="3" fill="#BFF0E4" />)}<circle cx="30" cy="62" r="10" fill="#2A3352" /><circle cx="90" cy="62" r="10" fill="#2A3352" /></svg>}</div>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 46, color: c }}>{l}</div><div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 28, color: C.green }}>ÜCRETSİZ</div>
    </div></Spring>)}
    {items.map(([l, a]) => <Sfx key={l} at={a} name="pop" volume={0.3} />)}
  </AbsoluteFill>; };
const CouponAnswer: React.FC = () => { const { t, T } = useShot(); const n = T('net cevap'); const k = T('Kupon kabul'); const e = T('verin'); const ans = 'Kupon kabul etmiyorum, SHY-Yolcu Yönetmeliği gereği nakit tazminat hakkımı saklı tutuyorum, gecikme yazımı verin.';
  return <AbsoluteFill>
    <Bob amp={4} style={{ left: 150, top: 120 }}><Person s={1} color={C.blue} style={{ position: 'relative' }} /></Bob>
    <Spring at={2} style={{ left: 320, top: 100 }}><div style={{ width: 900, padding: '24px 34px', borderRadius: 30, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', fontFamily: F.u, fontWeight: 700, fontSize: 40, color: C.fg }}>“Şu kuponu imzalayıp alın, nakit verilmiyor.”</div></Spring>
    <Bob amp={6} style={{ left: 1300, top: 140 }}><Coupon s={0.8} /></Bob>
    {t >= n - 4 && <Spring at={n - 4} d={12} origin="0% 0%" style={{ left: 260, top: 420 }}><div style={{ width: 1240, padding: '30px 40px', borderRadius: 24, background: '#fff', borderLeft: `14px solid ${C.green}`, boxShadow: '0 24px 60px rgba(15,23,42,0.18)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 28, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 12, fontFamily: F.u, fontWeight: 700, fontSize: 42, lineHeight: 1.3, color: C.fg }}>{typed(ans, t, k, e + 6)}</div>
    </div></Spring>}
    <Stamp t={t} at={e} text="NAKİT HAKKI SAKLI" color={C.green} size={54} style={{ left: 1140, top: 360 }} />
    <Sfx at={e} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const ToAirline: React.FC = () => { const { t } = useShot(); const f = r(t, 4, 20, 'cubicInOut');
  return <AbsoluteFill>
    <Trail t={t} at={4} d="M300 700 Q900 260 1420 460" color={C.hi} w={8} dur={20} />
    {f < 1 && t >= 4 && <svg data-free width="150" height="120" viewBox="0 0 100 80" style={{ position: 'absolute', left: 300 + f * 1100, top: 660 - Math.sin(f * Math.PI) * 300 - f * 180 }}><path d="M2 40 L98 2 L60 78 L48 50 Z" fill="#fff" stroke={C.fg} strokeWidth="4" strokeLinejoin="round" /></svg>}
    <Bob amp={4} style={{ left: 1400, top: 300 }}><Building label="HAVAYOLU" color={C.blue} style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0' }} /></Bob>
    <Pop3 t={t} at={1} text="RESMİ YAZILI BAŞVURU" size={90} color={C.hi} style={{ left: 170, top: 100 }} />
    <Sfx at={4} name="whoosh" volume={0.35} />
  </AbsoluteFill>; };
const CashWins: React.FC = () => { const { t, T } = useShot(); const n = T('nakit ödeme'); const tilt = t >= n ? 16 * Math.min(1.1, sp(t, n, 14)) : -6;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 950, top: 300, width: 20, height: 480, borderRadius: 10, background: '#2A3352' }} />
    <div style={{ position: 'absolute', left: 560, top: 290, width: 800, height: 16, borderRadius: 8, background: '#2A3352', transform: `rotate(${tilt}deg)` }}>
      <div style={{ position: 'absolute', left: -150, top: 20, transform: `rotate(${-tilt}deg)` }}><Coupon s={0.7} /></div>
      <div style={{ position: 'absolute', right: -110, top: 20, transform: `rotate(${-tilt}deg)`, display: 'flex', gap: 8 }}>{[0, 1, 2].map((i) => <Euro key={i} s={80} />)}</div>
    </div>
    <Slam at={n} text="NAKİT İSTE" size={130} color={C.green} style={{ left: 170, top: 100 }} />
    <Burst t={t} at={n + 6} x={1450} y={540} n={14} colors={[C.gold, C.green]} />
    <Sfx at={n} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const ToShgm: React.FC = () => { const { t, T } = useShot(); const items = [['TAKİP NO', T('takip')], ['BİNİŞ KARTI', T('biniş kartın')], ['RET CEVABI', T('ret')]] as const; const u = T('ücretsiz');
  return <AbsoluteFill>
    {items.map(([l, a], i) => t < a ? null : <Spring key={l} at={a} style={{ left: 170, top: 240 + i * 160 }}><div style={{ padding: '22px 34px', borderRadius: 16, background: [C.blue, C.purple, C.red][i], fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#fff' }}>{l}</div></Spring>)}
    <Bob amp={4} style={{ left: 1200, top: 260 }}><Building label="SHGM" color="#2A3352" style={{ position: 'relative' }} /></Bob>
    {items.map(([l, a], i) => <Flock key={l} t={t} at={a + 6} from={[560, 280 + i * 160]} to={[1400, 420]} n={1} kind="note" node={<div style={{ width: 90, height: 116, borderRadius: 10, background: '#fff', border: '4px solid #2A3352' }} />} dur={14} arc={120} />)}
    {t >= u && <Spring at={u} style={{ left: 1160, top: 720 }}><div style={{ padding: '18px 34px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff' }}>ÜCRETSİZ ŞİKAYET</div></Spring>}
    {items.map(([l, a]) => <Sfx key={l} at={a} name="pop" volume={0.3} />)}
  </AbsoluteFill>; };
const PassCard: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta');
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    {t >= k && <Spring at={k} d={16} style={{ left: 300, top: 300 }}><div style={{ display: 'flex', width: 1300, borderRadius: 30, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.2)', overflow: 'hidden' }}>
      <div style={{ flex: 1, padding: 44, borderTop: `14px solid ${C.blue}` }}>
        <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>TAZMİNAT BİNİŞ KARTI</div>
        {['100 · 250 · 400 · 600 € (karşılığı TL)', 'Kanıt: biniş kartı + pano + yazı', 'Kupon değil nakit → 30 gün → SHGM'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 34, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 4, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
      </div>
      <div style={{ width: 220, borderLeft: `6px dashed ${C.panel2}`, background: '#E5ECFF', display: 'grid', placeItems: 'center' }}><div style={{ transform: 'rotate(-90deg)', fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.blue, whiteSpace: 'nowrap' }}>600 €</div></div>
    </div></Spring>}
    {t >= k && <div style={{ position: 'absolute', left: 300, top: 300 }}><Shine t={t} at={k + 24} w={1300} h={360} r={30} /></div>}
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const RejectTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="HAVAYOLU REDDERSE?" size={110} color={C.red} style={{ left: 140, top: 170 }} />
    <Bob amp={8} style={{ left: 220, top: 420 }}><Plane s={1.2} /></Bob>
    {t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.hi }}>B PLANI</div></Spring>}
  </AbsoluteFill>; };
const ThirtyDays: React.FC = () => { const { t, T } = useShot(); const k = T('iki resmi'); const d = Math.min(30, Math.floor(t / 1.2) + 1);
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 300 }}><div style={{ width: 400, height: 420, borderRadius: 28, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.18)', overflow: 'hidden' }}><div style={{ height: 110, background: C.red, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff' }}>CEVAP YOK</div><div style={{ display: 'grid', placeItems: 'center', height: 310, fontFamily: F.d, fontWeight: 900, fontSize: 160, color: C.ink }}>{d}</div></div></Spring>
    {t >= k && ['?', '?'].map((q, i) => <Spring key={i} at={k + i * 3} style={{ left: 820 + i * 460, top: 320 }}><div style={{ position: 'relative' }}><Building color={i ? C.purple : '#2A3352'} style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0' }} /><div style={{ position: 'absolute', left: 130, top: -60, fontFamily: F.d, fontWeight: 900, fontSize: 110, color: C.hi }}>{q}</div></div></Spring>)}
  </AbsoluteFill>; };
const PlanB: React.FC = () => { const { t, T } = useShot(); const h = T('haklılık'); const k = T('Tüketici'); const p = T('tahsil');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 300 }}><Building label="SHGM" color="#2A3352" style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring>
    {t >= h && <Spring at={h} style={{ left: 560, top: 280 }}><Doc title="HAKLILIK RAPORU" style={{ position: 'relative' }} /></Spring>}
    <Stamp t={t} at={h + 6} text="HAKLI" color={C.green} size={60} style={{ left: 600, top: 520 }} />
    {t >= k && <Spring at={k} style={{ left: 1000, top: 300 }}><Building label="HAKEM HEYETİ" color={C.purple} style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring>}
    {t >= p && <><div style={{ position: 'absolute', left: 1360, top: 680, transform: 'scale(0.5)', transformOrigin: '0 0' }}><BankCard glow style={{ position: 'relative' }} /></div><Flock t={t} at={p} from={[1160, 400]} to={[1500, 740]} n={8} kind="note" every={1.2} dur={14} arc={140} /></>}
    <Slam at={p} text="KESİN TAHSİL" size={100} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={h + 6} name="stamp" volume={0.4} /><Sfx at={p} name="cash" volume={0.4} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const a = T('30 gündür'); const b = T('2 ila 4'); const prog = t >= b ? 0.5 + 0.5 * r(t, b, 22) : t >= a ? 0.5 * r(t, a, 18) : 0;
  return <AbsoluteFill>
    <Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400, height: 20, borderRadius: 10, background: C.panel2 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400 * prog, height: 20, borderRadius: 10, background: C.teal }} />
    <div style={{ position: 'absolute', left: 200 + 1400 * prog - 75, top: 470 }}><Plane s={0.5} /></div>
    {t >= a && <Spring at={a} style={{ left: 260, top: 600 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.blue }}>30 GÜN</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Havayolunun yasal cevap süresi</div></Spring>}
    {t >= b && <Spring at={b} style={{ left: 980, top: 600 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.green }}>2–4 AY</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>SHGM + hakem heyeti (ortalama)</div></Spring>}
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const i = T('internet'); const k = T('14');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 360 }}><Plane s={1} color={C.teal} /></Spring>
    <Burst t={t} at={2} x={320} y={430} n={12} colors={[C.teal, C.gold]} />
    {t >= i && <Spring at={i} style={{ left: 760, top: 340 }}><div style={{ position: 'relative', width: 360, height: 300 }}><div style={{ position: 'absolute', left: 0, top: 70, width: 360, height: 230, borderRadius: 16, background: '#D9A45A' }} /><div style={{ position: 'absolute', left: -10, top: 40, width: 380, height: 40, borderRadius: 8, background: '#E8B970' }} /></div></Spring>}
    {t >= k && <Spring at={k} style={{ left: 1260, top: 320 }}><div style={{ width: 300, height: 300, borderRadius: 999, background: C.teal, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 110, color: '#fff' }}>14</div></Spring>}
    <Slam at={k} text="KOŞULSUZ İADE" size={90} color={C.hi} style={{ left: 170, top: 110 }} />
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş ──
  { at: 'Uçağın 3 saatten', C: Delayed, sfx: 'whoosh', host: [{ g: 'point', e: 'normal' }] },
  { at: 'seferin iptal', C: Cancelled, shake: true, sfx: 'impact', host: [{ g: 'facepalm', e: 'saskin' }] },
  { at: 'sandviç', C: Sandwich, host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'Sivil Havacılık', C: Rule600, flash: true, uses: ['100', '600'], host: [{ g: 'celebrate', e: 'mutlu' }] },
  { at: 'kupon tuzağını', C: TearCoupon, uses: ['nakit'], host: [{ g: 'stop', e: 'ciddi', place: 'cornerL', flip: false }] },
  // ── tutar ──
  chapter('Öncelikle', { kicker: 'Öncelikle', title: 'Hak kazandığın tazminat tutarını bil', titleAt: 'tazminat' }),
  { at: 'Şiddetli fırtına', C: Exceptions, uses: ['teknik arıza'], host: [{ g: 'explain' }] },
  { at: 'iç hatlarda', C: Distances, uses: ['1500', '3500', 'daha uzun'], host: [{ g: 'explain' }, { at: 'daha uzun', g: 'celebrate', e: 'mutlu' }] },
  // ── kanıt ──
  chapter('Bunun yanında', { kicker: 'Bunun yanında', title: 'Havalimanında ücretsiz bakım ve kanıt topla', titleAt: 'havalimanında' }),
  { at: 'Biniş kartını', C: Evidence, uses: ['fotoğrafla', 'yazılı belge'], host: [{ g: 'stop', e: 'ciddi' }, { at: 'fotoğrafla', g: 'thumbs', e: 'goz-kirp' }] },
  { at: 'Ayrıca 2 saati', C: Care, uses: ['otel', 'transfer'], host: [{ g: 'explain', e: 'mutlu' }] },
  { at: 'Havalimanı görevlisi', C: CouponAnswer, caption: false, uses: ['net cevap', 'Kupon kabul', 'verin'], host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] },
  { at: 'Şimdi resmi yazılı', C: ToAirline, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  // ── başvuru ──
  chapter('Gelelim asıl', { kicker: 'Gelelim asıl kısma', title: 'Havayoluna resmi yazılı başvuru yap', titleAt: 'havayoluna' }),
  form('Havayolunun web', {
    brand: 'Havayolu sitesi', title: 'Tazminat Formu',
    fields: [
      { label: 'PNR / bilet no', value: 'ABC••• / •••-••••••••', at: 'PNR' },
      { label: 'Talep', value: 'SHY-Yolcu gereği nakit tazminat', at: 'nakit' },
      { label: 'Ekler', value: 'Biniş kartı + IBAN', at: 'biniş' },
    ],
    save: { label: 'Gönder', at: 'yükle' }, success: 'Başvuru alındı',
  }),
  { at: 'Havayolu nakit yerine', C: CashWins, uses: ['nakit ödeme'], host: [{ g: 'slam', e: 'ciddi' }] },
  ask('Senin de uçağın', { question: 'Uçağın rötar yapıp sadece bir sandviçle geçiştirildiğin oldu mu?', hintAt: 'aşağıya' }),
  // ── SHGM ──
  chapter('Bir diğer önemli', { kicker: 'Bir diğer önemli nokta', title: '30 günde cevap yoksa SHGM’ye başvur', titleAt: '30', tone: 'red' }),
  search('e-Devlet arama', { query: 'Sivil Havacılık Genel Müdürlüğü Yolcu Hakları Başvurusu', type: 'Sivil', typeEnd: 'yaz', result: { title: 'Yolcu Hakları Başvurusu', org: 'Sivil Havacılık Genel Müdürlüğü' }, click: 'Uygulamaya' }),
  { at: 'Havayolundan aldığın', C: ToShgm, uses: ['takip', 'biniş kartın', 'ret', 'ücretsiz'], host: [{ g: 'explain' }, { at: 'ücretsiz', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Çoğu rehber', C: PassCard, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Mesafeye göre', {
    title: 'UÇUŞ TAZMİNAT KARTI',
    items: [
      { text: 'İç hat 100 € · ≤1500 km 250 €', at: 'Mesafeye' },
      { text: '≤3500 km 400 € · uzun 600 €', at: 'Euro' },
      { text: 'Biniş kartı + pano fotoğrafı', at: 'tazminat' },
      { text: 'Kupon değil nakit', at: 'unutmamak' },
      { text: '30 gün → SHGM', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'B PLANI',
  }),
  midCta('Haklarını tek tek', { at: 'abone', next: 'B PLANI', Teaser: RejectTeaser }),
  { at: 'Peki havayolu 30', C: ThirtyDays, uses: ['iki resmi'], host: [{ g: 'think', e: 'suphe' }] },
  // ── B planı ──
  chapter('Son olarak', { kicker: 'Son olarak', title: 'B planı', titleAt: 'B' }),
  { at: 'SHGM incelemesi', C: PlanB, uses: ['haklılık', 'Tüketici', 'tahsil'], host: [{ g: 'explain' }, { at: 'tahsil', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['30 gündür', '2 ila 4'], host: [{ g: 'explain' }] },
  { at: 'Uçuş rötarı ve iptalinde', C: Bridge, uses: ['internet', '14'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'internet', g: 'point', e: 'saskin' }] },
];
