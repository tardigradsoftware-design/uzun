/** VID_007 · İstifa edip kıdem tazminatı alma (haklı fesih) — videoya özel çekimler; her çekim seslendirmedeki ifadeyle başlar. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, Building, Bubble, C, Center, Coin, CoinFlow, Doc, F, IdCard, Mark, Person, Phone, Pop, Sfx, Slam, Stack, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, midCta, typed } from '../../tempo/kits';
import { Flames, Flash, Label, Stamp } from '../../tempo/props';

export const META: TempoMeta = {
  id: 'VID_007',
  title: 'İstifa Eden İşçi Kıdem Tazminatı Nasıl Alır? Haklı Fesih ve Noter İhtarname Rehberi',
  category: 'İş hukuku · Kıdem tazminatı',
  speed: { hookEnd: 'saniyeler içinde yanar', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'İŞ KANUNU 24', lines: [{ text: 'İSTİFA ETTİN' }, { text: 'TAZMİNAT AL', tone: 'gold' }, { text: 'BUNU İMZALAMA', tone: 'red' }], badge: 'HAKLI FESİH' },
  endAt: 'Ekrandaki videoda',
  brand: 'flat',
};

/* ── bu videoya özel çizimler ── */
const Scale: React.FC<{ tilt: number; left: string; right: string; style?: React.CSSProperties }> = ({ tilt, left, right, style }) => (
  <div style={{ position: 'absolute', width: 900, height: 560, ...style }}>
    <div style={{ position: 'absolute', left: 440, top: 80, width: 20, height: 440, background: '#2A3352', borderRadius: 10 }} />
    <div style={{ position: 'absolute', left: 300, top: 510, width: 300, height: 40, background: '#2A3352', borderRadius: 14 }} />
    <div style={{ position: 'absolute', left: 50, top: 80, width: 800, height: 0, transform: `rotate(${tilt}deg)`, transformOrigin: '50% 50%' }}>
      <div style={{ position: 'absolute', left: 0, top: -8, width: 800, height: 16, background: '#2A3352', borderRadius: 8 }} />
      {[[0, left], [800, right]].map(([x, l]) => <div key={String(x)} style={{ position: 'absolute', left: (x as number) - 130, top: 0, width: 260, transform: `rotate(${-tilt}deg)`, transformOrigin: '50% 0' }}>
        <div style={{ margin: '0 auto', width: 4, height: 120, background: '#8A93AD' }} />
        <div style={{ height: 90, borderRadius: '0 0 130px 130px', background: C.gold, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 34, color: C.ink }}>{l}</div>
      </div>)}
    </div>
  </div>
);
const Pen: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg width="70" height="300" viewBox="0 0 70 300" style={{ position: 'absolute', ...style }}><rect x="10" y="0" width="50" height="230" rx="12" fill="#2A3352" /><path d="M10 230 L60 230 L35 300 Z" fill={C.gold} /></svg>
);

/* ════════ GİRİŞ (1.3x) ════════ */
const QuitMyth: React.FC = () => { const { t, T } = useShot(); const k = T('kıdem'); const walk = r(t, 2, 20, 'cubicInOut');
  return <AbsoluteFill>
    <Building label="ŞİRKET" color="#5E6A94" style={{ left: 170, top: 360, transform: 'scale(0.9)' }} />
    <Person s={1.5} style={{ left: 640 + walk * 400, top: 520 }} />
    <div style={{ position: 'absolute', left: 1000 + walk * 300, top: 600, transform: `rotate(${-10 + walk * 20}deg)` }}><Doc title="İSTİFA" style={{ position: 'relative', transform: 'scale(0.6)', transformOrigin: '0 0' }} /></div>
    <Pop at={k} style={{ left: 820, top: 160 }}><Bubble text="“Tazminat alamazsın!”" w={720} /></Pop>
    <Sfx at={2} name="swish" volume={0.25} />
  </AbsoluteFill>; };
const HalfTruth: React.FC = () => { const { t } = useShot(); const tear = r(t, 2, 10, 'cubicOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 560, top: 260, width: 400, height: 480, overflow: 'hidden', transform: `translateX(${-tear * 60}px) rotate(${-tear * 8}deg)` }}><div style={{ width: 800, height: 480, borderRadius: 20, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.2)', padding: 50, fontFamily: F.d, fontWeight: 900, fontSize: 64, color: C.ink }}>İSTİFA EDEN<br />TAZMİNAT<br />ALAMAZ…</div></div>
    <div style={{ position: 'absolute', left: 960, top: 260, width: 400, height: 480, overflow: 'hidden', transform: `translateX(${tear * 60}px) rotate(${tear * 8}deg)`, opacity: 1 - tear * 0.75 }}><div style={{ width: 800, height: 480, marginLeft: -400, borderRadius: 20, background: '#fff', padding: 50, fontFamily: F.d, fontWeight: 900, fontSize: 64, color: C.ink }}>İSTİFA EDEN<br />TAZMİNAT<br />ALAMAZ…</div></div>
    <Slam at={4} text="YARIM GERÇEK" size={130} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={2} name="paper" volume={0.4} />
  </AbsoluteFill>; };
