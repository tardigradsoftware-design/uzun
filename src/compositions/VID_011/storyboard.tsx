/** VID_011 · İzinsiz reklam SMS/aramaları: e-Devlet İYS ve şikayet — videoya özel, canlı hareketli çekimler. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, C, Doc, F, IdCard, Mark, Phone, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, midCta, search, table } from '../../tempo/kits';
import { Flash, Label, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Reveal, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';

export const META: TempoMeta = {
  id: 'VID_011',
  title: 'İzinsiz Reklam SMS ve Aramaları Nasıl Engellenir? e-Devlet İYS ve Şikayet Rehberi',
  category: 'Tüketici · İYS',
  speed: { hookEnd: 'kestirebilirsin', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'e-DEVLET İYS', lines: [{ text: 'REKLAM SMS' }, { text: 'TEK HAMLEDE', tone: 'gold' }, { text: 'BİTİR', tone: 'red' }], badge: '3 İŞ GÜNÜ' },
  endAt: 'Ekrandaki videoda',
};

/* ── bu videoya özel çizimler ── */
const Sms: React.FC<{ text: string; color?: string; w?: number }> = ({ text, color = '#E5ECFF', w = 300 }) => (
  <div data-free style={{ width: w, padding: '14px 20px', borderRadius: '22px 22px 22px 6px', background: color, boxShadow: '0 10px 24px rgba(15,23,42,0.14)', fontFamily: F.u, fontWeight: 800, fontSize: 26, color: C.fg }}>{text}</div>
);
const Toggle: React.FC<{ on: boolean; s?: number }> = ({ on, s = 1 }) => (
  <div style={{ width: 120 * s, height: 64 * s, borderRadius: 99, background: on ? C.teal : C.red, position: 'relative', boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.15)' }}>
    <div style={{ position: 'absolute', top: 7 * s, left: on ? 63 * s : 7 * s, width: 50 * s, height: 50 * s, borderRadius: 99, background: '#fff', boxShadow: '0 4px 10px rgba(0,0,0,0.2)' }} />
  </div>
);
const Ringing: React.FC<{ t: number; x: number; y: number; on?: boolean; label?: string }> = ({ t, x, y, on = true, label = 'REKLAM' }) => (
  <>
    {on && <Rings t={t} x={x + 170} y={y + 330} color={C.red} max={300} />}
    <Phone head={on ? label : 'Sessiz'} style={{ left: x, top: y, transform: `scale(0.85) rotate(${on ? Math.sin(t * 2.6) * 4 : 0}deg)`, transformOrigin: '50% 50%' }}>
      <div style={{ marginTop: 160, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 44, color: on ? C.red : C.green }}>{on ? 'GELEN ARAMA' : 'SESSİZ ✓'}</div>
      <div style={{ margin: '30px auto 0', width: 120, height: 120, borderRadius: 99, background: on ? C.green : C.panel2, transform: `scale(${on ? 1 + Math.sin(t) * 0.08 : 1})` }} />
    </Phone>
  </>
);

/* ════════ GİRİŞ (1.3x) ════════ */
const AllDay: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, 2) + jolt(t, 10)}px)` }}>
    <Ringing t={t} x={760} y={150} />
    {[0, 1, 2].map((i) => <Spring key={i} at={3 + i * 4} style={{ left: 200 + i * 40, top: 260 + i * 170 }}><Sms text={['Kampanya hattı arıyor', 'Özel teklif arıyor', 'Kredi fırsatı arıyor']![i]} color="#FDE2E4" w={360} /></Spring>)}
    <Sfx at={2} name="notify" volume={0.35} /><Sfx at={10} name="notify" volume={0.3} />
  </AbsoluteFill>; };
const SmsSwarm: React.FC = () => { const { t } = useShot(); const msgs = ['%50 İNDİRİM!', 'Son gün!', 'Kredi onayı', 'Hediye puan', 'Kaçırma!', 'Fırsat!'];
  return <AbsoluteFill>
    <Bob amp={8} style={{ left: 1280, top: 170 }}><Phone head="Mesajlar" style={{ position: 'relative', transform: 'scale(0.85)', transformOrigin: '0 0' }}><div style={{ marginTop: 40, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.red }}>{Math.min(99, Math.floor(t * 1.6))}</div><div style={{ textAlign: 'center', fontFamily: F.u, fontWeight: 800, fontSize: 26, color: C.dim }}>okunmamış</div></Phone></Bob>
    <Flock t={t} at={0} from={[200, 820]} to={[1440, 420]} n={6} every={2.4} dur={22} arc={300} node={undefined} kind="note" s={0} />
    {msgs.map((m, i) => { const p = r(t, i * 2.5, 20, 'cubicInOut'); if (p >= 1 || t < i * 2.5) return null; const x = 160 + p * 1150, y = 820 - Math.sin(p * Math.PI) * 420 - p * 300 + (i % 3) * 30; return <div key={m} data-free style={{ position: 'absolute', left: x, top: y, transform: `rotate(${Math.sin(t / 3 + i) * 8}deg) scale(${1 - p * 0.4})` }}><Sms text={m} color={i % 2 ? '#FFF1CC' : '#FDE2E4'} w={250} /></div>; })}
    <Slam at={2} text="İZİNSİZ SMS" size={120} color={C.red} style={{ left: 170, top: 100 }} />
    {msgs.map((m, i) => <Sfx key={m} at={i * 2.5} name="pop" volume={0.18} />)}
  </AbsoluteFill>; };
const EndlessBlock: React.FC = () => { const { t } = useShot(); const scroll = t * 9;
  return <AbsoluteFill>
    <Phone head="Engellenenler" style={{ left: 760, top: 150, transform: 'scale(0.9)', transformOrigin: '50% 0' }}>
      <div style={{ position: 'relative', height: 640, overflow: 'hidden' }}>{Array.from({ length: 8 }, (_, k) => { const i = Math.floor(scroll / 86) + k; return <div key={i} style={{ position: 'absolute', left: 20, right: 20, top: k * 86 - (scroll % 86), height: 72, borderRadius: 14, background: '#F6F7FB', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px', fontFamily: F.m, fontSize: 22, color: C.fg }}><span>0850 ••• •• {String((i * 37) % 100).padStart(2, '0')}</span><span style={{ padding: '6px 14px', borderRadius: 10, background: C.red, color: '#fff', fontFamily: F.u, fontWeight: 800, fontSize: 18 }}>Engelle</span></div>; })}</div>
    </Phone>
    <Count2 t={t} />
    <Slam at={10} text="BİTMEZ" size={170} color={C.red} style={{ left: 170, top: 380 }} />
    {[0, 1, 2, 3, 4].map((i) => <Sfx key={i} at={i * 3} name="click" volume={0.25} />)}
  </AbsoluteFill>; };
const Count2: React.FC<{ t: number }> = ({ t }) => <div style={{ position: 'absolute', left: 1240, top: 250, fontFamily: F.d, fontWeight: 900, fontSize: 100, color: C.fg }}>{Math.floor(t * 1.4)}<span style={{ fontSize: 40, color: C.dim }}> numara</span></div>;
const MasterSwitch: React.FC = () => { const { t, T } = useShot(); const h = T('tek hamlede'); const ws = (i: number) => h + 2 + i * 0.8;
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 300 }}><div style={{ width: 340, height: 340, borderRadius: 40, background: C.edv, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 54, whiteSpace: 'nowrap', color: '#fff', boxShadow: '0 30px 80px rgba(200,16,46,0.35)' }}>e-DEVLET</div></Spring>
    <Shine t={t} at={6} w={340} h={340} r={40} />
    <div style={{ position: 'absolute', left: 640, top: 220, display: 'grid', gridTemplateColumns: 'repeat(4, 220px)', gap: 30 }}>{Array.from({ length: 12 }, (_, i) => <div key={i} style={{ display: 'grid', placeItems: 'center', transform: `scale(${t >= ws(i) && t < ws(i) + 5 ? 1.12 : 1})` }}><Toggle on={t < ws(i)} s={1.4} /></div>)}</div>
    <Pop3 t={t} at={h} text="TEK HAMLEDE" size={110} color={C.hi} style={{ left: 640, top: 760 }} />
    {Array.from({ length: 12 }, (_, i) => <Sfx key={i} at={ws(i)} name="click" volume={0.15} />)}
  </AbsoluteFill>; };
const FineCompany: React.FC = () => { const { t, T } = useShot(); const c = T('ceza'); const hit = sp(t, c, 10);
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, c, 16)}px)` }}>
    <Bob amp={4} style={{ left: 760, top: 300 }}><Building label="ŞİRKET" color="#5E6A94" style={{ position: 'relative' }} /></Bob>
    {t >= c && <div style={{ position: 'absolute', left: 740, top: 420, border: `16px solid ${C.red}`, borderRadius: 18, padding: '6px 34px', fontFamily: F.d, fontWeight: 900, fontSize: 110, color: C.red, background: 'rgba(255,255,255,0.92)', transform: `rotate(-8deg) scale(${Math.max(0, hit)})` }}>CEZA</div>}
    <Burst t={t} at={c} x={960} y={500} n={18} reach={320} />
    <Flock t={t} at={c + 6} from={[960, 520]} to={[1500, 200]} n={6} kind="coin" every={1.6} dur={20} arc={120} />
    <Slam at={2} text="YASAĞI DELENE" size={110} color={C.fg} style={{ left: 170, top: 100 }} />
    <Sfx at={c} name="stamp" volume={0.5} /><Sfx at={c + 6} name="cash" volume={0.3} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const GoApp: React.FC = () => { const { t, T } = useShot(); const g = T('Uygulamaya Git'); const v = T('vatandaş');
  return <AbsoluteFill>
    <Win w={1100} h={560} style={{ left: 410, top: 220 }}>
      <div style={{ height: 76, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>e-Devlet · Ticari Elektronik İleti Yönetim Sistemi</div>
      <div style={{ margin: 40, fontFamily: F.u, fontWeight: 700, fontSize: 32, color: C.dim }}>Ticaret Bakanlığı</div>
      <div style={{ position: 'absolute', left: 40, top: 220, width: 380, height: 90, borderRadius: 16, background: C.blue, display: 'grid', placeItems: 'center', fontFamily: F.u, fontWeight: 900, fontSize: 34, color: '#fff', transform: `scale(${t >= g && t < g + 5 ? 0.9 : 1 + Math.sin(t / 4) * 0.02})` }}>Uygulamaya Git →</div>
      <div style={{ position: 'absolute', left: 40, top: 220 }}><Shine t={t} at={g - 8} w={380} h={90} r={16} /></div>
      {t < g && <Rings t={t} x={230} y={265} color={C.blue} max={160} />}
    </Win>
    <Reveal t={t} at={g + 4} x="31%" y="47%"><AbsoluteFill style={{ background: C.bg }}>
      <Win w={1100} h={560} style={{ left: 410, top: 220 }}>
        <div style={{ height: 76, background: C.blue, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>İYS · Vatandaş Paneli</div>
        <div style={{ display: 'flex', gap: 30, margin: 40 }}>{['İletişim Adreslerim', 'İzinlerim', 'Şikayet'].map((x, i) => <div key={x} style={{ flex: 1, height: 200, borderRadius: 20, background: '#F6F7FB', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 32, color: C.ink, transform: `scale(${Math.max(0, sp(t, v + i * 3, 12))})` }}>{x}</div>)}</div>
      </Win>
    </AbsoluteFill></Reveal>
    <Label style={{ left: 410, top: 800 }} />
    <Sfx at={g} name="click" volume={0.45} /><Sfx at={g + 4} name="whoosh" volume={0.35} />
  </AbsoluteFill>; };
const DontTrust: React.FC = () => { const { t, T } = useShot(); const k = T('kesilmez'); const g = T('resmi ekrana');
  return <AbsoluteFill>
    <Spring at={1} style={{ left: 120, top: 120 }}><div style={{ width: 760, padding: '30px 40px', borderRadius: 34, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.16)', fontFamily: F.u, fontWeight: 700, fontSize: 44, color: C.fg }}>“Numaranızı sildik, bir daha aranmazsınız.”</div></Spring>
    {t >= k && <div style={{ position: 'absolute', left: 140, top: 340, fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.red, transform: `rotate(-6deg) scale(${Math.max(0, sp(t, k, 10))})` }}>✕ SÖZLÜ SÖZ</div>}
    <Ringing t={t} x={300} y={420} on={true} />
    <div style={{ position: 'absolute', left: 1040, top: 260, width: 640, padding: 40, borderRadius: 26, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.16)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.dim }}>İYS ekranı · Örnek Market</div>
      <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 30 }}><Toggle on s={1.5} /><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 56, color: C.teal }}>ONAY AÇIK</div></div>
    </div>
    <Rings t={t} x={1150} y={390} color={C.teal} max={180} from={k} />
    <Stamp t={t} at={g} text="RESMİ EKRANA GÜVEN" color={C.green} size={50} rot={-4} style={{ left: 960, top: 600 }} />
    <Sfx at={k} name="alert" volume={0.35} /><Sfx at={g} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const Domino: React.FC = () => { const { t } = useShot(); const ws = (i: number) => 6 + i * 1.4;
  return <AbsoluteFill>
    <Pop3 t={t} at={0} text="HEPSİ RED" size={150} color={C.red} style={{ left: 170, top: 100 }} />
    {Array.from({ length: 8 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 170 + (i % 4) * 400, top: 380 + Math.floor(i / 4) * 220, display: 'flex', gap: 20, alignItems: 'center', transform: `translateY(${t >= ws(i) && t < ws(i) + 6 ? -14 : 0}px)` }}><Toggle on={t < ws(i)} s={1.3} /><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 36, color: t < ws(i) ? C.teal : C.red }}>{t < ws(i) ? 'ONAY' : 'RED'}</div></div>)}
    <Burst t={t} at={ws(7) + 2} x={960} y={560} n={20} reach={420} colors={[C.red, C.gold, C.hi]} />
    {Array.from({ length: 8 }, (_, i) => <Sfx key={i} at={ws(i)} name="click" volume={0.2} />)}
  </AbsoluteFill>; };
