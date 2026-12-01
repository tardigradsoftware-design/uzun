/** VID_029 · Dolandırıcılık sonrası ilk 24 saat — banka masası, delil dondurma, savcılık/siber, tedbiren bloke cümlesi. Yüksek tempo + efekt kataloğu. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, Building, C, Doc, F, Lock, Person, Phone, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, midCta } from '../../tempo/kits';
import { Label, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';
import { Caret, Glitch, Ring, Scrubber, StrikeReplace, Typing, WordSpot, crash } from '../../tempo/fx2';

export const META: TempoMeta = {
  id: 'VID_029',
  title: 'Dolandırıcılık Sonrası İlk 24 Saatte Ne Yapılmalı? Hesap Bloke ve Para Kurtarma Rehberi',
  category: 'Bilişim suçları · Dolandırıcılık',
  speed: { hookEnd: 'her şeyi değiştirebilir', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'DOLANDIRILDIN MI?', lines: [{ text: 'İLK 24 SAAT' }, { text: 'BU CÜMLEYİ YAZ', tone: 'gold' }, { text: 'PARAYI DONDUR', tone: 'red' }], badge: '24 SAAT' },
  endAt: 'Ekrandaki videoda',
};

const BANK = '#2A3352';
const JUST = '#1D3A6E';
const WA = '#25D366';
const TG = '#2AABEE';
/* ── bu videoya özel çizimler ── */
const Screen: React.FC<{ head: string; color: string; children?: React.ReactNode; style?: React.CSSProperties }> = ({ head, color, children, style }) => (
  <div style={{ position: 'absolute', width: 440, height: 520, borderRadius: 28, background: '#fff', overflow: 'hidden', boxShadow: '0 24px 60px rgba(15,23,42,0.2)', ...style }}>
    <div style={{ height: 70, background: color, display: 'flex', alignItems: 'center', padding: '0 22px', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: '#fff' }}>{head}</div>{children}
  </div>
);
const Wave: React.FC<{ t: number; n?: number; color?: string; style?: React.CSSProperties }> = ({ t, n = 26, color = C.purple, style }) => (
  <div style={{ position: 'absolute', display: 'flex', alignItems: 'center', gap: 10, height: 240, ...style }}>{Array.from({ length: n }, (_, i) => <div key={i} style={{ width: 16, height: 30 + Math.abs(Math.sin(t / 4 + i * 0.7)) * 190 * (0.5 + 0.5 * Math.sin(i * 0.4)), borderRadius: 8, background: color }} />)}</div>
);

/* ════════ GİRİŞ ════════ */
const Fakes: React.FC = () => { const { t, T } = useShot(); const y = T('yatırım'); const p = T('polis-savcı');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 160, top: 260 }}><Screen head="SÜPER İNDİRİM %90" color={C.hi} style={{ position: 'relative', transform: 'rotate(-4deg)' }}><div style={{ margin: 30, height: 200, borderRadius: 16, background: '#F2F4F8' }} /></Screen></Spring>
    {t >= y && <Spring at={y} style={{ left: 740, top: 240 }}><Screen head="GARANTİ KAZANÇ" color={C.green} style={{ position: 'relative' }}><svg width="440" height="300" viewBox="0 0 440 300"><polyline points="30,260 120,200 200,220 290,120 400,40" fill="none" stroke={C.green} strokeWidth="10" /></svg></Screen></Spring>}
    {t >= p && <Spring at={p} style={{ left: 1320, top: 260 }}><Screen head="“SAVCILIKTAN ARIYORUZ”" color={JUST} style={{ position: 'relative', transform: 'rotate(4deg)' }}><div style={{ margin: 30, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.red }}>ACİL!</div></Screen></Spring>}
    <Stamp t={t} at={p + 6} text="SAHTE" size={110} style={{ left: 700, top: 820 }} />
    {[0, y, p].map((x, i) => <Sfx key={i} at={x} name="swish" volume={0.3} />)}
  </AbsoluteFill>; };
