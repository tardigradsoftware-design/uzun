/** VID_023 · Elden maaş ve eksik SGK primi — ispat, gizli ihbar, haklı fesih, 5 yıl geriye. Yüksek tempo + efekt kataloğu. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, Building, C, Doc, F, Person, Phone, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, midCta, search, table } from '../../tempo/kits';
import { Label, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, jolt, sp } from '../../tempo/fx';
import { Caret, Nodes, Odometer, Polaroid, Scramble, Scrubber, StrikeReplace, Typing, WordSpot, crash } from '../../tempo/fx2';

export const META: TempoMeta = {
  id: 'VID_023',
  title: 'Elden Maaş ve Eksik SGK Primi Nasıl İspatlanır? Şikayet ve Tazminat Rehberi',
  category: 'İş hukuku · Eksik prim',
  speed: { hookEnd: 'yasal yolu var', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'ELDEN MAAŞ', lines: [{ text: 'EKSİK SİGORTA' }, { text: 'EMEKLİLİĞİN ERİYOR', tone: 'red' }, { text: 'GİZLİ İHBAR', tone: 'gold' }], badge: 'ALO 170', coins: true },
  endAt: 'Ekrandaki videoda',
};

/* ── bu videoya özel çizimler ── */
const Envelope: React.FC<{ s?: number; label?: string }> = ({ s = 1, label = 'ELDEN' }) => (
  <div style={{ position: 'relative', width: 260 * s, height: 160 * s, borderRadius: 12 * s, background: '#F4E1B5', border: `${5 * s}px solid #B87900`, overflow: 'hidden' }}>
    <svg width="100%" height="100%" viewBox="0 0 260 160" preserveAspectRatio="none" style={{ position: 'absolute' }}><path d="M0 0 L130 90 L260 0" fill="none" stroke="#B87900" strokeWidth="6" /></svg>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 10 * s, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 26 * s, color: '#8A5A12' }}>{label}</div>
  </div>
);
const Card: React.FC<{ s?: number; style?: React.CSSProperties }> = ({ s = 0.55, style }) => <div style={{ position: 'absolute', transform: `scale(${s})`, transformOrigin: '0 0', ...style }}><BankCard style={{ position: 'relative' }} /></div>;
const Bars: React.FC<{ t: number; at: number; vals: number[]; cut?: number; colors?: string[]; style?: React.CSSProperties; labels?: string[] }> = ({ t, at, vals, cut = 1, colors = [C.blue], style, labels }) => (
  <div style={{ position: 'absolute', display: 'flex', alignItems: 'flex-end', gap: 30, height: 420, ...style }}>{vals.map((v, i) => { const h = v * Math.max(0, sp(t, at + i * 2, 12)) * (i === vals.length - 1 ? cut : 1); return <div key={i} style={{ textAlign: 'center' }}><div style={{ width: 140, height: h, borderRadius: '14px 14px 0 0', background: colors[i % colors.length] }} />{labels && <div style={{ marginTop: 10, fontFamily: F.d, fontWeight: 900, fontSize: 28, color: C.dim }}>{labels[i]}</div>}</div>; })}</div>
);

