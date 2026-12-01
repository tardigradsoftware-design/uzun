/** Stil 4 · Telefon merkezli: koyu zemin, sağda markasız temsilî telefon; anlatılan işlem telefonun içinde, büyük yazılar solda. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Sfx, Typed, rise, useClock } from '../dosya/kit';
import { type StyleKit, makeDeneme } from './frame';

const T = { bg: '#0E1320', bg2: '#182036', ink: '#F4F6FB', dim: '#8C96AD', red: '#E5484D', amber: '#FFB224', green: '#30A46C', screen: '#F7F8FA', text: '#11151F' };
const DISPLAY = "'Archivo Variable', sans-serif";
const UI = "'Inter Variable', sans-serif";
const PX = 1160, PY = 70, PW = 470, PH = 940; // telefon

const Bg: React.FC = () => <AbsoluteFill style={{ background: `radial-gradient(ellipse at 70% 50%, ${T.bg2} 0%, ${T.bg} 65%)` }} />;

/** markasız telefon gövdesi; içerik ekranda çizilir */
const Phone: React.FC<{ children: React.ReactNode; dark?: boolean; tilt?: number }> = ({ children, dark, tilt = 0 }) => {
  const { t } = useClock(); const float = Math.sin(t / 40) * 6;
  return (
    <div style={{ position: 'absolute', left: PX, top: PY + float, width: PW, height: PH, borderRadius: 64, background: '#05070C', padding: 14, boxShadow: '0 50px 120px rgba(0,0,0,0.6), inset 0 0 0 2px #2A3147', transform: `rotate(${tilt}deg)` }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 52, overflow: 'hidden', background: dark ? '#0B0F19' : T.screen }}>
        <div style={{ position: 'absolute', left: '50%', top: 14, width: 120, height: 34, marginLeft: -60, borderRadius: 20, background: '#05070C', zIndex: 5 }} />
        <div style={{ height: 60, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 34px 6px', fontFamily: UI, fontWeight: 600, fontSize: 20, color: dark ? T.ink : T.text }}><span>09:41</span><span>●●● ▮</span></div>
        {children}
      </div>
    </div>
  );
};

/** dokunuş halkası */
const Tap: React.FC<{ at: number; x: number; y: number }> = ({ at, x, y }) => {
  const { t } = useClock(); if (t < at - 10 || t > at + 16) return null;
  const p = rise(t, at, 14);
  return <div style={{ position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: 99, border: `4px solid ${T.amber}`, background: 'rgba(255,178,36,0.25)', transform: `scale(${t < at ? 0.8 : 0.6 + p})`, opacity: t < at ? 0.9 : 1 - p, zIndex: 10 }} />;
};

/** sol kolonda büyük yazı */
const Side: React.FC<{ kicker?: string; lines: Array<{ text: string; t0: number; color?: string; block?: boolean; strike?: boolean }> }> = ({ kicker, lines }) => {
  const { t } = useClock(); const shown = lines.filter((l) => t >= l.t0 - 1).slice(-3);
  return (
    <div style={{ position: 'absolute', left: 140, top: 200, width: 900 }}>
      {kicker && <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 28, letterSpacing: '0.12em', color: T.amber, textTransform: 'uppercase', marginBottom: 26 }}>{kicker}</div>}
      {shown.map((l, i) => {
        const p = rise(t, l.t0, 10, 'backOut'); const last = i === shown.length - 1;
        const strike = l.strike ? rise(t, l.t0 + 12, 8) : 0;
        return (
          <div key={l.t0} style={{ position: 'relative', display: 'table', marginBottom: 16, opacity: (last ? 1 : 0.38) * Math.min(1, p * 2), transform: `translateY(${(1 - p) * 30}px)`, fontFamily: DISPLAY, fontWeight: 850, fontSize: last ? 96 : 66, lineHeight: 1.02, letterSpacing: '-0.03em', color: l.block ? T.bg : l.color ?? T.ink, background: l.block ? T.amber : 'transparent', padding: l.block ? '4px 20px 10px' : 0, borderRadius: 10 }}>
            {l.text}
            {strike > 0 && <div style={{ position: 'absolute', left: -6, top: '52%', height: 10, width: `${strike * 104}%`, background: T.red }} />}
          </div>
        );
      })}
    </div>
  );
};

