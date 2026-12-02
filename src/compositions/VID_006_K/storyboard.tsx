/**
 * VID_006_K · "Ekstre: kart aidatı" — bu videoya özel kurgu:
 * S1 kanca: kart ilk karede kayar, ekstre ekrana doğru hızla açılır (UI-24), aidat satırı fosforla taranır (UI-28)
 * S2 yıllar takvimden döner (DAT-43), her yıl bir aidat jetonu bankanın kumbarasına düşer · S3 yaz-boz (TYP-53): "BANKAYA BIRAK" → "GERİ AL"
 * S4 ucuz puan yağmuru (+50 PUAN) · S5 e-Devlet rozeti + tek dokunuşlu ücretsiz başvuru, banknotlar cüzdana döner
 * S6 fiş kapanışı: AİDAT yazılır, yazıcıdan REHBER fişi çıkar (VİDEO+PDF satırları, karekod), kesilip uçar
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Burst } from '../../tempo/fx';
import { BORDER, Coin, Dots, HARD, Hl, INK, Ico, InstBadge, MorphCard, NDrop, RED, SfxV, Tap, YEL, dropShake, pop } from '../../tempo/note';
import { StrikeReplace } from '../../tempo/fx2';

export const META: TempoMeta = {
  id: 'VID_006_K', format: 'short', shortLayout: 'note',
  title: 'Kredi Kartı Aidatını Geri Al! e-Devlet ile Nakit İade',
  category: 'Kısa · Bankacılık', speed: { hookEnd: 'zorunda değilsin', hook: 1.3, body: 1.3 },
  thumb: { kicker: 'KART AİDATI', lines: [{ text: 'NAKİT' }, { text: 'GERİ AL', tone: 'gold' }], badge: 'KISA' },
};
const CardSVG: React.FC<{ t: number }> = ({ t }) => <svg width="420" height="260" viewBox="0 0 420 260"><rect x="6" y="6" width="408" height="248" rx="26" fill="#2A3352" stroke={INK} strokeWidth="7" /><rect x="40" y="70" width="70" height="52" rx="8" fill={YEL} stroke={INK} strokeWidth="5" /><text x="40" y="190" fontFamily="'IBM Plex Mono', monospace" fontWeight={700} fontSize="30" fill="#fff">•••• •••• •••• 4821</text><rect x={-120 + ((t * 9) % 600)} y="6" width="60" height="248" fill="rgba(255,255,255,0.18)" transform="skewX(-20)" /></svg>;
const ROWS = ['Market · 412 TL', 'Akaryakıt · 1.100 TL', 'YILLIK KART AİDATI · 1.450 TL', 'Abonelik · 99 TL', 'Kafe · 85 TL'];

/** S1 · kanca */
const S1: React.FC = () => { const { t, T } = useShot(); const a = T('ekstrende') + 6; const unroll = r(t, 2, 12, 'cubicOut');
  return <AbsoluteFill style={{ transform: dropShake(t, [a]) }}><Dots />
    <div style={{ position: 'absolute', left: 330, top: 130, transform: `translateY(${(1 - pop(t, -4, 8)) * -300}px) rotate(-3deg) scale(0.75)` }}><CardSVG t={t} /></div>
    <div style={{ position: 'absolute', left: 140, top: 380, width: 800, height: 600 * unroll, overflow: 'hidden', background: '#fff', border: BORDER, borderRadius: '0 0 18px 18px', boxShadow: HARD }}>
      <div style={{ padding: '20px 30px', fontFamily: F.m, fontSize: 26, color: C.dim, borderBottom: `4px solid ${INK}` }}>EKSTRE · temsilî</div>
      {ROWS.map((l, i) => <div key={l} style={{ position: 'relative', padding: '22px 30px', borderBottom: '3px dashed #D5DBE7', fontFamily: F.m, fontWeight: 700, fontSize: 32, color: i === 2 ? RED : INK, transform: `translateY(${-((t * 3) % 1)}px)` }}>{i === 2 && <div data-free style={{ position: 'absolute', left: 16, top: 10, bottom: 10, width: `${Math.min(1, r(t, a, 10)) * 95}%`, background: YEL, borderRadius: 8, zIndex: 0 }} />}<span style={{ position: 'relative' }}>{l}</span></div>)}
    </div>
    <SfxV at={0} name="swish" volume={0.35} /><SfxV at={2} name="paper" volume={0.35} /><SfxV at={a} name="rise" volume={0.25} />
  </AbsoluteFill>; };
