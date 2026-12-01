/** VID_028 · Yanlış IBAN'a giden para — hatalı transfer kaydı, TCK 160, savcılık, sebepsiz zenginleşme icrası. Yüksek tempo + efekt kataloğu. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, Building, C, Doc, F, IdCard, Lock, Person, Phone, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, midCta } from '../../tempo/kits';
import { Label, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';
import { Caret, Odometer, Scrubber, SplitFlap, StrikeReplace, Typing, WordSpot, crash } from '../../tempo/fx2';

export const META: TempoMeta = {
  id: 'VID_028',
  title: "Yanlış IBAN'a EFT ve FAST İle Giden Para Nasıl Geri Alınır? TCK 160 ve İcra Rehberi",
  category: 'Bankacılık · Hatalı transfer',
  speed: { hookEnd: 'masaya oturtursun', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'YANLIŞ IBAN', lines: [{ text: '“HARCADIM”' }, { text: 'TCK 160 SUÇ', tone: 'gold' }, { text: 'PARAN YANMADI', tone: 'red' }], badge: 'TCK 160' },
  endAt: 'Ekrandaki videoda',
};

const BANK = '#2A3352';
const BANK2 = '#0E6B5C';
const JUST = '#1D3A6E';
/* ── bu videoya özel çizimler ── */
const Bars: React.FC<{ p: number; w?: number; h?: number; style?: React.CSSProperties }> = ({ p, w = 520, h = 520, style }) => (
  <div style={{ position: 'absolute', width: w, height: h, ...style }}>{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ position: 'absolute', left: i * (w / 5.4), top: 0, width: 22, height: h * p, borderRadius: 11, background: '#3A4256' }} />)}<div style={{ position: 'absolute', left: 0, top: h * 0.12, width: w, height: 20 * p, borderRadius: 10, background: '#3A4256' }} /></div>
);
const Receipt: React.FC<{ s?: number; style?: React.CSSProperties }> = ({ s = 1, style }) => (
  <div style={{ position: 'absolute', width: 420 * s, padding: 26 * s, background: '#fff', boxShadow: '0 18px 44px rgba(15,23,42,0.18)', borderTop: `${10 * s}px solid ${BANK2}`, fontFamily: F.m, fontSize: 22 * s, color: C.fg, lineHeight: 1.7, ...style }}>
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 30 * s }}>DEKONT · FAST</div>
    Alıcı: TR•• •••• •••• 47<br />Tutar: 12.500 TL (temsilî)<br />Kayıt: KYT-•••••
  </div>
);

/* ════════ GİRİŞ ════════ */
const OneDigit: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 230, top: 300, fontFamily: F.m, fontWeight: 700, fontSize: 92, color: C.fg }}>TR•• •••• •••• 4</div>
    <SplitFlap t={t} at={6} from="7" to="1" size={92} color={C.red} style={{ left: 1150, top: 300 }} />
    <Flock t={t} at={12} from={[700, 600]} to={[1750, 160]} n={6} kind="note" dur={16} every={2} />
    <Sfx at={6} name="click" volume={0.4} /><Sfx at={12} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const Spent: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Bob amp={6} style={{ left: 260, top: 320 }}><Person s={1.2} color="#7A4B9A" /></Bob><div style={{ position: 'absolute', left: 700, top: 360 }}><Typing t={t} at={0} text="“Harcadım, vermiyorum.”" size={70} w={1000} /></div><Sfx at={0} name="notify" volume={0.35} /></AbsoluteFill>; };
