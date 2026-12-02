/** VID_002_K4 · Tarz 4 "Kinetik yazı": dev kelimeler, renk blokları, ritmik kesme; neredeyse yalnız tipografi. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, Sfx, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Pop3, jolt } from '../../tempo/fx';
import { Scramble, StrikeReplace } from '../../tempo/fx2';
import { CommentCta, SendPlane } from '../../tempo/shorts';

export const META: TempoMeta = { id: 'VID_002_K4', format: 'short', title: 'Tarz 4 · Kinetik Yazı · MERSİS Kilidi', category: 'Kısa · deneme', speed: { hookEnd: 'sokulabilirsin', hook: 1.1, body: 1.1 }, thumb: { kicker: 'KİNETİK', lines: [{ text: 'ADINA ŞİRKET' }] } };

/** iki satır dev yazı: üst satır koyu, alt satır renk bloğu içinde; ikinci satır `at2` tikte gelir */
const Big: React.FC<{ a: string; b: string; tone: string; at2?: number; size?: number }> = ({ a, b, tone, at2 = 6, size = 150 }) => {
  const { t } = useShot(); const p = r(t, at2, 8, 'backOut');
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, at2) * 0.8}px)` }}>
    <Pop3 t={t} at={0} text={a} size={size} color={C.ink} style={{ left: 70, top: 300 }} />
    {t >= at2 && <div style={{ position: 'absolute', left: 60, top: 300 + size * 1.25, padding: '6px 24px', background: tone, transform: `scaleX(${p})`, transformOrigin: '0 50%', fontFamily: F.d, fontWeight: 900, fontSize: size, lineHeight: 1.05, color: '#fff', letterSpacing: '-0.03em' }}>{b}</div>}
    <Sfx at={0} name="impact" volume={0.3} /><Sfx at={at2} name="whoosh" volume={0.3} />
  </AbsoluteFill>;
};
const S1: React.FC = () => <Big a="KİMLİĞİN" b="SIZDI MI?" tone={C.red} size={124} />;
const S2: React.FC = () => <Big a="ADINA" b="ŞİRKET" tone={C.ink} at2={4} size={170} />;
const S3: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><Scramble t={t} at={0} text="MİLYONLAR" size={126} color={C.red} style={{ left: 70, top: 300 }} d={12} /><Pop3 t={t} at={8} text="BORÇ" size={200} color={C.ink} style={{ left: 70, top: 520 }} /><Sfx at={8} name="impact" volume={0.45} /></AbsoluteFill>; };
const S4: React.FC = () => <Big a="KAPINDA" b="HACİZ" tone={C.red} at2={8} size={170} />;
const S5: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><StrikeReplace t={t} at={4} from="ÇARE YOK" to="TEK KİLİT" size={130} style={{ left: 70, top: 380 }} /><Sfx at={4} name="swish" volume={0.35} /></AbsoluteFill>; };
const S6: React.FC = () => <Big a="KİMSE" b="KURAMAZ" tone={C.green} at2={4} size={170} />;
const S7: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><CommentCta t={t} word="KORUMA" /></AbsoluteFill>; };
const S8: React.FC = () => { const { t, T } = useShot(); return <AbsoluteFill><Pop3 t={t} at={0} text="ADIM ADIM" size={128} color={C.ink} style={{ left: 70, top: 320 }} /><SendPlane t={t} at={T('göndereyim')} /></AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Kimlik bilgilerin', C: S1, sfx: 'impact', host: [{ g: 'stop', e: 'saskin', place: 'corner' }] },
  { at: 'adına şirket', C: S2, flash: true, host: [{ g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'milyonlarca lira', C: S3, shake: true, host: [{ g: 'facepalm', e: 'uzgun', place: 'corner' }] },
  { at: 'Çoğu kişi', C: S4, host: [{ g: 'shrug', e: 'uzgun', place: 'cornerL', flip: false }] },
  { at: "Ama e-Devlet'te", C: S5, host: [{ g: 'point', e: 'mutlu', place: 'corner' }] },
  { at: 'senin onayın', C: S6, flash: true, host: [{ g: 'slam', e: 'ciddi', place: 'corner' }] },
  { at: 'Yorumlara KORUMA', C: S7, sfx: 'riser', host: [{ g: 'pointDown', e: 'mutlu', place: 'cornerL', flip: false }] },
  { at: 'bu güvenlik', C: S8, uses: ['göndereyim'], host: [{ g: 'thumbs', e: 'goz-kirp', place: 'corner' }] },
];