/** S2 · yıllar + kumbara */
const S2: React.FC = () => { const { t, T } = useShot(); const yr = 2021 + Math.min(5, Math.floor(t / 4));
  return <AbsoluteFill><Dots />
    <MorphCard t={t} at={0} d={10} w={360} h={360} style={{ left: 110, top: 300 }} pad={0}>
      <div style={{ height: 90, background: RED, borderBottom: BORDER, borderRadius: '24px 24px 0 0', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>HER YIL</div>
      <div style={{ display: 'grid', placeItems: 'center', height: 250, fontFamily: F.d, fontWeight: 900, fontSize: 96, color: INK }}>{yr}</div>
    </MorphCard>
    <div style={{ position: 'absolute', left: 560, top: 480 }}><svg width="360" height="300" viewBox="0 0 360 300"><ellipse cx="180" cy="170" rx="150" ry="110" fill="#F6B8B4" stroke={INK} strokeWidth="8" /><rect x="140" y="58" width="80" height="14" rx="7" fill={INK} /><circle cx="270" cy="140" r="10" fill={INK} /><rect x="90" y="260" width="40" height="34" fill="#F6B8B4" stroke={INK} strokeWidth="7" /><rect x="230" y="260" width="40" height="34" fill="#F6B8B4" stroke={INK} strokeWidth="7" /><text x="180" y="200" textAnchor="middle" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize="34" fill={INK}>BANKA</text></svg></div>
    {Array.from({ length: 6 }, (_, i) => { const p = Math.min(1, Math.max(0, (t - i * 4) / 8)); if (p <= 0 || p >= 1) return null; return <div key={i} data-free style={{ position: 'absolute', left: 700, top: 260 + p * 260 }}><Coin s={1.1} t={t} /></div>; })}
    <div style={{ position: 'absolute', left: 560, top: 300, fontFamily: F.d, fontWeight: 900, fontSize: 52, color: RED }}>−1.450 TL</div>
    {[0, 1, 2, 3, 4, 5].map((i) => <SfxV key={i} at={i * 4 + 7} name="coin" volume={0.22} />)}<SfxV at={0} name="flip" volume={0.3} />
  </AbsoluteFill>; };
/** S3 · yaz-boz */
const S3: React.FC = () => { const { t, T } = useShot(); const d = T('değilsin');
  return <AbsoluteFill style={{ transform: dropShake(t, [d]) }}><Dots />
    <div style={{ position: 'absolute', left: 110, top: 240 }}><Hl t={t} at={0} size={46}>zorunda değilsin</Hl></div>
    <StrikeReplace t={t} at={d - 6} from="BANKAYA BIRAK" to="GERİ AL" size={84} style={{ left: 100, top: 460 }} />
    <SfxV at={d - 6} name="swish" volume={0.35} /><SfxV at={d} name="thud" volume={0.4} />
  </AbsoluteFill>; };
/** S4 · puan yağmuru */
const S4: React.FC = () => { const { t, T } = useShot(); const p = T('puanlarla');
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 110, top: 200 }}>{Ico.bank(1, t, 'BANKA')}</div>
    {Array.from({ length: 12 }, (_, i) => { const q = ((t - p + i * 4) % 40) / 40; if (t < p) return null; return <div key={i} data-free style={{ position: 'absolute', left: 80 + (i * 83) % 860, top: 420 + q * 520, padding: '8px 16px', background: YEL, border: `5px solid ${INK}`, borderRadius: 999, fontFamily: F.d, fontWeight: 900, fontSize: 30, color: INK, transform: `rotate(${(i % 2 ? 1 : -1) * 12}deg)`, opacity: 1 - q * 0.5 }}>+50 PUAN</div>; })}
    <div style={{ position: 'absolute', left: 560, top: 250, transform: `scale(${pop(t, p + 6)})` }}><div style={{ padding: '18px 26px', background: '#fff', border: BORDER, borderRadius: '24px 24px 24px 6px', boxShadow: HARD, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: INK }}>“Puan verelim”</div></div>
    <SfxV at={p} name="coins" volume={0.2} rate={1.3} /><SfxV at={p + 6} name="pop" volume={0.3} />
  </AbsoluteFill>; };
