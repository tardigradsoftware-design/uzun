/**
 * VID_004_K · "Acil servis faturası" — bu videoya özel kurgu:
 * S1 kanca: ilk karede siren ışığı tüm ekranı kırmızı/mavi tarar, hastane kartı daireden doğar (TIM-80)
 * S2 fiş yazıcı (DAT-44): muayene/tahlil/serum satırları söylendikçe basılır · S3 "YASAK" damgası, fiş buruşur, tam ekran flaş
 * S4 SGK rozeti (Orbit) + anlaşmalı/anlaşmasız iki yol aynı sonuca akar · S5 kalp monitörü (canlı EKG) + dev "0 TL"
 * S6 dosya klasörü kapanışı (CMP-75): ACİL yazılır, klasör sekmeleri VİDEO/PDF açılır, klasör giden kutusuna kayar
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Burst } from '../../tempo/fx';
import { BORDER, Dots, FileTile, HARD, Hl, INK, InstBadge, MorphCard, NDrop, NStamp, RED, SfxV, YEL, dropShake, pop } from '../../tempo/note';

export const META: TempoMeta = {
  id: 'VID_004_K', format: 'short', shortLayout: 'note',
  title: 'Özel Hastane Acil Ücreti Yasak! Paranı Geri Al',
  category: 'Kısa · Sağlık', speed: { hookEnd: 'tamamen yasak', hook: 1.3, body: 1.3 },
  thumb: { kicker: 'ACİL SERVİS', lines: [{ text: 'ÜCRET ALMAK' }, { text: 'YASAK!', tone: 'red' }], badge: 'KISA' },
};
const BLUE = '#2F6BFF';
const Hospital: React.FC<{ t: number }> = ({ t }) => <svg width="300" height="240" viewBox="0 0 300 240"><rect x="30" y="60" width="240" height="170" rx="10" fill="#fff" stroke={INK} strokeWidth="7" /><rect x="110" y="10" width="80" height="60" rx="8" fill="#fff" stroke={INK} strokeWidth="7" /><path d="M150 22 V58 M132 40 H168" stroke={RED} strokeWidth="10" strokeLinecap="round" />{[0, 1, 2].map((i) => <rect key={i} x={56 + i * 70} y={96} width="44" height="36" rx="4" fill={(Math.floor(t / 8) + i) % 3 === 0 ? YEL : '#EEF1F6'} stroke={INK} strokeWidth="5" />)}<rect x="120" y="160" width="60" height="70" fill={INK} /><circle cx={150 + Math.sin(t / 2) * 0} cy="8" r="8" fill={Math.floor(t / 4) % 2 ? RED : BLUE} /></svg>;

/** S1 · kanca: siren taraması */
const S1: React.FC = () => { const { t, T } = useShot(); const a = T('acil');
  const sweep = (t * 14) % 1080; const red = Math.floor(t / 5) % 2 === 0;
  return <AbsoluteFill style={{ transform: dropShake(t, [a]) }}><Dots />
    <AbsoluteFill data-free style={{ background: `linear-gradient(90deg, transparent ${sweep - 260}px, ${red ? 'rgba(229,48,47,0.22)' : 'rgba(47,107,255,0.22)'} ${sweep}px, transparent ${sweep + 260}px)` }} />
    <MorphCard t={t} at={-4} d={12} w={860} h={560} from="circle" style={{ left: 110, top: 280 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}><Hospital t={t} /><div><Hl t={t} at={0} size={44}>özel hastane</Hl><div style={{ marginTop: 20, padding: '10px 20px', background: RED, border: BORDER, borderRadius: 16, fontFamily: F.d, fontWeight: 900, fontSize: 56, color: '#fff', transform: `scale(${pop(t, a)})`, display: 'inline-block' }}>ACİL</div></div></div>
    </MorphCard>
    <SfxV at={0} name="alert" volume={0.35} /><SfxV at={10} name="alert" volume={0.25} /><SfxV at={a} name="thud" volume={0.4} />
  </AbsoluteFill>; };
/** S2 · fiş yazıcı */
const S2: React.FC = () => { const { t, T } = useShot(); const rows = [['Muayene', 1250, T('muayene')], ['Tahlil', 2400, T('tahlil')], ['Serum', 900, T('serum')]] as const;
  const shown = rows.filter((x) => t >= x[2]); const total = shown.reduce((s, x) => s + x[1], 0); const len = 180 + shown.length * 110;
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 190, top: 180, width: 700, height: 80, background: INK, borderRadius: 18 }} />
    <div style={{ position: 'absolute', left: 230, top: 240, width: 620, height: Math.min(len, 760), overflow: 'hidden', background: '#fff', border: BORDER, borderTop: 'none', boxShadow: HARD, clipPath: 'polygon(0 0,100% 0,100% calc(100% - 14px),95% 100%,90% calc(100% - 14px),85% 100%,80% calc(100% - 14px),75% 100%,70% calc(100% - 14px),65% 100%,60% calc(100% - 14px),55% 100%,50% calc(100% - 14px),45% 100%,40% calc(100% - 14px),35% 100%,30% calc(100% - 14px),25% 100%,20% calc(100% - 14px),15% 100%,10% calc(100% - 14px),5% 100%,0 calc(100% - 14px))' }}>
      <div style={{ padding: '26px 34px', fontFamily: F.m, fontSize: 30, color: C.dim, textAlign: 'center' }}>ÖZEL HASTANE · ACİL</div>
      {shown.map(([l, v]) => <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 34px', borderTop: `3px dashed #D5DBE7`, fontFamily: F.m, fontWeight: 700, fontSize: 40, color: INK }}><span>{l}</span><span>{v.toLocaleString('tr-TR')} TL</span></div>)}
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '22px 34px', borderTop: `5px solid ${INK}`, fontFamily: F.d, fontWeight: 900, fontSize: 46, color: RED }}><span>TOPLAM</span><span>{total.toLocaleString('tr-TR')} TL</span></div>
    </div>
    <div style={{ position: 'absolute', left: 240, top: 1030, fontFamily: F.m, fontSize: 24, color: C.dim }}>temsilî tutarlar</div>
    {rows.map(([l, , at]) => <SfxV key={l} at={at} name="type" volume={0.3} />)}
  </AbsoluteFill>; };
