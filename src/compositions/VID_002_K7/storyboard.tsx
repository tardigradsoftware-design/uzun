/** VID_002_K7 · "Ders Notu" stili (kullanıcı referansı): kalın çerçeveli kartlar, çizgi ikonlar, fosforlu etiketler, kırmızı kelime altyazı. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, Sfx } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Burst } from '../../tempo/fx';
import { Card, Coin, CommentEnd, Dots, Enter, Hl, Ico, NDrop, NStamp, RED, Row, TypeTitle, dropShake } from '../../tempo/note';

export const META: TempoMeta = { id: 'VID_002_K7', format: 'short', shortLayout: 'note', title: 'Ders Notu · MERSİS Kilidi', category: 'Kısa · deneme', speed: { hookEnd: 'sokulabilirsin', hook: 1.3, body: 1.3 }, thumb: { kicker: 'DERS NOTU', lines: [{ text: 'ADINA ŞİRKET' }] } };

/** S1 · UI-28 Highlighter + TYP-59 Stamp + kağıt saçılması */
const S1: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill style={{ transform: dropShake(t, [10]) }}><Dots />
    <Enter t={t} style={{ left: 70, top: 220 }}><Card h={700} tag={<Hl t={t} at={2}>kimlik bilgilerin</Hl>}>
      <div style={{ position: 'absolute', left: 120, top: 220 }}>{Ico.id(2, t)}</div>
      {[0, 1, 2].map((i) => { const p = Math.max(0, Math.min(1, (t - 6 - i * 2) / 12)); return <div key={i} data-free style={{ position: 'absolute', left: 500 + p * (120 + i * 60), top: 260 - p * (80 + i * 50) + i * 60, transform: `rotate(${p * (20 + i * 15)}deg)`, opacity: t >= 6 + i * 2 ? 1 : 0 }}>{Ico.doc(0.7)}</div>; })}
      <div style={{ position: 'absolute', left: 300, top: 520 }}><NStamp t={t} at={10} text="SIZDI" /></div>
    </Card></Enter>
    <Sfx at={10} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
/** S2 · CAM-08 hafif sarsıntı + etiket */
const S2: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill style={{ transform: dropShake(t, [8]) }}><Dots />
    <Enter t={t} shake style={{ left: 70, top: 220 }}><Card h={700} tag={<Hl t={t} at={2}>adına şirket</Hl>}>
      <div style={{ position: 'absolute', left: 330, top: 130 }}>{Ico.company(1.5, t, 'A.Ş.')}</div>
      <div style={{ position: 'absolute', left: 500, top: 470 }}><NDrop t={t} at={8} text="MÜDÜR: SEN" size={48} /></div>
    </Card></Enter>
    <Sfx at={8} name="impact" volume={0.4} />
  </AbsoluteFill>; };
/** S3 · TYP-58 Typewriter + jeton saçılması */
const S3: React.FC = () => { const { t, T } = useShot();
  return <AbsoluteFill style={{ transform: dropShake(t, [T('icra')]) }}><Dots />
    <Enter t={t} style={{ left: 70, top: 220 }}><Card h={700} tag={<Hl t={t} at={0}>vergi + icra borcu</Hl>}>
      <TypeTitle t={t} at={2} text="MİLYONLARCA" size={96} color={RED} />
      <TypeTitle t={t} at={14} text="LİRA" size={96} />
      {Array.from({ length: 7 }, (_, i) => { const p = Math.max(0, Math.min(1, (t - 6 - i * 1.5) / 14)); return <div key={i} data-free style={{ position: 'absolute', left: 120 + i * 105, top: 380 + Math.sin(p * Math.PI) * -140 + p * 120, opacity: p > 0 ? 1 : 0, transform: `rotate(${p * 200}deg)` }}><Coin s={1.3} t={t + i * 4} /></div>; })}
      <div style={{ position: 'absolute', left: 44, bottom: 30, fontFamily: 'monospace', fontSize: 26, color: C.dim }}>temsilî</div>
      <div style={{ position: 'absolute', right: 60, top: 60 }}><NDrop t={t} at={T('icra')} text="BORÇ" size={64} rot={6} /></div>
    </Card></Enter>
    <Sfx at={6} name="cash" volume={0.35} />
  </AbsoluteFill>; };