const Notif: React.FC<{ at: number; title: string }> = ({ at, title }) => {
  const { t } = useClock(); if (t < at) return null; const p = rise(t, at, 10, 'backOut');
  return (
    <div style={{ margin: '0 18px 12px', padding: '16px 20px', borderRadius: 22, background: 'rgba(255,255,255,0.14)', backdropFilter: 'blur(8px)', transform: `translateY(${(1 - p) * -40}px)`, opacity: p, fontFamily: UI, color: T.ink }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, color: T.dim }}><span>HATIRLATMA</span><span>şimdi</span></div>
      <div style={{ marginTop: 6, fontWeight: 700, fontSize: 22 }}>{title}</div>
    </div>
  );
};

const Hook: StyleKit['Hook'] = ({ kicker, lines }) => {
  const c = useClock(); const ls = lines.map((l) => ({ text: l.text, t0: c.at(l.at), color: l.style === 'red' ? T.red : undefined, block: l.style === 'block', strike: l.style === 'strike' }));
  return (
    <AbsoluteFill>
      <Side kicker={kicker} lines={ls} />
      <Phone dark>
        <div style={{ textAlign: 'center', marginTop: 40, fontFamily: UI, fontWeight: 300, fontSize: 96, color: T.ink }}>09:41</div>
        <div style={{ textAlign: 'center', fontFamily: UI, fontSize: 22, color: T.dim, marginBottom: 40 }}>Pazartesi</div>
        {[...ls].reverse().map((l) => <Notif key={l.t0} at={l.t0} title={l.text} />)}
      </Phone>
      {ls.map((l) => <Sfx key={l.t0} at={l.t0} name="notify" volume={0.16} />)}
    </AbsoluteFill>
  );
};

const Bolum: StyleKit['Bolum'] = ({ kicker, title }) => {
  const { t } = useClock(); const p = rise(t, 2, 16, 'expoOut');
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 140, top: 320, width: 920, opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
        <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 30, letterSpacing: '0.12em', color: T.amber, textTransform: 'uppercase' }}>{kicker}</div>
        <div style={{ marginTop: 22, fontFamily: DISPLAY, fontWeight: 850, fontSize: 104, lineHeight: 1, letterSpacing: '-0.035em', color: T.ink }}>{title}</div>
      </div>
      <Phone tilt={(1 - p) * 8}>
        <div style={{ height: 120, background: T.red, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: UI, fontWeight: 700, fontSize: 30, color: '#fff' }}>e-Devlet Kapısı</div>
        <div style={{ display: 'grid', placeItems: 'center', height: 600 }}><div style={{ width: 160, height: 160, borderRadius: 40, background: '#FBE3E4', display: 'grid', placeItems: 'center', fontFamily: DISPLAY, fontWeight: 900, fontSize: 60, color: T.red }}>SGK</div></div>
      </Phone>
      <Sfx at={0} name="whoosh" volume={0.2} />
    </AbsoluteFill>
  );
};

