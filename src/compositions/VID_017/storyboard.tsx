/** VID_017 · Gizli abonelikler: iptal ve iade (iPhone, Android, banka) — videoya özel, canlı hareketli çekimler. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, C, F, Lock, Phone, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, table, typed } from '../../tempo/kits';
import { Label, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';

export const META: TempoMeta = {
  id: 'VID_017',
  title: 'Gizli Abonelikler Nasıl İptal Edilir ve Para İadesi Alınır? (iPhone, Android ve Banka)',
  category: 'Dijital · Abonelikler',
  speed: { hookEnd: 'çekimler kesilmez', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'GİZLİ ABONELİK', lines: [{ text: 'SİLDİN AMA' }, { text: 'HÂLÂ ÇEKİYOR', tone: 'red' }, { text: 'İPTAL + İADE', tone: 'gold' }], badge: '3 KATMAN', coins: true },
  endAt: 'Ekrandaki videoda',
};

/* ── bu videoya özel çizimler ── */
const App: React.FC<{ color: string; label: string; s?: number }> = ({ color, label, s = 1 }) => (
  <div style={{ width: 150 * s, height: 150 * s, borderRadius: 36 * s, background: color, display: 'grid', placeItems: 'center', boxShadow: '0 10px 24px rgba(15,23,42,0.2)', fontFamily: F.d, fontWeight: 900, fontSize: 54 * s, color: '#fff' }}>{label}</div>
);
const Bin: React.FC<{ style?: React.CSSProperties; open?: number }> = ({ style, open = 0 }) => (
  <div style={{ position: 'absolute', width: 260, height: 320, ...style }}>
    <div style={{ position: 'absolute', left: -10, top: 0, width: 280, height: 40, borderRadius: 12, background: '#5E6A94', transformOrigin: '0% 100%', transform: `rotate(${-open * 50}deg)` }} />
    <div style={{ position: 'absolute', left: 10, top: 46, width: 240, height: 274, borderRadius: '0 0 30px 30px', background: '#8A93AD' }}>{[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 50 + i * 60, top: 30, width: 14, height: 210, borderRadius: 7, background: '#6E789A' }} />)}</div>
  </div>
);
const Card: React.FC<{ s?: number; style?: React.CSSProperties; glow?: boolean }> = ({ s = 0.6, style, glow }) => <div style={{ position: 'absolute', transform: `scale(${s})`, transformOrigin: '0 0', ...style }}><BankCard glow={glow} style={{ position: 'relative' }} /></div>;
const Steps: React.FC<{ t: number; items: Array<[string, number]>; color?: string }> = ({ t, items, color = C.blue }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>{items.map(([l, a], i) => <div key={l} style={{ padding: '16px 20px', borderRadius: 14, background: t >= a ? color : '#F6F7FB', color: t >= a ? '#fff' : C.dim, fontFamily: F.u, fontWeight: 800, fontSize: 26, transform: `scale(${t >= a && t < a + 6 ? 1.04 : 1})`, transition: 'none' }}>{i > 0 ? '› ' : ''}{l}</div>)}</div>
);

