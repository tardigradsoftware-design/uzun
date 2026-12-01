/** VID_006 · Kredi kartı aidatı iadesi (geriye dönük 10 yıl) — videoya özel çekimler; her çekim seslendirmedeki ifadeyle başlar. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, Building, C, Center, Coin, CoinFlow, F, Hourglass, Mark, Person, Phone, Pop, Sfx, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, search, typed } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_006',
  title: 'Kredi Kartı Aidatı Nasıl Geri Alınır? 10 Yıla Kadar Geriye Dönük e-Devlet İade Rehberi',
  category: 'Bankacılık · Kart aidatı',
  speed: { hookEnd: 'geri isteyebilirsin', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'KREDİ KARTI', lines: [{ text: 'AİDATI' }, { text: 'GERİ AL', tone: 'gold' }, { text: '10 YIL GERİYE', tone: 'red' }], badge: 'NAKİT İADE', coins: true },
  endAt: 'Ekrandaki videoda',
  brand: 'flat',
};

/* ── bu videoya özel çizimler ── */
const Star: React.FC<{ s?: number; style?: React.CSSProperties }> = ({ s = 80, style }) => (
  <svg width={s} height={s} viewBox="0 0 100 100" style={{ position: 'absolute', ...style }}><path d="M50 4 L62 36 L96 38 L69 59 L79 93 L50 74 L21 93 L31 59 L4 38 L38 36 Z" fill={C.purple} stroke="#fff" strokeWidth="5" strokeLinejoin="round" /></svg>
);
const Note: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div style={{ position: 'absolute', width: 220, height: 110, borderRadius: 12, background: '#7ED3A8', border: '6px solid #3E9B6E', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 50, color: '#1E6B48', ...style }}>₺</div>
);
const Stamp: React.FC<{ t: number; at: number; text: string; color?: string; size?: number; rot?: number; style?: React.CSSProperties }> = ({ t, at, text, color = C.red, size = 80, rot = -8, style }) => t < at ? null : (
  <div style={{ position: 'absolute', border: `${size * 0.14}px solid ${color}`, borderRadius: size * 0.18, padding: `${size * 0.06}px ${size * 0.3}px`, fontFamily: F.d, fontWeight: 900, fontSize: size, color, background: 'rgba(255,255,255,0.92)', whiteSpace: 'nowrap', transform: `rotate(${rot}deg) scale(${1.5 - 0.5 * r(t, at, 5, 'cubicOut')})`, opacity: r(t, at, 3), ...style }}>{text}</div>
);
const Flash: React.FC<{ t: number; at: number }> = ({ t, at }) => t >= at && t < at + 6 ? <AbsoluteFill style={{ background: '#fff', opacity: 1 - r(t, at, 6) }} /> : null;
const YEARS = Array.from({ length: 10 }, (_, i) => 2016 + i);

/* ════════ GİRİŞ (1.3x) ════════ */
const YearlyBite: React.FC = () => { const { t } = useShot(); const yr = 2021 + Math.min(4, Math.floor(t / 6));
  return <AbsoluteFill>
    <Building label="BANKA" color="#2A3352" style={{ left: 1260, top: 300, transform: 'scale(0.9)' }} />
    <div style={{ position: 'absolute', left: 200, top: 360, transform: `rotate(-6deg) scale(${0.7 + 0.3 * r(t, 0, 8, 'backOut')})` }}><BankCard style={{ position: 'relative' }} /></div>
    <div key={yr} style={{ position: 'absolute', left: 300, top: 180, padding: '10px 30px', borderRadius: 14, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 64, color: '#fff' }}>{yr}</div>
    {[0, 1, 2, 3, 4].map((i) => <CoinFlow key={i} t={t} at={i * 6 + 2} from={[620, 520]} to={[1460, 520]} n={2} arc={180} />)}
    <Slam at={1} text="HER YIL" size={130} color={C.red} style={{ left: 760, top: 110 }} />
    {[0, 1, 2, 3, 4].map((i) => <Sfx key={i} at={i * 6 + 2} name="cash" volume={0.15} />)}
  </AbsoluteFill>; };
