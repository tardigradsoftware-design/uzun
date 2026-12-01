/** Stil 2 · Kolaj / Kâğıt Kesik: kraft zemin, yırtık kenarlı renkli kâğıtlar, bant, sert gölge. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { rng } from '../core/random';
import { Sfx, Typed, rise, useClock } from '../dosya/kit';
import { type StyleKit, makeDeneme } from './frame';

const K = { kraft: '#E6D5B8', ink: '#1C1A17', paper: '#FFFDF6', tomato: '#E4572E', mustard: '#F3A712', navy: '#29335C', mint: '#9BC59D', pink: '#F4B8C1', red: '#C8102E' };
const SWATCH = [K.mustard, K.mint, K.pink, K.paper, K.navy];
const DISPLAY = "'Archivo Variable', sans-serif";
const UI = "'IBM Plex Sans Variable', sans-serif";
const SHADOW = '9px 11px 0 rgba(28,26,23,0.28)';

/** yırtık kenar: deterministik tırtıklı çokgen */
const torn = (seed: string, amp = 1.6) => {
  const r = rng(seed); const pts: string[] = [];
  for (let x = 0; x <= 100; x += 4) pts.push(`${x}% ${r() * amp}%`);
  for (let y = 0; y <= 100; y += 10) pts.push(`${100 - r() * amp * 0.6}% ${y}%`);
  for (let x = 100; x >= 0; x -= 4) pts.push(`${x}% ${100 - r() * amp}%`);
  for (let y = 100; y >= 0; y -= 10) pts.push(`${r() * amp * 0.6}% ${y}%`);
  return `polygon(${pts.join(',')})`;
};

const Tape: React.FC<{ style?: React.CSSProperties }> = ({ style }) => <div style={{ position: 'absolute', width: 150, height: 46, background: 'rgba(255,250,225,0.62)', boxShadow: '0 1px 2px rgba(0,0,0,0.12)', ...style }} />;

/** yapıştırılan kâğıt parçası: büyükten küçülerek, dönerek iner */
const Piece: React.FC<{ at: number; seed: string; bg: string; rot?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, seed, bg, rot = 0, style, children }) => {
  const { t } = useClock(); if (t < at - 1) return null;
  const p = rise(t, at, 8, 'backOut');
  return (
    <div style={{ filter: `drop-shadow(${SHADOW})`, transform: `rotate(${rot + (1 - p) * 8}deg) scale(${1.35 - 0.35 * p})`, opacity: Math.min(1, p * 2), ...style }}>
      <div style={{ background: bg, clipPath: torn(seed), padding: '10px 30px 16px' }}>{children}</div>
    </div>
  );
};

const Bg: React.FC = () => (
  <AbsoluteFill style={{ background: K.kraft }}>
    <svg width="100%" height="100%" style={{ position: 'absolute', opacity: 0.22, mixBlendMode: 'multiply' }}>
      <filter id="kraft"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={3} seed={3} /><feColorMatrix values="0 0 0 0 0.45 0 0 0 0 0.33 0 0 0 0 0.2 0 0 0 1 0" /></filter>
      <rect width="100%" height="100%" filter="url(#kraft)" />
    </svg>
  </AbsoluteFill>
);

