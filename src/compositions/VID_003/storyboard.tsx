/** VID_003 · Kredi hayat sigortası iptali ve iade — her çekim seslendirmedeki ifadeyle başlar; görseller söyleneni gösterir. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { clamp } from '../../core/timing';
import { BankCard, Bubble, Building, C, Calendar, Center, CoinFlow, Doc, F, Lock, Mark, Person, Phone, Pop, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, midCta, search, table, typed } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_003',
  title: 'Kredi Hayat Sigortası İptali ve Para İadesi Nasıl Alınır? (Şubeye Gitmeden Adım Adım)',
  category: 'Bankacılık · Kredi sigortası',
  speed: { hookEnd: 'hemen netleştirelim', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'KREDİ SİGORTASI', lines: [{ text: 'İPTAL ET' }, { text: 'PARANI GERİ AL', tone: 'gold' }, { text: 'FAİZ BLÖFÜ', tone: 'red' }], badge: 'ŞUBESİZ', coins: true },
  endAt: 'Ekrandaki videoda',
  brand: 'flat',
};

/* ── yerel çizimler ── */
const Policy: React.FC<{ price?: string; style?: React.CSSProperties; torn?: number }> = ({ price, style, torn = 0 }) => (
  <div style={{ position: 'absolute', width: 380, height: 500, ...style }}>
    {[0, 1].map((h) => (
      <div key={h} style={{ position: 'absolute', left: h * 190, top: 0, width: 190, height: 500, overflow: 'hidden', transform: `translateX(${(h ? 1 : -1) * torn * 80}px) rotate(${(h ? 1 : -1) * torn * 10}deg)` }}>
        <div style={{ position: 'absolute', left: -h * 190, width: 380, height: 500, borderRadius: 16, background: C.white, boxShadow: '0 24px 60px rgba(15,23,42,0.18)', padding: 30 }}>
          <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 34, color: C.edv }}>HAYAT SİGORTASI</div>
          <div style={{ fontFamily: F.u, fontWeight: 600, fontSize: 22, color: C.dim, marginTop: 6 }}>Poliçe · temsilî</div>
          {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ marginTop: 22, height: 12, width: `${92 - (i % 3) * 16}%`, borderRadius: 6, background: '#D5DBE7' }} />)}
        </div>
      </div>
    ))}
    {price && <div style={{ position: 'absolute', right: -40, top: 330, padding: '12px 22px', borderRadius: 14, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff', transform: 'rotate(-8deg)' }}>{price}</div>}
  </div>
);
const Scale: React.FC<{ t: number; style?: React.CSSProperties }> = ({ t, style }) => (
  <svg width="420" height="380" viewBox="0 0 420 380" style={{ position: 'absolute', ...style }}>
    <g transform={`rotate(${Math.sin(t / 8) * 4} 210 70)`}>
      <path d="M50 70 H370" stroke={C.fg} strokeWidth="12" strokeLinecap="round" />
      <path d="M50 70 L10 200 H90 Z M370 70 L330 200 H410 Z" fill="none" stroke={C.fg} strokeWidth="8" strokeLinejoin="round" />
      <path d="M10 200 Q50 240 90 200 M330 200 Q370 240 410 200" fill={C.gold} stroke={C.fg} strokeWidth="6" />
    </g>
    <path d="M210 40 V330 M140 340 H280" stroke={C.fg} strokeWidth="14" strokeLinecap="round" />
    <circle cx="210" cy="40" r="16" fill={C.gold} />
  </svg>
);
const Envelope: React.FC<{ style?: React.CSSProperties; label?: string }> = ({ style, label }) => (
  <div style={{ position: 'absolute', width: 360, height: 240, ...style }}>
    <svg width="360" height="240" viewBox="0 0 360 240"><rect x="6" y="6" width="348" height="228" rx="18" fill={C.white} stroke={C.fg} strokeWidth="8" /><path d="M14 20 L180 140 L346 20" fill="none" stroke={C.fg} strokeWidth="8" strokeLinejoin="round" /></svg>
    {label && <div style={{ position: 'absolute', left: 0, right: 0, bottom: -60, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.fg }}>{label}</div>}
  </div>
);
const Tag: React.FC<{ text: string; bg: string; style?: React.CSSProperties }> = ({ text, bg, style }) => <div style={{ position: 'absolute', padding: '12px 24px', borderRadius: 14, background: bg, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff', ...style }}>{text}</div>;

/* ════════ GİRİŞ (1.3x) ════════ */
const LoanPolicy: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Pop at={0} style={{ left: 380, top: 300 }}><Doc title="KREDİ" style={{ position: 'relative' }} /></Pop>
    <Pop at={4} style={{ left: 820, top: 260 }}><Policy price="YÜKSEK PRİM" style={{ position: 'relative' }} /></Pop>
    <Slam at={8} text="KESİLEN SİGORTA" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const NotMandatory: React.FC = () => { const { t, T } = useShot(); const d = T('değil'); const strike = r(t, d - 2, 6);
  return <AbsoluteFill>
    <Center><div style={{ position: 'relative', border: `16px solid ${C.edv}`, borderRadius: 20, padding: '20px 50px', fontFamily: F.d, fontWeight: 900, fontSize: 200, color: C.edv, transform: `rotate(-6deg) scale(${0.6 + 0.4 * r(t, 0, 6)})` }}>
      ZORUNLU<div style={{ position: 'absolute', left: -20, top: '48%', height: 26, width: `${strike * 110}%`, background: C.fg, transform: 'rotate(-4deg)' }} />
    </div></Center>
    <Slam at={d} text="DEĞİL" size={180} color={C.green} style={{ left: 1200, top: 720 }} rot={-4} />
    <Sfx at={0} name="stamp" volume={0.35} /><Sfx at={d} name="impact" volume={0.35} />
  </AbsoluteFill>; };
const Law: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Center><div style={{ position: 'relative', width: 420, height: 380, transform: `scale(${0.7 + 0.3 * r(t, 0, 8, 'backOut')})` }}><Scale t={t} /></div></Center><Slam at={3} text="MEVZUAT SENDEN YANA" size={100} color={C.hi} style={{ left: 170, top: 90 }} /></AbsoluteFill>; };
const NoBranch: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Building label="ŞUBE" style={{ left: 750, top: 300, transform: `scale(${0.8 + 0.2 * r(t, 0, 8)})` }} />
    {t >= 6 && <Mark s={180} style={{ left: 870, top: 420, transform: `scale(${r(t, 6, 8, 'backOut')})` }} />}
    <Slam at={2} text="ŞUBEYE GİTMEDEN" size={120} style={{ left: 170, top: 90 }} />
  </AbsoluteFill>; };
const TearBack: React.FC = () => { const { t, T } = useShot(); const p = T('paranı');
  return <AbsoluteFill>
    <Policy torn={r(t, 2, 10)} style={{ left: 380, top: 280 }} />
    <CoinFlow t={t} at={p - 4} from={[580, 500]} to={[1380, 560]} n={10} arc={200} every={1.2} />
    {t >= p && <div style={{ position: 'absolute', left: 1200, top: 440, transform: `scale(${0.6 * r(t, p, 8, 'backOut')})`, transformOrigin: '0 0' }}><BankCard glow /></div>}
    <Slam at={p} text="PARAN GERİ" size={130} color={C.green} style={{ left: 170, top: 90 }} />
    <Sfx at={2} name="paper" volume={0.35} /><Sfx at={p} name="cash" volume={0.3} />
  </AbsoluteFill>; };
const BanksSayNo: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    {[0, 1, 2, 3, 4].map((i) => <Pop key={i} at={i * 2} style={{ left: 140 + i * 340, top: 420 }}><div style={{ position: 'relative', width: 300, height: 300 }}><Building style={{ left: 0, top: 0, transform: 'scale(0.7)', transformOrigin: '0 0' }} color="#5E6A94" />{t >= 6 + i * 2 && <div style={{ position: 'absolute', left: 20, top: 90, transform: `rotate(-10deg) scale(${r(t, 6 + i * 2, 6, 'backOut')})`, border: `8px solid ${C.red}`, borderRadius: 10, padding: '4px 14px', fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.red, background: 'rgba(255,255,255,0.85)' }}>HAYIR</div>}</div></Pop>)}
    <Slam at={1} text="NEREDEYSE TAMAMI" size={110} color={C.red} style={{ left: 170, top: 110 }} />
  </AbsoluteFill>; };
const Bluff: React.FC = () => { const { t } = useShot(); const up = r(t, 2, 14, 'cubicOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 300, top: 260, fontFamily: F.d, fontWeight: 900, fontSize: 360, lineHeight: 1, color: C.red, transform: `translateY(${(1 - up) * 60}px)` }}>%</div>
    <svg width="560" height="420" viewBox="0 0 560 420" style={{ position: 'absolute', left: 620, top: 300 }}><path d={`M20 380 L180 300 L300 330 L${20 + 520 * up} ${380 - 340 * up}`} fill="none" stroke={C.red} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <Slam at={6} text="BLÖF" size={220} color={C.fg} bg={C.gold} style={{ left: 1260, top: 160 }} rot={-6} />
  </AbsoluteFill>; };
const Break: React.FC = () => { const { t, T } = useShot(); const b = T('bozacağını'); const p = T('paranı'); const crack = r(t, b, 8);
  return <AbsoluteFill>
    <Center><div style={{ position: 'relative', fontFamily: F.d, fontWeight: 900, fontSize: 300, color: C.fg }}>
      <span style={{ display: 'inline-block', transform: `translate(${-crack * 60}px, ${crack * 30}px) rotate(${-crack * 12}deg)`, opacity: 1 - crack * 0.6 }}>BL</span><span style={{ display: 'inline-block', transform: `translate(${crack * 60}px, ${crack * 40}px) rotate(${crack * 14}deg)`, opacity: 1 - crack * 0.6 }}>ÖF</span>
    </div></Center>
    <CoinFlow t={t} at={p} from={[700, 300]} to={[1300, 760]} n={8} arc={160} every={1.2} />
    <Slam at={p} text="PARAN GERİ GELİYOR" size={100} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={b} name="impact" volume={0.4} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const ThirtyDays: React.FC = () => { const { t, T } = useShot(); const a = T('ilk 30'); const d = Math.round(30 * r(t, a, 30, 'cubicOut'));
  return <AbsoluteFill>
    <Pop at={0} style={{ left: 200, top: 260 }}><Doc title="POLİÇE · 1. GÜN" style={{ position: 'relative' }} /></Pop>
    {t >= a && <div style={{ position: 'absolute', left: 700, top: 240 }}><Calendar month="CAYMA" day={String(d)} style={{ position: 'relative' }} /></div>}
    <Slam at={a} text="İLK 30 GÜN" size={130} color={C.hi} style={{ left: 1140, top: 340 }} />
    <Slam at={T('iptal')} text="İPTAL BAŞVURUSU" size={70} style={{ left: 1140, top: 520 }} />
  </AbsoluteFill>; };
const FullRefund: React.FC = () => { const { t, T } = useShot(); const y = T('yüzde'); const h = T('hesabına');
  return <AbsoluteFill>
    <Slam at={0} text="KESİNTİSİZ" size={110} color={C.green} style={{ left: 170, top: 110 }} />
    {t >= y && <div style={{ position: 'absolute', left: 170, top: 300, fontFamily: F.d, fontWeight: 900, fontSize: 340, lineHeight: 1, letterSpacing: '-0.05em', color: C.green, transform: `scale(${0.6 + 0.4 * r(t, y, 8)})`, transformOrigin: '0 50%' }}>%100</div>}
    <CoinFlow t={t} at={h - 6} from={[700, 500]} to={[1400, 560]} n={10} arc={200} every={1.2} />
    {t >= h && <div style={{ position: 'absolute', left: 1200, top: 420, transform: `scale(${0.6 * r(t, h, 8, 'backOut')})`, transformOrigin: '0 0' }}><BankCard glow /></div>}
    <Sfx at={y} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const ProRata: React.FC = () => { const { t, T } = useShot(); const k = T('kalan'); const g = T('gün bazlı'); const used = 0.3;
  return <AbsoluteFill>
    <Slam at={0} text="30 GÜNÜ GEÇTİYSEN DE" size={100} style={{ left: 170, top: 110 }} />
    <div style={{ position: 'absolute', left: 200, top: 440, width: 1500, height: 90, borderRadius: 20, background: C.panel2, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${used * 100}%`, background: '#8A93AD' }} />
      <div style={{ position: 'absolute', left: `${used * 100}%`, top: 0, bottom: 0, width: `${(1 - used) * 100 * r(t, k, 14)}%`, background: C.teal }} />
    </div>
    <div style={{ position: 'absolute', left: 200, top: 560, fontFamily: F.u, fontWeight: 700, fontSize: 34, color: C.dim }}>Geçen süre</div>
    {t >= k && <div style={{ position: 'absolute', left: 700, top: 560, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.teal, opacity: r(t, k, 8) }}>KALAN VADE → İADE</div>}
    <Slam at={g} text="GÜN BAZLI İADE" size={120} color={C.green} style={{ left: 200, top: 700 }} />
  </AbsoluteFill>; };
const RepAnswer: React.FC = () => { const { t, T } = useShot(); const n = T('net cevap'); const a = T('6502'); const e = T('alın'); const ans = '6502 sayılı kanuna göre sigorta zorunlu değildir, yazılı iptal talebimi kayıt altına alın.';
  return <AbsoluteFill>
    <Person s={1.1} color="#5E6A94" style={{ left: 160, top: 120 }} />
    <Pop at={2} style={{ left: 330, top: 90 }}><Bubble text="“Bu sigorta kredi şartıdır, iptal edemeyiz.”" w={820} /></Pop>
    {t >= n - 4 && <div style={{ position: 'absolute', left: 260, top: 460, width: 1240, padding: '34px 44px', borderRadius: 24, background: C.white, borderLeft: `14px solid ${C.green}`, boxShadow: '0 24px 60px rgba(15,23,42,0.18)', transform: `scale(${0.8 + 0.2 * r(t, n - 4, 8)})`, transformOrigin: '0 0' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 14, fontFamily: F.u, fontWeight: 700, fontSize: 44, lineHeight: 1.3, color: C.fg }}>{typed(ans, t, a, e + 6)}</div>
    </div>}
    {t >= e && <div style={{ position: 'absolute', left: 1180, top: 400, border: `10px solid ${C.green}`, borderRadius: 14, padding: '6px 24px', fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.green, transform: `rotate(-8deg) scale(${0.6 + 0.4 * r(t, e, 6)})`, background: 'rgba(255,255,255,0.9)' }}>NET CEVAP</div>}
    <Sfx at={e} name="stamp" volume={0.35} />
  </AbsoluteFill>; };
const Written: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Building label="ŞUBE" style={{ left: 200, top: 320, filter: 'grayscale(1)', opacity: 0.6 }} />
    {t >= 4 && <Mark s={150} style={{ left: 330, top: 440, transform: `scale(${r(t, 4, 8, 'backOut')})` }} />}
    <div style={{ position: 'absolute', left: 900 + r(t, 8, 20) * 200, top: 360 - r(t, 8, 20) * 80, transform: `rotate(${-8 + r(t, 8, 20) * 8}deg)` }}><Envelope label="YAZILI TALEP" style={{ position: 'relative' }} /></div>
    <Sfx at={8} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const NoCall: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Phone style={{ left: 1180, top: 220, transform: `scale(0.85) rotate(${Math.sin(t / 2) * 4}deg)` }}><Center><div style={{ textAlign: 'center' }}><div style={{ width: 150, height: 150, margin: '0 auto', borderRadius: 99, background: C.teal, display: 'grid', placeItems: 'center' }}><svg width="80" height="80" viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z" fill="#fff" /></svg></div><div style={{ marginTop: 20, fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.fg }}>Banka arıyor…</div></div></Center></Phone>
    {t >= 6 && <Mark s={200} style={{ left: 1270, top: 480, transform: `scale(${r(t, 6, 8, 'backOut')})` }} />}
    <Slam at={2} text="TELEFONDA İKNA YOK" size={100} color={C.red} style={{ left: 170, top: 420, width: 900, whiteSpace: 'normal' }} />
  </AbsoluteFill>; };
const Channels: React.FC = () => { const { t, T } = useShot(); const p = T('Poliçe'); const e = T('e-posta'); const y = T('yazılı');
  return <AbsoluteFill>
    <Phone head="Sigorta Şirketi" style={{ left: 260, top: 180, transform: `scale(${0.9 * (0.7 + 0.3 * r(t, 0, 8))})` }}>
      {t >= p && <div style={{ margin: 24, padding: '22px 20px', borderRadius: 16, background: '#FDE8EA', border: `3px solid ${C.edv}`, fontFamily: F.u, fontWeight: 800, fontSize: 28, color: C.ink, transform: `scale(${r(t, p, 8, 'backOut')})` }}>Poliçe İşlemleri</div>}
    </Phone>
    <div style={{ position: 'absolute', left: 720, top: 440, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.dim, opacity: r(t, e - 8, 6) }}>veya</div>
    {t >= e && <div style={{ position: 'absolute', left: 980, top: 340, transform: `scale(${r(t, e, 8, 'backOut')})` }}><Envelope label="RESMİ E-POSTA" style={{ position: 'relative' }} /></div>}
    <Slam at={y} text="YAZILI BAŞVURU" size={100} color={C.hi} style={{ left: 980, top: 140 }} />
  </AbsoluteFill>; };
const Letter: React.FC = () => { const { t, T } = useShot(); const a = T('T.C.'), b = T('poliçe'), c = T('30'), d = T('iptalini'), e = T('IBAN'), g = T('gönder');
  const lines: Array<[string, number]> = [['T.C. Kimlik No: •••••••••••', a], ['Poliçe No: HS-•••••• (temsilî)', b], ['30 gün cayma / erken iptal hakkım kapsamında', c], ['poliçenin iptalini ve', d], ['prim bedelinin kendi adıma kayıtlı IBAN’a iadesini talep ederim.', e]];
  const fly = r(t, g + 4, 12, 'cubicIn');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 260, top: 110, transform: `translate(${fly * 300}px, ${-fly * 60}px) scale(${1 - fly * 0.6})`, opacity: 1 - fly }}>
      <Win w={1280} h={760} style={{ position: 'relative' }}>
        <div style={{ padding: '24px 44px', borderBottom: '2px solid #E3E7EF', fontFamily: F.u, fontSize: 28, color: C.dim }}>Kime: <b style={{ color: C.fg }}>müşteri hizmetleri (sigorta şirketi)</b> · Konu: <b style={{ color: C.fg }}>Poliçe iptali ve prim iadesi</b></div>
        <div style={{ padding: '20px 44px' }}>{lines.map(([txt, at], i) => <div key={i} style={{ marginTop: 18, fontFamily: F.u, fontWeight: 600, fontSize: 36, lineHeight: 1.25, color: C.fg }}>{typed(txt, t, at, at + 18)}</div>)}</div>
        <div style={{ position: 'absolute', right: 44, bottom: 40, padding: '18px 44px', borderRadius: 14, background: t >= g ? '#8E0B16' : C.blue, fontFamily: F.u, fontWeight: 800, fontSize: 34, color: '#fff' }}>Gönder ➤</div>
      </Win>
    </div>
    {t >= g + 16 && <Slam at={g + 16} text="GÖNDERİLDİ" size={140} color={C.green} style={{ left: 600, top: 440 }} rot={-4} />}
    <Sfx at={g} name="click" volume={0.35} /><Sfx at={g + 4} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const BankThreat: React.FC = () => { const { t, T } = useShot(); const s = T('sözleşmeni');
  return <AbsoluteFill>
    <Building label="BANKA" style={{ left: 140, top: 420, transform: 'scale(0.8)', transformOrigin: '0 0' }} />
    <Pop at={0} style={{ left: 300, top: 160 }}><Bubble text="“İptal edersen kredi faizin artar.”" w={760} /></Pop>
    {t >= s && <div style={{ position: 'absolute', left: 1120, top: 260, transform: `scale(${r(t, s, 8, 'backOut')}) rotate(4deg)` }}><Doc title="KREDİ SÖZLEŞMESİ" style={{ position: 'relative' }} /></div>}
    {t >= s + 6 && <svg width="220" height="220" viewBox="0 0 220 220" style={{ position: 'absolute', left: 1320, top: 520, transform: `translate(${Math.sin(t / 6) * 30}px, ${Math.cos(t / 7) * 20}px)` }}><circle cx="90" cy="90" r="66" fill="rgba(47,107,255,0.12)" stroke={C.fg} strokeWidth="16" /><path d="M140 140 L200 200" stroke={C.fg} strokeWidth="22" strokeLinecap="round" /></svg>}
    <Slam at={s} text="SÖZLEŞMEYİ KONTROL ET" size={80} color={C.hi} style={{ left: 170, top: 860 }} />
  </AbsoluteFill>; };
const ClauseCheck: React.FC = () => { const { t, T } = useShot(); const y = T('yazmıyorsa'); const d = T('değiştiremezler');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 260, top: 160, width: 1300, padding: '40px 50px', borderRadius: 24, background: C.white, boxShadow: '0 24px 60px rgba(15,23,42,0.18)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.fg }}>Kredi sözleşmesi · faiz maddesi</div>
      {[0, 1].map((i) => <div key={i} style={{ marginTop: 20, height: 14, width: `${88 - i * 20}%`, borderRadius: 7, background: '#D5DBE7' }} />)}
      <div style={{ marginTop: 30, padding: '20px 26px', borderRadius: 16, background: t >= y ? '#FDE2E4' : '#F3F5FA', fontFamily: F.u, fontWeight: 700, fontSize: 38, color: C.fg }}>Sigortalı / sigortasız faiz farkı: <b style={{ color: t >= y ? C.red : C.dim }}>{t >= y ? 'YAZMIYOR' : '…'}</b></div>
    </div>
    {t >= d && <div style={{ position: 'absolute', left: 520, top: 640, border: `12px solid ${C.green}`, borderRadius: 16, padding: '10px 34px', fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.green, background: 'rgba(255,255,255,0.9)', transform: `rotate(-5deg) scale(${0.6 + 0.4 * r(t, d, 6)})` }}>FAİZ DEĞİŞTİRİLEMEZ</div>}
    <Sfx at={y} name="alert" volume={0.3} /><Sfx at={d} name="stamp" volume={0.35} />
  </AbsoluteFill>; };
const CheaperPolicy: React.FC = () => { const { t, T } = useShot(); const i = T('iptal'); const u = T('ucuza'); const tm = T('teminatlı'); const dm = T('dain-i');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 140, top: 260, opacity: 1 - r(t, i, 8) * 0.6 }}><Policy price="PAHALI" style={{ position: 'relative', transform: 'scale(0.8)' }} /></div>
    {t >= i && <Mark s={140} style={{ left: 260, top: 420, transform: `scale(${r(t, i, 8, 'backOut')})` }} />}
    {t >= T('dışarıdaki') && <div style={{ position: 'absolute', left: 700, top: 260, transform: `scale(${0.8 * r(t, T('dışarıdaki'), 8, 'backOut')})`, transformOrigin: '0 0' }}><Policy style={{ position: 'relative' }} /><Tag text="ACENTE" bg={C.blue} style={{ left: 20, top: -70 }} /></div>}
    {t >= u && <Tag text="ÇOK DAHA UCUZ" bg={C.green} style={{ left: 760, top: 720, transform: `scale(${r(t, u, 8, 'backOut')})` }} />}
    {t >= tm && <div style={{ position: 'absolute', left: 1080, top: 280, transform: `scale(${0.6 * r(t, tm, 8, 'backOut')})`, transformOrigin: '0 0' }}><Shield /></div>}
    {t >= dm && <div style={{ position: 'absolute', left: 1180, top: 520, padding: '18px 28px', borderRadius: 16, background: C.white, boxShadow: '0 24px 60px rgba(15,23,42,0.18)', fontFamily: F.d, fontWeight: 900, fontSize: 34, color: C.fg, transform: `scale(${r(t, dm, 8, 'backOut')})` }}>DAİN-İ MÜRTEHİN ŞERHİ → BANKA</div>}
  </AbsoluteFill>; };
const Collect: React.FC = () => { const { t, T } = useShot(); const a = T('ama'); const k = T('tek kartta');
  return <AbsoluteFill>
    {[0, 1, 2, 3].map((i) => { const p = r(t, a + i * 2, 12, 'cubicInOut'); return <div key={i} style={{ position: 'absolute', left: 160 + i * 150 + p * (900 - 160 - i * 150), top: 300 + (i % 2) * 80 + p * (420 - 300 - (i % 2) * 80), width: 260, height: 180, borderRadius: 18, background: C.panel2, opacity: 1 - p * 0.9, transform: `rotate(${(i - 1.5) * 8 * (1 - p)}deg) scale(${1 - p * 0.5})`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 30, color: C.dim }}>{['SÜRE', 'POLİÇE', 'TALEP', 'BLÖF'][i]}</div>; })}
    <Slam at={T('asıl')} text="ASIL FARK" size={130} color={C.hi} style={{ left: 170, top: 110 }} />
    {t >= k && <div style={{ position: 'absolute', left: 820, top: 330, width: 640, height: 440, borderRadius: 28, background: C.white, padding: 44, boxShadow: '0 30px 80px rgba(15,23,42,0.2)', transform: `scale(${r(t, k, 10, 'backOut')})` }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 50, color: C.ink }}>TEK KART</div>{[0, 1, 2, 3].map((i) => <div key={i} style={{ marginTop: 26, display: 'flex', gap: 18, alignItems: 'center' }}><div style={{ width: 40, height: 40, borderRadius: 10, background: C.teal }} /><div style={{ height: 16, width: 380 - i * 50, borderRadius: 8, background: '#D5D9E2' }} /></div>)}
    </div>}
    <Sfx at={k} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const RejectTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="BİNLERCE LİRA" size={140} color={C.red} style={{ left: 140, top: 110 }} />
    <Pop at={8} style={{ left: 160, top: 380 }}><div style={{ width: 760, padding: '30px 36px', borderRadius: 24, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 52, color: C.red }}>Talebin reddedilirse?</div></Pop>
    <Pop at={14} style={{ left: 1040, top: 300 }}><div style={{ position: 'relative', width: 540, height: 480, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', transform: `rotate(${Math.sin(t / 12) * 2}deg)` }}>
      <div style={{ position: 'absolute', top: 50, fontFamily: F.d, fontWeight: 900, fontSize: 86, color: C.hi }}>B PLANI</div>
      <div style={{ position: 'relative', width: 200, height: 240, marginTop: 90 }}><Lock /></div>
    </div></Pop>
  </AbsoluteFill>; };
const Rejected: React.FC = () => { const { t, T } = useShot(); const f = T('15'); const rd = T('reddederse'); const z = T('zorla'); const d = Math.round(15 * r(t, f, 16));
  return <AbsoluteFill>
    {t >= f && <div style={{ position: 'absolute', left: 200, top: 260 }}><Calendar month="İŞ GÜNÜ" day={String(d)} style={{ position: 'relative' }} /></div>}
    {t >= rd && <div style={{ position: 'absolute', left: 300, top: 420, border: `14px solid ${C.red}`, borderRadius: 16, padding: '6px 30px', fontFamily: F.d, fontWeight: 900, fontSize: 120, color: C.red, background: 'rgba(255,255,255,0.9)', transform: `rotate(-12deg) scale(${0.6 + 0.4 * r(t, rd, 6)})` }}>RET</div>}
    <Slam at={z} text="ZORLA NASIL ALACAKSIN?" size={90} color={C.hi} style={{ left: 760, top: 420 }} />
    <Sfx at={rd} name="stamp" volume={0.35} />
  </AbsoluteFill>; };
const Evidence: React.FC = () => { const { t, T } = useShot(); const y = T('yazılı'); const p = T('poliçe');
  return <AbsoluteFill>
    <Slam at={T('15')} text="15 İŞ GÜNÜ GEÇTİ" size={100} color={C.red} style={{ left: 170, top: 110 }} />
    <Pop at={y} style={{ left: 380, top: 320 }}><Doc title="YAZILI İPTAL TALEBİ" style={{ position: 'relative' }} /></Pop>
    <Pop at={p} style={{ left: 820, top: 340 }}><Policy style={{ position: 'relative', transform: 'scale(0.85)' }} /></Pop>
    <Slam at={p + 8} text="KANITLARIN HAZIR" size={80} color={C.green} style={{ left: 1240, top: 520 }} />
  </AbsoluteFill>; };
const Routes: React.FC = () => { const { t, T } = useShot(); const b = T('BDDK'); const s = T('sigortatahkim'); const k = T('kuruşu');
  return <AbsoluteFill>
    <Pop at={b} style={{ left: 160, top: 300 }}><div style={{ position: 'relative', width: 520, height: 420 }}><Building label="BDDK" style={{ left: 0, top: 0, transform: 'scale(0.9)', transformOrigin: '0 0' }} /><div style={{ position: 'absolute', left: 30, top: 380, fontFamily: F.u, fontWeight: 800, fontSize: 32, color: C.fg }}>e-Devlet · e-Şikayet</div></div></Pop>
    <Pop at={s} style={{ left: 760, top: 300 }}><div style={{ position: 'relative', width: 520, height: 420 }}><Building label="TAHKİM" color="#6B3FD1" style={{ left: 0, top: 0, transform: 'scale(0.9)', transformOrigin: '0 0' }} /><div style={{ position: 'absolute', left: 0, top: 380, fontFamily: F.u, fontWeight: 800, fontSize: 32, color: C.fg }}>sigortatahkim.org · Komisyon</div></div></Pop>
    <CoinFlow t={t} at={k - 6} from={[700, 360]} to={[1500, 600]} n={10} arc={180} every={1.1} />
    {t >= k && <div style={{ position: 'absolute', left: 1360, top: 480, transform: `scale(${0.55 * r(t, k, 8, 'backOut')})`, transformOrigin: '0 0' }}><BankCard glow /></div>}
    <Slam at={k} text="KURUŞU KURUŞUNA" size={90} color={C.green} style={{ left: 170, top: 110 }} />
    <Sfx at={k} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const Calendar2: React.FC = () => { const { t, T } = useShot(); const f = T('15'); const rt = T('ret'); const b = T('bağlayıcı');
  const step = (x: number, at: number, big: string, small: string, color: string) => t >= at ? <div style={{ position: 'absolute', left: x, top: 330, width: 460, padding: '30px 34px', borderRadius: 24, background: C.white, borderTop: `12px solid ${color}`, boxShadow: '0 24px 60px rgba(15,23,42,0.16)', transform: `scale(${r(t, at, 8, 'backOut')})` }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 60, lineHeight: 1, color }}>{big}</div><div style={{ marginTop: 14, fontFamily: F.u, fontWeight: 700, fontSize: 32, color: C.fg }}>{small}</div></div> : null;
  return <AbsoluteFill>
    <Slam at={0} text="SÜREÇ TAKVİMİ NET" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    {step(170, f, '15 İŞ GÜNÜ', 'Prim iadesi hesabına yatar', C.green)}
    {step(700, rt, '2–4 AY', 'Ret gelirse: Sigorta Tahkim (ortalama)', C.purple)}
    {step(1230, b, 'BAĞLAYICI', 'Kararla sonuçlanır', C.edv)}
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const a = T('ama'); const bs = T('BES'); const sg = T('SGK'); const h = T('haberin');
  return <AbsoluteFill>
    {t < a && <div style={{ position: 'absolute', left: 300, top: 320, transform: `scale(${r(t, 0, 10, 'backOut')})` }}><Shield s={1.2} style={{ position: 'relative' }} /></div>}
    {t < a && <Slam at={2} text="SİGORTA PARAN KURTULDU" size={90} color={C.green} style={{ left: 640, top: 420 }} />}
    {t >= bs && <Tag text="OTOMATİK BES" bg={C.purple} style={{ left: 300, top: 360, transform: `scale(${r(t, bs, 8, 'backOut')})` }} />}
    {t >= sg && <Tag text="SGK ŞAHIS ÖDEMELERİ" bg={C.edv} style={{ left: 760, top: 360, transform: `scale(${r(t, sg, 8, 'backOut')})` }} />}
    <Slam at={h} text="HABERİN OLMADAN BEKLİYOR" size={90} color={C.hi} style={{ left: 170, top: 600 }} />
    <Sfx at={h} name="alert" volume={0.3} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş ──
  { at: 'Kredi çekerken', C: LoanPolicy, sfx: 'impact', shake: true, host: [{ g: 'point', e: 'saskin' }] },
  { at: 'bankanın zorunlu', C: NotMandatory, uses: ['değil'], host: [{ g: 'stop', e: 'ciddi' }, { at: 'değil', g: 'thumbs', e: 'mutlu' }] },
  { at: 'sigortacılık', C: Law, host: [{ g: 'explain', e: 'mutlu' }] },
  { at: 'şubeye bile', C: NoBranch, host: [{ g: 'stop', e: 'normal' }] },
  { at: 'iptal edip', C: TearBack, sfx: 'cash', uses: ['paranı'], host: [{ g: 'celebrate', e: 'mutlu' }] },
  { at: 'Fakat', C: BanksSayNo, sfx: 'impact', shake: true, host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'faiz artışı blöfüyle', C: Bluff, host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'O blöfü', C: Break, sfx: 'riser', uses: ['bozacağını', 'paranı'], host: [{ g: 'slam', e: 'ciddi' }, { at: 'paranı', g: 'thumbs', e: 'goz-kirp' }] },
  // ── 30 gün cayma ──
  chapter('Başlangıçta', { kicker: 'Başlangıçta', title: '30 gün cayma hakkını kontrol et', titleAt: '30' }),
  { at: 'Krediyi çektiğin', C: ThirtyDays, uses: ['ilk 30', 'iptal'], host: [{ g: 'explain' }] },
  { at: 'tek kuruş', C: FullRefund, sfx: 'cash', uses: ['yüzde', 'hesabına'], host: [{ g: 'celebrate', e: 'mutlu' }] },
  { at: 'Otuz günü', C: ProRata, uses: ['kalan', 'gün bazlı'], host: [{ g: 'stop', e: 'normal' }, { at: 'gün bazlı', g: 'thumbs', e: 'mutlu' }] },
  // ── poliçe bilgisi ──
  chapter('Devamında', { kicker: 'Devamında', title: 'Poliçe numaranı ve şirketi tespit et', titleAt: 'poliçe' }),
  search('e-Devlet’e gir', { query: 'Hayat Sigortası Poliçe Sorgulama', type: 'Hayat', typeEnd: 'yaz', result: { title: 'Hayat Sigortası Poliçe Sorgulama', org: 'Sigorta Bilgi ve Gözetim Merkezi', at: 'Bilgi' }, click: 'aç' }),
  table('Aktif poliçenin', {
    title: 'Hayat Sigortası Poliçelerim', columns: ['Poliçe No', 'Başlangıç', 'Sigorta şirketi', 'Durum'], widths: [22, 20, 38, 20],
    rows: [{ cells: ['HS-••••••', '12.03.2025', 'Örnek Hayat Sigorta A.Ş.', { pill: 'Aktif', tone: 'ok' }], at: 'Aktif' }],
    cols: [{ col: 0, at: 'numarasını' }, { col: 1, at: 'başlangıç' }, { col: 2, at: 'şirketinin' }],
    focus: { row: 0, at: 'üzerine' }, slam: { text: 'NOT ET', at: 'not' },
  }),
  { at: 'Banka temsilcisi', C: RepAnswer, caption: false, uses: ['net cevap', '6502', 'alın'], host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }, { at: 'alın', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Şimdi şubeye', C: Written, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  // ── yazılı talep ──
  chapter('Bundan sonra', { kicker: 'Bundan sonra', title: 'Yazılı iptal ve iade talebi gönder', titleAt: 'yazılı' }),
  { at: 'Bankayı arayıp', C: NoCall, host: [{ g: 'stop', e: 'ciddi' }] },
  { at: 'Doğrudan ilgili', C: Channels, uses: ['Poliçe', 'e-posta', 'yazılı'], host: [{ g: 'explain' }] },
  { at: 'Metne', C: Letter, uses: ['T.C.', 'poliçe', '30', 'iptalini', 'IBAN', 'gönder'], host: [{ g: 'point' }, { at: 'gönder', g: 'thumbs', e: 'mutlu' }] },
  ask('Senin bankan', { question: 'Bankan da kredi hayat sigortasını iptal etmek isteyince “faiz artar” blöfü yaptı mı?', hintAt: 'aşağıya' }),
  // ── faiz blöfü ──
  chapter('Unutmaman gereken', { kicker: 'Unutmaman gereken nokta', title: 'Faiz artışı blöfüne karşı önlem al', titleAt: 'bankanın', tone: 'red' }),
  { at: 'Banka iptal edersen', C: BankThreat, uses: ['sözleşmeni'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'sözleşmeni', g: 'point', e: 'normal' }] },
  { at: 'sözleşmede', C: ClauseCheck, uses: ['yazmıyorsa', 'değiştiremezler'], host: [{ g: 'think' }, { at: 'değiştiremezler', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Açıkça yazıyorsa', C: CheaperPolicy, uses: ['iptal', 'ucuza', 'teminatlı', 'dain-i', 'dışarıdaki'], host: [{ g: 'explain' }, { at: 'ucuza', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Çoğu rehber', C: Collect, uses: ['ama', 'tek kartta', 'asıl'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Süreleri ve', {
    title: 'KREDİ SİGORTASI İADE KARTI',
    items: [
      { text: '30 gün içinde: %100 iade', at: 'Süreleri' },
      { text: 'e-Devlet: poliçe no + şirket', at: 'başvuru' },
      { text: 'Yazılı talep (uygulama / e-posta)', at: 'sırasını' },
      { text: 'Faiz blöfü: sözleşmeyi kontrol et', at: 'kaçırmamak' },
      { text: '15 iş günü → BDDK / Tahkim', at: 'kredi' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'B PLANI',
  }),
  midCta('Tek bir hak', { at: 'abone', next: 'B PLANI', Teaser: RejectTeaser }),
  { at: 'Peki sigorta', C: Rejected, uses: ['15', 'reddederse', 'zorla'], host: [{ g: 'think', e: 'saskin' }, { at: 'zorla', g: 'shrug', e: 'suphe' }] },
  // ── B planı ──
  chapter('Devreye giren', { kicker: 'Devreye giren', title: 'B planı', titleAt: 'B' }),
  { at: 'Sigorta şirketi veya banka 15', C: Evidence, uses: ['15', 'yazılı', 'poliçe'], host: [{ g: 'explain', e: 'ciddi' }] },
  { at: 'e-Devlet üzerinden', C: Routes, uses: ['BDDK', 'sigortatahkim', 'kuruşu'], host: [{ g: 'point' }, { at: 'kuruşu', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Calendar2, uses: ['15', 'ret', 'bağlayıcı'], host: [{ g: 'explain' }, { at: 'bağlayıcı', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Kredi hayat sigortası paranı', C: Bridge, uses: ['ama', 'BES', 'SGK', 'haberin'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'ama', g: 'point', e: 'saskin' }] },
];
