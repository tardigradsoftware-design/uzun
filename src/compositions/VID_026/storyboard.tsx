/** VID_026 · Haksız icra ödeme emrine 7 günde itiraz — kilit cümle, UYAP, nöbetçi icra. Yüksek tempo + efekt kataloğu. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, Building, C, Doc, F, House, IdCard, Lock, Person, Phone, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, midCta } from '../../tempo/kits';
import { Label, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';
import { CalFlip, Caret, Loupe, Odometer, Ring, Scrubber, StrikeReplace, Typing, WordSpot, crash } from '../../tempo/fx2';

export const META: TempoMeta = {
  id: 'VID_026',
  title: 'Haksız İcra Ödeme Emrine İtiraz Nasıl Yapılır? 7 Gün Kuralı ve UYAP Dilekçe Rehberi',
  category: 'İcra hukuku · Ödeme emri',
  speed: { hookEnd: 'kesinleşebilir', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'İCRA ÖDEME EMRİ', lines: [{ text: '7 GÜNÜN VAR' }, { text: 'BU CÜMLEYİ YAZ', tone: 'gold' }, { text: 'YOKSA KESİNLEŞİR', tone: 'red' }], badge: 'UYAP' },
  endAt: 'Ekrandaki videoda',
};

const UYAP = '#1D3A6E';
/* ── bu videoya özel çizimler ── */
const Order: React.FC<{ style?: React.CSSProperties; s?: number }> = ({ style, s = 1 }) => (
  <div style={{ position: 'absolute', width: 620 * s, padding: 34 * s, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.2)', borderTop: `${12 * s}px solid ${C.red}`, ...style }}>
    <div style={{ display: 'flex', justifyContent: 'space-between' }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 36 * s, color: C.ink }}>ÖDEME EMRİ</div><div style={{ padding: `${4 * s}px ${12 * s}px`, border: `${3 * s}px solid ${C.ink}`, fontFamily: F.m, fontWeight: 700, fontSize: 22 * s }}>Örnek No: 7</div></div>
    <div style={{ marginTop: 16 * s, fontFamily: F.m, fontSize: 22 * s, color: C.fg }}>••• İcra Dairesi · Esas 2025/•••</div>
    <div style={{ fontFamily: F.m, fontSize: 22 * s, color: C.fg }}>Alacaklı: Örnek Firma (temsilî)</div>
    {[0, 1, 2].map((i) => <div key={i} style={{ marginTop: 14 * s, height: 10 * s, width: `${90 - i * 14}%`, borderRadius: 5, background: '#D5DBE7' }} />)}
  </div>
);
const StopSign: React.FC<{ s?: number }> = ({ s = 1 }) => <svg width={240 * s} height={240 * s} viewBox="0 0 100 100"><polygon points="30,2 70,2 98,30 98,70 70,98 30,98 2,70 2,30" fill={C.red} stroke="#fff" strokeWidth="4" /><text x="50" y="60" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="24" fill="#fff">DUR</text></svg>;
const Token: React.FC<{ s?: number }> = ({ s = 1 }) => <div style={{ width: 300 * s, height: 110 * s, borderRadius: 24 * s, background: '#2A3352', display: 'flex', alignItems: 'center', gap: 16 * s, padding: `0 ${24 * s}px` }}><div style={{ width: 60 * s, height: 50 * s, borderRadius: 8 * s, background: '#8A93AD' }} /><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 36 * s, color: '#fff' }}>E-İMZA</div></div>;

/* ════════ GİRİŞ ════════ */
const Knock: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 1100, top: 220, width: 380, height: 600, borderRadius: '20px 20px 0 0', background: '#8A5A12' }}><div style={{ position: 'absolute', right: 40, top: 300, width: 30, height: 30, borderRadius: 99, background: C.gold }} /></div>
    <Rings t={t} x={1290} y={520} color={C.red} max={220} />
    <Spring at={4} style={{ left: 300, top: 360 }}><Order s={0.9} style={{ position: 'relative', transform: 'rotate(-4deg)' }} /></Spring>
    <Sfx at={0} name="impact" volume={0.4} /><Sfx at={2} name="impact" volume={0.3} />
  </AbsoluteFill>; };
