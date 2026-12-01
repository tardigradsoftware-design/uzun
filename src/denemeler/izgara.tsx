/** Stil 3 · İsviçre Izgara (Bauhaus): kırık beyaz zemin, 12 kolon ızgara, kırmızı/sarı/mavi geometrik bloklar, iri grotesk. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Sfx, Typed, rise, useClock } from '../dosya/kit';
import { type StyleKit, makeDeneme } from './frame';

const B = { bg: '#F3F0E8', ink: '#111111', red: '#E63027', yellow: '#F5C400', blue: '#1F4FD6', grey: '#D9D4C7' };
const DISPLAY = "'Archivo Variable', sans-serif";
const UI = "'Inter Variable', sans-serif";
const COL = 1920 / 12;

const Bg: React.FC = () => (
  <AbsoluteFill style={{ background: B.bg }}>
    {Array.from({ length: 11 }, (_, i) => <div key={i} style={{ position: 'absolute', left: COL * (i + 1), top: 0, bottom: 0, width: 1, background: 'rgba(17,17,17,0.06)' }} />)}
  </AbsoluteFill>
);

/** geometrik blok: soldan/yukarıdan silerek girer */
const Block: React.FC<{ at: number; dir?: 'x' | 'y'; style: React.CSSProperties; children?: React.ReactNode }> = ({ at, dir = 'x', style, children }) => {
  const { t } = useClock(); const p = rise(t, at, 10, 'expoOut');
  return <div style={{ position: 'absolute', clipPath: dir === 'x' ? `inset(0 ${(1 - p) * 100}% 0 0)` : `inset(0 0 ${(1 - p) * 100}% 0)`, ...style }}>{children}</div>;
};

const Hook: StyleKit['Hook'] = ({ kicker, lines }) => {
  const c = useClock(); const t = c.t; const ls = lines.map((l) => ({ ...l, t0: c.at(l.at) }));
  const shown = ls.filter((l) => t >= l.t0 - 1);
  const last = shown[shown.length - 1];
  const accent = last?.style === 'red' ? B.red : last?.style === 'block' ? B.blue : B.yellow;
  const spin = t * 0.6;
  return (
    <AbsoluteFill>
      {/* sağda dönen geometrik kompozisyon; son satıra göre renk değiştirir */}
      <div style={{ position: 'absolute', left: COL * 8, top: 0, width: COL * 4, height: 1080, background: accent }} />
      <div style={{ position: 'absolute', left: COL * 8.5, top: 300, width: 480, height: 480, borderRadius: 999, background: B.ink, transform: `rotate(${spin}deg)` }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 240, height: 240, borderRadius: '240px 0 0 0', background: B.bg }} />
      </div>
      {kicker && <div style={{ position: 'absolute', left: COL, top: 150, fontFamily: UI, fontWeight: 700, fontSize: 30, letterSpacing: '0.04em', color: B.ink }}>{kicker.toLocaleUpperCase('tr-TR')}</div>}
      <div style={{ position: 'absolute', left: COL, top: 230, width: COL * 6.6 }}>
        {shown.slice(-3).map((l) => {
          const strike = l.style === 'strike' ? rise(t, l.t0 + 12, 8) : 0;
          const hi = l === last;
          return (
            <Block key={l.at} at={l.t0} style={{ position: 'relative', marginBottom: 18 }}>
              <div style={{ position: 'relative', display: 'inline-block', fontFamily: DISPLAY, fontWeight: 900, fontSize: hi ? 118 : 84, lineHeight: 0.98, letterSpacing: '-0.045em', color: l.style === 'block' && hi ? B.bg : l.style === 'red' ? B.red : hi ? B.ink : '#9A958A', background: l.style === 'block' && hi ? B.ink : 'transparent', padding: l.style === 'block' && hi ? '4px 18px 12px' : 0 }}>
                {l.text}
                {strike > 0 && <div style={{ position: 'absolute', left: 0, top: '50%', height: 14, width: `${strike * 100}%`, background: B.red }} />}
              </div>
            </Block>
          );
        })}
      </div>
      {ls.map((l) => <Sfx key={l.at} at={l.t0} name="swish" volume={0.16} />)}
    </AbsoluteFill>
  );
};

const Bolum: StyleKit['Bolum'] = ({ kicker, title }) => {
  const { t } = useClock(); const p = rise(t, 4, 14, 'expoOut');
  return (
    <AbsoluteFill>
      <Block at={0} dir="y" style={{ left: 0, top: 0, width: COL * 4, height: 1080, background: B.red }} />
      <Block at={3} style={{ left: COL * 4, top: 0, width: COL * 8, height: 140, background: B.yellow }} />
      <div style={{ position: 'absolute', left: COL * 1, top: 690, width: 300, height: 300, borderRadius: 999, background: B.bg, transform: `scale(${p})` }} />
      <div style={{ position: 'absolute', left: COL * 4.5, top: 300, width: COL * 7, opacity: p, transform: `translateX(${(1 - p) * 80}px)` }}>
        <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 34, color: B.red, letterSpacing: '0.02em' }}>{kicker.toLocaleUpperCase('tr-TR')}</div>
        <div style={{ marginTop: 26, fontFamily: DISPLAY, fontWeight: 900, fontSize: 128, lineHeight: 0.95, letterSpacing: '-0.05em', color: B.ink }}>{title}</div>
      </div>
      <Sfx at={0} name="whoosh" volume={0.22} />
    </AbsoluteFill>
  );
};

