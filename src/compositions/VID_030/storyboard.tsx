/** VID_030 · Fazla mesai — 45 saat, %50 zam, 270 saat kuralı, kanıt, ihtirazi kayıt, 5 yıllık tahsil. Yüksek tempo + efekt kataloğu. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, C, Doc, F, Person, Phone, Sfx, Stack, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, midCta } from '../../tempo/kits';
import { Label, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';
import { CalFlip, Caret, Odometer, Ring, Scrubber, StrikeReplace, Typing, WordSpot, crash } from '../../tempo/fx2';

export const META: TempoMeta = {
  id: 'VID_030',
  title: 'Fazla Mesai Ücreti Nasıl Hesaplanır ve İspatlanır? 270 Saat Kuralı ve 5 Yıl Alacak Rehberi',
  category: 'İş hukuku · Fazla mesai',
  speed: { hookEnd: 'geçersiz kılıyor', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'FAZLA MESAİ', lines: [{ text: '“MAAŞA DAHİL”?' }, { text: '270 SAAT KURALI', tone: 'gold' }, { text: '5 YIL GERİYE', tone: 'red' }], badge: '270 SAAT' },
  endAt: 'Ekrandaki videoda',
};

const WORK = '#1F4E79';
/* ── bu videoya özel çizimler ── */
const Payslip: React.FC<{ s?: number; style?: React.CSSProperties; zero?: boolean }> = ({ s = 1, style, zero = true }) => (
  <div style={{ position: 'absolute', width: 600 * s, padding: 32 * s, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.2)', borderTop: `${12 * s}px solid ${WORK}`, fontFamily: F.m, fontSize: 26 * s, color: C.fg, ...style }}>
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 36 * s, color: C.ink }}>MAAŞ BORDROSU</div>
    {[['Çalışan', '•••• ••••'], ['Brüt ücret', '••.••• TL'], ['Fazla mesai', zero ? '0,00 TL' : '••• TL']].map(([k, v], i) => <div key={k} style={{ marginTop: 16 * s, padding: `${6 * s}px ${10 * s}px`, display: 'flex', justifyContent: 'space-between', background: i === 2 && zero ? '#FDE3E5' : 'transparent', color: i === 2 && zero ? C.red : C.fg, fontWeight: i === 2 ? 700 : 400 }}><span>{k}</span><span>{v}</span></div>)}
  </div>
);
const Clause: React.FC<{ s?: number; style?: React.CSSProperties }> = ({ s = 1, style }) => (
  <div style={{ position: 'absolute', width: 640 * s, padding: 34 * s, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.2)', borderTop: `${12 * s}px solid ${C.ink}`, ...style }}>
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 34 * s, color: C.ink }}>İŞ SÖZLEŞMESİ</div>
    {[0, 1, 2].map((i) => <div key={i} style={{ marginTop: 14 * s, height: 9 * s, width: `${92 - i * 12}%`, borderRadius: 5, background: '#D5DBE7' }} />)}
    <div style={{ marginTop: 18 * s, padding: `${8 * s}px ${12 * s}px`, background: '#FFE9A8', fontFamily: F.m, fontWeight: 700, fontSize: 24 * s, color: C.fg }}>md. 6: Fazla mesai maaşa dahildir.</div>
  </div>
);
const Clock: React.FC<{ t: number; s?: number; style?: React.CSSProperties }> = ({ t, s = 1, style }) => (
  <div style={{ position: 'absolute', width: 180 * s, height: 180 * s, borderRadius: 999, border: `${10 * s}px solid ${C.fg}`, background: '#fff', ...style }}>
    <div style={{ position: 'absolute', left: 80 * s, top: 20 * s, width: 10 * s, height: 70 * s, background: C.red, transformOrigin: '50% 100%', transform: `rotate(${t * 30}deg)` }} />
    <div style={{ position: 'absolute', left: 80 * s, top: 40 * s, width: 10 * s, height: 50 * s, background: C.fg, transformOrigin: '50% 100%', transform: `rotate(${t * 3}deg)` }} />
  </div>
);

