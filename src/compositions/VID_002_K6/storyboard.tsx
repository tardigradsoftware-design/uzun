/** VID_002_K6 · Pro stil (kullanıcı onayı): gerçekçi arayüz + cam paneller + temiz tipografi; her çekim 2–3 katalog efektinin birleşimi. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, Sfx, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Stamp } from '../../tempo/props';
import { Burst, sp } from '../../tempo/fx';
import { Caret, Glitch, LightLeak, Odometer, crash } from '../../tempo/fx2';
import { Aurora, Chroma, Glass, Grain, HeadlineWall, OutlineFill, ProNotif, ProPhone, PushIn, Redact, Ripple, Sheen, Toggle, VarPulse } from '../../tempo/pro';

export const META: TempoMeta = { id: 'VID_002_K6', format: 'short', title: 'Pro Stil · MERSİS Kilidi', category: 'Kısa · deneme', speed: { hookEnd: 'sokulabilirsin', hook: 1.1, body: 1.1 }, thumb: { kicker: 'PRO', lines: [{ text: 'ADINA ŞİRKET' }] } };

const shake = (t: number, a = 3) => `translate(${Math.sin(t * 2.3) * a}px, ${Math.cos(t * 2.9) * a}px)`; // CAM-08

/** S1 · CAM-14 Crash Zoom + VFX-93 Glitch + UI-27 Redaction + VFX-87 Chromatic */
const S1: React.FC = () => { const { t } = useShot(); const c = crash(t, 6);
  return <AbsoluteFill>
    <Aurora t={t} a="#FFD3D8" b="#E4E9FF" />
    <div style={{ position: 'absolute', inset: 0, transform: `scale(${c.s}) translateX(${c.x}px)`, transformOrigin: '50% 35%' }}>
      <Glitch t={t} at={6} d={8}><Glass style={{ left: 90, top: 200, width: 900, height: 480, padding: 44 }}>
        <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 28, letterSpacing: '0.12em', color: C.dim }}>KİMLİK BİLGİLERİ</div>
        <Redact t={t} at={10} size={44} hide={[1, 3]} lines={['Ad Soyad: •••• ••••', 'T.C. No: •••••••••••', 'Doğum: ••.••.••••', 'Adres: •••• Mah. ••••']} style={{ left: 44, top: 90 }} />
      </Glass></Glitch>
    </div>
    <Chroma t={t} at={14} text="SIZDI" size={190} color={C.red} style={{ left: 90, top: 720 }} />
    <Grain t={t} />
    <Sfx at={6} name="impact" volume={0.45} /><Sfx at={10} name="swish" volume={0.3} />
  </AbsoluteFill>; };
/** S2 · UI-18 Phone Mockup + UI-21 Notification Cascade + CAM-06 Parallax */
const S2: React.FC = () => { const { t } = useShot(); const px = Math.sin(t / 18) * 14;
  return <AbsoluteFill>
    <Aurora t={t} a="#E4E9FF" b="#FFE3E6" />
    <div data-free style={{ position: 'absolute', left: 120 - px * 2, top: 220, width: 840, height: 700, borderRadius: 90, background: 'rgba(255,255,255,0.35)', filter: 'blur(2px)' }} />
    <ProPhone style={{ left: 220 + px, top: 130 }} w={640} h={830} bg="linear-gradient(180deg,#DCE3F5,#F6F7FB)">
      <div style={{ textAlign: 'center', marginTop: 30, fontFamily: F.d, fontWeight: 300, fontSize: 130, color: C.ink, fontVariationSettings: "'wght' 300" }}>09:41</div>
      <div style={{ position: 'relative', height: 520 }}>
        <ProNotif t={t} at={2} app="Ticaret Sicili" icon="T" color="#2A3352" title="Yeni şirket kaydı" body="Müdür olarak adınız eklendi" style={{ top: 20 }} />
        <ProNotif t={t} at={9} app="Vergi Dairesi" icon="V" color={C.edv} title="Mükellefiyet açıldı" body="•••• Ltd. Şti. · temsilî" style={{ top: 210 }} />
      </div>
    </ProPhone>
    <Grain t={t} />
    <Sfx at={2} name="notify" volume={0.4} /><Sfx at={9} name="notify" volume={0.4} />
  </AbsoluteFill>; };
/** S3 · DAT-32 Odometer + VFX-87 Chromatic + CAM-08 Micro-Shake */
const S3: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Aurora t={t} a="#FFC9CF" b="#FFE9EB" c="#F1F3FA" />
    <div style={{ position: 'absolute', inset: 0, transform: shake(t, t > 6 ? 3 : 0) }}>
      <Glass style={{ left: 70, top: 260, width: 940, height: 460, padding: '50px 54px' }}>
        <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 28, letterSpacing: '0.12em', color: C.dim }}>ADINA BİRİKEN BORÇ</div>
        <Odometer t={t} at={0} value={2400000} size={128} color={C.red} suffix="TL" style={{ position: 'relative', marginTop: 40 }} />
        <div style={{ marginTop: 30, fontFamily: F.u, fontWeight: 600, fontSize: 26, color: C.dim }}>temsilî tutar</div>
        <Sheen t={t} at={16} />
      </Glass>
      <Chroma t={t} at={8} text="VERGİ + İCRA" size={96} color={C.ink} style={{ left: 80, top: 790 }} />
    </div>
    <Grain t={t} />
    <Sfx at={8} name="impact" volume={0.45} />
  </AbsoluteFill>; };
