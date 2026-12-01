/** VID_012 · Market raf/kasa fiyat farkı — videoya özel, canlı hareketli çekimler. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, Bubble, C, F, Person, Phone, Pop, Sfx, Shield, Slam, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, search, typed } from '../../tempo/kits';
import { Flash, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';

export const META: TempoMeta = {
  id: 'VID_012',
  title: 'Market Raf ve Kasa Fiyat Farkı Hakları Nelerdir? Etiket Şikayeti ve Para İadesi Rehberi',
  category: 'Tüketici · Fiyat etiketi',
  speed: { hookEnd: 'hemen bakalım', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'MARKET', lines: [{ text: 'RAFTA UCUZ' }, { text: 'KASADA PAHALI?', tone: 'red' }, { text: 'DÜŞÜK FİYAT', tone: 'gold' }], badge: 'MADDE 54', coins: true },
  endAt: 'Ekrandaki videoda',
};

/* ── bu videoya özel çizimler ── */
const Tag: React.FC<{ price: string; unit?: string; color?: string; s?: number; name?: string }> = ({ price, unit, color = C.gold, s = 1, name = 'Örnek Ürün 500 g' }) => (
  <div style={{ width: 300 * s, borderRadius: 14 * s, background: color, padding: `${14 * s}px ${20 * s}px`, boxShadow: '0 10px 24px rgba(15,23,42,0.18)' }}>
    <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 20 * s, color: C.ink }}>{name}</div>
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 54 * s, color: C.ink, letterSpacing: '-0.03em', whiteSpace: 'nowrap' }}>{price}</div>
    {unit && <div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 18 * s, color: C.ink }}>{unit}</div>}
    <div style={{ marginTop: 6 * s, display: 'flex', gap: 2 * s, height: 26 * s }}>{Array.from({ length: 28 }, (_, i) => <div key={i} style={{ width: ((i * 7) % 3 + 1) * s, background: C.ink }} />)}</div>
  </div>
);
const Pack: React.FC<{ h?: number; color?: string; label?: string; style?: React.CSSProperties }> = ({ h = 220, color = C.blue, label = '', style }) => (
  <div style={{ position: 'absolute', width: 150, height: h, borderRadius: 18, background: color, boxShadow: 'inset -14px 0 0 rgba(0,0,0,0.12)', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 28, color: '#fff', ...style }}>{label}</div>
);
const Shelf: React.FC<{ t: number }> = ({ t }) => (
  <>
    {[0, 1].map((row) => <div key={row} style={{ position: 'absolute', left: 140, top: 470 + row * 300, width: 1640, height: 22, borderRadius: 8, background: '#8A93AD' }} />)}
    {Array.from({ length: 8 }, (_, i) => <Bob key={i} amp={3} rot={1} phase={i} style={{ left: 170 + i * 200, top: 250 + (i % 2) * 30 }}><Pack h={220 - (i % 2) * 30} color={[C.blue, C.red, C.teal, C.purple][i % 4]} style={{ position: 'relative' }} /></Bob>)}
  </>
);
const Wallet: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div style={{ position: 'absolute', width: 300, height: 200, borderRadius: 30, background: '#8A5A12', boxShadow: '0 20px 40px rgba(15,23,42,0.25)', ...style }}><div style={{ position: 'absolute', right: -14, top: 70, width: 110, height: 70, borderRadius: 18, background: '#6E470E' }} /></div>
);

