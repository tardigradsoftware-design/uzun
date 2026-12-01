/** Stil 5 · Kara tahta: koyu yeşil tahta, tebeşir dokusu, kendini çizen çizgiler/oklar, elle yazılır gibi açılan metin. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { rng } from '../core/random';
import { Sfx, Typed, rise, useClock } from '../dosya/kit';
import { type StyleKit, makeDeneme } from './frame';

const C = { board: '#22392D', board2: '#1A2E23', chalk: '#EFEDE4', dim: 'rgba(239,237,228,0.45)', yellow: '#F4D35E', pink: '#F28C8C', blue: '#8CC8F2', wood: '#6B4A2B' };
const HAND = "'Instrument Serif', serif";
const DISPLAY = "'Archivo Variable', sans-serif";
const UI = "'IBM Plex Sans Variable', sans-serif";

const Bg: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, ${C.board} 0%, ${C.board2} 100%)` }}>
    <svg width="100%" height="100%" style={{ position: 'absolute', opacity: 0.18, mixBlendMode: 'screen' }}>
      <filter id="smudge"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.04" numOctaves={3} seed={11} /><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0" /></filter>
      <rect width="100%" height="100%" filter="url(#smudge)" />
    </svg>
    <div style={{ position: 'absolute', inset: 0, boxShadow: `inset 0 0 0 22px ${C.wood}, inset 0 0 0 26px #4A321D` }} />
  </AbsoluteFill>
);

/** tebeşir dokusu: metne uygulanan pürüz filtresi */
const ChalkDefs: React.FC = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }}>
    <filter id="chalk"><feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves={2} seed={4} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="3" /><feComponentTransfer><feFuncA type="table" tableValues="0 0.75 0.95" /></feComponentTransfer></filter>
  </svg>
);

/** elle yazılır gibi: soldan sağa açılır */
const Write: React.FC<{ at: number; dur?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, dur, children, style }) => {
  const { t } = useClock(); const len = typeof children === 'string' ? children.length : 20;
  const p = rise(t, at, dur ?? Math.min(30, 6 + len * 0.9), 'linear');
  return <div style={{ clipPath: `inset(-20% ${(1 - p) * 100}% -20% -2%)`, filter: 'url(#chalk)', ...style }}>{children}</div>;
};

/** kendini çizen el çizimi yol (alt çizgi, daire, ok, çerçeve) */
const Draw: React.FC<{ at: number; d: string; color?: string; w?: number; dur?: number; box: { x: number; y: number; w: number; h: number } }> = ({ at, d, color = C.chalk, w = 5, dur = 14, box }) => {
  const { t } = useClock(); const p = rise(t, at, dur, 'cubicInOut'); if (p <= 0) return null;
  return (
    <svg style={{ position: 'absolute', left: box.x, top: box.y, overflow: 'visible', filter: 'url(#chalk)' }} width={box.w} height={box.h} viewBox={`0 0 ${box.w} ${box.h}`}>
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
    </svg>
  );
};
/** el titremeli dikdörtgen yolu */
const wobbleRect = (w: number, h: number, seed: string) => { const r = rng(seed); const j = () => (r() - 0.5) * 10; return `M${8 + j()} ${6 + j()} L${w - 6 + j()} ${4 + j()} L${w - 4 + j()} ${h - 6 + j()} L${6 + j()} ${h - 4 + j()} Z`; };
const underline = (w: number) => `M4 14 C ${w * 0.3} 4, ${w * 0.7} 22, ${w - 4} 8`;

