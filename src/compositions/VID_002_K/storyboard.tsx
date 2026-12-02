/** VID_002_K · Kısa (dikey): adına şirket açılması → MERSİS kilidi → "Yorumlara KORUMA yaz". */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, C, Doc, F, IdCard, Lock, Sfx, Shield } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Stamp } from '../../tempo/props';
import { Bob, Burst, Pop3, Rings, Spring, jolt } from '../../tempo/fx';
import { Glitch, Odometer, crash } from '../../tempo/fx2';
import { CommentCta, SendPlane, VPhone } from '../../tempo/shorts';

export const META: TempoMeta = {
  id: 'VID_002_K', format: 'short',
  title: 'Adına Şirket Açılabilir! e-Devlet MERSİS Kilidini Hemen Aç',
  category: 'Kısa · e-Devlet', speed: { hookEnd: 'sokulabilirsin', hook: 1.1, body: 1.1 },
  thumb: { kicker: 'MERSİS', lines: [{ text: 'ADINA ŞİRKET' }, { text: 'AÇILABİLİR', tone: 'red' }], badge: 'KISA' },
};

const Leak: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Glitch t={t} at={6} d={10}><div style={{ position: 'absolute', left: 190, top: 260, transform: 'scale(1.25)', transformOrigin: '0 0' }}><IdCard style={{ position: 'relative' }} /></div></Glitch>
    <Stamp t={t} at={8} text="SIZDI" size={130} style={{ left: 300, top: 700 }} />
    <Sfx at={8} name="alert" volume={0.4} />
  </AbsoluteFill>; };
const Company: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 300, top: 140 }}><Building label="ŞİRKET" color="#2A3352" style={{ position: 'relative', transform: 'scale(0.9)', transformOrigin: '0 0' }} /></Spring>
    <Spring at={6} style={{ left: 120, top: 720 }}><div style={{ padding: '26px 36px', borderRadius: 22, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', fontFamily: F.m, fontWeight: 700, fontSize: 46, color: C.fg }}>Müdür: <span style={{ color: C.red }}>SEN</span> ••••</div></Spring>
    <Sfx at={6} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const Debt: React.FC = () => { const { t } = useShot(); const c = crash(t, 4);
  return <AbsoluteFill style={{ transform: `translateX(${c.x}px)` }}>
    <Pop3 t={t} at={0} text="VERGİ + İCRA" size={100} color={C.ink} style={{ left: 170, top: 220 }} />
    <Odometer t={t} at={2} value={2400000} size={120} color={C.red} suffix="TL" style={{ left: 110, top: 460 }} />
    <div style={{ position: 'absolute', left: 110, top: 640, fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>temsilî tutar</div>
    <Sfx at={4} name="impact" volume={0.5} />
  </AbsoluteFill>; };
const Door: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 300, top: 150, width: 480, height: 760, borderRadius: '24px 24px 0 0', background: '#8A5A12' }}><div style={{ position: 'absolute', right: 50, top: 390, width: 36, height: 36, borderRadius: 99, background: C.gold }} /></div>
    <Rings t={t} x={540} y={520} color={C.red} max={260} />
    <div style={{ position: 'absolute', left: 260, top: 760 - Math.min(1, t / 14) * 120, transform: 'rotate(-6deg)' }}><Doc title="HACİZ" style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0' }} /></div>
    <Sfx at={0} name="impact" volume={0.4} /><Sfx at={4} name="impact" volume={0.3} />
  </AbsoluteFill>; };
const Mersis: React.FC = () => { const { t, T } = useShot(); const k = T('kilidi'); const boxes = ['Ortak', 'Yetkili'];
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 240, top: 140 }}><VPhone head="e-Devlet · MERSİS Kısıtlama" color={C.edv}>
      <div style={{ padding: 36 }}>
        {boxes.map((b, i) => { const on = t >= k + i * 5; return <div key={b} style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 30, fontFamily: F.u, fontWeight: 800, fontSize: 48, color: C.fg }}><div style={{ width: 70, height: 70, borderRadius: 14, border: `6px solid ${on ? C.green : '#9AA6C0'}`, background: on ? C.green : '#fff', display: 'grid', placeItems: 'center', color: '#fff', fontSize: 50 }}>{on ? '✓' : ''}</div>{b}</div>; })}
        <div style={{ marginTop: 60, padding: '22px 0', borderRadius: 20, textAlign: 'center', background: t >= k + 12 ? C.green : C.panel2, color: '#fff', fontFamily: F.d, fontWeight: 900, fontSize: 40 }}>{t >= k + 12 ? 'KISITLAMA AKTİF' : 'DEVAM ET'}</div>
      </div>
    </VPhone></Spring>
    <Sfx at={k} name="click" volume={0.35} /><Sfx at={k + 5} name="click" volume={0.35} /><Sfx at={k + 12} name="success" volume={0.25} />
  </AbsoluteFill>; };
const Locked: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, 6)}px)` }}>
    <div style={{ position: 'absolute', left: 300, top: 160, transform: 'scale(0.9)', transformOrigin: '0 0', opacity: 0.6 }}><Building label="ŞİRKET" color="#2A3352" style={{ position: 'relative' }} /></div>
    <Spring at={4} style={{ left: 400, top: 330 }}><Lock s={1.5} style={{ position: 'relative' }} /></Spring>
    <Bob amp={6} style={{ left: 120, top: 640 }}><Shield s={1.1} /></Bob>
    <Pop3 t={t} at={8} text="KİMSE KURAMAZ" size={84} color={C.green} style={{ left: 330, top: 760 }} />
    <Burst t={t} at={6} x={540} y={480} n={12} colors={[C.teal, C.gold]} />
    <Sfx at={6} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const Cta: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><CommentCta t={t} word="KORUMA" /></AbsoluteFill>; };
const Send: React.FC = () => { const { t, T } = useShot(); const g = T('göndereyim');
  return <AbsoluteFill>
    {['1. e-Devlet', '2. Ortak + Yetkili', '3. Onayla'].map((l, i) => <Spring key={l} at={i * 4} style={{ left: 140, top: 200 + i * 170 }}><div style={{ padding: '24px 34px', borderRadius: 22, background: '#fff', borderLeft: `14px solid ${C.edv}`, boxShadow: '0 14px 34px rgba(15,23,42,0.12)', fontFamily: F.d, fontWeight: 900, fontSize: 56, color: C.ink }}>{l}</div></Spring>)}
    <SendPlane t={t} at={g} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Kimlik bilgilerin', C: Leak, sfx: 'impact', host: [{ g: 'stop', e: 'saskin', place: 'corner' }] },
  { at: 'adına şirket', C: Company, host: [{ g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'milyonlarca lira', C: Debt, flash: true, host: [{ g: 'facepalm', e: 'uzgun', place: 'corner' }] },
  { at: 'Çoğu kişi', C: Door, shake: true, host: [{ g: 'shrug', e: 'uzgun', place: 'cornerL', flip: false }] },
  { at: "Ama e-Devlet'te", C: Mersis, uses: ['kilidi'], host: [{ g: 'point', e: 'mutlu', place: 'corner' }] },
  { at: 'senin onayın', C: Locked, host: [{ g: 'thumbs', e: 'mutlu', place: 'corner' }] },
  { at: 'Yorumlara KORUMA', C: Cta, sfx: 'riser', host: [{ g: 'pointDown', e: 'mutlu', place: 'cornerL', flip: false }] },
  { at: 'bu güvenlik', C: Send, uses: ['göndereyim'], host: [{ g: 'thumbs', e: 'goz-kirp', place: 'corner' }] },
];
