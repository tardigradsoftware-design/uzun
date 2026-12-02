/**
 * VID_005_K · "Kablo/Wi-Fi: cayma bedeli" — bu videoya özel kurgu:
 * S1 kanca: modem ilk karede yanıp söner, Wi-Fi halkaları yayılır; cayma faturası tepeden ekrana çakılır (tam ekran sarsıntı)
 * S2 çağrı merkezi: kulaklık + bekleme müziği notaları + "MECBURİ" balonu · S3 kanun: üç yasal çıkış kapısı sırayla yeşil yanar (merak: rehberde)
 * S4 kalabalık: 10 kişiden 7'si griye dönüp çekilir (DAT tarzı) + HAK KAYBI · S5 Wi-Fi veri paketi kapanışı: İPTAL yazılır, VİDEO/PDF paketleri dalgalarla telefona akar
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Burst } from '../../tempo/fx';
import { BORDER, Dots, FileTile, HARD, Hl, INK, Ico, MorphCard, NDrop, RED, SfxV, TypeTitle, YEL, dropShake, pop } from '../../tempo/note';

export const META: TempoMeta = {
  id: 'VID_005_K', format: 'short', shortLayout: 'note',
  title: 'İnternet Cayma Bedelini Ödeme! Cezasız Çıkış Var',
  category: 'Kısa · Tüketici', speed: { hookEnd: 'hemen ödeme', hook: 1.3, body: 1.3 },
  thumb: { kicker: 'CAYMA BEDELİ', lines: [{ text: 'ÖDEMEDEN' }, { text: 'ÇIKABİLİRSİN', tone: 'gold' }], badge: 'KISA' },
};
const Router: React.FC<{ t: number; s?: number }> = ({ t, s = 1 }) => <svg width={300 * s} height={260 * s} viewBox="0 0 300 260" overflow="visible">{[0, 1, 2].map((i) => { const p = ((t + i * 10) % 30) / 30; return <path key={i} d={`M${150 - 40 - p * 90} ${90 - p * 30} Q150 ${30 - p * 80} ${150 + 40 + p * 90} ${90 - p * 30}`} fill="none" stroke={C.blue} strokeWidth="8" strokeLinecap="round" opacity={1 - p} />; })}<rect x="40" y="130" width="220" height="90" rx="20" fill="#fff" stroke={INK} strokeWidth="7" /><path d="M90 130 L70 80 M210 130 L230 80" stroke={INK} strokeWidth="7" strokeLinecap="round" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={85 + i * 40} cy="175" r="9" fill={(Math.floor(t / 3) + i) % 4 === 0 ? C.green : '#D5DBE7'} stroke={INK} strokeWidth="3" />)}</svg>;
const Person: React.FC<{ c: string }> = ({ c }) => <svg width="70" height="110" viewBox="0 0 70 110"><circle cx="35" cy="24" r="18" fill={c} stroke={INK} strokeWidth="5" /><path d="M8 104 C10 60 60 60 62 104 Z" fill={c} stroke={INK} strokeWidth="5" /></svg>;

/** S1 · kanca */
const S1: React.FC = () => { const { t, T } = useShot(); const c = T('cayma'), o = T('ödeme'); const drop = r(t, c, 8, 'cubicIn');
  return <AbsoluteFill style={{ transform: dropShake(t, [c + 8, o]) }}><Dots />
    <div style={{ position: 'absolute', left: 390, top: 190 }}><Router t={t} /></div>
    <div style={{ position: 'absolute', left: 140, top: 160 }}><Hl t={t} at={0} size={46}>internet aboneliği</Hl></div>
    {t >= c && <div data-free style={{ position: 'absolute', left: 150, top: -560 + drop * 1000, width: 780, transform: `rotate(${(1 - drop) * -10 + 2}deg)` }}><div style={{ boxSizing: 'border-box', padding: '34px 40px', background: '#fff', border: BORDER, borderRadius: 24, boxShadow: HARD }}><div style={{ fontFamily: F.m, fontSize: 28, color: C.dim }}>FATURA · temsilî</div><div style={{ marginTop: 10, fontFamily: F.d, fontWeight: 900, fontSize: 54, color: INK }}>CAYMA BEDELİ</div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 110, color: RED }}>3.600 TL</div></div></div>}
    <div style={{ position: 'absolute', left: 600, top: 380 }}><NDrop t={t} at={o} text="ÖDEME!" bg={INK} size={60} rot={6} /></div>
    <SfxV at={0} name="rise" volume={0.25} /><SfxV at={c} name="whoosh" volume={0.35} /><SfxV at={c + 8} name="impact" volume={0.45} /><SfxV at={o + 6} name="thud" volume={0.35} />
  </AbsoluteFill>; };
