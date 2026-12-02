/** VID_003_K · Kısa (dikey): kredi hayat sigortası zorunlu değil → iptal + iade → "Yorumlara SİGORTA yaz". */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, Building, C, Doc, F, Sfx } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Stamp } from '../../tempo/props';
import { Burst, Flock, Pop3, Rings, Spring, jolt } from '../../tempo/fx';
import { Loupe, Odometer, StrikeReplace, Typing } from '../../tempo/fx2';
import { CommentCta, SendPlane, VPhone } from '../../tempo/shorts';

export const META: TempoMeta = {
  id: 'VID_003_K', format: 'short',
  title: 'Kredi Hayat Sigortası Zorunlu Değil! Paranı Geri Al',
  category: 'Kısa · Bankacılık', speed: { hookEnd: 'zorunlu değil', hook: 1.1, body: 1.1 },
  thumb: { kicker: 'KREDİ SİGORTASI', lines: [{ text: 'ZORUNLU' }, { text: 'DEĞİL!', tone: 'gold' }], badge: 'KISA' },
};

const Loan: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 300, top: 140 }}><Building label="BANKA" color="#2A3352" style={{ position: 'relative', transform: 'scale(0.85)', transformOrigin: '0 0' }} /></Spring>
    <Flock t={t} at={6} from={[540, 520]} to={[540, 860]} n={1} kind="note" node={<Doc title="KREDİ" style={{ position: 'relative', transform: 'scale(0.6)', transformOrigin: '0 0' }} />} dur={12} arc={40} />
    <Sfx at={6} name="paper" volume={0.35} />
  </AbsoluteFill>; };
const Cut: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, 6)}px)` }}>
    <div style={{ position: 'absolute', left: 270, top: 160, transform: 'scale(0.95)', transformOrigin: '0 0' }}><BankCard style={{ position: 'relative' }} /></div>
    <Flock t={t} at={2} from={[540, 360]} to={[980, 120]} n={6} kind="note" dur={12} every={1.5} />
    <Odometer t={t} at={0} value={-12500} size={120} color={C.red} suffix="TL" style={{ left: 150, top: 640 }} />
    <div style={{ position: 'absolute', left: 150, top: 820, fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>sigorta primi · temsilî</div>
    <Sfx at={6} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const Policy: React.FC = () => { const { t } = useShot();
  const doc = <div style={{ width: 760, padding: 40, background: '#fff', borderTop: '14px solid #2A3352', boxShadow: '0 24px 60px rgba(15,23,42,0.18)' }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 54, color: C.ink }}>KREDİ SÖZLEŞMESİ</div>{[0, 1, 2].map((i) => <div key={i} style={{ marginTop: 22, height: 14, width: `${90 - i * 12}%`, borderRadius: 7, background: '#D5DBE7' }} />)}<div style={{ marginTop: 30, padding: '12px 16px', background: '#FFE9A8', fontFamily: F.m, fontWeight: 700, fontSize: 36, color: C.fg }}>+ Hayat sigortası primi</div></div>;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 160, top: 160 }}>{doc}</div>
    <Loupe x={620} y={620} r={170} zoom={1.6} ox={160} oy={160}>{doc}</Loupe>
    <Sfx at={0} name="paper" volume={0.3} />
  </AbsoluteFill>; };
const NotMandatory: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Rings t={t} x={540} y={520} color={C.green} max={360} /><StrikeReplace t={t} at={2} from="ZORUNLU" to="DEĞİL!" size={140} style={{ left: 160, top: 420 }} /><Sfx at={4} name="impact" volume={0.5} /></AbsoluteFill>; };
const Bluff: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 90, top: 220 }}><Typing t={t} at={0} text="“Bu sigorta mecburi, iptal edemezsin!”" size={60} w={900} /></div>
    <Stamp t={t} at={16} text="BLÖF" size={150} style={{ left: 330, top: 640 }} />
    <Sfx at={0} name="notify" volume={0.35} /><Sfx at={16} name="stamp" volume={0.5} />
  </AbsoluteFill>; };
const Cancel: React.FC = () => { const { t, T } = useShot(); const p = T('poliçeyi');
  return <AbsoluteFill>
    <Pop3 t={t} at={0} text="ŞUBEYE GİTME" size={96} color={C.hi} style={{ left: 150, top: 140 }} />
    <Spring at={2} style={{ left: 240, top: 290 }}><VPhone head="Sigorta · Poliçe İşlemleri" color={C.teal} style={{ height: 660 }}>
      <div style={{ padding: 36 }}>{['Poliçe detayı', 'Poliçe iptali'].map((l, i) => <div key={l} style={{ marginTop: 26, padding: '26px 24px', borderRadius: 18, background: i === 1 && t >= p ? '#FDE3E5' : '#F2F4F8', border: i === 1 && t >= p ? `4px solid ${C.red}` : '4px solid transparent', fontFamily: F.u, fontWeight: 800, fontSize: 40, color: i === 1 && t >= p ? C.red : C.fg }}>{l}</div>)}</div>
    </VPhone></Spring>
    <Sfx at={p} name="click" volume={0.4} />
  </AbsoluteFill>; };
const Refund: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 270, top: 520, transform: 'scale(0.95)', transformOrigin: '0 0' }}><BankCard glow style={{ position: 'relative' }} /></div>
    <Flock t={t} at={0} from={[980, 120]} to={[540, 620]} n={7} kind="note" dur={12} every={1.2} />
    <Pop3 t={t} at={4} text="KURUŞU KURUŞUNA" size={84} color={C.green} style={{ left: 130, top: 200 }} />
    <Burst t={t} at={14} x={540} y={640} n={14} colors={[C.teal, C.gold]} />
    <Sfx at={14} name="cash" volume={0.4} />
  </AbsoluteFill>; };
const Cta: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><CommentCta t={t} word="SİGORTA" /></AbsoluteFill>; };
const Send: React.FC = () => { const { t, T } = useShot(); const g = T('göndereyim');
  return <AbsoluteFill><Pop3 t={t} at={0} text="GERİ ALMA REHBERİ" size={80} color={C.hi} style={{ left: 120, top: 260 }} /><Rings t={t} x={540} y={600} color={C.blue} max={300} /><SendPlane t={t} at={g} /></AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Bankadan kredi', C: Loan, sfx: 'impact', host: [{ g: 'point', e: 'normal', place: 'corner' }] },
  { at: 'binlerce liralık', C: Cut, flash: true, host: [{ g: 'facepalm', e: 'saskin', place: 'cornerL', flip: false }] },
  { at: 'hayat sigortası', C: Policy, host: [{ g: 'think', e: 'suphe', place: 'corner' }] },
  { at: 'yasal olarak', C: NotMandatory, shake: true, host: [{ g: 'slam', e: 'ciddi', place: 'corner' }] },
  { at: 'Banka sana', C: Bluff, caption: false, host: [{ g: 'shrug', e: 'suphe', place: 'corner' }] },
  { at: 'krediyi aldıktan', C: Cancel, uses: ['poliçeyi'], host: [{ g: 'point', e: 'mutlu', place: 'corner' }] },
  { at: 'kuruşu kuruşuna', C: Refund, host: [{ g: 'celebrate', e: 'mutlu', place: 'corner' }] },
  { at: 'Yorumlara SİGORTA', C: Cta, sfx: 'riser', host: [{ g: 'pointDown', e: 'mutlu', place: 'cornerL', flip: false }] },
  { at: 'kredi hayat sigortası parasını', C: Send, uses: ['göndereyim'], host: [{ g: 'thumbs', e: 'goz-kirp', place: 'corner' }] },
];
