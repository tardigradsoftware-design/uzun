/** VID_008 · Yetkili servis "kullanıcı hatası" itirazı — videoya özel çekimler; her çekim seslendirmedeki ifadeyle başlar. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, Building, C, Center, Coin, CoinFlow, Doc, F, Mark, Person, Phone, Pop, Sfx, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, search, typed } from '../../tempo/kits';
import { Flash, Label, Stamp } from '../../tempo/props';

export const META: TempoMeta = {
  id: 'VID_008',
  title: 'Yetkili Servis Kullanıcı Hatası İtirazı Nasıl Yapılır? Ücretsiz Değişim ve Para İadesi Rehberi',
  category: 'Tüketici · Garanti',
  speed: { hookEnd: 'yolu burada', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'GARANTİ', lines: [{ text: '"KULLANICI HATASI"' }, { text: 'DEDİLERSE', tone: 'red' }, { text: 'SIFIRI AL', tone: 'gold' }], badge: '6 AY KURALI' },
  endAt: 'Ekrandaki videoda',
  brand: 'flat',
};

/* ── bu videoya özel çizimler ── */
const Device: React.FC<{ t: number; broken?: boolean; s?: number; style?: React.CSSProperties }> = ({ t, broken, s = 1, style }) => (
  <div style={{ position: 'absolute', width: 300 * s, height: 560 * s, borderRadius: 44 * s, background: '#2A3352', padding: 14 * s, ...style }}>
    <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 32 * s, background: broken ? '#1A2036' : '#BFD3F2', overflow: 'hidden' }}>
      {broken && <svg width="100%" height="100%" viewBox="0 0 100 180" preserveAspectRatio="none" style={{ position: 'absolute' }}><path d="M50 60 L30 20 M50 60 L80 30 M50 60 L20 110 M50 60 L70 150 M50 60 L95 90" stroke="#fff" strokeWidth="1.6" fill="none" /></svg>}
      {broken && [0, 1, 2].map((i) => { const y = (t * 2 + i * 30) % 90; return <div key={i} style={{ position: 'absolute', left: `${30 + i * 18}%`, top: -y * s, width: 40 * s, height: 40 * s, borderRadius: 99, background: 'rgba(138,147,173,0.5)', opacity: 1 - y / 90 }} />; })}
    </div>
  </div>
);
const Wrench: React.FC<{ s?: number; style?: React.CSSProperties; color?: string }> = ({ s = 1, style, color = '#5E6A94' }) => (
  <svg width={160 * s} height={160 * s} viewBox="0 0 100 100" style={{ position: 'absolute', ...style }}><path d="M64 10 A24 24 0 0 0 44 42 L10 76 A8 8 0 0 0 24 90 L58 56 A24 24 0 0 0 90 36 L76 46 L62 38 L54 24 Z" fill={color} /></svg>
);
const Glass: React.FC<{ s?: number; style?: React.CSSProperties }> = ({ s = 1, style }) => (
  <svg width={260 * s} height={260 * s} viewBox="0 0 100 100" style={{ position: 'absolute', ...style }}><circle cx="40" cy="40" r="30" fill="rgba(191,211,242,0.45)" stroke="#2A3352" strokeWidth="8" /><path d="M62 62 L92 92" stroke="#2A3352" strokeWidth="12" strokeLinecap="round" /></svg>
);
const Box: React.FC<{ label: string; style?: React.CSSProperties }> = ({ label, style }) => (
  <div style={{ position: 'absolute', width: 380, height: 300, ...style }}>
    <div style={{ position: 'absolute', left: 0, top: 60, width: 380, height: 240, borderRadius: 14, background: '#D9A45A' }} />
    <div style={{ position: 'absolute', left: -10, top: 30, width: 400, height: 50, borderRadius: 10, background: '#E8B970' }} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#6E470E' }}>{label}</div>
  </div>
);