/** S2 · çağrı merkezi */
const S2: React.FC = () => { const { t, T } = useShot(); const m = T('mecburi');
  return <AbsoluteFill><Dots />
    <MorphCard t={t} at={0} d={12} w={860} h={340} style={{ left: 110, top: 560 }}>
      <div style={{ fontFamily: F.m, fontSize: 28, color: C.dim }}>müşteri hizmetleri · bekleme</div>
      <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>{Array.from({ length: 16 }, (_, i) => <div key={i} style={{ width: 36, height: 30 + Math.abs(Math.sin(t / 3 + i)) * 90, background: i < (t / 2) % 16 ? C.blue : '#D5DBE7', border: `4px solid ${INK}`, borderRadius: 8, alignSelf: 'flex-end' }} />)}</div>
    </MorphCard>
    <svg width="300" height="280" viewBox="0 0 300 280" style={{ position: 'absolute', left: 120, top: 200 }}><path d="M50 160 C50 40 250 40 250 160" fill="none" stroke={INK} strokeWidth="14" /><rect x="26" y="150" width="56" height="90" rx="20" fill={RED} stroke={INK} strokeWidth="7" /><rect x="218" y="150" width="56" height="90" rx="20" fill={RED} stroke={INK} strokeWidth="7" /><path d="M246 230 Q240 270 190 270" fill="none" stroke={INK} strokeWidth="7" /></svg>
    {[0, 1, 2].map((i) => { const p = ((t + i * 9) % 27) / 27; return <div key={i} data-free style={{ position: 'absolute', left: 420 + i * 40 + p * 60, top: 360 - p * 180, fontSize: 60, fontFamily: F.d, fontWeight: 900, color: INK, opacity: 1 - p }}>♪</div>; })}
    <div style={{ position: 'absolute', left: 560, top: 230, transform: `scale(${pop(t, m - 2)})`, transformOrigin: '0 100%' }}><div style={{ padding: '22px 32px', background: '#fff', border: BORDER, borderRadius: '28px 28px 28px 6px', boxShadow: HARD, fontFamily: F.d, fontWeight: 900, fontSize: 58, color: RED }}>“MECBURİ!”</div></div>
    {[0, 9, 18, 27].map((a) => <SfxV key={a} at={a} name="tick" volume={0.15} rate={0.8} />)}<SfxV at={m - 2} name="pop" volume={0.35} />
  </AbsoluteFill>; };
/** S3 · üç yasal çıkış kapısı */
const S3: React.FC = () => { const { t, T } = useShot(); const k = T('kanunen'), d = T('durumlar');
  return <AbsoluteFill style={{ transform: dropShake(t, [d]) }}><Dots />
    <div style={{ position: 'absolute', left: 110, top: 170 }}><Hl t={t} at={k} size={50} color="#B8F0D8">kanunen</Hl></div>
    {[0, 1, 2].map((i) => { const on = t >= k + 6 + i * 6; return <div key={i} style={{ position: 'absolute', left: 100 + i * 300, top: 300, width: 260, transform: `scale(${pop(t, k + i * 4)})` }}>
      <div style={{ margin: '0 auto 14px', width: 160, padding: '6px 0', textAlign: 'center', background: on ? C.green : '#D5DBE7', border: `5px solid ${INK}`, borderRadius: 10, fontFamily: F.d, fontWeight: 900, fontSize: 30, color: '#fff', boxShadow: on ? `0 0 30px ${C.green}` : 'none' }}>ÇIKIŞ</div>
      <div style={{ height: 420, border: BORDER, borderRadius: '20px 20px 0 0', background: on ? '#E3F6EE' : '#fff', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 120, color: on ? C.green : '#C9CEDA', transformOrigin: '0 50%', transform: `perspective(800px) rotateY(${on ? -28 : 0}deg)` }}>{i + 1}</div>
    </div>; })}
    <div style={{ position: 'absolute', left: 240, top: 850 }}><NDrop t={t} at={d} text="0 TL İLE ÇIKIŞ" bg={C.green} size={54} rot={-4} /></div>
    {[0, 1, 2].map((i) => <SfxV key={i} at={k + 6 + i * 6} name="click" volume={0.35} />)}<SfxV at={d + 6} name="thud" volume={0.4} />
  </AbsoluteFill>; };
