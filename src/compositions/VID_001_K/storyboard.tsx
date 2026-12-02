/** VID_001_K · Kısa (Ders Notu): e-Devlet'te unutulan paralar → "Yorumlara PARA yaz". 1.3x, canlı çizgi ikonlar, düşen damgalar, içe dalış geçişi. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, Sfx } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Burst } from '../../tempo/fx';
import { Card, Coin, CommentEnd, Dots, Enter, Hl, INK, Ico, NDrop, NPhone, NStamp, RED, Row, TypeTitle, YEL, dropShake } from '../../tempo/note';

export const META: TempoMeta = {
  id: 'VID_001_K', format: 'short', shortLayout: 'note',
  title: "e-Devlet'te Unuttuğun Paran Olabilir! 1 Dakikada Kontrol Et",
  category: 'Kısa · e-Devlet', speed: { hookEnd: 'olabilir', hook: 1.3, body: 1.3 },
  thumb: { kicker: 'E-DEVLET', lines: [{ text: 'UNUTULAN' }, { text: 'PARAN VAR MI?', tone: 'gold' }], badge: 'KISA' },
};

/** S1 · e-Devlet telefonu: bakiye sayacı + ekrana yağan jetonlar (UI-18, DAT-32) */
const S1: React.FC = () => { const { t, T } = useShot(); const b = T('birikmiş'); const v = Math.round(Math.min(1, t / 30) * 8450);
  return <AbsoluteFill style={{ transform: dropShake(t, [b]) }}><Dots />
    <Enter t={t} style={{ left: 260, top: 200 }}><NPhone w={560} h={780} head="e-Devlet · Ödemelerim">
      <div style={{ padding: '40px 36px', textAlign: 'center' }}>
        <div style={{ fontFamily: F.m, fontSize: 30, color: C.dim }}>adına bekleyen</div>
        <div style={{ marginTop: 14, fontFamily: F.d, fontWeight: 900, fontSize: 96, color: INK, fontVariantNumeric: 'tabular-nums' }}>{v.toLocaleString('tr-TR')} TL</div>
        <div style={{ fontFamily: F.m, fontSize: 24, color: C.dim }}>temsilî tutar</div>
      </div>
      {Array.from({ length: 6 }, (_, i) => { const p = (((t + i * 6) % 36) + 36) % 36 / 36; return <div key={i} data-free style={{ position: 'absolute', left: 60 + i * 75, top: 330 + p * 330, opacity: 1 - p * 0.6 }}><Coin s={0.9} t={t + i * 5} /></div>; })}
    </NPhone></Enter>
    <div style={{ position: 'absolute', left: 90, top: 860 }}><NDrop t={t} at={b} text="SENİN PARAN" size={56} rot={-5} /></div>
    <Sfx at={b} name="cash" volume={0.35} />
  </AbsoluteFill>; };
/** S2 · sessiz zil + yüzen soru işaretleri */
const S2: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Dots />
    <Enter t={t} style={{ left: 70, top: 220 }}><Card h={700} tag={<Hl t={t} at={2}>haberin bile yok</Hl>}>
      <div style={{ position: 'absolute', left: 320, top: 190 }}>{Ico.bellOff(2.4, t)}</div>
      {[0, 1, 2].map((i) => <div key={i} data-free style={{ position: 'absolute', left: 140 + i * 280, top: 200 + Math.sin(t / 7 + i * 2) * 26, fontFamily: F.d, fontWeight: 900, fontSize: 110, color: i === 1 ? RED : INK, opacity: Math.min(1, Math.max(0, (t - i * 3) / 6)) }}>?</div>)}
    </Card></Enter>
  </AbsoluteFill>; };
/** S3 · devlet binasından cüzdana sürekli para akışı (canlı ikon) */
const S3: React.FC = () => { const { t, T } = useShot(); const o = T('ödemeyi');
  return <AbsoluteFill style={{ transform: dropShake(t, [o]) }}><Dots />
    <Enter t={t} style={{ left: 70, top: 220 }}><Card h={700} tag={<Hl t={t} at={2}>devlet ödemeyi bekliyor</Hl>}>
      <div style={{ position: 'absolute', left: 60, top: 180 }}>{Ico.bank(1.7, t, 'DEVLET')}</div>
      <div style={{ position: 'absolute', left: 640, top: 380 }}>{Ico.wallet(1.2, t)}</div>
      <div style={{ position: 'absolute', left: 560, top: 150 }}><NDrop t={t} at={o} text="SANA AİT" bg={YEL} fg={INK} rot={6} size={54} /></div>
    </Card></Enter>
    <Sfx at={o} name="pop" volume={0.35} />
  </AbsoluteFill>; };