/* ════════ GİRİŞ ════════ */
const Hours: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Clock t={t} s={1.6} style={{ left: 260, top: 330 }} /><Odometer t={t} at={0} value={52} size={200} color={C.red} suffix="SAAT" style={{ left: 760, top: 360 }} /><div style={{ position: 'absolute', left: 760, top: 620, fontFamily: F.u, fontWeight: 800, fontSize: 36, color: C.dim }}>haftalık · yasal sınır 45</div><Sfx at={0} name="key" volume={0.3} /></AbsoluteFill>; };
const ZeroLine: React.FC = () => { const { t } = useShot(); const c = crash(t, 6);
  return <AbsoluteFill style={{ transform: `translateX(${c.x}px)` }}><Spring at={0} style={{ left: 600, top: 260 }}><Payslip style={{ position: 'relative' }} /></Spring><Rings t={t} x={900} y={560} color={C.red} max={200} /><Sfx at={6} name="impact" volume={0.4} /></AbsoluteFill>; };
const FiveYears: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><CalFlip t={t} at={0} labels={['1', '2', '3', '4', '5']} every={4} head="YIL" style={{ left: 240, top: 300 }} /><Stack n={8} x={1100} y={760} s={150} t={t} at={4} /><Pop3 t={t} at={6} text="ALACAK BİRİKİYOR" size={90} color={C.hi} style={{ left: 760, top: 160 }} /><Sfx at={4} name="cash" volume={0.35} /></AbsoluteFill>; };
const Contract: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Bob amp={6} style={{ left: 600, top: 300 }}><Clause style={{ position: 'relative', transform: `rotate(${Math.sin(t / 9) * 1.5}deg)` }} /></Bob><Sfx at={0} name="paper" volume={0.35} /></AbsoluteFill>; };
const TwoRules: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, 8)}px)` }}><StrikeReplace t={t} at={4} from="MAAŞA DAHİL" to="GEÇERSİZ" size={140} style={{ left: 240, top: 300 }} /><Spring at={10} style={{ left: 640, top: 640 }}><div style={{ padding: '16px 34px', borderRadius: 999, background: C.ink, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff' }}>YARGITAY · 2 KURAL</div></Spring><Sfx at={8} name="impact" volume={0.45} /></AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const Week: React.FC = () => { const { t, T } = useShot(); const g = T('günde en fazla'); const days = [9, 9, 9, 9, 9, 6]; // DAT-31
  return <AbsoluteFill>
    <Pop3 t={t} at={0} text="HAFTADA 45 SAAT" size={100} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 300, top: 300, width: 1100, height: 520, borderBottom: `6px solid ${C.fg}` }}>
      {days.map((h, i) => { const p = r(t, 2 + i * 2, 10); return <div key={i} style={{ position: 'absolute', left: 40 + i * 175, bottom: 0, width: 120, height: h * 40 * p, borderRadius: '12px 12px 0 0', background: WORK }} />; })}
      {t >= g && <div style={{ position: 'absolute', left: 0, bottom: 11 * 40, width: 1100, height: 0, borderTop: `6px dashed ${C.red}` }} />}
      {t >= g && <div style={{ position: 'absolute', right: 0, bottom: 11 * 40 + 14, fontFamily: F.u, fontWeight: 900, fontSize: 36, color: C.red }}>GÜNLÜK EN FAZLA 11 SAAT</div>}
    </div>
    <Sfx at={g} name="click" volume={0.3} />
  </AbsoluteFill>; };
const Premium: React.FC = () => { const { t, T } = useShot(); const y = T('yüzde 50');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 240, top: 340, fontFamily: F.d, fontWeight: 900, fontSize: 150, color: C.fg }}>100 TL</div>
    <div style={{ position: 'absolute', left: 240, top: 520, fontFamily: F.u, fontWeight: 700, fontSize: 32, color: C.dim }}>normal saatlik · temsilî</div>
    {t >= y && <Trail t={t} at={y} d="M720 430 Q900 300 1080 430" color={C.hi} w={10} dur={10} />}
    {t >= y && <Odometer t={t} at={y} value={150} size={150} color={C.green} suffix="TL" style={{ left: 1120, top: 340 }} />}
    {t >= y && <Spring at={y + 6} style={{ left: 1160, top: 560 }}><div style={{ padding: '14px 28px', borderRadius: 999, background: C.hi, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff' }}>+%50</div></Spring>}
    <Sfx at={y} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const Night: React.FC = () => { const { t, T } = useShot(); const b = T('7 buçuk'); const p = t >= b ? r(t, b, 14) : 0;
  return <AbsoluteFill style={{ background: 'linear-gradient(180deg, #E4E8F7, #EEF2F8)' }}>
    <Bob amp={8} style={{ left: 240, top: 220 }}><svg width="220" height="220" viewBox="0 0 100 100"><path d="M70 10 A40 40 0 1 0 90 70 A32 32 0 1 1 70 10Z" fill={C.gold} /></svg></Bob>
    <div style={{ position: 'absolute', left: 600, top: 440, width: 1000, height: 90, borderRadius: 45, background: '#fff', boxShadow: '0 12px 30px rgba(15,23,42,0.12)', overflow: 'hidden' }}><div style={{ width: `${p * 75}%`, height: '100%', background: WORK }} />{t >= b + 14 && <div style={{ position: 'absolute', left: '75%', top: 0, width: `${r(t, b + 14, 10) * 25}%`, height: '100%', background: C.red }} />}</div>
    <div style={{ position: 'absolute', left: 600, top: 560, fontFamily: F.u, fontWeight: 900, fontSize: 40, color: C.fg }}>7,5 saat sonrası = FAZLA MESAİ</div>
    <Sfx at={b + 14} name="impact" volume={0.35} />
  </AbsoluteFill>; };
const Cap270: React.FC = () => { const { t, T } = useShot(); const a = T('270 saate'); const o = T('aşan her saat'); // DAT-31
  return <AbsoluteFill>
    <Ring p={t >= a ? r(t, a, 16) : 0} size={420} color={C.hi} label="270" sub="SAAT / YIL" style={{ left: 260, top: 300 }} />
    {t >= o && <Spring at={o} style={{ left: 820, top: 340 }}><div style={{ width: 860, padding: '34px 40px', borderRadius: 24, background: '#fff', borderLeft: `14px solid ${C.red}`, boxShadow: '0 20px 50px rgba(15,23,42,0.15)' }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 56, color: C.red }}>270+ → ÖDENİR</div><div style={{ marginTop: 12, fontFamily: F.u, fontWeight: 700, fontSize: 34, color: C.fg }}>“Maaşa dahil” yalnızca 270 saate kadar</div></div></Spring>}
    <Burst t={t} at={o} x={1200} y={460} n={10} colors={[C.red, C.gold]} />
    <Sfx at={o} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const MinWage: React.FC = () => { const { t, T } = useShot(); const g = T('tamamen geçersizdir'); const i = T('ilk saatten');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 300 }}><div style={{ padding: '20px 30px', borderRadius: 16, background: WORK, fontFamily: F.d, fontWeight: 900, fontSize: 50, color: '#fff' }}>ASGARİ ÜCRET</div></Spring>
    {t >= g && <StrikeReplace t={t} at={g} from="MAAŞA DAHİL" to="TAMAMEN GEÇERSİZ" size={100} style={{ left: 200, top: 460 }} />}
    {t >= i && <Pop3 t={t} at={i} text="İLK SAATTEN ÖDENİR" size={80} color={C.green} style={{ left: 200, top: 700 }} />}
    <Sfx at={g} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const HrSays: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Spring at={0} style={{ left: 200, top: 300 }}><Building label="İNSAN KAYNAKLARI" color={WORK} style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring><div style={{ position: 'absolute', left: 660, top: 330 }}><Typing t={t} at={2} text="“Sözleşmende mesai maaşa dahil yazıyor. Ek ücret isteme hakkın yok.”" size={50} w={1100} /></div><Sfx at={0} name="notify" volume={0.35} /></AbsoluteFill>; };
const NetAnswer: React.FC = () => { const { t, T } = useShot(); const e = T('mevcut'); const ans = 'Yıllık 270 saati aşan ve asgari ücret düzeyindeki maaşlarda bu madde geçersizdir, tüm mesai kayıtlarım bende mevcut.';
  return <AbsoluteFill>
    <Spring at={0} d={12} origin="0% 0%" style={{ left: 200, top: 260 }}><div style={{ width: 1300, padding: '40px 50px', borderRadius: 28, background: '#fff', borderLeft: `16px solid ${C.green}`, boxShadow: '0 30px 80px rgba(15,23,42,0.18)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 16, fontFamily: F.u, fontWeight: 800, fontSize: 56, lineHeight: 1.3 }}><WordSpot t={t} at={0} end={e + 4} text={ans} /></div>
    </div></Spring>
    <Stamp t={t} at={e} text="270 SAAT" color={C.green} size={70} style={{ left: 1300, top: 790 }} />
    <Sfx at={e} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const ToEvidence: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Pop3 t={t} at={0} text="KANIT TOPLA" size={130} color={C.hi} style={{ left: 170, top: 120 }} /><Flock t={t} at={4} from={[300, 800]} to={[1400, 460]} n={4} kind="note" node={<Doc title="KAYIT" style={{ position: 'relative', transform: 'scale(0.35)', transformOrigin: '0 0' }} />} dur={14} every={3} arc={160} /><Sfx at={4} name="whoosh" volume={0.3} /></AbsoluteFill>; };
const EvidenceGrid: React.FC = () => { const { t, T } = useShot(); const it = [['Turnike · giriş 07:58 / çıkış 21:40', 0, WORK], ['İş e-postası · gönderim 23:14', T('e-postalarının'), C.blue], ['WhatsApp görev mesajı', T('WhatsApp görev'), '#25D366'], ['Vardiya çizelgesi', T('vardiya'), C.hi], ['Tanık: iş arkadaşı', T('iş arkadaşı'), C.purple]] as const;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 200, display: 'flex', flexDirection: 'column', gap: 18 }}>{it.map(([l, a, c]) => t < a ? null : <Spring key={l} at={a} origin="0% 50%" style={{ position: 'relative' }}><div style={{ width: 1000, padding: '18px 26px', borderRadius: 14, background: '#fff', borderLeft: `12px solid ${c}`, boxShadow: '0 12px 30px rgba(15,23,42,0.12)', fontFamily: F.u, fontWeight: 800, fontSize: 38, color: C.fg }}>{l}</div></Spring>)}</div>
    <Bob amp={6} style={{ left: 1340, top: 380 }}><Clock t={t} s={1.6} /></Bob>
    {it.map(([l, a]) => <Sfx key={l} at={a} name="click" volume={0.28} />)}
  </AbsoluteFill>; };
const Protest: React.FC = () => { const { t, T } = useShot(); const s = T('saklıdır'); const z = T('zorlaşır');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 260, top: 200 }}><Payslip style={{ position: 'relative' }} /></Spring>
    <div style={{ position: 'absolute', left: 260, top: 640, width: 600, padding: '20px 24px', background: '#FFF6D8', fontFamily: F.m, fontWeight: 700, fontSize: 32, color: C.blue }}><Caret t={t} at={s - 14} end={s + 4} text="Fazla mesai alacaklarım saklıdır." /><svg data-free width="260" height="70" viewBox="0 0 260 70" style={{ display: 'block', marginTop: 8 }}><path d="M10 50 Q50 0 90 40 T170 30 T250 40" fill="none" stroke={C.blue} strokeWidth="5" strokeDasharray="400" strokeDashoffset={400 * (1 - r(t, s, 12))} /></svg></div>
    {t >= z && <Spring at={z} style={{ left: 1100, top: 380 }}><div style={{ padding: '22px 34px', borderRadius: 20, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff' }}>KAYITSIZ İMZA = RİSK</div></Spring>}
    <Sfx at={s} name="paper" volume={0.35} />
  </AbsoluteFill>; };
const CardTip: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta');
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    <Bob amp={6} style={{ left: 200, top: 440 }}><Payslip s={0.6} style={{ position: 'relative', transform: 'rotate(-6deg)' }} /></Bob>
    {t >= k && <Spring at={k} d={16} style={{ left: 760, top: 320 }}><div style={{ position: 'relative', width: 900, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>FAZLA MESAİ KARTI</div>
      {['45 saat üstü = +%50', '“Maaşa dahil” en çok 270 saat', 'Kanıt + ihtirazi kayıt'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 34, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 3, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
      <Shine t={t} at={k + 20} w={900} h={360} r={28} />
    </div></Spring>}
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const CollectTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Slam at={0} text="MASRAFSIZ TAHSİL" size={110} color={C.hi} style={{ left: 140, top: 170 }} /><Stack n={6} x={360} y={760} s={150} t={t} at={2} />{t >= 12 && <Spring at={12} style={{ left: 1040, top: 360 }}><div style={{ width: 540, height: 380, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.hi }}>5 YIL GERİ</div></Spring>}</AbsoluteFill>; };
const Question: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Stack n={7} x={420} y={780} s={160} t={t} at={0} /><Pop3 t={t} at={4} text="NASIL TAHSİL?" size={110} color={C.hi} style={{ left: 900, top: 440 }} /></AbsoluteFill>; };
const Collect: React.FC = () => { const { t, T } = useShot(); const n = T('noter'); const a = T('Arabuluculuk'); const y = T('son 5 yılın');
  return <AbsoluteFill>
    {t >= n && <Spring at={n} style={{ left: 170, top: 260 }}><Doc title="NOTER İHTARNAMESİ" style={{ position: 'relative', transform: 'scale(0.75) rotate(-3deg)', transformOrigin: '0 0' }} /></Spring>}
    {t >= a && <Spring at={a} style={{ left: 620, top: 260 }}><Building label="ARABULUCULUK" color={WORK} style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring>}
    {t >= a && <Spring at={a + 6} style={{ left: 660, top: 800 }}><div style={{ padding: '12px 26px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>ÜCRETSİZ</div></Spring>}
    {t >= y && <CalFlip t={t} at={y} labels={['1', '2', '3', '4', '5']} every={3} head="YIL" style={{ left: 1180, top: 280 }} />}
    {t >= y && <Flock t={t} at={y + 10} from={[1300, 300]} to={[1500, 820]} n={5} kind="coin" dur={14} every={2} />}
    <Sfx at={y + 10} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const a = T('3 ila 4'); const b = T('anlaşma olmazsa'); const c = T('mevduat faiziyle'); const p = t >= c ? 1 : t >= b ? 0.6 : t >= a ? 0.3 : 0;
  return <AbsoluteFill><Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} /><Scrubber p={p} w={1400} marks={[{ at: 0.3, label: '3–4 HAFTA', color: WORK }, { at: 0.6, label: 'İŞ MAHKEMESİ', color: C.purple }, { at: 1, label: '5 YIL + FAİZ', color: C.green }]} style={{ left: 260, top: 440 }} /></AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const e = T('elden'); const s = T('SGK primini');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 300 }}><Payslip s={0.7} zero={false} style={{ position: 'relative' }} /></Spring>
    {t >= e && <Spring at={e} style={{ left: 720, top: 360 }}><div style={{ width: 380, height: 240, borderRadius: 16, background: '#E8D9B5', border: '5px solid #B08D45', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 52, color: '#6B4E12', transform: `rotate(${Math.sin(t / 6) * 3}deg)` }}>ELDEN</div></Spring>}
    {t >= s && <Spring at={s} style={{ left: 1220, top: 400 }}><div style={{ padding: '20px 34px', borderRadius: 999, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#fff' }}>SGK: ASGARİ GÖSTERİM</div></Spring>}
    {t >= s && <Rings t={t} x={1460} y={440} color={C.red} max={200} />}
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Haftada 45', C: Hours, sfx: 'impact', host: [{ g: 'think', e: 'saskin', place: 'cornerL', flip: false }] },
  { at: 'bordronda tek', C: ZeroLine, flash: true, host: [{ g: 'facepalm', e: 'uzgun', place: 'cornerL', flip: false }] },
  { at: 'son 5 yıla', C: FiveYears, host: [{ g: 'point', e: 'goz-kirp' }] },
  { at: 'Sözleşmende', C: Contract, host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }] },
  { at: 'iki kesin', C: TwoRules, shake: true, host: [{ g: 'slam', e: 'ciddi' }] },
  chapter('İlk aşamada', { kicker: 'İlk aşamada', title: 'Yasal sınır ve %50 zam', titleAt: 'zam oranını' }),
  { at: 'Haftalık yasal', C: Week, uses: ['günde en fazla'], host: [{ g: 'explain', place: 'cornerL', flip: false }] },
  { at: '45 saati aşan her', C: Premium, uses: ['yüzde 50'], host: [{ g: 'thumbs', e: 'mutlu' }] },
  { at: 'Gece vardiyasında', C: Night, uses: ['7 buçuk'], host: [{ g: 'explain', e: 'ciddi' }] },
  chapter('Ardından', { kicker: 'Ardından', title: '“Maaşa dahil” tuzağı', titleAt: 'tuzağını', tone: 'red' }),
  { at: 'İş sözleşmende bu', C: Cap270, uses: ['270 saate', 'aşan her saat'], host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'Ayrıca asgari', C: MinWage, uses: ['tamamen geçersizdir', 'ilk saatten'], host: [{ g: 'slam', e: 'ciddi' }, { at: 'ilk saatten', g: 'thumbs', e: 'mutlu' }] },
  { at: 'İnsan kaynakları', C: HrSays, caption: false, host: [{ g: 'shrug', e: 'suphe', place: 'corner' }] },
  { at: 'Yıllık 270 saati', C: NetAnswer, caption: false, uses: ['mevcut'], host: [{ g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Şimdi işten', C: ToEvidence, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  chapter('Hemen peşinden', { kicker: 'Hemen peşinden', title: 'Reddedilemez kanıtlar', titleAt: 'toplamak' }),
  { at: 'Kart okuma', C: EvidenceGrid, uses: ['e-postalarının', 'WhatsApp görev', 'vardiya', 'iş arkadaşı'], host: [{ g: 'explain', place: 'corner' }] },
  ask('Senin çalıştığın', { question: 'İşyerinde haftada 45 saatin üstünde çalışıp fazla mesai alamadığın oluyor mu?', hintAt: 'Aşağıya' }),
  chapter('Kritik kontrol', { kicker: 'Kritik kontrol', title: 'Bordroya ihtirazi kayıt', titleAt: 'ihtirazi', tone: 'red' }),
  { at: 'Önüne fazla', C: Protest, uses: ['saklıdır', 'zorlaşır'], host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'Çoğu rehber', C: CardTip, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('270 saat kuralını', {
    title: 'FAZLA MESAİ ÖZET KARTI',
    items: [
      { text: '45 saat üstü +%50 · gece 7,5 saat', at: '270 saat' },
      { text: '“Maaşa dahil” en çok 270 saat/yıl', at: 'kuralını' },
      { text: 'Turnike · e-posta · WhatsApp · tanık', at: 'delil listesini' },
      { text: 'Bordroya ihtirazi kayıt', at: 'özet kartının' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'MASRAFSIZ TAHSİL',
  }),
  midCta('Haklarını tek tek', { at: 'abone', next: 'MASRAFSIZ TAHSİL', Teaser: CollectTeaser }),
  { at: 'Tüm kanıtlar', C: Question, host: [{ g: 'think', e: 'suphe' }] },
  chapter('Ve son olarak', { kicker: 'Ve son olarak', title: 'Haklı fesih ya da arabuluculuk', titleAt: 'arabuluculukla' }),
  { at: 'Ödenmeyen mesai ücretleri', C: Collect, uses: ['noter', 'Arabuluculuk', 'son 5 yılın'], host: [{ g: 'explain' }, { at: 'son 5 yılın', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['3 ila 4', 'anlaşma olmazsa', 'mevduat faiziyle'], host: [{ g: 'explain' }] },
  { at: 'Ödenmeyen fazla mesailerini', C: Bridge, uses: ['elden', 'SGK primini'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'elden', g: 'stop', e: 'saskin' }] },
];
