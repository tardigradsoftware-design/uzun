/**
 * VID_003_K · "Makas: krediden kesilen sigorta" — bu videoya özel kurgu:
 * S1 kanca: kredi kartı-sözleşmesi daireden doğar, dev makas tüm ekranı keserek geçer, sigorta parçası kopar (tam ekran kesik çizgisi + flaş)
 * S2 kopan parça yaşam çizgili poliçeye dönüşür (nabız çizgisi akar) · S3 bölünmüş ekran karşılaştırma (UI-29): BANKA "ZORUNLU" ↔ KANUN "DEĞİL", ayraç kayar
 * S4 banka konuşma balonu yazılır (UI-30), balon çatlar + BLÖF damgası · S5 rota (DAT-39): ev→şube yolu çizilir ve kırmızıyla iptal; telefonda "Poliçe iptal" düğmesine dokunuş
 * S6 jetonlar cüzdana geri akar, sayaç artar (DAT-32) · S7 kilit ekranı kapanışı: yorum SİGORTA, bildirim düşer, VİDEO+PDF indirme halkası %100
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Burst } from '../../tempo/fx';
import { BORDER, Coin, Dots, FileTile, HARD, Hl, INK, Ico, MorphCard, NDrop, NStamp, RED, SfxV, Tap, TypeTitle, YEL, dropShake, pop } from '../../tempo/note';

export const META: TempoMeta = {
  id: 'VID_003_K', format: 'short', shortLayout: 'note',
  title: 'Kredi Hayat Sigortası Zorunlu Değil! Paranı Geri Al',
  category: 'Kısa · Bankacılık', speed: { hookEnd: 'zorunlu değil', hook: 1.3, body: 1.3 },
  thumb: { kicker: 'KREDİ SİGORTASI', lines: [{ text: 'ZORUNLU' }, { text: 'DEĞİL!', tone: 'gold' }], badge: 'KISA' },
};

const Scissors: React.FC<{ open: number }> = ({ open }) => <svg width="260" height="170" viewBox="0 0 260 170"><g stroke={INK} strokeWidth="8" strokeLinecap="round" fill="#fff"><g transform={`rotate(${-open * 14} 120 85)`}><path d="M120 85 L250 60" /><circle cx="50" cy="45" r="30" /></g><g transform={`rotate(${open * 14} 120 85)`}><path d="M120 85 L250 110" /><circle cx="50" cy="125" r="30" /></g></g><circle cx="120" cy="85" r="7" fill={RED} /></svg>;

/** S1 · kanca: makas */
const S1: React.FC = () => { const { t, T } = useShot(); const k = T('kesilen'); const cut = r(t, k - 4, 10, 'cubicInOut'); const fall = r(t, k + 6, 14, 'cubicIn');
  return <AbsoluteFill style={{ transform: dropShake(t, [k + 4]) }}><Dots />
    <div style={{ position: 'absolute', left: 130, top: 130 }}>{Ico.bank(0.9, t, 'BANKA')}</div>
    <MorphCard t={t} at={-4} d={12} w={860} h={420} from="circle" style={{ left: 110, top: 380 }}>
      <Hl t={t} at={0} size={44}>kredi sözleşmesi</Hl>
      <div style={{ marginTop: 26, fontFamily: F.d, fontWeight: 900, fontSize: 120, color: INK }}>100.000<span style={{ fontSize: 56 }}> TL</span></div>
      <div style={{ fontFamily: F.m, fontSize: 24, color: C.dim }}>temsilî</div>
    </MorphCard>
    <div data-free style={{ position: 'absolute', left: 620, top: 600 + fall * 420, transform: `rotate(${fall * 25 - 4}deg)`, opacity: t >= k + 4 ? 1 : 0 }}><div style={{ padding: '18px 26px', background: YEL, border: BORDER, borderRadius: 16, boxShadow: `8px 8px 0 ${INK}`, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: INK }}>HAYAT SİGORTASI<div style={{ color: RED }}>−8.500 TL</div></div></div>
    {t >= k - 4 && <svg data-free width="1080" height="1100" style={{ position: 'absolute', inset: 0 }}><line x1={0} y1={560} x2={1080 * cut} y2={560 + 220 * cut} stroke={RED} strokeWidth="8" strokeDasharray="22 14" /></svg>}
    {t >= k - 4 && t < k + 10 && <div data-free style={{ position: 'absolute', left: -200 + cut * 1150, top: 470 + cut * 220 }}><Scissors open={Math.abs(Math.sin(t / 1.5))} /></div>}
    {t >= k + 4 && t < k + 7 && <AbsoluteFill style={{ background: '#fff', opacity: 0.7 }} />}
    <SfxV at={0} name="whoosh" volume={0.35} /><SfxV at={k - 4} name="swish" volume={0.4} /><SfxV at={k + 2} name="tear" volume={0.5} /><SfxV at={k + 8} name="coins" volume={0.3} />
  </AbsoluteFill>; };
