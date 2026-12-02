/**
 * VID_002_K · "Kimlik sızıntısı → MERSİS kilidi" — bu videoya özel kurgu (Ders Notu kartları):
 * S1 kanca: kimlik kartı daireden kart olur (TIM-80), kırmızı tarama + dilim kayması (VFX-93), veriler ekranın dört yanına saçılır
 * S2 kartvizit: sızan kimlik bir şirket kartvizitine dönüşür, "Müdür: SEN" daktiloyla (TYP-58) · S3 borç çubukları fırlar (DAT-31) + kırmızı nabız
 * S4 sinema bantları (CMP-71) + kapı altından kayan yırtık kenarlı haciz zarfı (CMP-69) · S5 e-Devlet rozeti (Orbit) + iki anahtar (UI-25) + kilit çarpması
 * S6 kalkan halkası + üstü çizilen şirket · S7 zarf kapanışı: KORUMA yazılır, VİDEO+PDF zarfa girer, mühür basılır, zarf uçar
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Burst } from '../../tempo/fx';
import { BORDER, Dots, FileTile, HARD, Hl, INK, Ico, InstBadge, MorphCard, NDrop, NToggle, RED, SfxV, TypeTitle, YEL, dropShake, pop } from '../../tempo/note';

export const META: TempoMeta = {
  id: 'VID_002_K', format: 'short', shortLayout: 'note',
  title: 'Adına Şirket Açılabilir! e-Devlet MERSİS Kilidini Hemen Aç',
  category: 'Kısa · e-Devlet', speed: { hookEnd: 'sokulabilirsin', hook: 1.3, body: 1.3 },
  thumb: { kicker: 'MERSİS', lines: [{ text: 'ADINA ŞİRKET' }, { text: 'AÇILABİLİR', tone: 'red' }], badge: 'KISA' },
};

const FIELDS = ['Ad Soyad', 'T.C. No', 'Doğum', 'Adres', 'İmza'];
/** S1 · kanca */
const S1: React.FC = () => { const { t, T } = useShot(); const s = T('sızdıysa');
  const scan = (t % 24) / 24; const slice = t >= 4 && t < 12;
  return <AbsoluteFill style={{ transform: dropShake(t, [4, s]) }}><Dots />
    <MorphCard t={t} at={-4} d={12} w={860} h={540} from="circle" style={{ left: 110, top: 280, transform: slice ? `translateX(${(t % 2 ? 1 : -1) * 10}px)` : undefined }}>
      <div style={{ display: 'flex', gap: 36 }}>
        <div style={{ width: 200, height: 250, border: BORDER, borderRadius: 20, background: '#EEF1F6', display: 'grid', placeItems: 'center' }}>{Ico.user(2.2)}</div>
        <div style={{ flex: 1 }}>{FIELDS.slice(0, 4).map((l, i) => <div key={l} style={{ marginTop: i ? 18 : 0, fontFamily: F.m, fontSize: 30, color: C.dim }}>{l}<div style={{ height: 18, marginTop: 6, borderRadius: 9, background: INK, width: `${90 - i * 12}%`, opacity: t >= 6 + i * 2 ? 0.15 : 1 }} /></div>)}</div>
      </div>
      <div data-free style={{ position: 'absolute', left: 0, right: 0, top: `${scan * 100}%`, height: 8, background: RED, opacity: 0.7 }} />
    </MorphCard>
    {FIELDS.map((l, i) => { const q = Math.min(1, Math.max(0, (t - 6 - i * 2) / 16)); if (q <= 0) return null; const ang = [-2.4, -0.7, 0.4, 2.3, 1.6][i]; return <div key={l} data-free style={{ position: 'absolute', left: 540 + Math.cos(ang) * q * 520 - 90, top: 560 + Math.sin(ang) * q * 560 - 30, padding: '10px 18px', background: '#fff', border: BORDER, borderRadius: 14, fontFamily: F.m, fontWeight: 700, fontSize: 28, color: INK, transform: `rotate(${q * (i % 2 ? 20 : -20)}deg)`, opacity: 1 - q * 0.5 }}>{l}</div>; })}
    {slice && <AbsoluteFill style={{ background: RED, opacity: t % 2 ? 0.22 : 0.08 }} />}
    <div style={{ position: 'absolute', left: 600, top: 240 }}><NDrop t={t} at={s} text="SIZDI" size={64} rot={6} /></div>
    <SfxV at={0} name="whoosh" volume={0.4} /><SfxV at={4} name="impact" volume={0.4} /><SfxV at={6} name="tear" volume={0.3} /><SfxV at={s} name="thud" volume={0.4} />
  </AbsoluteFill>; };