/** S4 · UI-20 Headline Wall + TYP-59 Stamp Slam + VFX-90 Grain */
const S4: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Aurora t={t} a="#EEF1F8" b="#FFE1E4" />
    <HeadlineWall t={t} style={{ left: 60, top: 170 }} items={['Habersiz kurulan şirket borçla döndü', 'Kapıya gelen haciz şaşkınlık yarattı', 'Sızan kimlikle müdür yapıldı', 'Vergi borcu tebligatla öğrenildi']} />
    <div style={{ position: 'absolute', left: 70, top: 690, fontFamily: F.u, fontWeight: 600, fontSize: 24, color: C.dim }}>temsilî manşetler</div>
    <Stamp t={t} at={12} text="HACİZ" size={160} style={{ left: 260, top: 740 }} />
    <Grain t={t} />
    <Sfx at={12} name="stamp" volume={0.5} />
  </AbsoluteFill>; };
/** S5 · UI-18 Phone + UI-23 Search Autocomplete + UI-22 Click Ripple + UI-25 Toggle */
const S5: React.FC = () => { const { t, T } = useShot(); const k = T('kilidi');
  const sug = ['Ortak Yetkili Kısıtlama', 'Ortaklık bilgileri', 'Yetki belgesi sorgulama'];
  const on1 = r(t, k, 6), on2 = r(t, k + 6, 6);
  return <AbsoluteFill>
    <Aurora t={t} a="#FFD9DE" b="#E9EEFF" />
    <ProPhone style={{ left: 220, top: 130 }} w={640} h={830}>
      <div style={{ height: 120, marginTop: -60, paddingTop: 70, background: C.edv, paddingLeft: 40, fontFamily: F.u, fontWeight: 800, fontSize: 34, color: '#fff' }}>e-Devlet</div>
      <div style={{ margin: '30px 34px 0', padding: '22px 26px', borderRadius: 18, background: '#F2F4F8', fontFamily: F.u, fontWeight: 600, fontSize: 32, color: C.fg }}><Caret t={t} at={0} end={10} text="ortak yetkili" /></div>
      {t >= 8 && t < k && <div style={{ margin: '8px 34px', borderRadius: 18, background: '#fff', boxShadow: '0 12px 30px rgba(15,23,42,0.12)' }}>{sug.map((s, i) => <div key={s} style={{ padding: '20px 26px', borderTop: i ? '1px solid #EEF1F6' : 'none', fontFamily: F.u, fontWeight: i ? 500 : 800, fontSize: 28, color: i ? C.dim : C.ink, opacity: Math.min(1, sp(t, 8 + i * 2, 8)) }}>{s}</div>)}</div>}
      {t >= k && <div style={{ margin: '40px 40px 0' }}>{[['Ortak', on1], ['Yetkili', on2]].map(([l, p]) => <div key={l as string} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '26px 0', borderBottom: '1px solid #EEF1F6', fontFamily: F.u, fontWeight: 700, fontSize: 40, color: C.ink }}>{l}<Toggle p={p as number} /></div>)}</div>}
    </ProPhone>
    <Ripple t={t} at={k - 2} x={540} y={500} />
    <Ripple t={t} at={k} x={760} y={560} color={C.green} />
    <Ripple t={t} at={k + 6} x={760} y={690} color={C.green} />
    <Grain t={t} />
    <Sfx at={k} name="click" volume={0.4} /><Sfx at={k + 6} name="click" volume={0.4} />
  </AbsoluteFill>; };