const Hook: StyleKit['Hook'] = ({ kicker, lines }) => {
  const c = useClock(); const ls = lines.map((l) => ({ ...l, t0: c.at(l.at) }));
  return (
    <AbsoluteFill>
      {kicker && <Piece at={0} seed={kicker} bg={K.navy} rot={-3} style={{ position: 'absolute', left: 150, top: 110 }}><span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 40, color: K.paper, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{kicker}</span></Piece>}
      <div style={{ position: 'absolute', left: 170, top: 240, display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'flex-start' }}>
        {ls.map((l, i) => {
          const bg = l.style === 'red' ? K.tomato : l.style === 'block' ? K.ink : SWATCH[i % 4];
          const fg = l.style === 'red' || l.style === 'block' ? K.paper : K.ink;
          const strike = l.style === 'strike' ? rise(c.t, l.t0 + 12, 8) : 0;
          return (
            <Piece key={l.at} at={l.t0} seed={l.at} bg={bg} rot={i % 2 ? 2.2 : -1.8} style={{ marginLeft: (i % 3) * 70, position: 'relative' }}>
              <span style={{ position: 'relative', fontFamily: DISPLAY, fontWeight: 900, fontSize: 86, lineHeight: 1.05, color: fg, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
                {l.text}
                {strike > 0 && <span style={{ position: 'absolute', left: -10, top: '48%', height: 16, width: `${strike * 106}%`, background: K.red, transform: 'rotate(-2deg)' }} />}
              </span>
            </Piece>
          );
        })}
      </div>
      {ls.map((l) => <Sfx key={l.at} at={l.t0} name="paper" volume={0.25} />)}
    </AbsoluteFill>
  );
};

const Bolum: StyleKit['Bolum'] = ({ kicker, title }) => (
  <AbsoluteFill>
    <Piece at={0} seed="bolum-band" bg={K.mustard} rot={-2} style={{ position: 'absolute', left: -40, right: -40, top: 360 }}>
      <div style={{ padding: '60px 210px 70px', fontFamily: DISPLAY, fontWeight: 900, fontStretch: '112%', fontSize: 112, lineHeight: 1.02, color: K.ink, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>{title}</div>
    </Piece>
    <Piece at={6} seed={kicker} bg={K.ink} rot={-6} style={{ position: 'absolute', left: 200, top: 270 }}>
      <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 46, color: K.paper, textTransform: 'uppercase' }}>{kicker}</span>
    </Piece>
    <Tape style={{ left: 160, top: 360, transform: 'rotate(-30deg)' }} />
    <Tape style={{ right: 160, top: 640, transform: 'rotate(-24deg)' }} />
    <Sfx at={0} name="paper" volume={0.3} />
  </AbsoluteFill>
);

/** tarayıcı penceresi: kâğıda basılmış, bantla tutturulmuş */
const Window: React.FC<{ children: React.ReactNode; crumb: string }> = ({ children, crumb }) => (
  <div style={{ position: 'absolute', left: 300, top: 150, width: 1320, height: 780, transform: 'rotate(-1.2deg)', filter: `drop-shadow(${SHADOW})` }}>
    <div style={{ width: '100%', height: '100%', background: K.paper, clipPath: torn('window', 0.6), overflow: 'hidden' }}>
      <div style={{ height: 54, background: '#EFE8DA', display: 'flex', alignItems: 'center', gap: 10, padding: '0 22px' }}>
        {[K.tomato, K.mustard, K.mint].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 99, background: c }} />)}
        <div style={{ marginLeft: 20, flex: 1, height: 32, borderRadius: 8, background: K.paper, fontFamily: UI, fontSize: 20, color: '#6B6457', display: 'flex', alignItems: 'center', padding: '0 14px' }}>www.turkiye.gov.tr</div>
      </div>
      <div style={{ height: 90, background: K.red, display: 'flex', alignItems: 'center', padding: '0 44px', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: UI, fontWeight: 700, fontSize: 34, color: '#fff' }}>e-Devlet Kapısı</span>
        <span style={{ fontFamily: UI, fontSize: 24, color: '#fff' }}>{crumb}</span>
      </div>
      <div style={{ position: 'relative', padding: '40px 60px' }}>{children}</div>
    </div>
    <Tape style={{ left: -40, top: -14, transform: 'rotate(-28deg)' }} />
    <Tape style={{ right: -40, top: -10, transform: 'rotate(26deg)' }} />
    <div style={{ position: 'absolute', right: 40, bottom: -36, transform: 'rotate(3deg)', background: K.mustard, padding: '8px 22px', fontFamily: DISPLAY, fontWeight: 800, fontSize: 24, color: K.ink, textTransform: 'uppercase', boxShadow: SHADOW }}>Temsili eğitim ekranı</div>
  </div>
);