const ThreeDays: React.FC = () => { const { t, T } = useShot(); const u = T('üç iş günü'); const d = (i: number) => u + 4 + i * 6; const left = t < u ? 3 : Math.max(0, 3 - Math.floor((t - u - 4) / 6) - (t >= d(0) ? 1 : 0) + 1);
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 200, top: 260, width: 440, height: 460 }}>
      {[0, 1, 2].map((i) => { const fly = r(t, d(i), 14, 'cubicIn'); return <div key={i} style={{ position: 'absolute', inset: 0, borderRadius: 28, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.18)', overflow: 'hidden', transform: `translate(${fly * 260}px, ${-fly * 220}px) rotate(${fly * 40}deg) scale(${1 - fly * 0.5})`, opacity: 1 - fly, zIndex: 3 - i }}><div style={{ height: 110, background: C.blue, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff' }}>İŞ GÜNÜ</div><div style={{ display: 'grid', placeItems: 'center', height: 350, fontFamily: F.d, fontWeight: 900, fontSize: 200, color: C.ink }}>{i + 1}</div></div>; })}
    </div>
    {t >= d(2) + 8 && <Spring at={d(2) + 8} style={{ left: 290, top: 330 }}><Shield s={1.3} style={{ position: 'relative' }} /></Spring>}
    {[0, 1, 2].map((i) => <Ringing key={i} t={t + i * 7} x={820 + i * 330} y={210} on={t < d(2) + 8} />)}
    <Slam at={T('zorundadır')} text="ULAŞMAK YASAK" size={110} color={C.green} style={{ left: 760, top: 860 }} />
    {[0, 1, 2].map((i) => <Sfx key={i} at={d(i)} name="paper" volume={0.25} />)}
  </AbsoluteFill>; };