const Hook: StyleKit['Hook'] = ({ kicker, lines }) => {
  const c = useClock(); const t = c.t; const ls = lines.map((l) => ({ ...l, t0: c.at(l.at) }));
  const shown = ls.filter((l) => t >= l.t0 - 1).slice(-3);
  return (
    <AbsoluteFill>
      <ChalkDefs />
      {kicker && <Write at={0} style={{ position: 'absolute', left: 170, top: 140, fontFamily: HAND, fontStyle: 'italic', fontSize: 58, color: C.yellow }}>{kicker}</Write>}
      <div style={{ position: 'absolute', left: 170, top: 250, width: 1580 }}>
        {shown.map((l) => {
          const col = l.style === 'red' ? C.pink : l.style === 'block' ? C.yellow : C.chalk;
          const wpx = Math.min(1560, l.text.length * 54);
          return (
            <div key={l.at} style={{ position: 'relative', height: 200 }}>
              <Write at={l.t0} style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 96, lineHeight: 1.2, color: col, textTransform: 'uppercase', letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>{l.text}</Write>
              {l.style === 'strike' && <Draw at={l.t0 + 16} d={`M0 20 L${wpx} 6`} color={C.pink} w={9} box={{ x: -10, y: 60, w: wpx, h: 30 }} />}
              {l.style === 'block' && <Draw at={l.t0 + 14} d={wobbleRect(wpx + 60, 170, l.at)} color={C.yellow} w={6} dur={20} box={{ x: -30, y: -14, w: wpx + 60, h: 170 }} />}
              {l.style === 'red' && <Draw at={l.t0 + 14} d={underline(wpx)} color={C.pink} w={7} box={{ x: 0, y: 138, w: wpx, h: 26 }} />}
            </div>
          );
        })}
      </div>
      {ls.map((l) => <Sfx key={l.at} at={l.t0} name="swish" volume={0.1} />)}
    </AbsoluteFill>
  );
};

const Bolum: StyleKit['Bolum'] = ({ kicker, title }) => (
  <AbsoluteFill>
    <ChalkDefs />
    <Write at={2} style={{ position: 'absolute', left: 240, top: 290, fontFamily: HAND, fontStyle: 'italic', fontSize: 72, color: C.yellow }}>{kicker}</Write>
    <Write at={12} dur={26} style={{ position: 'absolute', left: 240, top: 400, width: 1440, fontFamily: DISPLAY, fontWeight: 800, fontSize: 104, lineHeight: 1.08, color: C.chalk }}>{title}</Write>
    <Draw at={30} d={wobbleRect(1560, 470, 'bolum')} w={6} dur={24} box={{ x: 180, y: 250, w: 1560, h: 470 }} />
    <Draw at={46} d="M10 30 C 120 10, 260 50, 380 24" color={C.yellow} w={8} box={{ x: 240, y: 690, w: 400, h: 60 }} />
    <Sfx at={2} name="swish" volume={0.14} />
  </AbsoluteFill>
);

/** tebeşirle çizilmiş tarayıcı penceresi */
const Window: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <Draw at={0} d={wobbleRect(1300, 760, 'win')} w={5} dur={16} box={{ x: 310, y: 150, w: 1300, h: 760 }} />
    <Draw at={6} d="M10 6 L1290 10" w={4} box={{ x: 310, y: 230, w: 1300, h: 20 }} />
    <Write at={8} style={{ position: 'absolute', left: 350, top: 172, fontFamily: UI, fontSize: 30, color: C.dim }}>www.turkiye.gov.tr</Write>
    <Write at={10} style={{ position: 'absolute', left: 350, top: 262, fontFamily: DISPLAY, fontWeight: 800, fontSize: 44, color: C.pink }}>e-Devlet Kapısı</Write>
    <div style={{ position: 'absolute', left: 350, top: 350, width: 1220 }}>{children}</div>
    <Write at={14} style={{ position: 'absolute', left: 1240, top: 930, fontFamily: HAND, fontStyle: 'italic', fontSize: 34, color: C.dim }}>temsili eğitim ekranı</Write>
  </>
);