const Hours: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Ring p={1 - r(t, 0, 40, 'linear')} size={440} color={C.red} label="24" sub="SAAT" style={{ left: 740, top: 300 }} /><Rings t={t} x={960} y={520} color={C.red} max={300} /><Sfx at={0} name="riser" volume={0.3} /></AbsoluteFill>; };
const Queue: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 1300, top: 280 }}><Building label="KARAKOL" color={JUST} style={{ position: 'relative', transform: 'scale(0.7)', transformOrigin: '0 0' }} /></Spring>
    {[0, 1, 2, 3, 4].map((i) => <Person key={i} s={0.7} color={i === 4 ? C.red : '#5E6A94'} style={{ left: 1100 - i * 190, top: 460 + Math.sin(t / 5 + i) * 6 }} />)}
    <div style={{ position: 'absolute', left: 200, top: 140, width: 180, height: 180, borderRadius: 99, border: `10px solid ${C.fg}`, background: '#fff' }}><div style={{ position: 'absolute', left: 80, top: 20, width: 10, height: 70, background: C.red, transformOrigin: '50% 100%', transform: `rotate(${t * 24}deg)` }} /></div>
    <Sfx at={0} name="key" volume={0.25} />
  </AbsoluteFill>; };
const FlyAway: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Flock t={t} at={0} from={[300, 600]} to={[1500, 200]} n={4} kind="note" dur={14} every={2} />
    <Flock t={t} at={4} from={[300, 600]} to={[1600, 520]} n={4} kind="note" dur={14} every={2} />
    <Flock t={t} at={8} from={[300, 600]} to={[1400, 860]} n={4} kind="note" dur={14} every={2} />
    {['HESAP A', 'HESAP B', 'HESAP C'].map((l, i) => <Spring key={l} at={6 + i * 4} style={{ left: 1500, top: 160 + i * 320 }}><div style={{ padding: '12px 22px', borderRadius: 12, background: BANK, fontFamily: F.m, fontWeight: 700, fontSize: 30, color: '#fff' }}>{l}</div></Spring>)}
    <Sfx at={0} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const OneRequest: React.FC = () => { const { t } = useShot(); const c = crash(t, 4);
  return <AbsoluteFill style={{ transform: `translateX(${c.x}px)` }}><Spring at={0} style={{ left: 300, top: 320 }}><Doc title="DİLEKÇE" style={{ position: 'relative', transform: 'rotate(-4deg)' }} /></Spring><Spring at={4} style={{ left: 860, top: 360 }}><Lock s={1.2} style={{ position: 'relative' }} /></Spring><Pop3 t={t} at={4} text="BLOKE TALEBİ" size={110} color={C.red} style={{ left: 1100, top: 440 }} /><Sfx at={4} name="impact" volume={0.5} /></AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const Ivr: React.FC = () => { const { t, T } = useShot(); const m = T('dolandırıcılık menüsüne');
  return <AbsoluteFill>
    <Phone head="Örnek Banka · Çağrı" style={{ left: 300, top: 110, transform: 'scale(0.84)', transformOrigin: '0 0' }}>
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>{['1 · Hesap işlemleri', '2 · Kart işlemleri', '3 · Kayıp-çalıntı / Dolandırıcılık', '0 · Müşteri temsilcisi'].map((l, i) => <div key={l} style={{ padding: '18px 18px', borderRadius: 12, background: i === 2 && t >= m ? '#FDE3E5' : '#F2F4F8', border: i === 2 && t >= m ? `3px solid ${C.red}` : '3px solid transparent', fontFamily: F.u, fontWeight: 800, fontSize: 26, color: i === 2 && t >= m ? C.red : C.fg }}>{l}</div>)}</div>
    </Phone>
    <Ring p={Math.min(1, t / 150)} size={300} color={C.hi} label="5" sub="DAKİKA" style={{ left: 1140, top: 300 }} />
    <Label style={{ left: 1100, top: 700 }} />
    <Sfx at={m} name="click" volume={0.35} />
  </AbsoluteFill>; };
const Alert: React.FC = () => { const { t, T } = useShot(); const b = T('bloke uyarısı');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 320 }}><Building label="SENİN BANKAN" color={C.green} style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring>
    <Spring at={4} style={{ left: 1280, top: 320 }}><Building label="KARŞI BANKA" color={BANK} style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring>
    <Trail t={t} at={4} d="M560 460 Q940 220 1300 460" color={C.red} w={10} dur={12} />
    <Flock t={t} at={6} from={[560, 450]} to={[1300, 450]} n={1} kind="note" node={<div style={{ padding: '12px 20px', borderRadius: 12, background: C.red, fontFamily: F.u, fontWeight: 900, fontSize: 30, color: '#fff' }}>ŞÜPHELİ İŞLEM</div>} dur={12} arc={180} />
    {t >= b && <Spring at={b} style={{ left: 1400, top: 640 }}><Lock s={0.8} style={{ position: 'relative' }} /></Spring>}
    <Sfx at={6} name="alert" volume={0.35} /><Sfx at={b} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const CardCut: React.FC = () => { const { t, T } = useShot(); const c = T('chargeback'); const p = r(t, 6, 10);
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 300, top: 340, transform: 'scale(0.9)', transformOrigin: '0 0' }}>
      <div style={{ position: 'absolute', clipPath: 'polygon(0 0, 55% 0, 45% 100%, 0 100%)', transform: `translate(${-p * 50}px, ${p * 20}px) rotate(${-p * 8}deg)` }}><BankCard style={{ position: 'relative' }} /></div>
      <div style={{ position: 'absolute', clipPath: 'polygon(55% 0, 100% 0, 100% 100%, 45% 100%)', transform: `translate(${p * 50}px, ${-p * 20}px) rotate(${p * 8}deg)` }}><BankCard style={{ position: 'relative' }} /></div>
    </div>
    <Pop3 t={t} at={6} text="KART İPTAL" size={90} color={C.red} style={{ left: 1040, top: 260 }} />
    {t >= c && <Spring at={c} style={{ left: 1060, top: 520 }}><div style={{ padding: '20px 34px', borderRadius: 999, background: C.blue, fontFamily: F.d, fontWeight: 900, fontSize: 50, color: '#fff' }}>CHARGEBACK KAYDI</div></Spring>}
    <Sfx at={6} name="swish" volume={0.4} />
  </AbsoluteFill>; };
