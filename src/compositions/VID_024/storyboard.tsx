/** VID_024 · Araç değer kaybı tazminatı — komisyonsuz sigorta başvurusu ve Sigorta Tahkim. Yüksek tempo + efekt kataloğu. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, Building, C, Doc, F, Person, Phone, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta } from '../../tempo/kits';
import { Flash, Label, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, jolt, sp } from '../../tempo/fx';
import { Caret, Glitch, Odometer, Ring, Scrubber, StrikeReplace, Typing, WordSpot, crash } from '../../tempo/fx2';

export const META: TempoMeta = {
  id: 'VID_024',
  title: 'Araç Değer Kaybı Tazminatı Nasıl Alınır? Komisyonsuz Sigorta ve Tahkim Başvuru Rehberi',
  category: 'Sigorta · Değer kaybı',
  speed: { hookEnd: 'kapatmaya çalışıyor', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'KAZA SONRASI', lines: [{ text: 'DEĞER KAYBI' }, { text: 'KOMİSYONSUZ AL', tone: 'gold' }, { text: '1/3 TUZAĞI', tone: 'red' }], badge: 'TAHKİM', coins: true },
  endAt: 'Ekrandaki videoda',
};

/* ── bu videoya özel çizimler ── */
const Car: React.FC<{ s?: number; color?: string; dent?: boolean; parts?: { red?: boolean; yellow?: boolean }; style?: React.CSSProperties }> = ({ s = 1, color = C.blue, dent, parts, style }) => (
  <svg width={520 * s} height={240 * s} viewBox="0 0 520 240" style={{ position: 'absolute', ...style }}>
    <path d="M40 160 L60 110 Q80 80 120 78 L180 76 L230 30 Q250 18 280 18 L380 18 Q410 18 430 40 L470 80 Q500 86 505 120 L505 160 Z" fill={color} stroke="#2A3352" strokeWidth="6" />
    <path d="M245 36 L280 30 L370 30 L405 70 L245 70 Z" fill="#BFD3F2" />
    {parts?.red && <path d="M410 80 L470 80 Q500 86 505 120 L505 160 L410 160 Z" fill={C.red} opacity="0.85" />}
    {parts?.yellow && <path d="M300 76 L405 76 L405 160 L300 160 Z" fill={C.gold} opacity="0.85" />}
    {dent && <path d="M460 90 Q480 110 470 140" stroke="#2A3352" strokeWidth="6" fill="none" />}
    <circle cx="140" cy="170" r="40" fill="#2A3352" /><circle cx="140" cy="170" r="16" fill="#8A93AD" /><circle cx="400" cy="170" r="40" fill="#2A3352" /><circle cx="400" cy="170" r="16" fill="#8A93AD" />
  </svg>
);
const Pie: React.FC<{ p: number; size?: number; color?: string }> = ({ p, size = 340, color = C.red }) => (
  <svg width={size} height={size} viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#E3E7EF" /><circle cx="50" cy="50" r="23" fill="none" stroke={color} strokeWidth="46" strokeDasharray={`${144.5 * p} 144.5`} transform="rotate(-90 50 50)" /></svg>
);

/* ════════ GİRİŞ ════════ */
const Crash: React.FC = () => { const { t } = useShot(); const hit = r(t, 0, 6, 'cubicIn'); const c = crash(t, 6);
  return <AbsoluteFill style={{ transform: `translateX(${c.x}px)` }}>
    <Car style={{ left: 200 + hit * 300, top: 460 }} color={C.blue} />
    <Car style={{ left: 1300, top: 460, transform: 'scaleX(-1)' }} color={C.red} />
    <Burst t={t} at={6} x={1040} y={560} n={18} colors={['#9AA6C0', C.gold, C.red]} />
    <Pop3 t={t} at={6} text="KUSURSUZSUN" size={110} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={6} name="impact" volume={0.5} />
  </AbsoluteFill>; };