/** S2 · kartvizit */
const S2: React.FC = () => { const { t, T } = useShot(); const a = T('şirket');
  return <AbsoluteFill><Dots />
    <MorphCard t={t} at={0} d={14} w={860} h={480} from="blob" style={{ left: 110, top: 300 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>{Ico.company(0.9, t, 'A.Ş.')}<div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 64, color: INK }}>•••• A.Ş.</div><div style={{ fontFamily: F.m, fontSize: 28, color: C.dim }}>yeni kuruldu · temsilî</div></div></div>
      <div style={{ marginTop: 40, display: 'flex', alignItems: 'baseline', gap: 20 }}><span style={{ fontFamily: F.m, fontSize: 36, color: C.dim }}>Müdür:</span><TypeTitle t={t} at={a} text="SEN" size={110} color={RED} step={3} /></div>
    </MorphCard>
    <SfxV at={0} name="swish" volume={0.35} /><SfxV at={a} name="type" volume={0.3} /><SfxV at={a + 9} name="stamp" volume={0.35} />
  </AbsoluteFill>; };
/** S3 · borç çubukları */
const S3: React.FC = () => { const { t, T } = useShot(); const v = T('vergi'), i = T('icra');
  const bars = [[0.35, 0], [0.55, 3], [0.8, 6], [1, 9]] as const;
  return <AbsoluteFill style={{ transform: dropShake(t, [v, i]) }}><Dots />
    <MorphCard t={t} at={0} d={10} w={860} h={640} style={{ left: 110, top: 240 }}>
      <Hl t={t} at={2} size={46}>milyonlarca lira</Hl>
      <div style={{ position: 'absolute', left: 60, right: 60, bottom: 60, height: 380, display: 'flex', alignItems: 'flex-end', gap: 40, borderBottom: BORDER }}>
        {bars.map(([h, d], k) => <div key={k} style={{ flex: 1, height: `${h * 100 * Math.min(1, r(t, d, 12, 'backOut'))}%`, background: k === 3 ? RED : '#F6B8B4', border: BORDER, borderBottom: 'none', borderRadius: '14px 14px 0 0' }} />)}
      </div>
    </MorphCard>
    <AbsoluteFill style={{ background: RED, opacity: 0.12 * Math.max(0, Math.sin(t / 4)) }} />
    <div style={{ position: 'absolute', left: 140, top: 250 }}><NDrop t={t} at={v} text="VERGİ" size={56} rot={-4} /></div>
    <div style={{ position: 'absolute', left: 620, top: 260 }}><NDrop t={t} at={i} text="İCRA" bg={INK} size={56} rot={5} /></div>
    {bars.map(([, d], k) => <SfxV key={k} at={d} name="thud" volume={0.25} />)}<SfxV at={v} name="impact" volume={0.3} /><SfxV at={i} name="impact" volume={0.3} />
  </AbsoluteFill>; };
