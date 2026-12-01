/** Vaka Dosyası yapı taşları: zamanlama yardımcıları, kâğıt, fosforlu kalem, mühür, daktilo, ikonlar. */
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import { TICK, useTick } from '../animations/motion';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';
import { useScene } from '../sync/scene';
import { FONT, P } from './theme';

/** Sahne içi zaman: `at('ifade')` söylendiği tik; `t` şu anki tik (30 tik = 1 sn). */
export function useClock() {
  const sc = useScene();
  const t = useTick();
  const at = (phrase?: string, fallback = 0) => (phrase ? sc.at(phrase) : fallback);
  return { ...sc, t, at };
}

/** `start` tikinden itibaren `dur` tikte 0→1 (yumuşak). */
export const rise = (t: number, start: number, dur = 12, ease: keyof typeof EASE = 'cubicOut') => EASE[ease](clamp((t - start) / dur));

/** Giriş: aşağıdan hafif kayarak belirme. */
export const Enter: React.FC<{ at: number; dy?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, dy = 26, children, style }) => {
  const t = useTick(); const p = rise(t, at, 14, 'quartOut');
  return <div style={{ opacity: p, transform: `translateY(${(1 - p) * dy}px)`, ...style }}>{children}</div>;
};

/** Krem kâğıt zemin: lif dokusu + kenar gölgesi. */
export const Paper: React.FC<{ tone?: 'paper' | 'ink' }> = ({ tone = 'paper' }) => (
  <AbsoluteFill style={{ background: tone === 'ink' ? P.ink : P.paper }}>
    <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: tone === 'ink' ? 0.09 : 0.14, mixBlendMode: tone === 'ink' ? 'screen' : 'multiply' }}>
      <filter id="fiber"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={7} /><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.4  0 0 0 0 0.32  0 0 0 0.9 0" /></filter>
      <rect width="100%" height="100%" filter="url(#fiber)" />
    </svg>
    <AbsoluteFill style={{ background: tone === 'ink' ? 'radial-gradient(ellipse at 50% 40%, transparent 40%, rgba(0,0,0,0.55) 100%)' : 'radial-gradient(ellipse at 50% 40%, transparent 55%, rgba(80,64,40,0.16) 100%)' }} />
  </AbsoluteFill>
);

