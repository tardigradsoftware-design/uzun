/** VID_009 · Yasal kira artışı ve tahliye tuzağı — videoya özel çekimler; her çekim seslendirmedeki ifadeyle başlar. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, Bubble, C, Center, Coin, CoinFlow, Doc, F, House, Lock, Mark, Person, Phone, Pop, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, typed } from '../../tempo/kits';
import { Stamp } from '../../tempo/props';

export const META: TempoMeta = {
  id: 'VID_009',
  title: 'Yasal Kira Artış Oranı Nasıl Hesaplanır? Ev Sahibi Yüksek Zam İsterse Kiracı Ne Yapmalı?',
  category: 'Kira hukuku · Kiracı hakları',
  speed: { hookEnd: 'baştan bozalım', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'KİRACI', lines: [{ text: '2 KAT ZAM?' }, { text: 'YASAL TAVAN', tone: 'gold' }, { text: 'TAHLİYE TUZAĞI', tone: 'red' }], badge: 'TBK 344' },
  endAt: 'Ekrandaki videoda',
  brand: 'flat',
};

/* ── bu videoya özel çizimler ── */
const Key: React.FC<{ s?: number; style?: React.CSSProperties; color?: string }> = ({ s = 1, style, color = C.gold }) => (
  <svg width={240 * s} height={110 * s} viewBox="0 0 240 110" style={{ position: 'absolute', ...style }}><circle cx="50" cy="55" r="42" fill="none" stroke={color} strokeWidth="18" /><rect x="88" y="46" width="146" height="18" rx="8" fill={color} /><rect x="190" y="60" width="16" height="34" rx="4" fill={color} /><rect x="214" y="60" width="16" height="26" rx="4" fill={color} /></svg>
);
const Sign: React.FC<{ price: string; style?: React.CSSProperties }> = ({ price, style }) => (
  <div style={{ position: 'absolute', width: 300, ...style }}>
    <div style={{ padding: '18px 0', borderRadius: 14, background: C.red, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#fff' }}>KİRALIK</div>
    <div style={{ padding: '12px 0', borderRadius: '0 0 14px 14px', background: '#fff', textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink, boxShadow: '0 10px 30px rgba(15,23,42,0.15)' }}>{price}</div>
    <div style={{ margin: '0 auto', width: 14, height: 120, background: '#8A93AD' }} />
  </div>
);

/* ════════ GİRİŞ (1.3x) ════════ */
const Renewal: React.FC = () => { const { t } = useShot(); const c = r(t, 4, 10, 'cubicOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 600, top: 220, width: 720, height: 560, borderRadius: 28, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.2)', overflow: 'hidden', transform: `scale(${0.7 + 0.3 * r(t, 0, 8, 'backOut')})` }}>
      <div style={{ height: 110, background: C.red, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 56, color: '#fff' }}>KASIM</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 10, padding: 30 }}>{Array.from({ length: 28 }, (_, i) => <div key={i} style={{ position: 'relative', height: 70, borderRadius: 10, background: '#F6F7FB', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 30, color: C.ink }}>{i + 1}{i === 0 && <svg width="110" height="110" viewBox="0 0 100 100" style={{ position: 'absolute', left: -20, top: -20 }}><circle cx="50" cy="50" r="42" fill="none" stroke={C.red} strokeWidth="7" strokeDasharray="264" strokeDashoffset={264 * (1 - c)} /></svg>}</div>)}</div>
    </div>
    <Key s={1.2} style={{ left: 1340, top: 200, transform: `rotate(${-20 + Math.sin(t / 4) * 8}deg)` }} />
    <Sfx at={4} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const Listings: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Person s={1.4} color="#5E6A94" style={{ left: 200, top: 520 }} />
    {[['45.000 TL', 560], ['48.000 TL', 920], ['50.000 TL', 1280]].map(([p, x], i) => <Sign key={p} price={`${p}`} style={{ left: x as number, top: 300, transform: `scale(${r(t, 2 + i * 3, 8, 'backOut')})`, transformOrigin: '50% 100%' }} />)}
    <div style={{ position: 'absolute', left: 1280, top: 610, fontFamily: F.u, fontWeight: 700, fontSize: 24, color: C.dim }}>temsilî ilanlar</div>
    {[0, 1, 2].map((i) => <Sfx key={i} at={2 + i * 3} name="pop" volume={0.25} />)}
  </AbsoluteFill>; };