/** S3 · YASAK damgası */
const S3: React.FC = () => { const { t, T } = useShot(); const y = T('yasak'); const crumple = r(t, y + 8, 10);
  return <AbsoluteFill style={{ transform: dropShake(t, [y]) }}><Dots />
    <div style={{ position: 'absolute', left: 230, top: 240, width: 620, height: 560, background: '#fff', border: BORDER, boxShadow: HARD, transform: `scale(${1 - crumple * 0.25}) rotate(${crumple * -8}deg) skewX(${crumple * 6}deg)`, padding: 34, boxSizing: 'border-box' }}>
      {['Muayene', 'Tahlil', 'Serum'].map((l) => <div key={l} style={{ padding: '20px 0', borderBottom: '3px dashed #D5DBE7', fontFamily: F.m, fontWeight: 700, fontSize: 40, color: INK, textDecoration: t >= y ? 'line-through' : 'none' }}>{l}</div>)}
    </div>
    <div style={{ position: 'absolute', left: 300, top: 420 }}><NStamp t={t} at={y} text="YASAK" size={150} /></div>
    {t >= y && t < y + 3 && <AbsoluteFill style={{ background: RED, opacity: 0.4 }} />}
    <SfxV at={y - 2} name="rise" volume={0.25} /><SfxV at={y} name="stamp" volume={0.5} rate={0.9} /><SfxV at={y + 8} name="paper" volume={0.35} />
  </AbsoluteFill>; };
/** S4 · SGK rozeti + iki yol aynı sonuca */
const S4: React.FC = () => { const { t, T } = useShot(); const o = T('olmasın'); const flow = r(t, 6, 18);
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center' }}><InstBadge t={t} at={0} k="sgk" /></div>
    {[['ANLAŞMALI', 120], ['ANLAŞMASIZ', 600]].map(([l, x], i) => <div key={l as string} style={{ position: 'absolute', left: x as number, top: 360, padding: '18px 26px', background: '#fff', border: BORDER, borderRadius: 18, boxShadow: `8px 8px 0 ${INK}`, fontFamily: F.d, fontWeight: 900, fontSize: 42, color: INK, transform: `scale(${pop(t, i ? o - 4 : 2)})` }}>{l}</div>)}
    <svg data-free width="1080" height="500" style={{ position: 'absolute', left: 0, top: 420 }}><path d="M290 60 C 290 220, 540 180, 540 330" fill="none" stroke={INK} strokeWidth="9" strokeDasharray="26 16" strokeDashoffset={-t * 3} opacity={flow} /><path d="M790 60 C 790 220, 540 180, 540 330" fill="none" stroke={INK} strokeWidth="9" strokeDasharray="26 16" strokeDashoffset={-t * 3} opacity={t >= o ? 1 : 0} /></svg>
    <div style={{ position: 'absolute', left: 290, top: 760, padding: '22px 40px', background: C.green, border: BORDER, borderRadius: 22, boxShadow: HARD, fontFamily: F.d, fontWeight: 900, fontSize: 58, color: '#fff', transform: `scale(${pop(t, o + 4)})` }}>FARK ETMEZ</div>
    <SfxV at={0} name="whoosh" volume={0.3} /><SfxV at={2} name="pop" volume={0.3} /><SfxV at={o - 4} name="pop" volume={0.3} /><SfxV at={o + 4} name="thud" volume={0.4} />
  </AbsoluteFill>; };
