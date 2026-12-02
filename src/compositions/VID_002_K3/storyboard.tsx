/** VID_002_K3 · Tarz 3 "Suç dosyası": açık zeminde mantar pano, kanıt kartları, kırmızı ip, damgalar. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, C, Doc, F, IdCard, Lock, Sfx } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Stamp } from '../../tempo/props';
import { Spring, Trail } from '../../tempo/fx';
import { Polaroid } from '../../tempo/fx2';
import { CommentCta, SendPlane } from '../../tempo/shorts';

export const META: TempoMeta = { id: 'VID_002_K3', format: 'short', title: 'Tarz 3 · Suç Dosyası · MERSİS Kilidi', category: 'Kısa · deneme', speed: { hookEnd: 'sokulabilirsin', hook: 1.1, body: 1.1 }, thumb: { kicker: 'DOSYA', lines: [{ text: 'ADINA ŞİRKET' }] } };

const BOARD = '#F3E7D3';
/** pano + başlık şeridi; kartlar sabit koordinatlarda birikir (her çekim bir öncekini de gösterir) */
const Board: React.FC<{ t: number; step: number; children?: React.ReactNode }> = ({ t, step, children }) => {
  const cards = [
    { x: 90, y: 200, label: 'KİMLİK', node: <div style={{ transform: 'scale(0.55)', transformOrigin: '0 0', width: 300, height: 200 }}><IdCard style={{ position: 'relative' }} /></div>, rot: -5 },
    { x: 600, y: 180, label: '•••• A.Ş.', node: <div style={{ transform: 'scale(0.45)', transformOrigin: '0 0', width: 300, height: 200 }}><Building color="#2A3352" style={{ position: 'relative' }} /></div>, rot: 4 },
    { x: 110, y: 560, label: 'BORÇ', node: <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 52, color: C.red, padding: 20 }}>2,4 MİLYON<div style={{ fontSize: 22, color: C.dim }}>temsilî</div></div>, rot: 3 },
    { x: 610, y: 560, label: 'HACİZ', node: <div style={{ transform: 'scale(0.5)', transformOrigin: '0 0', width: 300, height: 200 }}><Doc title="HACİZ" style={{ position: 'relative' }} /></div>, rot: -4 },
  ];
  const pins = [[260, 230], [770, 210], [280, 590], [780, 590]];
  return (
    <AbsoluteFill style={{ background: BOARD }}>
      <div style={{ position: 'absolute', left: 60, top: 60, padding: '10px 26px', background: C.ink, fontFamily: F.m, fontWeight: 700, fontSize: 34, color: '#fff' }}>DOSYA No: K-002 · HUKUK NOTU</div>
      {cards.slice(0, step).map((c, i) => <Spring key={i} at={i === step - 1 ? 0 : -99} style={{ left: c.x, top: c.y }}><Polaroid label={c.label} rot={c.rot} w={360}>{c.node}</Polaroid></Spring>)}
      {step >= 2 && <Trail t={t} at={step === 2 ? 4 : -99} d={`M${pins[0][0]} ${pins[0][1]} L${pins[1][0]} ${pins[1][1]}`} color={C.red} w={6} dur={10} />}
      {step >= 3 && <Trail t={t} at={step === 3 ? 4 : -99} d={`M${pins[1][0]} ${pins[1][1]} L${pins[2][0]} ${pins[2][1]}`} color={C.red} w={6} dur={10} />}
      {step >= 4 && <Trail t={t} at={step === 4 ? 4 : -99} d={`M${pins[2][0]} ${pins[2][1]} L${pins[3][0]} ${pins[3][1]}`} color={C.red} w={6} dur={10} />}
      {pins.slice(0, step).map(([x, y], i) => <div key={i} style={{ position: 'absolute', left: x - 14, top: y - 14, width: 28, height: 28, borderRadius: 99, background: C.red, boxShadow: '0 4px 8px rgba(0,0,0,0.3)' }} />)}
      {children}
    </AbsoluteFill>
  );
};
const S1: React.FC = () => { const { t } = useShot(); return <Board t={t} step={1}><Stamp t={t} at={8} text="SIZDI" size={110} style={{ left: 150, top: 760 }} /><Sfx at={0} name="paper" volume={0.35} /><Sfx at={8} name="stamp" volume={0.45} /></Board>; };
const S2: React.FC = () => { const { t } = useShot(); return <Board t={t} step={2}><Sfx at={0} name="paper" volume={0.35} /></Board>; };
const S3: React.FC = () => { const { t } = useShot(); return <Board t={t} step={3}><Sfx at={0} name="paper" volume={0.35} /></Board>; };
const S4: React.FC = () => { const { t } = useShot(); return <Board t={t} step={4}><Sfx at={0} name="paper" volume={0.35} /></Board>; };
const S5: React.FC = () => { const { t, T } = useShot(); const k = T('kilidi'); return <Board t={t} step={4}><AbsoluteFill style={{ background: `rgba(243,231,211,${Math.min(0.85, t / 10)})` }} /><Spring at={0} style={{ left: 160, top: 240 }}><div style={{ position: 'relative', width: 760, padding: 40, borderRadius: 26, background: '#fff', borderTop: `16px solid ${C.edv}`, boxShadow: '0 30px 70px rgba(15,23,42,0.2)' }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 50, color: C.ink }}>e-Devlet · MERSİS</div>{['Ortak', 'Yetkili'].map((b, i) => { const on = t >= k + i * 5; return <div key={b} style={{ display: 'flex', gap: 18, alignItems: 'center', marginTop: 26, fontFamily: F.u, fontWeight: 800, fontSize: 46 }}><div style={{ width: 62, height: 62, borderRadius: 12, background: on ? C.green : '#fff', border: `5px solid ${on ? C.green : '#9AA6C0'}`, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 42 }}>{on ? '✓' : ''}</div>{b}</div>; })}</div></Spring><Sfx at={k} name="click" volume={0.35} /><Sfx at={k + 5} name="click" volume={0.35} /></Board>; };
const S6: React.FC = () => { const { t } = useShot(); return <Board t={t} step={4}><AbsoluteFill style={{ background: 'rgba(243,231,211,0.6)' }} /><Spring at={0} style={{ left: 410, top: 300 }}><Lock s={1.5} style={{ position: 'relative' }} /></Spring><Stamp t={t} at={6} text="KORUNDU" color={C.green} size={110} style={{ left: 170, top: 720 }} /><Sfx at={6} name="stamp" volume={0.5} /></Board>; };
const S7: React.FC = () => { const { t } = useShot(); return <AbsoluteFill style={{ background: BOARD }}><CommentCta t={t} word="KORUMA" /></AbsoluteFill>; };
const S8: React.FC = () => { const { t, T } = useShot(); return <AbsoluteFill style={{ background: BOARD }}><Spring at={0} style={{ left: 300, top: 260 }}><Doc title="REHBER" style={{ position: 'relative', transform: 'rotate(-4deg)' }} /></Spring><SendPlane t={t} at={T('göndereyim')} /></AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Kimlik bilgilerin', C: S1, sfx: 'impact', bg: BOARD, host: [{ g: 'think', e: 'suphe', place: 'corner' }] },
  { at: 'adına şirket', C: S2, bg: BOARD, host: [{ g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'milyonlarca lira', C: S3, bg: BOARD, flash: true, host: [{ g: 'facepalm', e: 'uzgun', place: 'corner' }] },
  { at: 'Çoğu kişi', C: S4, bg: BOARD, host: [{ g: 'explain', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: "Ama e-Devlet'te", C: S5, bg: BOARD, uses: ['kilidi'], host: [{ g: 'point', e: 'mutlu', place: 'corner' }] },
  { at: 'senin onayın', C: S6, bg: BOARD, shake: true, host: [{ g: 'thumbs', e: 'mutlu', place: 'corner' }] },
  { at: 'Yorumlara KORUMA', C: S7, bg: BOARD, sfx: 'riser', host: [{ g: 'pointDown', e: 'mutlu', place: 'cornerL', flip: false }] },
  { at: 'bu güvenlik', C: S8, bg: BOARD, uses: ['göndereyim'], host: [{ g: 'thumbs', e: 'goz-kirp', place: 'corner' }] },
];