/** S5 · e-Devlet + ücretsiz başvuru + nakit */
const S5: React.FC = () => { const { t, T } = useShot(); const u = T('ücretsiz'), n = T('nakit');
  return <AbsoluteFill style={{ transform: dropShake(t, [n + 4]) }}><Dots />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center' }}><InstBadge t={t} at={0} k="edevlet" /></div>
    <MorphCard t={t} at={2} d={12} w={860} h={300} style={{ left: 110, top: 330 }}>
      <div style={{ fontFamily: F.m, fontSize: 28, color: C.dim }}>tek başvuru</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}><span style={{ fontFamily: F.d, fontWeight: 900, fontSize: 54, color: INK }}>İADE BAŞVURUSU</span><span style={{ padding: '10px 22px', background: t >= u ? C.green : '#fff', color: t >= u ? '#fff' : INK, border: BORDER, borderRadius: 16, fontFamily: F.d, fontWeight: 900, fontSize: 44 }}>0 TL</span></div>
    </MorphCard>
    <Tap t={t} at={u} x={850} y={540} />
    <div style={{ position: 'absolute', left: 390, top: 760 }}>{Ico.wallet(1.4, t)}</div>
    {t >= n && Array.from({ length: 8 }, (_, i) => { const q = Math.min(1, Math.max(0, (t - n - i * 2) / 14)); if (q >= 1) return null; return <div key={i} data-free style={{ position: 'absolute', left: 100 + i * 110 + (480 - 100 - i * 110) * q, top: 640 + q * 200 - Math.sin(q * Math.PI) * 120, width: 120, height: 64, background: '#BFE8C8', border: `5px solid ${INK}`, borderRadius: 8, transform: `rotate(${(1 - q) * (i % 2 ? 30 : -30)}deg)`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 26, color: INK }}>TL</div>; })}
    <div style={{ position: 'absolute', left: 130, top: 680 }}><NDrop t={t} at={n} text="NAKİT" bg={C.green} size={56} rot={-6} /></div>
    <SfxV at={0} name="whoosh" volume={0.3} /><SfxV at={u} name="click" volume={0.4} /><SfxV at={n} name="cash" volume={0.35} /><SfxV at={n + 10} name="coins" volume={0.25} />
  </AbsoluteFill>; };
/** S6 · fiş kapanışı */
const S6: React.FC = () => { const { t, T } = useShot(); const g = T('göndereyim'); const print = Math.min(1, Math.max(0, (t - 6) / Math.max(1, g - 6))); const cut = r(t, g + 4, 14, 'cubicIn');
  const word = 'AİDAT'.slice(0, Math.max(0, Math.min(5, Math.floor((t - 2) / 1.6))));
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 110, top: 150, width: 860, boxSizing: 'border-box', padding: '20px 30px', background: '#fff', border: BORDER, borderRadius: 26, boxShadow: HARD, display: 'flex', alignItems: 'center', gap: 18 }}>{Ico.user(1)}<span style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: INK }}>{word}<span style={{ color: RED, opacity: Math.floor(t / 4) % 2 }}>|</span></span></div>
    <div style={{ position: 'absolute', left: 240, top: 350, width: 600, height: 90, background: INK, borderRadius: 18 }} />
    <div data-free style={{ position: 'absolute', left: 280, top: 420, width: 520, height: 80 + 460 * print, overflow: 'hidden', background: '#fff', border: BORDER, borderTop: 'none', boxShadow: HARD, transform: `translate(${cut * 600}px, ${-cut * 500}px) rotate(${cut * 30}deg)` }}>
      <div style={{ padding: '22px 30px', textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 44, color: INK }}>REHBER</div>
      {['▶ rehber.mp4 · VİDEO', '▤ rehber.pdf · PDF', '✓ AİDAT İADESİ'].map((l) => <div key={l} style={{ padding: '18px 30px', borderTop: '3px dashed #D5DBE7', fontFamily: F.m, fontWeight: 700, fontSize: 30, color: INK }}>{l}</div>)}
      <div style={{ margin: '16px auto', width: 120, height: 120, display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 2 }}>{Array.from({ length: 36 }, (_, i) => <div key={i} style={{ background: (i * 7 + 3) % 5 < 2 ? INK : '#fff' }} />)}</div>
    </div>
    <Burst t={t} at={g + 16} x={800} y={420} n={14} colors={[YEL, RED, C.green]} />
    <SfxV at={2} name="type" volume={0.25} />{[8, 14, 20, 26].map((a) => <SfxV key={a} at={a} name="key" volume={0.25} rate={0.8} />)}<SfxV at={g + 4} name="tear" volume={0.45} /><SfxV at={g + 14} name="sent" volume={0.4} rate={1} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Kredi kartı', C: S1, sfx: null, uses: ['ekstrende'], host: [{ g: 'point', e: 'saskin', place: 'stage' }] },
  { at: 'her yıl', C: S2, host: [{ g: 'facepalm', e: 'uzgun', place: 'stage' }] },
  { at: 'bankaya bırakmak', C: S3, uses: ['değilsin'], host: [{ g: 'slam', e: 'ciddi', place: 'stage' }] },
  { at: 'Bankalar seni', C: S4, uses: ['puanlarla'], host: [{ g: 'shrug', e: 'suphe', place: 'stage' }] },
  { at: "ama e-Devlet'ten", C: S5, uses: ['ücretsiz', 'nakit'], host: [{ g: 'explain', e: 'mutlu', place: 'stage' }] },
  { at: 'Yorumlara AİDAT', C: S6, sfx: null, uses: ['göndereyim'], host: [{ g: 'pointDown', e: 'mutlu', place: 'stage' }, { at: 'göndereyim', g: 'celebrate', e: 'mutlu', place: 'stage' }] },
];