const Form: StyleKit['Form'] = ({ fields, submit }) => {
  const c = useClock(); const t = c.t; const s0 = c.at(submit.at);
  return (
    <AbsoluteFill>
      <ChalkDefs />
      <Window>
        {fields.map((f, i) => { const a = c.at(f.at); return (
          <div key={i} style={{ position: 'relative', height: 160 }}>
            <Write at={Math.max(14, a - 14)} style={{ fontFamily: UI, fontSize: 32, color: C.chalk }}>{f.label}</Write>
            <Draw at={Math.max(16, a - 10)} d={wobbleRect(820, 80, f.label)} w={4} box={{ x: 0, y: 50, w: 820, h: 80 }} color={t >= a ? C.yellow : C.dim} />
            <div style={{ position: 'absolute', left: 30, top: 66, fontFamily: "'IBM Plex Mono', monospace", fontSize: 40, letterSpacing: '0.24em', color: C.chalk, filter: 'url(#chalk)' }}>{t >= a && <Typed text={f.value} start={a} end={a + 18} caret={false} />}</div>
          </div>
        ); })}
        <div style={{ position: 'relative', height: 130 }}>
          <Draw at={Math.max(20, s0 - 12)} d={wobbleRect(320, 90, 'btn')} w={6} color={C.pink} box={{ x: 0, y: 10, w: 320, h: 90 }} />
          <Write at={Math.max(20, s0 - 10)} style={{ position: 'absolute', left: 52, top: 26, fontFamily: DISPLAY, fontWeight: 800, fontSize: 42, color: C.pink }}>{submit.label}</Write>
          <Draw at={s0} d="M300 70 C 220 40, 120 50, 20 40 M40 20 L18 40 L44 58" color={C.yellow} w={6} box={{ x: 360, y: 10, w: 320, h: 100 }} />
        </div>
      </Window>
      {fields.map((f) => <Sfx key={f.at} at={c.at(f.at)} name="key" volume={0.14} />)}
      <Sfx at={s0} name="click" volume={0.26} />
    </AbsoluteFill>
  );
};

const Arama: StyleKit['Arama'] = ({ query, type, typeEnd, results, resultsAt, click }) => {
  const c = useClock(); const a = c.at(type); const r = c.at(resultsAt); const k = c.at(click);
  return (
    <AbsoluteFill>
      <ChalkDefs />
      <Window>
        <div style={{ position: 'relative', height: 140 }}>
          <Draw at={12} d={wobbleRect(1180, 100, 'search')} w={5} box={{ x: 0, y: 0, w: 1180, h: 100 }} />
          <div style={{ position: 'absolute', left: 34, top: 22, fontFamily: UI, fontSize: 44, color: C.chalk, filter: 'url(#chalk)' }}><Typed text={query} start={a} end={c.at(typeEnd) + 6} /></div>
        </div>
        {results.map((x, i) => (
          <div key={i} style={{ position: 'relative', height: 200 }}>
            <Write at={r} style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 48, color: C.chalk }}>{x.title}</Write>
            {x.org && <Write at={r + 10} style={{ marginTop: 10, fontFamily: HAND, fontStyle: 'italic', fontSize: 44, color: C.blue }}>{x.org}</Write>}
            <Draw at={k} d="M20 60 C 40 -10, 760 -20, 800 50 C 830 120, 60 140, 30 80" color={C.yellow} w={6} dur={16} box={{ x: -30, y: -10, w: 840, h: 150 }} />
          </div>
        ))}
      </Window>
      <Sfx at={a} name="key" volume={0.14} /><Sfx at={k} name="click" volume={0.26} />
    </AbsoluteFill>
  );
};

const Caption: StyleKit['Caption'] = ({ words, now }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, bottom: 44, display: 'flex', justifyContent: 'center' }}>
    <div style={{ background: 'rgba(10,20,14,0.72)', borderRadius: 8, padding: '10px 26px', fontFamily: UI, fontWeight: 500, fontSize: 38, color: C.chalk }}>
      {words.map((w, i) => <span key={i} style={{ color: now >= w.start && now < w.end + 0.05 ? C.yellow : C.chalk }}>{w.text}{i < words.length - 1 ? ' ' : ''}</span>)}
    </div>
  </div>
);

export const Tahta = makeDeneme({
  Bg, Hook, Bolum, Form, Arama, Caption,
  enter: (p) => ({ opacity: p }),
});