/** S2 · poliçe + nabız çizgisi */
const S2: React.FC = () => { const { t } = useShot(); const off = (t * 9) % 600;
  return <AbsoluteFill><Dots />
    <MorphCard t={t} at={0} d={14} w={860} h={560} from="blob" style={{ left: 110, top: 280 }}>
      <Hl t={t} at={4} size={46}>hayat sigortası</Hl>
      <svg width="760" height="240" viewBox="0 0 760 240" style={{ marginTop: 20 }}><path d={`M${-off} 140 ${Array.from({ length: 8 }, (_, i) => { const x = i * 200 - off; return `L${x + 60} 140 L${x + 90} 40 L${x + 120} 220 L${x + 150} 140 L${x + 200} 140`; }).join(' ')}`} fill="none" stroke={RED} strokeWidth="9" strokeLinejoin="round" /></svg>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 64, color: INK }}>binlerce lira prim</div>
    </MorphCard>
    <SfxV at={0} name="swish" volume={0.3} />{[6, 14, 22].map((a) => <SfxV key={a} at={a} name="tick" volume={0.2} />)}
  </AbsoluteFill>; };
/** S3 · bölünmüş ekran karşılaştırma */
const S3: React.FC = () => { const { t, T } = useShot(); const d = T('değil'); const split = r(t, d - 2, 12, 'backOut');
  return <AbsoluteFill style={{ transform: dropShake(t, [d]) }}><Dots />
    <div style={{ position: 'absolute', left: 70, top: 260, width: 940, height: 620, border: BORDER, borderRadius: 30, boxShadow: HARD, overflow: 'hidden', background: '#fff' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${50 + (1 - split) * 50}%`, background: '#FDE7E6', padding: 40, boxSizing: 'border-box' }}><div style={{ fontFamily: F.m, fontSize: 30, color: C.dim }}>banka diyor ki</div><div style={{ marginTop: 30, fontFamily: F.d, fontWeight: 900, fontSize: 72, color: RED, textDecoration: split > 0.5 ? 'line-through' : 'none' }}>ZORUNLU</div></div>
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: `${50 * split}%`, background: '#E3F6EE', padding: 40, boxSizing: 'border-box', overflow: 'hidden' }}><div style={{ fontFamily: F.m, fontSize: 30, color: C.dim, whiteSpace: 'nowrap' }}>kanun diyor ki</div><div style={{ marginTop: 30, fontFamily: F.d, fontWeight: 900, fontSize: 72, color: C.green }}>DEĞİL</div></div>
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${50 + (1 - split) * 50}%`, width: 10, marginLeft: -5, background: INK }} />
    </div>
    <div style={{ position: 'absolute', left: 340, top: 900 }}><NDrop t={t} at={d} text="YASAL GERÇEK" bg={C.green} size={50} rot={-4} /></div>
    <SfxV at={d - 2} name="swish" volume={0.4} /><SfxV at={d + 6} name="thud" volume={0.4} />
  </AbsoluteFill>; };
/** S4 · konuşma balonu çatlar + BLÖF */
const S4: React.FC = () => { const { t, T } = useShot(); const m = T('mecburi'); const crack = r(t, m + 10, 6);
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 110, top: 180 }}>{Ico.bank(0.8, t, 'BANKA')}</div>
    <div style={{ position: 'absolute', left: 110, top: 430, width: 860, transform: `scale(${pop(t, 2)})`, transformOrigin: '0 0' }}>
      <div style={{ boxSizing: 'border-box', padding: '40px 46px', background: '#fff', border: BORDER, borderRadius: '30px 30px 30px 8px', boxShadow: HARD }}><TypeTitle t={t} at={4} text="“Bu sigorta MECBURİ!”" size={70} step={0.9} /></div>
      {crack > 0 && <svg data-free width="860" height="220" style={{ position: 'absolute', left: 0, top: 0 }}><path d="M420 0 L380 60 L450 100 L400 160 L470 220" fill="none" stroke={INK} strokeWidth="8" strokeDasharray="400" strokeDashoffset={400 * (1 - crack)} /></svg>}
    </div>
    <div style={{ position: 'absolute', left: 380, top: 720 }}><NStamp t={t} at={m + 12} text="BLÖF" size={120} /></div>
    <SfxV at={4} name="type" volume={0.3} /><SfxV at={m + 10} name="tear" volume={0.35} /><SfxV at={m + 12} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