/* ════════ GİRİŞ (1.3x) ════════ */
const ShelfCheap: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Shelf t={t} />
    <Spring at={3} style={{ left: 760, top: 500 }}><Tag price="19,90 TL" /></Spring>
    <Rings t={t} x={910} y={600} color={C.green} max={220} from={4} />
    <Pop3 t={t} at={5} text="UCUZ!" size={140} color={C.green} style={{ left: 1200, top: 560 }} />
    <Sfx at={3} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const RegisterHigh: React.FC = () => { const { t } = useShot(); const v = 19.9 + 15 * r(t, 4, 14, 'cubicOut');
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, 16, 16)}px)` }}>
    <div style={{ position: 'absolute', left: 560, top: 260, width: 800, height: 480, borderRadius: 30, background: '#2A3352', boxShadow: '0 30px 80px rgba(15,23,42,0.3)' }}>
      <div style={{ margin: 40, height: 190, borderRadius: 18, background: '#10202A', display: 'grid', placeItems: 'center', fontFamily: F.m, fontWeight: 700, fontSize: 120, color: v > 30 ? '#FF6B76' : '#7CF0C9' }}>{v.toFixed(2).replace('.', ',')}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 12, margin: '0 40px' }}>{Array.from({ length: 12 }, (_, i) => <div key={i} style={{ height: 56, borderRadius: 10, background: '#3A4470', transform: `translateY(${Math.floor(t / 2 + i) % 6 === 0 ? 4 : 0}px)` }} />)}</div>
    </div>
    <Slam at={14} text="KASADA PAHALI" size={120} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={4} name="key" volume={0.3} /><Sfx at={16} name="alert" volume={0.4} />
  </AbsoluteFill>; };
const Excuse: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Bob amp={6} style={{ left: 300, top: 520 }}><Person s={1.6} color="#5E6A94" style={{ position: 'relative' }} /></Bob>
    <Spring at={2} style={{ left: 560, top: 260 }}><Bubble text="“Etiket eski kalmış, sistem ne diyorsa o.”" w={900} style={{ position: 'relative' }} /></Spring>
    <Spring at={10} style={{ left: 1300, top: 600 }}><div style={{ transform: `rotate(${Math.sin(t / 3) * 10}deg)` }}><Tag price="19,90" color="#C9CFDF" s={0.8} /></div></Spring>
    <Sfx at={2} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const Article54: React.FC = () => { const { t, T } = useShot(); const m = T('madde 54');
  return <AbsoluteFill>
    <Flock t={t} at={0} from={[200, 900]} to={[860, 520]} n={4} kind="note" every={1.5} dur={14} arc={200} />
    <Spring at={2} d={16} style={{ left: 660, top: 220 }}><div style={{ width: 600, height: 640, borderRadius: 24, background: C.edv, display: 'grid', placeItems: 'center', boxShadow: '0 30px 80px rgba(15,23,42,0.25)' }}><div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, color: '#fff' }}><div style={{ fontSize: 180, letterSpacing: '-0.04em' }}>6502</div><div style={{ fontSize: 48 }}>TÜKETİCİ KANUNU</div></div></div></Spring>
    {t >= m && <Pop3 t={t} at={m} text="MADDE 54" size={110} color={C.hi} style={{ left: 1300, top: 400 }} />}
    <Sfx at={2} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const LowWins: React.FC = () => { const { t, T } = useShot(); const g = T('geçerlidir'); const tilt = -16 + 32 * Math.min(1.05, sp(t, 4, 16));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 950, top: 300, width: 20, height: 480, borderRadius: 10, background: '#2A3352' }} />
    <div style={{ position: 'absolute', left: 560, top: 290, width: 800, height: 16, borderRadius: 8, background: '#2A3352', transform: `rotate(${tilt}deg)` }}>
      <div style={{ position: 'absolute', left: -110, top: 20, transform: `rotate(${-tilt}deg)` }}><Tag price="19,90" color={C.teal} s={0.7} /></div>
      <div style={{ position: 'absolute', right: -110, top: 20, transform: `rotate(${-tilt}deg)` }}><Tag price="34,90" color="#FDE2E4" s={0.7} /></div>
    </div>
    <Burst t={t} at={g} x={520} y={560} n={18} colors={[C.teal, C.gold, C.green]} />
    <Slam at={g} text="DÜŞÜK FİYAT GEÇERLİ" size={100} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={g} name="success" volume={0.3} />
  </AbsoluteFill>; };
const BackAndFine: React.FC = () => { const { t, T } = useShot(); const f = T('farkı'); const c = T('ceza');
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, c)}px)` }}>
    <Bob amp={4} style={{ left: 1180, top: 260 }}><Building label="MAĞAZA" color="#5E6A94" style={{ position: 'relative' }} /></Bob>
    <Wallet style={{ left: 220, top: 620 }} />
    <Flock t={t} at={f} from={[1380, 520]} to={[360, 680]} n={7} kind="note" every={1.6} dur={20} arc={240} />
    {t >= c && <div style={{ position: 'absolute', left: 1160, top: 380, border: `14px solid ${C.red}`, borderRadius: 16, padding: '4px 28px', fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.red, background: 'rgba(255,255,255,0.92)', transform: `rotate(-8deg) scale(${Math.max(0, sp(t, c, 10))})` }}>CEZA</div>}
    <Burst t={t} at={c} x={1390} y={460} />
    <Slam at={f} text="FARK GERİ + CEZA" size={100} color={C.hi} style={{ left: 170, top: 100 }} />
    <Sfx at={f} name="cash" volume={0.35} /><Sfx at={c} name="stamp" volume={0.45} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const Viewfinder: React.FC = () => { const { t, T } = useShot(); const items = [['ÜRÜN ADI', T('adı'), 900, 470], ['GRAMAJ', T('gramajı'), 1060, 470], ['BARKOD', T('barkod'), 960, 640], ['DÜŞÜK FİYAT', T('düşük fiyatı'), 960, 560]] as const; const f = T('fotoğraf çek');
  return <AbsoluteFill>
    <Bob amp={4} rot={0.5} style={{ left: 760, top: 420 }}><Tag price="19,90 TL" s={1.1} /></Bob>
    {[[600, 260], [1320, 260], [600, 820], [1320, 820]].map(([x, y], i) => <div key={i} data-free style={{ position: 'absolute', left: x - 30, top: y - 30, width: 60, height: 60, borderLeft: i % 2 ? 'none' : `8px solid ${C.fg}`, borderRight: i % 2 ? `8px solid ${C.fg}` : 'none', borderTop: i < 2 ? `8px solid ${C.fg}` : 'none', borderBottom: i >= 2 ? `8px solid ${C.fg}` : 'none', transform: `scale(${1 + Math.sin(t / 5) * 0.04})` }} />)}
    {items.map(([l, a, x, y], i) => t < a ? null : <React.Fragment key={l}><Rings t={t} x={x} y={y} color={C.hi} max={70} from={a} /><Spring at={a} style={{ left: 1420, top: 260 + i * 120 }}><div style={{ padding: '14px 26px', borderRadius: 14, background: C.hi, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>{l} ✓</div></Spring></React.Fragment>)}
    <Flash t={t} at={f} />
    <Pop3 t={t} at={f + 4} text="AYNI KAREDE" size={90} color={C.fg} style={{ left: 170, top: 110 }} />
    <Sfx at={f} name="click" volume={0.45} />{items.map(([l, a]) => <Sfx key={l} at={a} name="pop" volume={0.2} />)}
  </AbsoluteFill>; };
const CalmManager: React.FC = () => { const { t, T } = useShot(); const s = T('sakin');
  return <AbsoluteFill>
    <Bob amp={5} style={{ left: 260, top: 470 }}><Person s={1.5} color="#5E6A94" style={{ position: 'relative' }} /></Bob>
    <div style={{ position: 'absolute', left: 230, top: 400, padding: '8px 18px', borderRadius: 10, background: '#2A3352', fontFamily: F.u, fontWeight: 800, fontSize: 24, color: '#fff' }}>MÜDÜR</div>
    <Spring at={4} d={16} style={{ left: 640, top: 280 }}><div style={{ width: 1000, padding: '36px 46px', borderRadius: 26, background: '#fff', borderLeft: `14px solid ${C.blue}`, boxShadow: '0 24px 60px rgba(15,23,42,0.16)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 28, color: C.blue, letterSpacing: '0.06em' }}>6502 SAYILI KANUN</div>
      <div style={{ marginTop: 12, fontFamily: F.u, fontWeight: 800, fontSize: 48, lineHeight: 1.25, color: C.fg }}>Etiket ile kasa farklıysa düşük fiyat uygulanır.</div>
    </div></Spring>
    <div style={{ position: 'absolute', left: 640, top: 280 }}><Shine t={t} at={20} w={1000} h={220} r={26} /></div>
    {t >= s && <Spring at={s} style={{ left: 700, top: 620 }}><div style={{ padding: '16px 30px', borderRadius: 999, background: '#DDF6EE', fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.green }}>SAKİN ve NET</div></Spring>}
  </AbsoluteFill>; };
const BarcodeMatch: React.FC = () => { const { t, T } = useShot(); const f = T('fişini'); const e = T('eşleşmesi');
  return <AbsoluteFill>
    <Bob amp={4} style={{ left: 200, top: 300 }}><Tag price="19,90 TL" s={1.1} /></Bob>
    {t >= f && <Spring at={f} style={{ left: 1200, top: 200 }}><div style={{ width: 420, padding: 30, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.18)', fontFamily: F.m, fontSize: 26, color: C.fg }}><div style={{ fontWeight: 700 }}>KASA FİŞİ</div><div style={{ marginTop: 14 }}>Örnek Ürün   34,90</div><div style={{ marginTop: 14, display: 'flex', gap: 2, height: 40 }}>{Array.from({ length: 28 }, (_, i) => <div key={i} style={{ width: (i * 7) % 3 + 1, background: C.ink }} />)}</div><div style={{ marginTop: 10, fontSize: 18, color: C.dim }}>temsilî</div></div></Spring>}
    <Trail t={t} at={e} d="M520 560 C800 700, 1100 520, 1300 420" color={C.green} w={12} dur={16} />
    {t >= e + 12 && <Rings t={t} x={1300} y={420} color={C.green} max={120} from={e + 12} />}
    <Pop3 t={t} at={e + 8} text="EN GÜÇLÜ KANIT" size={96} color={C.green} style={{ left: 170, top: 820 }} />
    <Stamp t={t} at={f + 6} text="ATMA!" size={70} style={{ left: 1260, top: 600 }} />
    <Sfx at={e} name="swish" volume={0.3} /><Sfx at={e + 12} name="success" volume={0.3} />
  </AbsoluteFill>; };
const ReceiptAnswer: React.FC = () => { const { t, T } = useShot(); const n = T('net cevap'); const y = T('Fiyat Etiketi Yönetmeliği'); const e = T('kesin'); const roll = r(t, n - 4, 30, 'cubicOut'); const ans = 'Fiyat Etiketi Yönetmeliği gereği tüketici lehine olan düşük raf fiyatını uygulamak zorundasınız, faturamı kesin.';
  return <AbsoluteFill>
    <Bob amp={5} style={{ left: 150, top: 130 }}><Person s={1} color="#5E6A94" style={{ position: 'relative' }} /></Bob>
    <Spring at={2} style={{ left: 320, top: 100 }}><Bubble text="“Sistemde yeni fiyat geçiyor, bu fiyattan geçmek zorundayız.”" w={1000} style={{ position: 'relative' }} /></Spring>
    {t >= n - 4 && <div style={{ position: 'absolute', left: 300, top: 420, width: 1100, height: 470 * roll, overflow: 'hidden', background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.18)', borderTop: `10px dashed ${C.panel2}` }}>
      <div style={{ padding: '30px 44px' }}><div style={{ fontFamily: F.m, fontWeight: 700, fontSize: 28, color: C.green, letterSpacing: '0.06em' }}>SENİN NET CEVABIN</div><div style={{ marginTop: 14, fontFamily: F.u, fontWeight: 700, fontSize: 44, lineHeight: 1.3, color: C.fg }}>{typed(ans, t, y, e + 6)}</div></div>
    </div>}
    <Stamp t={t} at={e} text="FATURAMI KESİN" color={C.green} size={56} style={{ left: 1180, top: 820 }} />
    <Sfx at={n - 4} name="paper" volume={0.3} /><Sfx at={e} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const Whistle: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Bob amp={6} style={{ left: 1200, top: 280 }}><Building label="TİCARET" color={C.purple} style={{ position: 'relative' }} /></Bob>
    <Flock t={t} at={2} from={[260, 760]} to={[1400, 420]} n={5} kind="note" node={<div style={{ width: 120, height: 80, borderRadius: 12, background: '#fff', border: `5px solid ${C.red}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 24, color: C.red }}>İHBAR</div>} every={2.2} dur={20} arc={220} />
    <Pop3 t={t} at={1} text="CEZA BİLDİRİMİ" size={110} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={2} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const Inspect: React.FC = () => { const { t, T } = useShot(); const c = T('idari para cezası'); const walk = r(t, 2, 20, 'cubicInOut');
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, c)}px)` }}>
    <Bob amp={3} style={{ left: 1120, top: 280 }}><Building label="MAĞAZA" color="#5E6A94" style={{ position: 'relative' }} /></Bob>
    <Person s={1.4} color={C.purple} style={{ left: 300 + walk * 600, top: 500 }} />
    <div style={{ position: 'absolute', left: 330 + walk * 600, top: 470, padding: '6px 14px', borderRadius: 10, background: C.purple, fontFamily: F.u, fontWeight: 800, fontSize: 22, color: '#fff' }}>MÜFETTİŞ</div>
    <svg data-free width="200" height="200" viewBox="0 0 100 100" style={{ position: 'absolute', left: 500 + walk * 600 + Math.sin(t / 3) * 20, top: 380 }}><circle cx="40" cy="40" r="28" fill="rgba(191,211,242,0.5)" stroke="#2A3352" strokeWidth="8" /><path d="M60 60 L90 90" stroke="#2A3352" strokeWidth="12" strokeLinecap="round" /></svg>
    {t >= c && <Stamp t={t} at={c} text="ETİKET İHLALİ CEZASI" size={58} style={{ left: 1040, top: 720 }} />}
    <Flock t={t} at={c + 4} from={[1340, 500]} to={[1700, 220]} n={5} kind="coin" every={1.4} dur={16} arc={100} />
    <Sfx at={c} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const DiffBack: React.FC = () => { const { t, T } = useShot(); const h = T('Hakem'); const u = T('ücretsiz');
  return <AbsoluteFill>
    <Bob amp={4} style={{ left: 1200, top: 280 }}><Building label="HAKEM HEYETİ" color={C.purple} style={{ position: 'relative', transform: 'scale(0.85)', transformOrigin: '0 0' }} /></Bob>
    <Wallet style={{ left: 220, top: 620 }} />
    <Spring at={2} style={{ left: 200, top: 260 }}><div style={{ display: 'flex', gap: 20 }}><Tag price="19,90" color={C.teal} s={0.6} /><Tag price="34,90" color="#FDE2E4" s={0.6} /></div></Spring>
    <Flock t={t} at={h} from={[1380, 480]} to={[360, 680]} n={8} kind="note" every={1.6} dur={22} arc={260} />
    {t >= u && <Spring at={u} style={{ left: 760, top: 300 }}><div style={{ padding: '20px 40px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 64, color: '#fff' }}>ÜCRETSİZ İADE</div></Spring>}
    <Pop3 t={t} at={1} text="FARKI GERİ AL" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    <Sfx at={h} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const SwingTag: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta'); const sw = Math.sin(t / 6) * 6 * Math.exp(-Math.max(0, t - k) / 40);
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    {t >= k && <><svg data-free width="1920" height="1080" style={{ position: 'absolute' }}><path d={`M960 0 L${960 + Math.sin((sw * Math.PI) / 180) * 260} 300`} stroke="#8A93AD" strokeWidth="6" /></svg>
      <div style={{ position: 'absolute', left: 560, top: 300, width: 800, transformOrigin: '50% -300px', transform: `rotate(${sw}deg) scale(${Math.max(0, sp(t, k, 16))})` }}>
        <div style={{ position: 'relative', borderRadius: 28, background: C.gold, padding: 44, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
          <div style={{ position: 'absolute', left: 380, top: 16, width: 40, height: 40, borderRadius: 99, background: C.bg }} />
          <div style={{ marginTop: 30, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>ETİKET HAKKI KARTI</div>
          {['Rafı fotoğrafla', 'Fişi sakla', 'HFA + hakem heyeti'].map((l, i) => <div key={l} style={{ marginTop: 20, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 800, fontSize: 38, color: C.ink, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 4, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.ink, display: 'grid', placeItems: 'center', color: C.gold, fontWeight: 900 }}>✓</div>{l}</div>)}
        </div>
      </div></>}
    <Sfx at={k} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const ShrinkTeaser: React.FC = () => { const { t } = useShot(); const h = 300 - 60 * ((Math.sin(t / 8) + 1) / 2);
  return <AbsoluteFill>
    <Slam at={0} text="GİZLİ ZAM?" size={120} color={C.red} style={{ left: 140, top: 170 }} />
    <Pack h={h} color={C.red} label={`${Math.round(500 - (300 - h) * 0.8)} g`} style={{ left: 300, top: 700 - h }} />
    <div style={{ position: 'absolute', left: 500, top: 520 }}><Tag price="49,90" s={0.6} /></div>
    {t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.hi }}>GRAMAJ</div></Spring>}
  </AbsoluteFill>; };
const Shrinkflation: React.FC = () => { const { t, T } = useShot(); const g = T('gramaj'); const shrink = r(t, g, 16, 'cubicInOut');
  return <AbsoluteFill>
    <Pack h={320} color={C.blue} label="500 g" style={{ left: 400, top: 420 }} />
    <Pack h={320 - shrink * 70} color={C.blue} label={`${Math.round(500 - shrink * 50)} g`} style={{ left: 800, top: 420 + shrink * 70 }} />
    <div style={{ position: 'absolute', left: 380, top: 780 }}><Tag price="49,90" s={0.55} /></div>
    <div style={{ position: 'absolute', left: 780, top: 780 }}><Tag price="49,90" s={0.55} /></div>
    <svg data-free width="260" height="260" viewBox="0 0 100 100" style={{ position: 'absolute', left: 1100 + Math.sin(t / 4) * 40, top: 360 }}><circle cx="40" cy="40" r="28" fill="rgba(191,211,242,0.5)" stroke="#2A3352" strokeWidth="8" /><path d="M60 60 L90 90" stroke="#2A3352" strokeWidth="12" strokeLinecap="round" /></svg>
    <Slam at={g + 4} text="GRAMAJ OYUNU" size={110} color={C.red} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const UnitPrice: React.FC = () => { const { t, T } = useShot(); const u = T('kilo'); const b = T('bildirebilirsin');
  return <AbsoluteFill>
    <Bob amp={4} style={{ left: 200, top: 260 }}><Tag price="49,90 TL" unit={t >= u ? 'Birim fiyat: 110,89 TL/kg (temsilî)' : undefined} s={1.4} name="Örnek Ürün 450 g" /></Bob>
    {t >= u && <Rings t={t} x={420} y={560} color={C.hi} max={160} from={u} />}
    <div style={{ position: 'absolute', left: 1000, top: 300, opacity: 0.85 }}><Tag price="39,90 TL" color="#C9CFDF" s={1} name="Birim fiyat yok" /></div>
    {t >= b && <Spring at={b} style={{ left: 1040, top: 600 }}><Phone head="Bildir" style={{ position: 'relative', transform: 'scale(0.5)', transformOrigin: '0 0' }}><div style={{ margin: 30, padding: 24, borderRadius: 16, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.red }}>Birim fiyat gizli</div></Phone></Spring>}
    <Pop3 t={t} at={u} text="KG FİYATI ZORUNLU" size={90} color={C.hi} style={{ left: 170, top: 110 }} />
    <Sfx at={u} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const h = T('aynı hafta'); const a = T('ayrı'); const f = T('fark iaden');
  return <AbsoluteFill>
    <Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 200, top: 300, display: 'flex', gap: 14 }}>{['PZT', 'SAL', 'ÇAR', 'PER', 'CUM'].map((d, i) => <div key={d} style={{ width: 150, height: 150, borderRadius: 20, background: t >= h + i * 2 ? '#E5ECFF' : C.panel2, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink, transform: `scale(${t >= h + i * 2 ? Math.max(0, sp(t, h + i * 2, 10)) : 1})` }}>{d}</div>)}</div>
    {t >= a && Array.from({ length: 4 }, (_, i) => <Stamp key={i} t={t} at={a + i * 3} text="CEZA" size={44} rot={-10 + i * 6} style={{ left: 200 + i * 220, top: 520 + (i % 2) * 40 }} />)}
    {t >= f && <Spring at={f} style={{ left: 1150, top: 420 }}><Shield s={1} style={{ position: 'relative' }} /></Spring>}
    {t >= f && <Flock t={t} at={f} from={[1280, 520]} to={[1600, 820]} n={5} kind="note" every={1.6} dur={18} arc={140} />}
    {Array.from({ length: 4 }, (_, i) => <Sfx key={i} at={a + i * 3} name="stamp" volume={0.25} />)}
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const e = T('elektronik'); const s = T('servis');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 330 }}><div style={{ width: 360, height: 240, borderRadius: '20px 20px 60px 60px', border: '14px solid #2A3352', borderTop: 'none', position: 'relative' }}><div style={{ position: 'absolute', left: 60, top: 60, width: 220, height: 30, background: C.teal, borderRadius: 8 }} /></div></Spring>
    {t >= e && <Spring at={e} style={{ left: 760, top: 280 }}><div style={{ width: 340, height: 420, borderRadius: 30, background: '#fff', border: '10px solid #2A3352', position: 'relative' }}><div style={{ position: 'absolute', left: 60, top: 140, width: 220, height: 220, borderRadius: 999, border: '12px solid #8A93AD' }} /></div></Spring>}
    {t >= e && Array.from({ length: 3 }, (_, i) => { const p = ((t - e) / 24 + i / 3) % 1; return <div key={i} data-free style={{ position: 'absolute', left: 900 + i * 30, top: 260 - p * 160, width: 50, height: 50, borderRadius: 99, background: 'rgba(138,147,173,0.5)', opacity: 1 - p }} />; })}
    {t >= s && <Stamp t={t} at={s} text="“KULLANICI HATASI”" size={52} style={{ left: 700, top: 720 }} />}
    {t >= s + 8 && <Spring at={s + 8} style={{ left: 1300, top: 400 }}><div style={{ padding: '20px 36px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: '#fff' }}>6 AY KURALI</div></Spring>}
    <Sfx at={s} name="stamp" volume={0.4} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş ──
  { at: 'Market rafında', C: ShelfCheap, sfx: 'pop', host: [{ g: 'point', e: 'mutlu' }] },
  { at: 'kasada pahalı', C: RegisterHigh, shake: true, sfx: 'impact', host: [{ g: 'facepalm', e: 'saskin' }] },
  { at: 'kasiyer de', C: Excuse, host: [{ g: 'shrug', e: 'suphe' }] },
  { at: '6502 sayılı', C: Article54, flash: true, uses: ['madde 54'], host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'Tüketici lehine', C: LowWins, uses: ['geçerlidir'], host: [{ g: 'thumbs', e: 'mutlu' }] },
  { at: 'Kasada direnirlerse', C: BackAndFine, sfx: 'riser', uses: ['farkı', 'ceza'], host: [{ g: 'celebrate', e: 'mutlu' }] },
  // ── fotoğraf ──
  chapter('İlk aşamada', { kicker: 'İlk aşamada', title: 'Raftan ayrılmadan kanıt fotoğrafı çek', titleAt: 'kanıt' }),
  { at: 'Farkı gördüğün', C: Viewfinder, uses: ['adı', 'gramajı', 'barkod', 'düşük fiyatı', 'fotoğraf çek'], host: [{ g: 'explain' }, { at: 'fotoğraf çek', g: 'thumbs', e: 'goz-kirp' }] },
  // ── kanun + fiş ──
  chapter('Ardından', { kicker: 'Ardından', title: 'Sorumluya kanunu hatırlat, fişi al', titleAt: 'mağaza' }),
  { at: 'Mağaza müdürüne', C: CalmManager, uses: ['sakin'], host: [{ g: 'explain', e: 'normal' }] },
  { at: 'Düşük fiyattan satmayı', C: BarcodeMatch, uses: ['fişini', 'eşleşmesi'], host: [{ g: 'stop', e: 'ciddi' }, { at: 'eşleşmesi', g: 'point', e: 'mutlu' }] },
  { at: 'Kasiyer veya mağaza', C: ReceiptAnswer, caption: false, uses: ['net cevap', 'Fiyat Etiketi Yönetmeliği', 'kesin'], host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] },
  { at: 'Şimdi ceza bildirimine', C: Whistle, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  // ── HFA ──
  chapter('Hemen peşinden', { kicker: 'Hemen peşinden', title: 'HFA Mobil ya da e-Devlet şikayeti aç', titleAt: 'HFA' }),
  search('Telefonuna Haksız', { query: 'Haksız Fiyat Artışı Şikayet Bildirimi', type: 'Haksız', typeEnd: 'ekranını', result: { title: 'Haksız Fiyat Artışı Şikayet Bildirimi', org: 'Ticaret Bakanlığı' } }),
  form('Şikayet türü', {
    title: 'Şikayet Bildirimi',
    fields: [
      { label: 'Şikayet türü', value: 'Etiket ve Kasa Fiyat Farkı', at: 'Etiket' },
      { label: 'Market şube adı ve adresi', value: 'Örnek Market · ••• Şubesi', at: 'şube' },
      { label: 'Ekler', value: 'Raf fotoğrafı + kasa fişi', at: 'fotoğrafı' },
    ],
    save: { label: 'Gönder', at: 'gönder' }, success: 'Bildirim alındı',
  }),
  { at: 'Ticaret müdürlüğü', C: Inspect, uses: ['idari para cezası'], host: [{ g: 'slam', e: 'ciddi' }] },
  ask('Senin de başına', { question: 'Markette rafta ucuz görünüp kasada pahalı çıkan ürün senin de başına geldi mi?', hintAt: 'aşağıya' }),
  // ── fark iadesi ──
  chapter('Kritik kontrol', { kicker: 'Kritik kontrol', title: 'Fazla ödediğin farkı geri al', titleAt: 'farkı', tone: 'red' }),
  { at: 'Sadece ceza kestirmekle', C: DiffBack, uses: ['Hakem', 'ücretsiz'], host: [{ g: 'explain' }, { at: 'ücretsiz', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Çoğu rehber', C: SwingTag, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Kasa başında', {
    title: 'ETİKET HAKLARI KARTI',
    items: [
      { text: 'Rafı fotoğrafla (fiyat + barkod)', at: 'Kasa' },
      { text: 'Madde 54: düşük fiyat geçerli', at: 'adımları' },
      { text: 'Kasa fişini sakla', at: 'unutmamak' },
      { text: 'HFA Mobil / e-Devlet şikayet', at: 'etiket' },
      { text: 'Fark için hakem heyeti', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'GRAMAJ OYUNU',
  }),
  midCta('Yarın karşına', { at: 'abone', next: 'GRAMAJ OYUNU', Teaser: ShrinkTeaser }),
  { at: 'Peki fiyat farkı', C: Shrinkflation, uses: ['gramaj'], host: [{ g: 'think', e: 'suphe' }] },
  // ── gramaj ──
  chapter('Ve son olarak', { kicker: 'Ve son olarak', title: 'Gramaj ve gizli zam kontrolü', titleAt: 'gramaj' }),
  { at: 'Etikette birim', C: UnitPrice, uses: ['kilo', 'bildirebilirsin'], host: [{ g: 'explain' }, { at: 'bildirebilirsin', g: 'point', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['aynı hafta', 'ayrı', 'fark iaden'], host: [{ g: 'explain' }, { at: 'fark iaden', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Market kasasında', C: Bridge, uses: ['elektronik', 'servis'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'servis', g: 'shrug', e: 'saskin' }] },
];