/** S6 · VFX-95 Glassmorphism + VFX-96 Metallic Sheen + TYP-57 Outline-to-Fill */
const S6: React.FC = () => { const { t } = useShot(); const p = sp(t, 0, 12);
  return <AbsoluteFill>
    <Aurora t={t} a="#CFF1E6" b="#E4F0FF" c="#F2FBF7" />
    <Glass style={{ left: 140, top: 200, width: 800, height: 420, padding: 50, transform: `scale(${Math.min(1, 0.9 + 0.1 * p)})` }}>
      <svg width="130" height="150" viewBox="0 0 100 116"><path d="M50 4 L92 20 V56 C92 84 72 104 50 112 C28 104 8 84 8 56 V20 Z" fill={C.green} /><path d="M30 58 L45 73 L72 44" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <div style={{ marginTop: 26, fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.12em', color: C.green }}>KISITLAMA AKTİF</div>
      <div style={{ marginTop: 10, fontFamily: F.u, fontWeight: 600, fontSize: 30, color: C.fg }}>Onayın olmadan şirket kaydı yapılamaz</div>
      <Sheen t={t} at={8} />
    </Glass>
    <OutlineFill t={t} at={6} text="KİMSE KURAMAZ" size={88} style={{ left: 70, top: 700 }} />
    <Grain t={t} />
    <Sfx at={0} name="success" volume={0.25} />
  </AbsoluteFill>; };
/** S7 · UI-30 Chat Typing + TYP-50 Variable Font Pulse + VFX-97 Confetti */
const S7: React.FC = () => { const { t } = useShot(); const done = t >= 16;
  return <AbsoluteFill>
    <Aurora t={t} a="#FFE6C7" b="#E9EEFF" />
    <Glass style={{ left: 80, top: 230, width: 920, height: 520, padding: '40px 44px' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 28, letterSpacing: '0.12em', color: C.dim }}>YORUM YAZ</div>
      <div style={{ position: 'relative', marginTop: 28, height: 230, borderRadius: 26, background: '#fff', border: `3px solid ${done ? C.hi : '#E2E7F1'}` }}>
        {!done ? <div style={{ padding: '40px 40px', fontFamily: F.d, fontWeight: 900, fontSize: 130, color: C.ink }}><Caret t={t} at={4} end={14} text="KORUMA" /></div> : <VarPulse t={t} text="KORUMA" size={150} color={C.hi} style={{ left: 40, top: 30 }} />}
      </div>
      <div style={{ marginTop: 26, height: 70, borderRadius: 999, background: done ? C.hi : '#D5DBE7', display: 'grid', placeItems: 'center', fontFamily: F.u, fontWeight: 800, fontSize: 32, color: '#fff' }}>Gönder</div>
    </Glass>
    {done && <Burst t={t} at={16} x={540} y={480} n={18} colors={[C.hi, C.gold, C.teal, C.blue]} />}
    <Grain t={t} />
    <Sfx at={4} name="key" volume={0.3} /><Sfx at={16} name="pop" volume={0.45} />
  </AbsoluteFill>; };
/** S8 · TIM-82 Slide Push + Blur + UI-30 Chat + VFX-91 Light Leak */
const S8: React.FC = () => { const { t, T } = useShot(); const g = T('göndereyim');
  return <AbsoluteFill>
    <Aurora t={t} a="#E4E9FF" b="#FFF1C9" />
    <PushIn t={t}>
      <ProPhone style={{ left: 220, top: 130 }} w={640} h={830} bg="#F6F7FB">
        <div style={{ padding: '30px 34px', borderBottom: '1px solid #E2E7F1', fontFamily: F.u, fontWeight: 800, fontSize: 32, color: C.ink, marginTop: 30 }}>Hukuk Notu</div>
        {t >= 4 && <div style={{ margin: '30px 34px', maxWidth: 480, padding: '22px 26px', borderRadius: '28px 28px 28px 8px', background: '#fff', boxShadow: '0 8px 20px rgba(15,23,42,0.08)', fontFamily: F.u, fontWeight: 600, fontSize: 30, color: C.fg, transform: `scale(${Math.min(1, sp(t, 4, 10))})`, transformOrigin: '0 100%' }}>MERSİS kilidi rehberin hazır.</div>}
        {t >= g && <div style={{ margin: '0 34px', maxWidth: 480, padding: '22px 26px', borderRadius: '28px 28px 28px 8px', background: '#fff', boxShadow: '0 8px 20px rgba(15,23,42,0.08)', fontFamily: F.u, fontWeight: 600, fontSize: 30, color: C.fg, lineHeight: 1.5, transform: `scale(${Math.min(1, sp(t, g, 10))})`, transformOrigin: '0 100%' }}>1. e-Devlet<br />2. Ortak + Yetkili<br />3. Onayla</div>}
      </ProPhone>
    </PushIn>
    <LightLeak t={t} at={g} />
    <Grain t={t} />
    <Sfx at={4} name="notify" volume={0.35} /><Sfx at={g} name="notify" volume={0.4} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Kimlik bilgilerin', C: S1, sfx: 'impact', host: [{ g: 'stop', e: 'saskin', place: 'corner' }] },
  { at: 'adına şirket', C: S2, host: [{ g: 'facepalm', e: 'saskin', place: 'cornerL', flip: false }] },
  { at: 'milyonlarca lira', C: S3, flash: true, host: [{ g: 'facepalm', e: 'uzgun', place: 'corner' }] },
  { at: 'Çoğu kişi', C: S4, host: [{ g: 'shrug', e: 'uzgun', place: 'cornerL', flip: false }] },
  { at: "Ama e-Devlet'te", C: S5, panel: true, uses: ['kilidi'], host: [{ g: 'point', e: 'mutlu', place: 'corner' }] },
  { at: 'senin onayın', C: S6, host: [{ g: 'thumbs', e: 'mutlu', place: 'corner' }] },
  { at: 'Yorumlara KORUMA', C: S7, sfx: 'riser', host: [{ g: 'pointDown', e: 'mutlu', place: 'cornerL', flip: false }] },
  { at: 'bu güvenlik', C: S8, uses: ['göndereyim'], host: [{ g: 'thumbs', e: 'goz-kirp', place: 'corner' }] },
];