/** S5 · rota iptal + telefonda poliçe iptal */
const S5: React.FC = () => { const { t, T } = useShot(); const sb = T('şubeye'), ip = T('iptal'); const route = r(t, 0, 16); const x = r(t, sb + 4, 8);
  return <AbsoluteFill><Dots />
    <svg data-free width="1080" height="600" style={{ position: 'absolute', left: 0, top: 140 }}><path d="M160 420 C 300 120, 700 520, 900 160" fill="none" stroke={INK} strokeWidth="10" strokeDasharray="24 16" strokeDashoffset={-t * 3} opacity={route} /><circle cx="160" cy="420" r="26" fill={YEL} stroke={INK} strokeWidth="6" /><g transform="translate(860 80)">{Ico.bank(0.4, t)}</g>{x > 0 && <g stroke={RED} strokeWidth="18" strokeLinecap="round"><line x1={520 - 120 * x} y1={300 - 120 * x} x2={520 + 120 * x} y2={300 + 120 * x} /><line x1={520 + 120 * x} y1={300 - 120 * x} x2={520 - 120 * x} y2={300 + 120 * x} /></g>}</svg>
    <div style={{ position: 'absolute', left: 200, top: 260 }}><NDrop t={t} at={sb + 4} text="ŞUBEYE GİTME" size={50} rot={-5} /></div>
    <div style={{ position: 'absolute', left: 260, top: 660, width: 560, boxSizing: 'border-box', padding: '26px 30px', background: '#fff', border: BORDER, borderRadius: 30, boxShadow: HARD, transform: `scale(${pop(t, ip - 8)})` }}>
      <div style={{ fontFamily: F.m, fontSize: 26, color: C.dim }}>poliçe işlemleri</div>
      <div style={{ marginTop: 14, padding: '20px 0', textAlign: 'center', borderRadius: 18, border: BORDER, background: t >= ip ? RED : '#fff', color: t >= ip ? '#fff' : INK, fontFamily: F.d, fontWeight: 900, fontSize: 48 }}>POLİÇEYİ İPTAL ET</div>
    </div>
    <Tap t={t} at={ip} x={540} y={790} />
    <SfxV at={0} name="swish" volume={0.3} /><SfxV at={sb + 4} name="tear" volume={0.3} /><SfxV at={ip} name="click" volume={0.45} />
  </AbsoluteFill>; };
/** S6 · jetonlar cüzdana geri */
const S6: React.FC = () => { const { t } = useShot(); const v = Math.round(Math.min(1, t / 30) * 8500);
  return <AbsoluteFill style={{ transform: dropShake(t, [30]) }}><Dots />
    <div style={{ position: 'absolute', left: 380, top: 640 }}>{Ico.wallet(1.6, t)}</div>
    {Array.from({ length: 10 }, (_, i) => { const p = Math.min(1, Math.max(0, (t - i * 2.5) / 14)); if (p <= 0 || p >= 1) return null; return <div key={i} data-free style={{ position: 'absolute', left: 100 + (i % 5) * 200 + (540 - 100 - (i % 5) * 200) * p - 35, top: 160 + (700 - 160) * p - Math.sin(p * Math.PI) * 120 }}><Coin s={1.1} t={t + i * 3} /></div>; })}
    <div style={{ position: 'absolute', left: 60, right: 60, top: 280, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 116, color: C.green }}>+{v.toLocaleString('tr-TR')} TL</div>
    <div style={{ position: 'absolute', left: 60, right: 60, top: 440, textAlign: 'center', fontFamily: F.m, fontSize: 30, color: C.dim }}>kuruşu kuruşuna · temsilî</div>
    {[0, 5, 10, 15, 20].map((a) => <SfxV key={a} at={a + 12} name="coin" volume={0.2} />)}<SfxV at={30} name="cash" volume={0.35} />
  </AbsoluteFill>; };