/** S4 · sinema bantları + kapı altından zarf */
const S4: React.FC = () => { const { t, T } = useShot(); const h = T('haciz'); const lb = r(t, 0, 10); const slide = r(t, h - 2, 14, 'cubicOut');
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 280, top: 230, transform: `translateX(${(t % 20 < 3 ? Math.sin(t * 6) * 6 : 0)}px)` }}>{Ico.door(1.6, t)}</div>
    <div style={{ position: 'absolute', left: 220, top: 760 + (1 - slide) * 0, transform: `translateX(${(1 - slide) * -120}px) rotate(-4deg)`, opacity: Math.min(1, slide * 2), clipPath: 'polygon(0 0, 100% 0, 97% 20%, 100% 40%, 96% 60%, 100% 80%, 97% 100%, 0 100%)' }}>
      <div style={{ boxSizing: 'border-box', width: 600, height: 170, padding: '26px 34px', background: '#fff', border: BORDER, borderRadius: 14, boxShadow: HARD }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 72, color: RED }}>HACİZ</div><div style={{ fontFamily: F.m, fontSize: 24, color: C.dim }}>tebligat · temsilî</div></div>
    </div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 130 * lb, background: INK }} /><div style={{ position: 'absolute', left: 0, right: 0, top: 1100 - 130 * lb, height: 130 * lb, background: INK }} />
    {[0, 6, 12].map((k) => <SfxV key={k} at={k} name="thud" volume={0.35} />)}<SfxV at={h - 2} name="paper" volume={0.35} /><SfxV at={h + 8} name="alert" volume={0.25} />
  </AbsoluteFill>; };