const Evidence: React.FC = () => { const { t, T } = useShot(); const g = T('ekran görüntüsü'); const parts = [['TARİH', T('tarihini')], ['SAAT', T('saatini')], ['GÖNDEREN', T('başlığını')]] as const;
  return <AbsoluteFill>
    <Phone head="Mesajlar" style={{ left: 260, top: 150, transform: 'scale(0.9)', transformOrigin: '0 0' }}>
      <div style={{ margin: 22, padding: 20, borderRadius: 16, background: '#F6F7FB' }}>
        <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 26, color: C.edv }}>ORNEKMARKET</div>
        <div style={{ fontFamily: F.m, fontSize: 20, color: C.dim }}>••.••.2025 · 14:32</div>
        <div style={{ marginTop: 10, fontFamily: F.u, fontWeight: 700, fontSize: 24, color: C.fg }}>Bugüne özel %40 indirim!</div>
      </div>
    </Phone>
    {parts.map(([l, a], i) => t < a ? null : <React.Fragment key={l}><Rings t={t} x={360 + [60, 200, 70][i]} y={[290, 290, 260][i]} color={C.hi} max={90} from={a} /><Spring at={a} style={{ left: 820, top: 260 + i * 140 }}><div style={{ padding: '18px 34px', borderRadius: 16, background: C.hi, fontFamily: F.d, fontWeight: 900, fontSize: 52, color: '#fff' }}>{l} ✓</div></Spring></React.Fragment>)}
    <Flash t={t} at={g} />
    <Sfx at={g} name="click" volume={0.45} />{parts.map(([l, a]) => <Sfx key={l} at={a} name="pop" volume={0.25} />)}
  </AbsoluteFill>; };