/** düz, gölgesiz tarayıcı: kalın siyah çerçeve, ızgaraya oturur */
const Window: React.FC<{ children: React.ReactNode; side: string }> = ({ children, side }) => (
  <>
    <div style={{ position: 'absolute', left: 0, top: 0, width: COL * 2.6, height: 1080, background: B.blue }}>
      <div style={{ position: 'absolute', left: 60, top: 150, width: COL * 2.6 - 100, fontFamily: DISPLAY, fontWeight: 900, fontSize: 62, lineHeight: 0.98, letterSpacing: '-0.04em', color: B.bg }}>{side}</div>
      <div style={{ position: 'absolute', left: 60, bottom: 160, width: 120, height: 120, borderRadius: 999, background: B.yellow }} />
    </div>
    <div style={{ position: 'absolute', left: COL * 3, top: 140, width: COL * 8.4, height: 780, border: `6px solid ${B.ink}`, background: '#fff' }}>
      <div style={{ height: 58, borderBottom: `6px solid ${B.ink}`, display: 'flex', alignItems: 'center', padding: '0 22px', gap: 14, fontFamily: UI, fontSize: 22, color: B.ink }}>
        <div style={{ width: 16, height: 16, background: B.red }} /><div style={{ width: 16, height: 16, borderRadius: 99, background: B.yellow }} /><span style={{ marginLeft: 14 }}>www.turkiye.gov.tr</span>
      </div>
      <div style={{ height: 84, background: B.red, display: 'flex', alignItems: 'center', padding: '0 40px', fontFamily: UI, fontWeight: 700, fontSize: 32, color: '#fff' }}>e-Devlet Kapısı</div>
      <div style={{ padding: '40px 56px' }}>{children}</div>
    </div>
    <div style={{ position: 'absolute', left: COL * 3, top: 936, fontFamily: UI, fontWeight: 700, fontSize: 22, letterSpacing: '0.06em', color: B.ink }}>TEMSİLİ EĞİTİM EKRANI</div>
  </>
);

const Form: StyleKit['Form'] = ({ fields, submit }) => {
  const c = useClock(); const t = c.t; const s0 = c.at(submit.at);
  return (
    <AbsoluteFill>
      <Window side="Giriş yap">
        {fields.map((f, i) => { const a = c.at(f.at); const on = t >= a; return (
          <div key={i} style={{ marginBottom: 34 }}>
            <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 26, color: B.ink }}>{f.label}</div>
            <div style={{ marginTop: 8, height: 80, border: `4px solid ${on ? B.blue : B.grey}`, display: 'flex', alignItems: 'center', padding: '0 22px', fontFamily: "'IBM Plex Mono', monospace", fontSize: 38, letterSpacing: '0.2em' }}>
              {on && <Typed text={f.value} start={a} end={a + 18} />}
            </div>
          </div>
        ); })}
        <div style={{ display: 'inline-block', background: t >= s0 ? B.blue : B.ink, color: '#fff', fontFamily: UI, fontWeight: 700, fontSize: 32, padding: '20px 60px' }}>{submit.label} →</div>
      </Window>
      {fields.map((f) => <Sfx key={f.at} at={c.at(f.at)} name="key" volume={0.18} />)}
      <Sfx at={s0} name="click" volume={0.3} />
    </AbsoluteFill>
  );
};

const Arama: StyleKit['Arama'] = ({ query, type, typeEnd, results, resultsAt, click }) => {
  const c = useClock(); const t = c.t; const a = c.at(type); const r = c.at(resultsAt); const k = c.at(click);
  return (
    <AbsoluteFill>
      <Window side="Arama çubuğu">
        <div style={{ height: 96, border: `6px solid ${B.ink}`, display: 'flex', alignItems: 'center', padding: '0 26px', fontFamily: UI, fontWeight: 500, fontSize: 40 }}><Typed text={query} start={a} end={c.at(typeEnd) + 6} /></div>
        {results.map((x, i) => (
          <Block key={i} at={r} style={{ position: 'relative', marginTop: 34 }}>
            <div style={{ display: 'flex', borderLeft: `18px solid ${t >= k ? B.red : B.yellow}`, background: t >= k ? '#FDECEA' : '#FBF6DE', padding: '28px 30px' }}>
              <div><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 40 }}>{x.title}</div>{x.org && <div style={{ marginTop: 6, fontFamily: UI, fontSize: 28, color: '#555' }}>{x.org}</div>}</div>
            </div>
          </Block>
        ))}
      </Window>
      <Sfx at={a} name="key" volume={0.18} /><Sfx at={k} name="click" volume={0.3} />
    </AbsoluteFill>
  );
};

const Caption: StyleKit['Caption'] = ({ words, now }) => (
  <div style={{ position: 'absolute', left: COL * 3, right: COL * 0.6, bottom: 40 }}>
    <div style={{ display: 'inline-block', background: B.ink, color: '#fff', fontFamily: UI, fontWeight: 600, fontSize: 38, padding: '12px 24px' }}>
      {words.map((w, i) => <span key={i} style={{ color: now >= w.start && now < w.end + 0.05 ? B.yellow : '#fff' }}>{w.text}{i < words.length - 1 ? ' ' : ''}</span>)}
    </div>
  </div>
);

export const Izgara = makeDeneme({
  Bg, Hook, Bolum, Form, Arama, Caption,
  enter: (p) => { const e = p >= 1 ? 1 : 1 - Math.pow(2, -10 * p); return { clipPath: `inset(0 0 0 ${(1 - e) * 100}%)` }; },
});