/** S4 · UI-19 üç kaynak listesi */
const S4: React.FC = () => { const { t, T } = useShot(); const at = [0, T('eski sigorta'), T('otomatik emeklilik')];
  const rows = [
    { n: 1, color: RED, icon: Ico.doc(0.36), title: 'Sağlık iadesi', sub: 'rapor · yol · emzirme' },
    { n: 2, color: C.blue, icon: Ico.check(1), title: 'Sigorta alacağı', sub: 'fazla prim iadesi' },
    { n: 3, color: C.green, icon: <Coin s={0.8} t={t} />, title: 'Otomatik BES', sub: 'eski işyeri kesintisi' },
  ];
  return <AbsoluteFill><Dots />
    <div data-free style={{ position: 'absolute', left: 100, top: 260, width: 7, height: Math.min(1, t / 24) * 600, background: RED }} />
    {rows.map((rw, i) => <Enter key={i} t={t} at={at[i]} style={{ left: 70, top: 230 + i * 220 }}><Row {...rw} /></Enter>)}
    {at.map((a, i) => <Sfx key={i} at={a} name="pop" volume={0.35} />)}
  </AbsoluteFill>; };
/** S5 · kum saati: süre akıyor (TYP-58 başlık) */
const S5: React.FC = () => { const { t, dur } = useShot();
  return <AbsoluteFill><Dots />
    <Enter t={t} style={{ left: 70, top: 220 }}><Card h={700} tag={<Hl t={t} at={2}>zamanında çekilmezse</Hl>}>
      <div style={{ position: 'absolute', left: 90, top: 150 }}>{Ico.hourglass(2, t, t / Math.max(1, dur))}</div>
      <div style={{ position: 'absolute', left: 440, top: 230 }}><TypeTitle t={t} at={4} text="SÜRE" size={110} /><TypeTitle t={t} at={10} text="DOLUYOR" size={110} color={RED} /></div>
    </Card></Enter>
    <Sfx at={0} name="riser" volume={0.25} />
  </AbsoluteFill>; };
/** S6 · TYP-59 ZAMANAŞIMI + paralar devlete geri akar */
const S6: React.FC = () => { const { t, T } = useShot(); const d = T('devlete');
  return <AbsoluteFill style={{ transform: dropShake(t, [4, d]) }}><Dots />
    <Enter t={t} style={{ left: 70, top: 220 }}><Card h={700}>
      <div style={{ position: 'absolute', left: 620, top: 160 }}>{Ico.bank(1.2, t, 'DEVLET')}</div>
      <div style={{ position: 'absolute', left: 70, top: 400 }}>{Ico.wallet(1.2, t)}</div>
      {t >= d && Array.from({ length: 5 }, (_, i) => { const p = Math.min(1, Math.max(0, (t - d - i * 2) / 14)); return <div key={i} data-free style={{ position: 'absolute', left: 170 + p * 520, top: 430 - Math.sin(p * Math.PI) * 220 - p * 120, opacity: p > 0 && p < 1 ? 1 : 0 }}><Coin s={1} t={t + i * 3} /></div>; })}
      <div style={{ position: 'absolute', left: 60, top: 90 }}><NStamp t={t} at={4} text="ZAMANAŞIMI" size={84} /></div>
      <div style={{ position: 'absolute', left: 430, top: 520 }}><NDrop t={t} at={d} text="DEVLETE GEÇER" size={46} rot={-4} /></div>
    </Card></Enter>
    <Sfx at={4} name="stamp" volume={0.45} /><Sfx at={d} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
/** S7 · yorum çağrısı */
const S7: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><Dots /><CommentEnd t={t} word="PARA" send={16} /><Burst t={t} at={16} x={540} y={1060} n={14} colors={[YEL, RED, C.blue]} /><Sfx at={2} name="key" volume={0.3} /><Sfx at={16} name="pop" volume={0.45} /></AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: "e-Devlet'te adına", C: S1, sfx: 'whoosh', uses: ['birikmiş'], host: [{ g: 'point', e: 'saskin', place: 'stage' }] },
  { at: 'haberin bile', C: S2, host: [{ g: 'shrug', e: 'suphe', place: 'stage' }] },
  { at: 'devletin sana', C: S3, uses: ['ödemeyi'], host: [{ g: 'explain', e: 'mutlu', place: 'stage' }] },
  { at: 'Sağlık iadeleri', C: S4, uses: ['eski sigorta', 'otomatik emeklilik'], host: [{ g: 'point', e: 'normal', place: 'stage' }] },
  { at: 'zamanında çekilmezse', C: S5, host: [{ g: 'stop', e: 'ciddi', place: 'stage' }] },
  { at: 'zamanaşımına', C: S6, uses: ['devlete'], host: [{ g: 'facepalm', e: 'uzgun', place: 'stage' }] },
  { at: 'Yorumlara PARA', C: S7, sfx: 'riser', host: [{ g: 'pointDown', e: 'mutlu', place: 'stage' }] },
];