/** S5 · kalp monitörü + 0 TL */
const S5: React.FC = () => { const { t, T } = useShot(); const k = T('kuruş'); const off = (t * 10) % 400;
  return <AbsoluteFill style={{ transform: dropShake(t, [k]) }}><Dots />
    <div style={{ position: 'absolute', left: 110, top: 240, width: 860, height: 600, boxSizing: 'border-box', padding: 30, background: '#EFFFF8', border: BORDER, borderRadius: 30, boxShadow: HARD, overflow: 'hidden' }}>
      <svg width="800" height="250" viewBox="0 0 800 250"><path d={`M${-off} 125 ${Array.from({ length: 4 }, (_, i) => { const x = i * 400 - off; return `L${x + 160} 125 L${x + 190} 30 L${x + 220} 220 L${x + 250} 125 L${x + 400} 125`; }).join(' ')}`} fill="none" stroke="#0E8F7A" strokeWidth="7" /></svg>
      <div style={{ fontFamily: F.m, fontSize: 30, color: '#5B6585' }}>ilave ücret</div>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 170, color: '#0E8F7A', lineHeight: 1 }}>0 TL</div>
    </div>
    <div style={{ position: 'absolute', left: 520, top: 160 }}><NDrop t={t} at={k} text="TEK KURUŞ YOK" bg={YEL} fg={INK} size={48} rot={5} /></div>
    {[0, 12, 24, 36].map((a) => <SfxV key={a} at={a} name="tick" volume={0.25} rate={1.4} />)}<SfxV at={k + 6} name="thud" volume={0.4} />
  </AbsoluteFill>; };
/** S6 · klasör kapanışı */
const S6: React.FC = () => { const { t, T } = useShot(); const ad = T('adım'), g = T('göndereyim'); const open = r(t, ad - 6, 10, 'backOut'); const out = r(t, g + 2, 16, 'cubicIn');
  const word = 'ACİL'.slice(0, Math.max(0, Math.min(4, Math.floor((t - 2) / 2))));
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 110, top: 150, width: 860, boxSizing: 'border-box', padding: '20px 30px', background: '#fff', border: BORDER, borderRadius: 26, boxShadow: HARD, fontFamily: F.d, fontWeight: 900, fontSize: 70, color: RED }}>{word}<span style={{ color: INK, opacity: Math.floor(t / 4) % 2 }}>|</span></div>
    <div style={{ position: 'absolute', left: 140, top: 360, width: 800, height: 560, transform: `translate(${out * 420}px, ${out * 330}px) scale(${1 - out * 0.55}) rotate(${out * 8}deg)` }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 300, height: 70, background: YEL, border: BORDER, borderBottom: 'none', borderRadius: '20px 20px 0 0', fontFamily: F.d, fontWeight: 900, fontSize: 34, padding: '12px 24px', boxSizing: 'border-box' }}>ACİL REHBERİ</div>
      <div style={{ position: 'absolute', left: 0, top: 64, width: 800, height: 470, background: '#FFE7A0', border: BORDER, borderRadius: '0 22px 22px 22px', boxShadow: HARD }} />
      <div style={{ position: 'absolute', left: 60, top: 140 - open * 60, display: 'flex', gap: 60, opacity: open }}><div style={{ transform: 'rotate(-4deg)' }}><FileTile kind="VİDEO" t={t} /></div><div style={{ transform: 'rotate(4deg)' }}><FileTile kind="PDF" t={t} /></div></div>
      <div style={{ position: 'absolute', left: 0, top: 260 + (1 - open) * 0, width: 800, height: 274, background: '#FFD45E', border: BORDER, borderRadius: 22, transformOrigin: '50% 100%', transform: `perspective(1200px) rotateX(${open * 52}deg)` }} />
    </div>
    <div style={{ position: 'absolute', left: 620, top: 860, width: 380, height: 120, background: '#fff', border: BORDER, borderRadius: 18, boxShadow: `8px 8px 0 ${INK}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: t >= g + 16 ? C.green : INK }}>{t >= g + 16 ? 'GÖNDERİLDİ ✓' : 'GİDEN KUTUSU'}</div>
    <Burst t={t} at={g + 16} x={810} y={900} n={14} colors={[YEL, RED, C.green]} />
    <SfxV at={2} name="type" volume={0.25} /><SfxV at={ad - 6} name="flip" volume={0.35} /><SfxV at={g + 2} name="swish" volume={0.35} /><SfxV at={g + 16} name="sent" volume={0.4} rate={1} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Özel hastanenin', C: S1, sfx: null, uses: ['acil'], host: [{ g: 'stop', e: 'saskin', place: 'stage' }] },
  { at: 'senden muayene', C: S2, uses: ['muayene', 'tahlil', 'serum'], host: [{ g: 'facepalm', e: 'uzgun', place: 'stage' }] },
  { at: 'aldılarsa', C: S3, uses: ['yasak'], host: [{ g: 'slam', e: 'ciddi', place: 'stage' }] },
  { at: 'SGK anlaşması', C: S4, uses: ['olmasın'], host: [{ g: 'explain', place: 'stage' }] },
  { at: 'acil hallerde', C: S5, uses: ['kuruş'], host: [{ g: 'stop', e: 'ciddi', place: 'stage' }] },
  { at: 'Yorumlara ACİL', C: S6, sfx: null, uses: ['adım', 'göndereyim'], host: [{ g: 'pointDown', e: 'mutlu', place: 'stage' }, { at: 'göndereyim', g: 'celebrate', e: 'mutlu', place: 'stage' }] },
];