const Repaired: React.FC = () => { const { t } = useShot(); // VFX-96 Shine
  return <AbsoluteFill><div style={{ position: 'absolute', left: 660, top: 380 }}><Car s={1.2} /><Shine t={t} at={4} w={624} h={288} r={40} /></div><Pop3 t={t} at={2} text="TAMİR EDİLDİ AMA…" size={100} color={C.fg} style={{ left: 170, top: 100 }} /></AbsoluteFill>; };
const Record: React.FC = () => { const { t } = useShot(); // VFX-93 Glitch
  return <AbsoluteFill><Glitch t={t} at={4} d={12}><AbsoluteFill><Car s={1.1} dent style={{ left: 680, top: 380 }} /></AbsoluteFill></Glitch><Stamp t={t} at={4} text="HASAR KAYDI" size={90} style={{ left: 700, top: 700 }} /><Sfx at={4} name="stamp" volume={0.5} /></AbsoluteFill>; };
const ValueDrop: React.FC = () => { const { t } = useShot(); const d = r(t, 2, 14, 'cubicIn'); // DAT-31 (düşüş)
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, 16)}px)` }}>
    <svg data-free width="1300" height="560" viewBox="0 0 1300 560" style={{ position: 'absolute', left: 300, top: 300 }}><path d={`M20 80 L400 100 L700 ${100 + d * 300} L1260 ${120 + d * 400}`} fill="none" stroke={C.red} strokeWidth="16" strokeLinecap="round" /></svg>
    <Odometer t={t} at={0} value={Math.round(900000 - 180000 * d)} size={110} color={C.red} suffix="TL" d={6} style={{ left: 300, top: 160 }} />
    <div style={{ position: 'absolute', left: 300, top: 300, fontFamily: F.u, fontWeight: 700, fontSize: 28, color: C.dim }}>piyasa değeri · temsilî</div>
    <Sfx at={16} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const Broker: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Bob amp={6} style={{ left: 300, top: 460 }}><Person s={1.5} color="#5E6A94" style={{ position: 'relative' }} /></Bob>
    <Flock t={t} at={2} from={[1400, 300]} to={[400, 520]} n={4} kind="note" every={1.4} dur={14} arc={160} />
    <Pop3 t={t} at={4} text="%20–30 PAY" size={130} color={C.red} style={{ left: 800, top: 420 }} />
  </AbsoluteFill>; };
const OneThird: React.FC = () => { const { t } = useShot(); const p = (1 / 3) * r(t, 2, 12); // DAT-45
  return <AbsoluteFill><div style={{ position: 'absolute', left: 300, top: 320 }}><Pie p={p} size={420} /></div><Pop3 t={t} at={8} text="SADECE 1/3" size={150} color={C.red} style={{ left: 820, top: 420 }} /><Sfx at={8} name="impact" volume={0.45} /></AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const TwoRules: React.FC = () => { const { t, T } = useShot(); const k = T('kusurlu');
  return <AbsoluteFill>
    <Ring p={r(t, 0, 20)} size={360} color={C.blue} label="2 YIL" sub="kazadan itibaren" style={{ left: 200, top: 320 }} />
    {t >= k && <Spring at={k} style={{ left: 760, top: 340 }}><div style={{ width: 760, padding: 34, borderRadius: 24, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)' }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.ink }}>KUSUR ORANIN</div><div style={{ marginTop: 20, height: 50, borderRadius: 25, background: C.panel2, overflow: 'hidden' }}><div style={{ width: `${60 * r(t, k, 14)}%`, height: '100%', background: C.teal }} /></div><div style={{ marginTop: 14, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.green }}>%100 DEĞİL ✓</div></div></Spring>}
  </AbsoluteFill>; };
const NoLimit: React.FC = () => { const { t, T } = useShot(); const d = T('değişen');
  return <AbsoluteFill>
    <StrikeReplace t={t} at={2} from="YAŞ / KM SINIRI" to="YOK" size={100} style={{ left: 170, top: 160 }} />
    {t >= d && <Spring at={d} style={{ left: 600, top: 500 }}><Car s={1.3} parts={{ red: true, yellow: true }} style={{ position: 'relative' }} /></Spring>}
    {t >= d && <div style={{ position: 'absolute', left: 1300, top: 520, display: 'flex', flexDirection: 'column', gap: 14 }}><div style={{ padding: '10px 20px', borderRadius: 12, background: C.red, color: '#fff', fontFamily: F.d, fontWeight: 900, fontSize: 32 }}>DEĞİŞEN</div><div style={{ padding: '10px 20px', borderRadius: 12, background: C.gold, color: C.ink, fontFamily: F.d, fontWeight: 900, fontSize: 32 }}>BOYANAN</div></div>}
  </AbsoluteFill>; };
const DOCS = ['TUTANAK', 'KUSUR ORANI', 'FOTOĞRAFLAR', 'ONARIM FATURASI', 'RUHSAT', 'IBAN'];
const Bento: React.FC = () => { const { t, T } = useShot(); const at = [T('tespit'), T('kusur oranı'), T('fotoğrafları'), T('onarım'), T('ruhsat'), T('IBAN')]; const p = T('tek PDF’te'); const merge = r(t, p, 12, 'cubicInOut'); // CMP-64 Bento Grid Shuffle
  return <AbsoluteFill>
    {DOCS.map((l, i) => { if (t < at[i]) return null; const gx = 200 + (i % 3) * 520, gy = 220 + Math.floor(i / 3) * 300; return <div key={l} style={{ position: 'absolute', left: gx + (760 - gx) * merge, top: gy + (380 - gy) * merge, width: 460, height: 260, borderRadius: 24, background: ['#E5ECFF', '#FDE2E4', '#DDF6EE', '#FFF1CC', '#F3E9FF', '#E5ECFF'][i], display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink, transform: `scale(${Math.max(0, sp(t, at[i], 10)) * (1 - merge * 0.5)})`, opacity: 1 - merge * 0.9 }}>{l}</div>; })}
    {t >= p + 8 && <Spring at={p + 8} style={{ left: 800, top: 340 }}><div style={{ width: 320, height: 400, borderRadius: 20, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.2)', display: 'grid', placeItems: 'center' }}><div style={{ padding: '10px 24px', borderRadius: 10, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: '#fff' }}>PDF</div></div></Spring>}
    {at.map((a, i) => <Sfx key={i} at={a} name="pop" volume={0.2} />)}<Sfx at={p + 8} name="success" volume={0.3} />
  </AbsoluteFill>; };
const Hunter: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Phone head="Bilinmeyen numara" style={{ left: 170, top: 150, transform: `scale(0.8) rotate(${Math.sin(t * 2.4) * 3}deg)`, transformOrigin: '0 0' }} />
    <div style={{ position: 'absolute', left: 620, top: 300 }}><Typing t={t} at={2} text="“Biz olmadan alamazsın, %30 vekalet ver!”" size={50} w={1100} /></div>
    <Sfx at={0} name="notify" volume={0.35} />
  </AbsoluteFill>; };
const NetAnswer: React.FC = () => { const { t, T } = useShot(); const e = T('yapıyorum'); const ans = 'Komisyon vermiyorum, başvurumu doğrudan karşı sigorta şirketine ve Sigorta Tahkim’e kendim yapıyorum.';
  return <AbsoluteFill>
    <Spring at={0} d={12} origin="0% 0%" style={{ left: 200, top: 260 }}><div style={{ width: 1300, padding: '40px 50px', borderRadius: 28, background: '#fff', borderLeft: `16px solid ${C.green}`, boxShadow: '0 30px 80px rgba(15,23,42,0.18)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 16, fontFamily: F.u, fontWeight: 800, fontSize: 56, lineHeight: 1.3 }}><WordSpot t={t} at={0} end={e + 4} text={ans} /></div>
    </div></Spring>
    <Stamp t={t} at={e} text="%0 KOMİSYON" color={C.green} size={64} style={{ left: 1240, top: 760 }} />
    <Sfx at={e} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const ToInsurer: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Bob amp={4} style={{ left: 1200, top: 280 }}><Building label="SİGORTA ŞİRKETİ" color={C.teal} style={{ position: 'relative' }} /></Bob><Flock t={t} at={2} from={[300, 700]} to={[1400, 420]} n={1} kind="note" node={<div style={{ width: 120, height: 150, borderRadius: 12, background: '#fff', border: '4px solid #2A3352', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 26, color: C.red }}>PDF</div>} dur={18} arc={240} /><Pop3 t={t} at={2} text="DOĞRUDAN" size={130} color={C.hi} style={{ left: 170, top: 100 }} /></AbsoluteFill>; };
const Channels: React.FC = () => { const { t, T } = useShot(); const p = T('iadeli');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 220 }}><Win w={860} h={480} style={{ position: 'relative' }}><div style={{ height: 70, background: C.teal, display: 'flex', alignItems: 'center', padding: '0 26px', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: '#fff' }}>Sigorta şirketi · Hasar ve Değer Kaybı Başvurusu</div><div style={{ margin: 30, padding: 22, borderRadius: 14, background: '#F6F7FB', fontFamily: F.u, fontWeight: 800, fontSize: 30 }}>Başvuru formu →</div></Win></Spring>
    <Label style={{ left: 170, top: 720 }} />
    {t >= p && <Spring at={p} style={{ left: 1200, top: 320 }}><div style={{ width: 440, height: 280, borderRadius: 16, background: '#fff', border: '6px solid #2A3352', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 36, color: C.red, textAlign: 'center' }}>İADELİ<br />TAAHHÜTLÜ</div></Spring>}
    <Pop3 t={t} at={p} text="YA DA" size={80} color={C.dim} style={{ left: 1060, top: 200 }} />
  </AbsoluteFill>; };
const LowPay: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Phone head="Sigorta" style={{ left: 200, top: 150, transform: 'scale(0.8)', transformOrigin: '0 0' }}><div style={{ marginTop: 200, textAlign: 'center', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: C.dim }}>…cevap yok</div></Phone>
    <Spring at={6} style={{ left: 760, top: 300 }}><div style={{ width: 620, padding: 36, borderRadius: 20, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)' }}><div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.dim }}>Yatırılan · temsilî</div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.red }}>1/3</div></div></Spring>
    <Pop3 t={t} at={10} text="DÜŞÜK RAKAM" size={100} color={C.red} style={{ left: 760, top: 700 }} />
  </AbsoluteFill>; };
const Tahkim: React.FC = () => { const { t, T } = useShot(); const a = T('sigortatahkim'); const o = T('Online'); const u = T('yükleyip'); // UI-23 Search/Autocomplete
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 260, top: 180 }}><Win w={1400} h={640} style={{ position: 'relative' }}>
      <div style={{ margin: 30, padding: '18px 28px', borderRadius: 999, border: `4px solid ${C.blue}`, fontFamily: F.m, fontSize: 36, color: C.fg }}><Caret t={t} at={a} end={a + 12} text="sigortatahkim.org" /></div>
      {t >= o && <div style={{ margin: '0 30px', display: 'inline-block', padding: '16px 30px', borderRadius: 14, background: '#1D3A6E', fontFamily: F.u, fontWeight: 800, fontSize: 32, color: '#fff' }}>Online Başvuru</div>}
      {t >= u && <div style={{ margin: 30, display: 'flex', gap: 20 }}>{['EVRAKLAR.pdf', 'DEKONT.pdf', 'Başvuru ücreti ✓'].map((x, i) => <div key={x} style={{ padding: '16px 24px', borderRadius: 14, background: ['#E5ECFF', '#FDE2E4', '#DDF6EE'][i], fontFamily: F.u, fontWeight: 800, fontSize: 28, transform: `scale(${Math.max(0, sp(t, u + i * 4, 10))})` }}>{x}</div>)}</div>}
    </Win></Spring>
    <Label style={{ left: 260, top: 840 }} />
    <Sfx at={o} name="click" volume={0.4} />
  </AbsoluteFill>; };
const CardTip: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta');
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    <Bob amp={6} style={{ left: 150, top: 460 }}><Car s={0.9} parts={{ red: true }} style={{ position: 'relative' }} /></Bob>
    {t >= k && <Spring at={k} d={16} style={{ left: 760, top: 320 }}><div style={{ position: 'relative', width: 900, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>DEĞER KAYBI KARTI</div>
      {['2 yıl · %100 kusurlu değil', 'Tek PDF → doğrudan sigortaya', '15 iş günü → Sigorta Tahkim'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 34, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 3, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
      <Shine t={t} at={k + 20} w={900} h={360} r={28} />
    </div></Spring>}
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const ExpertTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Slam at={0} text="EKSİK ÖDERSE?" size={110} color={C.red} style={{ left: 140, top: 170 }} /><div style={{ position: 'absolute', left: 240, top: 420 }}><Pie p={1 / 3} size={300} /></div>{t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.hi }}>EKSPER</div></Spring>}</AbsoluteFill>; };
const WhichBody: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><div style={{ position: 'absolute', left: 300, top: 360 }}><Pie p={1 / 3} size={360} /></div><Pop3 t={t} at={4} text="BAĞIMSIZ KURUM?" size={100} color={C.hi} style={{ left: 820, top: 440 }} /></AbsoluteFill>; };
const Expert: React.FC = () => { const { t, T } = useShot(); const f = T('faizi');
  return <AbsoluteFill>
    <Bob amp={5} style={{ left: 200, top: 420 }}><Person s={1.4} color={C.purple} style={{ position: 'relative' }} /></Bob>
    <div style={{ position: 'absolute', left: 180, top: 360, padding: '6px 16px', borderRadius: 10, background: C.purple, fontFamily: F.u, fontWeight: 800, fontSize: 22, color: '#fff' }}>BAĞIMSIZ EKSPER</div>
    <div style={{ position: 'absolute', left: 560, top: 320 }}><Pie p={1 / 3 + (2 / 3) * r(t, 6, 18)} size={360} color={C.green} /></div>
    {t >= f && <><div style={{ position: 'absolute', left: 1300, top: 620, transform: 'scale(0.55)', transformOrigin: '0 0' }}><BankCard glow style={{ position: 'relative' }} /></div><Flock t={t} at={f} from={[760, 500]} to={[1460, 700]} n={8} kind="note" every={1.1} dur={14} arc={180} /></>}
    <Pop3 t={t} at={f} text="FARK + FAİZ + MASRAF" size={80} color={C.green} style={{ left: 1000, top: 200 }} />
    <Sfx at={f} name="cash" volume={0.4} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const a = T('15 iş günüdür'); const b = T('2 ila 4'); const p = t >= b ? 1 : t >= a ? 0.4 : 0;
  return <AbsoluteFill><Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} /><Scrubber p={p} w={1400} marks={[{ at: 0.4, label: '15 İŞ GÜNÜ', color: C.teal }, { at: 1, label: '2–4 AY · TAHKİM', color: C.green }]} style={{ left: 260, top: 440 }} /></AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const r1 = T('radar');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 400 }}><Car s={0.8} style={{ position: 'relative' }} /></Spring>
    {t >= r1 && <Spring at={r1} style={{ left: 900, top: 300 }}><div style={{ position: 'relative', width: 200, height: 400 }}><div style={{ position: 'absolute', left: 85, top: 140, width: 30, height: 260, background: '#8A93AD' }} /><div style={{ position: 'absolute', left: 0, top: 20, width: 200, height: 130, borderRadius: 20, background: '#2A3352' }} /></div></Spring>}
    <Pop3 t={t} at={r1 + 4} text="15 GÜNDE İPTAL" size={90} color={C.hi} style={{ left: 1160, top: 440 }} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Kusursuz olduğun', C: Crash, sfx: 'whoosh', host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'tamir ettirse', C: Repaired, host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'hasar kaydı', C: Record, shake: true, host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'piyasa değeri', C: ValueDrop, host: [{ g: 'stop', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'komisyonculara', C: Broker, host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'üçte birini', C: OneThird, flash: true, host: [{ g: 'slam', e: 'ciddi' }] },
  chapter('İlk aşamada', { kicker: 'İlk aşamada', title: 'İki temel şartı kontrol et', titleAt: 'iki' }),
  { at: 'Kaza tarihinin', C: TwoRules, uses: ['kusurlu'], host: [{ g: 'explain' }] },
  { at: 'Anayasa Mahkemesi', C: NoLimit, uses: ['değişen'], host: [{ g: 'thumbs', e: 'mutlu' }] },
  chapter('Ardından', { kicker: 'Ardından', title: 'Başvuru dosyanı tek klasörde hazırla', titleAt: 'tek' }),
  { at: 'Kaza tespit', C: Bento, uses: ['tespit', 'kusur oranı', 'fotoğrafları', 'onarım', 'ruhsat', 'IBAN', 'tek PDF’te'], host: [{ g: 'explain' }, { at: 'tek PDF’te', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Kaza sonrası seni', C: Hunter, caption: false, host: [{ g: 'shrug', e: 'suphe', place: 'corner' }] },
  { at: 'Komisyon vermiyorum', C: NetAnswer, caption: false, uses: ['yapıyorum'], host: [{ g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Şimdi doğrudan', C: ToInsurer, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  chapter('Hemen peşinden', { kicker: 'Hemen peşinden', title: 'Karşı tarafın trafik sigortasına doğrudan başvur', titleAt: 'trafik' }),
  { at: 'Kusurlu aracın', C: Channels, panel: true, uses: ['iadeli'], host: [{ g: 'explain' }] },
  form('Dilekçeye plakanı', {
    title: 'Değer Kaybı Dilekçesi',
    fields: [
      { label: 'Plaka', value: '34 ••• ••', at: 'plakanı' },
      { label: 'Kaza tarihi · kusur oranı', value: '••.••.2025 · %0', at: 'kusur' },
      { label: 'Talep', value: 'Gerçek değer kaybı 15 iş günü içinde IBAN’ıma', at: '15' },
    ],
    save: { label: 'Gönder', at: 'yaz.' }, success: 'Başvuru gönderildi',
  }),
  ask('Senin de kazadan', { question: 'Kazadan sonra seni arayan hasar danışmanları oldu mu? Değer kaybını kendin alabildin mi?', hintAt: 'aşağıya' }),
  chapter('Kritik kontrol', { kicker: 'Kritik kontrol', title: 'Eksik ödeme ya da ret gelirse Tahkim’e git', titleAt: 'Tahkim’e', tone: 'red' }),
  { at: 'Sigorta şirketleri genellikle', C: LowPay, host: [{ g: 'facepalm', e: 'suphe' }] },
  { at: '15 iş günü dolduğunda', C: Tahkim, panel: true, uses: ['sigortatahkim', 'Online', 'yükleyip'], host: [{ g: 'explain' }] },
  { at: 'Çoğu rehber', C: CardTip, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Gerekli belgeleri', {
    title: 'DEĞER KAYBI KONTROL KARTI',
    items: [
      { text: '2 yıl · %100 kusurlu değil', at: 'Gerekli' },
      { text: 'Tutanak + kusur + fatura + IBAN', at: 'belgeleri' },
      { text: 'Doğrudan sigortaya başvuru', at: '15' },
      { text: '15 iş günü bekle', at: 'kuralını' },
      { text: 'Eksikse Sigorta Tahkim', at: 'değer kaybı kartının' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'BAĞIMSIZ EKSPER',
  }),
  midCta('Bu tür acil', { at: 'abone', next: 'BAĞIMSIZ EKSPER', Teaser: ExpertTeaser }),
  { at: 'Sigorta şirketi 15', C: WhichBody, host: [{ g: 'think', e: 'suphe' }] },
  chapter('Ve son olarak', { kicker: 'Ve son olarak', title: 'Bağımsız eksper raporu ve tahsilat', titleAt: 'eksper' }),
  { at: 'Tahkim Komisyonu’nun', C: Expert, uses: ['faizi'], host: [{ g: 'explain' }, { at: 'faizi', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['15 iş günüdür', '2 ila 4'], host: [{ g: 'explain' }] },
  { at: 'Kaza sonrası araç', C: Bridge, uses: ['radar'], host: [{ g: 'thumbs', e: 'mutlu' }] },
];
