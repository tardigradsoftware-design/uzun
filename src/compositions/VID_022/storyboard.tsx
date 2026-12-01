/** VID_022 · Boş tarihli tahliye taahhütnamesi — geçersizlik, aile konutu, 7 gün itiraz. Yüksek tempo + efekt kataloğu. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, C, Doc, F, House, Person, Phone, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, midCta } from '../../tempo/kits';
import { Flash, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, jolt, sp } from '../../tempo/fx';
import { CalFlip, Caret, Freeze, Glitch, Holo, Odometer, Polaroid, Ring, Scramble, StrikeReplace, Typing, WordSpot, crash, dutch, torn } from '../../tempo/fx2';

export const META: TempoMeta = {
  id: 'VID_022',
  title: 'Tahliye Taahhütnamesi Nasıl İptal Edilir? 7 Gün İtiraz ve Aile Konutu Kuralı',
  category: 'Kira hukuku · Tahliye taahhüdü',
  speed: { hookEnd: 'anında durdurabilirsin', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'KİRACI', lines: [{ text: 'BOŞ TAAHHÜT' }, { text: 'İMZALADIN MI?', tone: 'red' }, { text: '7 GÜNDE İTİRAZ', tone: 'gold' }], badge: 'AİLE KONUTU' },
  endAt: 'Ekrandaki videoda',
};

/* ── bu videoya özel çizimler ── */
const Pledge: React.FC<{ date?: string; style?: React.CSSProperties; s?: number }> = ({ date = '__.__.____', style, s = 1 }) => (
  <div style={{ position: 'absolute', width: 520 * s, padding: 34 * s, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.2)', clipPath: torn(16, 10), ...style }}>
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 34 * s, color: C.ink }}>TAHLİYE TAAHHÜTNAMESİ</div>
    {[0, 1, 2].map((i) => <div key={i} style={{ marginTop: 16 * s, height: 12 * s, width: `${90 - i * 14}%`, borderRadius: 6, background: '#D5DBE7' }} />)}
    <div style={{ marginTop: 22 * s, fontFamily: F.m, fontWeight: 700, fontSize: 28 * s, color: C.red }}>Tarih: {date}</div>
    <div style={{ marginTop: 18 * s, width: 220 * s, height: 4, background: '#2A3352' }} /><div style={{ fontFamily: F.u, fontSize: 18 * s, color: C.dim }}>İmza</div>
    <div style={{ height: 30 * s }} />
  </div>
);
const Gavel: React.FC<{ hit: number; style?: React.CSSProperties }> = ({ hit, style }) => (
  <svg data-free width="300" height="230" viewBox="0 0 130 100" style={{ position: 'absolute', transform: `rotate(${-40 + hit * 40}deg)`, transformOrigin: '100% 100%', ...style }}><rect x="10" y="10" width="70" height="34" rx="8" fill="#8A5A12" /><rect x="70" y="20" width="56" height="12" rx="6" fill="#8A5A12" /></svg>
);
const StopSign: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <svg width={260 * s} height={260 * s} viewBox="0 0 100 100"><polygon points="30,2 70,2 98,30 98,70 70,98 30,98 2,70 2,30" fill={C.red} stroke="#fff" strokeWidth="4" /><text x="50" y="60" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="24" fill="#fff">DUR</text></svg>
);
const Family: React.FC<{ s?: number; style?: React.CSSProperties }> = ({ s = 1, style }) => (
  <div style={{ position: 'absolute', width: 380 * s, height: 230 * s, ...style }}>{[[0, 1.05, '#2A3352'], [100, 0.95, C.hi], [210, 0.7, C.teal], [290, 0.6, C.purple]].map(([x, k, c], i) => <Person key={i} s={(k as number) * s} color={c as string} style={{ left: (x as number) * s, top: (230 - 220 * (k as number)) * s }} />)}</div>
);

