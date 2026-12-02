/** VID_002_K2 · Tarz 2 "Telefon POV": video izleyicinin kendi telefonu gibi akar — bildirimler, SMS, e-Devlet, kilit. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, Sfx } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Spring, jolt } from '../../tempo/fx';
import { Caret, Odometer } from '../../tempo/fx2';
import { SendPlane } from '../../tempo/shorts';

export const META: TempoMeta = { id: 'VID_002_K2', format: 'short', title: 'Tarz 2 · Telefon POV · MERSİS Kilidi', category: 'Kısa · deneme', speed: { hookEnd: 'sokulabilirsin', hook: 1.1, body: 1.1 }, thumb: { kicker: 'POV', lines: [{ text: 'ADINA ŞİRKET' }] } };

/** tam kadraj telefon (x 150–930, y 130–960) */
const Screen: React.FC<{ bg?: string; children?: React.ReactNode; t: number; shake?: number }> = ({ bg = '#F4F6FB', children, t, shake = -99 }) => (
  <div style={{ position: 'absolute', left: 150, top: 130, width: 780, height: 830, borderRadius: 70, background: '#111827', padding: 20, transform: `translateX(${jolt(t, shake) * 0.6}px)`, boxShadow: '0 40px 90px rgba(15,23,42,0.3)' }}>
    <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 52, background: bg, overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '22px 44px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.fg }}><span>09:41</span><span>▮▮▮ 5G</span></div>
      {children}
    </div>
  </div>
);
const Notif: React.FC<{ at: number; app: string; color: string; title: string; body: string; top: number }> = ({ at, app, color, title, body, top }) => (
  <Spring at={at} style={{ left: 30, top, right: 30 }}><div style={{ position: 'relative', padding: '22px 26px', borderRadius: 28, background: 'rgba(255,255,255,0.96)', boxShadow: '0 14px 30px rgba(15,23,42,0.16)' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontFamily: F.u, fontWeight: 800, fontSize: 24, color: C.dim }}><div style={{ width: 36, height: 36, borderRadius: 10, background: color }} />{app} · şimdi</div>
    <div style={{ marginTop: 10, fontFamily: F.u, fontWeight: 900, fontSize: 34, color: C.ink }}>{title}</div>
    <div style={{ marginTop: 4, fontFamily: F.u, fontWeight: 600, fontSize: 30, color: C.fg }}>{body}</div>
  </div></Spring>
);
const S1: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><Screen t={t} bg="linear-gradient(180deg,#DCE6FF,#F4F6FB)"><div style={{ textAlign: 'center', marginTop: 40, fontFamily: F.d, fontWeight: 900, fontSize: 150, color: C.ink }}>09:41</div><Notif at={6} app="Güvenlik" color={C.red} title="Kimlik verileriniz sızdırıldı" body="Bir veri ihlalinde adınız geçiyor." top={360} /></Screen><Sfx at={6} name="notify" volume={0.45} /></AbsoluteFill>; };
const S2: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><Screen t={t} bg="linear-gradient(180deg,#DCE6FF,#F4F6FB)"><Notif at={0} app="Ticaret Sicili" color="#2A3352" title="Yeni şirket kaydı" body="Müdür: Siz · •••• A.Ş." top={120} /><Notif at={8} app="Vergi" color={C.edv} title="Borç bildirimi" body="Şirketinize vergi borcu tahakkuk etti" top={330} /></Screen><Sfx at={0} name="notify" volume={0.4} /><Sfx at={8} name="notify" volume={0.4} /></AbsoluteFill>; };
const S3: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><Screen t={t} shake={6}><div style={{ padding: '60px 50px' }}><div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 34, color: C.dim }}>Toplam borç</div><Odometer t={t} at={0} value={2400000} size={100} color={C.red} suffix="TL" style={{ position: 'relative', marginTop: 20 }} /><div style={{ marginTop: 16, fontFamily: F.u, fontWeight: 700, fontSize: 26, color: C.dim }}>temsilî tutar</div><div style={{ marginTop: 60, padding: '26px 30px', borderRadius: 24, background: '#FDE3E5', fontFamily: F.u, fontWeight: 900, fontSize: 40, color: C.red }}>VERGİ + İCRA</div></div></Screen><Sfx at={6} name="impact" volume={0.45} /></AbsoluteFill>; };
const S4: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><Screen t={t} bg="linear-gradient(180deg,#FFE3E5,#F4F6FB)"><div style={{ textAlign: 'center', marginTop: 40, fontFamily: F.d, fontWeight: 900, fontSize: 150, color: C.ink }}>07:12</div><Notif at={4} app="İcra Dairesi" color={C.red} title="HACİZ BİLDİRİMİ" body="Kapınıza tebligat bırakıldı" top={360} /></Screen><Sfx at={4} name="alert" volume={0.45} /></AbsoluteFill>; };
const S5: React.FC = () => { const { t, T } = useShot(); const k = T('kilidi'); return <AbsoluteFill><Screen t={t}><div style={{ height: 100, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 40px', fontFamily: F.u, fontWeight: 800, fontSize: 34, color: '#fff' }}>e-Devlet</div><div style={{ margin: 40, padding: '24px 28px', borderRadius: 20, background: '#fff', border: `3px solid ${C.edv}`, fontFamily: F.u, fontWeight: 700, fontSize: 36, color: C.fg }}><Caret t={t} at={0} end={12} text="Ortak Yetkili Kısıtlama" /></div>{['Ortak', 'Yetkili'].map((b, i) => { const on = t >= k + i * 5; return <div key={b} style={{ display: 'flex', gap: 20, alignItems: 'center', margin: '26px 50px', fontFamily: F.u, fontWeight: 800, fontSize: 46 }}><div style={{ width: 66, height: 66, borderRadius: 14, background: on ? C.green : '#fff', border: `5px solid ${on ? C.green : '#9AA6C0'}`, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 44 }}>{on ? '✓' : ''}</div>{b}</div>; })}</Screen><Sfx at={k} name="click" volume={0.4} /><Sfx at={k + 5} name="click" volume={0.4} /></AbsoluteFill>; };
const S6: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><Screen t={t} bg="linear-gradient(180deg,#DFF5EE,#F4F6FB)"><div style={{ margin: '140px auto 0', width: 240, height: 240, borderRadius: 999, background: C.green, display: 'grid', placeItems: 'center', fontSize: 150, color: '#fff', transform: `scale(${Math.min(1, t / 8)})` }}>✓</div><div style={{ textAlign: 'center', marginTop: 40, fontFamily: F.d, fontWeight: 900, fontSize: 64, color: C.green }}>KISITLAMA AKTİF</div><div style={{ textAlign: 'center', marginTop: 16, fontFamily: F.u, fontWeight: 700, fontSize: 32, color: C.fg }}>Onayın olmadan şirket kurulamaz</div></Screen><Sfx at={2} name="success" volume={0.3} /></AbsoluteFill>; };
const S7: React.FC = () => { const { t } = useShot(); return <AbsoluteFill><Screen t={t}><div style={{ padding: '40px 40px', fontFamily: F.u, fontWeight: 800, fontSize: 34, color: C.dim }}>Yorumlar</div><div style={{ margin: '0 40px', padding: '26px 30px', borderRadius: 26, background: '#fff', border: `4px solid ${C.hi}`, fontFamily: F.d, fontWeight: 900, fontSize: 110, color: C.ink }}><Caret t={t} at={4} end={14} text="KORUMA" /></div><div style={{ margin: '30px 40px', padding: '22px 0', borderRadius: 20, textAlign: 'center', background: t >= 18 ? C.hi : C.panel2, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>GÖNDER</div></Screen><Sfx at={4} name="key" volume={0.35} /><Sfx at={18} name="pop" volume={0.4} /></AbsoluteFill>; };
const S8: React.FC = () => { const { t, T } = useShot(); const g = T('göndereyim'); return <AbsoluteFill><Screen t={t}>{t >= g + 10 && <Notif at={g + 10} app="Hukuk Notu" color={C.gold} title="Rehber geldi" body="MERSİS kilidi · adım adım" top={200} />}</Screen><SendPlane t={t} at={g} /></AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Kimlik bilgilerin', C: S1, sfx: 'impact', host: [{ g: 'stop', e: 'saskin', place: 'corner' }] },
  { at: 'adına şirket', C: S2, host: [{ g: 'facepalm', e: 'saskin', place: 'cornerL', flip: false }] },
  { at: 'milyonlarca lira', C: S3, flash: true, host: [{ g: 'facepalm', e: 'uzgun', place: 'corner' }] },
  { at: 'Çoğu kişi', C: S4, host: [{ g: 'shrug', e: 'uzgun', place: 'cornerL', flip: false }] },
  { at: "Ama e-Devlet'te", C: S5, uses: ['kilidi'], host: [{ g: 'point', e: 'mutlu', place: 'corner' }] },
  { at: 'senin onayın', C: S6, host: [{ g: 'celebrate', e: 'mutlu', place: 'corner' }] },
  { at: 'Yorumlara KORUMA', C: S7, sfx: 'riser', host: [{ g: 'pointDown', e: 'mutlu', place: 'cornerL', flip: false }] },
  { at: 'bu güvenlik', C: S8, uses: ['göndereyim'], host: [{ g: 'thumbs', e: 'goz-kirp', place: 'corner' }] },
];