const Deleted: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Phone head="Sohbet" style={{ left: 300, top: 110, transform: 'scale(0.84)', transformOrigin: '0 0' }}>
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>{['Ödemeyi aldık, teşekkürler', 'Ürün yarın kargoda', 'Link: ••••'].map((l, i) => { const gone = t >= 8 + i * 4; return <div key={l} style={{ alignSelf: 'flex-start', padding: '16px 18px', borderRadius: 16, background: gone ? '#F2F4F8' : '#DCF8C6', fontFamily: F.u, fontWeight: gone ? 500 : 700, fontStyle: gone ? 'italic' : 'normal', fontSize: 24, color: gone ? '#9AA6C0' : C.fg }}>{gone ? 'Bu mesaj silindi' : l}</div>; })}</div>
    </Phone>
    <Glitch t={t} at={20} d={8}><div style={{ position: 'absolute', left: 1000, top: 380, fontFamily: F.d, fontWeight: 900, fontSize: 110, color: C.red }}>SİLİNİYOR</div></Glitch>
    <Sfx at={8} name="pop" volume={0.3} /><Sfx at={12} name="pop" volume={0.3} /><Sfx at={16} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const Folder: React.FC = () => { const { t, T } = useShot(); const it = [['Sohbet ekran videosu', 0, WA], ['Sahte sitenin web adresi', T('web adresini'), C.hi], ['Arayan numaralar', T('arayan numaraları'), TG], ['IBAN + hesap sahibi', T('IBAN ile'), BANK], ['Dekont PDF’leri', T('dekontu'), C.green]] as const;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 1180, top: 360, width: 520, height: 380, borderRadius: '0 26px 26px 26px', background: C.gold, boxShadow: '0 24px 60px rgba(15,23,42,0.18)' }}><div style={{ position: 'absolute', left: 0, top: -50, width: 220, height: 56, borderRadius: '20px 20px 0 0', background: C.gold }} /><div style={{ position: 'absolute', left: 40, top: 150, fontFamily: F.d, fontWeight: 900, fontSize: 52, color: C.ink }}>DELİL KLASÖRÜ</div></div>
    <div style={{ position: 'absolute', left: 170, top: 220, display: 'flex', flexDirection: 'column', gap: 18 }}>{it.map(([l, a, c]) => t < a ? null : <Spring key={l} at={a} origin="0% 50%" style={{ position: 'relative' }}><div style={{ padding: '16px 26px', borderRadius: 14, background: '#fff', borderLeft: `12px solid ${c}`, boxShadow: '0 12px 30px rgba(15,23,42,0.12)', fontFamily: F.u, fontWeight: 800, fontSize: 36, color: C.fg, transform: `translateX(${t > a + 14 ? Math.min(1, (t - a - 14) / 10) * 60 : 0}px)` }}>{l}</div></Spring>)}</div>
    {it.map(([l, a]) => <Sfx key={l} at={a} name="click" volume={0.28} />)}
  </AbsoluteFill>; };
