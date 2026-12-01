/** VID_013 · İnternet alışverişinde 14 gün cayma ve "kutu açıldı" reddi — videoya özel, canlı hareketli çekimler. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, Bubble, C, Doc, F, Person, Phone, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, search, table, typed } from '../../tempo/kits';
import { Flash, Label, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';

export const META: TempoMeta = {
  id: 'VID_013',
  title: 'İnternet Alışverişinde İade Reddine İtiraz Nasıl Yapılır? 14 Gün Cayma Hakkı Rehberi',
  category: 'Tüketici · Cayma hakkı',
  speed: { hookEnd: 'baştan bozalım', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'İNTERNET ALIŞVERİŞİ', lines: [{ text: 'KUTU AÇILDI?' }, { text: 'YİNE İADE', tone: 'gold' }, { text: '14 GÜN', tone: 'red' }], badge: 'KOŞULSUZ' },
  endAt: 'Ekrandaki videoda',
};

/* ── bu videoya özel çizimler ── */
const Parcel: React.FC<{ open?: number; s?: number; style?: React.CSSProperties; label?: string }> = ({ open = 0, s = 1, style, label }) => (
  <div style={{ position: 'absolute', width: 360 * s, height: 300 * s, ...style }}>
    <div style={{ position: 'absolute', left: 0, top: 70 * s, width: 360 * s, height: 230 * s, borderRadius: 16 * s, background: '#D9A45A', boxShadow: 'inset -20px 0 0 rgba(0,0,0,0.08)' }}>
      <div style={{ position: 'absolute', left: 160 * s, top: 0, width: 40 * s, height: 230 * s, background: open ? '#C48E44' : '#F4E1B5' }} />
      {label && <div style={{ position: 'absolute', left: 20 * s, bottom: 20 * s, padding: `${6 * s}px ${12 * s}px`, borderRadius: 8 * s, background: '#fff', fontFamily: F.m, fontSize: 18 * s, color: C.fg }}>{label}</div>}
    </div>
    <div style={{ position: 'absolute', left: 0, top: 40 * s, width: 180 * s, height: 40 * s, background: '#E8B970', borderRadius: 8 * s, transformOrigin: '0% 100%', transform: `rotate(${-open * 120}deg)` }} />
    <div style={{ position: 'absolute', left: 180 * s, top: 40 * s, width: 180 * s, height: 40 * s, background: '#E8B970', borderRadius: 8 * s, transformOrigin: '100% 100%', transform: `rotate(${open * 120}deg)` }} />
  </div>
);
const Truck: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg width="300" height="170" viewBox="0 0 300 170" style={{ position: 'absolute', ...style }}><rect x="0" y="10" width="190" height="120" rx="14" fill={C.blue} /><path d="M190 50 H250 L295 95 V130 H190 Z" fill="#2A3352" /><circle cx="60" cy="140" r="26" fill="#2A3352" /><circle cx="240" cy="140" r="26" fill="#2A3352" /><text x="95" y="80" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="30" fill="#fff">KARGO</text></svg>
);
const Cal14: React.FC<{ t: number; at: number; s?: number }> = ({ t, at, s = 1 }) => { const d = Math.min(14, Math.max(1, Math.floor((t - at) / 1.5) + 1));
  return <div style={{ width: 340 * s, height: 360 * s, borderRadius: 28 * s, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.18)', overflow: 'hidden' }}><div style={{ height: 96 * s, background: C.teal, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 44 * s, color: '#fff' }}>GÜN</div><div style={{ display: 'grid', placeItems: 'center', height: 264 * s, fontFamily: F.d, fontWeight: 900, fontSize: 170 * s, color: d >= 14 ? C.hi : C.ink }}>{d}</div></div>; };

/* ════════ GİRİŞ (1.3x) ════════ */
const Delivery: React.FC = () => { const { t } = useShot(); const drop = Math.min(1.04, sp(t, 0, 14));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 140, top: 780, width: 1640, height: 16, borderRadius: 8, background: '#C9CFDF' }} />
    <Parcel s={1.3} label="SİPARİŞ #••••" style={{ left: 720, top: 400 - (1 - drop) * 300, transform: `scale(${1 + (drop > 1 ? 0.04 : 0)}, ${1 - (drop > 1 ? 0.06 : 0)})`, transformOrigin: '50% 100%' }} />
    <Burst t={t} at={10} x={960} y={790} n={10} colors={['#C9CFDF', '#9AA6C0']} reach={160} />
    <Truck style={{ left: 1300 + r(t, 6, 20, 'cubicIn') * 400, top: 620 }} />
    <Sfx at={10} name="impact" volume={0.35} />
  </AbsoluteFill>; };