const Form: StyleKit['Form'] = ({ fields, submit }) => {
  const c = useClock(); const t = c.t; const s0 = c.at(submit.at);
  return (
    <AbsoluteFill>
      <Window crumb="Giriş">
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 52, color: K.ink }}>Kimlik doğrulama</div>
        {fields.map((f, i) => { const a = c.at(f.at); return (
          <div key={i} style={{ marginTop: 34 }}>
            <div style={{ fontFamily: UI, fontSize: 26, color: '#6B6457' }}>{f.label}</div>
            <div style={{ marginTop: 8, height: 78, border: `3px solid ${t >= a ? K.ink : '#CFC4AE'}`, borderRadius: 10, display: 'flex', alignItems: 'center', padding: '0 24px', fontFamily: "'IBM Plex Mono', monospace", fontSize: 38, letterSpacing: '0.2em', color: K.ink }}>
              {t >= a && <Typed text={f.value} start={a} end={a + 20} />}
            </div>
          </div>
        ); })}
        <div style={{ marginTop: 40, display: 'inline-block', background: t >= s0 ? K.ink : K.red, color: '#fff', fontFamily: UI, fontWeight: 700, fontSize: 34, padding: '18px 56px', borderRadius: 10, transform: `scale(${t >= s0 && t < s0 + 6 ? 0.94 : 1})` }}>{submit.label}</div>
      </Window>
      {fields.map((f) => <Sfx key={f.at} at={c.at(f.at)} name="key" volume={0.18} />)}
      <Sfx at={s0} name="click" volume={0.3} />
      <Piece at={s0 + 4} seed="ok" bg={K.mint} rot={6} style={{ position: 'absolute', right: 160, top: 120 }}><span style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 48, color: K.ink, textTransform: 'uppercase' }}>Giriş ✓</span></Piece>
    </AbsoluteFill>
  );
};

const Arama: StyleKit['Arama'] = ({ query, type, typeEnd, results, resultsAt, click }) => {
  const c = useClock(); const t = c.t; const a = c.at(type); const b = c.at(typeEnd) + 6; const r = c.at(resultsAt); const k = c.at(click);
  return (
    <AbsoluteFill>
      <Window crumb="Arama">
        <div style={{ height: 92, border: `4px solid ${K.ink}`, borderRadius: 14, display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: UI, fontSize: 40, color: K.ink }}>
          <span style={{ marginRight: 18, fontSize: 40 }}>⌕</span><Typed text={query} start={a} end={b} />
        </div>
        {results.map((x, i) => { const p = rise(t, r, 10, 'backOut'); return (
          <div key={i} style={{ marginTop: 40, padding: '30px 34px', background: t >= k ? '#FCE9C7' : '#F6F0E3', border: `3px solid ${t >= k ? K.tomato : '#DCD1BB'}`, borderRadius: 12, opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 40, color: K.ink }}>{x.title}</div>
            {x.org && <div style={{ marginTop: 8, fontFamily: UI, fontSize: 28, color: '#6B6457' }}>{x.org}</div>}
          </div>
        ); })}
      </Window>
      <Piece at={r} seed="sgk" bg={K.navy} rot={-5} style={{ position: 'absolute', left: 140, bottom: 110 }}><span style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 44, color: K.paper, textTransform: 'uppercase' }}>SGK hizmeti</span></Piece>
      <Sfx at={a} name="key" volume={0.18} /><Sfx at={k} name="click" volume={0.3} />
    </AbsoluteFill>
  );
};

const Caption: StyleKit['Caption'] = ({ words, now }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, bottom: 40, display: 'flex', justifyContent: 'center' }}>
    <div style={{ background: K.paper, clipPath: torn('cap', 6), padding: '14px 40px 18px', filter: 'drop-shadow(5px 6px 0 rgba(0,0,0,0.25))', fontFamily: UI, fontWeight: 600, fontSize: 40, color: K.ink }}>
      {words.map((w, i) => <span key={i} style={{ background: now >= w.start && now < w.end + 0.05 ? K.mustard : 'transparent' }}>{w.text}{i < words.length - 1 ? ' ' : ''}</span>)}
    </div>
  </div>
);

export const Kolaj = makeDeneme({
  Bg, Hook, Bolum, Form, Arama, Caption,
  enter: (p, k) => { const e = 1 - Math.pow(1 - p, 3); return { transform: `translateY(${(1 - e) * 1100}px) rotate(${(1 - e) * (k % 2 ? 5 : -5)}deg)`, boxShadow: p < 1 ? '0 -20px 40px rgba(0,0,0,0.25)' : 'none' }; },
});