const CallBack: React.FC = () => { const { t, T } = useShot(); const k = T('anında kapat'); const s = T('ikinci soygundur');
  return <AbsoluteFill>
    <Phone head="Gelen arama · Bilinmeyen" style={{ left: 170, top: 150, transform: `scale(0.8) rotate(${t < k ? Math.sin(t * 2.4) * 3 : 0}deg)`, transformOrigin: '0 0' }}>{t >= k && <div style={{ margin: '120px auto', width: 140, height: 140, borderRadius: 99, background: C.red, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 30, color: '#fff' }}>KAPAT</div>}</Phone>
    <div style={{ position: 'absolute', left: 620, top: 260 }}><Typing t={t} at={2} text="“İşleminiz askıda kaldı. Parayı kurtarmak için şu kodu söyleyin.”" size={50} w={1100} /></div>
    <Stamp t={t} at={s} text="İKİNCİ SOYGUN" size={90} style={{ left: 760, top: 700 }} />
    <Sfx at={0} name="notify" volume={0.35} /><Sfx at={k} name="click" volume={0.4} /><Sfx at={s} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const Direct: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><StrikeReplace t={t} at={2} from="KARAKOL SIRASI" to="DOĞRUDAN MERCİ" size={110} style={{ left: 200, top: 400 }} /><Sfx at={2} name="swish" volume={0.3} /></AbsoluteFill>; };
const TwoDoors: React.FC = () => { const { t, T } = useShot(); const s = T('Siber Suçlarla');
  return <AbsoluteFill>
    <Bob amp={6} style={{ left: 200, top: 400 }}><div style={{ width: 200, height: 90, borderRadius: 16, background: '#3A4256', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 34, color: '#fff' }}>USB / CD</div></Bob>
    <Spring at={2} style={{ left: 760, top: 260 }}><Building label="BAŞSAVCILIK" color={JUST} style={{ position: 'relative', transform: 'scale(0.7)', transformOrigin: '0 0' }} /></Spring>
    {t >= s && <Spring at={s} style={{ left: 1260, top: 260 }}><Building label="SİBER SUÇLAR" color="#0B5E8E" style={{ position: 'relative', transform: 'scale(0.7)', transformOrigin: '0 0' }} /></Spring>}
    <Flock t={t} at={4} from={[300, 440]} to={[900, 420]} n={1} kind="note" node={<Doc title="ÇIKTILAR" style={{ position: 'relative', transform: 'scale(0.4)', transformOrigin: '0 0' }} />} dur={14} arc={140} />
    <Pop3 t={t} at={0} text="AYNI GÜN" size={100} color={C.hi} style={{ left: 170, top: 120 }} />
  </AbsoluteFill>; };