const LawGlow: React.FC = () => { const { t } = useShot(); const p = r(t, 0, 8, 'backOut');
  return <AbsoluteFill>
    <Center><div style={{ width: 560, height: 680, borderRadius: 24, background: '#1F3FA8', boxShadow: `0 0 0 ${10 * r(t, 6, 8)}px ${C.gold}, 0 30px 80px rgba(15,23,42,0.25)`, transform: `scale(${0.5 + 0.5 * p})`, display: 'grid', placeItems: 'center' }}>
      <div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, color: '#fff' }}><div style={{ fontSize: 60 }}>İŞ KANUNU</div><div style={{ fontSize: 190, color: C.gold, letterSpacing: '-0.04em' }}>m.24</div></div>
    </div></Center>
    <Sfx at={0} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const Tilt: React.FC = () => { const { t } = useShot(); const tilt = -14 + r(t, 3, 14, 'backOut') * 28;
  return <AbsoluteFill>
    <Scale tilt={tilt} left="İŞVEREN" right="SEN" style={{ left: 510, top: 300 }} />
    <Slam at={2} text="HAKLI FESİH" size={130} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={3} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const Payout: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Stack n={10} x={760} y={740} s={260} t={t} at={0} />
    <CoinFlow t={t} at={2} from={[1500, 200]} to={[880, 640]} n={6} arc={120} />
    <Slam at={2} text="TAZMİNATINI AL" size={130} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={2} name="cash" volume={0.4} />
  </AbsoluteFill>; };
const WrongPaper: React.FC = () => { const { t, T } = useShot(); const i = T('imzalarsan'); const sign = r(t, i, 10, 'cubicInOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 560, top: 180, width: 800, height: 640, borderRadius: 20, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.2)', padding: 50 }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 50, color: C.red }}>TEK BİR YANLIŞ KAĞIT</div>
      {[0, 1, 2, 3].map((k) => <div key={k} style={{ marginTop: 28, height: 16, width: `${90 - k * 12}%`, borderRadius: 8, background: '#D5DBE7' }} />)}
      <div style={{ position: 'absolute', left: 50, bottom: 90, width: 400, height: 4, background: '#2A3352' }} />
      <svg width="420" height="100" viewBox="0 0 420 100" style={{ position: 'absolute', left: 50, bottom: 90 }}><path d="M10 70 C60 10, 90 90, 140 40 S220 20, 250 60 S330 80, 410 20" fill="none" stroke="#1F3FA8" strokeWidth="7" strokeLinecap="round" strokeDasharray="700" strokeDashoffset={700 * (1 - sign)} /></svg>
    </div>
    <Pen style={{ left: 640 + sign * 360, top: 520 - Math.sin(sign * 12) * 20, transform: 'rotate(30deg)' }} />
    <Sfx at={i} name="paper" volume={0.3} />
  </AbsoluteFill>; };