const FeeLine: React.FC = () => { const { t } = useShot(); const n = Math.round(1250 * r(t, 2, 14, 'cubicOut'));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 260, top: 240, width: 1400, padding: '40px 50px', borderRadius: 24, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.18)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.dim }}>KART EKSTRESİ · temsilî</div>
      {['Market', 'Akaryakıt'].map((x) => <div key={x} style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', fontFamily: F.u, fontWeight: 700, fontSize: 36, color: '#9AA6C0' }}><span>{x}</span><span>••• TL</span></div>)}
      <div style={{ marginTop: 18, padding: '20px 24px', borderRadius: 16, background: '#FDE2E4', display: 'flex', justifyContent: 'space-between', fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.red, transform: `scale(${1 + 0.04 * Math.sin(t / 3)})` }}><span>YILLIK ÜYELİK ÜCRETİ</span><span>{n.toLocaleString('tr-TR')} TL</span></div>
    </div>
    <Slam at={4} text="YÜKSEK AİDAT" size={130} color={C.red} style={{ left: 260, top: 720 }} rot={-3} />
    <Sfx at={4} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const PointsDistract: React.FC = () => { const { t, T } = useShot(); const g = T('geçiştirip'); const cover = r(t, 4, 10, 'backOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 300, top: 360, padding: '24px 40px', borderRadius: 18, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.red }}>AİDAT 1.250 TL</div>
    {Array.from({ length: 14 }, (_, i) => { const y = ((t * 6 + i * 70) % 900) - 100; return <Star key={i} s={60 + (i % 3) * 20} style={{ left: 120 + i * 125, top: y, transform: `rotate(${t * 4 + i * 30}deg)` }} />; })}
    <div style={{ position: 'absolute', left: 260, top: 280, width: 760, padding: '40px 50px', borderRadius: 30, background: C.purple, boxShadow: '0 30px 80px rgba(107,63,209,0.35)', transform: `translateY(${(1 - cover) * 500}px) rotate(${-3 + Math.sin(t / 4) * 2}deg)`, fontFamily: F.d, fontWeight: 900, fontSize: 90, color: '#fff', textAlign: 'center' }}>+2.000 PUAN!</div>
    {t >= g && <Pop at={g} style={{ left: 1140, top: 330 }}><div style={{ padding: '16px 30px', borderRadius: 16, background: '#fff', boxShadow: '0 16px 40px rgba(15,23,42,0.16)', fontFamily: F.u, fontWeight: 800, fontSize: 44, color: C.fg }}>“Aidatı unut gitsin…”</div></Pop>}
    <Sfx at={4} name="notify" volume={0.35} />
  </AbsoluteFill>; };
const VaultDoor: React.FC = () => { const { t, T } = useShot(); const b = T('bırakma'); const close = t < b ? r(t, 0, 14, 'cubicInOut') * 0.85 : 0.85 - r(t, b, 8, 'expoOut') * 0.85;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 660, top: 220, width: 600, height: 600, borderRadius: 32, background: '#2A3352' }}>
      <div style={{ position: 'absolute', inset: 40, borderRadius: 20, background: '#3A4470' }}>{[0, 1, 2, 3, 4, 5].map((i) => <Coin key={i} s={110} style={{ left: 60 + (i % 3) * 140, top: 120 + Math.floor(i / 3) * 160 }} />)}</div>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 600, height: 600, borderRadius: 32, background: '#8A93AD', border: '14px solid #5E6A94', transformOrigin: '0 50%', transform: `scaleX(${0.12 + 0.88 * close})` }}><div style={{ position: 'absolute', left: 220, top: 220, width: 160, height: 160, borderRadius: 99, border: '20px solid #5E6A94', transform: `rotate(${t * 6}deg)` }} /></div>
    </div>
    <Slam at={b} text="İÇERİDE BIRAKMA" size={120} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={b} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const BuildRoad: React.FC = () => { const { t, T } = useShot(); const k = T('kurduğunda');
  return <AbsoluteFill>
    <Person s={1.2} style={{ left: 170, top: 560 }} />
    {Array.from({ length: 8 }, (_, i) => { const p = r(t, 2 + i * 1.6, 7, 'backOut'); return <div key={i} style={{ position: 'absolute', left: 340 + i * 170, top: 800 - (1 - p) * 300, width: 160, height: 70, borderRadius: 10, background: i % 2 ? C.teal : C.green, opacity: p, boxShadow: '0 8px 0 rgba(15,23,42,0.15)' }} />; })}
    <div style={{ position: 'absolute', left: 1700 - 200, top: 560, padding: '14px 24px', borderRadius: 14, background: C.gold, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.ink, transform: `scale(${r(t, k, 8, 'backOut')})` }}>İADE</div>
    <Slam at={1} text="YASAL İTİRAZ YOLU" size={110} color={C.hi} style={{ left: 170, top: 110 }} />
    {Array.from({ length: 8 }, (_, i) => <Sfx key={i} at={2 + i * 1.6} name="pop" volume={0.12} />)}
  </AbsoluteFill>; };