/** S4 · vazgeçen kalabalık */
const S4: React.FC = () => { const { t, T } = useShot(); const v = T('vazgeçiyor');
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 110, top: 170 }}><TypeTitle t={t} at={0} text="ÇOĞU KİŞİ" size={90} /></div>
    {Array.from({ length: 10 }, (_, i) => { const gone = i < 7 && t >= v - 4 + i * 1.5; const q = gone ? Math.min(1, (t - (v - 4 + i * 1.5)) / 14) : 0; return <div key={i} style={{ position: 'absolute', left: 90 + (i % 5) * 190, top: 380 + Math.floor(i / 5) * 230 + Math.sin(t / 8 + i) * 4, opacity: 1 - q * 0.75, transform: `translateY(${q * 60}px) scale(${1 - q * 0.2})`, filter: gone ? 'grayscale(1)' : undefined }}><Person c={gone ? '#C9CEDA' : i % 2 ? YEL : '#F6B8B4'} /></div>; })}
    <div style={{ position: 'absolute', left: 480, top: 860 }}><NDrop t={t} at={v} text="HAK KAYBI" size={58} rot={5} /></div>
    <SfxV at={v - 4} name="swish" volume={0.25} /><SfxV at={v + 6} name="thud" volume={0.4} />
  </AbsoluteFill>; };
/** S5 · Wi-Fi paket kapanışı */
const S5: React.FC = () => { const { t, T } = useShot(); const ad = T('adım'), g = T('göndereyim'); const ok = t >= g + 18;
  const word = 'İPTAL'.slice(0, Math.max(0, Math.min(5, Math.floor((t - 2) / 1.6))));
  const pkt = (kind: 'VİDEO' | 'PDF', at: number, dx: number) => { const p = Math.min(1, Math.max(0, (t - at) / 18)); if (t < at) return null; return <div style={{ position: 'absolute', left: 120 + dx + (560 - 120 - dx) * p, top: 380 + Math.sin(p * Math.PI) * -160 + p * 200, transform: `scale(${0.6 - p * 0.25}) rotate(${(1 - p) * 10}deg)`, opacity: p < 1 ? 1 : 0, transformOrigin: '0 0' }}><FileTile kind={kind} t={t} /></div>; };
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 110, top: 150, width: 860, boxSizing: 'border-box', padding: '20px 30px', background: '#fff', border: BORDER, borderRadius: 26, boxShadow: HARD, display: 'flex', alignItems: 'center', gap: 18 }}>{Ico.user(1)}<span style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: INK }}>{word}<span style={{ color: RED, opacity: Math.floor(t / 4) % 2 }}>|</span></span></div>
    <div style={{ position: 'absolute', left: 60, top: 380, transform: 'scale(0.8)', transformOrigin: '0 0' }}><Router t={t} /></div>
    {pkt('VİDEO', ad, 0)}{pkt('PDF', ad + 6, 40)}{pkt('VİDEO', g, 0)}
    <div style={{ position: 'absolute', left: 620, top: 380, width: 340, height: 560, boxSizing: 'border-box', border: `8px solid ${INK}`, borderRadius: 50, background: '#fff', boxShadow: HARD, padding: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
      <svg width="140" height="140" viewBox="0 0 140 140"><circle cx="70" cy="70" r="56" fill="none" stroke="#E2E7F1" strokeWidth="14" /><circle cx="70" cy="70" r="56" fill="none" stroke={ok ? C.green : C.blue} strokeWidth="14" strokeDasharray="352" strokeDashoffset={352 * (1 - Math.min(1, Math.max(0, (t - ad) / Math.max(1, g + 18 - ad))))} transform="rotate(-90 70 70)" strokeLinecap="round" /></svg>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 40, color: ok ? C.green : INK, textAlign: 'center' }}>{ok ? 'REHBER GELDİ ✓' : 'indiriliyor…'}</div>
    </div>
    <Burst t={t} at={g + 18} x={790} y={640} n={14} colors={[YEL, C.blue, C.green]} />
    <SfxV at={2} name="type" volume={0.25} /><SfxV at={ad} name="whoosh" volume={0.3} /><SfxV at={ad + 6} name="whoosh" volume={0.25} /><SfxV at={g} name="whoosh" volume={0.3} /><SfxV at={g + 18} name="sent" volume={0.4} rate={1} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'İnternet aboneliğini', C: S1, sfx: null, uses: ['cayma', 'ödeme'], host: [{ g: 'stop', e: 'ciddi', place: 'stage' }] },
  { at: 'Operatörler bunu', C: S2, uses: ['mecburi'], host: [{ g: 'shrug', e: 'suphe', place: 'stage' }] },
  { at: 'ama kanunen', C: S3, uses: ['kanunen', 'durumlar'], host: [{ g: 'point', e: 'mutlu', place: 'stage' }] },
  { at: 'Çoğu kişi', C: S4, uses: ['vazgeçiyor'], host: [{ g: 'facepalm', e: 'uzgun', place: 'stage' }] },
  { at: 'Yorumlara İPTAL', C: S5, sfx: null, uses: ['adım', 'göndereyim'], host: [{ g: 'pointDown', e: 'mutlu', place: 'stage' }, { at: 'göndereyim', g: 'celebrate', e: 'mutlu', place: 'stage' }] },
];