/* ════════ GİRİŞ (1.3x) ════════ */
const FreeTrial: React.FC = () => { const { t } = useShot(); const open = r(t, 4, 10, 'backOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 760, top: 420, width: 400, height: 300, borderRadius: 20, background: C.red }}><div style={{ position: 'absolute', left: 180, top: 0, width: 40, height: 300, background: C.gold }} /></div>
    <div style={{ position: 'absolute', left: 740, top: 360 - open * 120, width: 440, height: 80, borderRadius: 16, background: '#B8232F', transform: `rotate(${-open * 18}deg)` }}><div style={{ position: 'absolute', left: 200, top: 0, width: 40, height: 80, background: C.gold }} /></div>
    {['FOTO', 'FİT', 'AI', 'MÜZİK'].map((l, i) => <Flock key={l} t={t} at={6 + i * 1.5} from={[960, 420]} to={[300 + i * 440, 220]} n={1} kind="note" node={<App color={[C.blue, C.teal, C.purple, C.hi][i]} label={l} s={0.8} />} dur={14} arc={120} />)}
    <Pop3 t={t} at={2} text="ÜCRETSİZ DENEME" size={100} color={C.green} style={{ left: 170, top: 820 }} />
    <Sfx at={4} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const ToTrash: React.FC = () => { const { t } = useShot(); const drag = r(t, 2, 14, 'cubicInOut');
  return <AbsoluteFill>
    <Bin open={r(t, 4, 6) * (1 - r(t, 16, 6))} style={{ left: 1140, top: 420 }} />
    <div style={{ position: 'absolute', left: 400 + drag * 830, top: 360 - Math.sin(drag * Math.PI) * 200 + drag * 60, transform: `scale(${1 - drag * 0.5}) rotate(${drag * 30}deg)`, opacity: drag >= 1 ? 0 : 1 }}><App color={C.purple} label="AI" /></div>
    <Pop3 t={t} at={16} text="SİLDİN" size={120} color={C.fg} style={{ left: 170, top: 100 }} />
    <Sfx at={16} name="paper" volume={0.35} />
  </AbsoluteFill>; };
const EveryMonth: React.FC = () => { const { t } = useShot(); const m = Math.min(5, Math.floor(t / 5));
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, 0) + jolt(t, 10)}px)` }}>
    <Card s={0.7} style={{ left: 200, top: 400 }} />
    <div style={{ position: 'absolute', left: 1240, top: 300, width: 400, height: 400, borderRadius: 28, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.18)', overflow: 'hidden' }}><div style={{ height: 100, background: C.red, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff' }}>{['OCAK', 'ŞUBAT', 'MART', 'NİSAN', 'MAYIS', 'HAZİRAN'][m]}</div><div style={{ display: 'grid', placeItems: 'center', height: 300, fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.red }}>-•••,•• TL</div></div>
    {Array.from({ length: 6 }, (_, i) => <Flock key={i} t={t} at={i * 5} from={[400, 500]} to={[1440, 420]} n={2} kind="note" every={1.4} dur={16} arc={200} />)}
    <Slam at={2} text="HER AY ÇEKİM" size={110} color={C.red} style={{ left: 170, top: 100 }} />
    {Array.from({ length: 6 }, (_, i) => <Sfx key={i} at={i * 5} name="cash" volume={0.18} />)}
  </AbsoluteFill>; };
const HiddenPipe: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Bin style={{ left: 260, top: 420 }} />
    <Card s={0.6} style={{ left: 1200, top: 460 }} />
    <svg data-free width="1920" height="1080" style={{ position: 'absolute' }}><path d="M520 600 C800 900, 1000 900, 1240 620" fill="none" stroke="#8A93AD" strokeWidth="26" strokeLinecap="round" /><path d="M520 600 C800 900, 1000 900, 1240 620" fill="none" stroke={C.gold} strokeWidth="10" strokeDasharray="20 30" strokeDashoffset={-t * 6} /></svg>
    <Pop3 t={t} at={4} text="SİLMEK YETMEZ" size={110} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={4} name="alert" volume={0.35} />
  </AbsoluteFill>; };
const Layers: React.FC = () => { const { t, T } = useShot(); const k = T('kesilmez');
  return <AbsoluteFill>
    {[['TELEFON', C.blue], ['MAĞAZA', C.purple], ['BANKA', C.red]].map(([l, c], i) => <Spring key={l} at={i * 3} style={{ left: 560 + i * 30, top: 300 + i * 150 }}><div style={{ width: 800, height: 130, borderRadius: 24, background: c as string, display: 'flex', alignItems: 'center', padding: '0 40px', fontFamily: F.d, fontWeight: 900, fontSize: 56, color: '#fff', boxShadow: i === 2 ? `0 0 0 ${8 + Math.sin(t / 2) * 6}px rgba(229,48,61,0.3)` : 'none', transform: `translateX(${Math.sin(t / 6 + i) * 10}px)` }}>{l}</div></Spring>)}
    <Slam at={k} text="KESİLMEZ" size={140} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={k} name="impact" volume={0.4} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const NotEnough: React.FC = () => { const { t, T } = useShot(); const d = T('durdurmaz');
  return <AbsoluteFill>
    <Bin open={1} style={{ left: 300, top: 360 }} />
    <Bob amp={8} style={{ left: 330, top: 220 }}><App color={C.teal} label="FİT" s={1} /></Bob>
    {t >= d && <div style={{ position: 'absolute', left: 800, top: 380, fontFamily: F.d, fontWeight: 900, fontSize: 140, color: C.red, transform: `rotate(-6deg) scale(${Math.max(0, sp(t, d, 10))})` }}>✕ DURMAZ</div>}
    <Sfx at={d} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const TwoPhones: React.FC = () => { const { t, T } = useShot(); const ios = [['Ayarlar', T('Ayarlar')], ['Apple Kimliği', T('Apple')], ['Abonelikler', T('Abonelikler')]] as [string, number][]; const and = [['Google Play Store', T('Google')], ['Profil simgesi', T('profil')], ['Ödemeler ve abonelikler', T('Ödemeler')], ['Abonelikler', T('sekmesine')]] as [string, number][];
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 260, top: 130, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.ink }}>iPhone</div>
    <Phone head="Ayarlar" style={{ left: 200, top: 200, transform: 'scale(0.85)', transformOrigin: '0 0' }}><div style={{ padding: 20 }}><Steps t={t} items={ios} color={C.blue} /></div></Phone>
    <div style={{ position: 'absolute', left: 1000, top: 130, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.ink, opacity: t >= and[0][1] ? 1 : 0.3 }}>Android</div>
    <Phone head="Play Store" style={{ left: 940, top: 200, transform: 'scale(0.85)', transformOrigin: '0 0', opacity: t >= and[0][1] ? 1 : 0.35 }}><div style={{ padding: 20 }}><Steps t={t} items={and} color={C.green} /></div></Phone>
    {[...ios, ...and].map(([l, a]) => <Sfx key={l + a} at={a} name="click" volume={0.25} />)}
  </AbsoluteFill>; };
const WebSites: React.FC = () => { const { t, T } = useShot(); const items = [['SPOR', T('spor'), C.teal], ['TASARIM', T('tasarım'), C.hi], ['YAPAY ZEKA', T('yapay zeka'), C.purple]] as const; const m = T('mobil bankacılığa');
  return <AbsoluteFill>
    <Card s={0.6} style={{ left: 170, top: 420 }} />
    {items.map(([l, a, c], i) => t < a ? null : <React.Fragment key={l}><Spring at={a} style={{ left: 900 + i * 300, top: 260 + (i % 2) * 120 }}><div style={{ width: 240, height: 180, borderRadius: 20, background: c, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 34, color: '#fff', boxShadow: '0 12px 30px rgba(15,23,42,0.18)' }}>{l}<div style={{ fontSize: 18 }}>web sitesi</div></div></Spring><Flock t={t} at={a + 2} from={[400, 520]} to={[1020 + i * 300, 350 + (i % 2) * 120]} n={3} kind="coin" every={2} dur={16} arc={140} /></React.Fragment>)}
    {t >= m && <Spring at={m} style={{ left: 300, top: 120 }}><div style={{ padding: '14px 30px', borderRadius: 999, background: C.blue, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>MOBİL BANKACILIK</div></Spring>}
    <Pop3 t={t} at={1} text="MAĞAZA DIŞI" size={100} color={C.hi} style={{ left: 170, top: 820 }} />
  </AbsoluteFill>; };
const Recurring: React.FC = () => { const { t, T } = useShot(); const k = T('kapat'); const ms = ['Örnek Spor Sitesi', 'Temsilî Tasarım', 'Örnek AI Aracı', 'Bilinmeyen İşyeri'];
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 410, top: 180 }}><Win w={1100} h={640} style={{ position: 'relative' }}>
      <div style={{ height: 76, background: C.blue, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: '#fff' }}>Mobil Şube · Tekrarlayan Ödeme Yönetimi</div>
      {ms.map((m, i) => { const off = t >= k + i * 2; return <div key={m} style={{ margin: '20px 30px 0', padding: '18px 24px', borderRadius: 14, background: '#F6F7FB', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.fg }}><span>{m}</span><div style={{ width: 110, height: 58, borderRadius: 99, background: off ? '#C9CFDF' : C.teal, position: 'relative' }}><div style={{ position: 'absolute', top: 6, left: off ? 6 : 58, width: 46, height: 46, borderRadius: 99, background: '#fff' }} /></div></div>; })}
    </Win></Spring>
    <Label style={{ left: 410, top: 840 }} />
    <Burst t={t} at={k + 8} x={1400} y={500} n={14} colors={[C.teal, C.gold]} />
    {ms.map((m, i) => <Sfx key={m} at={k + i * 2} name="click" volume={0.25} />)}
  </AbsoluteFill>; };
const SupportChat: React.FC = () => { const { t, T } = useShot(); const n = T('net cevap'); const a = T('Açık onayım'); const e = T('başlatacağım'); const ans = 'Açık onayım olmadan yenilenen ve hiç kullanmadığım dönemin iadesini talep ediyorum, aksi halde bankamdan ters ibraz başlatacağım.';
  return <AbsoluteFill>
    <Win w={1400} h={740} style={{ left: 260, top: 140 }}>
      <div style={{ height: 70, background: '#2A3352', display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: '#fff' }}>Platform Destek</div>
      <div style={{ margin: '28px 30px 0', maxWidth: 940, padding: '22px 28px', borderRadius: '26px 26px 26px 6px', background: '#E3E7EF', fontFamily: F.u, fontWeight: 700, fontSize: 34, lineHeight: 1.3, color: C.fg, transform: `scale(${Math.max(0, sp(t, 2, 12))})`, transformOrigin: '0 0' }}>Deneme süreniz bittiği için otomatik yenilendi; politikamız gereği iade yapmıyoruz.</div>
      {t >= n - 4 && <div style={{ position: 'absolute', right: 30, top: 280, width: 1000, padding: '22px 28px', borderRadius: '26px 26px 6px 26px', background: '#DDF6EE', border: `4px solid ${C.green}`, fontFamily: F.u, fontWeight: 800, fontSize: 36, lineHeight: 1.3, color: C.fg, transform: `scale(${Math.max(0, sp(t, n - 4, 12))})`, transformOrigin: '100% 0' }}><div style={{ fontSize: 24, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>{typed(ans, t, a, e + 6)}</div>}
    </Win>
    <Stamp t={t} at={e} text="YOKSA TERS İBRAZ" color={C.green} size={54} style={{ left: 300, top: 760 }} />
    <Sfx at={2} name="notify" volume={0.3} /><Sfx at={e} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const MoneyBack: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Card s={0.7} glow style={{ left: 200, top: 400 }} />
    <Flock t={t} at={2} from={[1600, 300]} to={[400, 520]} n={8} kind="note" every={1.4} dur={20} arc={220} />
    <Pop3 t={t} at={1} text="İADE İSTE" size={120} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={2} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const AppleRefund: React.FC = () => { const { t, T } = useShot(); const h = T('48'); const a = T('reportaproblem'); const i = T('İade İste'); const y = T('yenilemek');
  return <AbsoluteFill>
    {t >= h && <Spring at={h} style={{ left: 170, top: 260 }}><div style={{ width: 280, height: 280, borderRadius: 999, background: '#fff', border: `14px solid ${C.hi}`, display: 'grid', placeItems: 'center' }}><div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, color: C.hi }}><div style={{ fontSize: 100, lineHeight: 1 }}>48</div><div style={{ fontSize: 28 }}>SAAT</div></div></div></Spring>}
    {t >= a && <Spring at={a} style={{ left: 560, top: 200 }}><Win w={1100} h={560} style={{ position: 'relative' }}>
      <div style={{ margin: 30, padding: '18px 28px', borderRadius: 999, border: `4px solid ${C.blue}`, fontFamily: F.m, fontSize: 34, color: C.fg }}>{typed('reportaproblem.apple.com', t, a, a + 14)}</div>
      {t >= i && <div style={{ margin: '0 30px', display: 'inline-block', padding: '18px 34px', borderRadius: 14, background: C.blue, fontFamily: F.u, fontWeight: 900, fontSize: 32, color: '#fff', transform: `scale(${t < i + 5 ? 0.92 : 1})` }}>İade İste</div>}
      {t >= y && <div style={{ margin: 30, display: 'flex', alignItems: 'center', gap: 20, fontFamily: F.u, fontWeight: 800, fontSize: 32, color: C.fg }}><div style={{ width: 50, height: 50, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>Aboneliği yenilemek istemedim</div>}
    </Win></Spring>}
    <Label style={{ left: 560, top: 780 }} />
    <Sfx at={i} name="click" volume={0.4} /><Sfx at={y} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const PlayRefund: React.FC = () => { const { t, T } = useShot(); const items = [['Ödemeler Geçmişi', T('Ödemeler Geçmişi')], ['Sorun Bildir', T('Sorun')], ['İade Talep Et', T('İade Talep')]] as [string, number][];
  return <AbsoluteFill>
    <Phone head="Play Store" style={{ left: 760, top: 150, transform: 'scale(0.9)', transformOrigin: '50% 0' }}><div style={{ padding: 22 }}><Steps t={t} items={items} color={C.green} /></div></Phone>
    <Burst t={t} at={items[2][1] + 4} x={960} y={500} n={14} colors={[C.green, C.gold]} />
    {items.map(([l, a]) => <Sfx key={l} at={a} name="click" volume={0.3} />)}
  </AbsoluteFill>; };
const LayerCard: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta'); const out = r(t, k, 14, 'cubicOut');
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    {['MAĞAZA', 'BANKA', 'İADE'].map((l, i) => <div key={l} style={{ position: 'absolute', left: 200 + out * i * 20, top: 340 + i * 40 + out * i * 150, width: 460, height: 120, borderRadius: 22, background: [C.purple, C.red, C.green][i], display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff', transform: `rotate(${(1 - out) * (i - 1) * 4}deg)` }}>{i + 1}. {l}</div>)}
    {t >= k && <Spring at={k + 6} d={16} style={{ left: 820, top: 320 }}><div style={{ width: 860, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>ABONELİK TEMİZLİĞİ</div>
      {['Mağazadan iptal', 'Bankada tekrarlayan ödeme kapat', '48 saatte iade · yoksa ters ibraz'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 34, transform: `scale(${Math.max(0, sp(t, k + 12 + i * 4, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
    </div></Spring>}
    <Sfx at={k} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const ShieldTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="BİR DAHA ASLA" size={120} color={C.red} style={{ left: 140, top: 170 }} />
    <Bob amp={8} style={{ left: 220, top: 380 }}><Shield s={1.2} style={{ position: 'relative' }} /></Bob>
    {t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.hi }}>KALKAN</div></Spring>}
  </AbsoluteFill>; };