const SevenDays: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Ring p={r(t, 0, 14)} size={420} color={C.red} label="7" sub="GÜN" style={{ left: 750, top: 300 }} /><Sfx at={0} name="riser" volume={0.3} /></AbsoluteFill>; };
const DayEight: React.FC = () => { const { t } = useShot(); const c = crash(t, 4);
  return <AbsoluteFill style={{ transform: `translateX(${c.x}px)` }}><CalFlip t={t} at={0} labels={['7', '8']} every={4} head="GÜN" style={{ left: 300, top: 300 }} /><Stamp t={t} at={6} text="KESİNLEŞTİ" size={100} style={{ left: 760, top: 420 }} /><Sfx at={6} name="stamp" volume={0.5} /></AbsoluteFill>; };
const Garnish: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><div style={{ position: 'absolute', left: 500, top: 360, transform: 'scale(0.9)', transformOrigin: '0 0' }}><BankCard style={{ position: 'relative' }} /></div><Spring at={4} style={{ left: 1000, top: 300 }}><Lock s={1} style={{ position: 'relative' }} /></Spring><Pop3 t={t} at={4} text="MAAŞA HACİZ" size={120} color={C.red} style={{ left: 170, top: 100 }} /><Sfx at={4} name="impact" volume={0.45} /></AbsoluteFill>; };
const NotEnough: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><StrikeReplace t={t} at={2} from="“BORCUM YOKTUR”" to="YETMEZ!" size={110} style={{ left: 200, top: 380 }} /><Sfx at={2} name="swish" volume={0.3} /></AbsoluteFill>; };
const InterestUp: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, 14)}px)` }}><Odometer t={t} at={0} value={48750} size={160} color={C.red} suffix="TL" style={{ left: 400, top: 380 }} /><div style={{ position: 'absolute', left: 400, top: 580, fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>faiz + masraf · temsilî</div><Sfx at={14} name="impact" volume={0.45} /></AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const CornerLoupe: React.FC = () => { const { t, T } = useShot(); const i = T('ilamsız'); const g = T('7 takvim'); // CMP-68
  const doc = <Order />;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 200, top: 260 }}>{doc}</div>
    <Loupe x={720} y={320} r={150} zoom={2.2} ox={200} oy={260}>{doc}</Loupe>
    {t >= i && <Spring at={i} style={{ left: 1100, top: 260 }}><div style={{ padding: '18px 30px', borderRadius: 16, background: C.purple, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#fff' }}>İLAMSIZ İCRA</div></Spring>}
    {t >= g && <Ring p={r(t, g, 16)} size={300} color={C.red} label="7" sub="TAKVİM GÜNÜ" style={{ left: 1160, top: 440 }} />}
  </AbsoluteFill>; };
const Notes: React.FC = () => { const { t, T } = useShot(); const a = [T('icra dairesi adını'), T('esas numarasını'), T('alacaklı bilgisini')];
  return <AbsoluteFill>
    <Order style={{ left: 200, top: 260 }} />
    <div style={{ position: 'absolute', left: 1000, top: 260, width: 700, padding: 40, borderRadius: 20, background: '#FFF6D8', boxShadow: '0 16px 40px rgba(15,23,42,0.14)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink }}>NOTLARIM</div>
      {['İcra dairesi: •••', 'Esas no: 2025/•••', 'Alacaklı: Örnek Firma'].map((x, i) => t < a[i] ? null : <div key={x} style={{ marginTop: 22, fontFamily: F.m, fontWeight: 700, fontSize: 34, color: C.fg }}><Caret t={t} at={a[i]} end={a[i] + 10} text={x} /></div>)}
    </div>
  </AbsoluteFill>; };
const KeySentence: React.FC = () => { const { t, T } = useShot(); const e = T('ediyorum'); const s = 'Yukarıda esas numarası yazılı icra dosyasında borca, borcun tamamına, işlemiş ve işleyecek faize, faiz oranına ve tüm ferilerine açıkça itiraz ediyorum.'; // TYP-60
  return <AbsoluteFill>
    <Spring at={0} d={12} origin="0% 0%" style={{ left: 170, top: 200 }}><div style={{ width: 1400, padding: '40px 50px', background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.18)', borderTop: `14px solid ${UYAP}` }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: UYAP }}>KİLİT CÜMLE</div>
      <div style={{ marginTop: 16, fontFamily: F.u, fontWeight: 800, fontSize: 50, lineHeight: 1.3 }}><WordSpot t={t} at={0} end={e + 2} text={s} /></div>
    </div></Spring>
    <Stamp t={t} at={e} text="TAM İTİRAZ" color={C.green} size={64} style={{ left: 1240, top: 820 }} />
    <Sfx at={e} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const Signature: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 300, top: 300 }}><Doc title="SENET / SÖZLEŞME" style={{ position: 'relative' }} /></Spring>
    <svg data-free width="300" height="100" viewBox="0 0 300 100" style={{ position: 'absolute', left: 320, top: 620 }}><path d="M10 40 L60 80 L110 20 L160 80 L210 30 L290 60" fill="none" stroke={C.red} strokeWidth="6" /></svg>
    <Stamp t={t} at={6} text="İMZAYA İTİRAZ" size={80} style={{ left: 760, top: 440 }} />
    <Sfx at={6} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const LawyerCall: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Phone head="Alacaklı avukatı" style={{ left: 170, top: 150, transform: `scale(0.8) rotate(${Math.sin(t * 2.4) * 3}deg)`, transformOrigin: '0 0' }} /><div style={{ position: 'absolute', left: 620, top: 300 }}><Typing t={t} at={2} text="“İtiraz edersen masraf katlanır, hemen indirimli öde!”" size={48} w={1100} /></div><Sfx at={0} name="notify" volume={0.35} /></AbsoluteFill>; };
const NetAnswer: React.FC = () => { const { t, T } = useShot(); const e = T('sunuyorum'); const ans = 'Borç bana ait değil, 7 günlük yasal süremde resmi itiraz dilekçemi sunuyorum.';
  return <AbsoluteFill>
    <Spring at={0} d={12} origin="0% 0%" style={{ left: 200, top: 280 }}><div style={{ width: 1300, padding: '40px 50px', borderRadius: 28, background: '#fff', borderLeft: `16px solid ${C.green}`, boxShadow: '0 30px 80px rgba(15,23,42,0.18)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 16, fontFamily: F.u, fontWeight: 800, fontSize: 60, lineHeight: 1.3 }}><WordSpot t={t} at={0} end={e + 4} text={ans} /></div>
    </div></Spring>
    <Stamp t={t} at={e} text="İTİRAZ" color={C.green} size={70} style={{ left: 1300, top: 720 }} />
    <Sfx at={e} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const ToUyap: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Bob amp={6} style={{ left: 300, top: 420 }}><Token s={1.3} /></Bob><Flock t={t} at={4} from={[700, 480]} to={[1400, 420]} n={1} kind="note" node={<div style={{ padding: '16px 30px', borderRadius: 16, background: UYAP, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>UYAP</div>} dur={16} arc={160} /><Pop3 t={t} at={2} text="ANINDA DURDUR" size={110} color={C.green} style={{ left: 170, top: 100 }} /></AbsoluteFill>; };
const UyapSteps: React.FC = () => { const { t, T } = useShot(); const st = [['Dosya İşlemleri', T('Dosya İşlemleri')], ['İcra dosyası seç', T('ilgili icra')], ['Evrak Gönder', T('Evrak Gönder')], ['Dilekçe yükle', T('yükleyip')], ['e-İmza ile onayla', T('e-imzayla onayla')]] as const;
  return <AbsoluteFill>
    <Win w={1300} h={640} style={{ left: 310, top: 180 }}>
      <div style={{ height: 76, background: UYAP, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>UYAP Vatandaş Portalı</div>
      <div style={{ margin: 30, display: 'flex', flexDirection: 'column', gap: 16 }}>{st.map(([l, a], i) => <div key={l} style={{ padding: '18px 24px', borderRadius: 14, background: t >= a ? '#E5ECFF' : '#F6F7FB', color: t >= a ? UYAP : '#9AA6C0', fontFamily: F.u, fontWeight: 800, fontSize: 32, transform: `scale(${t >= a && t < a + 6 ? 1.03 : 1})` }}>{i + 1}. {l}{t >= a ? '  ✓' : ''}</div>)}</div>
    </Win>
    <Label style={{ left: 310, top: 840 }} />
    {st.map(([l, a]) => <Sfx key={l} at={a} name="click" volume={0.25} />)}
  </AbsoluteFill>; };
const Courthouse: React.FC = () => { const { t, T } = useShot(); const n = T('Nöbetçi'); const m = T('muhabere'); const a = T('alındı'); // DAT-39 Route
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 340 }}><IdCard style={{ position: 'relative', transform: 'scale(0.6)', transformOrigin: '0 0' }} /></Spring>
    {t >= n && <Spring at={n} style={{ left: 560, top: 300 }}><Building label="NÖBETÇİ İCRA" color={UYAP} style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring>}
    {t >= m && <Trail t={t} at={m} d="M900 520 Q1150 260 1450 480" color={C.hi} w={10} dur={14} />}
    {t >= m && <Spring at={m + 10} style={{ left: 1360, top: 300 }}><Building label="TAKİP DAİRESİ" color="#2A3352" style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring>}
    <Stamp t={t} at={a} text="TARİHLİ ALINDI" color={C.green} size={56} style={{ left: 600, top: 760 }} />
    <Sfx at={a} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const CardTip: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta');
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    <Bob amp={6} style={{ left: 200, top: 440 }}><Order s={0.6} style={{ position: 'relative', transform: 'rotate(-6deg)' }} /></Bob>
    {t >= k && <Spring at={k} d={16} style={{ left: 760, top: 320 }}><div style={{ position: 'relative', width: 900, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>İCRA İTİRAZ KARTI</div>
      {['Örnek 7 → 7 takvim günü', 'Kilit cümle: borç + faiz + feriler', 'UYAP e-imza ya da nöbetçi icra'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 34, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 3, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
      <Shine t={t} at={k + 20} w={900} h={360} r={28} />
    </div></Spring>}
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const WhatTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Slam at={0} text="İTİRAZDAN SONRA?" size={110} color={C.hi} style={{ left: 140, top: 170 }} /><Bob amp={6} style={{ left: 260, top: 400 }}><StopSign /></Bob>{t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.hi }}>TAKİP DURUR</div></Spring>}</AbsoluteFill>; };
const WhatHappens: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Order style={{ left: 650, top: 380 }} /><Pop3 t={t} at={4} text="SANİYESİNDE NE OLUR?" size={100} color={C.hi} style={{ left: 170, top: 120 }} /></AbsoluteFill>; };
const Stopped: React.FC = () => { const { t, T } = useShot(); const h = T('haciz'); const d = T('dava açıp');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 300 }}><StopSign s={1.3} /></Spring>
    {t >= h && <div style={{ position: 'absolute', left: 640, top: 340, transform: 'scale(0.7)', transformOrigin: '0 0' }}><BankCard style={{ position: 'relative' }} /><Lock s={0.7} style={{ left: 420, top: -60, transform: `translateY(${-r(t, h, 10) * 60}px) rotate(${r(t, h, 10) * 30}deg)`, opacity: 1 - r(t, h + 8, 8) }} /></div>}
    {t >= d && <Spring at={d} style={{ left: 1180, top: 300 }}><Building label="İSPAT ALACAKLIDA" color="#2A3352" style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0' }} /></Spring>}
    <Burst t={t} at={h} x={800} y={420} n={12} colors={[C.teal, C.gold]} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const a = T('7 gün'); const b = T('1 yıl'); const c = T('düşer'); const p = t >= c ? 1 : t >= b ? 0.66 : t >= a ? 0.25 : 0;
  return <AbsoluteFill><Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} /><Scrubber p={p} w={1400} marks={[{ at: 0.25, label: '7 GÜN · DURUR', color: C.red }, { at: 0.66, label: '1 YIL', color: C.purple }, { at: 1, label: 'DOSYA DÜŞER', color: C.green }]} style={{ left: 260, top: 440 }} /></AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const e = T('eski adresine'); const m = T('ayda bir');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 360 }}><StopSign s={0.9} /></Spring>
    {t >= e && <Spring at={e} style={{ left: 560, top: 300 }}><House style={{ position: 'relative', transform: 'scale(0.6)', transformOrigin: '0 0', opacity: 0.7 }} /></Spring>}
    {t >= e && <Flock t={t} at={e + 2} from={[1600, 200]} to={[720, 420]} n={1} kind="note" node={<div style={{ width: 180, height: 110, borderRadius: 10, background: '#fff', border: '5px solid #2A3352' }} />} dur={14} arc={100} />}
    {t >= m && <Spring at={m} style={{ left: 1160, top: 380 }}><div style={{ padding: '20px 34px', borderRadius: 999, background: C.edv, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff' }}>AYDA BİR KONTROL</div></Spring>}
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Kapına hiç', C: Knock, sfx: 'impact', host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'tam 7', C: SevenDays, host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'Sekizinci gün', C: DayEight, shake: true, host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'maaşına haciz', C: Garnish, host: [{ g: 'stop', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Üstelik dilekçeye', C: NotEnough, host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'faiz ve masraflar', C: InterestUp, flash: true, host: [{ g: 'facepalm', e: 'saskin' }] },
  chapter('Öncelikle', { kicker: 'Öncelikle', title: 'Süreyi ve evrak türünü kontrol et', titleAt: 'süreyi' }),
  { at: 'Ödeme emrinin sağ', C: CornerLoupe, uses: ['ilamsız', '7 takvim'], host: [{ g: 'explain', e: 'ciddi' }] },
  { at: 'Evrakın üstündeki', C: Notes, uses: ['icra dairesi adını', 'esas numarasını', 'alacaklı bilgisini'], host: [{ g: 'point' }] },
  chapter('Bunun yanında', { kicker: 'Bunun yanında', title: 'İtiraz dilekçesinde atlanmayacak cümle', titleAt: 'cümleyi' }),
  { at: 'Dilekçeye sadece', C: NotEnough, host: [{ g: 'stop', e: 'ciddi' }] },
  { at: 'Yukarıda esas', C: KeySentence, caption: false, uses: ['ediyorum'], host: [{ g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Eğer sahte', C: Signature, host: [{ g: 'slam', e: 'ciddi' }] },
  { at: 'Alacaklı avukatı', C: LawyerCall, caption: false, host: [{ g: 'shrug', e: 'suphe', place: 'corner' }] },
  { at: 'Borç bana ait', C: NetAnswer, caption: false, uses: ['sunuyorum'], host: [{ g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Şimdi e-imza', C: ToUyap, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  chapter('Gelelim asıl', { kicker: 'Gelelim asıl kısma', title: 'e-İmzayla UYAP’tan gönder', titleAt: 'UYAP’tan', tone: 'red' }),
  { at: 'vatandas.uyap', C: UyapSteps, panel: true, uses: ['Dosya İşlemleri', 'ilgili icra', 'Evrak Gönder', 'yükleyip', 'e-imzayla onayla'], host: [{ g: 'explain' }, { at: 'e-imzayla onayla', g: 'thumbs', e: 'mutlu' }] },
  ask('Sana da hiç', { question: 'Tanımadığın bir firma ya da eski abonelik adına haksız icra ödeme emri geldi mi?', hintAt: 'aşağıya' }),
  chapter('Bir diğer önemli', { kicker: 'Bir diğer önemli nokta', title: 'e-İmzan yoksa adliyeden ücretsiz ver', titleAt: 'adliyeden' }),
  { at: 'Kimliğin ve dilekçenle', C: Courthouse, uses: ['Nöbetçi', 'muhabere', 'alındı'], host: [{ g: 'explain' }, { at: 'alındı', g: 'thumbs', e: 'goz-kirp' }] },
  { at: 'Çoğu rehber', C: CardTip, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('7 gün kuralını', {
    title: 'İCRA İTİRAZ KONTROL KARTI',
    items: [
      { text: 'Örnek 7 · 7 takvim günü', at: '7' },
      { text: 'Daire · esas no · alacaklı', at: 'kuralını' },
      { text: 'Kilit cümle (borç+faiz+feriler)', at: 'kilit' },
      { text: 'Gerekirse imzaya itiraz', at: 'itiraz cümlesini' },
      { text: 'UYAP ya da nöbetçi icra', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'TAKİP DURUR',
  }),
  midCta('Hak kaybı', { at: 'abone', next: 'TAKİP DURUR', Teaser: WhatTeaser }),
  { at: 'Peki itiraz dilekçen', C: WhatHappens, host: [{ g: 'think', e: 'suphe' }] },
  chapter('Son olarak', { kicker: 'Son olarak', title: 'Takip durduktan sonraki süreç', titleAt: 'takip' }),
  { at: 'İtirazın sisteme', C: Stopped, uses: ['haciz', 'dava açıp'], host: [{ g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['7 gün', '1 yıl', 'düşer'], host: [{ g: 'explain' }] },
  { at: 'Gelen haksız icra', C: Bridge, uses: ['eski adresine', 'ayda bir'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'eski adresine', g: 'stop', e: 'saskin' }] },
];