/* ════════ GİRİŞ ════════ */
const SignBlank: React.FC = () => { const { t } = useShot(); const sign = r(t, 2, 12, 'cubicInOut');
  return <AbsoluteFill>
    <Pledge style={{ left: 640, top: 200 }} s={1.1} />
    <svg data-free width="400" height="100" viewBox="0 0 400 100" style={{ position: 'absolute', left: 700, top: 620 }}><path d="M10 70 C60 10, 90 90, 140 40 S220 20, 300 60" fill="none" stroke="#1F3FA8" strokeWidth="7" strokeLinecap="round" pathLength={1000} strokeDasharray="1000 1000" strokeDashoffset={1000 * (1 - sign)} /></svg>
    <Pop3 t={t} at={1} text="İMZALADIN" size={110} color={C.fg} style={{ left: 170, top: 100 }} />
    <Sfx at={2} name="paper" volume={0.35} />
  </AbsoluteFill>; };
const BlankDate: React.FC = () => { const { t } = useShot(); // TYP-51 Scramble
  return <AbsoluteFill>
    <Pledge style={{ left: 200, top: 260 }} />
    <Rings t={t} x={420} y={530} color={C.red} max={140} />
    <Scramble t={t} at={2} text="TARİH: BOŞ" size={110} color={C.red} style={{ left: 840, top: 440 }} d={10} />
  </AbsoluteFill>; };