const Rewind: React.FC = () => { const { t, T } = useShot(); const g = T('geriye'); const back = t >= g ? Math.min(9, Math.floor((t - g) * 0.9)) : 0;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 660, top: 300, width: 600, height: 380, borderRadius: 30, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.2)', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 220, color: t >= g ? C.hi : C.fg, letterSpacing: '-0.04em' }}>{2025 - back}</div>
    {t >= g && <svg width="220" height="120" viewBox="0 0 220 120" style={{ position: 'absolute', left: 850, top: 730, transform: `translateX(${-Math.abs(Math.sin(t / 3)) * 30}px)` }}><path d="M110 10 L10 60 L110 110 Z M210 10 L110 60 L210 110 Z" fill={C.hi} /></svg>}
    <Slam at={1} text="SADECE BU YIL DEĞİL" size={100} color={C.fg} style={{ left: 170, top: 110 }} />
    <Sfx at={g} name="riser" volume={0.3} />
  </AbsoluteFill>; };
const TenYears: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Center><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 420, lineHeight: 1, color: C.hi, letterSpacing: '-0.05em', transform: `scale(${0.5 + 0.5 * r(t, 0, 8, 'backOut')})` }}>10 YIL</div></Center>
    <div style={{ position: 'absolute', left: 160, right: 360, top: 840, display: 'flex', gap: 12 }}>{YEARS.map((y, i) => <div key={y} style={{ flex: 1, padding: '12px 0', borderRadius: 12, textAlign: 'center', background: t >= 4 + i * 1.2 ? C.gold : C.panel2, fontFamily: F.d, fontWeight: 900, fontSize: 34, color: C.ink }}>{y}</div>)}</div>
    <Sfx at={0} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const CashRain: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    {Array.from({ length: 12 }, (_, i) => { const y = 60 + ((t * 9 + i * 85) % 760); return <Note key={i} style={{ left: 100 + (i * 157) % 1500, top: y, opacity: Math.min(1, (y - 60) / 80, (820 - y) / 80), transform: `rotate(${(i % 2 ? 1 : -1) * (12 + t * 2)}deg) scale(0.8)` }} />; })}
    <div style={{ position: 'absolute', left: 660, top: 480, width: 600, height: 340, borderRadius: 40, background: '#8A5A12', boxShadow: '0 30px 80px rgba(15,23,42,0.25)' }}><div style={{ position: 'absolute', right: -20, top: 110, width: 180, height: 120, borderRadius: 26, background: '#6E470E' }} /></div>
    <Slam at={2} text="NAKİT GERİ" size={160} color={C.green} style={{ left: 170, top: 110 }} />
    <Sfx at={2} name="cash" volume={0.4} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const StatementDl: React.FC = () => { const { t, T } = useShot(); const k = T('Kartlarım'); const y = T('yıllık'); const p = T('PDF'); const page = t >= k + 10 ? 1 : 0;
  return <AbsoluteFill>
    <Phone head="Mobil Şube" style={{ left: 260, top: 150, transform: 'scale(0.9)', transformOrigin: '0 0' }}>
      {page === 0 ? <div style={{ padding: 22 }}>{['Hesaplarım', 'Kartlarım ve Ekstrelerim', 'Ödemeler', 'Yatırım'].map((x, i) => <div key={x} style={{ marginTop: 14, padding: 22, borderRadius: 14, background: i === 1 && t >= k ? '#E5ECFF' : '#F6F7FB', fontFamily: F.u, fontWeight: 800, fontSize: 26, color: i === 1 && t >= k ? '#2846A8' : C.fg }}>{x}</div>)}</div>
        : <div style={{ padding: 22 }}>{['Ocak', 'Şubat', 'Mart', 'Nisan'].map((x, i) => <div key={x} style={{ marginTop: 14, padding: 20, borderRadius: 14, background: i === 2 && t >= y ? '#FDE2E4' : '#F6F7FB', fontFamily: F.u, fontWeight: 800, fontSize: 26, color: i === 2 && t >= y ? C.red : C.fg, display: 'flex', justifyContent: 'space-between' }}><span>{x} ekstresi</span>{i === 2 && t >= y && <span>Aidat</span>}</div>)}</div>}
    </Phone>
    <div style={{ position: 'absolute', left: 260, top: 860, fontFamily: F.u, fontWeight: 700, fontSize: 22, letterSpacing: '0.08em', color: C.dim }}>TEMSİLİ EĞİTİM EKRANI · HUKUK NOTU</div>
    {t >= p && <div style={{ position: 'absolute', left: 900 + (1 - r(t, p, 12, 'cubicOut')) * -300, top: 260, width: 520, padding: 36, borderRadius: 18, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.2)', transform: `rotate(${3 * (1 - r(t, p, 12))}deg)` }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}><div style={{ padding: '6px 16px', borderRadius: 8, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 30, color: '#fff' }}>PDF</div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 38, color: C.ink }}>DÖNEM EKSTRESİ</div></div>
      {Array.from({ length: 4 }, (_, i) => <div key={i} style={{ marginTop: 20, height: 12, width: `${90 - i * 12}%`, borderRadius: 6, background: '#C9CFDF' }} />)}
      <div style={{ marginTop: 20, padding: '10px 14px', borderRadius: 10, background: '#FDE2E4', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.red }}>Yıllık üyelik ücreti · temsilî</div>
    </div>}
    <Sfx at={k} name="click" volume={0.35} /><Sfx at={k + 10} name="swish" volume={0.25} /><Sfx at={p} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const WriteNotCall: React.FC = () => { const { t, T } = useShot(); const i = T('İletişim'); const k = T('yazılı kayıt'); const ring = t < i ? Math.sin(t * 2.4) * 8 : 0;
  return <AbsoluteFill>
    <svg width="300" height="300" viewBox="0 0 100 100" style={{ position: 'absolute', left: 240, top: 330, transform: `rotate(${ring}deg)` }}><path d="M25 10 Q12 12 12 28 Q14 60 40 80 Q60 92 74 88 Q86 84 86 74 L74 60 Q68 56 62 62 L56 68 Q42 60 32 44 L38 38 Q44 32 40 26 Z" fill="#2A3352" /></svg>
    {t >= 6 && <svg width="380" height="380" style={{ position: 'absolute', left: 200, top: 290 }}><path d={`M20 20 L${20 + 340 * r(t, 6, 6)} ${20 + 340 * r(t, 6, 6)}`} stroke={C.red} strokeWidth="24" strokeLinecap="round" /></svg>}
    {t >= i && <Win w={880} h={560} style={{ left: 820, top: 200, transform: `scale(${r(t, i, 10, 'backOut')})`, transformOrigin: '0 0' }}>
      <div style={{ height: 76, background: C.blue, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>Mobil Şube · Destek Formu</div>
      {[0, 1, 2, 3].map((j) => <div key={j} style={{ margin: '26px 36px 0', height: 18, width: `${Math.min(1, r(t, i + 6 + j * 5, 10)) * (86 - j * 10)}%`, borderRadius: 9, background: '#C9CFDF' }} />)}
    </Win>}
    <Stamp t={t} at={k} text="YAZILI KAYIT ✓" color={C.green} size={70} style={{ left: 1000, top: 640 }} />
    <Sfx at={6} name="impact" volume={0.3} /><Sfx at={k} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const RejectShot: React.FC = () => { const { t, T } = useShot(); const e = T('ekran'); const fly = r(t, e + 6, 14, 'cubicInOut');
  return <AbsoluteFill>
    <Phone head="Banka Mesajı" style={{ left: 260 + fly * 900, top: 150 + fly * 320, transform: `scale(${0.9 * (1 - fly * 0.6)})`, transformOrigin: '0 0' }}>
      <div style={{ margin: 22, padding: 24, borderRadius: 18, background: '#F6F7FB', fontFamily: F.u, fontWeight: 700, fontSize: 28, lineHeight: 1.35, color: C.fg, opacity: r(t, 2, 6) }}>Talebiniz değerlendirildi. Aidat iadesi yapılamamaktadır; hesabınıza <b style={{ color: C.purple }}>2.000 puan</b> tanımlayabiliriz.</div>
    </Phone>
    <Stamp t={t} at={4} text="RET + PUAN" size={70} style={{ left: 800, top: 300 }} />
    <Flash t={t} at={e} />
    {t >= e && <div style={{ position: 'absolute', left: 1360, top: 620, width: 300, height: 220, borderRadius: 20, background: C.panel2, border: `5px solid ${C.blue}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 34, color: C.blue, transform: `scale(${r(t, e, 8, 'backOut')})` }}>KANIT ✓</div>}
    <Sfx at={4} name="stamp" volume={0.35} /><Sfx at={e} name="click" volume={0.45} />
  </AbsoluteFill>; };
const HalfPoints: React.FC = () => { const { t, T } = useShot(); const y = T('yarısını'); const n = T('net cevap'); const p = T('Puan veya'); const e = T('iade edin'); const split = r(t, y, 10, 'cubicInOut'); const ans = 'Puan veya harcama sözü kabul etmiyorum, kesilen tutarın tamamını nakit olarak ekstreme iade edin.';
  return <AbsoluteFill>
    <Person s={1} color="#5E6A94" style={{ left: 170, top: 140 }} />
    <div style={{ position: 'absolute', left: 340, top: 140, display: 'flex', gap: 30, alignItems: 'center' }}>
      <Coin s={150} style={{ position: 'relative' }} />
      <div style={{ position: 'relative', width: 150, height: 150 }}>
        <Coin s={150} style={{ left: 0, top: 0, opacity: 1 - split }} />
        <Star s={150} style={{ left: 0, top: 0, opacity: split, transform: `rotate(${split * 180}deg) scale(${0.5 + split * 0.5})` }} />
      </div>
      {t >= y && <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 40, color: C.purple, opacity: r(t, y, 6) }}>“Yarısını puan verelim”</div>}
    </div>
    {t >= n - 4 && <div style={{ position: 'absolute', left: 260, top: 460, width: 1240, padding: '34px 44px', borderRadius: 24, background: '#fff', borderLeft: `14px solid ${C.green}`, boxShadow: '0 24px 60px rgba(15,23,42,0.18)', transform: `scale(${0.8 + 0.2 * r(t, n - 4, 8)})`, transformOrigin: '0 0' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 14, fontFamily: F.u, fontWeight: 700, fontSize: 46, lineHeight: 1.3, color: C.fg }}>{typed(ans, t, p, e + 6)}</div>
    </div>}
    <Stamp t={t} at={e} text="%100 NAKİT" color={C.green} size={64} style={{ left: 1160, top: 380 }} />
    <Sfx at={y} name="swish" volume={0.3} /><Sfx at={e} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const FreeCourt: React.FC = () => { const { t } = useShot(); const sw = Math.sin(t / 5) * 10;
  return <AbsoluteFill>
    <Building label="HAKEM HEYETİ" color={C.purple} style={{ left: 1100, top: 300, transform: `scale(${r(t, 0, 10, 'backOut')})`, transformOrigin: '50% 100%' }} />
    <div style={{ position: 'absolute', left: 780, top: 640, transformOrigin: '0 0', transform: `rotate(${sw}deg) scale(${r(t, 6, 8, 'backOut')})` }}><div style={{ padding: '18px 34px', borderRadius: '14px 40px 40px 14px', background: C.gold, fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.ink }}>0 TL</div></div>
    <Slam at={2} text="ÜCRETSİZ" size={170} color={C.green} style={{ left: 170, top: 380 }} />
    <Sfx at={6} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const ExplainUpload: React.FC = () => { const { t, T } = useShot(); const lines = [['Kesinti tarihi: ••.••.2025', T('kesinti')], ['Kart: •••• •••• •••• 1234 (temsilî)', T('son dört')], ['Banka iadeyi reddetti', T('reddettiğini')], ['Talep: haksız aidatın iadesi', T('haksız kart')]] as const; const files = [['EKSTRE PDF', T('Ekstre'), C.edv], ['RET GÖRÜNTÜSÜ', T('ret görüntüsünü'), C.purple]] as const; const o = T('onayla');
  return <AbsoluteFill>
    <Win w={1000} h={640} style={{ left: 170, top: 200 }}>
      <div style={{ height: 76, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>Tüketici Hakem Heyeti · Açıklama</div>
      <div style={{ margin: 30, padding: 26, minHeight: 300, borderRadius: 16, border: '3px solid #C9CFDF', fontFamily: F.u, fontWeight: 700, fontSize: 34, lineHeight: 1.5, color: C.fg }}>{lines.map(([l, a]) => t >= a ? <div key={l}>{typed(l, t, a, a + 14)}</div> : null)}</div>
      {t >= o && <div style={{ position: 'absolute', right: 30, bottom: 30, padding: '16px 40px', borderRadius: 14, background: C.green, fontFamily: F.u, fontWeight: 800, fontSize: 32, color: '#fff', transform: `scale(${t < o + 5 ? 0.92 : 1})` }}>Onayla ✓</div>}
    </Win>
    <div style={{ position: 'absolute', left: 170, top: 860, fontFamily: F.u, fontWeight: 700, fontSize: 22, letterSpacing: '0.08em', color: C.dim }}>TEMSİLİ EĞİTİM EKRANI · HUKUK NOTU</div>
    <div style={{ position: 'absolute', left: 1240, top: 300, width: 460, height: 360, borderRadius: 24, border: '5px dashed #9AA6C0', background: 'rgba(255,255,255,0.6)' }}>
      <div style={{ position: 'absolute', left: 30, top: 20, fontFamily: F.u, fontWeight: 800, fontSize: 28, color: C.dim }}>Belge yükle</div>
      {files.map(([l, a, c], i) => t < a ? null : <div key={l} style={{ position: 'absolute', left: 30, top: 90 + i * 110 + (1 - r(t, a, 10, 'cubicOut')) * -260, padding: '18px 26px', borderRadius: 14, background: c, fontFamily: F.d, fontWeight: 900, fontSize: 36, color: '#fff' }}>{l} ✓</div>)}
    </div>
    {files.map(([l, a]) => <Sfx key={l} at={a} name="swish" volume={0.25} />)}<Sfx at={o} name="success" volume={0.3} />
  </AbsoluteFill>; };
const Puzzle: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta'); const snap = r(t, k, 10, 'cubicInOut'); const pcs = [['EKSTRE PDF', C.blue, -200, -80], ['YAZILI NAKİT TALEBİ', C.purple, 200, -100], ['HAKEM HEYETİ ALANLARI', C.green, 0, 100]] as const;
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={130} color={C.hi} style={{ left: 170, top: 100 }} />
    {pcs.map(([l, c, dx, dy], i) => <div key={l} style={{ position: 'absolute', left: 560 + dx * (1 - snap), top: 300 + i * 150 + dy * (1 - snap), width: 800, padding: '30px 40px', borderRadius: i === 0 ? '28px 28px 6px 6px' : i === 2 ? '6px 6px 28px 28px' : 6, background: c, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff', transform: `rotate(${(1 - snap) * (i - 1) * 10}deg) scale(${r(t, i * 3, 8, 'backOut')})`, boxShadow: snap >= 1 ? '0 0 0 6px #FFC53D' : 'none' }}>{i + 1}. {l}</div>)}
    <Sfx at={k + 10} name="success" volume={0.3} />
  </AbsoluteFill>; };
const StatementsTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="SADECE BU YIL MI?" size={110} color={C.red} style={{ left: 140, top: 170 }} />
    {YEARS.slice(0, 6).map((y, i) => <div key={y} style={{ position: 'absolute', left: 180 + i * 24, top: 360 + i * 30, width: 420, height: 300, borderRadius: 18, background: '#fff', boxShadow: '0 10px 30px rgba(15,23,42,0.15)', padding: 26, transform: `rotate(${Math.sin(t / 8 + i) * 3}deg)`, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink }}>EKSTRE {y + 4}</div>)}
    {t >= 12 && <div style={{ position: 'absolute', left: 1040, top: 330, width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', transform: `scale(${r(t, 12, 9, 'backOut')})` }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 110, color: C.hi }}>10 YIL</div></div>}
  </AbsoluteFill>; };
const YearsQuestion: React.FC = () => { const { t, T } = useShot(); const g = T('geçmiş'); const h = T('tek hamlede');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, right: 170, top: 360, display: 'flex', gap: 14 }}>{YEARS.map((y, i) => { const lit = i === 9 || (t >= g && t >= g + (9 - i) * 1.4); return <div key={y} style={{ flex: 1, height: 220, borderRadius: 18, display: 'grid', placeItems: 'center', background: lit ? (i === 9 ? C.teal : C.gold) : C.panel2, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: lit ? C.ink : '#9AA6C0', transform: `translateY(${lit && i !== 9 ? -Math.abs(Math.sin(t / 4 + i)) * 14 : 0}px)` }}>{y}</div>; })}</div>
    <Slam at={h} text="TEK HAMLEDE?" size={140} color={C.hi} style={{ left: 170, top: 650 }} />
    <Sfx at={h} name="riser" volume={0.3} />
  </AbsoluteFill>; };
const Bundle: React.FC = () => { const { t, T } = useShot(); const e = T('ekstrelerini'); const b = T('tek başvuruda'); const n = T('nakit'); const tie = r(t, b, 14, 'cubicInOut');
  return <AbsoluteFill>
    {YEARS.map((y, i) => { const p = t >= e ? r(t, e + i * 1.5, 8, 'backOut') : 0; const fx = 150 + (i % 5) * 330, fy = 220 + Math.floor(i / 5) * 290; return <div key={y} style={{ position: 'absolute', left: fx + (760 - fx) * tie, top: fy + (380 - fy) * tie, width: 280, height: 220, borderRadius: 16, background: '#fff', boxShadow: '0 12px 30px rgba(15,23,42,0.15)', padding: 20, transform: `scale(${p}) rotate(${(1 - tie) * ((i % 3) - 1) * 4}deg)`, fontFamily: F.d, fontWeight: 900, fontSize: 36, color: C.ink, opacity: 1 - r(t, b + 12, 4) }}>EKSTRE<br /><span style={{ color: C.hi }}>{y}</span></div>; })}
    {t >= b + 12 && <div style={{ position: 'absolute', left: 660, top: 330, width: 600, height: 360, borderRadius: 30, background: C.gold, transform: `scale(${r(t, b + 12, 8, 'backOut')})`, display: 'grid', placeItems: 'center' }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 64, color: C.ink, textAlign: 'center' }}>10 YIL<br />TEK BAŞVURU</div></div>}
    {t >= n && <CoinFlow t={t} at={n} from={[960, 520]} to={[300, 860]} n={10} arc={180} />}
    <Slam at={0} text="SON 10 YIL" size={120} color={C.hi} style={{ left: 170, top: 90 }} />
    <Sfx at={b + 12} name="pop" volume={0.35} /><Sfx at={n} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const s = T('7'); const h = T('hakem');
  return <AbsoluteFill>
    <Slam at={0} text="SÜREÇ TAKVİMİ" size={120} color={C.hi} style={{ left: 170, top: 100 }} />
    {t >= s && <div style={{ position: 'absolute', left: 200, top: 280, display: 'flex', gap: 40, alignItems: 'center', transform: `scale(${r(t, s, 8, 'backOut')})`, transformOrigin: '0 50%' }}><Hourglass p={r(t, s, 40, 'linear')} flip={1} s={0.6} /><div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.blue }}>7–15 İŞ GÜNÜ</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 32, color: C.dim }}>Banka yazılı talebe genellikle döner</div></div></div>}
    {t >= h && <div style={{ position: 'absolute', left: 860, top: 560, display: 'flex', gap: 40, alignItems: 'center', transform: `scale(${r(t, h, 8, 'backOut')})`, transformOrigin: '0 50%' }}><Hourglass p={r(t, h, 60, 'linear')} flip={1} s={0.5} /><div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.green }}>2–4 AY</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 32, color: C.dim }}>Hakem heyeti: kesin nakit iade (ortalama)</div></div></div>}
    <Sfx at={s} name="pop" volume={0.3} /><Sfx at={h} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const loans = [['İHTİYAÇ', T('ihtiyaç'), C.blue], ['TAŞIT', T('taşıt'), C.purple], ['KONUT', T('konut'), C.green]] as const; const h = T('hayat');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 140, top: 300, transform: `rotate(-6deg) scale(${0.6 - r(t, loans[0][1], 10) * 0.15})`, transformOrigin: '0 0' }}><BankCard glow style={{ position: 'relative' }} /></div>
    <Mark ok s={110} style={{ left: 420, top: 220 }} />
    <div style={{ position: 'absolute', left: 620, top: 320, display: 'flex', gap: 24 }}>{loans.map(([l, a, c]) => t < a ? null : <div key={l} style={{ padding: '20px 30px', borderRadius: 16, background: c, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff', transform: `scale(${r(t, a, 8, 'backOut')})` }}>{l}</div>)}</div>
    {t >= h && <div style={{ position: 'absolute', left: 640, top: 480, display: 'flex', gap: 30, alignItems: 'center', transform: `scale(${r(t, h, 8, 'backOut')})`, transformOrigin: '0 50%' }}><svg width="200" height="180" viewBox="0 0 120 104"><path d="M10 60 Q60 -10 110 60 Z" fill={C.red} /><path d="M60 60 V92 Q60 100 52 100" fill="none" stroke="#2A3352" strokeWidth="6" strokeLinecap="round" /></svg><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.hi }}>HAYAT SİGORTASI İADEN</div></div>}
    {t >= h && <CoinFlow t={t} at={h + 6} from={[1300, 560]} to={[500, 860]} n={8} arc={160} />}
    <Sfx at={h} name="riser" volume={0.3} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş (her vurguda yeni çekim) ──
  { at: 'Bankanın her yıl', C: YearlyBite, sfx: 'impact', host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'yüksek üyelik', C: FeeLine, shake: true, host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'puan teklifleriyle', C: PointsDistract, sfx: 'whoosh', uses: ['geçiştirip'], host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'içeride bırakma', C: VaultDoor, uses: ['bırakma'], host: [{ g: 'stop', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Yasal itiraz', C: BuildRoad, sfx: 'swish', uses: ['kurduğunda'], host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'yalnızca bu yılın', C: Rewind, uses: ['geriye'], host: [{ g: 'explain' }] },
  { at: 'tam 10', C: TenYears, flash: true, shake: true, host: [{ g: 'celebrate', e: 'saskin' }] },
  { at: 'nakit olarak', C: CashRain, sfx: 'cash', host: [{ g: 'thumbs', e: 'goz-kirp' }] },
  // ── belge ──
  chapter('İlk aşamada', { kicker: 'İlk aşamada', title: 'Kesintiyi belgele', titleAt: 'kesintiyi' }),
  { at: 'Mobil bankacılık', C: StatementDl, uses: ['Kartlarım', 'yıllık', 'PDF'], host: [{ g: 'explain' }, { at: 'PDF', g: 'thumbs', e: 'mutlu' }] },
  // ── yazılı talep ──
  chapter('Ardından', { kicker: 'Ardından', title: 'Bankaya yazılı nakit iade talebi aç', titleAt: 'bankaya' }),
  { at: 'Telefonla aramak', C: WriteNotCall, uses: ['İletişim', 'yazılı kayıt'], host: [{ g: 'stop' }, { at: 'İletişim', g: 'point', e: 'mutlu' }] },
  form('Metne 6502', {
    brand: 'Mobil Şube', title: 'Destek Formu',
    fields: [
      { label: 'Dayanak', value: '6502 sayılı kanun kapsamında', at: '6502' },
      { label: 'Durum', value: 'Eşdeğer aidatsız kart sunulmadı', at: 'aidatsız' },
      { label: 'Talep', value: 'Aidatın nakit olarak karta iadesi (puan değil)', at: 'nakit' },
    ],
    save: { label: 'Gönder', at: 'yaz.' }, success: 'Kayıt açıldı',
  }),
  { at: 'Banka reddederse', C: RejectShot, sfx: 'notify', uses: ['ekran'], host: [{ g: 'explain' }, { at: 'ekran', g: 'thumbs', e: 'goz-kirp' }] },
  { at: 'Banka temsilcisi', C: HalfPoints, caption: false, uses: ['yarısını', 'net cevap', 'Puan veya', 'iade edin'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'net cevap', g: 'point', e: 'ciddi' }] },
  { at: 'Şimdi ücretsiz', C: FreeCourt, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  // ── hakem heyeti ──
  chapter('Hemen peşinden', { kicker: 'Hemen peşinden', title: 'e-Devlet’ten Tüketici Hakem Heyeti’ne gir', titleAt: 'e-Devlet' }),
  search('e-Devlet arama', { query: 'Tüketici Hakem Heyetlerine Başvuru', type: 'Tüketici', typeEnd: 'yaz', result: { title: 'Tüketici Hakem Heyetlerine Başvuru', org: 'Ticaret Bakanlığı', at: 'Uygulamaya' }, click: 'bas' }),
  form('Tüketici Başvuruları', {
    title: 'Yeni Başvuru', open: { label: 'Yeni Başvuru', at: 'Yeni' },
    fields: [
      { label: 'Şikayet edilen firma (vergi no)', value: 'Örnek Bank A.Ş. · ••••••••••', at: 'vergi' },
      { label: 'Uyuşmazlık / talep türü', value: 'Finansal Hizmetler · Bedel İadesi', at: 'Finansal' },
      { label: 'Tutar', value: 'Kesilen aidat (temsilî)', at: 'tutar' },
    ],
    save: { label: 'Devam', at: 'miktarını' }, success: 'Bilgiler kaydedildi',
  }),
  ask('Senin bankan', { question: 'Bankan da aidat iadesi isteyince puan verip kapatmaya çalıştı mı?', hintAt: 'aşağıya' }),
  // ── açıklama ──
  chapter('Kritik kontrol', { kicker: 'Kritik kontrol', title: 'Açıklama metnini yaz, belgeleri yükle', titleAt: 'açıklama', tone: 'red' }),
  { at: 'Açıklama alanına', C: ExplainUpload, uses: ['kesinti', 'son dört', 'reddettiğini', 'haksız kart', 'Ekstre', 'ret görüntüsünü', 'onayla'], host: [{ g: 'explain' }, { at: 'onayla', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Çoğu rehber', C: Puzzle, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Başvuru alanlarını', {
    title: 'KART AİDATI İADE KARTI',
    items: [
      { text: 'Ekstreyi PDF indir', at: 'Başvuru' },
      { text: 'Bankaya yazılı nakit talebi', at: 'alanlarını' },
      { text: 'Hakem heyeti: Finansal Hizmetler', at: 'karıştırmamak' },
      { text: 'Talep: Bedel İadesi', at: 'kart aidatı' },
      { text: 'Ekstre + ret görüntüsü yükle', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: '10 YIL GERİYE',
  }),
  midCta('Hak kaybı', { at: 'abone', next: '10 YIL GERİYE', Teaser: StatementsTeaser }),
  { at: 'Sadece son yılla', C: YearsQuestion, uses: ['geçmiş', 'tek hamlede'], host: [{ g: 'think', e: 'suphe' }] },
  // ── 10 yıl ──
  chapter('Ve son olarak', { kicker: 'Ve son olarak', title: 'Geçmiş 10 yıllık aidatlarını unutma', titleAt: 'geçmiş' }),
  { at: 'Sadece bu yıl', C: Bundle, uses: ['ekstrelerini', 'tek başvuruda', 'nakit'], host: [{ g: 'explain' }, { at: 'tek başvuruda', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['7', 'hakem'], host: [{ g: 'explain' }] },
  { at: 'Kredi kartı aidatını', C: Bridge, uses: ['ihtiyaç', 'taşıt', 'konut', 'hayat'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'hayat', g: 'point', e: 'saskin' }] },
];
