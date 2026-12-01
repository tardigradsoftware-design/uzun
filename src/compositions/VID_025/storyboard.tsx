/** VID_025 · Voltaj dalgalanması cihaz hasarı tazminatı — 186, servis raporu, 30/10 gün, TÜBİS. Yüksek tempo + efekt kataloğu. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, Building, C, Doc, F, House, Person, Phone, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, midCta } from '../../tempo/kits';
import { Flash, Label, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, jolt, sp } from '../../tempo/fx';
import { CalFlip, Caret, Glitch, Ring, Scramble, Scrubber, Typing, WordSpot, crash } from '../../tempo/fx2';

export const META: TempoMeta = {
  id: 'VID_025',
  title: 'Voltaj Dalgalanması Cihaz Hasarı Tazminatı Nasıl Alınır? Elektrik Şirketi Başvuru Rehberi',
  category: 'Tüketici · Elektrik hasarı',
  speed: { hookEnd: 'anında reddediyor', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'ELEKTRİK GİTTİ GELDİ', lines: [{ text: 'CİHAZIN YANDI' }, { text: 'PARASINI AL', tone: 'gold' }, { text: 'O CÜMLE ŞART', tone: 'red' }], badge: '186 + 30 GÜN' },
  endAt: 'Ekrandaki videoda',
};

/* ── bu videoya özel çizimler ── */
const Appliance: React.FC<{ kind: 'kombi' | 'buz' | 'tv'; smoke?: boolean; t: number; s?: number }> = ({ kind, smoke, t, s = 1 }) => (
  <div style={{ position: 'relative', width: 260 * s, height: 320 * s }}>
    {kind === 'tv' ? <div style={{ position: 'absolute', left: 0, top: 60 * s, width: 260 * s, height: 170 * s, borderRadius: 14 * s, background: '#2A3352', border: `${8 * s}px solid #5E6A94` }}><div style={{ position: 'absolute', inset: 8 * s, background: smoke ? '#1A2036' : '#BFD3F2' }} /></div>
      : <div style={{ position: 'absolute', left: 30 * s, top: 0, width: 200 * s, height: 320 * s, borderRadius: 18 * s, background: '#fff', border: `${6 * s}px solid #2A3352` }}>{kind === 'buz' ? <div style={{ position: 'absolute', left: 0, right: 0, top: 110 * s, height: 6 * s, background: '#2A3352' }} /> : <div style={{ position: 'absolute', left: 50 * s, top: 60 * s, width: 90 * s, height: 90 * s, borderRadius: 99, border: `${8 * s}px solid #8A93AD` }} />}</div>}
    {smoke && [0, 1, 2].map((i) => { const y = ((t * 2 + i * 30) % 90); return <div key={i} data-free style={{ position: 'absolute', left: (80 + i * 40) * s, top: (-y) * s, width: 50 * s, height: 50 * s, borderRadius: 99, background: 'rgba(90,100,130,0.45)', opacity: 1 - y / 90 }} />; })}
  </div>
);
const Bolt: React.FC<{ s?: number; color?: string }> = ({ s = 1, color = C.gold }) => <svg width={120 * s} height={170 * s} viewBox="0 0 70 100"><path d="M40 0 L6 56 L32 56 L22 100 L64 36 L38 36 Z" fill={color} stroke="#B87900" strokeWidth="3" /></svg>;
const Report: React.FC<{ t: number; hl?: number; style?: React.CSSProperties }> = ({ t, hl = 1e9, style }) => (
  <div style={{ position: 'absolute', width: 820, padding: 40, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.18)', borderRadius: 16, ...style }}>
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink }}>YETKİLİ SERVİS ARIZA TESPİT RAPORU</div>
    {[0, 1].map((i) => <div key={i} style={{ marginTop: 18, height: 14, width: `${85 - i * 15}%`, borderRadius: 7, background: '#D5DBE7' }} />)}
    <div style={{ marginTop: 24, padding: '12px 16px', borderRadius: 10, fontFamily: F.u, fontWeight: 800, fontSize: 36, color: C.fg, background: `linear-gradient(90deg, rgba(255,197,61,0.6) ${r(t, hl, 14) * 100}%, transparent 0)` }}>“Arıza, şebeke kaynaklı voltaj dalgalanmasından oluşmuştur.”</div>
  </div>
);

