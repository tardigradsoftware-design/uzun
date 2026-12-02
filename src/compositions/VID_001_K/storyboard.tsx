/** VID_001_K · Kısa (dikey): e-Devlet'te unutulan paralar → "Yorumlara PARA yaz". Çok yüksek tempo, ~2 sn'de bir kesme. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, C, F, Hourglass, Person, Sfx, Slam, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Stamp } from '../../tempo/props';
import { Bob, Flock, Pop3, Rings, Shine, Spring, jolt, sp } from '../../tempo/fx';
import { Odometer } from '../../tempo/fx2';
import { CommentCta, SendPlane, VPhone } from '../../tempo/shorts';

export const META: TempoMeta = {
  id: 'VID_001_K', format: 'short',
  title: "e-Devlet'te Unuttuğun Paran Olabilir! 1 Dakikada Kontrol Et",
  category: 'Kısa · e-Devlet', speed: { hookEnd: 'olabilir', hook: 1.1, body: 1.1 },
  thumb: { kicker: 'E-DEVLET', lines: [{ text: 'UNUTULAN' }, { text: 'PARAN VAR MI?', tone: 'gold' }], badge: 'KISA' },
};

const Waiting: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 240, top: 150 }}><VPhone head="e-Devlet · Ödemelerim" color={C.edv}>
      <div style={{ padding: 40, textAlign: 'center' }}>
        <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 34, color: C.dim }}>ADINA BEKLEYEN</div>
        <Odometer t={t} at={4} value={8450} size={110} color={C.green} suffix="TL" style={{ position: 'relative', marginTop: 30 }} />
        <div style={{ marginTop: 20, fontFamily: F.u, fontWeight: 700, fontSize: 26, color: C.dim }}>temsilî tutar</div>
      </div>
    </VPhone></Spring>
    <Sfx at={4} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const NoIdea: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Bob amp={8} style={{ left: 380, top: 380 }}><Person s={1.5} color="#5E6A94" /></Bob>
    {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 300 + i * 200, top: 240 - Math.abs(Math.sin(t / 6 + i)) * 40, fontFamily: F.d, fontWeight: 900, fontSize: 120, color: C.hi, transform: `scale(${sp(t, i * 3, 10)})` }}>?</div>)}
    <Pop3 t={t} at={6} text="HABERİN YOK" size={100} color={C.ink} style={{ left: 170, top: 830 }} />
  </AbsoluteFill>; };
const StateWaits: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 300, top: 160 }}><Building label="DEVLET" color={C.edv} style={{ position: 'relative', transform: 'scale(0.9)', transformOrigin: '0 0' }} /></Spring>
    <Flock t={t} at={6} from={[540, 520]} to={[540, 900]} n={5} kind="coin" dur={14} every={2} arc={60} />
    <Pop3 t={t} at={4} text="ÖDEMEYİ BEKLİYOR" size={78} color={C.green} style={{ left: 120, top: 780 }} />
  </AbsoluteFill>; };
const Three: React.FC = () => { const { t, T } = useShot(); const it = [['SAĞLIK İADESİ', 0, C.teal], ['SİGORTA ALACAĞI', T('eski sigorta'), C.blue], ['OTOMATİK BES', T('otomatik emeklilik'), C.purple]] as const;
  return <AbsoluteFill>
    {it.map(([l, a, c], i) => t < a ? null : <Spring key={l} at={a} style={{ left: 110, top: 200 + i * 240 }}><div style={{ position: 'relative', width: 860, padding: '40px 44px', borderRadius: 30, background: '#fff', borderLeft: `20px solid ${c}`, boxShadow: '0 20px 50px rgba(15,23,42,0.14)', fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.ink }}>{l}<Shine t={t} at={a + 6} w={860} h={170} r={30} /></div></Spring>)}
    {it.map(([l, a]) => <Sfx key={l} at={a} name="pop" volume={0.35} />)}
  </AbsoluteFill>; };
const Clock: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><div style={{ position: 'absolute', left: 360, top: 170 }}><Hourglass p={r(t, 0, 50, 'linear')} flip={0} s={1.6} /></div><Pop3 t={t} at={4} text="SÜRE DOLUYOR" size={96} color={C.red} style={{ left: 150, top: 820 }} /><Sfx at={0} name="riser" volume={0.3} /></AbsoluteFill>; };
const Lost: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, 10)}px)` }}>
    <Spring at={0} style={{ left: 330, top: 150 }}><Building label="HAZİNE" color="#2A3352" style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0' }} /></Spring>
    <Flock t={t} at={2} from={[200, 900]} to={[560, 380]} n={6} kind="coin" dur={12} every={1.5} />
    <Stamp t={t} at={10} text="ZAMANAŞIMI" size={100} style={{ left: 170, top: 700 }} />
    <Sfx at={10} name="stamp" volume={0.5} />
  </AbsoluteFill>; };
const Cta: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><CommentCta t={t} word="PARA" /></AbsoluteFill>; };
const Send: React.FC = () => { const { t, T } = useShot(); const g = T('göndereyim');
  return <AbsoluteFill>
    <Slam at={0} text="SANİYELER İÇİNDE" size={90} color={C.hi} style={{ left: 90, top: 200 }} />
    <Rings t={t} x={540} y={600} color={C.blue} max={300} />
    <SendPlane t={t} at={g} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: "e-Devlet'te adına", C: Waiting, sfx: 'impact', caption: true, host: [{ g: 'point', e: 'saskin', place: 'corner' }] },
  { at: 'haberin bile', C: NoIdea, host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }] },
  { at: 'devletin sana', C: StateWaits, host: [{ g: 'point', e: 'mutlu', place: 'corner' }] },
  { at: 'Sağlık iadeleri', C: Three, uses: ['eski sigorta', 'otomatik emeklilik'], host: [{ g: 'explain', place: 'corner' }] },
  { at: 'zamanında çekilmezse', C: Clock, host: [{ g: 'stop', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'zamanaşımına', C: Lost, flash: true, host: [{ g: 'facepalm', e: 'uzgun', place: 'corner' }] },
  { at: 'Yorumlara PARA', C: Cta, sfx: 'riser', host: [{ g: 'pointDown', e: 'mutlu', place: 'cornerL', flip: false }] },
  { at: "e-Devlet'ten unutulan", C: Send, uses: ['göndereyim'], host: [{ g: 'thumbs', e: 'goz-kirp', place: 'corner' }] },
];
