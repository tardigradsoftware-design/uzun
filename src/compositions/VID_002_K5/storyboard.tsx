/** VID_002_K5 · Tarz 5 "Maskot anlatıcı": Kalem ortada büyük, kameraya konuşur; ikonlar yanlarda belirir; altyazı üstte. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, C, Doc, F, IdCard, Lock, Sfx } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Bob, Burst, Rings, Spring } from '../../tempo/fx';
import { CommentCta, SendPlane } from '../../tempo/shorts';

export const META: TempoMeta = { id: 'VID_002_K5', format: 'short', shortLayout: 'host', title: 'Tarz 5 · Maskot Anlatıcı · MERSİS Kilidi', category: 'Kısa · deneme', speed: { hookEnd: 'sokulabilirsin', hook: 1.1, body: 1.1 }, thumb: { kicker: 'KALEM ANLATIYOR', lines: [{ text: 'ADINA ŞİRKET' }] } };

/** sol/sağ yüzen ikon kartı (y 380–620 bandı: altyazı üstte, maskot ortada-altta) */
const Side: React.FC<{ at?: number; left: number; top?: number; children: React.ReactNode; label: string; tone?: string }> = ({ at = 0, left, top = 360, children, label, tone = C.ink }) => (
  <Spring at={at} style={{ left, top }}><Bob amp={6}><div style={{ width: 300, padding: 18, borderRadius: 24, background: '#fff', boxShadow: '0 18px 40px rgba(15,23,42,0.16)', textAlign: 'center' }}><div style={{ height: 150, display: 'grid', placeItems: 'center', overflow: 'hidden' }}>{children}</div><div style={{ marginTop: 8, fontFamily: F.d, fontWeight: 900, fontSize: 38, color: tone }}>{label}</div></div></Bob></Spring>
);
const sc = (s: number, n: React.ReactNode) => <div style={{ transform: `scale(${s})` }}>{n}</div>;
const S1: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><Rings t={t} x={540} y={900} color={C.red} max={360} /><Side left={60} label="SIZDI" tone={C.red}>{sc(0.45, <IdCard style={{ position: 'relative' }} />)}</Side><Sfx at={0} name="alert" volume={0.35} /></AbsoluteFill>; };
const S2: React.FC = () => <AbsoluteFill><Side left={720} label="ŞİRKET">{sc(0.4, <Building color="#2A3352" style={{ position: 'relative' }} />)}</Side></AbsoluteFill>;
const S3: React.FC = () => <AbsoluteFill><Side left={60} label="BORÇ" tone={C.red}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.red }}>2,4 M TL<div style={{ fontSize: 20, color: C.dim }}>temsilî</div></div></Side><Side at={6} left={720} label="İCRA" tone={C.red}>{sc(0.4, <Doc title="İCRA" style={{ position: 'relative' }} />)}</Side><Sfx at={6} name="impact" volume={0.4} /></AbsoluteFill>;
const S4: React.FC = () => <AbsoluteFill><Side left={720} label="HACİZ" tone={C.red}>{sc(0.4, <Doc title="HACİZ" style={{ position: 'relative' }} />)}</Side><Sfx at={0} name="stamp" volume={0.4} /></AbsoluteFill>;
const S5: React.FC = () => { const { t, T } = useShot(); const k = T('kilidi'); return <AbsoluteFill><Side left={60} label="e-DEVLET" tone={C.edv}><div style={{ padding: '16px 24px', borderRadius: 14, background: C.edv, color: '#fff', fontFamily: F.u, fontWeight: 900, fontSize: 40 }}>MERSİS</div></Side>{t >= k && <Side at={k} left={720} label="KİLİT" tone={C.green}>{sc(0.8, <Lock s={0.8} style={{ position: 'relative' }} />)}</Side>}<Sfx at={k} name="click" volume={0.4} /></AbsoluteFill>; };
const S6: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><Side left={390} top={330} label="KORUNDU" tone={C.green}>{sc(0.8, <Lock s={0.8} style={{ position: 'relative' }} />)}</Side><Burst t={t} at={4} x={540} y={450} n={14} colors={[C.teal, C.gold]} /><Sfx at={4} name="success" volume={0.3} /></AbsoluteFill>; };
const S7: React.FC = () => { const { t } = useShot(); return <AbsoluteFill style={{ transform: 'translateY(60px)' }}><CommentCta t={t} word="KORUMA" /></AbsoluteFill>; };
const S8: React.FC = () => { const { t, T } = useShot(); return <AbsoluteFill><SendPlane t={t} at={T('göndereyim')} /></AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Kimlik bilgilerin', C: S1, sfx: 'impact', host: [{ g: 'wave', e: 'saskin', place: 'stage' }, { at: 'sızdıysa', g: 'stop', e: 'saskin', place: 'side', flip: true }] },
  { at: 'adına şirket', C: S2, host: [{ g: 'point', e: 'ciddi', place: 'sideL', flip: false }] },
  { at: 'milyonlarca lira', C: S3, flash: true, host: [{ g: 'facepalm', e: 'uzgun', place: 'stage' }] },
  { at: 'Çoğu kişi', C: S4, host: [{ g: 'shrug', e: 'uzgun', place: 'sideL', flip: false }] },
  { at: "Ama e-Devlet'te", C: S5, uses: ['kilidi'], host: [{ g: 'explain', e: 'mutlu', place: 'stage' }] },
  { at: 'senin onayın', C: S6, host: [{ g: 'celebrate', e: 'mutlu', place: 'stage' }] },
  { at: 'Yorumlara KORUMA', C: S7, sfx: 'riser', host: [{ g: 'pointDown', e: 'mutlu', place: 'cornerL', flip: false }] },
  { at: 'bu güvenlik', C: S8, uses: ['göndereyim'], host: [{ g: 'thumbs', e: 'goz-kirp', place: 'stage' }] },
];