const SendFine: React.FC = () => { const { t, T } = useShot(); const g = T('gönder'); const c = T('cezası'); const plane = r(t, g, 18, 'cubicInOut');
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, c)}px)` }}>
    <Spring at={0} style={{ left: 170, top: 300 }}><Doc title="ŞİKAYET" style={{ position: 'relative' }} /></Spring>
    <Spring at={4} style={{ left: 420, top: 520 }}><div style={{ padding: '12px 22px', borderRadius: 12, background: C.blue, fontFamily: F.d, fontWeight: 900, fontSize: 30, color: '#fff' }}>+ ekran görüntüsü</div></Spring>
    <Trail t={t} at={g} d="M520 420 Q900 120 1260 360" color={C.hi} w={8} dur={18} />
    {t >= g && plane < 1 && <svg data-free width="150" height="120" viewBox="0 0 100 80" style={{ position: 'absolute', left: 500 + plane * 760, top: 400 - Math.sin(plane * Math.PI) * 240 - plane * 60 }}><path d="M2 40 L98 2 L60 78 L48 50 Z" fill="#fff" stroke={C.fg} strokeWidth="4" strokeLinejoin="round" /></svg>}
    <Bob amp={5} style={{ left: 1260, top: 280 }}><Building label="TİCARET BAKANLIĞI" color={C.purple} style={{ position: 'relative', transform: 'scale(0.85)', transformOrigin: '0 0' }} /></Bob>
    {t >= c && <Stamp t={t} at={c} text="İDARİ PARA CEZASI" size={60} style={{ left: 1100, top: 720 }} />}
    <Burst t={t} at={c} x={1440} y={640} n={16} />
    <Sfx at={g} name="whoosh" volume={0.35} /><Sfx at={c} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const FanCard: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta'); const fan = r(t, 0, 14, 'backOut'); const close = r(t, k - 6, 10, 'cubicInOut');
  return <AbsoluteFill>
    {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 460, top: 360, width: 300, height: 420, borderRadius: 22, background: [C.panel2, '#E5ECFF', '#FDE2E4', '#DDF6EE'][i % 4], border: '4px solid #fff', transformOrigin: '50% 140%', transform: `rotate(${(i - 3) * 14 * fan * (1 - close)}deg)`, opacity: 1 - close }} />)}
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    {t >= k && <Spring at={k} d={16} style={{ left: 860, top: 320 }}><div style={{ width: 800, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)', position: 'relative' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>İYS KARTI</div>
      {['Hepsini RED yap', '3 iş günü kuralı', 'Gelirse şikayet + ekran görüntüsü'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 36, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 4, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
    </div></Spring>}
    <div style={{ position: 'absolute', left: 860, top: 320 }}><Shine t={t} at={k + 20} w={800} h={360} r={28} /></div>
    <Sfx at={k} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const SpamTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="İYS’DE YOKSA?" size={120} color={C.red} style={{ left: 140, top: 170 }} />
    {['+44 •••', '+1 •••', 'BONUS %500', 'ÇEVRİMSİZ'].map((s, i) => <Bob key={s} amp={10} phase={i} style={{ left: 180 + (i % 2) * 320, top: 380 + Math.floor(i / 2) * 140 }}><Sms text={s} color="#FDE2E4" w={280} /></Bob>)}
    {t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.hi }}>B PLANI</div></Spring>}
  </AbsoluteFill>; };
const NotInList: React.FC = () => { const { t, T } = useShot(); const b = T('bahis'); const y = T('yabancı'); const scan = (t / 30) % 1;
  return <AbsoluteFill>
    <Win w={760} h={560} style={{ left: 170, top: 240 }}>
      <div style={{ height: 70, background: C.blue, display: 'flex', alignItems: 'center', padding: '0 26px', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: '#fff' }}>İYS · İzinlerim</div>
      {['Örnek Market', 'Temsilî Giyim', 'Örnek Banka'].map((x) => <div key={x} style={{ margin: '20px 26px 0', padding: 18, borderRadius: 12, background: '#F6F7FB', fontFamily: F.u, fontWeight: 700, fontSize: 28 }}>{x}</div>)}
      <div data-free style={{ position: 'absolute', left: 0, right: 0, top: 70 + scan * 420, height: 6, background: C.hi, boxShadow: `0 0 20px ${C.hi}` }} />
    </Win>
    {t >= b && <Spring at={b} style={{ left: 1060, top: 260 }}><Sms text="Bonus %500 · yasa dışı bahis" color="#FDE2E4" w={600} /></Spring>}
    {t >= y && <Spring at={y} style={{ left: 1100, top: 420 }}><Sms text="+44 ••• yabancı spam" color="#FDE2E4" w={520} /></Spring>}
    <Slam at={y + 6} text="LİSTEDE YOK?" size={110} color={C.hi} style={{ left: 1000, top: 640 }} />
  </AbsoluteFill>; };
const ReportBtk: React.FC = () => { const { t, T } = useShot(); const s = T('spam bildirimiyle'); const b = T('BTK'); const k = T('kapatılmasını'); const cut = r(t, k, 10, 'expoOut');
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, k, 12)}px)` }}>
    <Phone head="Mesajlar" style={{ left: 170, top: 150, transform: 'scale(0.85)', transformOrigin: '0 0' }}>
      <div style={{ margin: 22 }}><Sms text="Bonus %500…" color="#FDE2E4" w={300} /></div>
      {t >= s && <div style={{ margin: '0 22px', padding: '18px 0', borderRadius: 14, background: C.red, textAlign: 'center', fontFamily: F.u, fontWeight: 900, fontSize: 26, color: '#fff', transform: `scale(${t < s + 5 ? 0.92 : 1})` }}>Spam olarak bildir</div>}
    </Phone>
    <Flash t={t} at={s + 8} />
    {t >= b && <Spring at={b} style={{ left: 640, top: 280 }}><Building label="BTK" color="#2A3352" style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0' }} /></Spring>}
    <Flock t={t} at={b} from={[520, 520]} to={[820, 380]} n={3} kind="note" node={<div style={{ width: 90, height: 120, borderRadius: 10, background: '#fff', border: '4px solid #2A3352' }} />} every={3} dur={14} arc={100} />
    {[0, 1, 2].map((i) => <svg key={i} data-free width="160" height="300" viewBox="0 0 80 150" style={{ position: 'absolute', left: 1180 + i * 200, top: 360, transform: `rotate(${cut * (i - 1) * 18}deg)`, transformOrigin: '50% 100%', opacity: 1 - cut * 0.5 }}><path d="M40 10 L10 150 M40 10 L70 150 M20 100 L60 100 M28 60 L52 60" stroke={t >= k ? '#9AA6C0' : '#2A3352'} strokeWidth="8" fill="none" />{t < k && <circle cx="40" cy="10" r={8 + Math.sin(t) * 3} fill={C.red} />}</svg>)}
    <Burst t={t} at={k} x={1400} y={420} n={18} reach={300} colors={[C.red, '#9AA6C0', C.gold]} />
    <Slam at={k} text="HAT KAPANIR" size={110} color={C.red} style={{ left: 1100, top: 760 }} />
    <Sfx at={s} name="click" volume={0.4} /><Sfx at={k} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const d = T('3 iş günü'); const c = T('idari ceza'); const prog = t >= c ? 0.55 + 0.45 * r(t, c, 20) : t >= d ? 0.55 * r(t, d, 18) : 0;
  return <AbsoluteFill>
    <Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400, height: 20, borderRadius: 10, background: C.panel2 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400 * prog, height: 20, borderRadius: 10, background: C.teal }} />
    <div data-free style={{ position: 'absolute', left: 200 + 1400 * prog - 26, top: 504, width: 52, height: 52, borderRadius: 99, background: '#fff', border: `8px solid ${C.teal}`, boxShadow: `0 0 0 ${8 + Math.sin(t / 2) * 6}px rgba(15,175,147,0.2)` }} />
    {t >= d && <Spring at={d} style={{ left: 300, top: 260 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 72, color: C.blue }}>3 İŞ GÜNÜ</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Ret tüm firmalar için bağlayıcı</div></Spring>}
    {t >= c && <Spring at={c} style={{ left: 1000, top: 600 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 72, color: C.red }}>İDARİ CEZA</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>İhlal eden firmaya Bakanlık keser</div></Spring>}
    <Flock t={t} at={c + 4} from={[1300, 560]} to={[1600, 300]} n={5} kind="coin" every={1.6} dur={16} arc={100} />
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const s = T('sızdığı'); const m = T('şirket kurulmasını');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 260, transform: `scale(${0.8 - r(t, s, 10) * 0.2})`, transformOrigin: '0 0' }}><Ringing t={t} x={0} y={0} on={false} /></div>
    <Burst t={t} at={2} x={340} y={560} n={12} colors={[C.teal, C.gold]} reach={200} />
    {t >= s && <Spring at={s} style={{ left: 640, top: 340 }}><IdCard style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring>}
    {t >= s && Array.from({ length: 10 }, (_, i) => { const p = ((t - s) / 30 + i / 10) % 1; return <div key={i} data-free style={{ position: 'absolute', left: 980 + p * 260, top: 420 + Math.sin(p * 6 + i) * 60, fontFamily: F.m, fontWeight: 700, fontSize: 26, color: C.red, opacity: 1 - p }}>{['1', '0', '•'][i % 3]}</div>; })}
    {t >= m && <Spring at={m} style={{ left: 1240, top: 260 }}><Shield s={1.2} style={{ position: 'relative' }} /><div style={{ marginTop: 330, fontFamily: F.d, fontWeight: 900, fontSize: 46, color: C.green, whiteSpace: 'nowrap' }}>ŞİRKET KİLİDİ</div></Spring>}
    <Slam at={m} text="DAHA KRİTİK KALKAN" size={86} color={C.hi} style={{ left: 170, top: 110 }} />
    <Sfx at={s} name="alert" volume={0.3} /><Sfx at={m} name="pop" volume={0.35} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş ──
  { at: 'Gün boyu', C: AllDay, sfx: 'impact', host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'izinsiz kampanya', C: SmsSwarm, sfx: 'whoosh', host: [{ g: 'shrug', e: 'saskin', place: 'cornerL', flip: false }] },
  { at: 'tek tek', C: EndlessBlock, host: [{ g: 'facepalm', e: 'suphe' }] },
  { at: 'e-Devlet üzerinden', C: MasterSwitch, flash: true, uses: ['tek hamlede'], host: [{ g: 'point', e: 'mutlu' }] },
  { at: 'yasağı delen', C: FineCompany, uses: ['ceza'], host: [{ g: 'slam', e: 'ciddi' }] },
  // ── giriş paneli ──
  chapter('İlk nokta', { kicker: 'İlk nokta', title: 'İYS sistemine e-Devlet’ten gir', titleAt: 'İYS' }),
  search('turkiye.gov.tr adresine', { query: 'Ticari Elektronik İleti Yönetim Sistemi', type: 'Ticari', typeEnd: 'yaz', result: { title: 'Ticari Elektronik İleti Yönetim Sistemi (İYS)', org: 'Ticaret Bakanlığı', at: 'Ticaret' }, click: 'tıkla' }),
  { at: 'Açılan sayfada', C: GoApp, uses: ['Uygulamaya Git', 'vatandaş'], host: [{ g: 'point' }, { at: 'vatandaş', g: 'thumbs', e: 'mutlu' }] },
  // ── izinler ──
  chapter('İkinci nokta', { kicker: 'İkinci nokta', title: 'Numaranı seç, tüm izinleri gör', titleAt: 'numaranı' }),
  table('Üst menüden', {
    brand: 'İYS Vatandaş', title: 'İletişim Adreslerim · İzinler', columns: ['Marka', 'Arama', 'Mesaj', 'E-posta'], widths: [40, 20, 20, 20],
    rows: [
      { cells: ['Örnek Market', { pill: 'ONAY', tone: 'ok' }, { pill: 'ONAY', tone: 'ok' }, { pill: 'ONAY', tone: 'ok' }], at: 'İzinleri Yönet' },
      { cells: ['Temsilî Giyim', { pill: 'ONAY', tone: 'ok' }, { pill: 'ONAY', tone: 'ok' }, '—'], at: 'alışveriş' },
      { cells: ['Örnek Banka', { pill: 'ONAY', tone: 'ok' }, { pill: 'ONAY', tone: 'ok' }, { pill: 'ONAY', tone: 'ok' }], at: 'listelenir' },
    ],
    slam: { text: 'HEPSİ BURADA', at: 'listelenir' },
  }),
  { at: 'Çağrı merkezi sana', C: DontTrust, uses: ['kesilmez', 'resmi ekrana'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'resmi ekrana', g: 'point', e: 'ciddi' }] },
  { at: 'Şimdi tüm onayları', C: Domino, sfx: 'riser', host: [{ g: 'celebrate', e: 'mutlu' }] },
  // ── RED ──
  chapter('Üçüncü nokta', { kicker: 'Üçüncü nokta', title: 'Onayları RED konumuna çek', titleAt: 'RED' }),
  table('İstemediğin her', {
    brand: 'İYS Vatandaş', title: 'İzinleri Yönet', columns: ['Marka', 'Arama', 'Mesaj', 'E-posta'], widths: [40, 20, 20, 20],
    rows: [
      { cells: ['Örnek Market', { pill: 'RED', tone: 'danger' }, { pill: 'RED', tone: 'danger' }, { pill: 'RED', tone: 'danger' }], at: 'RED' },
    ],
    cols: [{ col: 1, at: 'Arama' }, { col: 2, at: 'Mesaj' }, { col: 3, at: 'E-posta' }], slam: { text: 'KAYDET', at: 'Kaydet' },
  }),
  { at: 'Yasal olarak', C: ThreeDays, uses: ['üç iş günü', 'zorundadır'], host: [{ g: 'explain' }, { at: 'zorundadır', g: 'thumbs', e: 'mutlu' }] },
  ask('Seni en çok', { question: 'Seni en çok hangi sektörün izinsiz reklam mesajları bunaltıyor?', hintAt: 'Aşağıya' }),
  // ── şikayet ──
  chapter('Dördüncü nokta', { kicker: 'Dördüncü nokta', title: 'Hâlâ mesaj atan firmayı şikayet et', titleAt: 'şikayet', tone: 'red' }),
  { at: 'Üç iş günü geçtikten', C: Evidence, uses: ['ekran görüntüsü', 'tarihini', 'saatini', 'başlığını'], host: [{ g: 'explain' }, { at: 'ekran görüntüsü', g: 'thumbs', e: 'goz-kirp' }] },
  search('e-Devlet arama çubuğuna Ticari', { query: 'Ticari Elektronik İleti Şikayet Sistemi', type: 'Ticari', typeEnd: 'yaz', result: { title: 'Ticari Elektronik İleti Şikayet Sistemi', org: 'Ticaret Bakanlığı' }, click: 'yeni' }),
  { at: 'firma bilgilerini', C: SendFine, uses: ['gönder', 'cezası'], host: [{ g: 'point' }, { at: 'cezası', g: 'slam', e: 'ciddi' }] },
  { at: 'Çoğu rehber', C: FanCard, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Şikayet sırasını', {
    title: 'İYS KONTROL KARTI',
    items: [
      { text: 'e-Devlet → İYS', at: 'Şikayet' },
      { text: 'İzinleri Yönet → hepsi RED', at: 'sırasını' },
      { text: '3 iş günü bekle', at: '3' },
      { text: 'Gelirse ekran görüntüsü', at: 'kuralını' },
      { text: 'İleti Şikayet Sistemi', at: 'İYS' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'YABANCI SPAM',
  }),
  midCta('Hak kaybı', { at: 'abone', next: 'YABANCI SPAM', Teaser: SpamTeaser }),
  { at: 'İYS ekranında hiç', C: NotInList, uses: ['bahis', 'yabancı'], host: [{ g: 'think', e: 'suphe' }] },
  // ── B planı ──
  chapter('Son nokta', { kicker: 'Son nokta', title: 'Yasa dışı bahis ve yabancı spam için B planı', titleAt: 'yasa dışı' }),
  { at: 'İYS’de çıkmayan', C: ReportBtk, uses: ['spam bildirimiyle', 'BTK', 'kapatılmasını'], host: [{ g: 'explain' }, { at: 'kapatılmasını', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['3 iş günü', 'idari ceza'], host: [{ g: 'explain' }] },
  { at: 'Telefon numaranı', C: Bridge, uses: ['sızdığı', 'şirket kurulmasını'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'sızdığı', g: 'stop', e: 'saskin' }] },
];