const TrapGift: React.FC = () => { const { t, T } = useShot(); const k = T('kalkanı');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 760, top: 440, width: 400, height: 300, borderRadius: 20, background: C.red }}><div style={{ position: 'absolute', left: 180, top: 0, width: 40, height: 300, background: C.gold }} /></div>
    <svg data-free width="200" height="300" viewBox="0 0 100 150" style={{ position: 'absolute', left: 860, top: 160 + Math.sin(t / 3) * 20 }}><path d="M50 0 V90 Q50 130 20 120" fill="none" stroke="#2A3352" strokeWidth="10" strokeLinecap="round" /></svg>
    <Pop3 t={t} at={2} text="DENEME TUZAĞI" size={110} color={C.red} style={{ left: 170, top: 100 }} />
    <Slam at={k} text="KALICI KALKAN?" size={100} color={C.hi} style={{ left: 170, top: 820 }} />
  </AbsoluteFill>; };
const VirtualCard: React.FC = () => { const { t, T } = useShot(); const m = T('ana kartını'); const o = T('kullanacağın'); const lim = t >= o && t < o + 30 ? Math.min(1, (t - o) / 8) : t >= o + 30 ? Math.max(0, 1 - (t - o - 30) / 8) : 0;
  return <AbsoluteFill>
    {t >= m && <Spring at={m} style={{ left: 170, top: 300 }}><div style={{ position: 'relative', width: 420, height: 400, borderRadius: 30, background: '#2A3352' }}><Card s={0.55} style={{ left: 50, top: 60 }} /><Lock s={0.6} style={{ left: 290, top: 250 }} /></div></Spring>}
    <Bob amp={6} style={{ left: 760, top: 300 }}><div style={{ width: 560, height: 350, borderRadius: 30, border: `6px dashed ${C.teal}`, background: 'rgba(15,175,147,0.08)', padding: 40, boxShadow: `0 0 ${20 + lim * 40}px rgba(15,175,147,${0.2 + lim * 0.4})` }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 50, color: C.teal }}>SANAL KART</div><div style={{ marginTop: 30, fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.fg }}>Limit</div><div style={{ marginTop: 10, height: 24, borderRadius: 12, background: '#E3E7EF' }}><div style={{ width: `${lim * 100}%`, height: '100%', borderRadius: 12, background: C.teal }} /></div><div style={{ marginTop: 10, fontFamily: F.m, fontWeight: 700, fontSize: 34, color: lim > 0 ? C.teal : C.red }}>{lim > 0 ? 'AÇIK' : '0 TL'}</div></div></Bob>
    <Flock t={t} at={o + 40} from={[1600, 200]} to={[1100, 400]} n={3} kind="coin" every={2} dur={10} arc={60} />
    <Burst t={t} at={o + 50} x={1100} y={420} n={12} colors={[C.red, '#9AA6C0']} />
    <Pop3 t={t} at={1} text="SÜRPRİZ ÇEKİM BİTER" size={86} color={C.green} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const a = T('3 ila 7'); const b = T('30 ila 45'); const prog = t >= b ? 0.5 + 0.5 * r(t, b, 22) : t >= a ? 0.5 * r(t, a, 18) : 0;
  return <AbsoluteFill>
    <Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400, height: 20, borderRadius: 10, background: C.panel2 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400 * prog, height: 20, borderRadius: 10, background: C.teal }} />
    <Card s={0.2} style={{ left: 200 + 1400 * prog - 56, top: 470 }} />
    {t >= a && <Spring at={a} style={{ left: 260, top: 600 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.blue }}>3–7 İŞ GÜNÜ</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Mağaza iadesi (genellikle)</div></Spring>}
    {t >= b && <Spring at={b} style={{ left: 980, top: 600 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.green }}>30–45 GÜN</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Banka harcama itirazı</div></Spring>}
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const h = T('hiç üye'); const ti = T('ters ibraz');
  return <AbsoluteFill>
    <Card s={0.55} glow style={{ left: 170, top: 360 }} />
    {t >= h && <Spring at={h} style={{ left: 780, top: 300 }}><div style={{ width: 380, height: 280, borderRadius: 20, background: '#2A3352', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 100, color: '#FF6B76' }}>???</div></Spring>}
    {t >= h && <Flock t={t} at={h + 2} from={[400, 460]} to={[960, 420]} n={3} kind="note" every={1.6} dur={14} arc={140} />}
    {t >= ti && <Flock t={t} at={ti} from={[960, 420]} to={[400, 460]} n={5} kind="note" every={1.4} dur={16} arc={200} />}
    <Slam at={ti} text="TERS İBRAZ" size={120} color={C.hi} style={{ left: 1200, top: 420 }} />
    <Sfx at={ti} name="cash" volume={0.35} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş ──
  { at: 'Ücretsiz deneme', C: FreeTrial, sfx: 'pop', host: [{ g: 'point', e: 'mutlu' }] },
  { at: 'sildiğin', C: ToTrash, sfx: 'whoosh', host: [{ g: 'shrug', e: 'normal' }] },
  { at: 'her ay', C: EveryMonth, shake: true, host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'Çoğu kişi', C: HiddenPipe, host: [{ g: 'stop', e: 'saskin', place: 'cornerL', flip: false }] },
  { at: 'banka katmanını', C: Layers, flash: true, uses: ['kesilmez'], host: [{ g: 'slam', e: 'ciddi' }] },
  // ── mağaza ──
  chapter('İlk nokta', { kicker: 'İlk nokta', title: 'Uygulama mağazasından abonelikleri kapat', titleAt: 'mağazasından' }),
  { at: 'Sadece uygulamayı', C: NotEnough, uses: ['durdurmaz'], host: [{ g: 'stop', e: 'ciddi' }] },
  { at: 'iPhone’da', C: TwoPhones, uses: ['Ayarlar', 'Apple', 'Abonelikler', 'Google', 'profil', 'Ödemeler', 'sekmesine'], host: [{ g: 'explain' }] },
  table('Aktif listedeki', {
    brand: 'Abonelikler', title: 'Aktif Abonelikler', columns: ['Uygulama', 'Ücret', 'İşlem'], widths: [40, 24, 36],
    rows: [
      { cells: ['Örnek Fotoğraf', '•••,•• TL/ay', { pill: 'Aboneliği İptal Et', tone: 'danger' }], at: 'Aktif' },
      { cells: ['Temsilî Fitness', '•••,•• TL/ay', { pill: 'Aboneliği İptal Et', tone: 'danger' }], at: 'kullanmadığın' },
    ],
    focus: { row: 0, at: 'İptal' }, slam: { text: 'BİTİŞ TARİHİNİ GÖR', at: 'bitiş' },
  }),
  // ── banka ──
  chapter('İkinci nokta', { kicker: 'İkinci nokta', title: 'Web sitelerinin kart çekimlerini bankadan kes', titleAt: 'web' }),
  { at: 'Uygulama mağazası dışındaki', C: WebSites, uses: ['spor', 'tasarım', 'yapay zeka', 'mobil bankacılığa'], host: [{ g: 'explain' }] },
  { at: 'Kartlarım', C: Recurring, uses: ['kapat'], host: [{ g: 'point' }, { at: 'kapat', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Dijital platform', C: SupportChat, caption: false, uses: ['net cevap', 'Açık onayım', 'başlatacağım'], host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Şimdi iade', C: MoneyBack, sfx: 'swish', host: [{ g: 'celebrate', e: 'mutlu' }] },
  // ── iade ──
  chapter('Üçüncü nokta', { kicker: 'Üçüncü nokta', title: 'Yeni yenilenen ödemeyi geri iste', titleAt: 'yenilenen' }),
  { at: 'Haberin olmadan', C: AppleRefund, uses: ['48', 'reportaproblem', 'İade İste', 'yenilemek'], host: [{ g: 'explain' }] },
  { at: 'Google Play’de', C: PlayRefund, uses: ['Ödemeler Geçmişi', 'Sorun', 'İade Talep'], host: [{ g: 'point' }, { at: 'İade Talep', g: 'thumbs', e: 'mutlu' }] },
  ask('Senin kart ekstrende', { question: 'Unuttuğun bir uygulama yüzünden aylarca gizlice para çekildiği oldu mu?', hintAt: 'aşağıya' }),
  // ── banka itirazı ──
  chapter('Dördüncü nokta', { kicker: 'Dördüncü nokta', title: 'Site iade etmezse banka itirazı', titleAt: 'banka', tone: 'red' }),
  form('Yabancı bir web', {
    brand: 'Mobil Şube', title: 'Harcama İtirazı',
    fields: [
      { label: 'Durum', value: 'İptal ettiğim halde çekim yapıldı', at: 'iptal' },
      { label: 'Ek', value: 'İptal ekran görüntüsü', at: 'ekran' },
    ],
    save: { label: 'Ters İbraz Başlat', at: 'ters' }, success: 'İtiraz alındı',
  }),
  { at: 'Çoğu rehber', C: LayerCard, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Tüm iptal yollarını', {
    title: 'GİZLİ ABONELİK TEMİZLEME',
    items: [
      { text: 'iPhone / Android abonelikler', at: 'Tüm' },
      { text: 'Bankada tekrarlayan ödemeler', at: 'iptal' },
      { text: '48 saat içinde iade iste', at: 'yollarını' },
      { text: 'Gerekirse ters ibraz', at: 'gizli' },
      { text: 'Denemede sanal kart', at: 'temizleme' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'KALICI KALKAN',
  }),
  midCta('Yarın karşına', { at: 'abone', next: 'KALICI KALKAN', Teaser: ShieldTeaser }),
  { at: 'Bir daha hiçbir', C: TrapGift, uses: ['kalkanı'], host: [{ g: 'think', e: 'suphe' }] },
  // ── sanal kart ──
  chapter('Son nokta', { kicker: 'Son nokta', title: 'Kalıcı sanal kart kalkanı', titleAt: 'sanal' }),
  { at: 'Bundan sonra hiçbir', C: VirtualCard, uses: ['ana kartını', 'kullanacağın'], host: [{ g: 'explain' }, { at: 'kullanacağın', g: 'thumbs', e: 'goz-kirp' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['3 ila 7', '30 ila 45'], host: [{ g: 'explain' }] },
  { at: 'Unutulan dijital', C: Bridge, uses: ['hiç üye', 'ters ibraz'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'hiç üye', g: 'stop', e: 'saskin' }] },
];
