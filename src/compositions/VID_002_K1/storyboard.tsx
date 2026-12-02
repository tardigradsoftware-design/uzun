/** VID_002_K1 · Tarz 1 "Haber flaşı": SON DAKİKA bandı, manşet alt bantları, alarm. Açık tema. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, C, Doc, F, IdCard, Lock, Sfx } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Burst, Rings, Spring, jolt } from '../../tempo/fx';
import { Glitch, Odometer } from '../../tempo/fx2';
import { CommentCta, SendPlane, VPhone } from '../../tempo/shorts';

export const META: TempoMeta = { id: 'VID_002_K1', format: 'short', title: 'Tarz 1 · Haber Flaşı · MERSİS Kilidi', category: 'Kısa · deneme', speed: { hookEnd: 'sokulabilirsin', hook: 1.1, body: 1.1 }, thumb: { kicker: 'SON DAKİKA', lines: [{ text: 'ADINA ŞİRKET' }] } };

/** sabit haber çerçevesi: üst kırmızı SON DAKİKA, altta kayan şerit */
const News: React.FC<{ t: number; head: string; tone?: string; children?: React.ReactNode }> = ({ t, head, tone = C.red, children }) => (
  <AbsoluteFill>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 30, height: 96, background: tone, display: 'flex', alignItems: 'center', gap: 20, padding: '0 40px' }}>
      <div style={{ width: 26, height: 26, borderRadius: 99, background: '#fff', opacity: 0.5 + 0.5 * Math.abs(Math.sin(t / 5)) }} />
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 52, color: '#fff', letterSpacing: '0.02em' }}>{tone === C.red ? 'SON DAKİKA' : 'ÇÖZÜM'}</div>
      <div style={{ marginLeft: 'auto', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>HUKUK NOTU</div>
    </div>
    {children}
    <div style={{ position: 'absolute', left: 40, right: 40, top: 760 }}><Spring at={2} origin="0% 50%" style={{ position: 'relative' }}><div style={{ background: '#fff', borderLeft: `18px solid ${tone}`, padding: '22px 30px', boxShadow: '0 16px 40px rgba(15,23,42,0.16)', fontFamily: F.d, fontWeight: 900, fontSize: 64, lineHeight: 1.05, color: C.ink }}>{head}</div></Spring></div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 910, height: 56, background: C.ink, overflow: 'hidden' }}><div data-free style={{ position: 'absolute', top: 10, left: 1080 - ((t * 9) % 2400), whiteSpace: 'nowrap', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.gold }}>KİMLİK SIZINTISI · ADINA ŞİRKET RİSKİ · E-DEVLET MERSİS KİLİDİ · 1 DAKİKA · KİMLİK SIZINTISI · ADINA ŞİRKET RİSKİ</div></div>
  </AbsoluteFill>
);
const S1: React.FC = () => { const { t } = useShot(); return <News t={t} head="KİMLİK BİLGİLERİ SIZDI"><Glitch t={t} at={4} d={10}><div style={{ position: 'absolute', left: 240, top: 220, transform: 'scale(1.1)', transformOrigin: '0 0' }}><IdCard style={{ position: 'relative' }} /></div></Glitch><Sfx at={0} name="alert" volume={0.4} /></News>; };
const S2: React.FC = () => { const { t } = useShot(); return <News t={t} head="ADINA ŞİRKET KURULDU"><Spring at={0} style={{ left: 300, top: 180 }}><Building label="•••• A.Ş." color="#2A3352" style={{ position: 'relative', transform: 'scale(0.85)', transformOrigin: '0 0' }} /></Spring><Sfx at={2} name="impact" volume={0.4} /></News>; };
const S3: React.FC = () => { const { t } = useShot(); return <News t={t} head="MİLYONLUK VERGİ VE İCRA"><div style={{ transform: `translateY(${jolt(t, 4)}px)` }}><Odometer t={t} at={0} value={2400000} size={120} color={C.red} suffix="TL" style={{ left: 110, top: 300 }} /><div style={{ position: 'absolute', left: 110, top: 470, fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>temsilî tutar</div></div><Sfx at={4} name="impact" volume={0.45} /></News>; };
const S4: React.FC = () => { const { t } = useShot(); return <News t={t} head="HACİZ KAĞIDI KAPIDA"><Rings t={t} x={540} y={430} color={C.red} max={260} /><Spring at={0} style={{ left: 300, top: 180 }}><Doc title="HACİZ" style={{ position: 'relative', transform: 'rotate(-5deg)' }} /></Spring><Sfx at={0} name="stamp" volume={0.4} /></News>; };
const S5: React.FC = () => { const { t, T } = useShot(); const k = T('kilidi'); return <News t={t} head="E-DEVLET’TE TEK KİLİT" tone={C.green}><Spring at={0} style={{ left: 290, top: 150 }}><VPhone head="e-Devlet · MERSİS" color={C.edv} style={{ width: 500, height: 580 }}><div style={{ padding: 30 }}>{['Ortak', 'Yetkili'].map((b, i) => { const on = t >= k + i * 5; return <div key={b} style={{ display: 'flex', gap: 18, alignItems: 'center', marginTop: 26, fontFamily: F.u, fontWeight: 800, fontSize: 44 }}><div style={{ width: 60, height: 60, borderRadius: 12, background: on ? C.green : '#fff', border: `5px solid ${on ? C.green : '#9AA6C0'}`, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 40 }}>{on ? '✓' : ''}</div>{b}</div>; })}</div></VPhone></Spring><Sfx at={k} name="click" volume={0.35} /><Sfx at={k + 5} name="click" volume={0.35} /></News>; };
const S6: React.FC = () => { const { t } = useShot(); return <News t={t} head="KİMSE ADINA ŞİRKET KURAMAZ" tone={C.green}><Spring at={0} style={{ left: 410, top: 230 }}><Lock s={1.4} style={{ position: 'relative' }} /></Spring><Burst t={t} at={4} x={540} y={400} n={12} colors={[C.teal, C.gold]} /><Sfx at={4} name="impact" volume={0.4} /></News>; };
const S7: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><CommentCta t={t} word="KORUMA" /></AbsoluteFill>; };
const S8: React.FC = () => { const { t, T } = useShot(); return <News t={t} head="REHBER DM’DE" tone={C.green}><SendPlane t={t} at={T('göndereyim')} /></News>; };

export const SHOTS: Shot[] = [
  { at: 'Kimlik bilgilerin', C: S1, sfx: 'impact', host: [{ g: 'stop', e: 'saskin', place: 'corner' }] },
  { at: 'adına şirket', C: S2, host: [{ g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'milyonlarca lira', C: S3, flash: true, host: [{ g: 'facepalm', e: 'uzgun', place: 'corner' }] },
  { at: 'Çoğu kişi', C: S4, shake: true, host: [{ g: 'shrug', e: 'uzgun', place: 'cornerL', flip: false }] },
  { at: "Ama e-Devlet'te", C: S5, uses: ['kilidi'], host: [{ g: 'point', e: 'mutlu', place: 'corner' }] },
  { at: 'senin onayın', C: S6, host: [{ g: 'thumbs', e: 'mutlu', place: 'corner' }] },
  { at: 'Yorumlara KORUMA', C: S7, sfx: 'riser', host: [{ g: 'pointDown', e: 'mutlu', place: 'cornerL', flip: false }] },
  { at: 'bu güvenlik', C: S8, uses: ['göndereyim'], host: [{ g: 'thumbs', e: 'goz-kirp', place: 'corner' }] },
];