const Double: React.FC = () => { const { t } = useShot(); const g = r(t, 2, 12, 'backOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 520, top: 860 - 220, width: 260, height: 220, borderRadius: '18px 18px 0 0', background: C.teal }} />
    <div style={{ position: 'absolute', left: 520, top: 870, width: 260, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 36, color: C.ink }}>YASAL</div>
    <div style={{ position: 'absolute', left: 900, top: 860 - 440 * g, width: 260, height: 440 * g, borderRadius: '18px 18px 0 0', background: C.red }} />
    <div style={{ position: 'absolute', left: 900, top: 870, width: 260, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 36, color: C.ink }}>İSTENEN</div>
    <Slam at={4} text="2 KATI ZAM" size={140} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={2} name="riser" volume={0.3} />
  </AbsoluteFill>; };
const LawLine: React.FC = () => { const { t } = useShot(); const line = r(t, 6, 10, 'cubicOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 200, top: 240, width: 480, height: 600, borderRadius: 24, background: '#1F3FA8', transform: `scale(${0.6 + 0.4 * r(t, 0, 8, 'backOut')})`, display: 'grid', placeItems: 'center', boxShadow: '0 30px 80px rgba(15,23,42,0.25)' }}><div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, color: '#fff' }}><div style={{ fontSize: 56 }}>BORÇLAR KANUNU</div><div style={{ fontSize: 180, color: C.gold }}>344</div></div></div>
    <div style={{ position: 'absolute', left: 780, top: 460, width: 940 * line, height: 18, borderRadius: 9, background: C.red }} />
    <div style={{ position: 'absolute', left: 780, top: 380, fontFamily: F.d, fontWeight: 900, fontSize: 64, color: C.red, opacity: line }}>SINIR ÇİZGİSİ</div>
    <Sfx at={0} name="impact" volume={0.4} /><Sfx at={6} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const Default: React.FC = () => { const { t } = useShot(); const fall = r(t, 4, 12, 'cubicIn');
  return <AbsoluteFill>
    <svg width="700" height="200" viewBox="0 0 700 200" style={{ position: 'absolute', left: 610, top: 700 }}><ellipse cx="350" cy="80" rx="320" ry="70" fill="#2A3352" /></svg>
    <Person s={1.4} style={{ left: 880, top: 400 + fall * 300, opacity: 1 - fall * 0.8, transform: `scale(${1 - fall * 0.5}) rotate(${fall * 30}deg)` }} />
    <Slam at={2} text="TEMERRÜT TUZAĞI" size={120} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={4} name="whoosh" volume={0.35} />
  </AbsoluteFill>; };
const AccountClosed: React.FC = () => { const { t } = useShot(); const lock = r(t, 3, 8, 'backOut');
  return <AbsoluteFill>
    <Win w={900} h={480} style={{ left: 300, top: 260 }}>
      <div style={{ height: 76, background: '#2A3352', display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>Ev sahibinin hesabı</div>
      <div style={{ margin: 40, fontFamily: F.m, fontSize: 40, color: C.fg }}>TR•• •••• •••• ••••</div>
      <div style={{ margin: '0 40px', padding: 22, borderRadius: 14, background: t >= 3 ? '#FDE2E4' : '#DDF6EE', fontFamily: F.d, fontWeight: 900, fontSize: 48, color: t >= 3 ? C.red : C.green }}>{t >= 3 ? 'HESAP KAPALI' : 'AKTİF'}</div>
    </Win>
    <div style={{ position: 'absolute', left: 1300, top: 300, transform: `scale(${lock})` }}><Lock s={1.2} style={{ position: 'relative' }} /></div>
    <Sfx at={3} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const EvictionTrap: React.FC = () => { const { t, T } = useShot(); const b = T('bozalım'); const brk = r(t, b, 10, 'expoOut');
  return <AbsoluteFill>
    <House style={{ left: 700, top: 260 }}><div style={{ position: 'absolute', left: 130, top: 80, width: 100, height: 170, background: '#2A3352', borderRadius: '10px 10px 0 0' }} /></House>
    <div style={{ position: 'absolute', left: 860, top: 380, padding: '12px 20px', borderRadius: 10, background: '#fff', border: `5px solid ${C.red}`, fontFamily: F.d, fontWeight: 900, fontSize: 36, color: C.red, transform: `rotate(${-6 + brk * 50}deg) translateY(${brk * 300}px)`, opacity: 1 - brk }}>TAHLİYE</div>
    <Slam at={b} text="TUZAĞI BOZALIM" size={130} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={b} name="stamp" volume={0.45} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const TufeAvg: React.FC = () => { const { t, T } = useShot(); const ti = T('TÜİK’in'); const o = T('ortalamasına'); const vals = [62, 58, 66, 60, 55, 70, 64, 59, 61, 57, 63, 65]; const avg = r(t, o, 12, 'cubicOut');
  return <AbsoluteFill>
    {t >= ti && <div style={{ position: 'absolute', left: 170, top: 140, padding: '10px 26px', borderRadius: 12, background: C.blue, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#fff', transform: `scale(${r(t, ti, 8, 'backOut')})` }}>TÜİK · 12 AY</div>}
    {vals.map((v, i) => <div key={i} style={{ position: 'absolute', left: 200 + i * 120, top: 820 - v * 6 * r(t, ti + i, 8, 'backOut'), width: 90, height: v * 6 * r(t, ti + i, 8, 'backOut'), borderRadius: '12px 12px 0 0', background: C.panel2 }} />)}
    {t >= o && <div style={{ position: 'absolute', left: 180, top: 820 - 61.7 * 6, width: 1480 * avg, height: 10, borderRadius: 5, background: C.hi }} />}
    {t >= o && <div style={{ position: 'absolute', left: 1200, top: 820 - 61.7 * 6 - 90, fontFamily: F.d, fontWeight: 900, fontSize: 52, color: C.hi, opacity: avg }}>ORTALAMA</div>}
    <Sfx at={o} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const Ceiling: React.FC = () => { const { t, T } = useShot(); const s = T('sabit'); const y = T('yasal tavan'); const k = T('tek kuruş'); const up = r(t, y - 2, 12, 'cubicOut'); const bounce = t >= k ? Math.abs(Math.sin((t - k) / 3)) * 30 * Math.max(0, 1 - (t - k) / 30) : 0;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 240 }}><Doc title="KİRA SÖZLEŞMESİ" style={{ position: 'relative' }} /></div>
    {t >= s && <div style={{ position: 'absolute', left: 170, top: 690, padding: '10px 20px', borderRadius: 12, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.red }}>Sabit yüksek oran</div>}
    {t >= y && <svg width="360" height="80" style={{ position: 'absolute', left: 170, top: 685 }}><path d="M10 40 L330 40" stroke={C.ink} strokeWidth="10" strokeLinecap="round" /></svg>}
    <div style={{ position: 'absolute', left: 760, top: 300, width: 900, height: 24, borderRadius: 12, background: C.hi }} />
    <div style={{ position: 'absolute', left: 760, top: 220, fontFamily: F.d, fontWeight: 900, fontSize: 56, color: C.hi }}>TÜFE TAVANI</div>
    <div style={{ position: 'absolute', left: 1080, top: 330 + (1 - up) * 400 + bounce, width: 220, height: 500 - (1 - up) * 400 - bounce, borderRadius: '20px 20px 0 0', background: C.teal }} />
    <Slam at={k} text="TEK KURUŞ FAZLA YOK" size={90} color={C.red} style={{ left: 170, top: 860 }} />
    <Sfx at={k} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const FiveYears: React.FC = () => { const { t, T } = useShot(); const b = T('beşinci'); const e = T('tahliye edemez');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 620, display: 'flex', gap: 20 }}>{[1, 2, 3, 4, 5].map((y) => <div key={y} style={{ width: 160, height: 120, borderRadius: 18, display: 'grid', placeItems: 'center', background: t >= b + y * 2 ? C.teal : C.panel2, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink, transform: `scale(${r(t, b + y * 2, 6, 'backOut') * 0.3 + 0.7})` }}>{y}. YIL</div>)}</div>
    <House style={{ left: 160, top: 120, transform: 'scale(0.8)', transformOrigin: '0 0' }}><Person s={0.9} style={{ left: 120, top: 40 }} /></House>
    <div style={{ position: 'absolute', left: 1000, top: 200 }}><Shield s={1.4} style={{ position: 'relative' }} /></div>
    {[['TESPİT DAVASI', 0], ['TAHLİYE', 1]].map(([l, i]) => { const a = (i ? e : b + 8); if (t < a) return null; const p = r(t, a, 14, 'cubicOut'); return <div key={l as string} style={{ position: 'absolute', left: 1500 - p * 120 + (p > 0.6 ? (p - 0.6) * 300 : 0), top: 260 + (i as number) * 170 - (p > 0.6 ? (p - 0.6) * 200 : 0), padding: '14px 24px', borderRadius: 12, background: '#fff', border: `5px solid ${C.red}`, fontFamily: F.d, fontWeight: 900, fontSize: 34, color: C.red, transform: `rotate(${p > 0.6 ? (p - 0.6) * 60 : 0}deg)`, opacity: 1 - Math.max(0, p - 0.7) * 3 }}>{l}</div>; })}
    <Sfx at={b + 8} name="impact" volume={0.3} /><Sfx at={e} name="impact" volume={0.35} />
  </AbsoluteFill>; };
const Ultimatum: React.FC = () => { const { t, T } = useShot(); const n = T('net cevap'); const tb = T('Türk Borçlar Kanunu kapsamındaki'); const e = T('yatırıyorum'); const ans = 'Türk Borçlar Kanunu kapsamındaki yasal TÜFE tavanını gününde banka hesabına yatırıyorum.';
  return <AbsoluteFill>
    <Person s={1} color="#5E6A94" style={{ left: 170, top: 120 }} />
    <Pop at={2} style={{ left: 340, top: 90 }}><Bubble text="“Ya bu rakamı öde ya çık!”" w={700} /></Pop>
    {t >= 6 && <svg width="160" height="120" viewBox="0 0 160 120" style={{ position: 'absolute', left: 1100, top: 120, transform: `translateX(${Math.sin(t / 3) * 14}px)` }}><path d="M10 60 H120 M90 25 L130 60 L90 95" fill="none" stroke={C.red} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" /></svg>}
    {t >= n - 4 && <div style={{ position: 'absolute', left: 260, top: 440, width: 1240, padding: '34px 44px', borderRadius: 24, background: '#fff', borderLeft: `14px solid ${C.green}`, boxShadow: '0 24px 60px rgba(15,23,42,0.18)', transform: `scale(${0.8 + 0.2 * r(t, n - 4, 8)})`, transformOrigin: '0 0' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 14, fontFamily: F.u, fontWeight: 700, fontSize: 46, lineHeight: 1.3, color: C.fg }}>{typed(ans, t, tb, e + 6)}</div>
    </div>}
    <Stamp t={t} at={e} text="YASAL ÖDEME" color={C.green} size={60} style={{ left: 1200, top: 360 }} />
    <Sfx at={e} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const EftShield: React.FC = () => { const { t, T } = useShot(); const m = T('mahkemede');
  return <AbsoluteFill>
    <Building label="MAHKEME" color="#2A3352" style={{ left: 1200, top: 320, transform: `scale(${0.8 * r(t, m, 8, 'backOut')})`, transformOrigin: '50% 100%' }} />
    <div style={{ position: 'absolute', left: 300, top: 260, transform: `scale(${r(t, 2, 10, 'backOut')})` }}><Shield s={1.5} style={{ position: 'relative' }} /></div>
    <div style={{ position: 'absolute', left: 620, top: 380, padding: '20px 30px', borderRadius: 16, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', fontFamily: F.m, fontWeight: 700, fontSize: 32, color: C.fg, transform: `rotate(-4deg) scale(${r(t, 6, 8, 'backOut')})` }}>EFT AÇIKLAMASI ✓</div>
    <Slam at={2} text="SENİ KORUYAN SATIR" size={100} color={C.hi} style={{ left: 170, top: 100 }} />
    <Sfx at={6} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const Calc: React.FC = () => { const { t, T } = useShot(); const c = T('çarpıp'); const g = T('gönder'); const old = 20000, rate = 1.62; const nw = Math.round(old * rate * r(t, c + 4, 14, 'cubicOut'));
  return <AbsoluteFill>
    <Phone head="Ev sahibi arıyor" style={{ left: 170, top: 150, transform: `scale(0.8) rotate(${t < c ? Math.sin(t * 2.4) * 3 : 0}deg)`, transformOrigin: '0 0' }}>
      <div style={{ margin: 22, padding: 22, borderRadius: 16, background: '#FDE2E4', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: C.red }}>“Bu rakamı kabul etmiyorum!”</div>
    </Phone>
    <div style={{ position: 'absolute', left: 620, top: 200, width: 1060, padding: '40px 50px', borderRadius: 26, background: '#2A3352', fontFamily: F.m, fontWeight: 700, color: '#fff' }}>
      <div style={{ fontSize: 50 }}>Eski kira   {old.toLocaleString('tr-TR')} TL</div>
      {t >= c && <div style={{ marginTop: 20, fontSize: 50, color: C.gold }}>× TÜFE     {rate.toLocaleString('tr-TR')}</div>}
      {t >= c && <div style={{ marginTop: 24, borderTop: '4px dashed #5E6A94', paddingTop: 24, fontSize: 70, color: C.teal }}>= {nw.toLocaleString('tr-TR')} TL</div>}
      <div style={{ marginTop: 10, fontFamily: F.u, fontSize: 22, color: '#AEB8CC' }}>temsilî oran ve tutar</div>
    </div>
    {t >= g && <CoinFlow t={t} at={g} from={[1100, 640]} to={[1500, 860]} n={6} arc={120} />}
    <Slam at={g} text="TAM GÜNÜNDE GÖNDER" size={90} color={C.green} style={{ left: 620, top: 760 }} />
    <Sfx at={c} name="key" volume={0.3} /><Sfx at={g} name="cash" volume={0.3} />
  </AbsoluteFill>; };
const Bounced: React.FC = () => { const { t, T } = useShot(); const k = T('kapatır'); const g = T('geri gönderirse'); const a = T('asla'); const back = r(t, g, 16, 'cubicInOut');
  return <AbsoluteFill>
    <Person s={1.2} style={{ left: 200, top: 520 }} />
    <div style={{ position: 'absolute', left: 1240, top: 300, width: 400, height: 460, borderRadius: 24, background: '#2A3352', display: 'grid', placeItems: 'center' }}><div style={{ position: 'relative', width: 200, height: 240 }}>{t >= k && <Lock style={{ left: 0, top: 0, transform: `scale(${r(t, k, 8, 'backOut')})` }} />}</div></div>
    {t >= g && back < 1 && <Coin s={130} style={{ left: 1180 - back * 840, top: 520 - Math.sin(back * Math.PI) * 220 }} />}
    {t >= a && <Mark s={150} style={{ left: 760, top: 420, transform: `scale(${r(t, a, 8, 'backOut')})` }} />}
    <Slam at={a} text="ÖDEMEDEN BEKLEME" size={100} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={k} name="impact" volume={0.35} /><Sfx at={g} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const TwoRoutes: React.FC = () => { const { t, T } = useShot(); const p = T('PTT'); const s = T('Sulh'); const tv = T('Tevdi'); const m = T('mahkeme hesabına'); const env = r(t, p + 6, 16, 'cubicInOut');
  return <AbsoluteFill>
    <Building label="PTT" color={C.gold} style={{ left: 170, top: 240, transform: `scale(${0.8 * r(t, p, 8, 'backOut')})`, transformOrigin: '0 100%' }} />
    {t >= p + 6 && <div style={{ position: 'absolute', left: 300 + env * 250, top: 700 - env * 40, width: 300, height: 180, borderRadius: 14, background: '#fff', border: '5px solid #2A3352', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 30, color: C.ink, textAlign: 'center' }}>KONUTTA<br />ÖDEMELİ</div>}
    <div style={{ position: 'absolute', left: 900, top: 200, fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.dim, opacity: t >= s ? 1 : 0 }}>YA DA</div>
    {t >= s && <Building label="SULH HUKUK" color="#2A3352" style={{ left: 1180, top: 240, transform: `scale(${0.8 * r(t, s, 8, 'backOut')})`, transformOrigin: '50% 100%' }} />}
    {t >= tv && <div style={{ position: 'absolute', left: 1180, top: 660, padding: '16px 28px', borderRadius: 14, background: C.purple, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#fff', transform: `scale(${r(t, tv, 8, 'backOut')})` }}>TEVDİ MAHALLİ</div>}
    {t >= m && <CoinFlow t={t} at={m} from={[900, 860]} to={[1380, 560]} n={8} arc={160} />}
    <Sfx at={p} name="pop" volume={0.3} /><Sfx at={tv} name="pop" volume={0.3} /><Sfx at={m} name="cash" volume={0.3} />
  </AbsoluteFill>; };
const KeyRing: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta');
  return <AbsoluteFill>
    <svg width="200" height="200" viewBox="0 0 100 100" style={{ position: 'absolute', left: 260, top: 300 }}><circle cx="50" cy="50" r="40" fill="none" stroke="#8A93AD" strokeWidth="8" /></svg>
    {[0, 1, 2, 3, 4].map((i) => <Key key={i} s={0.9} color={['#8A93AD', C.gold, '#5E6A94', C.teal, '#B5BDD0'][i]} style={{ left: 330, top: 420, transformOrigin: '20px 55px', transform: `rotate(${50 + i * 22 + Math.sin(t / 3 + i) * 8}deg)`, opacity: 1 - r(t, k, 8) * 0.7 }} />)}
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 820, top: 120 }} />
    {t >= k && <div style={{ position: 'absolute', left: 820, top: 340, width: 800, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)', transform: `scale(${r(t, k, 10, 'backOut')})`, transformOrigin: '0 0' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>KİRACI KARTI</div>
      {['12 aylık TÜFE tavanı', 'Açıklamalı EFT', 'PTT / Tevdi Mahalli'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 36, opacity: r(t, k + 6 + i * 4, 6) }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
    </div>}
    <Sfx at={k} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const ArmorTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="TAM ZIRH İÇİN?" size={110} color={C.hi} style={{ left: 140, top: 170 }} />
    <div style={{ position: 'absolute', left: 240, top: 380, transform: `rotate(${Math.sin(t / 8) * 4}deg)` }}><Shield s={1.3} style={{ position: 'relative' }} /></div>
    {t >= 12 && <div style={{ position: 'absolute', left: 1040, top: 330, width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', transform: `scale(${r(t, 12, 9, 'backOut')})` }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.hi }}>1 KURAL</div></div>}
  </AbsoluteFill>; };
const ArmorBuild: React.FC = () => { const { t, T } = useShot(); const i = T('iletişimde');
  return <AbsoluteFill>
    <House style={{ left: 700, top: 300 }} />
    {[0, 1, 2, 3].map((k) => { const p = r(t, 2 + k * 3, 10, 'backOut'); const ang = (k / 4) * Math.PI * 2; return <div key={k} style={{ position: 'absolute', left: 960 + Math.cos(ang) * 420 * (1.4 - 0.4 * p) - 70, top: 530 + Math.sin(ang) * 300 * (1.4 - 0.4 * p) - 80, opacity: p }}><Shield s={0.55} style={{ position: 'relative' }} /></div>; })}
    <Slam at={i} text="İLETİŞİM KURALI?" size={100} color={C.hi} style={{ left: 170, top: 100 }} />
    <Sfx at={i} name="riser" volume={0.3} />
  </AbsoluteFill>; };
const Written: React.FC = () => { const { t, T } = useShot(); const y = T('yazılı mesajla'); const b = T('belge altında');
  return <AbsoluteFill>
    <svg width="300" height="300" viewBox="0 0 100 100" style={{ position: 'absolute', left: 200, top: 340 }}><path d="M25 10 Q12 12 12 28 Q14 60 40 80 Q60 92 74 88 Q86 84 86 74 L74 60 Q68 56 62 62 L56 68 Q42 60 32 44 L38 38 Q44 32 40 26 Z" fill="#8A93AD" /><path d="M8 8 L92 92" stroke={C.red} strokeWidth="9" strokeLinecap="round" /></svg>
    {t >= y && <Phone head="Mesajlar" style={{ left: 760, top: 150, transform: `scale(${0.85 * r(t, y, 8, 'backOut')})`, transformOrigin: '0 0' }}>
      <div style={{ margin: '24px 20px 0 70px', padding: 20, borderRadius: '22px 22px 6px 22px', background: '#DDF6EE', fontFamily: F.u, fontWeight: 700, fontSize: 24, lineHeight: 1.35, color: C.fg }}>Yasal 12 aylık TÜFE oranında ödemeye devam ediyorum.</div>
      {t >= b && <div style={{ margin: '14px 20px 0 70px', fontFamily: F.u, fontWeight: 800, fontSize: 22, color: C.green, textAlign: 'right' }}>Kayıtlı ✓✓</div>}
    </Phone>}
    <Stamp t={t} at={b} text="BELGE ALTINDA" color={C.green} size={60} style={{ left: 1180, top: 640 }} />
    <Sfx at={y} name="notify" volume={0.3} /><Sfx at={b} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const MonthsShield: React.FC = () => { const { t, T } = useShot(); const h = T('her ay'); const f = T('5 yıl'); const months = ['OCA', 'ŞUB', 'MAR', 'NİS', 'MAY', 'HAZ', 'TEM', 'AĞU', 'EYL', 'EKİ', 'KAS', 'ARA'];
  return <AbsoluteFill>
    <Slam at={0} text="SÜREÇ TAKVİMİ" size={120} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 170, top: 320, display: 'grid', gridTemplateColumns: 'repeat(6, 160px)', gap: 18 }}>{months.map((m, i) => { const on = t >= h + i * 1.5; return <div key={m} style={{ height: 120, borderRadius: 16, background: on ? '#DDF6EE' : C.panel2, border: on ? `4px solid ${C.teal}` : '4px solid transparent', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 34, color: on ? C.green : C.dim }}>{m}{on ? ' ✓' : ''}</div>; })}</div>
    {t >= f && <div style={{ position: 'absolute', left: 1300, top: 300, transform: `scale(${r(t, f, 8, 'backOut')})` }}><Shield s={1.2} style={{ position: 'relative' }} /><div style={{ marginTop: 320, fontFamily: F.d, fontWeight: 900, fontSize: 50, color: C.green, whiteSpace: 'nowrap' }}>5 YIL KORUMA</div></div>}
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const i = T('internet'); const c = T('cezasız');
  return <AbsoluteFill>
    <House style={{ left: 170, top: 300, transform: `scale(${0.8 - r(t, i, 10) * 0.2})`, transformOrigin: '0 0' }}><Mark ok s={100} style={{ left: 130, top: 60 }} /></House>
    {t >= i && <svg width="420" height="280" viewBox="0 0 420 280" style={{ position: 'absolute', left: 800, top: 340, transform: `scale(${r(t, i, 8, 'backOut')})` }}><rect x="70" y="0" width="16" height="120" rx="8" fill="#2A3352" transform="rotate(-12 78 120)" /><rect x="334" y="0" width="16" height="120" rx="8" fill="#2A3352" transform="rotate(12 342 120)" /><rect x="20" y="110" width="380" height="150" rx="28" fill="#FFFFFF" stroke="#2A3352" strokeWidth="10" />{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={110 + k * 50} cy="185" r="13" fill={C.teal} />)}</svg>}
    {t >= c && <div style={{ position: 'absolute', left: 1260, top: 420, padding: '18px 30px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 56, color: '#fff', transform: `scale(${r(t, c, 8, 'backOut')})` }}>CEZASIZ İPTAL</div>}
    <Slam at={i} text="SABİT GİDERDE DE KAZAN" size={86} color={C.hi} style={{ left: 170, top: 110 }} />
    <Sfx at={c} name="pop" volume={0.3} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş (her vurguda yeni çekim) ──
  { at: 'Kira yenileme', C: Renewal, sfx: 'impact', host: [{ g: 'point', e: 'normal' }] },
  { at: 'ev sahibin çevredeki', C: Listings, sfx: 'whoosh', host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'iki katı', C: Double, shake: true, host: [{ g: 'facepalm', e: 'saskin' }] },
  { at: 'Türk Borçlar', C: LawLine, flash: true, host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'temerrüde', C: Default, host: [{ g: 'stop', e: 'saskin', place: 'cornerL', flip: false }] },
  { at: 'banka hesabını', C: AccountClosed, shake: true, host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'tahliye tuzağını', C: EvictionTrap, uses: ['bozalım'], host: [{ g: 'thumbs', e: 'goz-kirp' }] },
  // ── tavan ──
  chapter('Başlangıçta', { kicker: 'Başlangıçta', title: 'Kesin yasal tavanı doğru yerden hesapla', titleAt: 'kesin' }),
  { at: 'Sözleşme yenileme', C: TufeAvg, uses: ['TÜİK’in', 'ortalamasına'], host: [{ g: 'explain' }] },
  { at: 'Kira sözleşmende', C: Ceiling, uses: ['sabit', 'yasal tavan', 'tek kuruş'], host: [{ g: 'explain' }, { at: 'tek kuruş', g: 'slam', e: 'ciddi' }] },
  // ── 5 yıl ──
  chapter('Devamında', { kicker: 'Devamında', title: '5 yıl dolmadan tahliye ve tespit davası açılamaz', titleAt: 'beş' }),
  { at: 'Aynı evde', C: FiveYears, uses: ['beşinci', 'tahliye edemez'], host: [{ g: 'explain' }, { at: 'tahliye edemez', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Ev sahibin sana', C: Ultimatum, caption: false, uses: ['net cevap', 'Türk Borçlar Kanunu kapsamındaki', 'yatırıyorum'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'net cevap', g: 'point', e: 'ciddi' }] },
  { at: 'Şimdi mahkemede', C: EftShield, uses: ['mahkemede'], host: [{ g: 'point', e: 'mutlu' }] },
  // ── EFT ──
  chapter('Bundan sonra', { kicker: 'Bundan sonra', title: 'Kirayı zamanında ve açıklamalı yatır', titleAt: 'zamanında' }),
  { at: 'Ev sahibi telefonda', C: Calc, uses: ['çarpıp', 'gönder'], host: [{ g: 'explain' }, { at: 'gönder', g: 'thumbs', e: 'mutlu' }] },
  form('EFT veya FAST', {
    brand: 'Mobil Şube', title: 'EFT / FAST',
    fields: [
      { label: 'Alıcı', value: 'Ev sahibi · TR•• •••• ••••', at: 'EFT' },
      { label: 'Açıklama', value: '2026 Kasım · yasal 12 aylık TÜFE artışlı kira bedeli', at: '2026' },
    ],
    save: { label: 'Gönder', at: 'bedeli' }, success: 'Gönderildi',
  }),
  ask('Senin ev sahibin', { question: 'Ev sahibin de yasal TÜFE sınırının üstünde zam dayattı mı?', hintAt: 'aşağıya' }),
  // ── B planı ──
  chapter('Unutmaman gereken', { kicker: 'Unutmaman gereken nokta', title: 'Ev sahibi hesabı kapatırsa B planı', titleAt: 'hesabı', tone: 'red' }),
  { at: 'Ev sahibi seni', C: Bounced, uses: ['kapatır', 'geri gönderirse', 'asla'], host: [{ g: 'shrug', e: 'saskin' }, { at: 'asla', g: 'stop', e: 'ciddi' }] },
  { at: 'Hemen PTT', C: TwoRoutes, uses: ['PTT', 'Sulh', 'Tevdi', 'mahkeme hesabına'], host: [{ g: 'explain' }, { at: 'mahkeme hesabına', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Çoğu rehber', C: KeyRing, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Yasal kira ödemesi', {
    title: 'KİRACI KORUMA KARTI',
    items: [
      { text: 'Tavan: 12 aylık TÜFE ortalaması', at: 'Yasal' },
      { text: '5 yıl dolmadan tespit/tahliye yok', at: 'ödemesi' },
      { text: 'Tam gününde açıklamalı EFT', at: 'PTT' },
      { text: 'Hesap kapanırsa PTT / Tevdi Mahalli', at: 'B planını' },
      { text: 'Konuşmalar yazılı', at: 'kiracı' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'YAZILI KURAL',
  }),
  midCta('Bu tür acil', { at: 'abone', next: 'YAZILI KURAL', Teaser: ArmorTeaser }),
  { at: 'Süreci hukuken', C: ArmorBuild, uses: ['iletişimde'], host: [{ g: 'think', e: 'suphe' }] },
  // ── yazılı iletişim ──
  chapter('Kapanışta', { kicker: 'Kapanışta', title: 'Yazılı iletişim kuralı', titleAt: 'yazılı' }),
  { at: 'Ev sahibiyle zam', C: Written, uses: ['yazılı mesajla', 'belge altında'], host: [{ g: 'explain' }, { at: 'belge altında', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: MonthsShield, uses: ['her ay', '5 yıl'], host: [{ g: 'explain' }] },
  { at: 'Kira artışında', C: Bridge, uses: ['internet', 'cezasız'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'internet', g: 'point', e: 'saskin' }] },
];