const IbanList: React.FC = () => { const { t, T } = useShot(); const a = T('tek tek');
  return <AbsoluteFill>
    <Spring at={0} d={12} origin="0% 0%" style={{ left: 300, top: 220 }}><div style={{ width: 1100, padding: '36px 44px', background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.18)', borderTop: `14px solid ${JUST}` }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink }}>SUÇ DUYURUSU DİLEKÇESİ</div>
      {['TR•• •••• •••• •••• 12', 'TR•• •••• •••• •••• 58', 'TR•• •••• •••• •••• 93'].map((x, i) => t < a + i * 6 ? null : <div key={x} style={{ marginTop: 22, fontFamily: F.m, fontWeight: 700, fontSize: 42, color: C.fg }}><Caret t={t} at={a + i * 6} end={a + i * 6 + 8} text={`${i + 1}) ${x}`} /></div>)}
    </div></Spring>
    {[0, 1, 2].map((i) => <Sfx key={i} at={a + i * 6} name="key" volume={0.3} />)}
  </AbsoluteFill>; };
const KeySentence: React.FC = () => { const { t, T } = useShot(); const e = T('talep ediyorum'); const s = 'Paranın başka hesaplara aktarılmasını önlemek için ilgili banka hesaplarına ivedi şekilde tedbiren bloke konulmasını talep ediyorum.'; // TYP-60
  return <AbsoluteFill>
    <Spring at={0} d={12} origin="0% 0%" style={{ left: 170, top: 220 }}><div style={{ width: 1400, padding: '40px 50px', background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.18)', borderTop: `14px solid ${C.red}` }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.red }}>MUTLAKA EKLE</div>
      <div style={{ marginTop: 16, fontFamily: F.u, fontWeight: 800, fontSize: 54, lineHeight: 1.3 }}><WordSpot t={t} at={0} end={e + 2} text={s} /></div>
    </div></Spring>
    <Stamp t={t} at={e} text="TEDBİREN BLOKE" color={C.green} size={64} style={{ left: 1180, top: 800 }} />
    <Sfx at={e} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const CardTip: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta');
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    <Bob amp={6} style={{ left: 240, top: 440 }}><Lock s={1.2} /></Bob>
    {t >= k && <Spring at={k} d={16} style={{ left: 760, top: 320 }}><div style={{ position: 'relative', width: 900, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>İLK 24 SAAT KARTI</div>
      {['5 dk: banka dolandırıcılık hattı', 'Delilleri tek klasöre dondur', 'Savcılık + tedbiren bloke cümlesi'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 34, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 3, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
      <Shine t={t} at={k + 20} w={900} h={360} r={28} />
    </div></Spring>}
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const Ad: React.FC<{ s?: number; style?: React.CSSProperties }> = ({ s = 1, style }) => <div style={{ position: 'absolute', width: 620 * s, padding: 30 * s, borderRadius: 20 * s, background: '#FFF4E0', border: `${5 * s}px dashed ${C.hi}`, ...style }}><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 22 * s, color: C.dim }}>Reklam</div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 52 * s, color: C.ink, lineHeight: 1.1 }}>PARANIZI 24 SAATTE KURTARIRIZ!</div></div>;
const TrapTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Slam at={0} text="İKİNCİ TUZAK" size={120} color={C.hi} style={{ left: 140, top: 170 }} /><Bob amp={6} style={{ left: 200, top: 420 }}><Ad s={0.75} style={{ position: 'relative' }} /></Bob>{t >= 12 && <Spring at={12} style={{ left: 1040, top: 360 }}><div style={{ width: 540, height: 380, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.hi }}>REKLAM OYUNU</div></Spring>}</AbsoluteFill>; };
const AdQuestion: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Ad style={{ left: 260, top: 330, transform: `rotate(${Math.sin(t / 8) * 2}deg)` }} /><Pop3 t={t} at={4} text="EN TEHLİKELİ OYUN?" size={90} color={C.hi} style={{ left: 1000, top: 460 }} /></AbsoluteFill>; };
const NoTrust: React.FC = () => { const { t, T } = useShot(); const g = T('asla güvenip'); const d = T('dosya numaranla');
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, g)}px)` }}>
    <Ad style={{ left: 200, top: 300, opacity: t >= g ? 0.5 : 1 }} />
    <Stamp t={t} at={g} text="SAHTE" size={110} style={{ left: 360, top: 420 }} />
    {t >= d && <Spring at={d} style={{ left: 1100, top: 360 }}><Win w={600} h={300} style={{ position: 'relative' }}><div style={{ height: 64, background: JUST, display: 'flex', alignItems: 'center', padding: '0 24px', fontFamily: F.u, fontWeight: 800, fontSize: 26, color: '#fff' }}>UYAP · Dosya sorgu</div><div style={{ padding: 26, fontFamily: F.m, fontSize: 30, color: C.fg }}>Soruşturma no: 2025/•••••</div></Win></Spring>}
    <Sfx at={g} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const a = T('İlk 24 saat içinde'); const b = T('tedbirli'); const c = T('en yüksek'); const p = t >= c ? 1 : t >= b ? 0.6 : t >= a ? 0.3 : 0;
  return <AbsoluteFill><Pop3 t={t} at={0} text="SAATLERLE ÖLÇÜLÜR" size={100} color={C.hi} style={{ left: 170, top: 100 }} /><Scrubber p={p} w={1400} marks={[{ at: 0.3, label: 'BANKAYA UYARI', color: C.red }, { at: 0.6, label: 'TEDBİRLİ BLOKE', color: JUST }, { at: 1, label: 'PARA DONDURULUR', color: C.green }]} style={{ left: 260, top: 440 }} /></AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const v = T('sesini'); const s = T('3 saniyede');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 360 }}><Shield s={1} style={{ position: 'relative' }} /></Spring>
    {t >= v && <Wave t={t} style={{ left: 560, top: 360 }} />}
    {t >= s && <Spring at={s} style={{ left: 1180, top: 640 }}><div style={{ padding: '20px 34px', borderRadius: 999, background: C.purple, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff' }}>3 SN SES KLONU</div></Spring>}
    {t >= s && <Burst t={t} at={s} x={1400} y={680} n={10} colors={[C.purple, C.gold]} />}
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Sahte bir alışveriş', C: Fakes, sfx: 'impact', host: [{ g: 'stop', e: 'saskin', place: 'cornerL', flip: false }] },
  { at: 'ilk 24 saat', C: Hours, flash: true, host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'Çoğu mağdur', C: Queue, host: [{ g: 'facepalm', e: 'uzgun', place: 'cornerL', flip: false }] },
  { at: 'para başka hesaplara', C: FlyAway, host: [{ g: 'shrug', e: 'saskin', place: 'cornerL', flip: false }] },
  { at: 'tek bir bloke', C: OneRequest, shake: true, host: [{ g: 'slam', e: 'ciddi', place: 'cornerL', flip: false }] },
  chapter('İlk nokta', { kicker: 'İlk nokta', title: 'İlk 5 dakikada bankayı ara', titleAt: 'aramak', tone: 'red' }),
  { at: 'Ödemeyi yaptığın', C: Ivr, panel: true, uses: ['dolandırıcılık menüsüne'], host: [{ g: 'explain', place: 'corner' }] },
  { at: 'EFT veya FAST', C: Alert, uses: ['bloke uyarısı'], host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'Kredi kartıyla', C: CardCut, uses: ['chargeback'], host: [{ g: 'stop', e: 'ciddi' }] },
  chapter('İkinci nokta', { kicker: 'İkinci nokta', title: 'Dijital delilleri dondur', titleAt: 'dondurmak' }),
  { at: 'Dolandırıcılar parayı', C: Deleted, host: [{ g: 'facepalm', e: 'saskin' }] },
  { at: 'WhatsApp ve Telegram', C: Folder, uses: ['web adresini', 'arayan numaraları', 'IBAN ile', 'dekontu'], host: [{ g: 'explain' }] },
  { at: 'Dolandırıcı seni tekrar', C: CallBack, caption: false, uses: ['anında kapat', 'ikinci soygundur'], host: [{ g: 'stop', e: 'ciddi', place: 'corner' }] },
  { at: 'Şimdi karakolda', C: Direct, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  chapter('Üçüncü nokta', { kicker: 'Üçüncü nokta', title: 'Doğrudan Savcılık ya da Siber Suçlar', titleAt: 'Savcılığa' }),
  { at: 'Aynı gün tüm', C: TwoDoors, uses: ['Siber Suçlarla'], host: [{ g: 'explain' }] },
  ask('Senin veya çevrendeki', { question: 'Senin ya da çevrendekilerin karşısına en çok hangi dolandırıcılık yöntemi çıktı?', hintAt: 'Aşağıya' }),
  chapter('Dördüncü nokta', { kicker: 'Dördüncü nokta', title: 'Dilekçede acil bloke talebi', titleAt: 'bloke talebini', tone: 'red' }),
  { at: 'Suç duyurusu dilekçende', C: IbanList, uses: ['tek tek'], host: [{ g: 'point' }] },
  { at: 'Paranın başka hesaplara aktarılmasını', C: KeySentence, caption: false, uses: ['talep ediyorum'], host: [{ g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Çoğu rehber', C: CardTip, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('İlk 24 saat acil', {
    title: 'İLK 24 SAAT KONTROL KARTI',
    items: [
      { text: '5 dk: banka dolandırıcılık hattı', at: '24 saat' },
      { text: 'Kart iptal + chargeback', at: 'acil eylem' },
      { text: 'Delil klasörü (sohbet, URL, IBAN)', at: 'sırasını' },
      { text: 'Savcılık / Siber + tedbiren bloke', at: 'kontrol kartının' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'İKİNCİ TUZAK',
  }),
  midCta('Bu tür acil', { at: 'abone', next: 'İKİNCİ TUZAK', Teaser: TrapTeaser }),
  { at: 'Olaydan sonra', C: AdQuestion, host: [{ g: 'think', e: 'suphe' }] },
  chapter('Son nokta', { kicker: 'Son nokta', title: 'İkinci tuzağa düşme', titleAt: 'tuzağına', tone: 'red' }),
  { at: 'İnternette dolandırılan', C: NoTrust, uses: ['asla güvenip', 'dosya numaranla'], host: [{ g: 'stop', e: 'ciddi' }, { at: 'dosya numaranla', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['İlk 24 saat içinde', 'tedbirli', 'en yüksek'], host: [{ g: 'explain' }] },
  { at: 'Dolandırıcılık sonrası ilk', C: Bridge, uses: ['sesini', '3 saniyede'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'sesini', g: 'stop', e: 'saskin' }] },
];