/** S5 · e-Devlet rozeti + anahtarlar + kilit */
const S5: React.FC = () => { const { t, T } = useShot(); const k = T('kilidi');
  return <AbsoluteFill style={{ transform: dropShake(t, [k + 6]) }}><Dots />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 160, display: 'flex', justifyContent: 'center' }}><InstBadge t={t} at={0} k="edevlet" /></div>
    <MorphCard t={t} at={3} d={12} w={860} h={420} style={{ left: 110, top: 380 }}>
      {['Ortak', 'Yetkili'].map((l, i) => <div key={l} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 0', borderBottom: i ? 'none' : `4px dashed ${C.dim}` }}><span style={{ fontFamily: F.d, fontWeight: 900, fontSize: 60, color: INK }}>{l}</span><NToggle p={r(t, k - 6 + i * 5, 6)} /></div>)}
    </MorphCard>
    <div style={{ position: 'absolute', left: 430, top: 820, transform: `scale(${pop(t, k + 4)}) translateY(${(1 - Math.min(1, r(t, k + 4, 6))) * -200}px)` }}>{Ico.lock(1, C.green, t)}</div>
    <SfxV at={0} name="whoosh" volume={0.3} /><SfxV at={k - 6} name="click" volume={0.35} /><SfxV at={k - 1} name="click" volume={0.35} /><SfxV at={k + 6} name="lock" volume={0.5} rate={1} />
  </AbsoluteFill>; };
/** S6 · kalkan halkası + üstü çizilen şirket */
const S6: React.FC = () => { const { t, T } = useShot(); const ku = T('kuramıyor'); const x = r(t, ku, 10);
  return <AbsoluteFill><Dots />
    {[0, 1, 2].map((i) => { const p = ((t + i * 12) % 36) / 36; return <div key={i} data-free style={{ position: 'absolute', left: 540 - 200 - p * 160, top: 520 - 200 - p * 160, width: 400 + p * 320, height: 400 + p * 320, borderRadius: 999, border: `8px solid ${C.green}`, opacity: 1 - p }} />; })}
    <div style={{ position: 'absolute', left: 420, top: 360 }}>{Ico.shield(1.6, t)}</div>
    <div style={{ position: 'absolute', left: 120, top: 260, opacity: 0.9 }}>{Ico.company(0.8, t)}<svg data-free width="200" height="240" style={{ position: 'absolute', left: -10, top: 0 }}><path d={`M10 10 L${10 + 180 * x} ${10 + 220 * x}`} stroke={RED} strokeWidth="14" strokeLinecap="round" /></svg></div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center' }}><TypeTitle t={t} at={ku - 2} text="KİMSE KURAMAZ" size={88} color={C.green} /></div>
    <SfxV at={0} name="rise" volume={0.25} /><SfxV at={ku} name="chain" volume={0.35} /><SfxV at={ku + 2} name="tear" volume={0.25} />
  </AbsoluteFill>; };
/** S7 · zarf kapanışı */
const S7: React.FC = () => { const { t, T } = useShot(); const ad = T('adım'), g = T('göndereyim');
  const flap = r(t, g, 8, 'cubicIn'); const seal = pop(t, g + 8, 7); const fly = r(t, g + 16, 16, 'cubicIn');
  const word = 'KORUMA'.slice(0, Math.max(0, Math.min(6, Math.floor((t - 2) / 1.6))));
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 110, top: 170, width: 860, boxSizing: 'border-box', padding: '22px 30px', background: '#fff', border: BORDER, borderRadius: 26, boxShadow: HARD, display: 'flex', alignItems: 'center', gap: 20, transform: `scale(${pop(t, 0)})` }}>{Ico.user(1)}<span style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: INK }}>{word}<span style={{ color: RED, opacity: Math.floor(t / 4) % 2 }}>|</span></span></div>
    <div data-free style={{ position: 'absolute', left: 140, top: 400, width: 800, height: 520, transform: `translate(${fly * 900}px, ${-fly * 700}px) rotate(${-fly * 25}deg) scale(${1 - fly * 0.5})` }}>
      <div style={{ position: 'absolute', left: 80, top: 30 - (1 - flap) * 40, display: 'flex', gap: 40, zIndex: 1, opacity: 1 - flap }}><div style={{ transform: `scale(${pop(t, ad)}) rotate(-4deg)` }}><FileTile kind="VİDEO" t={t} /></div><div style={{ transform: `scale(${pop(t, ad + 4)}) rotate(4deg)` }}><FileTile kind="PDF" t={t} /></div></div>
      <div style={{ position: 'absolute', left: 0, top: 200, width: 800, height: 320, boxSizing: 'border-box', background: '#FFF6DA', border: BORDER, borderRadius: 18, boxShadow: HARD, zIndex: 2 }} />
      <svg data-free width="800" height="520" style={{ position: 'absolute', left: 0, top: 0, zIndex: 3 }}><path d={`M8 208 L400 ${208 + 190 * flap - 190 * (1 - flap)} L792 208`} fill="#FFEAB0" stroke={INK} strokeWidth="7" strokeLinejoin="round" /></svg>
      {seal > 0 && <div style={{ position: 'absolute', left: 340, top: 340, width: 120, height: 120, borderRadius: 999, background: RED, border: BORDER, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff', transform: `scale(${seal * 1.3 - (seal > 0.9 ? 0.3 : 0)})`, zIndex: 4 }}>HN</div>}
    </div>
    <Burst t={t} at={g + 18} x={720} y={420} n={14} colors={[YEL, RED, C.blue]} />
    <SfxV at={2} name="type" volume={0.25} /><SfxV at={ad} name="pop" volume={0.3} /><SfxV at={ad + 4} name="pop" volume={0.3} /><SfxV at={g} name="paper" volume={0.35} /><SfxV at={g + 8} name="stamp" volume={0.4} /><SfxV at={g + 16} name="sent" volume={0.45} rate={1} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Kimlik bilgilerin', C: S1, sfx: null, uses: ['sızdıysa'], host: [{ g: 'stop', e: 'saskin', place: 'stage' }] },
  { at: 'haberin bile', C: S2, uses: ['şirket'], host: [{ g: 'point', e: 'ciddi', place: 'stage' }] },
  { at: 'milyonlarca lira', C: S3, uses: ['vergi', 'icra'], host: [{ g: 'facepalm', e: 'uzgun', place: 'stage' }] },
  { at: 'Çoğu kişi', C: S4, uses: ['haciz'], host: [{ g: 'shrug', e: 'uzgun', place: 'stage' }] },
  { at: "Ama e-Devlet'te", C: S5, uses: ['kilidi'], host: [{ g: 'explain', e: 'mutlu', place: 'stage' }] },
  { at: 'senin onayın', C: S6, uses: ['kuramıyor'], host: [{ g: 'thumbs', e: 'mutlu', place: 'stage' }] },
  { at: 'Yorumlara KORUMA', C: S7, sfx: null, uses: ['adım', 'göndereyim'], host: [{ g: 'pointDown', e: 'mutlu', place: 'stage' }, { at: 'göndereyim', g: 'celebrate', e: 'mutlu', place: 'stage' }] },
];