/* ════════ GİRİŞ ════════ */
const Flicker: React.FC = () => { const { t } = useShot(); const on = Math.floor(t / 2) % 3 !== 0; // VFX-92 Neon flicker
  return <AbsoluteFill style={{ background: on ? 'transparent' : 'rgba(15,23,42,0.08)' }}>
    <svg data-free width="1300" height="400" viewBox="0 0 1300 400" style={{ position: 'absolute', left: 300, top: 360 }}><path d={`M0 200 ${Array.from({ length: 26 }, (_, i) => `L${(i + 1) * 50} ${200 + (i % 5 === 2 ? -160 : i % 7 === 4 ? 140 : Math.sin(i + t) * 20)}`).join(' ')}`} fill="none" stroke={C.red} strokeWidth="10" strokeLinejoin="round" /></svg>
    <div style={{ position: 'absolute', left: 860, top: 120, width: 200, height: 200, borderRadius: 999, background: on ? C.gold : '#C9CFDF', boxShadow: on ? '0 0 80px 30px rgba(255,197,61,0.6)' : 'none' }} />
    <Sfx at={0} name="alert" volume={0.35} />
  </AbsoluteFill>; };
const Burned: React.FC = () => { const { t, T } = useShot(); const a = [0, T('buzdolabın'), T('televizyonun')]; // smoke
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, a[2])}px)` }}>
    {(['kombi', 'buz', 'tv'] as const).map((k, i) => t < a[i] ? null : <Spring key={k} at={a[i]} style={{ left: 250 + i * 520, top: 380 }}><Appliance kind={k} smoke t={t} s={1.1} /></Spring>)}
    <Pop3 t={t} at={a[2]} text="YANDI" size={150} color={C.red} style={{ left: 170, top: 100 }} />
    {a.map((x, i) => <Sfx key={i} at={x} name="impact" volume={0.3} />)}
  </AbsoluteFill>; };
const Bill: React.FC = () => { const { t } = useShot(); const len = r(t, 0, 18, 'cubicOut'); // DAT-44 Receipt Print
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 660, top: 140, width: 600, height: 60, borderRadius: 14, background: '#2A3352' }} />
    <div style={{ position: 'absolute', left: 700, top: 180, width: 520, height: 700 * len, overflow: 'hidden', background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.2)' }}><div style={{ padding: 36, fontFamily: F.m, fontSize: 28, color: C.fg }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 40 }}>TAMİR FATURASI</div>{['Anakart', 'İşçilik', 'Parça'].map((x) => <div key={x} style={{ marginTop: 22, display: 'flex', justifyContent: 'space-between' }}><span>{x}</span><span>•.•••</span></div>)}<div style={{ marginTop: 30, borderTop: '4px dashed #C9CFDF', paddingTop: 20, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.red }}>CEBİNDEN Mİ?</div></div></div>
    <Sfx at={0} name="paper" volume={0.35} />
  </AbsoluteFill>; };
const Epdk: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 280 }}><Doc title="EPDK YÖNETMELİĞİ" style={{ position: 'relative' }} /></Spring>
    <Bob amp={4} style={{ left: 1200, top: 300 }}><Building label="DAĞITIM ŞİRKETİ" color="#1D3A6E" style={{ position: 'relative' }} /></Bob>
    <Flock t={t} at={4} from={[560, 500]} to={[1400, 460]} n={1} kind="note" node={<div style={{ padding: '14px 24px', borderRadius: 14, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 34, color: '#fff' }}>TÜM ZARAR</div>} dur={16} arc={200} />
    <Sfx at={4} name="whoosh" volume={0.35} />
  </AbsoluteFill>; };
const OneSentence: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Report t={t} style={{ left: 300, top: 300 }} /><Rings t={t} x={710} y={560} color={C.red} max={260} from={2} /><Pop3 t={t} at={4} text="TEK CÜMLE" size={120} color={C.red} style={{ left: 170, top: 100 }} /></AbsoluteFill>; };
const Rejected: React.FC = () => { const { t } = useShot(); const c = crash(t);
  return <AbsoluteFill style={{ transform: `translateX(${c.x}px) scale(${c.s})` }}><Spring at={0} style={{ left: 700, top: 260 }}><Doc title="TAZMİNAT BAŞVURUSU" style={{ position: 'relative' }} /></Spring><Stamp t={t} at={4} text="RED" size={140} style={{ left: 720, top: 420 }} /><Sfx at={4} name="stamp" volume={0.5} /></AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const Call186: React.FC = () => { const { t, T } = useShot(); const n = T('takip numarasını');
  return <AbsoluteFill>
    <Phone head="186 · Elektrik Arıza" style={{ left: 200, top: 150, transform: 'scale(0.8)', transformOrigin: '0 0' }}><div style={{ textAlign: 'center', marginTop: 80, fontFamily: F.d, fontWeight: 900, fontSize: 130, color: C.fg }}><Caret t={t} at={0} end={8} text="186" /></div></Phone>
    <Bob amp={4} style={{ left: 760, top: 300 }}><House style={{ position: 'relative', transform: 'scale(0.6)', transformOrigin: '0 0' }}><div style={{ position: 'absolute', left: 140, top: 40 }}><Bolt s={0.6} color={C.red} /></div></House></Bob>
    {t >= n && <Scramble t={t} at={n} text="KAYIT NO: 186-••••••" size={70} color={C.green} style={{ left: 760, top: 740 }} d={12} />}
    <Sfx at={0} name="key" volume={0.3} />
  </AbsoluteFill>; };
const ServiceReport: React.FC = () => { const { t, T } = useShot(); const s = T('şebeke kaynaklı'); const k = T('kendi adına'); // UI-28 Highlighter
  return <AbsoluteFill>
    <Bob amp={4} style={{ left: 120, top: 420 }}><Person s={1.2} color={C.blue} style={{ position: 'relative' }} /></Bob>
    <Report t={t} hl={s} style={{ left: 420, top: 220 }} />
    {t >= k && <Spring at={k} style={{ left: 1100, top: 640 }}><div style={{ padding: '18px 30px', borderRadius: 16, background: '#fff', boxShadow: '0 16px 40px rgba(15,23,42,0.16)', fontFamily: F.m, fontWeight: 700, fontSize: 30 }}>Fatura: <span style={{ color: C.green }}>KENDİ ADINA ✓</span></div></Spring>}
    <Sfx at={s} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const Excuse: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Phone head="Dağıtım şirketi" style={{ left: 170, top: 150, transform: 'scale(0.8)', transformOrigin: '0 0' }} /><div style={{ position: 'absolute', left: 620, top: 300 }}><Typing t={t} at={2} text="“O saatte voltaj sorunu görünmüyor, arıza sizden kaynaklı.”" size={46} w={1100} /></div><Sfx at={2} name="notify" volume={0.3} /></AbsoluteFill>; };
const NetAnswer: React.FC = () => { const { t, T } = useShot(); const e = T('açıyorum'); const ans = '186 arıza kayıt numaram ve yetkili servisin şebeke kaynaklı arıza raporu elimde, 30 günlük yasal süremde yazılı tazminat başvurumu açıyorum.';
  return <AbsoluteFill>
    <Spring at={0} d={12} origin="0% 0%" style={{ left: 200, top: 240 }}><div style={{ width: 1300, padding: '40px 50px', borderRadius: 28, background: '#fff', borderLeft: `16px solid ${C.green}`, boxShadow: '0 30px 80px rgba(15,23,42,0.18)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 16, fontFamily: F.u, fontWeight: 800, fontSize: 50, lineHeight: 1.3 }}><WordSpot t={t} at={0} end={e + 4} text={ans} /></div>
    </div></Spring>
    <Stamp t={t} at={e} text="YAZILI BAŞVURU" color={C.green} size={60} style={{ left: 1220, top: 800 }} />
    <Sfx at={e} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const ToOnline: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Bob amp={4} style={{ left: 1200, top: 300 }}><Building label="DAĞITIM ŞİRKETİ" color="#1D3A6E" style={{ position: 'relative' }} /></Bob><Flock t={t} at={2} from={[300, 700]} to={[1400, 460]} n={3} kind="note" node={<div style={{ width: 90, height: 116, borderRadius: 10, background: '#fff', border: '4px solid #2A3352' }} />} every={2} dur={14} arc={220} /><Pop3 t={t} at={2} text="ONLINE BAŞVURU" size={110} color={C.hi} style={{ left: 170, top: 100 }} /></AbsoluteFill>; };
const ThirtyDays: React.FC = () => { const { t, T } = useShot(); const o = T('Online İşlemler'); const h = T('Hasar Tazminat');
  return <AbsoluteFill>
    <Ring p={r(t, 0, 20)} size={320} color={C.hi} label="30" sub="İŞ GÜNÜ" style={{ left: 170, top: 340 }} />
    {t >= o && <Spring at={o} style={{ left: 600, top: 220 }}><Win w={1100} h={520} style={{ position: 'relative' }}><div style={{ height: 76, background: '#1D3A6E', display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.gold }}>Elektrik Dağıtım · Online İşlemler</div>{t >= h && <div style={{ margin: 30, padding: '20px 26px', borderRadius: 14, background: '#FFF1CC', fontFamily: F.u, fontWeight: 800, fontSize: 34, transform: `scale(${Math.max(0, sp(t, h, 10))})`, transformOrigin: '0 50%' }}>Hasar Tazminat Başvurusu →</div>}</Win></Spring>}
    <Label style={{ left: 600, top: 760 }} />
  </AbsoluteFill>; };
const Upload: React.FC = () => { const { t, T } = useShot(); const fs = [['FATURA', T('Elektrik faturanı')], ['SERVİS RAPORU', T('servis raporunu')], ['TAMİR FATURASI', T('tamir faturanı')], ['186 KAYIT NO', T('186 kayıt')], ['IBAN', T('IBAN')]] as const; const o = T('onayla');
  return <AbsoluteFill>
    <Win w={1100} h={600} style={{ left: 410, top: 200 }}>
      <div style={{ height: 76, background: '#1D3A6E', display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.gold }}>Hasar Tazminat Başvurusu</div>
      <div style={{ margin: 30, display: 'flex', flexWrap: 'wrap', gap: 16 }}>{fs.map(([l, a], i) => t < a ? null : <div key={l} style={{ padding: '16px 24px', borderRadius: 14, background: ['#E5ECFF', '#FFF1CC', '#FDE2E4', '#DDF6EE', '#F3E9FF'][i], fontFamily: F.u, fontWeight: 800, fontSize: 30, transform: `scale(${Math.max(0, sp(t, a, 10))})` }}>{l} ✓</div>)}</div>
      {t >= o && <div style={{ position: 'absolute', right: 30, bottom: 30, padding: '18px 40px', borderRadius: 14, background: C.green, fontFamily: F.u, fontWeight: 900, fontSize: 32, color: '#fff', transform: `scale(${t < o + 5 ? 0.9 : 1})` }}>Onayla ✓</div>}
    </Win>
    <Label style={{ left: 410, top: 820 }} />
    {fs.map(([l, a]) => <Sfx key={l} at={a} name="pop" volume={0.2} />)}<Sfx at={o} name="click" volume={0.45} />
  </AbsoluteFill>; };
const TenDays: React.FC = () => { const { t, T } = useShot(); const b = T('banka hesabına');
  return <AbsoluteFill>
    <CalFlip t={t} at={0} labels={['1', '3', '5', '7', '10']} every={2.4} head="İŞ GÜNÜ" style={{ left: 200, top: 300 }} />
    {t >= b && <><div style={{ position: 'absolute', left: 1160, top: 560, transform: 'scale(0.55)', transformOrigin: '0 0' }}><BankCard glow style={{ position: 'relative' }} /></div><Flock t={t} at={b} from={[700, 300]} to={[1320, 640]} n={7} kind="note" every={1.2} dur={14} arc={180} /></>}
    <Pop3 t={t} at={4} text="10 İŞ GÜNÜ" size={110} color={C.hi} style={{ left: 720, top: 300 }} />
    <Sfx at={b} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const CardTip: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta');
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    <Bob amp={8} style={{ left: 240, top: 420 }}><Bolt s={1.6} /></Bob>
    {t >= k && <Spring at={k} d={16} style={{ left: 760, top: 320 }}><div style={{ position: 'relative', width: 900, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>VOLTAJ HASARI KARTI</div>
      {['Aynı gün 186 kayıt no', 'Raporda “şebeke kaynaklı”', '30 iş günü başvuru · 10 iş günü ödeme'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 34, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 3, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
      <Shine t={t} at={k + 20} w={900} h={360} r={28} />
    </div></Spring>}
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const RejectTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Slam at={0} text="REDDEDERSE?" size={120} color={C.red} style={{ left: 140, top: 170 }} /><Bob amp={8} style={{ left: 240, top: 400 }}><Appliance kind="tv" smoke t={t} /></Bob>{t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.hi }}>B PLANI</div></Spring>}</AbsoluteFill>; };
const NoWave: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><svg data-free width="1100" height="200" viewBox="0 0 1100 200" style={{ position: 'absolute', left: 400, top: 380 }}><path d="M0 100 L1100 100" stroke="#9AA6C0" strokeWidth="10" /></svg><div style={{ position: 'absolute', left: 560, top: 260 }}><Typing t={t} at={2} text="“Şebekede dalgalanma yok.”" size={50} /></div><Stamp t={t} at={10} text="RET" size={100} style={{ left: 760, top: 560 }} /><Sfx at={10} name="stamp" volume={0.45} /></AbsoluteFill>; };
const PlanB: React.FC = () => { const { t, T } = useShot(); const h = T('Tüketici Hakem'); const b = T('bilirkişisi'); const f = T('tüm faturanı');
  return <AbsoluteFill>
    <Flock t={t} at={2} from={[200, 760]} to={[780, 420]} n={3} kind="note" node={<div style={{ width: 90, height: 116, borderRadius: 10, background: '#fff', border: '4px solid #2A3352' }} />} every={2} dur={12} arc={160} />
    {t >= h && <Spring at={h} style={{ left: 600, top: 220 }}><Win w={760} h={360} style={{ position: 'relative' }}><div style={{ height: 70, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 26px', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: '#fff' }}>e-Devlet · Tüketici Hakem Heyeti</div><div style={{ margin: 26, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.green }}>ÜCRETSİZ ŞİKAYET</div></Win></Spring>}
    {t >= b && <svg data-free width="220" height="220" viewBox="0 0 100 100" style={{ position: 'absolute', left: 1400 + Math.sin(t / 4) * 30, top: 300 }}><circle cx="40" cy="40" r="28" fill="rgba(191,211,242,0.5)" stroke="#2A3352" strokeWidth="8" /><path d="M60 60 L90 90" stroke="#2A3352" strokeWidth="12" strokeLinecap="round" /></svg>}
    {t >= f && <Flock t={t} at={f} from={[1500, 300]} to={[600, 760]} n={7} kind="note" every={1.2} dur={14} arc={200} />}
    <Pop3 t={t} at={f} text="FATURANIN TAMAMI" size={86} color={C.green} style={{ left: 600, top: 680 }} />
    <Sfx at={f} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const a = T('10 iş günü'); const b = T('2 ila 4'); const p = t >= b ? 1 : t >= a ? 0.4 : 0;
  return <AbsoluteFill><Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} /><Scrubber p={p} w={1400} marks={[{ at: 0.4, label: '10 İŞ GÜNÜ', color: C.teal }, { at: 1, label: '2–4 AY · TÜBİS', color: C.green }]} style={{ left: 260, top: 440 }} /></AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const k = T('kullanıcı hatası'); const a = T('6 ay');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 360 }}><Shield s={1} style={{ position: 'relative' }} /></Spring>
    {t >= k && <Stamp t={t} at={k} text="“KULLANICI HATASI”" size={56} style={{ left: 600, top: 380 }} />}
    {t >= a && <Spring at={a} style={{ left: 1100, top: 560 }}><div style={{ padding: '20px 36px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 56, color: '#fff' }}>6 AY KURALI</div></Spring>}
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Elektrik gidip', C: Flicker, sfx: 'impact', host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'kombin', C: Burned, shake: true, uses: ['buzdolabın', 'televizyonun'], host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'tamir faturasını', C: Bill, host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'EPDK', C: Epdk, flash: true, host: [{ g: 'point', e: 'mutlu' }] },
  { at: 'tek bir teknik', C: OneSentence, sfx: 'riser', host: [{ g: 'stop', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'dağıtım şirketi başvuruyu', C: Rejected, host: [{ g: 'facepalm', e: 'uzgun' }] },
  chapter('İlk hamle', { kicker: 'İlk hamle', title: 'Aynı gün 186’dan arıza kayıt numarası al', titleAt: '186' }),
  { at: 'Cihazın bozulduğu', C: Call186, uses: ['takip numarasını'], host: [{ g: 'explain' }, { at: 'takip numarasını', g: 'thumbs', e: 'goz-kirp' }] },
  chapter('Hemen ardından', { kicker: 'Hemen ardından', title: 'Yetkili servisten kritik ibareli rapor al', titleAt: 'kritik' }),
  { at: 'Cihazı mutlaka', C: ServiceReport, uses: ['şebeke kaynaklı', 'kendi adına'], host: [{ g: 'point', e: 'ciddi' }, { at: 'kendi adına', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Dağıtım şirketi çağrı', C: Excuse, caption: false, host: [{ g: 'shrug', e: 'suphe', place: 'corner' }] },
  { at: '186 arıza kayıt numaram', C: NetAnswer, caption: false, uses: ['açıyorum'], host: [{ g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Şimdi online', C: ToOnline, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  chapter('Sıradaki hamle', { kicker: 'Sıradaki hamle', title: '30 gün geçmeden tazminat başvurusu yap', titleAt: '30' }),
  { at: 'Hasarın oluştuğu', C: ThirtyDays, panel: true, uses: ['Online İşlemler', 'Hasar Tazminat'], host: [{ g: 'explain' }] },
  { at: 'Elektrik faturanı', C: Upload, panel: true, uses: ['servis raporunu', 'tamir faturanı', '186 kayıt', 'IBAN', 'onayla'], host: [{ g: 'explain' }, { at: 'onayla', g: 'thumbs', e: 'mutlu' }] },
  ask('Senin evinde de', { question: 'Elektrik dalgalanması yüzünden kombi, buzdolabı ya da televizyonun yandı mı? Paranı alabildin mi?', hintAt: 'aşağıya' }),
  chapter('Atlamaman gereken', { kicker: 'Atlamaman gereken detay', title: '10 iş günü yasal inceleme süresi', titleAt: '10', tone: 'red' }),
  { at: 'Dağıtım şirketi teknik', C: TenDays, uses: ['banka hesabına'], host: [{ g: 'explain' }, { at: 'banka hesabına', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Çoğu rehber', C: CardTip, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('186 kaydı', {
    title: 'VOLTAJ HASARI KONTROL KARTI',
    items: [
      { text: 'Aynı gün 186 kayıt numarası', at: '186' },
      { text: 'Raporda “şebeke kaynaklı”', at: 'kaydı' },
      { text: '30 iş günü içinde başvuru', at: '30 gün' },
      { text: '10 iş günü inceleme', at: '10 iş günü' },
      { text: 'Ret → Tüketici Hakem Heyeti', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'B PLANI',
  }),
  midCta('Haklarını tek tek', { at: 'abone', next: 'B PLANI', Teaser: RejectTeaser }),
  { at: 'Peki dağıtım şirketi', C: NoWave, host: [{ g: 'think', e: 'suphe' }] },
  chapter('Son aşamada', { kicker: 'Son aşamada', title: 'Şirket reddederse B planı', titleAt: 'B' }),
  { at: 'Şirket şebekede', C: PlanB, uses: ['Tüketici Hakem', 'bilirkişisi', 'tüm faturanı'], host: [{ g: 'explain' }, { at: 'tüm faturanı', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['10 iş günü', '2 ila 4'], host: [{ g: 'explain' }] },
  { at: 'Voltaj dalgalanmasından', C: Bridge, uses: ['kullanıcı hatası', '6 ay'], host: [{ g: 'thumbs', e: 'mutlu' }] },
];