const YearsBurn: React.FC = () => { const { t, T } = useShot(); const y = T('yanar'); const burn = r(t, y, 16);
  return <AbsoluteFill>
    {Array.from({ length: 8 }, (_, i) => { const p = r(t, i * 1.4, 7, 'backOut'); return <div key={i} style={{ position: 'absolute', left: 660 + (i % 2) * 30, top: 760 - i * 70, width: 600, height: 64, borderRadius: 12, background: t >= y ? `rgb(${200 - burn * 150},${200 - burn * 170},${200 - burn * 170})` : C.white, boxShadow: '0 6px 0 rgba(15,23,42,0.12)', transform: `scale(${p})`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink }}>{2018 + i}</div>; })}
    {t >= y && <Flames t={t} style={{ left: 660, top: 520, opacity: r(t, y, 4) }} />}
    <Slam at={2} text="YILLARIN EMEĞİ" size={110} color={C.fg} style={{ left: 170, top: 100 }} />
    <Slam at={y} text="YANAR" size={150} color={C.red} style={{ left: 170, top: 260 }} />
    <Sfx at={y} name="impact" volume={0.45} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const LateSalary: React.FC = () => { const { t, T } = useShot(); const g = T('20'); const e = T('elden'); const s = T('sigortan'); const day = t < g ? 1 : Math.min(21, 1 + Math.floor((t - g) * 1.5));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 240, width: 440, height: 460, borderRadius: 28, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.2)', overflow: 'hidden' }}>
      <div style={{ height: 110, background: C.red, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff' }}>MAAŞ GÜNÜ</div>
      <div style={{ display: 'grid', placeItems: 'center', height: 350, fontFamily: F.d, fontWeight: 900, fontSize: 160, color: day > 1 ? C.red : C.ink }}>+{day - 1}</div>
    </div>
    {t >= g && <Pop at={g} style={{ left: 170, top: 730 }}><div style={{ padding: '12px 24px', borderRadius: 14, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.red }}>20 GÜN GECİKME</div></Pop>}
    {t >= e && <div style={{ position: 'absolute', left: 760, top: 260, transform: `scale(${r(t, e, 8, 'backOut')})` }}>
      <div style={{ position: 'relative', width: 560, height: 200, borderRadius: 18, background: '#8A93AD' }}><div style={{ position: 'absolute', left: 20, top: -30, fontFamily: F.d, fontWeight: 900, fontSize: 36, color: C.fg }}>MASA ALTI</div></div>
      <div style={{ position: 'absolute', left: 140 + (1 - r(t, e + 4, 10)) * -100, top: 180, width: 240, height: 110, borderRadius: 12, background: '#7ED3A8', border: '6px solid #3E9B6E', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#1E6B48' }}>ELDEN ₺</div>
    </div>}
    {t >= s && <div style={{ position: 'absolute', left: 1360, top: 260, width: 330, padding: 26, borderRadius: 20, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', transform: `scale(${r(t, s, 8, 'backOut')})` }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 30, color: C.ink }}>SGK PRİM GÜNÜ</div>
      <div style={{ marginTop: 14, height: 40, borderRadius: 10, background: C.panel2, overflow: 'hidden' }}><div style={{ height: '100%', width: `${100 - 60 * r(t, s + 4, 12)}%`, background: C.red }} /></div>
      <div style={{ marginTop: 10, fontFamily: F.u, fontWeight: 800, fontSize: 26, color: C.red }}>Düşük gösteriliyor</div>
    </div>}
    <Sfx at={g} name="alert" volume={0.3} /><Sfx at={e} name="cash" volume={0.25} /><Sfx at={s} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const MoreReasons: React.FC = () => { const { t, T } = useShot(); const items = [['FAZLA MESAİ ÖDENMİYOR', T('fazla mesailerin'), C.purple], ['RESMİ TATİL ÜCRETİ YOK', T('resmi tatil'), C.blue], ['YILLIK İZİN YOK', T('yıllık izinlerin'), C.teal], ['SİSTEMATİK MOBBİNG', T('mobbing'), C.red]] as const; const h = T('haklı fesih hakkın');
  return <AbsoluteFill>
    {items.map(([l, a, c], i) => t < a ? null : <div key={l} style={{ position: 'absolute', left: 170 + (i % 2) * 720, top: 200 + Math.floor(i / 2) * 230, width: 680, height: 190, borderRadius: 26, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.14)', borderLeft: `18px solid ${c}`, display: 'flex', alignItems: 'center', padding: '0 34px', fontFamily: F.d, fontWeight: 900, fontSize: 46, color: C.ink, transform: `scale(${r(t, a, 8, 'backOut')})` }}>
      {i === 3 ? <div style={{ position: 'relative', width: 120, height: 100, marginRight: 24 }}>{[0, 1, 2].map((k) => <Person key={k} s={0.42} color={k === 1 ? C.hi : '#8A93AD'} style={{ left: k * 40, top: 0 }} />)}</div> : <div style={{ width: 90, height: 90, marginRight: 24, borderRadius: 99, background: c, display: 'grid', placeItems: 'center', color: '#fff', fontSize: 54 }}>✕</div>}
      {l}
    </div>)}
    <Stamp t={t} at={h} text="HAKLI FESİH HAKKIN VAR" color={C.green} size={70} rot={-4} style={{ left: 300, top: 700 }} />
    {items.map(([l, a]) => <Sfx key={l} at={a} name="pop" volume={0.3} />)}<Sfx at={h} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const Barcode: React.FC = () => { const { t, T } = useShot(); const d = T('Hizmet'); const bars = Array.from({ length: 46 }, (_, i) => (i * 37) % 5 + 2);
  return <AbsoluteFill>
    <Win w={1100} h={600} style={{ left: 410, top: 200 }}>
      <div style={{ height: 80, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 34px', fontFamily: F.u, fontWeight: 800, fontSize: 32, color: '#fff' }}>e-Devlet · SGK Tescil ve Hizmet Dökümü</div>
      <div style={{ padding: 40, display: 'flex', gap: 40 }}>
        <div style={{ flex: 1 }}>{['İşyeri', 'Giriş tarihi', 'Prim günü', 'Kazanç'].map((x, i) => <div key={x} style={{ marginTop: i ? 20 : 0, display: 'flex', justifyContent: 'space-between', fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.fg, opacity: r(t, 4 + i * 3, 6) }}><span>{x}</span><span style={{ fontFamily: F.m, color: C.dim }}>••••</span></div>)}</div>
        <div style={{ width: 300 }}>{t >= d && <div style={{ display: 'flex', gap: 3, height: 140, alignItems: 'stretch' }}>{bars.map((w, i) => <div key={i} style={{ width: w, background: C.ink, opacity: i / bars.length < r(t, d, 14) ? 1 : 0 }} />)}</div>}<div style={{ marginTop: 10, fontFamily: F.u, fontWeight: 800, fontSize: 24, color: C.dim }}>BARKODLU BELGE</div></div>
      </div>
    </Win>
    <Label style={{ left: 410, top: 820 }} />
    <Sfx at={d} name="key" volume={0.25} />
  </AbsoluteFill>; };
const Backup: React.FC = () => { const { t, T } = useShot(); const files = [['DEKONT', T('dekontlarını'), C.blue], ['BORDRO', T('bordrolarını'), C.purple], ['VARDİYA', T('vardiya'), C.teal], ['E-POSTA', T('e-postalarını'), C.edv], ['YAZIŞMA', T('yazışmalarını'), C.hi]] as const; const y = T('yedekle'); const done = files.filter(([, a]) => t >= a + 12).length;
  return <AbsoluteFill>
    <Phone head="Kişisel telefon" style={{ left: 1260, top: 150, transform: 'scale(0.85)', transformOrigin: '0 0' }}>
      <div style={{ padding: 26, fontFamily: F.u, fontWeight: 800, fontSize: 28, color: C.fg }}>Yedek klasörü</div>
      <div style={{ margin: '0 26px', height: 22, borderRadius: 11, background: '#E3E7EF', overflow: 'hidden' }}><div style={{ height: '100%', width: `${done * 20}%`, background: C.teal }} /></div>
      <div style={{ margin: 26, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.teal }}>{done}/5</div>
      {t >= y && <div style={{ margin: '0 26px', padding: 18, borderRadius: 14, background: '#DDF6EE', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: C.green }}>Yedeklendi ✓</div>}
    </Phone>
    {files.map(([l, a, c], i) => { if (t < a) return null; const p = r(t, a + 2, 10, 'cubicInOut'); return p >= 1 ? null : <div key={l} style={{ position: 'absolute', left: 170 + i * 50 + p * (1340 - 170 - i * 50), top: 220 + i * 120 - p * (i * 120 - 160), padding: '18px 30px', borderRadius: 14, background: c, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#fff', transform: `scale(${1 - p * 0.5})` }}>{l}</div>; })}
    <Slam at={y} text="KENDİNE YEDEKLE" size={110} color={C.hi} style={{ left: 170, top: 820 }} />
    {files.map(([l, a]) => <Sfx key={l} at={a} name="swish" volume={0.2} />)}
  </AbsoluteFill>; };
const HRDesk: React.FC = () => { const { t, T } = useShot(); const n = T('net cevap'); const h = T('Haklı fesih gerekçelerim'); const e = T('imzalamıyorum'); const push = r(t, 2, 12, 'cubicOut'); const ans = 'Haklı fesih gerekçelerim mevcut, noter ihtarnamem dışında hiçbir standart istifa belgesi imzalamıyorum.';
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 120, top: 330, width: 640, height: 30, borderRadius: 10, background: '#8A5A12' }} />
    <Person s={1} color="#5E6A94" style={{ left: 160, top: 110 }} />
    <div style={{ position: 'absolute', left: 300 + push * 200, top: 230, transform: 'rotate(-6deg)' }}><div style={{ width: 230, height: 100, borderRadius: 10, background: '#fff', boxShadow: '0 10px 30px rgba(15,23,42,0.2)', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 26, color: C.red }}>İSTİFA DİLEKÇESİ</div></div>
    <Pop at={4} style={{ left: 820, top: 90 }}><Bubble text="“Tazminatı sonra aramızda hallederiz.”" w={820} /></Pop>
    {t >= n - 4 && <div style={{ position: 'absolute', left: 260, top: 460, width: 1240, padding: '34px 44px', borderRadius: 24, background: '#fff', borderLeft: `14px solid ${C.green}`, boxShadow: '0 24px 60px rgba(15,23,42,0.18)', transform: `scale(${0.8 + 0.2 * r(t, n - 4, 8)})`, transformOrigin: '0 0' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 14, fontFamily: F.u, fontWeight: 700, fontSize: 46, lineHeight: 1.3, color: C.fg }}>{typed(ans, t, h, e + 6)}</div>
    </div>}
    <Stamp t={t} at={e} text="İMZA YOK" color={C.red} size={64} style={{ left: 1200, top: 370 }} />
    <Sfx at={2} name="paper" volume={0.3} /><Sfx at={e} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const Fuse: React.FC = () => { const { t, T } = useShot(); const b = T('en büyük'); const f = r(t, 2, 30, 'linear');
  return <AbsoluteFill>
    <Stack n={7} x={1260} y={720} s={240} t={t} at={0} />
    <svg width="1920" height="1080" style={{ position: 'absolute' }}><path d="M200 760 Q500 600 800 760 T1240 700" fill="none" stroke="#2A3352" strokeWidth="10" strokeDasharray="1300" strokeDashoffset={-1300 * f} /></svg>
    {(() => { const x = 200 + f * 1040, y = 760 - Math.sin(f * Math.PI * 2) * 60; return <div style={{ position: 'absolute', left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: 99, background: C.gold, boxShadow: `0 0 40px 20px rgba(255,138,31,${0.4 + 0.3 * Math.sin(t)})` }} />; })()}
    <Slam at={b} text="EN BÜYÜK TUZAK" size={130} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={0} name="riser" volume={0.3} />
  </AbsoluteFill>; };
const TrapForm: React.FC = () => { const { t, T } = useShot(); const k = T('Kendi isteğimle'); const e = T('kesinlikle'); const y = T('yakarsın'); const burn = r(t, y, 16); const txt = '“Kendi isteğimle istifa ediyorum, hiçbir alacağım yoktur.”';
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 420, top: 160, width: 1080, height: 660, borderRadius: 20, background: `rgb(${255 - burn * 200},${255 - burn * 215},${255 - burn * 215})`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)', padding: 56, transform: `scale(${1 - burn * 0.08})` }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 52, color: C.ink }}>STANDART İSTİFA DİLEKÇESİ</div>
      <div style={{ marginTop: 34, padding: '18px 22px', borderRadius: 12, background: t >= k + 20 ? '#FDE2E4' : 'transparent', fontFamily: F.u, fontWeight: 800, fontSize: 46, lineHeight: 1.35, color: t >= k + 20 ? C.red : C.fg }}>{typed(txt, t, k, k + 20)}</div>
      <div style={{ position: 'absolute', left: 56, bottom: 90, width: 420, height: 4, background: '#2A3352' }} />
      <div style={{ position: 'absolute', left: 56, bottom: 50, fontFamily: F.u, fontWeight: 700, fontSize: 26, color: C.dim }}>İmza</div>
      {t >= e && <svg width="200" height="200" viewBox="0 0 100 100" style={{ position: 'absolute', left: 180, bottom: 40, transform: `scale(${r(t, e, 6, 'backOut')})` }}><path d="M15 15 L85 85 M85 15 L15 85" stroke={C.red} strokeWidth="14" strokeLinecap="round" /></svg>}
    </div>
    {t >= y && <Flames t={t} w={1080} h={360} style={{ left: 420, top: 520, opacity: r(t, y, 4) }} />}
    <Slam at={e} text="İMZALAMA" size={130} color={C.red} style={{ left: 1000, top: 60 }} />
    <Sfx at={e} name="impact" volume={0.45} /><Sfx at={y} name="impact" volume={0.35} />
  </AbsoluteFill>; };
const ToNotary: React.FC = () => { const { t, T } = useShot(); const n = T('notere'); const walk = r(t, n - 4, 18, 'cubicInOut');
  return <AbsoluteFill>
    <Building label="İŞYERİ" color="#8A93AD" style={{ left: 120, top: 360, transform: 'scale(0.75)', transformOrigin: '0 0' }} />
    {t >= n - 6 && <Building label="NOTER" color={C.purple} style={{ left: 1260, top: 300, transform: `scale(${0.9 * r(t, n - 6, 8, 'backOut')})`, transformOrigin: '50% 100%' }} />}
    <Person s={1.3} style={{ left: 480 + walk * 760, top: 540 }} />
    <div style={{ position: 'absolute', left: 140, top: 860, width: 1500, height: 12, borderRadius: 6, background: '#C9CFDF' }} />
    <Slam at={2} text="İŞİ BIRAKMADAN ÖNCE" size={100} color={C.hi} style={{ left: 170, top: 100 }} />
    <Sfx at={n} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const Notice: React.FC = () => { const { t, T } = useShot(); const lines = [['İş Kanunu m.24/2 gereği haklı fesih', T('24/2')], ['Somut gerekçeler tek tek', T('somut')], ['Kıdem + mesai + izin alacakları', T('kıdem tazminatı')], ['3 iş günü içinde IBAN’ıma ödeme', T('3 iş günü')]] as const; const g = T('3 iş günü'); const left = t < g ? 3 : Math.max(0, 3 - Math.floor((t - g) / 10));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 160, width: 1000, minHeight: 640, borderRadius: 20, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.2)', padding: 50, borderTop: `16px solid ${C.purple}` }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 52, color: C.ink }}>İHTARNAME</div>
      {lines.map(([l, a], i) => t < a ? null : <div key={l} style={{ marginTop: 26, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 800, fontSize: 40, color: C.fg }}><div style={{ width: 48, height: 48, borderRadius: 12, background: C.purple, color: '#fff', display: 'grid', placeItems: 'center', fontFamily: F.d, fontSize: 30 }}>{i + 1}</div>{typed(l, t, a, a + 12)}</div>)}
    </div>
    {t >= g && <div style={{ position: 'absolute', left: 1260, top: 220, width: 380, height: 380, borderRadius: 999, background: '#fff', border: `16px solid ${C.hi}`, display: 'grid', placeItems: 'center', transform: `scale(${r(t, g, 8, 'backOut')})` }}><div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, color: C.hi }}><div style={{ fontSize: 150, lineHeight: 1 }}>{left}</div><div style={{ fontSize: 34 }}>İŞ GÜNÜ</div></div></div>}
    {lines.map(([l, a]) => <Sfx key={l} at={a} name="key" volume={0.2} />)}
  </AbsoluteFill>; };
const OneCardDeck: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta'); const pull = r(t, k, 12, 'backOut');
  return <AbsoluteFill>
    {Array.from({ length: 6 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 260 + i * 18, top: 300 + i * 10, width: 420, height: 560, borderRadius: 26, background: i === 5 ? C.gold : C.panel2, border: '4px solid #fff', boxShadow: '0 10px 30px rgba(15,23,42,0.12)', transform: `rotate(${Math.sin(t / 3 + i) * (t < k ? 6 : 0)}deg)` }} />)}
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 820, top: 120 }} />
    {t >= k && <div style={{ position: 'absolute', left: 350 + pull * 500, top: 350, width: 780, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)', transform: `scale(${0.6 + 0.4 * pull}) rotate(${(1 - pull) * -8}deg)`, transformOrigin: '0 0' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>HAKLI FESİH KARTI</div>
      {['Madde 24 şartı', 'Delil yedeği', 'Noter ihtarı · 3 iş günü'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 36, opacity: r(t, k + 8 + i * 4, 6) }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
    </div>}
    <Sfx at={k} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const UnpaidTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="İŞVEREN ÖDEMEZSE?" size={110} color={C.red} style={{ left: 140, top: 170 }} />
    <div style={{ position: 'absolute', left: 180, top: 380, width: 480, height: 320, borderRadius: 40, background: '#8A5A12', transform: `rotate(${Math.sin(t / 8) * 3}deg)` }}><div style={{ position: 'absolute', left: 40, top: 110, fontFamily: F.d, fontWeight: 900, fontSize: 70, color: '#F4D9A6' }}>0 ₺</div></div>
    {t >= 12 && <div style={{ position: 'absolute', left: 1040, top: 330, width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', transform: `scale(${r(t, 12, 9, 'backOut')})` }}><div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, color: C.hi }}><div style={{ fontSize: 120 }}>% FAİZ</div><div style={{ fontSize: 44, color: C.fg }}>ile tahsil</div></div></div>}
  </AbsoluteFill>; };
const InterestQ: React.FC = () => { const { t, T } = useShot(); const f = T('faiziyle'); const g = r(t, f - 6, 20, 'cubicInOut');
  return <AbsoluteFill>
    <svg width="1100" height="560" viewBox="0 0 1100 560" style={{ position: 'absolute', left: 170, top: 300 }}>
      <line x1="40" y1="520" x2="1080" y2="520" stroke="#C9CFDF" strokeWidth="8" /><line x1="40" y1="20" x2="40" y2="520" stroke="#C9CFDF" strokeWidth="8" />
      <path d="M40 500 C300 480, 500 420, 700 300 S960 80, 1060 40" fill="none" stroke={C.green} strokeWidth="16" strokeLinecap="round" strokeDasharray="1400" strokeDashoffset={1400 * (1 - g)} />
    </svg>
    <div style={{ position: 'absolute', left: 1300, top: 300, fontFamily: F.d, fontWeight: 900, fontSize: 220, color: C.green, opacity: g }}>%</div>
    <Slam at={f} text="EN YÜKSEK FAİZLE?" size={100} color={C.hi} style={{ left: 170, top: 110 }} />
  </AbsoluteFill>; };
const Mediation: React.FC = () => { const { t, T } = useShot(); const a = T('Arabuluculuk'); const k = T('kimliğin'); const u = T('ücretsiz');
  return <AbsoluteFill>
    <Building label="ADLİYE" color="#2A3352" style={{ left: 170, top: 260 }} />
    {t >= a && <div style={{ position: 'absolute', left: 650, top: 300, padding: '20px 34px', borderRadius: 18, background: C.purple, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff', transform: `scale(${r(t, a, 8, 'backOut')})`, transformOrigin: '0 50%' }}>ARABULUCULUK BÜROSU</div>}
    {t >= k && <div style={{ position: 'absolute', left: 660, top: 460, transform: `scale(${0.7 * r(t, k, 8, 'backOut')})`, transformOrigin: '0 0' }}><IdCard style={{ position: 'relative' }} /></div>}
    {t >= k + 6 && <div style={{ position: 'absolute', left: 1040, top: 440, transform: `scale(${0.7 * r(t, k + 6, 8, 'backOut')}) rotate(4deg)`, transformOrigin: '0 0' }}><Doc title="İHTARNAME" style={{ position: 'relative' }} /></div>}
    {t >= u && <div style={{ position: 'absolute', left: 1360, top: 280, padding: '18px 34px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 56, color: '#fff', transform: `scale(${r(t, u, 8, 'backOut')})` }}>ÜCRETSİZ</div>}
    <Sfx at={a} name="pop" volume={0.3} /><Sfx at={u} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const Court: React.FC = () => { const { t, T } = useShot(); const tu = T('tutanağıyla'); const m = T('iş mahkemesinde'); const f = T('faiziyle'); const hit = r(t, m, 6, 'cubicIn');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 260, display: 'flex', gap: 40, alignItems: 'center' }}><Person s={1} style={{ position: 'relative' }} /><div style={{ width: 300, height: 30, borderRadius: 10, background: '#8A5A12' }} /><Person s={1} color="#5E6A94" style={{ position: 'relative' }} /></div>
    <Mark s={110} style={{ left: 450, top: 160, transform: `scale(${r(t, 2, 8, 'backOut')})` }} />
    {t >= tu && <div style={{ position: 'absolute', left: 200, top: 560, transform: `scale(${0.8 * r(t, tu, 8, 'backOut')})`, transformOrigin: '0 0' }}><Doc title="ANLAŞMAMA TUTANAĞI" style={{ position: 'relative' }} /></div>}
    {t >= m && <svg width="320" height="240" viewBox="0 0 130 100" style={{ position: 'absolute', left: 900, top: 180 + hit * 60, transform: `rotate(${-40 + hit * 40}deg)`, transformOrigin: '100% 100%' }}><rect x="10" y="10" width="70" height="34" rx="8" fill="#8A5A12" /><rect x="70" y="20" width="56" height="12" rx="6" fill="#8A5A12" /></svg>}
    {t >= m && <div style={{ position: 'absolute', left: 880, top: 520, width: 420, height: 30, borderRadius: 10, background: '#2A3352' }} />}
    {t >= f && <CoinFlow t={t} at={f} from={[1100, 520]} to={[400, 860]} n={10} arc={200} />}
    <Slam at={f} text="+ FAİZİYLE TAHSİL" size={100} color={C.green} style={{ left: 820, top: 660 }} />
    <Sfx at={2} name="alert" volume={0.3} /><Sfx at={m + 6} name="impact" volume={0.45} /><Sfx at={f} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const h = T('3 ila 4'); const m = T('iş mahkemesi'); const prog = t >= m ? 0.5 + 0.5 * r(t, m, 24) : t >= h ? 0.5 * r(t, h, 20) : 0;
  return <AbsoluteFill>
    <Slam at={0} text="SÜREÇ TAKVİMİ" size={120} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400, height: 20, borderRadius: 10, background: C.panel2 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400 * prog, height: 20, borderRadius: 10, background: C.teal }} />
    {t >= h && <Pop at={h} style={{ left: 260, top: 290 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.purple }}>3–4 HAFTA</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Zorunlu arabuluculuk en fazla</div></Pop>}
    {t >= m && <Pop at={m} style={{ left: 900, top: 600 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.green }}>İŞ MAHKEMESİ</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Kıdeme en yüksek mevduat faizi</div></Pop>}
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const b = T('BES'); const s = T('SGK');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 330, transform: `scale(${1 - r(t, b, 10) * 0.3})`, transformOrigin: '0 0' }}><Stack n={6} x={0} y={300} s={220} t={t} at={0} /><Mark ok s={110} style={{ left: 160, top: 0 }} /></div>
    {t >= b && <div style={{ position: 'absolute', left: 700, top: 300, transform: `scale(${r(t, b, 8, 'backOut')})` }}><svg width="360" height="280" viewBox="0 0 120 92"><ellipse cx="58" cy="52" rx="48" ry="36" fill="#F2A7B5" /><circle cx="96" cy="46" r="12" fill="#F2A7B5" /><rect x="44" y="12" width="26" height="6" rx="3" fill="#2A3352" /><rect x="28" y="82" width="12" height="10" fill="#F2A7B5" /><rect x="70" y="82" width="12" height="10" fill="#F2A7B5" /></svg><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 56, color: C.purple, textAlign: 'center' }}>BES</div></div>}
    {t >= s && <div style={{ position: 'absolute', left: 1180, top: 300, transform: `scale(${0.8 * r(t, s, 8, 'backOut')}) rotate(4deg)`, transformOrigin: '0 0' }}><Doc title="SGK ŞAHIS ÖDEMELERİ" style={{ position: 'relative' }} /></div>}
    <Slam at={b} text="UNUTULAN BİRİKİMLER" size={90} color={C.hi} style={{ left: 170, top: 110 }} />
    <Sfx at={b} name="pop" volume={0.3} /><Sfx at={s} name="pop" volume={0.3} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş (her vurguda yeni çekim) ──
  { at: 'İstifa eden', C: QuitMyth, sfx: 'impact', uses: ['kıdem'], host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'yarım gerçektir', C: HalfTruth, shake: true, host: [{ g: 'stop', e: 'ciddi' }] },
  { at: 'İş Kanunu', C: LawGlow, flash: true, host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'haklı fesih şartları', C: Tilt, host: [{ g: 'explain', e: 'mutlu' }] },
  { at: 'tazminatını alabilirsin', C: Payout, sfx: 'cash', host: [{ g: 'thumbs', e: 'mutlu' }] },
  { at: 'tek bir yanlış', C: WrongPaper, sfx: 'riser', uses: ['imzalarsan'], host: [{ g: 'stop', e: 'saskin', place: 'cornerL', flip: false }] },
  { at: 'yılların emeği', C: YearsBurn, uses: ['yanar'], host: [{ g: 'facepalm', e: 'uzgun' }] },
  // ── şartlar ──
  chapter('İlk hamle', { kicker: 'İlk hamle', title: 'Haklı fesih şartlarını doğrula', titleAt: 'haklı' }),
  { at: 'Maaşın sözleşmedeki', C: LateSalary, uses: ['20', 'elden', 'sigortan'], host: [{ g: 'explain' }, { at: 'elden', g: 'shrug', e: 'suphe' }] },
  { at: 'fazla mesailerin', C: MoreReasons, uses: ['resmi tatil', 'yıllık izinlerin', 'mobbing', 'haklı fesih hakkın'], host: [{ g: 'explain' }, { at: 'haklı fesih hakkın', g: 'thumbs', e: 'mutlu' }] },
  // ── delil ──
  chapter('Hemen ardından', { kicker: 'Hemen ardından', title: 'İşten ayrılmadan önce eksiksiz delil topla', titleAt: 'delil' }),
  { at: 'e-Devlet’ten barkodlu', C: Barcode, sfx: 'swish', uses: ['Hizmet'], host: [{ g: 'point' }] },
  { at: 'Banka maaş', C: Backup, uses: ['dekontlarını', 'bordrolarını', 'vardiya', 'e-postalarını', 'yazışmalarını', 'yedekle'], host: [{ g: 'explain' }, { at: 'yedekle', g: 'thumbs', e: 'goz-kirp' }] },
  { at: 'İnsan kaynakları sana', C: HRDesk, caption: false, uses: ['net cevap', 'Haklı fesih gerekçelerim', 'imzalamıyorum'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'net cevap', g: 'point', e: 'ciddi' }] },
  { at: 'Şimdi tüm tazminatı', C: Fuse, uses: ['en büyük'], host: [{ g: 'stop', e: 'saskin' }] },
  // ── tuzak ──
  chapter('Sıradaki hamle', { kicker: 'Sıradaki hamle', title: 'En büyük tuzağa sakın düşme', titleAt: 'en büyük', tone: 'red' }),
  { at: 'İnsan kaynaklarının önüne', C: TrapForm, uses: ['Kendi isteğimle', 'kesinlikle', 'yakarsın'], host: [{ g: 'explain', e: 'ciddi' }, { at: 'kesinlikle', g: 'stop', e: 'ciddi' }, { at: 'yakarsın', g: 'facepalm', e: 'uzgun' }] },
  ask('Senin işyerinde', { question: 'Senin işyerinde maaş gecikmesi, eksik sigorta ya da mesai yüzünden ayrılmak zorunda kalan oldu mu?', hintAt: 'aşağıya' }),
  // ── noter ──
  chapter('Atlamaman gereken', { kicker: 'Atlamaman gereken detay', title: 'Noterden haklı fesih ihtarnamesi gönder', titleAt: 'noterden' }),
  { at: 'İşe gitmeyi', C: ToNotary, uses: ['notere'], host: [{ g: 'point', e: 'normal' }] },
  { at: 'İhtarnamede İş', C: Notice, uses: ['24/2', 'somut', 'kıdem tazminatı', '3 iş günü'], host: [{ g: 'explain' }, { at: '3 iş günü', g: 'point', e: 'ciddi' }] },
  { at: 'Çoğu rehber', C: OneCardDeck, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Haklı fesih sırasını', {
    title: 'HAKLI FESİH SIRASI',
    items: [
      { text: 'Şartı doğrula (madde 24)', at: 'Haklı' },
      { text: 'Delilleri yedekle', at: 'sırasını' },
      { text: 'Standart istifa imzalama', at: 'eksiksiz' },
      { text: 'Noter ihtarnamesi gönder', at: 'adım' },
      { text: 'Gerekirse arabuluculuk', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'ÖDEMEZSE?',
  }),
  midCta('Yarın karşına', { at: 'abone', next: 'ÖDEMEZSE?', Teaser: UnpaidTeaser }),
  { at: 'Peki noter ihtarnamesine', C: InterestQ, uses: ['faiziyle'], host: [{ g: 'think', e: 'suphe' }] },
  // ── arabuluculuk ──
  chapter('Son aşamada', { kicker: 'Son aşamada', title: 'Arabuluculuk ve iş mahkemesi', titleAt: 'arabuluculuk' }),
  { at: 'İşveren ödeme yapmazsa', C: Mediation, uses: ['Arabuluculuk', 'kimliğin', 'ücretsiz'], host: [{ g: 'explain' }, { at: 'ücretsiz', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Anlaşma sağlanmazsa', C: Court, uses: ['tutanağıyla', 'iş mahkemesinde', 'faiziyle'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'iş mahkemesinde', g: 'slam', e: 'ciddi' }, { at: 'faiziyle', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['3 ila 4', 'iş mahkemesi'], host: [{ g: 'explain' }] },
  { at: 'Haklı fesihle', C: Bridge, uses: ['BES', 'SGK'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'BES', g: 'point', e: 'saskin' }] },
];