/** S7 · kilit ekranı kapanışı: yorum + bildirim + indirme halkası */
const S7: React.FC = () => { const { t, T } = useShot(); const g = T('göndereyim'); const ring = r(t, g + 4, 16, 'cubicInOut');
  const word = 'SİGORTA'.slice(0, Math.max(0, Math.min(7, Math.floor((t - 2) / 1.5))));
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 230, top: 150, width: 620, height: 900, boxSizing: 'border-box', border: `9px solid ${INK}`, borderRadius: 70, background: 'linear-gradient(180deg,#EEF2FF,#FFF7E0)', boxShadow: HARD, overflow: 'hidden' }}>
      <div style={{ textAlign: 'center', marginTop: 70, fontFamily: F.d, fontWeight: 900, fontSize: 120, color: INK }}>09:41</div>
      {t >= g && <div style={{ margin: '30px 26px 0', padding: 22, background: '#fff', border: BORDER, borderRadius: 26, boxShadow: `8px 8px 0 ${INK}`, transform: `translateY(${(1 - pop(t, g, 10)) * -160}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><div style={{ width: 46, height: 46, borderRadius: 12, background: RED, border: `4px solid ${INK}` }} /><b style={{ fontFamily: F.d, fontSize: 30, color: INK }}>Hukuk Notu</b><span style={{ marginLeft: 'auto', fontFamily: F.m, fontSize: 22, color: C.dim }}>şimdi</span></div>
        <div style={{ display: 'flex', gap: 16, marginTop: 18, transform: 'scale(0.78)', transformOrigin: '0 0' }}><FileTile kind="VİDEO" t={t} /><FileTile kind="PDF" t={t} /></div>
      </div>}
      {t >= g + 4 && <svg width="140" height="140" viewBox="0 0 140 140" style={{ position: 'absolute', left: 240, top: 700 }}><circle cx="70" cy="70" r="56" fill="#fff" stroke="#E2E7F1" strokeWidth="16" /><circle cx="70" cy="70" r="56" fill="none" stroke={ring >= 1 ? C.green : RED} strokeWidth="16" strokeDasharray="352" strokeDashoffset={352 * (1 - ring)} transform="rotate(-90 70 70)" strokeLinecap="round" /><text x="70" y="82" textAnchor="middle" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize="34" fill={INK}>{ring >= 1 ? '✓' : `${Math.round(ring * 100)}%`}</text></svg>}
      <div style={{ position: 'absolute', left: 26, right: 26, bottom: 30, padding: '18px 22px', background: '#fff', border: BORDER, borderRadius: 22, fontFamily: F.d, fontWeight: 900, fontSize: 52, color: INK }}>{word}<span style={{ color: RED, opacity: Math.floor(t / 4) % 2 }}>|</span></div>
    </div>
    <Burst t={t} at={g + 20} x={540} y={760} n={14} colors={[YEL, RED, C.green]} />
    <SfxV at={2} name="type" volume={0.25} /><SfxV at={g} name="notify" volume={0.4} /><SfxV at={g + 4} name="rise" volume={0.25} /><SfxV at={g + 20} name="sent" volume={0.4} rate={1} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Bankadan kredi', C: S1, sfx: null, uses: ['kesilen'], host: [{ g: 'point', e: 'saskin', place: 'stage' }] },
  { at: 'binlerce liralık', C: S2, host: [{ g: 'think', e: 'suphe', place: 'stage' }] },
  { at: 'aslında yasal', C: S3, uses: ['değil'], host: [{ g: 'slam', e: 'ciddi', place: 'stage' }] },
  { at: 'Banka sana', C: S4, uses: ['mecburi'], host: [{ g: 'shrug', e: 'suphe', place: 'stage' }] },
  { at: 'krediyi aldıktan', C: S5, uses: ['şubeye', 'iptal'], host: [{ g: 'point', e: 'mutlu', place: 'stage' }] },
  { at: 'paranı kuruşu', C: S6, host: [{ g: 'celebrate', e: 'mutlu', place: 'stage' }] },
  { at: 'Yorumlara SİGORTA', C: S7, sfx: null, uses: ['göndereyim'], host: [{ g: 'pointDown', e: 'mutlu', place: 'stage' }] },
];