const Unboxed: React.FC = () => { const { t, T } = useShot(); const i = T('iade'); const open = r(t, 0, 10, 'backOut');
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, i)}px)` }}>
    <Parcel s={1.3} open={open} style={{ left: 720, top: 400 }} />
    {Array.from({ length: 6 }, (_, k) => { const p = r(t, 4 + k, 14); return <div key={k} data-free style={{ position: 'absolute', left: 900 + Math.cos(k) * 220 * p, top: 420 - p * 200 + Math.sin(k * 2) * 40, width: 120, height: 70, borderRadius: 30, background: 'rgba(191,211,242,0.65)', border: '3px solid rgba(255,255,255,0.9)', transform: `rotate(${p * 90 * (k % 2 ? 1 : -1)}deg)`, opacity: 1 - p }} />; })}
    {t >= i && <div style={{ position: 'absolute', left: 760, top: 340, border: `16px solid ${C.red}`, borderRadius: 18, padding: '4px 30px', fontFamily: F.d, fontWeight: 900, fontSize: 96, color: C.red, background: 'rgba(255,255,255,0.92)', transform: `rotate(-10deg) scale(${Math.max(0, sp(t, i, 10))})` }}>İADE YOK</div>}
    <Sfx at={2} name="paper" volume={0.35} /><Sfx at={i} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const BreaksLaw: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Rings t={t} x={960} y={540} color={C.red} max={420} n={3} />
    <Spring at={0} d={12} style={{ left: 760, top: 300 }}><div style={{ width: 400, height: 480, borderRadius: 24, background: C.edv, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 70, color: '#fff' }}>KANUN</div></Spring>
    <svg data-free width="400" height="480" viewBox="0 0 400 480" style={{ position: 'absolute', left: 760, top: 300 }}><path d={`M200 0 L170 ${120 * r(t, 6, 8)} L230 ${220 * r(t, 6, 8)} L180 ${340 * r(t, 6, 10)} L210 ${480 * r(t, 6, 12)}`} stroke="#fff" strokeWidth="10" fill="none" /></svg>
    <Pop3 t={t} at={4} text="KANUNU ÇİĞNİYOR" size={110} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={6} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const FourteenDays: React.FC = () => { const { t, T } = useShot(); const g = T('14');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 300 }}><Doc title="MESAFELİ SATIŞLAR YÖNETMELİĞİ" style={{ position: 'relative' }} /></Spring>
    {t >= g - 2 && <Spring at={g - 2} style={{ left: 760, top: 300 }}><Cal14 t={t} at={g - 2} /></Spring>}
    <Pop3 t={t} at={g + 4} text="KOŞULSUZ" size={110} color={C.green} style={{ left: 1160, top: 420 }} />
    <Sfx at={g} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const HygieneTrap: React.FC = () => { const { t, T } = useShot(); const b = T('bozalım'); const snap = r(t, 2, 5, 'cubicIn'); const brk = r(t, b, 10, 'expoOut');
  return <AbsoluteFill>
    {Array.from({ length: 8 }, (_, i) => { const y = ((t * 3 + i * 60) % 420); return <div key={i} data-free style={{ position: 'absolute', left: 500 + i * 120, top: 760 - y, width: 50 + (i % 3) * 20, height: 50 + (i % 3) * 20, borderRadius: 99, border: '4px solid rgba(47,107,255,0.4)', background: 'rgba(191,211,242,0.35)', opacity: 1 - y / 420 }} />; })}
    <svg data-free width="900" height="400" viewBox="0 0 900 400" style={{ position: 'absolute', left: 510, top: 400 }}>
      <g transform={`translate(${-brk * 200} ${brk * 60}) rotate(${-60 * (1 - snap) - brk * 25} 450 300)`}><path d="M450 300 L150 300 Q170 200 230 200 Z" fill="#8A93AD" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${200 + k * 60} 300 l26 -50 l26 50 Z`} fill="#5E6A94" />)}</g>
      <g transform={`translate(${brk * 200} ${brk * 60}) rotate(${60 * (1 - snap) + brk * 25} 450 300)`}><path d="M450 300 L750 300 Q730 200 670 200 Z" fill="#8A93AD" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${490 + k * 60} 300 l26 -50 l26 50 Z`} fill="#5E6A94" />)}</g>
    </svg>
    <Pop3 t={t} at={1} text="HİJYEN TUZAĞI" size={120} color={C.red} style={{ left: 170, top: 100 }} />
    <Burst t={t} at={b} x={960} y={680} n={16} />
    <Slam at={b} text="BOZALIM" size={130} color={C.green} style={{ left: 170, top: 260 }} />
    <Sfx at={2} name="impact" volume={0.35} /><Sfx at={b} name="stamp" volume={0.4} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const NoReason: React.FC = () => { const { t, T } = useShot(); const s = T('sebep'); const back = r(t, s + 4, 24, 'cubicInOut');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 280 }}><Cal14 t={t} at={0} /></Spring>
    <Parcel s={0.9} style={{ left: 760 + back * 600, top: 420 - Math.sin(back * Math.PI) * 160 }} />
    <Trail t={t} at={s + 2} d="M800 560 Q1100 260 1500 520" color={C.teal} w={10} dur={20} />
    <Bob amp={4} style={{ left: 1420, top: 360 }}><Building label="SATICI" color="#5E6A94" style={{ position: 'relative', transform: 'scale(0.7)', transformOrigin: '0 0' }} /></Bob>
    <Pop3 t={t} at={s} text="SEBEPSİZ İADE" size={110} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={s + 4} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const Exceptions: React.FC = () => { const { t, T } = useShot(); const bad = [['İÇ GİYİM', T('İç giyim')], ['KÜPE', T('küpe')], ['KULAK İÇİ KULAKLIK', T('kulak içi')], ['TEK KULLANIMLIK KOZMETİK', T('kozmetik')], ['KİŞİYE ÖZEL', T('kişiye özel')]] as const; const good = [['ELEKTRONİK', T('elektronik')], ['GİYİM', T('giyim veya')], ['EV EŞYASI', T('ev eşyasını')]] as const; const a = T('asla');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 140, top: 120, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.red }}>İSTİSNALAR</div>
    {bad.map(([l, at], i) => t < at ? null : <Spring key={l} at={at} style={{ left: 140 + (i % 2) * 420, top: 190 + Math.floor(i / 2) * 120 }}><div style={{ width: 390, padding: '18px 22px', borderRadius: 16, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 30, color: C.red }}>✕ {l}</div></Spring>)}
    <div style={{ position: 'absolute', left: 1040, top: 120, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.green, opacity: t >= good[0][1] ? 1 : 0 }}>İADE EDİLİR</div>
    {good.map(([l, at], i) => t < at ? null : <Spring key={l} at={at} style={{ left: 1040, top: 190 + i * 120 }}><div style={{ width: 560, padding: '18px 22px', borderRadius: 16, background: '#DDF6EE', fontFamily: F.d, fontWeight: 900, fontSize: 34, color: C.green }}>✓ {l}</div></Spring>)}
    {t >= a && <Spring at={a} style={{ left: 300, top: 700 }}><div style={{ padding: '20px 40px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 52, color: '#fff' }}>KUTUYU AÇMAK HAKKI BİTİRMEZ</div></Spring>}
    {[...bad, ...good].map(([l, at]) => <Sfx key={l} at={at} name="pop" volume={0.2} />)}
  </AbsoluteFill>; };
const PhotoShip: React.FC = () => { const { t, T } = useShot(); const f = T('fotoğraf'); const k = T('teslim fişini'); const go = r(t, k + 10, 24, 'cubicIn');
  return <AbsoluteFill>
    <Parcel s={1.1} style={{ left: 300, top: 360, transform: `translateX(${go * 900}px) scale(${1 - go * 0.5})`, opacity: 1 - go * 0.6 }} />
    {t >= f && <Spring at={f} style={{ left: 330, top: 240 }}><div style={{ padding: '10px 22px', borderRadius: 12, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 34, color: '#fff' }}>HASARSIZ ✓</div></Spring>}
    <Flash t={t} at={f} />
    {t >= k && <Spring at={k} style={{ left: 1100, top: 220 }}><div style={{ width: 420, padding: 28, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.18)', fontFamily: F.m, fontSize: 24, color: C.fg }}><div style={{ fontWeight: 700, fontSize: 30 }}>KARGO TESLİM FİŞİ</div><div style={{ marginTop: 10 }}>Takip: ••••••</div><div>Tarih: ••.••.2025</div></div></Spring>}
    <Truck style={{ left: 1200 + go * 300, top: 640 }} />
    <Sfx at={f} name="click" volume={0.45} /><Sfx at={k} name="paper" volume={0.3} />
  </AbsoluteFill>; };
const EmailReply: React.FC = () => { const { t, T } = useShot(); const n = T('net cevap'); const y = T('Yasal inceleme'); const e = T('iletin'); const ans = 'Yasal inceleme hakkımı kullandım, 14 gün içinde koşulsuz cayma hakkım vardır, ret kararınızı yazılı iletin.';
  return <AbsoluteFill>
    <Win w={1400} h={720} style={{ left: 260, top: 140 }}>
      <div style={{ height: 70, background: '#2A3352', display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: '#fff' }}>Satıcı mesajları</div>
      <div style={{ margin: '28px 30px 0', maxWidth: 900, padding: '22px 28px', borderRadius: '26px 26px 26px 6px', background: '#E3E7EF', fontFamily: F.u, fontWeight: 700, fontSize: 36, lineHeight: 1.3, color: C.fg, transform: `scale(${Math.max(0, sp(t, 2, 12))})`, transformOrigin: '0 0' }}>Kutusunu ve jelatinini açmışsınız, hijyen gerekçesiyle iade alamayız.</div>
      {t >= n - 4 && <div style={{ position: 'absolute', right: 30, top: 280, width: 960, padding: '22px 28px', borderRadius: '26px 26px 6px 26px', background: '#DDF6EE', border: `4px solid ${C.green}`, fontFamily: F.u, fontWeight: 800, fontSize: 38, lineHeight: 1.3, color: C.fg, transform: `scale(${Math.max(0, sp(t, n - 4, 12))})`, transformOrigin: '100% 0' }}><div style={{ fontSize: 24, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>{typed(ans, t, y, e + 6)}</div>}
    </Win>
    <Stamp t={t} at={e} text="YAZILI İLETİN" color={C.green} size={58} style={{ left: 300, top: 740 }} />
    <Sfx at={2} name="notify" volume={0.3} /><Sfx at={e} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const FolderFill: React.FC = () => { const { t } = useShot(); const open = r(t, 0, 10, 'backOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 1200, top: 460, width: 480, height: 340, borderRadius: 24, background: C.gold }}><div style={{ position: 'absolute', left: 24, top: -40, width: 200, height: 56, borderRadius: '14px 14px 0 0', background: '#E5A800' }} /><div style={{ position: 'absolute', left: 30, bottom: 26, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink }}>KANIT DOSYASI</div></div>
    <div style={{ position: 'absolute', left: 1200, top: 460, width: 480, height: 120, borderRadius: 24, background: '#FFD45E', transformOrigin: '50% 100%', transform: `rotateX(${open * 60}deg)` }} />
    <Flock t={t} at={2} from={[300, 800]} to={[1440, 540]} n={5} kind="note" node={<div style={{ width: 110, height: 140, borderRadius: 10, background: '#fff', border: '4px solid #2A3352' }} />} every={2.4} dur={20} arc={240} />
    <Pop3 t={t} at={1} text="KANIT DOSYASI" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    <Sfx at={2} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const ReturnedPdf: React.FC = () => { const { t, T } = useShot(); const g = T('geri gönderirse'); const items = [['RET MESAJI', T('ret mesajının')], ['SİPARİŞ DETAYI', T('sipariş detayının')], ['E-FATURA', T('e-faturanın')]] as const; const p = T('PDF'); const merge = r(t, p, 14, 'cubicInOut'); const back = r(t, g, 20, 'cubicInOut');
  return <AbsoluteFill>
    <Truck style={{ left: 1500 - back * 1200, top: 760, transform: 'scaleX(-1)' }} />
    <Parcel s={0.6} label="GERİ" style={{ left: 1540 - back * 1200, top: 640 }} />
    {items.map(([l, a], i) => t < a ? null : <div key={l} style={{ position: 'absolute', left: 200 + i * 420 + merge * (760 - 200 - i * 420), top: 240 + merge * 60, transform: `scale(${Math.max(0, sp(t, a, 12)) * (1 - merge * 0.3)}) rotate(${(1 - merge) * (i - 1) * 5}deg)`, opacity: 1 - merge * 0.85 }}><Phone head={l} style={{ position: 'relative', transform: 'scale(0.5)', transformOrigin: '0 0' }} /></div>)}
    {t >= p + 10 && <Spring at={p + 10} style={{ left: 820, top: 260 }}><div style={{ width: 300, height: 380, borderRadius: 20, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.2)', display: 'grid', placeItems: 'center' }}><div style={{ padding: '10px 24px', borderRadius: 10, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: '#fff' }}>PDF</div></div></Spring>}
    {t >= p + 10 && <div style={{ position: 'absolute', left: 820, top: 260 }}><Shine t={t} at={p + 18} w={300} h={380} /></div>}
    {items.map(([l, a]) => <Sfx key={l} at={a} name="pop" volume={0.25} />)}<Sfx at={p + 10} name="success" volume={0.3} />
  </AbsoluteFill>; };
const Explain: React.FC = () => { const { t, T } = useShot(); const k = T('6502'); const i = T('inceleme'); const y = T('yükle');
  return <AbsoluteFill>
    <Win w={1000} h={600} style={{ left: 170, top: 200 }}>
      <div style={{ height: 76, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>Hakem Heyeti · Açıklama</div>
      <div style={{ margin: 30, padding: 26, minHeight: 260, borderRadius: 16, border: '3px solid #C9CFDF', fontFamily: F.u, fontWeight: 700, fontSize: 34, lineHeight: 1.5, color: C.fg }}>
        <div>{typed('Teslimden itibaren 14 gün içinde cayma hakkımı kullandım.', t, 2, k)}</div>
        {t >= k && <div>{typed('6502 s. Kanun gereği.', t, k, k + 8)}</div>}
        {t >= i && <div>{typed('Kutu açılımı inceleme amaçlıdır.', t, i, i + 12)}</div>}
      </div>
    </Win>
    <Label style={{ left: 170, top: 820 }} />
    <Parcel s={0.8} open={r(t, y - 4, 8)} style={{ left: 1320, top: 480 }} />
    <Flock t={t} at={y} from={[1100, 300]} to={[1460, 560]} n={4} kind="note" node={<div style={{ width: 80, height: 100, borderRadius: 8, background: '#fff', border: '4px solid #2A3352' }} />} every={2} dur={14} arc={100} />
    <Sfx at={y} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const BoxCard: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta'); const open = r(t, k - 6, 10, 'backOut');
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    <Parcel s={1.4} open={open} style={{ left: 200, top: 440 }} />
    {t >= k && <Spring at={k} d={16} origin="0% 100%" style={{ left: 820, top: 300 }}><div style={{ width: 820, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>14 GÜN CAYMA KARTI</div>
      {['Kutuyu açmak hakkı bitirmez', 'Siparişlerim → İade Talebi', 'Ret → hakem heyeti'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 36, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 4, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
    </div></Spring>}
    <Burst t={t} at={k} x={560} y={500} n={12} colors={[C.gold, C.teal]} />
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const VerdictTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="KARAR ÇIKTI AMA…" size={110} color={C.red} style={{ left: 140, top: 170 }} />
    <Bob amp={8} style={{ left: 200, top: 380 }}><Doc title="HEYET KARARI" style={{ position: 'relative' }} /></Bob>
    <Stamp t={t} at={4} text="LEHİNE" color={C.green} size={56} style={{ left: 230, top: 600 }} />
    {t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.hi }}>SON AŞAMA</div></Spring>}
  </AbsoluteFill>; };
const StillNotPaid: React.FC = () => { const { t, T } = useShot(); const y = T('yatırmazsa');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 300 }}><Doc title="HEYET KARARI" style={{ position: 'relative' }} /></Spring>
    <Stamp t={t} at={6} text="LEHİNE" color={C.green} size={60} style={{ left: 230, top: 520 }} />
    <Bob amp={4} style={{ left: 1000, top: 300 }}><Building label="SATICI" color="#5E6A94" style={{ position: 'relative' }} /></Bob>
    {t >= y && <Spring at={y} style={{ left: 1100, top: 720 }}><div style={{ padding: '14px 28px', borderRadius: 14, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 46, color: C.red }}>0 TL ÖDEME</div></Spring>}
    <Slam at={y + 4} text="YİNE ÖDEMEZSE?" size={100} color={C.hi} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const Enforce: React.FC = () => { const { t, T } = useShot(); const u = T('ücretsizdir'); const d = T('15 gün'); const i = T('icra'); const f = T('faiziyle'); const left = t < d ? 15 : Math.max(0, 15 - Math.floor((t - d) / 1.2));
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, i)}px)` }}>
    {t >= u && <Spring at={u} style={{ left: 200, top: 260 }}><div style={{ padding: '18px 36px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: '#fff' }}>BAŞVURU 0 TL</div></Spring>}
    {t >= d && <Spring at={d} style={{ left: 200, top: 420 }}><div style={{ width: 320, height: 320, borderRadius: 999, background: '#fff', border: `14px solid ${C.hi}`, display: 'grid', placeItems: 'center' }}><div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, color: C.hi }}><div style={{ fontSize: 130, lineHeight: 1 }}>{left}</div><div style={{ fontSize: 32 }}>GÜN</div></div></div></Spring>}
    {t >= i && <Stamp t={t} at={i} text="İCRA TAKİBİ" size={80} style={{ left: 760, top: 360 }} />}
    <Burst t={t} at={i} x={1000} y={420} n={16} />
    {t >= f && <Flock t={t} at={f} from={[1200, 520]} to={[1600, 820]} n={7} kind="note" every={1.5} dur={18} arc={200} />}
    <Pop3 t={t} at={f} text="+ FAİZİYLE" size={100} color={C.green} style={{ left: 760, top: 620 }} />
    <Sfx at={i} name="stamp" volume={0.45} /><Sfx at={f} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const d = T('14 gün'); const h = T('2 ila 4'); const prog = t >= h ? 0.5 + 0.5 * r(t, h, 22) : t >= d ? 0.5 * r(t, d, 18) : 0;
  return <AbsoluteFill>
    <Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400, height: 20, borderRadius: 10, background: C.panel2 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400 * prog, height: 20, borderRadius: 10, background: C.teal }} />
    <Parcel s={0.4} style={{ left: 200 + 1400 * prog - 72, top: 420 }} />
    {t >= d && <Spring at={d} style={{ left: 300, top: 600 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 72, color: C.blue }}>14 GÜN</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Satıcı parayı iade etmek zorunda</div></Spring>}
    {t >= h && <Spring at={h} style={{ left: 1000, top: 600 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 72, color: C.green }}>2–4 AY</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Direnirse hakem heyeti (ortalama)</div></Spring>}
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const b = T('bozulur'); const s = T('6 ay');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 380 }}><Parcel s={0.8} open={1} /></Spring>
    {t >= b && <Spring at={b} style={{ left: 760, top: 260 }}><div style={{ width: 280, height: 500, borderRadius: 40, background: '#2A3352', padding: 14 }}><div style={{ width: '100%', height: '100%', borderRadius: 28, background: '#1A2036', position: 'relative', overflow: 'hidden' }}><svg width="100%" height="100%" viewBox="0 0 100 180" preserveAspectRatio="none"><path d="M50 60 L30 20 M50 60 L80 30 M50 60 L20 110 M50 60 L70 150" stroke="#fff" strokeWidth="1.6" fill="none" /></svg></div></div></Spring>}
    {t >= b && Array.from({ length: 3 }, (_, i) => { const p = ((t - b) / 24 + i / 3) % 1; return <div key={i} data-free style={{ position: 'absolute', left: 860 + i * 30, top: 240 - p * 150, width: 50, height: 50, borderRadius: 99, background: 'rgba(138,147,173,0.5)', opacity: 1 - p }} />; })}
    {t >= s && <Spring at={s} style={{ left: 1100, top: 400 }}><Shield s={1} style={{ position: 'relative' }} /><div style={{ marginTop: 290, fontFamily: F.d, fontWeight: 900, fontSize: 54, color: C.green, whiteSpace: 'nowrap' }}>6 AY KURALI</div></Spring>}
    <Sfx at={s} name="pop" volume={0.35} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş ──
  { at: 'İnternetten aldığın', C: Delivery, sfx: 'whoosh', host: [{ g: 'point', e: 'mutlu' }] },
  { at: 'jelatini', C: Unboxed, shake: true, uses: ['iade'], host: [{ g: 'facepalm', e: 'saskin' }] },
  { at: 'kanunu çiğniyor', C: BreaksLaw, sfx: 'impact', host: [{ g: 'stop', e: 'ciddi' }] },
  { at: 'Mesafeli Satışlar', C: FourteenDays, flash: true, uses: ['14'], host: [{ g: 'point', e: 'mutlu' }] },
  { at: 'hijyen istisnası', C: HygieneTrap, uses: ['bozalım'], host: [{ g: 'thumbs', e: 'goz-kirp', place: 'cornerL', flip: false }] },
  // ── istisnalar ──
  chapter('İlk hamle', { kicker: 'İlk hamle', title: 'Cayma hakkının istisnalarını kontrol et', titleAt: 'istisnalarını' }),
  { at: 'Ürünü teslim aldığın', C: NoReason, uses: ['sebep'], host: [{ g: 'explain', e: 'mutlu' }] },
  { at: 'İç giyim', C: Exceptions, uses: ['küpe', 'kulak içi', 'kozmetik', 'kişiye özel', 'elektronik', 'giyim veya', 'ev eşyasını', 'asla'], host: [{ g: 'stop', e: 'ciddi', place: 'cornerL', flip: false }, { at: 'elektronik', g: 'thumbs', e: 'mutlu', place: 'cornerL', flip: false }] },
  // ── talep ──
  chapter('Hemen ardından', { kicker: 'Hemen ardından', title: '14 gün dolmadan platformdan resmi talep aç', titleAt: '14' }),
  table('Süreyi kaçırmamak', {
    brand: 'E-ticaret sitesi', title: 'Siparişlerim', columns: ['Ürün', 'Teslim', 'İşlem'], widths: [44, 24, 32],
    rows: [{ cells: ['Örnek ürün', '••.••.2025', { pill: 'İade Talebi Oluştur', tone: 'info' }], at: 'Siparişlerim' }],
    focus: { row: 0, at: 'İade' }, slam: { text: 'KARGO İADE KODU', at: 'kargo' },
  }),
  { at: 'Ürünü kargoya', C: PhotoShip, uses: ['fotoğraf', 'teslim fişini'], host: [{ g: 'explain' }, { at: 'teslim fişini', g: 'thumbs', e: 'goz-kirp' }] },
  { at: 'Satıcı sana ürünün', C: EmailReply, caption: false, uses: ['net cevap', 'Yasal inceleme', 'iletin'], host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Şimdi kanıt dosyasını', C: FolderFill, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  // ── kanıt ──
  chapter('Sıradaki hamle', { kicker: 'Sıradaki hamle', title: 'Satıcı reddederse kanıtları topla', titleAt: 'kanıtları' }),
  { at: 'Satıcı ambalaj', C: ReturnedPdf, uses: ['geri gönderirse', 'ret mesajının', 'sipariş detayının', 'e-faturanın', 'PDF'], host: [{ g: 'explain' }, { at: 'PDF', g: 'thumbs', e: 'mutlu' }] },
  ask('Senin de kutusunu', { question: 'Kutusunu açtığın için iadesi reddedilen bir internet alışverişin oldu mu?', hintAt: 'aşağıya' }),
  // ── hakem heyeti ──
  chapter('Atlamaman gereken', { kicker: 'Atlamaman gereken detay', title: 'e-Devlet Tüketici Hakem Heyeti başvurusu', titleAt: 'Tüketici', tone: 'red' }),
  search('e-Devlet arama', { query: 'Tüketici Hakem Heyetlerine Başvuru', type: 'Tüketici', typeEnd: 'yaz', result: { title: 'Tüketici Hakem Heyetlerine Başvuru', org: 'Ticaret Bakanlığı', at: 'Uygulamaya' }, click: 'Yeni' }),
  form('Faturandaki satıcı', {
    title: 'Yeni Başvuru',
    fields: [
      { label: 'Satıcı vergi no', value: '•••••••••• (faturadan)', at: 'vergi' },
      { label: 'Uyuşmazlık tutarı', value: 'Ürün bedeli (temsilî)', at: 'tutarını' },
      { label: 'Talep türü', value: 'Bedel İadesi', at: 'Bedel' },
    ],
    save: { label: 'Devam', at: 'seç.' }, success: 'Kaydedildi',
  }),
  { at: 'Açıklamaya teslim', C: Explain, uses: ['6502', 'inceleme', 'yükle'], host: [{ g: 'explain' }] },
  { at: 'Çoğu rehber', C: BoxCard, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('14 gün cayma', {
    title: '14 GÜN CAYMA KARTI',
    items: [
      { text: '14 gün, sebepsiz iade', at: '14' },
      { text: 'İstisnaları kontrol et', at: 'cayma' },
      { text: 'Siparişlerim → İade Talebi', at: 'adımlarını' },
      { text: 'Fotoğraf + kargo fişi', at: 'istisnaları' },
      { text: 'Ret → hakem heyeti', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'PARAYI YATIRMAZSA',
  }),
  midCta('Tek bir hak', { at: 'abone', next: 'PARAYI YATIRMAZSA', Teaser: VerdictTeaser }),
  { at: 'Peki hakem heyeti', C: StillNotPaid, uses: ['yatırmazsa'], host: [{ g: 'think', e: 'suphe' }] },
  // ── karar sonrası ──
  chapter('Son aşamada', { kicker: 'Son aşamada', title: 'Karar sonrası süreç', titleAt: 'karar' }),
  { at: 'Başvuru tamamen', C: Enforce, uses: ['ücretsizdir', '15 gün', 'icra', 'faiziyle'], host: [{ g: 'explain' }, { at: 'icra', g: 'slam', e: 'ciddi' }, { at: 'faiziyle', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['14 gün', '2 ila 4'], host: [{ g: 'explain' }] },
  { at: 'İnternet alışverişinde', C: Bridge, uses: ['bozulur', '6 ay'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'bozulur', g: 'shrug', e: 'saskin' }] },
];