/* ════════ GİRİŞ (1.3x) ════════ */
const Broke: React.FC = () => { const { t } = useShot(); const crack = t >= 6;
  return <AbsoluteFill>
    <Center><div style={{ position: 'relative', width: 300, height: 560, transform: `rotate(${crack ? Math.sin(t * 3) * 2 : 0}deg)` }}><Device t={t} broken={crack} style={{ left: 0, top: 0 }} /></div></Center>
    <div style={{ position: 'absolute', left: 1180, top: 220, padding: '14px 30px', borderRadius: 999, background: C.teal, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff', transform: `rotate(10deg) scale(${r(t, 1, 8, 'backOut')})` }}>GARANTİLİ</div>
    <Sfx at={6} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const UserError: React.FC = () => { const { t, T } = useShot(); const y = T('yüksek');
  return <AbsoluteFill>
    <Wrench s={1.4} style={{ left: 200, top: 300, transform: `rotate(${Math.sin(t / 3) * 10}deg)` }} />
    <div style={{ position: 'absolute', left: 560, top: 200, width: 640, padding: 44, borderRadius: 20, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.ink }}>SERVİS RAPORU</div>
      {[0, 1, 2].map((i) => <div key={i} style={{ marginTop: 22, height: 14, width: `${90 - i * 15}%`, borderRadius: 7, background: '#D5DBE7' }} />)}
      <div style={{ height: 160 }} />
    </div>
    <Stamp t={t} at={3} text="KULLANICI HATASI" size={72} style={{ left: 600, top: 460 }} />
    {t >= y && <div style={{ position: 'absolute', left: 1260, top: 560, padding: '18px 30px', borderRadius: 16, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 56, color: '#fff', transform: `scale(${r(t, y, 8, 'backOut')})` }}>₺₺₺ TAMİR</div>}
    <Sfx at={3} name="stamp" volume={0.45} /><Sfx at={y} name="cash" volume={0.3} />
  </AbsoluteFill>; };
const LawBook: React.FC = () => { const { t, T } = useShot(); const a = T('altı ay'); const p = r(t, 0, 8, 'backOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 260, top: 220, width: 500, height: 620, borderRadius: 24, background: C.edv, transform: `scale(${0.5 + 0.5 * p})`, display: 'grid', placeItems: 'center', boxShadow: '0 30px 80px rgba(15,23,42,0.25)' }}><div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, color: '#fff' }}><div style={{ fontSize: 170, letterSpacing: '-0.04em' }}>6502</div><div style={{ fontSize: 44 }}>TÜKETİCİ KANUNU</div></div></div>
    {t >= a && <div style={{ position: 'absolute', left: 900, top: 300, display: 'flex', gap: 14, flexWrap: 'wrap', width: 760 }}>{Array.from({ length: 6 }, (_, i) => <div key={i} style={{ width: 230, height: 130, borderRadius: 18, background: t >= a + i * 1.5 ? C.gold : C.panel2, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 50, color: C.ink, transform: `scale(${r(t, a + i * 1.5, 6, 'backOut')})` }}>{i + 1}. AY</div>)}</div>}
    <Sfx at={0} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const BurdenShift: React.FC = () => { const { t, T } = useShot(); const s = T('satıcının'); const mv = r(t, s - 2, 14, 'cubicInOut');
  return <AbsoluteFill>
    <Person s={1.4} style={{ left: 300, top: 560 }} />
    <Building label="SATICI" color="#5E6A94" style={{ left: 1180, top: 420, transform: 'scale(0.8)', transformOrigin: '0 0' }} />
    <div style={{ position: 'absolute', left: 240 + mv * 920, top: 300 - Math.sin(mv * Math.PI) * 120 + mv * 40, width: 340, height: 220, borderRadius: '30px 30px 16px 16px', background: '#2A3352', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 52, color: '#fff', textAlign: 'center' }}>İSPAT<br />YÜKÜ</div>
    <Slam at={s} text="SATICININ SIRTINDA" size={100} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={s + 12} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const NoRepairFee: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Center><div style={{ position: 'relative', width: 420, height: 420, transform: `scale(${0.6 + 0.4 * r(t, 0, 8, 'backOut')})` }}><Coin s={420} style={{ left: 0, top: 0 }} /><svg width="420" height="420" viewBox="0 0 100 100" style={{ position: 'absolute' }}><circle cx="50" cy="50" r="46" fill="none" stroke={C.red} strokeWidth="7" /><path d="M18 18 L82 82" stroke={C.red} strokeWidth="7" /></svg></div></Center>
    <Slam at={2} text="TEK KURUŞ TAMİR YOK" size={100} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={2} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const Swap: React.FC = () => { const { t } = useShot(); const sw = r(t, 4, 12, 'cubicInOut');
  return <AbsoluteFill>
    <Device t={t} broken s={0.8} style={{ left: 300 + sw * -100, top: 260, opacity: 1 - sw * 0.7, transform: `scale(${1 - sw * 0.3})` }} />
    <Box label="SIFIR" style={{ left: 1000, top: 380, transform: `scale(${r(t, 2, 8, 'backOut')})` }} />
    <Device t={t} s={0.7} style={{ left: 1080, top: 380 - sw * 300, opacity: sw }} />
    <Slam at={4} text="SIFIRIYLA DEĞİŞİM" size={100} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={4} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const MoneyBack: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Building label="SATICI" color="#5E6A94" style={{ left: 1260, top: 300 }} />
    <CoinFlow t={t} at={2} from={[1400, 520]} to={[420, 760]} n={12} arc={200} every={1} />
    <div style={{ position: 'absolute', left: 200, top: 620, transform: 'scale(0.6) rotate(-6deg)', transformOrigin: '0 0' }}><BankCard glow /></div>
    <Slam at={1} text="YA DA PARAN GERİ" size={110} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={2} name="cash" volume={0.4} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const SixMonths: React.FC = () => { const { t, T } = useShot(); const a = T('arızalarda'); const k = T('kabul eder'); const fill = r(t, 2, 20, 'linear');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 420, width: 1500, height: 80, borderRadius: 18, background: C.panel2 }} />
    <div style={{ position: 'absolute', left: 170, top: 420, width: 750 * fill, height: 80, borderRadius: 18, background: 'rgba(15,175,147,0.35)', border: `6px solid ${C.teal}` }} />
    <div style={{ position: 'absolute', left: 170, top: 520, fontFamily: F.d, fontWeight: 900, fontSize: 38, color: C.ink }}>TESLİM</div>
    <div style={{ position: 'absolute', left: 860, top: 520, fontFamily: F.d, fontWeight: 900, fontSize: 38, color: C.teal }}>6. AY</div>
    {t >= a && <svg width="140" height="200" viewBox="0 0 70 100" style={{ position: 'absolute', left: 560, top: 230, transform: `scale(${r(t, a, 6, 'backOut')})` }}><path d="M40 0 L6 56 L32 56 L22 100 L64 36 L38 36 Z" fill={C.gold} stroke="#B87900" strokeWidth="4" /></svg>}
    {t >= a && <div style={{ position: 'absolute', left: 500, top: 610, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.red, opacity: r(t, a, 6) }}>ARIZA</div>}
    <Stamp t={t} at={k} text="SATIŞ ANINDA VAR SAYILIR" color={C.green} size={64} rot={-4} style={{ left: 300, top: 740 }} />
    <Sfx at={a} name="alert" volume={0.3} /><Sfx at={k} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const ProveIt: React.FC = () => { const { t, T } = useShot(); const k = T('kanıtlamak'); const y = T('yüklenemez');
  return <AbsoluteFill>
    <Person s={1.3} color="#5E6A94" style={{ left: 1260, top: 480 }} />
    <div style={{ position: 'absolute', left: 1180, top: 300 + Math.sin(t / 2) * 6, width: 340, height: 160, borderRadius: '24px 24px 12px 12px', background: '#2A3352', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>İSPAT YÜKÜ</div>
    {t >= k && <Glass s={1} style={{ left: 820 + Math.sin(t / 4) * 40, top: 360, transform: `scale(${r(t, k, 8, 'backOut')})` }} />}
    <Person s={1.3} style={{ left: 300, top: 480 }} />
    {t >= y && <Mark s={130} style={{ left: 270, top: 300, transform: `scale(${r(t, y, 8, 'backOut')})` }} />}
    <Slam at={k} text="SATICI KANITLAMALI" size={100} color={C.hi} style={{ left: 170, top: 100 }} />
    {t >= y && <div style={{ position: 'absolute', left: 170, top: 820, fontFamily: F.d, fontWeight: 900, fontSize: 52, color: C.red, opacity: r(t, y, 6) }}>Tüketiciye yüklenemez</div>}
  </AbsoluteFill>; };
const DeclineFee: React.FC = () => { const { t, T } = useShot(); const k = T('kesinlikle'); const tap = k + 4;
  return <AbsoluteFill>
    <Phone head="Servis" style={{ left: 760, top: 150, transform: 'scale(0.9)', transformOrigin: '50% 0' }}>
      <div style={{ padding: 30, fontFamily: F.u, fontWeight: 800, fontSize: 32, lineHeight: 1.3, color: C.fg }}>Ücretli onarımı onaylıyor musunuz?</div>
      <div style={{ margin: '10px 30px', padding: '20px 0', borderRadius: 16, textAlign: 'center', background: C.panel2, fontFamily: F.u, fontWeight: 900, fontSize: 30, color: C.dim }}>ONAYLA</div>
      <div style={{ margin: '20px 30px', padding: '20px 0', borderRadius: 16, textAlign: 'center', background: t >= tap ? C.green : C.red, fontFamily: F.u, fontWeight: 900, fontSize: 30, color: '#fff', transform: `scale(${t >= tap && t < tap + 4 ? 0.9 : 1})` }}>{t >= tap ? 'REDDEDİLDİ ✓' : 'REDDET'}</div>
    </Phone>
    <Slam at={k} text="ONAY VERME" size={130} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={tap} name="click" volume={0.45} />
  </AbsoluteFill>; };
const ServiceForm: React.FC = () => { const { t, T } = useShot(); const rows = [['Cihaz seri no', 'SN-••••••', T('seri')], ['Başvuru tarihi', '••.••.2025', T('başvuru tarihi')], ['Arıza açıklaması', 'Açılmıyor', T('arıza açıklaması')], ['Servis notu', '“Kullanıcı hatası”', T('ifadesi')], ['İmza / kaşe', '✓', T('imzalı')]] as const; const f = T('alış faturanı');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 160, width: 1000, borderRadius: 20, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.2)', padding: '40px 50px' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>TEKNİK SERVİS FORMU</div>
      {rows.map(([l, v, a]) => <div key={l} style={{ marginTop: 18, padding: '14px 18px', borderRadius: 12, display: 'flex', justifyContent: 'space-between', fontFamily: F.u, fontWeight: 800, fontSize: 34, background: t >= a ? '#DDF6EE' : '#F6F7FB', color: C.fg }}><span>{l}</span><span style={{ color: t >= a ? C.green : '#B5BDD0' }}>{t >= a ? `${v}  ✓` : '—'}</span></div>)}
    </div>
    {t >= f && <div style={{ position: 'absolute', left: 1240, top: 260, transform: `scale(${0.9 * r(t, f, 8, 'backOut')}) rotate(5deg)`, transformOrigin: '0 0' }}><Doc title="ALIŞ FATURASI" style={{ position: 'relative' }} /></div>}
    <Slam at={T('sakla')} text="SAKLA" size={120} color={C.hi} style={{ left: 1240, top: 760 }} />
    {rows.map(([l, , a]) => <Sfx key={l} at={a} name="pop" volume={0.25} />)}
  </AbsoluteFill>; };
const ChatReply: React.FC = () => { const { t, T } = useShot(); const n = T('net cevap'); const i = T('İlk altı ayda'); const e = T('teslim edin'); const ans = 'İlk altı ayda ispat yükü sizdedir, ücret onayı vermiyorum, kaşeli servis raporunuzu teslim edin.';
  return <AbsoluteFill>
    <Win w={1300} h={700} style={{ left: 300, top: 150 }}>
      <div style={{ height: 76, background: '#2A3352', display: 'flex', alignItems: 'center', gap: 20, padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}><Wrench s={0.35} color="#fff" style={{ position: 'relative' }} />Yetkili Servis</div>
      <div style={{ margin: '34px 34px 0', maxWidth: 820, padding: '24px 30px', borderRadius: '30px 30px 30px 6px', background: '#E3E7EF', fontFamily: F.u, fontWeight: 700, fontSize: 38, lineHeight: 1.3, color: C.fg, opacity: r(t, 2, 6) }}>Bu arıza kullanıcı hatası, tamir ücretini ödemeden cihazı yapmayız.</div>
      {t >= n - 4 && <div style={{ position: 'absolute', right: 34, top: 300, width: 900, padding: '24px 30px', borderRadius: '30px 30px 6px 30px', background: '#DDF6EE', border: `4px solid ${C.green}`, fontFamily: F.u, fontWeight: 800, fontSize: 40, lineHeight: 1.3, color: C.fg, transform: `scale(${0.8 + 0.2 * r(t, n - 4, 8)})`, transformOrigin: '100% 0' }}>
        <div style={{ fontSize: 26, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>{typed(ans, t, i, e + 6)}
      </div>}
    </Win>
    <Stamp t={t} at={e} text="NET CEVAP" color={C.green} size={60} style={{ left: 330, top: 700 }} />
    <Sfx at={2} name="notify" volume={0.3} /><Sfx at={e} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const FourCards: React.FC = () => { const { t, T } = useShot(); const d = T('dört');
  return <AbsoluteFill>
    {[0, 1, 2, 3].map((i) => { const f = r(t, d + i * 2, 8, 'cubicInOut'); return <div key={i} style={{ position: 'absolute', left: 230 + i * 380, top: 300, width: 320, height: 440, borderRadius: 26, background: f > 0.5 ? C.gold : '#2A3352', transform: `scaleX(${Math.abs(1 - 2 * f)}) scale(${r(t, i, 8, 'backOut')})`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 130, color: f > 0.5 ? C.ink : '#fff' }}>{f > 0.5 ? i + 1 : '?'}</div>; })}
    <Slam at={d} text="4 SEÇİMLİK HAK" size={120} color={C.hi} style={{ left: 170, top: 100 }} />
    {[0, 1, 2, 3].map((i) => <Sfx key={i} at={d + i * 2 + 4} name="pop" volume={0.25} />)}
  </AbsoluteFill>; };
const Rights: React.FC = () => { const { t, T } = useShot(); const o = T('onarımı'); const z = T('zorunda değilsin'); const d = T('değişimini'); const i = T('iadesini'); const s = T('doğrudan');
  const tile = (label: string, at: number, x: number, color: string, dim: boolean, icon: React.ReactNode) => t < at ? null : <div style={{ position: 'absolute', left: x, top: 300, width: 460, height: 400, borderRadius: 28, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.14)', borderTop: `16px solid ${color}`, opacity: dim ? 0.45 : 1, transform: `scale(${r(t, at, 8, 'backOut') * (dim ? 0.92 : 1)})` }}><div style={{ position: 'relative', height: 220 }}>{icon}</div><div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 50, color: C.ink }}>{label}</div></div>;
  return <AbsoluteFill>
    {tile('ONARIM', o, 170, '#8A93AD', t >= z, <Wrench s={1} style={{ left: 150, top: 40 }} />)}
    {tile('SIFIR DEĞİŞİM', d, 730, C.teal, false, <Box label="" style={{ left: 120, top: 10, transform: 'scale(0.6)', transformOrigin: '0 0' }} />)}
    {tile('BEDEL İADESİ', i, 1290, C.green, false, <Coin s={150} style={{ left: 155, top: 40 }} />)}
    {t >= z && <div style={{ position: 'absolute', left: 200, top: 740, fontFamily: F.u, fontWeight: 800, fontSize: 36, color: C.dim }}>Beklemek zorunda değilsin</div>}
    <Slam at={s} text="DOĞRUDAN SEÇ" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    <Sfx at={d} name="pop" volume={0.3} /><Sfx at={i} name="cash" volume={0.3} />
  </AbsoluteFill>; };
const Explain: React.FC = () => { const { t, T } = useShot(); const a = T('ilk altı ayda'); const m = T('madde 10'); const p = T('PDF');
  return <AbsoluteFill>
    <Win w={1000} h={620} style={{ left: 170, top: 200 }}>
      <div style={{ height: 76, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>Tüketici Hakem Heyeti · Açıklama</div>
      <div style={{ margin: 30, padding: 26, minHeight: 280, borderRadius: 16, border: '3px solid #C9CFDF', fontFamily: F.u, fontWeight: 700, fontSize: 36, lineHeight: 1.5, color: C.fg }}>
        {t >= a && <div>{typed('Ürün ilk altı ayda arızalandı.', t, a, a + 14)}</div>}
        {t >= m && <div>{typed('6502 s. Kanun m.10: ispat yükü satıcıda.', t, m, m + 16)}</div>}
      </div>
    </Win>
    <Label style={{ left: 170, top: 840 }} />
    <div style={{ position: 'absolute', left: 1240, top: 300, width: 460, height: 360, borderRadius: 24, border: '5px dashed #9AA6C0', background: 'rgba(255,255,255,0.6)' }}>
      <div style={{ position: 'absolute', left: 30, top: 20, fontFamily: F.u, fontWeight: 800, fontSize: 28, color: C.dim }}>PDF yükle</div>
      {[['FATURA', C.edv], ['SERVİS FORMU', C.purple]].map(([l, c], i) => t < p + i * 6 ? null : <div key={l} style={{ position: 'absolute', left: 30, top: 90 + i * 110, padding: '18px 26px', borderRadius: 14, background: c, fontFamily: F.d, fontWeight: 900, fontSize: 36, color: '#fff', transform: `scale(${r(t, p + i * 6, 8, 'backOut')})` }}>{l}.pdf ✓</div>)}
    </div>
    <Sfx at={p} name="swish" volume={0.25} /><Sfx at={p + 6} name="swish" volume={0.25} />
  </AbsoluteFill>; };
const Toolbox: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta'); const open = r(t, k - 4, 10, 'cubicOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 220, top: 520, width: 560, height: 300, borderRadius: 20, background: C.red }} />
    <div style={{ position: 'absolute', left: 210, top: 470, width: 580, height: 70, borderRadius: 14, background: '#B8232F', transformOrigin: '0 100%', transform: `rotate(${-open * 60}deg)` }} />
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    {t >= k && <div style={{ position: 'absolute', left: 860, top: 300, width: 780, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)', transform: `scale(${r(t, k, 10, 'backOut')})`, transformOrigin: '0 100%' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>GARANTİ KARTI</div>
      {['İlk 6 ay: ispat satıcıda', 'Ücret onayı yok', 'Değişim / iade + hakem heyeti'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 36, opacity: r(t, k + 6 + i * 4, 6) }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
    </div>}
    <Sfx at={k - 4} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const ExpertTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="SATICI DİRENİRSE?" size={110} color={C.red} style={{ left: 140, top: 170 }} />
    <Device t={t} broken s={0.6} style={{ left: 260, top: 380 }} />
    <Glass s={1} style={{ left: 340 + Math.sin(t / 5) * 60, top: 420 }} />
    {t >= 12 && <div style={{ position: 'absolute', left: 1040, top: 330, width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', transform: `scale(${r(t, 12, 9, 'backOut')})` }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.hi }}>BİLİRKİŞİ</div></div>}
  </AbsoluteFill>; };
const WhoPays: React.FC = () => { const { t, T } = useShot(); const b = T('bilirkişi'); const d = T('direnirse');
  return <AbsoluteFill>
    <Device t={t} broken s={0.7} style={{ left: 300, top: 300 }} />
    {t >= b && <Glass s={1.2} style={{ left: 380, top: 360, transform: `scale(${r(t, b, 8, 'backOut')})` }} />}
    {t >= b && <div style={{ position: 'absolute', left: 760, top: 300, padding: '18px 34px', borderRadius: '14px 40px 40px 14px', background: C.gold, fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.ink, transform: `rotate(${Math.sin(t / 4) * 8}deg)`, transformOrigin: '0 50%' }}>? TL</div>}
    {t >= d && <Building label="SATICI" color="#5E6A94" style={{ left: 1200, top: 360, transform: `scale(${0.8 * r(t, d, 8, 'backOut')})`, transformOrigin: '50% 100%' }} />}
    <Slam at={d} text="DİRENİRSE?" size={120} color={C.hi} style={{ left: 760, top: 520 }} />
  </AbsoluteFill>; };
const ExpertIcra: React.FC = () => { const { t, T } = useShot(); const u = T('ücretsiz'); const l = T('lehine'); const i = T('icra');
  return <AbsoluteFill>
    <Device t={t} broken s={0.6} style={{ left: 200, top: 300 }} />
    <Glass s={1} style={{ left: 260 + Math.sin(t / 4) * 30, top: 380 }} />
    {t >= u && <div style={{ position: 'absolute', left: 200, top: 700, padding: '12px 28px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#fff', transform: `scale(${r(t, u, 8, 'backOut')})` }}>ÜCRETSİZ İNCELEME</div>}
    {t >= l && <div style={{ position: 'absolute', left: 700, top: 260, transform: `scale(${0.9 * r(t, l, 8, 'backOut')})`, transformOrigin: '0 0' }}><Doc title="HEYET KARARI" style={{ position: 'relative' }} /></div>}
    <Stamp t={t} at={l + 6} text="LEHİNE" color={C.green} size={60} style={{ left: 720, top: 520 }} />
    {t >= i && <Building label="SATICI" color="#5E6A94" style={{ left: 1180, top: 300, transform: `scale(${0.8 * r(t, i, 8, 'backOut')})`, transformOrigin: '50% 100%' }} />}
    <Stamp t={t} at={i + 4} text="İCRA TAKİBİ" size={60} style={{ left: 1200, top: 700 }} />
    <Sfx at={l + 6} name="stamp" volume={0.4} /><Sfx at={i + 4} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const b = T('bilirkişi'); const a = T('2 ila 4'); const prog = t >= a ? 0.5 + 0.5 * r(t, a, 24) : t >= b ? 0.5 * r(t, b, 20) : 0;
  return <AbsoluteFill>
    <Slam at={0} text="SÜREÇ TAKVİMİ" size={120} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400, height: 20, borderRadius: 10, background: C.panel2 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400 * prog, height: 20, borderRadius: 10, background: C.teal }} />
    {t >= b && <Pop at={b} style={{ left: 260, top: 290 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 64, color: C.purple }}>ÜCRETSİZ BİLİRKİŞİ</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>TÜBİS başvurusundan sonra</div></Pop>}
    {t >= a && <Pop at={a} style={{ left: 900, top: 600 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.green }}>2–4 AY</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Sıfır ürün ya da tam iade kararı (ortalama)</div></Pop>}
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const k = T('kredi kartı'); const y = T('10 yıla');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 300, transform: `scale(${1 - r(t, k, 10) * 0.3})`, transformOrigin: '0 0' }}><Device t={t} s={0.7} style={{ left: 0, top: 0 }} /><Mark ok s={110} style={{ left: 150, top: -30 }} /></div>
    {t >= k && <div style={{ position: 'absolute', left: 640, top: 340, transform: `scale(${0.75 * r(t, k, 8, 'backOut')}) rotate(-5deg)`, transformOrigin: '0 0' }}><BankCard /></div>}
    {t >= y && <div style={{ position: 'absolute', left: 1160, top: 320, fontFamily: F.d, fontWeight: 900, fontSize: 150, color: C.hi, transform: `scale(${r(t, y, 8, 'backOut')})` }}>10 YIL</div>}
    {t >= y && <CoinFlow t={t} at={y + 4} from={[900, 500]} to={[400, 860]} n={8} arc={160} />}
    <Slam at={k} text="AYNI EKRANLA KART AİDATI" size={80} color={C.hi} style={{ left: 170, top: 110 }} />
    <Sfx at={y} name="cash" volume={0.3} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş (her vurguda yeni çekim) ──
  { at: 'Garantili cihazın', C: Broke, sfx: 'impact', host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'yetkili servis', C: UserError, shake: true, uses: ['yüksek'], host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: '6502 sayılı', C: LawBook, uses: ['altı ay'], host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'ispat yükünü', C: BurdenShift, uses: ['satıcının'], host: [{ g: 'explain', e: 'mutlu' }] },
  { at: 'Tek kuruş', C: NoRepairFee, flash: true, host: [{ g: 'slam', e: 'ciddi' }] },
  { at: 'cihazını sıfırıyla', C: Swap, sfx: 'whoosh', host: [{ g: 'thumbs', e: 'mutlu' }] },
  { at: 'paranı geri', C: MoneyBack, sfx: 'cash', host: [{ g: 'celebrate', e: 'mutlu' }] },
  // ── 6 ay ──
  chapter('Öncelikle', { kicker: 'Öncelikle', title: 'İlk altı ay ispat yükü kuralını bil', titleAt: 'ispat' }),
  { at: 'Ürünü teslim aldığın', C: SixMonths, uses: ['arızalarda', 'kabul eder'], host: [{ g: 'explain' }, { at: 'kabul eder', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Yani cihazı', C: ProveIt, uses: ['kanıtlamak', 'yüklenemez'], host: [{ g: 'point', e: 'ciddi' }] },
  // ── servis formu ──
  chapter('Bunun yanında', { kicker: 'Bunun yanında', title: 'Ücret onayı vermeden servis belgesini teslim al', titleAt: 'ücret' }),
  { at: 'Servis senden', C: DeclineFee, uses: ['kesinlikle'], host: [{ g: 'stop', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Ürünü teslim alırken', C: ServiceForm, uses: ['seri', 'başvuru tarihi', 'arıza açıklaması', 'ifadesi', 'imzalı', 'alış faturanı', 'sakla'], host: [{ g: 'explain' }, { at: 'sakla', g: 'thumbs', e: 'goz-kirp' }] },
  { at: 'Yetkili servis sana', C: ChatReply, caption: false, uses: ['net cevap', 'İlk altı ayda', 'teslim edin'], host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Şimdi kanunun', C: FourCards, uses: ['dört'], host: [{ g: 'point', e: 'mutlu' }] },
  // ── seçimlik haklar ──
  chapter('Gelelim asıl', { kicker: 'Gelelim asıl kısma', title: 'Dört seçimlik hakkından en avantajlısını seç', titleAt: 'dört' }),
  { at: 'Kanuna göre', C: Rights, uses: ['onarımı', 'zorunda değilsin', 'değişimini', 'iadesini', 'doğrudan'], host: [{ g: 'explain' }, { at: 'doğrudan', g: 'thumbs', e: 'mutlu' }] },
  ask('Sana da garantili', { question: 'Garantili cihazın için sana da "kullanıcı hatası" denip tamir faturası çıkarıldı mı?', hintAt: 'aşağıya' }),
  // ── hakem heyeti ──
  chapter('Bir diğer önemli', { kicker: 'Bir diğer önemli nokta', title: 'e-Devlet Tüketici Hakem Heyeti başvurusu', titleAt: 'Tüketici' }),
  search('e-Devlet’te Tüketici', { query: 'Tüketici Hakem Heyetlerine Başvuru', type: 'Tüketici', typeEnd: 'uygulamaya', result: { title: 'Tüketici Hakem Heyetlerine Başvuru', org: 'Ticaret Bakanlığı' }, click: 'Yeni' }),
  form('Faturandaki satıcı', {
    title: 'Yeni Başvuru',
    fields: [
      { label: 'Satıcı vergi no', value: '•••••••••• (faturadan)', at: 'vergi' },
      { label: 'Tutar', value: 'Fatura bedeli (temsilî)', at: 'tutarı' },
      { label: 'Talep türü', value: 'Ayıpsız Misli ile Değişim / Bedel İadesi', at: 'Ayıpsız' },
    ],
    save: { label: 'Devam', at: 'seç.' }, success: 'Talep seçildi',
  }),
  { at: 'Açıklama kutusuna', C: Explain, uses: ['ilk altı ayda', 'madde 10', 'PDF'], host: [{ g: 'explain' }] },
  { at: 'Çoğu rehber', C: Toolbox, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Başvuru belgelerini', {
    title: 'GARANTİ HAKLARI KARTI',
    items: [
      { text: 'İlk 6 ay: ispat yükü satıcıda', at: 'Başvuru' },
      { text: 'Ücret onayı verme', at: 'belgelerini' },
      { text: 'İmzalı servis formu + fatura', at: '6 ay' },
      { text: 'Değişim ya da bedel iadesi seç', at: 'garanti' },
      { text: 'e-Devlet hakem heyeti başvurusu', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'BİLİRKİŞİ',
  }),
  midCta('Tek bir hak', { at: 'abone', next: 'BİLİRKİŞİ', Teaser: ExpertTeaser }),
  { at: 'Peki hakem heyeti', C: WhoPays, uses: ['bilirkişi', 'direnirse'], host: [{ g: 'think', e: 'suphe' }] },
  // ── bilirkişi ve icra ──
  chapter('Son olarak', { kicker: 'Son olarak', title: 'Ücretsiz bilirkişi incelemesi ve icra', titleAt: 'ücretsiz' }),
  { at: 'Heyet cihazı', C: ExpertIcra, uses: ['ücretsiz', 'lehine', 'icra'], host: [{ g: 'explain' }, { at: 'icra', g: 'slam', e: 'ciddi' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['bilirkişi', '2 ila 4'], host: [{ g: 'explain' }] },
  { at: 'Yetkili servisin', C: Bridge, uses: ['kredi kartı', '10 yıla'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'kredi kartı', g: 'point', e: 'saskin' }] },
];