/* ════════ GİRİŞ ════════ */
const Split: React.FC = () => { const { t } = useShot(); // Flock ikiye bölünür
  return <AbsoluteFill>
    <Card s={0.6} style={{ left: 200, top: 520 }} />
    <div style={{ position: 'absolute', left: 1300, top: 560 }}><Envelope s={1.2} /></div>
    <Flock t={t} at={1} from={[960, 160]} to={[370, 600]} n={3} kind="note" every={1.4} dur={14} arc={60} />
    <Flock t={t} at={2} from={[960, 160]} to={[1450, 620]} n={5} kind="note" every={1.2} dur={14} arc={60} />
    <div style={{ position: 'absolute', left: 230, top: 440, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.blue }}>BANKAYA: ASGARİ</div>
    <Sfx at={1} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const UnderTable: React.FC = () => { const { t } = useShot(); const slide = r(t, 2, 10, 'cubicInOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 400, top: 380, width: 1100, height: 40, borderRadius: 14, background: '#8A5A12' }} />
    <div style={{ position: 'absolute', left: 500, top: 420, width: 30, height: 360, background: '#6E470E' }} /><div style={{ position: 'absolute', left: 1370, top: 420, width: 30, height: 360, background: '#6E470E' }} />
    <div style={{ position: 'absolute', left: 560 + slide * 600, top: 560 }}><Envelope /></div>
    <Pop3 t={t} at={4} text="ELDEN" size={150} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={2} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const Severance: React.FC = () => { const { t } = useShot(); // TYP-53
  return <AbsoluteFill><StrikeReplace t={t} at={2} from="KIDEM: %100" to="KIDEM: YARI YARIYA" size={100} style={{ left: 200, top: 380 }} /><Sfx at={2} name="swish" volume={0.3} /></AbsoluteFill>; };
const Pension: React.FC = () => { const { t } = useShot(); const cut = 1 - 0.5 * r(t, 10, 10, 'cubicOut'); // DAT-38 Stacked Bar Morph
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, 12)}px)` }}>
    <Bars t={t} at={0} vals={[400, 400]} cut={cut} colors={[C.teal, C.red]} labels={['OLMASI GEREKEN', 'SENİN EMEKLİLİĞİN']} style={{ left: 600, top: 380 }} />
    <Pop3 t={t} at={10} text="YARI YARIYA ERİYOR" size={96} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={12} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const Hidden: React.FC = () => { const { t } = useShot(); // TYP-51
  return <AbsoluteFill>
    <Bob amp={8} style={{ left: 300, top: 420 }}><Person s={1.5} style={{ position: 'relative' }} /></Bob>
    <div style={{ position: 'absolute', left: 280, top: 380, width: 200, height: 70, borderRadius: 30, background: '#2A3352', transform: `scaleX(${Math.max(0, sp(t, 4, 10))})` }} />
    <Scramble t={t} at={6} text="KİMLİK: GİZLİ" size={110} color={C.green} style={{ left: 700, top: 440 }} d={12} />
  </AbsoluteFill>; };
const Inspector: React.FC = () => { const { t } = useShot(); const c = crash(t); // CAM-14
  return <AbsoluteFill style={{ transform: `translateX(${c.x}px) scale(${c.s})` }}>
    <Rings t={t} x={700} y={560} color={C.blue} max={300} />
    <Person s={1.6} color={C.purple} style={{ left: 600, top: 420 }} />
    <svg data-free width="240" height="240" viewBox="0 0 100 100" style={{ position: 'absolute', left: 820 + Math.sin(t / 3) * 30, top: 380 }}><circle cx="40" cy="40" r="28" fill="rgba(191,211,242,0.5)" stroke="#2A3352" strokeWidth="8" /><path d="M60 60 L90 90" stroke="#2A3352" strokeWidth="12" strokeLinecap="round" /></svg>
    <Pop3 t={t} at={4} text="RESMİ MÜFETTİŞ" size={110} color={C.blue} style={{ left: 170, top: 100 }} />
    <Sfx at={0} name="impact" volume={0.45} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const EV: Array<[string, string]> = [['MAAŞ TEKLİFİ E-POSTASI', '#E5ECFF'], ['ELDEN ÖDEME MESAJLARI', '#DDF6EE'], ['NAKİT YATIRMA DEKONTLARI', '#FFF1CC'], ['ELDEN ÖDEME PUSULASI', '#F3E9FF']];
const Evidence: React.FC<{ n: number }> = ({ n }) => { const { t } = useShot(); // CMP-67 Polaroid Scatter
  return <AbsoluteFill>
    {EV.slice(0, n).map(([l, c], i) => <div key={l} style={{ position: 'absolute', left: 150 + i * 420, top: 300 + (i % 2) * 70, transform: `scale(${i === n - 1 ? Math.max(0, sp(t, 0, 12)) : 1})` }}><Polaroid label={l} color={c} rot={[-5, 4, -3, 5][i]} w={340}>{i === 1 ? <div style={{ padding: 14, borderRadius: 12, background: '#25D366', color: '#fff', fontFamily: F.u, fontWeight: 800, fontSize: 18 }}>“Kalanı elden”</div> : i === 2 ? <div style={{ fontFamily: F.m, fontWeight: 700, fontSize: 26, color: C.ink }}>+ •.••• TL</div> : <Doc title="" style={{ position: 'relative', transform: 'scale(0.5)' }} />}</Polaroid></div>)}
    <Sfx at={0} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const E1: React.FC = () => <Evidence n={1} />; const E2: React.FC = () => <Evidence n={2} />; const E3: React.FC = () => <Evidence n={3} />; const E4: React.FC = () => <Evidence n={4} />;
const BossExcuse: React.FC = () => { const { t } = useShot(); // UI-30
  return <AbsoluteFill>
    <Bob amp={4} style={{ left: 150, top: 380 }}><Person s={1.3} color="#5E6A94" style={{ position: 'relative' }} /></Bob>
    <div style={{ position: 'absolute', left: 420, top: 280 }}><Typing t={t} at={1} text="“Sigortanı yüksek gösterirsek eline daha az geçer, senin iyiliğin için.”" size={48} w={1200} /></div>
    <Sfx at={1} name="notify" volume={0.3} />
  </AbsoluteFill>; };
const NetAnswer: React.FC = () => { const { t, T } = useShot(); const e = T('istiyorum'); const ans = 'Eksik prim hem kıdem tazminatımı hem emekli maaşımı yakıyor, maaşımın tamamının gerçek tutardan yatırılmasını istiyorum.'; // TYP-60
  return <AbsoluteFill>
    <Spring at={0} d={12} origin="0% 0%" style={{ left: 200, top: 240 }}><div style={{ width: 1300, padding: '40px 50px', borderRadius: 28, background: '#fff', borderLeft: `16px solid ${C.green}`, boxShadow: '0 30px 80px rgba(15,23,42,0.18)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 16, fontFamily: F.u, fontWeight: 800, fontSize: 54, lineHeight: 1.3 }}><WordSpot t={t} at={0} end={e + 4} text={ans} /></div>
    </div></Spring>
    <Stamp t={t} at={e} text="GERÇEK MAAŞ" color={C.green} size={64} style={{ left: 1240, top: 780 }} />
    <Sfx at={e} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const MaskOn: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Bob amp={6} style={{ left: 760, top: 300 }}><Shield s={1.3} style={{ position: 'relative' }} /></Bob><Pop3 t={t} at={2} text="GİZLİ DENETİM" size={110} color={C.hi} style={{ left: 170, top: 100 }} /><Sfx at={2} name="whoosh" volume={0.3} /></AbsoluteFill>; };
const Alo170: React.FC = () => { const { t, T } = useShot(); const c = T('CİMER'); const g = T('kimliği gizli'); // UI-27 Redaction
  return <AbsoluteFill>
    <Phone head="Arama" style={{ left: 170, top: 150, transform: 'scale(0.8)', transformOrigin: '0 0' }}><div style={{ textAlign: 'center', marginTop: 80, fontFamily: F.d, fontWeight: 900, fontSize: 120, color: C.fg }}><Caret t={t} at={0} end={8} text="170" /></div><div style={{ textAlign: 'center', fontFamily: F.u, fontWeight: 800, fontSize: 24, color: C.dim }}>ALO 170 · Çalışma Hayatım</div></Phone>
    {t >= c && <Spring at={c} style={{ left: 640, top: 200 }}><Win w={1000} h={460} style={{ position: 'relative' }}><div style={{ height: 76, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>e-Devlet · CİMER</div><div style={{ margin: 30, fontFamily: F.u, fontWeight: 800, fontSize: 32 }}>Kurum: Çalışma ve Sosyal Güvenlik Bakanlığı</div><div style={{ margin: '0 30px', display: 'flex', gap: 14, alignItems: 'center', fontFamily: F.u, fontWeight: 800, fontSize: 32 }}>İhbar eden: <span style={{ display: 'inline-block', width: 340 * Math.min(1, Math.max(0, sp(t, g, 10))), height: 40, borderRadius: 6, background: C.ink }} /></div></Win></Spring>}
    <Label style={{ left: 640, top: 680 }} />
    {t >= g && <Pop3 t={t} at={g} text="KİMLİK GİZLİ" size={90} color={C.green} style={{ left: 640, top: 760 }} />}
    <Sfx at={0} name="key" volume={0.3} /><Sfx at={g} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const JustCause: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 240 }}><div style={{ width: 520, height: 620, borderRadius: 24, background: '#1F3FA8', display: 'grid', placeItems: 'center' }}><div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, color: '#fff' }}><div style={{ fontSize: 56 }}>İŞ KANUNU</div><div style={{ fontSize: 150, color: C.gold }}>24/2</div></div></div></Spring>
    <Stamp t={t} at={6} text="KESİN HAKLI FESİH" color={C.green} size={70} style={{ left: 820, top: 440 }} />
    <Sfx at={6} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const Path: React.FC = () => { const { t, T } = useShot(); const m = T('meslek odalarından'); // DAT-36 + DAT-32
  return <AbsoluteFill>
    <Nodes t={t} at={0} step={5} pts={[{ x: 300, y: 300, label: 'NOTER', color: C.purple }, { x: 900, y: 300, label: 'ARABULUCU', color: C.blue }, { x: 1500, y: 300, label: 'İŞ MAHKEMESİ', color: '#2A3352' }]} links={[[0, 1], [1, 2]]} />
    {t >= m && <><Bars t={t} at={m} vals={[180, 300]} colors={['#9AA6C0', C.green]} labels={['BORDRO', 'EMSAL ÜCRET']} style={{ left: 300, top: 420 }} /><Odometer t={t} at={m + 8} value={420000} size={110} color={C.green} suffix="TL" style={{ left: 900, top: 600 }} /><div style={{ position: 'absolute', left: 900, top: 740, fontFamily: F.u, fontWeight: 700, fontSize: 28, color: C.dim }}>gerçek maaştan kıdem · temsilî</div></>}
    <Sfx at={m + 8} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const CardTip: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta');
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    <Bob amp={8} style={{ left: 220, top: 420 }}><Envelope s={1.1} /></Bob>
    {t >= k && <Spring at={k} d={16} style={{ left: 760, top: 320 }}><div style={{ position: 'relative', width: 900, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>EKSİK PRİM KARTI</div>
      {['Prime Esas Kazanç kontrolü', 'Delil: e-posta, mesaj, dekont', 'ALO 170 gizli ihbar · 24/2 fesih'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 34, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 3, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
      <Shine t={t} at={k + 20} w={900} h={360} r={28} />
    </div></Spring>}
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const BackTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Slam at={0} text="GEÇMİŞ PRİMLER?" size={110} color={C.hi} style={{ left: 140, top: 170 }} />{t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 100, color: C.hi }}>5 YIL</div></Spring>}<div style={{ position: 'absolute', left: 200, top: 400, fontFamily: F.d, fontWeight: 900, fontSize: 200, color: C.blue }}>{2025 - Math.min(5, Math.floor(t / 4))}</div></AbsoluteFill>; };
const Rewind: React.FC = () => { const { t } = useShot(); const y = 2025 - Math.min(5, Math.floor(t / 3)); // TIM-84 Rewind Tape
  return <AbsoluteFill>
    <AbsoluteFill data-free style={{ background: 'repeating-linear-gradient(0deg, rgba(15,23,42,0.04) 0 2px, transparent 2px 6px)' }} />
    <div style={{ position: 'absolute', left: 660, top: 320, fontFamily: F.d, fontWeight: 900, fontSize: 240, color: C.hi }}>{y}</div>
    <svg data-free width="220" height="120" viewBox="0 0 220 120" style={{ position: 'absolute', left: 820, top: 640, transform: `translateX(${-Math.abs(Math.sin(t / 3)) * 30}px)` }}><path d="M110 10 L10 60 L110 110 Z M210 10 L110 60 L210 110 Z" fill={C.hi} /></svg>
    <Sfx at={0} name="riser" volume={0.3} />
  </AbsoluteFill>; };
const FiveYears: React.FC = () => { const { t, T } = useShot(); const f = T('faiziyle');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 320, display: 'flex', gap: 20 }}>{[1, 2, 3, 4, 5].map((y) => <div key={y} style={{ width: 160, height: 140, borderRadius: 18, display: 'grid', placeItems: 'center', background: t >= y * 3 ? C.teal : C.panel2, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink, transform: `scale(${t >= y * 3 ? Math.min(1.05, Math.max(0, sp(t, y * 3, 10))) : 1})` }}>{y}. YIL</div>)}</div>
    <Bob amp={4} style={{ left: 1200, top: 260 }}><Building label="SGK" color={C.blue} style={{ position: 'relative' }} /></Bob>
    {t >= f && <Flock t={t} at={f} from={[600, 400]} to={[1400, 420]} n={8} kind="coin" every={1} dur={14} arc={160} />}
    <Pop3 t={t} at={f} text="FAİZİYLE TAMAMLAT" size={96} color={C.green} style={{ left: 170, top: 620 }} />
    <Sfx at={f} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const a = T('tutanak'); const b = T('3 ila 4'); const c = T('5 yıl'); const p = t >= c ? 1 : t >= b ? 0.66 : t >= a ? 0.33 : 0;
  return <AbsoluteFill>
    <Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    <Scrubber p={p} w={1400} marks={[{ at: 0.33, label: 'TUTANAK', color: C.purple }, { at: 0.66, label: '3–4 HAFTA', color: C.blue }, { at: 1, label: '5 YIL PRİM', color: C.green }]} style={{ left: 260, top: 440 }} />
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const k = T('kendi isteğinle'); const n = T('noter');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 340 }}><Shield s={1} style={{ position: 'relative' }} /></Spring>
    {t >= k && <Pop3 t={t} at={k} text="İSTİFA + TAZMİNAT" size={90} color={C.green} style={{ left: 560, top: 300 }} />}
    {t >= n && <Spring at={n} style={{ left: 1200, top: 420 }}><Doc title="NOTER İHTARNAMESİ" style={{ position: 'relative' }} /></Spring>}
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Patronun maaşının', C: Split, sfx: 'whoosh', host: [{ g: 'point', e: 'normal' }] },
  { at: 'kalanını elden', C: UnderTable, host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'kıdem tazminatın', C: Severance, host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'emekli maaşın', C: Pension, shake: true, host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'işten atılma', C: Hidden, host: [{ g: 'explain', e: 'goz-kirp' }] },
  { at: 'resmi müfettiş', C: Inspector, flash: true, host: [{ g: 'thumbs', e: 'mutlu' }] },
  chapter('İlk nokta', { kicker: 'İlk nokta', title: 'e-Devlet’ten gerçek prim matrahını kontrol et', titleAt: 'prim' }),
  search('e-Devlet’e gir', { query: 'SGK Tescil ve Hizmet Dökümü', type: 'SGK', typeEnd: 'yaz', result: { title: 'SGK Tescil ve Hizmet Dökümü', org: 'Sosyal Güvenlik Kurumu', at: 'Barkodlu' }, click: 'bas' }),
  table('Her ayın karşısındaki', {
    title: 'Hizmet Dökümü (temsilî)', columns: ['Ay', 'Prime Esas Kazanç', 'Gerçek maaş'], widths: [26, 37, 37],
    rows: [
      { cells: ['Ocak', '•••• TL', '•••• TL'], at: 'Prime' },
      { cells: ['Şubat', { pill: 'Düşük', tone: 'danger' }, '•••• TL'], at: 'brüt' },
    ],
    focus: { row: 1, at: 'düşükse' }, slam: { text: 'EKSİK BİLDİRİM', at: 'eksik' },
  }),
  chapter('İkinci nokta', { kicker: 'İkinci nokta', title: 'Elden ödemeyi ispatlayacak delilleri topla', titleAt: 'delilleri' }),
  { at: 'maaş teklifi', C: E1, host: [{ g: 'point' }] },
  { at: 'WhatsApp mesajlarını', C: E2, host: [{ g: 'point' }] },
  { at: 'nakit dekontlarını', C: E3, host: [{ g: 'point' }] },
  { at: 'elden ödeme pusulalarının', C: E4, host: [{ g: 'thumbs', e: 'mutlu' }] },
  { at: 'Patronun sana sigortanı', C: BossExcuse, caption: false, host: [{ g: 'shrug', e: 'suphe', place: 'corner' }] },
  { at: 'Eksik prim hem', C: NetAnswer, caption: false, uses: ['istiyorum'], host: [{ g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Şimdi kimliğini', C: MaskOn, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  chapter('Üçüncü nokta', { kicker: 'Üçüncü nokta', title: 'Kimliğini gizleyerek resmi denetim başlat', titleAt: 'kimliğini' }),
  { at: 'ALO 170', C: Alo170, uses: ['CİMER', 'kimliği gizli'], host: [{ g: 'explain' }, { at: 'kimliği gizli', g: 'thumbs', e: 'goz-kirp' }] },
  ask('Senin çalıştığın', { question: 'Çalıştığın işyerinde maaşın asgari kısmı bankaya, kalanı elden mi ödeniyordu?', hintAt: 'Aşağıya' }),
  chapter('Dördüncü nokta', { kicker: 'Dördüncü nokta', title: 'Haklı fesihle gerçek maaştan kıdem al', titleAt: 'haklı', tone: 'red' }),
  { at: 'SGK priminin gerçek', C: JustCause, host: [{ g: 'slam', e: 'ciddi' }] },
  { at: 'Noterden bu gerekçeyle', C: Path, uses: ['meslek odalarından'], host: [{ g: 'explain' }, { at: 'meslek odalarından', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Çoğu rehber', C: CardTip, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Delil listesini', {
    title: 'EKSİK PRİM KONTROL KARTI',
    items: [
      { text: 'Prime Esas Kazanç kontrolü', at: 'Delil' },
      { text: 'E-posta + mesaj + dekont', at: 'listesini' },
      { text: 'ALO 170 / CİMER gizli ihbar', at: 'ALO' },
      { text: '24/2 haklı fesih', at: '170' },
      { text: '5 yıl içinde tespit davası', at: 'kontrol' },
    ],
    shotAt: 'ekran görüntüsünü', next: '5 YIL GERİYE',
  }),
  midCta('Tek bir hak', { at: 'abone', next: '5 YIL GERİYE', Teaser: BackTeaser }),
  { at: 'Peki geçmiş yıllarda', C: Rewind, host: [{ g: 'think', e: 'suphe' }] },
  chapter('Son nokta', { kicker: 'Son nokta', title: 'Geriye dönük 5 yıllık hizmet tespit davası', titleAt: '5' }),
  { at: 'İşten ayrıldıktan', C: FiveYears, uses: ['faiziyle'], host: [{ g: 'explain' }, { at: 'faiziyle', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['tutanak', '3 ila 4', '5 yıl'], host: [{ g: 'explain' }] },
  { at: 'Elden maaş ve', C: Bridge, uses: ['kendi isteğinle', 'noter'], host: [{ g: 'thumbs', e: 'mutlu' }] },
];
