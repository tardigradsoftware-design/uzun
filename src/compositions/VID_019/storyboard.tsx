/** VID_019 · Trafik cezasına UYAP'tan itiraz — videoya özel, canlı hareketli çekimler. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, Building, C, Doc, F, IdCard, Person, Phone, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, table } from '../../tempo/kits';
import { Flash, Label, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';

export const META: TempoMeta = {
  id: 'VID_019',
  title: 'Trafik Cezasına İtiraz Nasıl Yapılır? UYAP Üzerinden Radar ve Park Cezası İptal Rehberi',
  category: 'Trafik · Ceza itirazı',
  speed: { hookEnd: 'geri alırsın', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'TRAFİK CEZASI', lines: [{ text: 'İTİRAZ ET' }, { text: 'İPTAL ETTİR', tone: 'gold' }, { text: '15 GÜN', tone: 'red' }], badge: 'UYAP · ÜCRETSİZ', coins: true },
  endAt: 'Ekrandaki videoda',
};

/* ── bu videoya özel çizimler ── */
const Radar: React.FC<{ t: number; flash?: boolean; style?: React.CSSProperties }> = ({ t, flash, style }) => (
  <div style={{ position: 'absolute', width: 260, height: 560, ...style }}>
    <div style={{ position: 'absolute', left: 115, top: 160, width: 30, height: 400, background: '#8A93AD' }} />
    <div style={{ position: 'absolute', left: 30, top: 40, width: 200, height: 140, borderRadius: 20, background: '#2A3352' }}><div style={{ position: 'absolute', left: 60, top: 30, width: 80, height: 80, borderRadius: 99, background: '#10202A', border: '8px solid #5E6A94' }} /></div>
    {flash && Math.floor(t / 3) % 4 === 0 && <div data-free style={{ position: 'absolute', left: -60, top: -60, width: 380, height: 380, borderRadius: 999, background: 'radial-gradient(circle, rgba(255,255,255,0.95), rgba(255,255,255,0) 60%)' }} />}
  </div>
);
const Plate: React.FC<{ text: string; s?: number; bad?: boolean }> = ({ text, s = 1, bad }) => (
  <div style={{ display: 'flex', width: 520 * s, height: 120 * s, borderRadius: 14 * s, background: '#fff', border: `${6 * s}px solid ${bad ? C.red : '#2A3352'}`, overflow: 'hidden' }}><div style={{ width: 60 * s, background: C.blue, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 30 * s, color: '#fff' }}>TR</div><div style={{ flex: 1, display: 'grid', placeItems: 'center', fontFamily: F.m, fontWeight: 700, fontSize: 64 * s, color: bad ? C.red : C.ink, letterSpacing: '0.08em' }}>{text}</div></div>
);
const Ticket: React.FC<{ s?: number; photo?: boolean; amount?: string }> = ({ s = 1, photo = true, amount = '••••,•• TL' }) => (
  <div style={{ width: 420 * s, borderRadius: 16 * s, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.18)', padding: 26 * s, borderTop: `${14 * s}px solid ${C.edv}` }}>
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 34 * s, color: C.ink }}>TRAFİK CEZA TUTANAĞI</div>
    <div style={{ marginTop: 16 * s, height: 160 * s, borderRadius: 12 * s, border: `${4 * s}px dashed ${photo ? '#9AA6C0' : C.red}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 70 * s, color: photo ? '#9AA6C0' : C.red, background: photo ? '#E5ECFF' : '#FDE2E4' }}>{photo ? '' : '?'}</div>
    <div style={{ marginTop: 16 * s, fontFamily: F.m, fontWeight: 700, fontSize: 30 * s, color: C.red }}>{amount}</div>
  </div>
);
const NoSign: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <svg width={200 * s} height={200 * s} viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#fff" stroke={C.red} strokeWidth="10" /><text x="50" y="60" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="28" fill={C.ink}>50</text><path d="M18 18 L82 82" stroke={C.ink} strokeWidth="8" /></svg>
);
const Wallet: React.FC<{ style?: React.CSSProperties }> = ({ style }) => <div style={{ position: 'absolute', width: 300, height: 200, borderRadius: 30, background: '#8A5A12', boxShadow: '0 20px 40px rgba(15,23,42,0.25)', ...style }}><div style={{ position: 'absolute', right: -14, top: 70, width: 110, height: 70, borderRadius: 18, background: '#6E470E' }} /></div>;

/* ════════ GİRİŞ (1.3x) ════════ */
const NoSignRadar: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Radar t={t} flash style={{ left: 300, top: 300 }} />
    <Spring at={4} style={{ left: 900, top: 380 }}><div style={{ position: 'relative' }}><NoSign s={1.4} /><svg data-free width="280" height="280" viewBox="0 0 100 100" style={{ position: 'absolute', left: 0, top: 0 }}><path d="M8 8 L92 92 M92 8 L8 92" stroke={C.red} strokeWidth="10" strokeLinecap="round" opacity="0.85" /></svg></div></Spring>
    <Pop3 t={t} at={2} text="LEVHASIZ RADAR" size={110} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={0} name="click" volume={0.4} />
  </AbsoluteFill>; };
const NoPhoto: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 740, top: 260 }}><Ticket photo={false} s={1.1} /></Spring>
    <Rings t={t} x={970} y={450} color={C.red} max={160} from={4} />
    <Pop3 t={t} at={4} text="FOTOĞRAF YOK" size={110} color={C.red} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const WrongPlate: React.FC = () => { const { t } = useShot(); const g = t >= 6 && t < 12 ? Math.sin(t * 9) * 12 : 0;
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 700, top: 300 }}><div style={{ transform: `translateX(${g}px)` }}><Plate text={t >= 9 ? '34 ••• 87' : '34 ••• 12'} bad={t >= 9} /></div></Spring>
    {t >= 9 && <Spring at={9} style={{ left: 700, top: 480 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.red }}>BAŞKA ARAÇ!</div></Spring>}
    <Pop3 t={t} at={1} text="HATALI PLAKA" size={110} color={C.fg} style={{ left: 170, top: 100 }} />
    <Sfx at={9} name="alert" volume={0.4} />
  </AbsoluteFill>; };
const NoCourt: React.FC = () => { const { t, T } = useShot(); const u = T('ücretsiz');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 200, top: 300, opacity: 0.6 }}><Building label="ADLİYE" color="#8A93AD" style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></div>
    <svg data-free width="360" height="320" viewBox="0 0 100 100" style={{ position: 'absolute', left: 200, top: 280 }}><path d="M10 10 L90 90 M90 10 L10 90" stroke={C.red} strokeWidth="8" strokeLinecap="round" /></svg>
    <Spring at={4} style={{ left: 820, top: 260 }}><Win w={820} h={480} style={{ position: 'relative' }}><div style={{ height: 70, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 26px', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: '#fff' }}>UYAP Vatandaş</div><div style={{ margin: 30 }}><Ticket s={0.55} /></div></Win></Spring>
    {t >= u && <Stamp t={t} at={u} text="İPTAL" size={100} style={{ left: 1200, top: 480 }} />}
    <Burst t={t} at={u} x={1340} y={560} n={16} />
    <Sfx at={u} name="stamp" volume={0.5} />
  </AbsoluteFill>; };
const DiscountTrick: React.FC = () => { const { t, T } = useShot(); const g = T('geri alırsın');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 260, top: 300 }}><div style={{ position: 'relative', width: 360, height: 360, borderRadius: 999, background: C.gold, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 150, color: C.ink, boxShadow: '0 20px 50px rgba(229,155,0,0.4)' }}>%25</div></Spring>
    <Pop3 t={t} at={2} text="İNDİRİM HAMLESİ" size={96} color={C.hi} style={{ left: 760, top: 300 }} />
    <Wallet style={{ left: 900, top: 560 }} />
    {t >= g && <Flock t={t} at={g} from={[1700, 200]} to={[1040, 640]} n={8} kind="note" every={1.2} dur={16} arc={180} />}
    <Slam at={g} text="KAZANIRSAN GERİ" size={90} color={C.green} style={{ left: 760, top: 860 }} />
    <Sfx at={g} name="cash" volume={0.4} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const FifteenDays: React.FC = () => { const { t, T } = useShot(); const s = T('15'); const d = t < s ? 0 : Math.min(15, Math.floor((t - s) / 1.2) + 1);
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 300 }}><div style={{ position: 'relative' }}><Ticket s={0.9} /><div style={{ position: 'absolute', right: -30, top: -30, padding: '8px 18px', borderRadius: 12, background: C.blue, fontFamily: F.d, fontWeight: 900, fontSize: 26, color: '#fff' }}>TEBLİĞ</div></div></Spring>
    <div style={{ position: 'absolute', left: 760, top: 340, display: 'grid', gridTemplateColumns: 'repeat(5, 150px)', gap: 14 }}>{Array.from({ length: 15 }, (_, i) => <div key={i} style={{ height: 110, borderRadius: 14, background: i < d ? (i === 14 ? C.red : C.teal) : C.panel2, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: i < d ? '#fff' : C.dim, transform: `scale(${i === d - 1 ? 1.1 : 1})` }}>{i + 1}</div>)}</div>
    <Pop3 t={t} at={s} text="15 TAKVİM GÜNÜ" size={96} color={C.hi} style={{ left: 760, top: 160 }} />
  </AbsoluteFill>; };
const PayAndObject: React.FC = () => { const { t, T } = useShot(); const y = T('yüzde 25'); const i = T('itiraz edebilirsin'); const cut = r(t, y, 14, 'cubicOut');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 280 }}><div style={{ width: 600, padding: 40, borderRadius: 26, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.dim }}>Ceza tutarı (temsilî)</div>
      <div style={{ position: 'relative', display: 'inline-block', marginTop: 10, fontFamily: F.d, fontWeight: 900, fontSize: 100, color: C.ink }}>2.000 TL{t >= y && <div style={{ position: 'absolute', left: 0, top: '50%', height: 10, width: `${cut * 100}%`, background: C.red }} />}</div>
      {t >= y && <div style={{ marginTop: 10, fontFamily: F.d, fontWeight: 900, fontSize: 110, color: C.green, transform: `scale(${Math.max(0, sp(t, y + 6, 12))})`, transformOrigin: '0 50%' }}>1.500 TL</div>}
    </div></Spring>
    {t >= y && <Spring at={y} style={{ left: 880, top: 240 }}><div style={{ width: 200, height: 200, borderRadius: 999, background: C.gold, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.ink, transform: `rotate(${Math.sin(t / 5) * 10}deg)` }}>-%25</div></Spring>}
    {t >= i && <Spring at={i} style={{ left: 1160, top: 380 }}><Doc title="+ İTİRAZ" style={{ position: 'relative' }} /></Spring>}
    {t >= i && <Pop3 t={t} at={i + 4} text="İKİSİ BİRDEN" size={80} color={C.hi} style={{ left: 200, top: 840 }} />}
    <Sfx at={y} name="cash" volume={0.35} /><Sfx at={i} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const WinLose: React.FC = () => { const { t, T } = useShot(); const k = T('kaybedersen');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 140, top: 160, width: 780, height: 700, borderRadius: 30, background: '#DDF6EE' }}><div style={{ margin: 34, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.green }}>KAZANIRSAN</div></div>
    <Wallet style={{ left: 380, top: 520 }} />
    <Flock t={t} at={2} from={[900, 100]} to={[520, 600]} n={7} kind="note" every={1.4} dur={18} arc={120} />
    <div style={{ position: 'absolute', left: 1000, top: 160, width: 780, height: 700, borderRadius: 30, background: '#FFF1CC', opacity: t >= k ? 1 : 0.4 }}><div style={{ margin: 34, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.hi }}>KAYBEDERSEN</div></div>
    {t >= k && <Spring at={k} style={{ left: 1160, top: 330 }}><Shield s={1} style={{ position: 'relative' }} /><div style={{ marginTop: 320, fontFamily: F.d, fontWeight: 900, fontSize: 56, color: C.green, whiteSpace: 'nowrap' }}>FAİZ YOK</div></Spring>}
    <Sfx at={2} name="cash" volume={0.3} /><Sfx at={k} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const Grounds: React.FC = () => { const { t, T } = useShot(); const g = [['FOTOĞRAF YOK', T('fotoğraf'), <Ticket key="a" photo={false} s={0.35} />], ['LEVHA YOK', T('levhası'), <NoSign key="b" s={0.8} />], ['PLAKA BAŞKA', T('plaka'), <Plate key="c" text="34•87" s={0.34} bad />], ['10 İŞ GÜNÜ GEÇTİ', T('10 iş günü'), <div key="d" style={{ fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.red }}>10+</div>]] as const; const h = T('çok yüksek');
  return <AbsoluteFill>
    {g.map(([l, a, ico], i) => t < a ? null : <Spring key={l} at={a} style={{ left: 170 + (i % 2) * 560, top: 160 + Math.floor(i / 2) * 340 }}><div style={{ width: 520, height: 300, borderRadius: 26, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.14)', display: 'grid', placeItems: 'center', padding: 20 }}><div style={{ height: 170, display: 'grid', placeItems: 'center' }}>{ico}</div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.red }}>{l}</div></div></Spring>)}
    {t >= h && <Spring at={h} style={{ left: 1320, top: 300 }}><svg width="420" height="280" viewBox="0 0 380 250"><path d="M40 210 A150 150 0 0 1 340 210" fill="none" stroke="#D5DBE7" strokeWidth="28" strokeLinecap="round" /><path d="M40 210 A150 150 0 0 1 340 210" fill="none" stroke={C.green} strokeWidth="28" strokeLinecap="round" pathLength={100} strokeDasharray={`${88 * r(t, h, 14)} 100`} /><line x1="190" y1="210" x2="190" y2="80" stroke="#2A3352" strokeWidth="12" strokeLinecap="round" transform={`rotate(${-90 + 160 * r(t, h, 14, 'backOut')} 190 210)`} /></svg><div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.green }}>İPTAL ŞANSI</div></Spring>}
    {g.map(([l, a]) => <Sfx key={l} at={a} name="pop" volume={0.3} />)}
  </AbsoluteFill>; };
const Daily: React.FC = () => { const { t, T } = useShot(); const h = T('her gün');
  return <AbsoluteFill>
    <Bob amp={5} style={{ left: 200, top: 460 }}><Person s={1.4} color="#8A93AD" style={{ position: 'relative' }} /></Bob>
    <Spring at={2} style={{ left: 360, top: 270 }}><div style={{ padding: '22px 34px', borderRadius: 30, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', fontFamily: F.u, fontWeight: 800, fontSize: 40, color: C.fg }}>“Uğraşmaya değmez…”</div></Spring>
    {t >= h && Array.from({ length: 6 }, (_, i) => <Stamp key={i} t={t} at={h + i * 4} text="İPTAL" size={56} rot={-12 + i * 5} style={{ left: 1000 + (i % 3) * 230, top: 300 + Math.floor(i / 3) * 200 }} />)}
    <Slam at={h} text="HER GÜN İPTAL" size={100} color={C.green} style={{ left: 1000, top: 140 }} />
    {Array.from({ length: 6 }, (_, i) => <Sfx key={i} at={h + i * 4} name="stamp" volume={0.2} />)}
  </AbsoluteFill>; };
const Swirl: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    {Array.from({ length: 6 }, (_, i) => { const a = t / 10 + (i / 6) * Math.PI * 2; const rad = 360 * (1 - r(t, 6, 20)); return <div key={i} data-free style={{ position: 'absolute', left: 960 + Math.cos(a) * rad - 60, top: 520 + Math.sin(a) * rad * 0.6 - 75, width: 120, height: 150, borderRadius: 12, background: '#fff', border: '4px solid #2A3352', opacity: 1 - r(t, 22, 6) }} />; })}
    {t >= 26 && <Spring at={26} style={{ left: 860, top: 400 }}><div style={{ padding: '18px 34px', borderRadius: 14, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 70, color: '#fff' }}>PDF</div></Spring>}
    <Pop3 t={t} at={1} text="TEK DOSYA" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const Docs: React.FC = () => { const { t, T } = useShot(); const items = [['DİLEKÇE', T('dilekçeni')], ['TUTANAK ÖN-ARKA', T('ön-arka')], ['RUHSAT', T('ruhsat')], ['KİMLİK', T('kimlik')], ['MAKBUZ', T('makbuz')], ['LEVHASIZ YOL FOTO', T('levhasız')]] as const; const p = T('tek PDF’te'); const merge = r(t, p, 14, 'cubicInOut');
  return <AbsoluteFill>
    {items.map(([l, a], i) => t < a ? null : <div key={l} style={{ position: 'absolute', left: 170 + (i % 3) * 440 + merge * (760 - 170 - (i % 3) * 440), top: 200 + Math.floor(i / 3) * 300 + merge * (380 - 200 - Math.floor(i / 3) * 300), transform: `scale(${Math.max(0, sp(t, a, 10)) * (1 - merge * 0.5)}) rotate(${(1 - merge) * ((i % 3) - 1) * 4}deg)`, opacity: 1 - merge * 0.9 }}><div style={{ width: 380, height: 240, borderRadius: 18, background: '#fff', boxShadow: '0 16px 40px rgba(15,23,42,0.14)', padding: 24 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 32, color: C.ink }}>{l}</div>{[0, 1, 2].map((k) => <div key={k} style={{ marginTop: 16, height: 12, width: `${85 - k * 15}%`, borderRadius: 6, background: '#D5DBE7' }} />)}</div></div>)}
    {t >= p + 10 && <Spring at={p + 10} style={{ left: 800, top: 340 }}><div style={{ width: 320, height: 400, borderRadius: 20, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.2)', display: 'grid', placeItems: 'center' }}><div style={{ padding: '10px 24px', borderRadius: 10, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: '#fff' }}>PDF</div></div></Spring>}
    {t >= p + 10 && <div style={{ position: 'absolute', left: 800, top: 340 }}><Shine t={t} at={p + 18} w={320} h={400} /></div>}
    {items.map(([l, a]) => <Sfx key={l} at={a} name="pop" volume={0.22} />)}<Sfx at={p + 10} name="success" volume={0.3} />
  </AbsoluteFill>; };
const TicketCard: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta'); const tear = r(t, k + 30, 10);
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    {t >= k && <Spring at={k} d={16} style={{ left: 400, top: 300 }}><div style={{ display: 'flex' }}>
      <div style={{ width: 860, borderRadius: '28px 0 0 28px', background: '#fff', padding: 44, borderTop: `14px solid ${C.edv}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
        <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>İTİRAZ KARTI</div>
        {['15 gün · %25 indirimle öde + itiraz', 'Foto / levha / plaka / tebligat', 'Tek PDF → UYAP → harçsız'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 34, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 4, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
      </div>
      <div style={{ width: 200, borderRadius: '0 28px 28px 0', background: C.gold, borderLeft: '6px dashed #fff', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.ink, transform: `translate(${tear * 80}px, ${tear * 40}px) rotate(${tear * 14}deg)` }}>15</div>
    </div></Spring>}
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const NoSigTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="E-İMZAN YOK MU?" size={110} color={C.red} style={{ left: 140, top: 170 }} />
    <Bob amp={8} style={{ left: 240, top: 400 }}><div style={{ width: 300, height: 120, borderRadius: 24, background: '#2A3352', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>E-İMZA ?</div></Bob>
    {t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.hi }}>SON AŞAMA</div></Spring>}
  </AbsoluteFill>; };
const NoESig: React.FC = () => { const { t, T } = useShot(); const g = T('geri çekeceksin');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 260, top: 360 }}><div style={{ position: 'relative', width: 360, height: 150, borderRadius: 30, background: '#2A3352', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 50, color: '#fff' }}>E-İMZA<svg data-free width="400" height="200" viewBox="0 0 100 50" style={{ position: 'absolute', left: -20, top: -25 }}><path d="M5 45 L95 5" stroke={C.red} strokeWidth="5" strokeLinecap="round" /></svg></div></Spring>
    {t >= g && <><div style={{ position: 'absolute', left: 1000, top: 420, transform: `scale(0.6)`, transformOrigin: '0 0' }}><BankCard style={{ position: 'relative' }} /></div><Flock t={t} at={g} from={[1700, 200]} to={[1160, 480]} n={5} kind="note" every={1.4} dur={14} arc={120} /></>}
    <Pop3 t={t} at={4} text="O ZAMAN NE OLACAK?" size={90} color={C.hi} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const FrontDesk: React.FC = () => { const { t, T } = useShot(); const o = T('ön bürosuna'); const d = T('Dijital Vergi'); const i = T('IBAN’ına'); const walk = r(t, 2, 18, 'cubicInOut');
  return <AbsoluteFill>
    <Bob amp={3} style={{ left: 1100, top: 260 }}><Building label="ADLİYE · ÖN BÜRO" color="#2A3352" style={{ position: 'relative', transform: 'scale(0.85)', transformOrigin: '0 0' }} /></Bob>
    <Person s={1.3} style={{ left: 200 + walk * 700, top: 560, opacity: t >= d ? 0.3 : 1 }} />
    {t >= o && <Flock t={t} at={o} from={[600, 620]} to={[1260, 480]} n={1} kind="note" node={<div style={{ width: 110, height: 140, borderRadius: 10, background: '#fff', border: '4px solid #2A3352' }} />} dur={12} arc={100} />}
    {t >= d && <Spring at={d} style={{ left: 170, top: 180 }}><Win w={760} h={420} style={{ position: 'relative' }}><div style={{ height: 70, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 26px', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: '#fff' }}>Dijital Vergi Dairesi</div><div style={{ margin: 30, padding: 22, borderRadius: 14, background: '#DDF6EE', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.green }}>İptal kararı yüklendi ✓</div></Win></Spring>}
    {t >= i && <><div style={{ position: 'absolute', left: 300, top: 640, transform: 'scale(0.55)', transformOrigin: '0 0' }}><BankCard glow style={{ position: 'relative' }} /></div><Flock t={t} at={i} from={[1300, 400]} to={[460, 720]} n={7} kind="note" every={1.3} dur={16} arc={200} /></>}
    <Sfx at={o} name="paper" volume={0.3} /><Sfx at={i} name="cash" volume={0.4} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const a = T('1 ila 3'); const i = T('doğrudan'); const prog = t >= i ? 0.6 + 0.4 * r(t, i, 18) : t >= a ? 0.6 * r(t, a, 20) : 0;
  return <AbsoluteFill>
    <Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400, height: 20, borderRadius: 10, background: C.panel2 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400 * prog, height: 20, borderRadius: 10, background: C.teal }} />
    {t >= a && <Spring at={a} style={{ left: 260, top: 600 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.blue }}>1–3 AY</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Karar (ortalama)</div></Spring>}
    {t >= i && <Spring at={i} style={{ left: 1000, top: 600 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.green }}>IBAN’A İADE</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Dijital Vergi Dairesi</div></Spring>}
    {t >= i && <Flock t={t} at={i + 4} from={[1500, 300]} to={[1300, 700]} n={4} kind="note" every={1.4} dur={12} arc={80} />}
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const v = T('vergi'); const k = T('üç kritik');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 340 }}><div style={{ position: 'relative' }}><Ticket s={0.6} /></div></Spring>
    <Stamp t={t} at={4} text="İPTAL" color={C.green} size={56} style={{ left: 200, top: 520 }} />
    {t >= v && ['VERGİ', 'DAVA', 'İCRA'].map((l, i) => <Spring key={l} at={v + i * 3} style={{ left: 760 + i * 300, top: 320 }}><div style={{ width: 260, height: 300, borderRadius: 22, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', overflow: 'hidden', transform: `rotate(${(i - 1) * 5}deg)` }}><div style={{ height: 56, background: C.edv }} /><div style={{ padding: 22, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.ink }}>{l}</div></div></Spring>)}
    <Slam at={k} text="AYLIK 3 KONTROL" size={96} color={C.hi} style={{ left: 760, top: 720 }} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş ──
  { at: 'Uyarı levhasız', C: NoSignRadar, sfx: 'impact', host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'fotoğrafsız', C: NoPhoto, host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'hatalı plaka', C: WrongPlate, shake: true, host: [{ g: 'facepalm', e: 'saskin' }] },
  { at: 'adliyeye bile', C: NoCourt, flash: true, uses: ['ücretsiz'], host: [{ g: 'thumbs', e: 'mutlu' }] },
  { at: 'Üstelik en başta', C: DiscountTrick, sfx: 'riser', uses: ['geri alırsın'], host: [{ g: 'celebrate', e: 'mutlu' }] },
  // ── 15 gün ──
  chapter('İlk hamle', { kicker: 'İlk hamle', title: '15 günlük itiraz süresi ve indirim taktiği', titleAt: '15' }),
  { at: 'Trafik cezası sana', C: FifteenDays, uses: ['15'], host: [{ g: 'explain' }] },
  { at: 'Burada en akıllı', C: PayAndObject, uses: ['yüzde 25', 'itiraz edebilirsin'], host: [{ g: 'point', e: 'goz-kirp' }] },
  { at: 'İtirazı kazanırsan', C: WinLose, uses: ['kaybedersen'], host: [{ g: 'celebrate', e: 'mutlu' }] },
  // ── gerekçeler ──
  chapter('Hemen ardından', { kicker: 'Hemen ardından', title: 'Mahkemenin iptal ettiği güçlü gerekçeler', titleAt: 'güçlü' }),
  { at: 'Cezanın yanında', C: Grounds, uses: ['fotoğraf', 'levhası', 'plaka', '10 iş günü', 'çok yüksek'], host: [{ g: 'explain' }, { at: 'çok yüksek', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Çoğu sürücü', C: Daily, uses: ['her gün'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'her gün', g: 'point', e: 'mutlu' }] },
  { at: 'Şimdi evraklarını', C: Swirl, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  // ── PDF ──
  chapter('Sıradaki hamle', { kicker: 'Sıradaki hamle', title: 'Evraklarını tek PDF dosyasında birleştir', titleAt: 'evraklarını' }),
  { at: 'İtiraz dilekçeni', C: Docs, uses: ['ön-arka', 'ruhsat', 'kimlik', 'makbuz', 'levhasız', 'tek PDF’te'], host: [{ g: 'explain' }, { at: 'tek PDF’te', g: 'thumbs', e: 'mutlu' }] },
  ask('Sana da hiç', { question: 'Hatalı plaka okumasından ya da uyarısız radardan sana da ceza geldi mi?', hintAt: 'aşağıya' }),
  // ── UYAP ──
  chapter('Atlamaman gereken', { kicker: 'Atlamaman gereken detay', title: 'UYAP Vatandaş’tan ücretsiz başvur', titleAt: 'UYAP', tone: 'red' }),
  table('E-imzan veya', {
    brand: 'UYAP Vatandaş', title: 'Dava Açılış İşlemleri', columns: ['Menü', 'Seçim'], widths: [44, 56],
    rows: [
      { cells: ['Dava Açılış İşlemleri', '—'], at: 'Dava' },
      { cells: ['Sulh Ceza Hakimliği', { pill: 'İdari Para Cezasına İtiraz', tone: 'info' }], at: 'İdari' },
    ],
    focus: { row: 1, at: 'tıkla' },
  }),
  form('Cezanın kesildiği', {
    brand: 'UYAP Vatandaş', title: 'İtiraz Başvurusu',
    fields: [
      { label: 'Mahkeme', value: 'Cezanın kesildiği il · Sulh Ceza Hakimliği', at: 'Sulh' },
      { label: 'Ek', value: 'tek-dosya.pdf', at: 'PDF' },
    ],
    save: { label: 'İmzala ve Gönder', at: 'imzala' }, success: 'Gönderildi · harç yok',
  }),
  { at: 'Çoğu rehber', C: TicketCard, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('15 gün kuralını', {
    title: 'TRAFİK CEZASI İTİRAZ KARTI',
    items: [
      { text: 'Tebliğden itibaren 15 gün', at: '15' },
      { text: '%25 indirimle öde + itiraz et', at: 'kuralını' },
      { text: 'Gerekçe: foto / levha / plaka / tebligat', at: 'belgeleri' },
      { text: 'Tek PDF', at: 'trafik' },
      { text: 'UYAP → Sulh Ceza → gönder', at: 'itiraz kartının' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'E-İMZA YOKSA',
  }),
  midCta('Bu tür acil', { at: 'abone', next: 'E-İMZA YOKSA', Teaser: NoSigTeaser }),
  { at: 'Peki e-imzan', C: NoESig, uses: ['geri çekeceksin'], host: [{ g: 'think', e: 'suphe' }] },
  // ── e-imza yoksa + iade ──
  chapter('Son aşamada', { kicker: 'Son aşamada', title: 'E-imzan yoksa ve kazanırsan iade', titleAt: 'e-imzan' }),
  { at: 'E-imzan yoksa aynı', C: FrontDesk, uses: ['ön bürosuna', 'Dijital Vergi', 'IBAN’ına'], host: [{ g: 'explain' }, { at: 'IBAN’ına', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['1 ila 3', 'doğrudan'], host: [{ g: 'explain' }] },
  { at: 'Haksız trafik cezasını', C: Bridge, uses: ['vergi', 'üç kritik'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'vergi', g: 'point', e: 'saskin' }] },
];