/** mobil e-Devlet benzeri genel arayüz (logo yok) */
const MobileHead: React.FC<{ title: string }> = ({ title }) => (
  <>
    <div style={{ height: 96, background: T.red, display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#fff' }}>e-Devlet Kapısı</div>
    <div style={{ padding: '22px 28px 0', fontFamily: UI, fontWeight: 700, fontSize: 30, color: T.text }}>{title}</div>
  </>
);
const Badge: React.FC = () => <div style={{ position: 'absolute', left: PX, top: PY + PH + 2, width: PW, textAlign: 'center', fontFamily: UI, fontWeight: 600, fontSize: 18, letterSpacing: '0.1em', color: T.dim }}>TEMSİLİ EĞİTİM EKRANI</div>;

const Form: StyleKit['Form'] = ({ fields, submit }) => {
  const c = useClock(); const t = c.t; const s0 = c.at(submit.at);
  const side = [{ text: 'T.C. kimlik numaran', t0: c.at(fields[0].at) }, { text: 've şifren', t0: c.at(fields[1].at) }, { text: 'Giriş yap', t0: s0, block: true }];
  return (
    <AbsoluteFill>
      <Side kicker="Tarayıcı ya da mobil uygulama" lines={side} />
      <Phone>
        <MobileHead title="Giriş" />
        <div style={{ padding: '20px 28px' }}>
          {fields.map((f, i) => { const a = c.at(f.at); return (
            <div key={i} style={{ marginBottom: 22 }}>
              <div style={{ fontFamily: UI, fontSize: 20, color: '#5B6475' }}>{f.label}</div>
              <div style={{ marginTop: 6, height: 64, borderRadius: 14, border: `2px solid ${t >= a ? T.red : '#D5D9E2'}`, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: "'IBM Plex Mono', monospace", fontSize: 28, letterSpacing: '0.18em', color: T.text }}>{t >= a && <Typed text={f.value} start={a} end={a + 18} />}</div>
            </div>
          ); })}
          <div style={{ marginTop: 14, height: 70, borderRadius: 16, background: t >= s0 ? '#A80F14' : T.red, display: 'grid', placeItems: 'center', fontFamily: UI, fontWeight: 700, fontSize: 26, color: '#fff' }}>{submit.label}</div>
        </div>
        <Tap at={s0} x={PW / 2 - 14} y={470} />
      </Phone>
      <Badge />
      {fields.map((f) => <Sfx key={f.at} at={c.at(f.at)} name="key" volume={0.16} />)}
      <Sfx at={s0} name="click" volume={0.3} />
    </AbsoluteFill>
  );
};

const Arama: StyleKit['Arama'] = ({ query, type, typeEnd, results, resultsAt, click }) => {
  const c = useClock(); const t = c.t; const a = c.at(type); const r = c.at(resultsAt); const k = c.at(click);
  const side = [{ text: 'Arama çubuğuna yaz', t0: a }, { text: 'Şahıs Ödemeleri Sorgulama', t0: a + 20, color: T.amber }, { text: 'SGK hizmetine dokun', t0: k, block: true }];
  return (
    <AbsoluteFill>
      <Side lines={side} />
      <Phone>
        <MobileHead title="Hizmet ara" />
        <div style={{ margin: '18px 28px', height: 64, borderRadius: 32, background: '#EEF0F4', display: 'flex', alignItems: 'center', padding: '0 22px', fontFamily: UI, fontSize: 22, color: T.text }}>⌕&nbsp;<Typed text={query} start={a} end={c.at(typeEnd) + 6} /></div>
        {results.map((x, i) => { const p = rise(t, r, 10, 'backOut'); return (
          <div key={i} style={{ margin: '10px 28px', padding: '20px 22px', borderRadius: 18, background: t >= k ? '#FDECEC' : '#fff', border: `2px solid ${t >= k ? T.red : '#E2E5EC'}`, opacity: p, transform: `translateY(${(1 - p) * 20}px)` }}>
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 24, color: T.text }}>{x.title}</div>
            {x.org && <div style={{ marginTop: 4, fontFamily: UI, fontSize: 18, color: '#5B6475' }}>{x.org}</div>}
          </div>
        ); })}
        <Tap at={k} x={PW / 2 - 14} y={330} />
      </Phone>
      <Badge />
      <Sfx at={a} name="key" volume={0.16} /><Sfx at={k} name="click" volume={0.3} />
    </AbsoluteFill>
  );
};

const Caption: StyleKit['Caption'] = ({ words, now }) => (
  <div style={{ position: 'absolute', left: 140, width: 940, bottom: 70 }}>
    <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 14, padding: '12px 22px', fontFamily: UI, fontWeight: 500, fontSize: 34, lineHeight: 1.3, color: T.ink }}>
      {words.map((w, i) => <span key={i} style={{ color: now >= w.start && now < w.end + 0.05 ? T.amber : T.ink }}>{w.text}{i < words.length - 1 ? ' ' : ''}</span>)}
    </div>
  </div>
);

export const Telefon = makeDeneme({
  Bg, Hook, Bolum, Form, Arama, Caption,
  enter: (p) => { const e = 1 - Math.pow(1 - p, 4); return { opacity: e, transform: `scale(${1.04 - 0.04 * e})` }; },
});