/** S4 · kapı + kayan evrak + TYP-59 HACİZ */
const S4: React.FC = () => { const { t } = useShot(); const p = Math.min(1, t / 14);
  return <AbsoluteFill style={{ transform: dropShake(t, [12]) }}><Dots />
    <Enter t={t} style={{ left: 70, top: 220 }}><Card h={700} tag={<Hl t={t} at={2}>kapına gelince</Hl>}>
      <div style={{ position: 'absolute', left: 150, top: 150 }}>{Ico.door(1.45, t)}</div>
      <div data-free style={{ position: 'absolute', left: 380 + p * 150, top: 470, transform: `rotate(${-8 + p * 4}deg)` }}>{Ico.doc(1.1, RED, t)}</div>
      <div style={{ position: 'absolute', left: 440, top: 250 }}><NStamp t={t} at={12} text="HACİZ" size={96} /></div>
    </Card></Enter>
    <Sfx at={2} name="impact" volume={0.35} /><Sfx at={12} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
/** S5 · UI-19 Checklist (numaralı satırlar, kırmızı kenar çizgisi) */
const S5: React.FC = () => { const { t, T } = useShot(); const k = T('kilidi');
  const rows = [
    { n: 1, color: RED, icon: Ico.browser(1), title: 'e-Devlet’e gir', sub: 'turkiye.gov.tr' },
    { n: 2, color: C.blue, icon: Ico.check(1), title: 'Ortak + Yetkili', sub: 'iki kutu birden' },
    { n: 3, color: C.green, icon: Ico.lock(0.36), title: 'Kilit aktif', sub: '1 dakika' },
  ];
  const at = [0, Math.max(5, k - 4), k + 4];
  return <AbsoluteFill style={{ transform: dropShake(t, [k]) }}><Dots />
    <div data-free style={{ position: 'absolute', left: 100, top: 260, width: 6, height: Math.min(1, t / 20) * 580, background: RED }} />
    {rows.map((rw, i) => <Enter key={i} t={t} at={at[i]} style={{ left: 70, top: 230 + i * 210 }}><Row {...rw} /></Enter>)}
    <div style={{ position: 'absolute', left: 560, top: 880 }}><NDrop t={t} at={k} text="TEK KİLİT" bg="#FFD23F" fg="#0B0D12" rot={-4} size={52} /></div>
    {at.map((a, i) => <Sfx key={i} at={a} name="pop" volume={0.35} />)}
  </AbsoluteFill>; };
/** S6 · kalkan + kilit + VFX-97 konfeti */
const S6: React.FC = () => { const { t, T } = useShot();
  return <AbsoluteFill style={{ transform: dropShake(t, [T('kuramıyor')]) }}><Dots />
    <Enter t={t} style={{ left: 70, top: 220 }}><Card h={700} tag={<Hl t={t} at={2} color="#B8F0D8">onayın olmadan</Hl>}>
      <div style={{ position: 'absolute', left: 220, top: 170 }}>{Ico.lock(1.4, C.green, t)}</div>
      <div style={{ position: 'absolute', left: 520, top: 190 }}>{Ico.shield(1.3, t)}</div>
      <div style={{ position: 'absolute', left: 44, top: 470 }}><TypeTitle t={t} at={6} text="KİMSE KURAMAZ." size={92} color={C.green} /></div>
    </Card></Enter>
    <div style={{ position: 'absolute', left: 600, top: 260 }}><NDrop t={t} at={T('kuramıyor')} text="KORUNDU" bg={C.green} rot={5} size={50} /></div>
    <Burst t={t} at={14} x={540} y={520} n={16} colors={['#FFD23F', RED, C.teal, C.blue]} />
    <Sfx at={14} name="pop" volume={0.4} />
  </AbsoluteFill>; };
/** S7 · yorum çubuğu + video/PDF + GÖNDER + kırmızı çağrı (UI-22, TYP-58, VFX-97) */
const S7: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><Dots /><CommentEnd t={t} word="KORUMA" send={20} /><Burst t={t} at={20} x={540} y={1060} n={14} colors={['#FFD23F', RED, C.blue]} /><Sfx at={2} name="key" volume={0.3} /><Sfx at={20} name="pop" volume={0.45} /></AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Kimlik bilgilerin', C: S1, sfx: 'whoosh', host: [{ g: 'stop', e: 'saskin', place: 'stage' }] },
  { at: 'adına şirket', C: S2, host: [{ g: 'point', e: 'ciddi', place: 'stage' }] },
  { at: 'milyonlarca lira', C: S3, uses: ['icra'], host: [{ g: 'facepalm', e: 'uzgun', place: 'stage' }] },
  { at: 'Çoğu kişi', C: S4, host: [{ g: 'shrug', e: 'uzgun', place: 'stage' }] },
  { at: "Ama e-Devlet'te", C: S5, uses: ['kilidi'], host: [{ g: 'explain', e: 'mutlu', place: 'stage' }] },
  { at: 'senin onayın', C: S6, uses: ['kuramıyor'], host: [{ g: 'celebrate', e: 'mutlu', place: 'stage' }] },
  { at: 'Yorumlara KORUMA', C: S7, sfx: 'riser', host: [{ g: 'pointDown', e: 'mutlu', place: 'stage' }] },
];