const NotBurnt: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, 4)}px)` }}><StrikeReplace t={t} at={2} from="PARAN YANDI" to="YANMADI!" size={150} style={{ left: 220, top: 380 }} /><Sfx at={4} name="impact" volume={0.45} /></AbsoluteFill>; };
const BankCant: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Spring at={0} style={{ left: 300, top: 300 }}><Building label="BANKA" color={BANK} style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0' }} /></Spring><Spring at={6} style={{ left: 800, top: 380 }}><Lock s={1} style={{ position: 'relative' }} /></Spring><Pop3 t={t} at={6} text="TEK BAŞINA ÇEKEMEZ" size={100} color={C.red} style={{ left: 170, top: 110 }} /><Sfx at={6} name="impact" volume={0.4} /></AbsoluteFill>; };
const Prison: React.FC = () => { const { t } = useShot(); const c = crash(t, 6);
  return <AbsoluteFill style={{ transform: `translateX(${c.x}px)` }}><Person s={1.2} color="#7A4B9A" style={{ left: 330, top: 320 }} /><Bars p={r(t, 4, 8, 'backOut')} style={{ left: 240, top: 280 }} /><SplitFlap t={t} at={6} from="TCK 000" to="TCK 160" size={140} color={C.red} style={{ left: 940, top: 400 }} /><Sfx at={6} name="impact" volume={0.5} /></AbsoluteFill>; };
const Table: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 460, top: 640, width: 1000, height: 40, borderRadius: 20, background: '#8A5A12' }} />
    <Spring at={0} style={{ left: 380, top: 330 }}><Person s={1} color={C.blue} style={{ position: 'relative' }} /></Spring>
    <Spring at={4} style={{ left: 1300, top: 330 }}><Person s={1} color="#7A4B9A" style={{ position: 'relative' }} /></Spring>
    <Flock t={t} at={10} from={[1350, 560]} to={[560, 560]} n={4} kind="note" dur={14} every={3} arc={120} />
    <Pop3 t={t} at={2} text="MASAYA OTURUR" size={100} color={C.hi} style={{ left: 480, top: 120 }} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const RefundApp: React.FC = () => { const { t, T } = useShot(); const a = T('Hatalı Transfer'); const d = T('dekontunu'); const k = T('kayıt numarasını');
  return <AbsoluteFill>
    <Phone head="Örnek Banka · Destek" style={{ left: 200, top: 110, transform: 'scale(0.84)', transformOrigin: '0 0' }}>
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>{['Kart işlemleri', 'Hatalı Transfer İade Talebi', 'Şikayet'].map((l, i) => <div key={l} style={{ padding: '18px 18px', borderRadius: 12, background: i === 1 && t >= a ? '#DFF3EE' : '#F2F4F8', border: i === 1 && t >= a ? `3px solid ${BANK2}` : '3px solid transparent', fontFamily: F.u, fontWeight: 800, fontSize: 26, color: i === 1 && t >= a ? BANK2 : C.fg }}>{l}</div>)}</div>
    </Phone>
    {t >= d && <Spring at={d} style={{ left: 760, top: 260 }}><Receipt style={{ position: 'relative', transform: 'rotate(-3deg)' }} /></Spring>}
    {t >= k && <Spring at={k} style={{ left: 1280, top: 440 }}><div style={{ padding: '24px 34px', borderRadius: 20, background: '#FFF6D8', boxShadow: '0 16px 40px rgba(15,23,42,0.14)', fontFamily: F.m, fontWeight: 700, fontSize: 40, color: C.fg }}><Caret t={t} at={k} end={k + 12} text="KYT-•••••" /></div></Spring>}
    <Label style={{ left: 760, top: 820 }} />
    {[a, d, k].map((x, i) => <Sfx key={i} at={x} name="click" volume={0.28} />)}
  </AbsoluteFill>; };
const BankToBank: React.FC = () => { const { t, T } = useShot(); const o = T('onay vermezse');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 320 }}><Building label="SENİN BANKAN" color={BANK2} style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring>
    <Spring at={4} style={{ left: 1280, top: 320 }}><Building label="ALICI BANKA" color={BANK} style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring>
    <Trail t={t} at={4} d="M560 460 Q940 220 1300 460" color={BANK2} w={10} dur={16} />
    <Flock t={t} at={6} from={[560, 450]} to={[1300, 450]} n={1} kind="note" node={<div style={{ padding: '12px 20px', borderRadius: 12, background: '#fff', border: `5px solid ${BANK2}`, fontFamily: F.u, fontWeight: 900, fontSize: 32, color: BANK2 }}>İADE MESAJI</div>} dur={16} arc={180} />
    {t >= o && <Spring at={o} style={{ left: 880, top: 560 }}><Lock s={0.9} style={{ position: 'relative' }} /></Spring>}
    <Pop3 t={t} at={o} text="ZORLA ÇEKEMEZ" size={70} color={C.red} style={{ left: 720, top: 860 }} />
    <Sfx at={o} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const Crime: React.FC = () => { const { t, T } = useShot(); const m = T('madde 160'); const h = T('Hata Sonucu'); const j = T('hapis ya da');
  return <AbsoluteFill>
    <StrikeReplace t={t} at={4} from="SADECE BORÇLU" to="SUÇ İŞLEDİ" size={90} style={{ left: 170, top: 140 }} />
    {t >= m && <SplitFlap t={t} at={m} from="TCK 000" to="TCK 160" size={110} color={C.red} style={{ left: 170, top: 360 }} />}
    {t >= h && <Spring at={h} d={12} origin="0% 0%" style={{ left: 170, top: 560 }}><div style={{ width: 1000, padding: '26px 34px', borderRadius: 20, background: '#fff', borderLeft: `14px solid ${C.red}`, boxShadow: '0 20px 50px rgba(15,23,42,0.15)', fontFamily: F.u, fontWeight: 800, fontSize: 40, lineHeight: 1.3 }}><WordSpot t={t} at={h} end={j} text="Hata Sonucu Ele Geçmiş Eşya Üzerinde Tasarruf" /></div></Spring>}
    {t >= j && <Bars p={r(t, j, 10)} w={380} h={440} style={{ left: 1360, top: 300 }} />}
    <Sfx at={m} name="impact" volume={0.4} /><Sfx at={j} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const TheySay: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Phone head="Bilinmeyen alıcı" style={{ left: 170, top: 150, transform: `scale(0.8) rotate(${Math.sin(t * 2.4) * 3}deg)`, transformOrigin: '0 0' }} /><div style={{ position: 'absolute', left: 620, top: 300 }}><Typing t={t} at={2} text="“Ben senden para istemedim, kendi hatan. Harcadım, veremem.”" size={50} w={1100} /></div><Sfx at={0} name="notify" volume={0.35} /></AbsoluteFill>; };
const NetAnswer: React.FC = () => { const { t, T } = useShot(); const e = T('başvuruyorum'); const ans = 'Hata ile ele geçen parayı iade etmemek TCK madde 160 kapsamında hapis cezalı suçtur, bankamın kaydıyla savcılığa başvuruyorum.';
  return <AbsoluteFill>
    <Spring at={0} d={12} origin="0% 0%" style={{ left: 200, top: 260 }}><div style={{ width: 1300, padding: '40px 50px', borderRadius: 28, background: '#fff', borderLeft: `16px solid ${C.green}`, boxShadow: '0 30px 80px rgba(15,23,42,0.18)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 16, fontFamily: F.u, fontWeight: 800, fontSize: 54, lineHeight: 1.3 }}><WordSpot t={t} at={0} end={e + 4} text={ans} /></div>
    </div></Spring>
    <Stamp t={t} at={e} text="TCK 160" color={C.green} size={70} style={{ left: 1300, top: 790 }} />
    <Sfx at={e} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const ToLetter: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Pop3 t={t} at={0} text="YAZILI BELGE" size={130} color={C.hi} style={{ left: 170, top: 120 }} /><Flock t={t} at={4} from={[1500, 300]} to={[600, 560]} n={1} kind="note" node={<Doc title="BANKA YAZISI" style={{ position: 'relative', transform: 'scale(0.55)', transformOrigin: '0 0' }} />} dur={16} arc={140} /><Rings t={t} x={760} y={680} color={C.hi} max={200} /><Sfx at={4} name="whoosh" volume={0.3} /></AbsoluteFill>; };
const Mail: React.FC = () => { const { t, T } = useShot(); const e = T('yazılı e-posta');
  return <AbsoluteFill>
    <Win w={1300} h={600} style={{ left: 310, top: 190 }}>
      <div style={{ height: 76, background: BANK2, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>Gelen kutusu · Örnek Banka</div>
      <div style={{ padding: 34, fontFamily: F.u, fontSize: 34, color: C.fg, lineHeight: 1.5 }}>
        <div style={{ fontWeight: 800 }}>Konu: Hatalı transfer iade talebi · KYT-•••••</div>
        <div style={{ marginTop: 20 }}>Sayın müşterimiz, alıcı tarafından iade onayı verilmemiş olup talebiniz <b style={{ color: C.red }}>sonuçsuz kalmıştır.</b></div>
      </div>
    </Win>
    <Stamp t={t} at={e} text="KANIT" color={C.green} size={70} style={{ left: 1300, top: 660 }} />
    <Label style={{ left: 310, top: 820 }} />
    <Sfx at={0} name="notify" volume={0.35} /><Sfx at={e} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const Prosecutor: React.FC = () => { const { t, T } = useShot(); const a = T('en yakın adliyedeki'); const s = T('şikayet dilekçesi');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 200 }}><Receipt s={0.7} style={{ position: 'relative', transform: 'rotate(-5deg)' }} /></Spring>
    <Spring at={3} style={{ left: 200, top: 520 }}><IdCard style={{ position: 'relative', transform: 'scale(0.55)', transformOrigin: '0 0' }} /></Spring>
    <Spring at={6} style={{ left: 560, top: 380 }}><Doc title="BANKA YAZISI" style={{ position: 'relative', transform: 'scale(0.6) rotate(4deg)', transformOrigin: '0 0' }} /></Spring>
    {t >= a && <Spring at={a} style={{ left: 1200, top: 280 }}><Building label="BAŞSAVCILIK" color={JUST} style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0' }} /></Spring>}
    {t >= s && <Flock t={t} at={s} from={[700, 520]} to={[1320, 460]} n={1} kind="note" node={<Doc title="TCK 160 ŞİKAYET" style={{ position: 'relative', transform: 'scale(0.45)', transformOrigin: '0 0' }} />} dur={14} arc={150} />}
    <Sfx at={s} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const Summons: React.FC = () => { const { t, T } = useShot(); const s = T('sabıka'); const d = T('derhal');
  return <AbsoluteFill>
    <Bob amp={4} speed={3} style={{ left: 260, top: 320 }}><Person s={1.2} color="#7A4B9A" /></Bob>
    <Spring at={0} style={{ left: 620, top: 240 }}><Doc title="İFADEYE DAVET" style={{ position: 'relative', transform: 'scale(0.7) rotate(-3deg)', transformOrigin: '0 0' }} /></Spring>
    {t >= s && <Stamp t={t} at={s} text="SABIKA RİSKİ" size={70} style={{ left: 600, top: 760 }} />}
    {t >= d && <Flock t={t} at={d} from={[500, 420]} to={[1500, 420]} n={5} kind="note" dur={14} every={2} arc={140} />}
    {t >= d && <Spring at={d + 8} style={{ left: 1400, top: 520 }}><Shield s={1} style={{ position: 'relative' }} /></Spring>}
    <Burst t={t} at={d + 8} x={1500} y={600} n={12} colors={[C.teal, C.gold]} />
    <Sfx at={d + 8} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const CardTip: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta');
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    <Bob amp={6} style={{ left: 200, top: 440 }}><Receipt s={0.8} style={{ position: 'relative', transform: 'rotate(-6deg)' }} /></Bob>
    {t >= k && <Spring at={k} d={16} style={{ left: 760, top: 320 }}><div style={{ position: 'relative', width: 900, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>YANLIŞ IBAN KARTI</div>
      {['İlk saatte hatalı transfer kaydı', 'Bankadan olumsuz dönüş yazısı', 'TCK 160 suç duyurusu + icra'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 34, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 3, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
      <Shine t={t} at={k + 20} w={900} h={360} r={28} />
    </div></Spring>}
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const SecondTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Slam at={0} text="İKİNCİ YOL" size={120} color={C.hi} style={{ left: 140, top: 170 }} /><Bob amp={6} style={{ left: 260, top: 420 }}><Receipt s={0.8} style={{ position: 'relative' }} /></Bob>{t >= 12 && <Spring at={12} style={{ left: 1040, top: 360 }}><div style={{ width: 540, height: 380, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.hi, textAlign: 'center' }}>FAİZİYLE TAHSİL</div></Spring>}</AbsoluteFill>; };
const TwoRoads: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Trail t={t} at={0} d="M300 900 Q700 600 760 300" color={JUST} w={14} dur={14} />
    <Trail t={t} at={6} d="M300 900 Q1100 760 1500 320" color={C.hi} w={14} dur={14} />
    <Spring at={2} style={{ left: 600, top: 180 }}><div style={{ padding: '14px 26px', borderRadius: 14, background: JUST, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>SAVCILIK</div></Spring>
    <Spring at={10} style={{ left: 1360, top: 220 }}><div style={{ padding: '14px 26px', borderRadius: 14, background: C.hi, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>2. YOL ?</div></Spring>
    <Sfx at={6} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const Enrich: React.FC = () => { const { t, T } = useShot(); const i = T('icra takibi'); const f = T('yasal faizi');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 260 }}><Doc title="SEBEPSİZ ZENGİNLEŞME" style={{ position: 'relative', transform: 'scale(0.8) rotate(-3deg)', transformOrigin: '0 0' }} /></Spring>
    {t >= i && <Spring at={i} style={{ left: 640, top: 300 }}><Building label="İCRA DAİRESİ" color={JUST} style={{ position: 'relative', transform: 'scale(0.7)', transformOrigin: '0 0' }} /></Spring>}
    {t >= f && <Odometer t={t} at={f} value={14250} size={130} color={C.green} suffix="TL" style={{ left: 1080, top: 380 }} />}
    {t >= f && <div style={{ position: 'absolute', left: 1080, top: 560, fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>ana para + yasal faiz + masraf · temsilî</div>}
    <Sfx at={f} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const a = T('3 ila 7'); const b = T('iade olmazsa'); const c = T('tahsil edilir'); const p = t >= c ? 1 : t >= b ? 0.6 : t >= a ? 0.3 : 0;
  return <AbsoluteFill><Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} /><Scrubber p={p} w={1400} marks={[{ at: 0.3, label: '3–7 İŞ GÜNÜ', color: BANK2 }, { at: 0.6, label: 'SAVCILIK + İCRA', color: JUST }, { at: 1, label: 'FAİZİYLE TAHSİL', color: C.green }]} style={{ left: 260, top: 440 }} /></AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const k = T('kredi kartından'); const ti = T('ters ibraz');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 360 }}><Receipt s={0.8} style={{ position: 'relative' }} /></Spring>
    {t >= k && <Spring at={k} style={{ left: 720, top: 320 }}><div style={{ transform: 'scale(0.75)', transformOrigin: '0 0' }}><BankCard style={{ position: 'relative' }} /></div></Spring>}
    {t >= ti && <Spring at={ti} style={{ left: 1200, top: 420 }}><div style={{ padding: '20px 34px', borderRadius: 999, background: C.blue, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff' }}>TERS İBRAZ</div></Spring>}
    {t >= ti && <Rings t={t} x={1400} y={460} color={C.blue} max={200} />}
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Tek bir rakam', C: OneDigit, sfx: 'impact', host: [{ g: 'facepalm', e: 'saskin' }] },
  { at: 'karşı taraf', C: Spent, caption: false, host: [{ g: 'shrug', e: 'uzgun' }] },
  { at: 'paran yanmadı', C: NotBurnt, flash: true, host: [{ g: 'stop', e: 'ciddi' }] },
  { at: 'Banka parayı', C: BankCant, host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'Türk Ceza', C: Prison, shake: true, host: [{ g: 'slam', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'karşı tarafı hızla', C: Table, host: [{ g: 'thumbs', e: 'goz-kirp' }] },
  chapter('İlk kural', { kicker: 'İlk kural', title: 'İlk saatte hatalı transfer kaydı', titleAt: 'kaydı' }),
  { at: 'Kendi bankanın', C: RefundApp, panel: true, uses: ['Hatalı Transfer', 'dekontunu', 'kayıt numarasını'], host: [{ g: 'explain', place: 'corner' }] },
  { at: 'Bankan, alıcı', C: BankToBank, uses: ['onay vermezse'], host: [{ g: 'point' }, { at: 'onay vermezse', g: 'stop', e: 'ciddi' }] },
  chapter('İkinci kritik', { kicker: 'İkinci kritik nokta', title: 'Karşı tarafın işlediği suç', titleAt: 'suçu', tone: 'red' }),
  { at: 'Hesabına yanlışlıkla', C: Crime, uses: ['madde 160', 'Hata Sonucu', 'hapis ya da'], host: [{ g: 'point', e: 'ciddi', place: 'corner' }] },
  { at: 'Paranın yanlış', C: TheySay, caption: false, host: [{ g: 'shrug', e: 'suphe', place: 'corner' }] },
  { at: 'Hata ile ele', C: NetAnswer, caption: false, uses: ['başvuruyorum'], host: [{ g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Şimdi bankadan', C: ToLetter, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  chapter('Üçüncü hamle', { kicker: 'Üçüncü hamle', title: 'Bankadan olumsuz dönüş yazısı', titleAt: 'olumsuz' }),
  { at: 'Alıcı iadeyi', C: Mail, panel: true, uses: ['yazılı e-posta'], host: [{ g: 'explain' }] },
  ask('Senin veya bir', { question: 'Sen ya da bir yakının yanlış IBAN’a FAST veya EFT gönderdi mi? Para geri geldi mi?', hintAt: 'aşağıya' }),
  chapter('Dördüncü detay', { kicker: 'Dördüncü detay', title: 'Başsavcılığa suç duyurusu', titleAt: 'suç duyurusu', tone: 'red' }),
  { at: 'Dekontun, kimlik', C: Prosecutor, uses: ['en yakın adliyedeki', 'şikayet dilekçesi'], host: [{ g: 'explain' }] },
  { at: 'Alıcı ifadeye', C: Summons, uses: ['sabıka', 'derhal'], host: [{ g: 'think', e: 'goz-kirp' }, { at: 'derhal', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Çoğu rehber', C: CardTip, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('TCK 160 ve banka', {
    title: 'YANLIŞ IBAN ÖZET KARTI',
    items: [
      { text: 'İlk saat: hatalı transfer kaydı + dekont', at: 'TCK 160' },
      { text: 'Bankadan olumsuz dönüş yazısı', at: 'banka adımlarını' },
      { text: 'Başsavcılığa TCK 160 şikayeti', at: 'unutmamak' },
      { text: 'Paralel ilamsız icra takibi', at: 'özet kartın' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'İKİNCİ YOL',
  }),
  midCta('Tek bir hak kaybında', { at: 'abone', next: 'İKİNCİ YOL', Teaser: SecondTeaser }),
  { at: 'Savcılık sürecine', C: TwoRoads, host: [{ g: 'think', e: 'suphe' }] },
  chapter('Son hamle', { kicker: 'Son hamle', title: 'Eş zamanlı ilamsız icra takibi', titleAt: 'ilamsız' }),
  { at: 'Türk Borçlar', C: Enrich, uses: ['icra takibi', 'yasal faizi'], host: [{ g: 'explain' }, { at: 'yasal faizi', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['3 ila 7', 'iade olmazsa', 'tahsil edilir'], host: [{ g: 'explain' }] },
  { at: 'Yanlış IBAN’a giden', C: Bridge, uses: ['kredi kartından', 'ters ibraz'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'kredi kartından', g: 'point', e: 'goz-kirp' }] },
];