const Threat: React.FC = () => { const { t } = useShot(); const c = crash(t); // CAM-14
  return <AbsoluteFill style={{ transform: `translateX(${c.x}px) scale(${c.s})` }}>
    <Rings t={t} x={600} y={560} color={C.red} max={300} />
    <Person s={1.7} color="#5E6A94" style={{ left: 500, top: 440 }} />
    <div style={{ position: 'absolute', left: 820, top: 300 }}><Typing t={t} at={1} text="“Çık yoksa icraya veririm!”" size={52} /></div>
    <Sfx at={0} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const DontLeave: React.FC = () => { const { t } = useShot(); // TIM-76 Freeze
  return <Freeze t={t} at={2} label="HEMEN BOŞALTMA"><AbsoluteFill><House style={{ left: 700, top: 260 }} /><Person s={1.4} style={{ left: 400, top: 520 }} /></AbsoluteFill></Freeze>; };
const NotAllValid: React.FC = () => { const { t } = useShot(); // TYP-53
  return <AbsoluteFill><StrikeReplace t={t} at={2} from="HER TAAHHÜT GEÇERLİ" to="HAYIR, HER ZAMAN DEĞİL" size={96} style={{ left: 170, top: 380 }} /><Sfx at={2} name="swish" volume={0.3} /></AbsoluteFill>; };
const HaltIcra: React.FC = () => { const { t } = useShot(); const hit = r(t, 2, 6, 'cubicIn');
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, 8)}px)` }}>
    <Spring at={0} style={{ left: 260, top: 300 }}><Doc title="İCRA TAKİBİ" style={{ position: 'relative' }} /></Spring>
    <Gavel hit={hit} style={{ left: 640, top: 200 + hit * 60 }} />
    <Spring at={8} style={{ left: 1160, top: 320 }}><StopSign s={1.3} /></Spring>
    <Pop3 t={t} at={8} text="ANINDA DURUR" size={110} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={8} name="stamp" volume={0.5} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const SameDay: React.FC = () => { const { t, T } = useShot(); const g = T('geçersizdir'); // UI-29 Split-Screen
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 960, height: 1080, background: '#E5ECFF' }} />
    <Spring at={0} style={{ left: 200, top: 260 }}><div style={{ position: 'relative' }}><Doc title="KİRA SÖZLEŞMESİ" style={{ position: 'relative' }} /><div style={{ position: 'absolute', left: 30, top: 340, fontFamily: F.m, fontWeight: 700, fontSize: 30, color: C.blue }}>01.03.2025</div></div></Spring>
    <Spring at={4} style={{ left: 1160, top: 260 }}><div style={{ position: 'relative' }}><Doc title="TAHLİYE TAAHHÜDÜ" style={{ position: 'relative' }} /><div style={{ position: 'absolute', left: 30, top: 340, fontFamily: F.m, fontWeight: 700, fontSize: 30, color: C.red }}>01.03.2025</div></div></Spring>
    <div style={{ position: 'absolute', left: 900, top: 420, fontFamily: F.d, fontWeight: 900, fontSize: 140, color: C.red, transform: `scale(${Math.max(0, sp(t, 8, 10))})` }}>=</div>
    <Stamp t={t} at={g} text="GEÇERSİZ" size={90} style={{ left: 760, top: 760 }} />
    <Sfx at={g} name="stamp" volume={0.5} />
  </AbsoluteFill>; };
const EV: Array<[string, string]> = [['FOTOĞRAF', '#E5ECFF'], ['YAZIŞMA', '#DDF6EE'], ['EMLAKÇI ŞAHİDİ', '#FFF1CC']];
const Evidence: React.FC<{ n: number }> = ({ n }) => { const { t, T } = useShot(); const a = n === 3 ? T('arşivle') : 1e9; // CMP-67 Polaroid
  return <AbsoluteFill>
    {EV.slice(0, n).map(([l, c], i) => <div key={l} style={{ position: 'absolute', left: 200 + i * 520, top: 300 + (i % 2) * 50, transform: `scale(${i === n - 1 ? Math.max(0, sp(t, 0, 12)) : 1})` }}><Polaroid label={l} color={c} rot={[-5, 4, -3][i]} w={380}>{i === 1 ? <div style={{ padding: 16 }}><div style={{ padding: 10, borderRadius: 12, background: '#25D366', color: '#fff', fontFamily: F.u, fontWeight: 800, fontSize: 18 }}>“Tarihi sonra yazarız”</div></div> : i === 2 ? <Person s={0.9} color={C.hi} style={{ position: 'relative' }} /> : <Pledge s={0.45} style={{ position: 'relative' }} />}</Polaroid></div>)}
    {t >= a && <Spring at={a} style={{ left: 760, top: 780 }}><div style={{ padding: '14px 30px', borderRadius: 999, background: C.gold, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.ink }}>ARŞİVLE ✓</div></Spring>}
    <Sfx at={0} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const Ev1: React.FC = () => <Evidence n={1} />; const Ev2: React.FC = () => <Evidence n={2} />; const Ev3: React.FC = () => <Evidence n={3} />;
const FamilyHome: React.FC = () => { const { t } = useShot(); const m = r(t, 6, 16, 'cubicInOut'); // TIM-80 Path Morph (ev → kalkan)
  return <AbsoluteFill>
    <svg width="600" height="560" viewBox="0 0 260 260" style={{ position: 'absolute', left: 660, top: 200 }}><path d={m < 0.5 ? 'M30 120 L130 30 L230 120 L230 240 L30 240 Z' : 'M130 12 L240 52 V140 C240 214 190 262 130 288 C70 262 20 214 20 140 V52 Z'} fill={m < 0.5 ? '#fff' : 'rgba(15,175,147,0.2)'} stroke={m < 0.5 ? '#2A3352' : C.teal} strokeWidth="10" style={{ transform: `scale(${m < 0.5 ? 1 - m * 0.3 : 0.85 + (m - 0.5) * 0.3})`, transformOrigin: '50% 50%' }} /></svg>
    <Family s={0.9} style={{ left: 790, top: 480 }} />
    <Pop3 t={t} at={10} text="AİLE KONUTU KALKANI" size={90} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={8} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const OneSpouse: React.FC = () => { const { t, T } = useShot(); const z = T('rızası');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 300, top: 220 }}><div style={{ width: 760, padding: 40, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.18)', borderRadius: 16 }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink }}>KİRA SÖZLEŞMESİ</div>
      <div style={{ marginTop: 30, display: 'flex', gap: 40 }}>{['Kiracı (eş 1)', 'Eş 2 rızası'].map((x, i) => <div key={x} style={{ flex: 1 }}><div style={{ height: 70, borderBottom: '4px solid #2A3352', position: 'relative' }}>{i === 0 && <svg width="220" height="70" viewBox="0 0 220 70"><path d="M10 50 C40 10, 70 60, 110 30 S170 20, 210 40" fill="none" stroke="#1F3FA8" strokeWidth="5" /></svg>}</div><div style={{ marginTop: 8, fontFamily: F.u, fontWeight: 700, fontSize: 24, color: i ? C.red : C.dim }}>{x}</div></div>)}</div>
    </div></Spring>
    {t >= z && <Rings t={t} x={850} y={420} color={C.red} max={140} from={z} />}
    <Pop3 t={t} at={z} text="EŞ RIZASI YOK" size={96} color={C.red} style={{ left: 1140, top: 380 }} />
  </AbsoluteFill>; };
const FamilyObjection: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Bob amp={6} style={{ left: 300, top: 300 }}><Shield s={1.4} style={{ position: 'relative' }} /></Bob><Stamp t={t} at={4} text="AİLE KONUTU İTİRAZI" color={C.green} size={64} style={{ left: 760, top: 440 }} /><Sfx at={4} name="stamp" volume={0.45} /></AbsoluteFill>; };
const SpouseDocs: React.FC = () => { const { t, T } = useShot(); const n = T('nüfus'); const i = T('ikametgah'); const k = T('icra aşamasında');
  return <AbsoluteFill>
    {t >= n && <Spring at={n} style={{ left: 170, top: 260 }}><Doc title="NÜFUS KAYIT ÖRNEĞİ" style={{ position: 'relative' }} /></Spring>}
    {t >= i && <Spring at={i} style={{ left: 560, top: 300 }}><Doc title="İKAMETGAH" style={{ position: 'relative' }} /></Spring>}
    <Bob amp={4} style={{ left: 1260, top: 300 }}><House style={{ position: 'relative', transform: 'scale(0.7)', transformOrigin: '0 0' }} /></Bob>
    <Flock t={t} at={i + 4} from={[600, 500]} to={[1400, 420]} n={2} kind="note" node={<div style={{ width: 90, height: 116, borderRadius: 10, background: '#fff', border: '4px solid #2A3352' }} />} every={3} dur={14} arc={160} />
    {t >= k && <Spring at={k} style={{ left: 1000, top: 720 }}><div style={{ padding: '14px 30px', borderRadius: 16, background: C.purple, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>YA DA İCRADA İTİRAZ</div></Spring>}
  </AbsoluteFill>; };
const Bully: React.FC = () => { const { t, T } = useShot(); const a = [T('elinde'), T('boş verdiysen'), T('bu hafta')]; // UI-30
  return <AbsoluteFill>
    <Bob amp={4} style={{ left: 150, top: 380 }}><Person s={1.3} color="#5E6A94" style={{ position: 'relative' }} /></Bob>
    {['“Elinde imzan var!”', '“Boş verdiysen senin sorunun.”', '“Bu hafta evi boşalt!”'].map((x, i) => <div key={x} style={{ position: 'absolute', left: 420 + i * 120, top: 200 + i * 200 }}><Typing t={t} at={a[i] - 6} text={x} size={46} w={900} /></div>)}
    {a.map((x, i) => <Sfx key={i} at={x} name="notify" volume={0.25} />)}
  </AbsoluteFill>; };
const NetAnswer: React.FC = () => { const { t, T } = useShot(); const e = T('kullanıyorum'); const ans = 'Kira sözleşmesiyle aynı gün veya eş rızası olmadan alınan taahhütname geçersizdir, yasal itiraz hakkımı kullanıyorum.'; // TYP-60
  return <AbsoluteFill>
    <Spring at={0} d={12} origin="0% 0%" style={{ left: 200, top: 240 }}><div style={{ width: 1300, padding: '40px 50px', borderRadius: 28, background: '#fff', borderLeft: `16px solid ${C.green}`, boxShadow: '0 30px 80px rgba(15,23,42,0.18)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 16, fontFamily: F.u, fontWeight: 800, fontSize: 54, lineHeight: 1.3 }}><WordSpot t={t} at={0} end={e + 4} text={ans} /></div>
    </div></Spring>
    <Stamp t={t} at={e} text="İTİRAZ" color={C.green} size={70} style={{ left: 1300, top: 760 }} />
    <Sfx at={e} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const OneMonthTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><CalFlip t={t} at={0} labels={['1', '8', '15', '22', '30']} every={2} head="GÜN" style={{ left: 300, top: 300 }} /><Pop3 t={t} at={4} text="1 AYLIK SÜRE" size={110} color={C.hi} style={{ left: 800, top: 420 }} /></AbsoluteFill>; };
const OneMonth: React.FC = () => { const { t, T } = useShot(); const b = T('başlatmaz'); const g = T('geçersiz hale'); // DAT-43 + TYP-53
  return <AbsoluteFill>
    <CalFlip t={t} at={0} labels={['1', '5', '10', '15', '20', '25', '30', '31']} every={1.6} head="TAHLİYE + 1 AY" style={{ left: 200, top: 280 }} />
    {t >= b && <Spring at={b} style={{ left: 760, top: 260 }}><div style={{ padding: '18px 30px', borderRadius: 16, background: '#F6F7FB', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.dim }}>Takip / dava YOK ✕</div></Spring>}
    {t >= g && <StrikeReplace t={t} at={g} from="TAAHHÜTNAME" to="HUKUKEN GEÇERSİZ" size={90} style={{ left: 760, top: 460 }} />}
  </AbsoluteFill>; };
const SevenDays: React.FC = () => { const { t, T } = useShot(); const d = T('icra dairesine'); const left = Math.max(0, 7 - Math.floor(t / 4)); // DAT-33
  return <AbsoluteFill>
    <Ring p={1 - left / 7} size={360} color={C.red} label={String(left)} sub="GÜN KALDI" style={{ left: 200, top: 320 }} />
    {t >= d && <Spring at={d} style={{ left: 760, top: 280 }}><Building label="İCRA DAİRESİ" color="#1D3A6E" style={{ position: 'relative' }} /></Spring>}
    <Flock t={t} at={d + 4} from={[600, 700]} to={[960, 420]} n={1} kind="note" node={<Doc title="DİLEKÇE" style={{ position: 'relative', transform: 'scale(0.35)', transformOrigin: '0 0' }} />} dur={14} arc={120} />
    <Sfx at={d} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const Petition: React.FC = () => { const { t, T } = useShot(); const ls = [['Kira sözleşmesiyle aynı gün boş alındı', T('boş alındığını')], ['Tarihler sonradan dolduruldu', T('sonradan')], ['İmza / aile konutu rızasına aykırı', T('aile konutu')]] as const; const d = T('takip anında'); // TYP-58
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 180 }}><div style={{ width: 1080, minHeight: 600, padding: 50, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.18)', borderTop: `14px solid #1D3A6E` }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 46, color: C.ink }}>İCRA DAİRESİNE · İTİRAZ</div>
      {ls.map(([l, a], i) => t < a ? null : <div key={l} style={{ marginTop: 26, fontFamily: F.u, fontWeight: 800, fontSize: 40, color: C.fg }}>{i + 1}. <Caret t={t} at={a} end={a + 12} text={l} /></div>)}
    </div></Spring>
    {t >= d && <Spring at={d} style={{ left: 1360, top: 320 }}><StopSign s={1.2} /></Spring>}
    <Sfx at={d} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const Card: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta');
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    <Bob amp={8} style={{ left: 200, top: 380 }}><Pledge s={0.6} style={{ position: 'relative', transform: `rotate(${-8 + Math.sin(t / 6) * 3}deg)` }} /></Bob>
    {t >= k && <Spring at={k} d={16} style={{ left: 780, top: 320 }}><div style={{ position: 'relative', width: 900, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>TAAHHÜT KALKANI</div>
      {['Sözleşmeyle aynı gün = geçersiz', 'Eş rızası yoksa aile konutu itirazı', '1 ay geçtiyse düşer · 7 günde itiraz'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 34, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 3, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
      <Shine t={t} at={k + 20} w={900} h={360} r={28} />
    </div></Spring>}
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const PausedTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Slam at={0} text="TAKİP DURDU, SONRA?" size={100} color={C.hi} style={{ left: 140, top: 170 }} /><Bob amp={6} style={{ left: 260, top: 400 }}><StopSign s={1} /></Bob>{t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.hi }}>DAVA</div></Spring>}</AbsoluteFill>; };
const Paused: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Spring at={0} style={{ left: 300, top: 300 }}><Doc title="İCRA TAKİBİ" style={{ position: 'relative' }} /></Spring><div style={{ position: 'absolute', left: 820, top: 340, display: 'flex', gap: 40 }}>{[0, 1].map((i) => <div key={i} style={{ width: 70, height: 280, borderRadius: 16, background: C.hi, transform: `scaleY(${Math.max(0, sp(t, 2 + i * 2, 10))})` }} />)}</div><Pop3 t={t} at={6} text="NE KORUR?" size={110} color={C.hi} style={{ left: 1100, top: 420 }} /></AbsoluteFill>; };
const CourtDefense: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Bob amp={4} style={{ left: 1100, top: 260 }}><Building label="SULH HUKUK" color="#2A3352" style={{ position: 'relative' }} /></Bob>
    <Flock t={t} at={2} from={[200, 760]} to={[1300, 420]} n={4} kind="note" node={<div style={{ width: 90, height: 116, borderRadius: 10, background: '#fff', border: '4px solid #2A3352' }} />} every={2} dur={14} arc={220} />
    <Pop3 t={t} at={8} text="SAVUNMA HAKKI" size={110} color={C.green} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const s = T('7 gün'); const k = T('kimse');
  return <AbsoluteFill>
    <Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    {t >= s && <Ring p={r(t, s, 20)} size={320} color={C.red} label="7" sub="GÜN İÇİNDE" style={{ left: 200, top: 360 }} />}
    {t >= s + 10 && <Spring at={s + 10} style={{ left: 640, top: 440 }}><StopSign s={0.9} /></Spring>}
    {t >= k && <Spring at={k} style={{ left: 1100, top: 320 }}><div style={{ position: 'relative' }}><House style={{ position: 'relative', transform: 'scale(0.7)', transformOrigin: '0 0' }} /><Shield s={0.6} style={{ left: 260, top: -40 }} /></div></Spring>}
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const o = T('oğlum'); const b = T('büyük');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 340 }}><Shield s={1} style={{ position: 'relative' }} /></Spring>
    {t >= o && <div style={{ position: 'absolute', left: 560, top: 260 }}><Typing t={t} at={o - 4} text="“Oğlum gelecek, kendim oturacağım.”" size={44} w={760} /></div>}
    {t >= b && <Odometer t={t} at={b} value={12} size={150} color={C.green} suffix="AY KİRA" style={{ left: 760, top: 500 }} />}
    <Sfx at={b} name="cash" volume={0.35} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Evi kiralarken', C: SignBlank, sfx: 'paper', host: [{ g: 'point', e: 'normal' }] },
  { at: 'boş tarihli', C: BlankDate, host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'ev sahibi seni', C: Threat, shake: true, host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'Hemen evi', C: DontLeave, sfx: 'impact', host: [{ g: 'stop', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'her tahliye', C: NotAllValid, host: [{ g: 'point', e: 'goz-kirp' }] },
  { at: 'doğru itirazlarla', C: HaltIcra, flash: true, host: [{ g: 'slam', e: 'ciddi' }] },
  chapter('İlk kural', { kicker: 'İlk kural', title: 'Kira sözleşmesiyle aynı tarih tuzağını kontrol et', titleAt: 'aynı' }),
  { at: 'Yargıtay’a göre', C: SameDay, uses: ['geçersizdir'], host: [{ g: 'explain', e: 'ciddi' }] },
  { at: 'çektiğin fotoğraf', C: Ev1, host: [{ g: 'point' }] },
  { at: 'WhatsApp yazışması', C: Ev2, host: [{ g: 'point' }] },
  { at: 'emlakçı şahitliği', C: Ev3, uses: ['arşivle'], host: [{ g: 'thumbs', e: 'mutlu' }] },
  chapter('İkinci kritik', { kicker: 'İkinci kritik nokta', title: 'Aile konutu kalkanını devreye sok', titleAt: 'aile' }),
  { at: 'Evliysen', C: FamilyHome, host: [{ g: 'explain', e: 'mutlu' }] },
  { at: 'kira sözleşmesi tek', C: OneSpouse, uses: ['rızası'], host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'aile konutu itirazı', C: FamilyObjection, host: [{ g: 'thumbs', e: 'mutlu' }] },
  { at: 'Bunun için eşin', C: SpouseDocs, uses: ['nüfus', 'ikametgah', 'icra aşamasında'], host: [{ g: 'explain' }] },
  { at: 'Ev sahibin sana elinde', C: Bully, caption: false, uses: ['elinde', 'boş verdiysen', 'bu hafta'], host: [{ g: 'shrug', e: 'suphe', place: 'corner' }] },
  { at: 'Kira sözleşmesiyle aynı gün veya eş', C: NetAnswer, caption: false, uses: ['kullanıyorum'], host: [{ g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Şimdi ev sahiplerinin', C: OneMonthTeaser, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  chapter('Üçüncü hamle', { kicker: 'Üçüncü hamle', title: 'Bir aylık hak düşürücü süreyi kontrol et', titleAt: 'bir aylık' }),
  { at: 'Ev sahibi taahhütnamede', C: OneMonth, uses: ['başlatmaz', 'geçersiz hale'], host: [{ g: 'explain' }, { at: 'geçersiz hale', g: 'celebrate', e: 'mutlu' }] },
  ask('Senden de evi', { question: 'Kira kontratının yanında boş tarihli tahliye taahhütnamesi imzalaman istendi mi?', hintAt: 'aşağıya' }),
  chapter('Dördüncü detay', { kicker: 'Dördüncü detay', title: 'İcra tahliye emri gelirse 7 günde itiraz et', titleAt: '7', tone: 'red' }),
  { at: 'Tebligatı aldığın', C: SevenDays, uses: ['icra dairesine'], host: [{ g: 'stop', e: 'ciddi' }] },
  { at: 'Dilekçede taahhütnamenin', C: Petition, uses: ['boş alındığını', 'sonradan', 'aile konutu', 'takip anında'], host: [{ g: 'explain' }, { at: 'takip anında', g: 'slam', e: 'mutlu' }] },
  { at: 'Çoğu rehber', C: Card, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('7 gün icra itirazı', {
    title: 'TAHLİYE TAAHHÜDÜ KARTI',
    items: [
      { text: 'Sözleşmeyle aynı gün → geçersiz', at: '7' },
      { text: 'Delilleri arşivle', at: 'icra' },
      { text: 'Aile konutu: eş rızası', at: 'itirazı' },
      { text: '1 ay geçtiyse taahhüt düşer', at: 'geçersizlik' },
      { text: 'Tebliğden 7 gün içinde itiraz', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'DAVA SÜRECİ',
  }),
  midCta('Yarın karşına', { at: 'abone', next: 'DAVA SÜRECİ', Teaser: PausedTeaser }),
  { at: 'Peki itirazınla', C: Paused, host: [{ g: 'think', e: 'suphe' }] },
  chapter('Son hamle', { kicker: 'Son hamle', title: 'Duran takipte dava süreci', titleAt: 'dava' }),
  { at: 'Takip durduğunda', C: CourtDefense, host: [{ g: 'explain', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['7 gün', 'kimse'], host: [{ g: 'explain' }, { at: 'kimse', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Boş tahliye', C: Bridge, uses: ['oğlum', 'büyük'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'oğlum', g: 'point', e: 'saskin' }] },
];