/** Fosforlu kalem: metnin arkasına soldan sağa sürülür. */
export const Marker: React.FC<{ at: number; children: React.ReactNode; color?: string }> = ({ at, children, color = P.marker }) => {
  const t = useTick(); const p = rise(t, at, 10, 'cubicInOut');
  return <span style={{ backgroundImage: `linear-gradient(${color}, ${color})`, backgroundRepeat: 'no-repeat', backgroundSize: `${p * 100}% 62%`, backgroundPosition: '0 78%', padding: '0 0.08em', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{children}</span>;
};

/** Metni verilen kelimelerde fosforla işaretler (kelime başına ayrı zaman). */
export const Highlighted: React.FC<{ text: string; marks?: Array<{ text: string; at: number }> }> = ({ text, marks = [] }) => {
  if (!marks.length) return <>{text}</>;
  const out: React.ReactNode[] = []; let rest = text; let k = 0;
  for (const m of marks) {
    const i = rest.toLocaleLowerCase('tr-TR').indexOf(m.text.toLocaleLowerCase('tr-TR'));
    if (i < 0) continue;
    out.push(rest.slice(0, i), <Marker key={k++} at={m.at}>{rest.slice(i, i + m.text.length)}</Marker>);
    rest = rest.slice(i + m.text.length);
  }
  out.push(rest);
  return <>{out}</>;
};

/** Kırmızı lastik mühür: büyükten küçülerek basılır, hafif eğik. */
export const Stamp: React.FC<{ at: number; text: string; color?: string; size?: number; rotate?: number; style?: React.CSSProperties; sound?: boolean }> = ({ at, text, color = P.red, size = 54, rotate = -7, style, sound = true }) => {
  const t = useTick(); if (t < at) return null;
  const p = rise(t, at, 7, 'expoOut');
  return (
    <div style={{ position: 'absolute', transform: `rotate(${rotate}deg) scale(${1.7 - 0.7 * p})`, opacity: Math.min(1, p * 1.6), ...style }}>
      <div style={{ border: `${Math.round(size / 9)}px solid ${color}`, borderRadius: 10, padding: `${size * 0.14}px ${size * 0.4}px`, color, fontFamily: FONT.display, fontWeight: 900, fontStretch: '115%', fontSize: size, letterSpacing: '0.06em', lineHeight: 1, textTransform: 'uppercase', mixBlendMode: 'multiply', maskImage: 'radial-gradient(circle at 30% 40%, #000 60%, rgba(0,0,0,0.78) 100%)' }}>{text}</div>
      {sound && <Sfx at={at} name="stamp" volume={0.32} />}
    </div>
  );
};

/** Daktilo: metni `start`→`end` arasında harf harf yazar (seslendirmeyle eş zamanlı tutmak için `end` = ifadenin bitişi). */
export const Typed: React.FC<{ text: string; start: number; end: number; caret?: boolean }> = ({ text, start, end, caret = true }) => {
  const t = useTick(); const n = Math.round(clamp((t - start) / Math.max(1, end - start)) * text.length);
  const blink = caret && n < text.length && Math.floor(t / 8) % 2 === 0;
  return <>{text.slice(0, n)}<span style={{ opacity: blink ? 1 : 0, color: P.red }}>▍</span></>;
};

/** Sayaç: 0'dan hedef değere sayar (Türkçe biçim). */
export const Count: React.FC<{ to: number; at: number; decimals?: number; dur?: number }> = ({ to, at, decimals = 0, dur = 24 }) => {
  const t = useTick(); const v = to * rise(t, at, dur, 'expoOut');
  return <>{v.toLocaleString('tr-TR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</>;
};

export const Sfx: React.FC<{ at: number; name: 'click' | 'key' | 'whoosh' | 'pop' | 'success' | 'stamp' | 'paper' | 'impact' | 'swish' | 'notify' | 'riser' | 'cash' | 'alert'; volume?: number }> = ({ at, name, volume = 0.3 }) => {
  const { fps } = useVideoConfig();
  return <Sequence from={Math.max(0, Math.round((at * fps) / TICK))} durationInFrames={fps} layout="none"><Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} /></Sequence>;
};

/** Küçük çizgi ikon seti (yalnızca dosya dilinde kullanılanlar). */
export type IconKey = 'check' | 'x' | 'search' | 'doc' | 'bank' | 'user' | 'arrow' | 'bell' | 'scale' | 'clock' | 'phone' | 'building' | 'mail' | 'alert';
const PATHS: Record<IconKey, React.ReactNode> = {
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>,
  doc: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M9.5 12h6M9.5 15.5h6" /></>,
  bank: <><path d="M3 9l9-5 9 5" /><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4.5 20c1.5-4 4.3-5.5 7.5-5.5s6 1.5 7.5 5.5" /></>,
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  bell: <><path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15z" /><path d="M10 20.5a2 2 0 004 0" /></>,
  scale: <><path d="M12 4v16M7 20h10M5 8h14" /><path d="M5 8l-2.5 6h5zM19 8l-2.5 6h5z" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  phone: <><rect x="7" y="2.5" width="10" height="19" rx="2.2" /><path d="M11 18.5h2" /></>,
  building: <><path d="M4 21V5l8-2v18M12 8h8v13M2.5 21h19" /><path d="M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2" /></>,
  mail: <><rect x="3" y="5.5" width="18" height="13" rx="1.5" /><path d="M3.5 6.5l8.5 6.5 8.5-6.5" /></>,
  alert: <><path d="M12 3.5l9.5 16.5h-19z" /><path d="M12 10v4.5M12 17.2v.3" /></>,
};
export const Icon: React.FC<{ name: IconKey; size?: number; color?: string; stroke?: number }> = ({ name, size = 36, color = P.ink, stroke = 1.9 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">{PATHS[name]}</svg>
);

/** Sayfa başlığı satırı: küçük büyük harf etiket. */
export const Label: React.FC<{ children: React.ReactNode; color?: string; style?: React.CSSProperties }> = ({ children, color = P.muted, style }) => (
  <div style={{ fontFamily: FONT.mono, fontSize: 22, letterSpacing: '0.16em', textTransform: 'uppercase', color, ...style }}>{children}</div>
);
