/**
 * "Ders Notu" kısa video stili (kullanıcının referansı): beyaz noktalı zemin, kalın siyah çerçeveli kartlar + sert gölge,
 * çizgi (line-art) ikonlar, sarı fosforlu etiketler, kırmızı vurgu. Koordinatlar 1080×1920; kart alanı x 70–1010, y 220–1000.
 */
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import { TICK } from '../animations/motion';
import { C, F, r, type SfxName } from './art';
import { sp } from './fx';

export const INK = '#0B0D12';
export const YEL = '#FFD23F';
export const RED = '#E5302F';
export const BORDER = `7px solid ${INK}`;
export const HARD = `14px 14px 0 ${INK}`;

/** zemin: beyaz + çok soluk nokta ızgara */
export const Dots: React.FC = () => (
  <AbsoluteFill style={{ background: '#FFFFFF', backgroundImage: 'radial-gradient(#E6E8EE 2.4px, transparent 2.6px)', backgroundSize: '34px 34px' }} />
);
/** giriş: yerinde büyüme + bulanıklıktan netleşme (TIM-82) + önemli girişte hafif 3 px sarsıntı (CAM-08) */
export const Enter: React.FC<{ t: number; at?: number; children: React.ReactNode; shake?: boolean; style?: React.CSSProperties }> = ({ t, at = 0, children, shake, style }) => {
  if (t < at) return null; const p = r(t, at, 9); const s = sp(t, at, 14);
  const k = shake && t - at < 10 ? (1 - (t - at) / 10) * 3 : 0;
  const fl = Math.sin((t + at * 7) / 17) * 4, rot = Math.sin((t + at * 5) / 23) * 0.35; // sürekli hafif süzülme: 2 sn'den uzun durağanlık yok
  return <div style={{ position: 'absolute', transform: `translate(${Math.sin(t * 3) * k}px, ${Math.cos(t * 3.4) * k + fl}px) rotate(${rot}deg) scale(${Math.min(1.03, 0.86 + 0.14 * s)})`, filter: `blur(${(1 - p) * 10}px)`, opacity: Math.min(1, p * 1.4), ...style }}>{children}</div>;
};
/** kart: kalın çerçeve + sert gölge; sol üstte sarı fosforlu başlık etiketi */
export const Card: React.FC<{ w?: number; h?: number; tag?: React.ReactNode; children?: React.ReactNode; style?: React.CSSProperties; pad?: number }> = ({ w = 940, h = 700, tag, children, style, pad = 44 }) => (
  <div style={{ position: 'relative', boxSizing: 'border-box', width: w, height: h, padding: pad, background: '#fff', border: BORDER, borderRadius: 30, boxShadow: HARD, ...style }}>
    {tag && <div style={{ marginBottom: 18 }}>{tag}</div>}
    {children}
  </div>
);
/** UI-28 Highlighter Sweep: sarı fosfor kalemle satır vurgusu */
export const Hl: React.FC<{ t: number; at?: number; children: React.ReactNode; color?: string; size?: number; rot?: number }> = ({ t, at = 0, children, color = YEL, size = 46, rot = -1.5 }) => {
  const p = r(t, at, 10);
  return <span style={{ position: 'relative', display: 'inline-block', padding: '2px 14px', fontFamily: F.d, fontWeight: 900, fontSize: size, color: INK, transform: `rotate(${rot}deg)` }}>
    <span data-free style={{ position: 'absolute', left: 0, top: '12%', bottom: '8%', width: `${p * 100}%`, background: color, borderRadius: 6, zIndex: 0 }} />
    <span style={{ position: 'relative' }}>{children}</span>
  </span>;
};
/** TYP-58 daktilo başlık (kalın, siyah) */
export const TypeTitle: React.FC<{ t: number; at: number; text: string; size?: number; color?: string; step?: number }> = ({ t, at, text, size = 72, color = INK, step = 1.2 }) => {
  const n = Math.max(0, Math.min(text.length, Math.floor((t - at) / step)));
  return <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: size, lineHeight: 1.04, letterSpacing: '-0.02em', color }}>{text.slice(0, n)}{n < text.length && t >= at && <span style={{ color: RED }}>|</span>}</div>;
};
/** etiket kartı (eğik sarı/kırmızı yapışkan) */
export const Tag: React.FC<{ text: string; bg?: string; fg?: string; rot?: number; size?: number }> = ({ text, bg = YEL, fg = INK, rot = -4, size = 40 }) => (
  <div style={{ display: 'inline-block', padding: '10px 22px', background: bg, border: BORDER, borderRadius: 12, boxShadow: `6px 6px 0 ${INK}`, transform: `rotate(${rot}deg)`, fontFamily: F.d, fontWeight: 900, fontSize: size, color: fg, whiteSpace: 'nowrap' }}>{text}</div>
);
/** TYP-59 Stamp Slam (çerçeveli, kırmızı) */
export const NStamp: React.FC<{ t: number; at: number; text: string; color?: string; size?: number; rot?: number }> = ({ t, at, text, color = RED, size = 90, rot = -8 }) => {
  if (t < at) return null; const p = r(t, at, 6, 'backOut');
  return <div style={{ display: 'inline-block', padding: '10px 30px', border: `10px solid ${color}`, borderRadius: 16, color, fontFamily: F.d, fontWeight: 900, fontSize: size, letterSpacing: '0.02em', transform: `rotate(${rot}deg) scale(${1.6 - 0.6 * p})`, opacity: Math.min(1, p * 2), background: 'rgba(255,255,255,0.85)' }}>{text}</div>;
};
/** önemli kelime: yukarıdan damga gibi düşen etiket (yerçekimi + sekme); `dropShake` ile ekran hafif sarsılır */
export const NDrop: React.FC<{ t: number; at: number; text: string; bg?: string; fg?: string; rot?: number; size?: number }> = ({ t, at, text, bg = RED, fg = '#fff', rot = -6, size = 54 }) => {
  if (t < at) return null; const p = Math.min(1, (t - at) / 7); const fall = (1 - p * p) * -160; const b = t - at >= 7 && t - at < 13 ? Math.sin(((t - at - 7) / 6) * Math.PI) * -14 : 0;
  return <div style={{ display: 'inline-block', padding: '12px 28px', background: bg, color: fg, border: BORDER, borderRadius: 22, boxShadow: `10px 10px 0 ${INK}`, fontFamily: F.d, fontWeight: 900, fontSize: size, whiteSpace: 'nowrap', transform: `translateY(${fall + b}px) rotate(${rot * (1 - p) * 2 + rot}deg) scale(${1.25 - 0.25 * p})`, opacity: Math.min(1, p * 2) }}>{text}</div>;
};
/** ekran sarsıntısı (önemli kelimelerde, hafif): kök kapsayıcıya transform olarak uygula */
export const dropShake = (t: number, ats: number[]) => { const a = ats.filter((x) => t >= x + 6 && t < x + 14).pop(); if (a === undefined) return 'none'; const q = 1 - (t - a - 6) / 8; return `translate(${Math.sin(t * 3.1) * 5 * q}px, ${Math.cos(t * 2.7) * 5 * q}px)`; };
/** UI-19 numaralı satır: renkli numara kutusu + ikon + başlık + mono alt yazı (+ istenirse üstü çizili) */
export const Row: React.FC<{ n: number; color: string; icon: React.ReactNode; title: string; sub: string; strike?: number; w?: number }> = ({ n, color, icon, title, sub, strike = 0, w = 920 }) => (
  <div style={{ position: 'relative', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 28, width: w, padding: '22px 30px', background: '#fff', border: BORDER, borderRadius: 30, boxShadow: HARD }}>
    <div style={{ width: 86, height: 86, borderRadius: 16, background: color, border: BORDER, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 52, color: '#fff' }}>{n}</div>
    <div style={{ width: 90, height: 76, borderRadius: 12, border: BORDER, display: 'grid', placeItems: 'center' }}>{icon}</div>
    <div>
      <div style={{ position: 'relative', display: 'inline-block', fontFamily: F.d, fontWeight: 900, fontSize: 50, color: INK }}>{title}{strike > 0 && <div data-free style={{ position: 'absolute', left: 0, top: '52%', height: 8, width: `${strike * 100}%`, background: RED, borderRadius: 4 }} />}</div>
      <div style={{ fontFamily: F.m, fontSize: 30, color: C.dim }}>{sub}</div>
    </div>
  </div>
);
/** çizgi ikonlar (siyah kontur, az dolgu) — "canlı": t verilirse sürekli, dikkat dağıtmayan küçük hareket */
const sw = { fill: 'none', stroke: INK, strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const loop = (t: number, period: number, off = 0) => (((t + off) % period) + period) % period / period;
/** dönen jeton (SVG içi) */
const SCoin: React.FC<{ x: number; y: number; r?: number; t: number; o?: number }> = ({ x, y, r = 16, t, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${Math.abs(Math.cos(t / 6)) * 0.8 + 0.2} 1)`} opacity={o}><circle r={r} fill={YEL} stroke={INK} strokeWidth="5" /><path d={`M0 ${-r * 0.5} V${r * 0.5}`} stroke={INK} strokeWidth="4" /></g>
);
export const Ico = {
  /** kimlik: tarayıcı ışık çizgisi sürekli iner */
  id: (s = 1, t = 0) => { const p = loop(t, 40); return <svg width={180 * s} height={120 * s} viewBox="0 0 180 120"><rect x="6" y="6" width="168" height="108" rx="12" {...sw} fill="#fff" /><circle cx="52" cy="50" r="18" {...sw} /><path d="M26 96 C30 74 74 74 78 96" {...sw} /><path d="M100 40 H156 M100 62 H146 M100 84 H132" {...sw} /><rect x="10" y={10 + p * 96} width="160" height="6" fill={RED} opacity={0.75} /></svg>; },
  /** banka: sütunlu bina + kapıdan dışarı sürekli jeton akışı */
  bank: (s = 1, t = 0, label?: string) => <svg width={260 * s} height={200 * s} viewBox="0 0 260 200" overflow="visible"><path d="M10 54 L100 10 L190 54 Z" {...sw} fill="#fff" /><rect x="14" y="54" width="172" height="20" {...sw} fill={INK} />{[34, 74, 126, 166].map((x) => <rect key={x} x={x - 8} y="80" width="16" height="70" {...sw} fill="#fff" />)}<rect x="88" y="104" width="24" height="46" {...sw} fill={INK} /><rect x="6" y="150" width="188" height="22" {...sw} fill={INK} />{label && <text x="100" y="47" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="20" fill={INK}>{label}</text>}{[0, 1, 2, 3].map((i) => { const p = loop(t, 36, i * 9); return <SCoin key={i} t={t + i * 5} x={100 + p * 150} y={130 - Math.sin(p * Math.PI) * 70 + p * 40} o={p < 0.9 ? 1 : (1 - p) * 10} />; })}</svg>,
  /** şirket binası: pencere ışıkları sırayla yanıp söner, çatıda bayrak dalgalanır */
  company: (s = 1, t = 0, label?: string) => <svg width={200 * s} height={240 * s} viewBox="0 0 200 240"><path d="M150 30 V6" {...sw} strokeWidth={5} /><path d={`M150 6 Q${165 + Math.sin(t / 4) * 4} ${10 + Math.cos(t / 4) * 2} 180 8 L180 24 Q165 ${26 + Math.sin(t / 4) * 3} 150 22 Z`} fill={RED} stroke={INK} strokeWidth="4" /><rect x="20" y="30" width="160" height="200" rx="6" {...sw} fill="#fff" />{[0, 1, 2, 3].map((row) => [0, 1, 2].map((col) => { const on = (Math.floor(t / 10) + row * 3 + col * 5) % 7 < 3; return <rect key={`${row}${col}`} x={42 + col * 44} y={50 + row * 38} width="28" height="24" rx="3" stroke={INK} strokeWidth="4" fill={on ? YEL : '#fff'} />; }))}<rect x="80" y="192" width="40" height="38" {...sw} fill={INK} />{label && <text x="100" y="22" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="22" fill={INK}>{label}</text>}</svg>,
  /** ev: bacadan sürekli duman */
  house: (s = 1, t = 0) => <svg width={220 * s} height={230 * s} viewBox="0 0 220 230" overflow="visible">{[0, 1, 2].map((i) => { const p = loop(t, 45, i * 15); return <circle key={i} cx={160 + Math.sin(p * 6) * 8 + p * 20} cy={40 - p * 90} r={10 + p * 18} fill="#E6E8EE" stroke={INK} strokeWidth="4" opacity={1 - p} />; })}<rect x="146" y="40" width="28" height="44" {...sw} fill="#fff" /><path d="M14 110 L110 30 L206 110" {...sw} fill="#fff" /><rect x="34" y="104" width="152" height="116" {...sw} fill="#fff" /><rect x="90" y="150" width="40" height="70" {...sw} fill={RED} /><rect x="48" y="128" width="30" height="30" {...sw} fill={YEL} /></svg>,
  /** evrak: satırlar sırayla yazılıyormuş gibi döngüyle dolar */
  doc: (s = 1, accent = RED, t = 0) => { const p = t ? loop(t, 60) : 1; const L = (k: number) => Math.max(0, Math.min(1, p * 3 - k)); return <svg width={140 * s} height={170 * s} viewBox="0 0 140 170"><path d="M10 6 H98 L130 38 V164 H10 Z" {...sw} fill="#fff" /><path d="M98 6 V38 H130" {...sw} /><path d={`M32 70 H${32 + 76 * L(0)}`} {...sw} /><path d={`M32 94 H${32 + 76 * L(1)}`} {...sw} /><path d={`M32 118 H${32 + 52 * L(2)}`} {...sw} /><rect x="30" y="134" width="48" height="16" rx="4" fill={accent} /></svg>; },
  /** kapı: periyodik vuruş halkaları + tokmak sallanır */
  door: (s = 1, t = 0) => { const p = loop(t, 30); const k = p < 0.25 ? Math.sin(p * 40) * 3 : 0; return <svg width={260 * s} height={300 * s} viewBox="0 0 260 300" overflow="visible"><g transform={`translate(${k} 0)`}><rect x="20" y="10" width="160" height="284" rx="8" {...sw} fill="#fff" /><rect x="44" y="40" width="112" height="90" rx="6" {...sw} /><rect x="44" y="160" width="112" height="100" rx="6" {...sw} /><circle cx="150" cy="150" r="9" fill={INK} /></g>{[0, 1].map((i) => { const q = loop(t, 30, -i * 4); return q < 0.4 ? <path key={i} d={`M${196 + q * 60} ${120 - q * 40} q${10 + q * 20} ${30} 0 ${60 + q * 40}`} fill="none" stroke={RED} strokeWidth="6" strokeLinecap="round" opacity={1 - q * 2.5} /> : null; })}</svg>; },
  /** kilit: anahtar deliğinde parıltı, kilit hafif nefes alır */
  lock: (s = 1, color = C.green, t = 0) => { const g = loop(t, 40); return <svg width={150 * s} height={180 * s} viewBox="0 0 150 180"><path d={`M40 ${78 - Math.max(0, Math.sin(t / 8)) * 4} V52 C40 24 110 24 110 52 V${78 - Math.max(0, Math.sin(t / 8)) * 4}`} {...sw} /><rect x="16" y="78" width="118" height="94" rx="14" {...sw} fill={color} /><circle cx="75" cy="118" r="11" fill={INK} /><path d="M75 128 V148" {...sw} /><path d="M22 90 L60 90" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity={g < 0.3 ? 1 - g / 0.3 : 0} transform={`translate(${g * 200} 0)`} /></svg>; },
  /** kalkan: arkasında yavaş genişleyen koruma halkası */
  shield: (s = 1, t = 0) => { const p = loop(t, 36); return <svg width={150 * s} height={170 * s} viewBox="0 0 150 170" overflow="visible"><circle cx="75" cy="85" r={60 + p * 50} fill="none" stroke={C.green} strokeWidth="6" opacity={1 - p} /><path d="M75 8 L138 30 V84 C138 124 108 150 75 162 C42 150 12 124 12 84 V30 Z" {...sw} fill={C.green} /><path d="M44 86 L66 108 L108 62" {...sw} stroke="#fff" strokeWidth={12} /></svg>; },
  /** zil: sallanır */
  bell: (s = 1, t = 0) => <svg width={120 * s} height={130 * s} viewBox="0 0 120 130"><g transform={`rotate(${Math.sin(t / 3) * 12} 60 10)`}><path d="M24 92 V60 C24 36 40 20 60 20 C80 20 96 36 96 60 V92 L108 106 H12 Z" {...sw} fill={YEL} /><path d="M48 112 C50 124 70 124 72 112" {...sw} /></g><path d="M60 8 V20" {...sw} /></svg>,
  /** kum saati: kum sürekli akar (üst azalır, alt dolar, ince akış çizgisi) */
  hourglass: (s = 1, t = 0, p = 0.5) => { const q = Math.min(1, Math.max(0, p)); return <svg width={150 * s} height={220 * s} viewBox="0 0 150 220"><path d="M20 10 H130 M20 210 H130" {...sw} /><path d="M30 10 C30 70 70 90 70 110 C70 130 30 150 30 210 H120 C120 150 80 130 80 110 C80 90 120 70 120 10 Z" {...sw} fill="#fff" /><path d={`M${40 + q * 25} ${20 + q * 70} H${110 - q * 25} C${100 - q * 20} ${70} 80 90 75 100 C70 90 ${50 + q * 20} 70 ${40 + q * 25} ${20 + q * 70} Z`} fill={YEL} /><path d={`M38 200 Q75 ${200 - q * 70} 112 200 Z`} fill={YEL} /><path d={`M75 104 V${196 - q * 50}`} stroke={YEL} strokeWidth="5" strokeDasharray="8 8" strokeDashoffset={-t * 2} /></svg>; },
  /** cüzdan: kapak hafif nefes alır */
  wallet: (s = 1, t = 0) => <svg width={200 * s} height={150 * s} viewBox="0 0 200 150"><rect x="10" y="30" width="180" height="112" rx="18" {...sw} fill={RED} /><path d={`M10 ${58 + Math.sin(t / 8) * 3} H190`} {...sw} /><rect x="130" y="70" width="60" height="40" rx="10" {...sw} fill="#fff" /><circle cx="152" cy="90" r="7" fill={INK} /></svg>,
  /** sessiz zil: üzeri çizili (haberin yok), hafif sallanır */
  bellOff: (s = 1, t = 0) => <svg width={120 * s} height={130 * s} viewBox="0 0 120 130"><g transform={`rotate(${Math.sin(t / 6) * 6} 60 10)`}><path d="M24 92 V60 C24 36 40 20 60 20 C80 20 96 36 96 60 V92 L108 106 H12 Z" {...sw} fill="#EEF1F6" /><path d="M48 112 C50 124 70 124 72 112" {...sw} /></g><path d="M14 16 L108 118" {...sw} stroke={RED} strokeWidth={9} /></svg>,
  send: (s = 1) => <svg width={60 * s} height={60 * s} viewBox="0 0 60 60"><path d="M6 28 L54 8 L36 54 L28 34 Z" fill="none" stroke="#fff" strokeWidth="6" strokeLinejoin="round" /><path d="M28 34 L54 8" stroke="#fff" strokeWidth="6" /></svg>,
  user: (s = 1) => <svg width={70 * s} height={70 * s} viewBox="0 0 70 70"><circle cx="35" cy="35" r="30" {...sw} strokeWidth={6} /><circle cx="35" cy="28" r="10" {...sw} strokeWidth={6} /><path d="M17 56 C22 42 48 42 53 56" {...sw} strokeWidth={6} /></svg>,
  check: (s = 1) => <svg width={60 * s} height={50 * s} viewBox="0 0 60 50"><path d="M6 26 L22 42 L54 8" {...sw} /></svg>,
  browser: (s = 1) => <svg width={60 * s} height={50 * s} viewBox="0 0 60 50"><rect x="4" y="4" width="52" height="42" rx="6" {...sw} strokeWidth={5} /><path d="M4 16 H56" {...sw} strokeWidth={5} /></svg>,
  building: (s = 1, label?: string, t = 0) => Ico.bank(s, t, label),
};
/** TL banknot benzeri değil: sarı jeton (çizgi) */
export const Coin: React.FC<{ s?: number; t?: number }> = ({ s = 1, t = 0 }) => <svg width={70 * s} height={70 * s} viewBox="0 0 70 70" style={{ transform: `scaleX(${t ? Math.abs(Math.cos(t / 7)) * 0.75 + 0.25 : 1})` }}><circle cx="35" cy="35" r="29" fill={YEL} stroke={INK} strokeWidth="6" /><text x="35" y="46" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="22" fill={INK}>TL</text></svg>;
/** dikey telefon (çizgi stil) */
export const NPhone: React.FC<{ w?: number; h?: number; head?: string; headBg?: string; children?: React.ReactNode }> = ({ w = 560, h = 760, head, headBg = C.edv, children }) => (
  <div style={{ position: 'relative', width: w, height: h, borderRadius: 60, border: `8px solid ${INK}`, background: '#fff', boxShadow: HARD, overflow: 'hidden' }}>
    <div style={{ position: 'absolute', left: '50%', top: 16, width: 150, height: 34, marginLeft: -75, borderRadius: 20, background: INK }} />
    {head && <div style={{ marginTop: 64, padding: '18px 30px', background: headBg, borderTop: BORDER, borderBottom: BORDER, fontFamily: F.d, fontWeight: 900, fontSize: 38, color: '#fff' }}>{head}</div>}
    {children}
  </div>
);
/** UI-25 anahtar (çerçeveli) */
export const NToggle: React.FC<{ p: number }> = ({ p }) => (
  <div style={{ position: 'relative', width: 130, height: 72, borderRadius: 999, border: BORDER, background: p > 0.5 ? C.green : '#EEF1F6' }}>
    <div style={{ position: 'absolute', top: 6, left: 6 + p * 56, width: 48, height: 48, borderRadius: 999, background: '#fff', border: BORDER }} />
  </div>
);
/** UI-22 tıklama halkası */
export const Tap: React.FC<{ t: number; at: number; x: number; y: number }> = ({ t, at, x, y }) => {
  const p = (t - at) / 12; if (p < 0 || p > 1) return null;
  return <div data-free style={{ position: 'absolute', left: x - 50, top: y - 50, width: 100, height: 100, borderRadius: 999, border: `6px solid ${RED}`, opacity: 1 - p, transform: `scale(${0.3 + p})` }} />;
};
/** kapanış: anahtar kelime giriş çubuğu + video/PDF kartları + GÖNDER + kırmızı "YORUMA X YAZ" */
export const CommentEnd: React.FC<{ t: number; word: string; send?: number }> = ({ t, word, send = 18 }) => {
  const n = Math.max(0, Math.min(word.length, Math.floor((t - 2) / 1.6)));
  const prog = Math.min(1, t / 60);
  return <AbsoluteFill>
    <Enter t={t} at={0} style={{ left: 70, top: 220 }}>
      <div style={{ display: 'flex', boxSizing: 'border-box', alignItems: 'center', gap: 24, width: 940, padding: '24px 30px', background: '#fff', border: BORDER, borderRadius: 30, boxShadow: HARD }}>
        {Ico.user(1.1)}
        <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 76, color: INK }}>{word.slice(0, n)}{n < word.length && <span style={{ color: RED }}>|</span>}</div>
        <div style={{ marginLeft: 'auto', width: 110, height: 110, borderRadius: 999, background: RED, border: BORDER, display: 'grid', placeItems: 'center', transform: `scale(${t >= send ? 1 + 0.12 * Math.max(0, 1 - (t - send) / 8) : 1})` }}>{Ico.send(1.2)}</div>
      </div>
    </Enter>
    <Enter t={t} at={6} style={{ left: 80, top: 470 }}>
      <div style={{ boxSizing: 'border-box', width: 500, height: 380, padding: 20, background: '#fff', border: BORDER, borderRadius: 30, boxShadow: HARD }}>
        <div style={{ position: 'relative', height: 250, border: BORDER, borderRadius: 14 }}>
          <div style={{ position: 'absolute', left: 16, top: 16, width: 54, height: 54, borderRadius: 999, background: RED, border: `4px solid ${INK}` }} />
          <div style={{ position: 'absolute', right: 16, top: 16, padding: '4px 14px', borderRadius: 8, background: INK, fontFamily: F.m, fontSize: 24, color: '#fff' }}>0:{String(Math.floor(prog * 23)).padStart(2, '0')} / 0:23</div>
          <svg data-free width="440" height="250" viewBox="0 0 440 250" style={{ position: 'absolute', inset: 0 }}><path d="M30 210 Q140 200 220 140 T410 60" fill="none" stroke="#B9BFCC" strokeWidth="8" strokeDasharray="16 14" /></svg>
        </div>
        <div style={{ marginTop: 18, height: 16, borderRadius: 8, border: `4px solid ${INK}`, background: `linear-gradient(90deg, ${RED} ${prog * 100}%, #fff ${prog * 100}%)` }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, fontFamily: F.m, fontSize: 26, color: C.dim }}>rehber_video.mp4 <span style={{ padding: '2px 12px', background: YEL, border: `4px solid ${INK}`, borderRadius: 8, fontFamily: F.d, fontWeight: 900, color: INK }}>VİDEO</span></div>
      </div>
    </Enter>
    <Enter t={t} at={9} style={{ left: 620, top: 470 }}>
      <div style={{ boxSizing: 'border-box', width: 380, height: 380, padding: 20, background: '#fff', border: BORDER, borderRadius: 30, boxShadow: HARD }}>
        <div style={{ margin: '20px auto 0', width: 170, height: 220, border: `5px solid ${INK}`, borderRadius: 8, padding: 16 }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ marginTop: 12, height: 8, width: `${90 - i * 12}%`, background: '#C9CEDA', borderRadius: 4 }} />)}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 30, fontFamily: F.m, fontSize: 26, color: C.dim }}>rehber.pdf <span style={{ padding: '2px 12px', background: YEL, border: `4px solid ${INK}`, borderRadius: 8, fontFamily: F.d, fontWeight: 900, color: INK }}>PDF</span></div>
      </div>
    </Enter>
    <Enter t={t} at={14} style={{ left: 640, top: 900 }}><Tag text="GÖNDER" rot={-3} size={40} /></Enter>
    <Enter t={t} at={send} shake style={{ left: 90, top: 1010 }}><div style={{ padding: '22px 44px', background: RED, border: BORDER, borderRadius: 18, boxShadow: `10px 10px 0 ${INK}`, transform: 'rotate(-2deg)', fontFamily: F.d, fontWeight: 900, fontSize: 58, color: '#fff', whiteSpace: 'nowrap' }}>YORUMA “{word}” YAZ</div></Enter>
  </AbsoluteFill>;
};

/** kısa videolarda efekt sesi genel kısığı (seslendirmenin altında kalsın; kullanıcı: "çok yüksek") */
export const SFX_GAIN = 0.45;
/** kısa videolar için ses: aynı ses art arda tekdüze olmasın diye her çalınışta hafif farklı perde/hız (0.9–1.12) */
export const SfxV: React.FC<{ at: number; name: SfxName; volume?: number; rate?: number }> = ({ at, name, volume = 0.3, rate }) => {
  const { fps } = useVideoConfig(); const pr = rate ?? 0.9 + (((Math.round(at * 13) + name.length * 7) % 11) / 11) * 0.22;
  return <Sequence from={Math.max(0, Math.round((at * fps) / TICK))} durationInFrames={Math.round(fps * 1.8)} layout="none"><Audio src={staticFile(`sfx/${name}.wav`)} volume={volume * SFX_GAIN} playbackRate={pr} /></Sequence>;
};

/** Kurum rozeti: kurumsal renk + sade, logoyu çağrıştıran genel simge + adı (birebir logo kopyası DEĞİL). Söylendiği an 3B dönerek (Orbit) gelir. */
export type Inst = 'edevlet' | 'enabiz' | 'uyap' | 'sgk' | 'mersis' | 'cimer';
const INST: Record<Inst, { name: string; bg: string; fg?: string; icon: (t: number) => React.ReactNode }> = {
  edevlet: { name: 'e-Devlet', bg: '#C8102E', icon: () => <svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="24" fill="none" stroke="#fff" strokeWidth="6" /><path d="M16 30 H40 M16 30 C18 18 38 18 40 30 C38 40 24 42 18 36" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></svg> },
  enabiz: { name: 'e-Nabız', bg: '#0FA3A3', icon: (t) => <svg width="64" height="56" viewBox="0 0 64 56"><path d="M32 52 C10 36 4 26 4 16 C4 8 10 4 17 4 C24 4 28 9 32 14 C36 9 40 4 47 4 C54 4 60 8 60 16 C60 26 54 36 32 52 Z" fill="#fff" /><polyline points={`8,28 20,28 26,${18 + Math.sin(t / 3) * 3} 32,38 38,22 44,28 56,28`} fill="none" stroke="#0FA3A3" strokeWidth="5" strokeLinejoin="round" /></svg> },
  uyap: { name: 'UYAP', bg: '#1D3A6E', icon: () => <svg width="56" height="56" viewBox="0 0 56 56"><path d="M28 6 V48 M12 48 H44 M10 16 H46" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><path d="M10 16 L4 32 H16 Z M46 16 L40 32 H52 Z" fill="#fff" /></svg> },
  sgk: { name: 'SGK', bg: '#0B5FA5', icon: () => <svg width="56" height="56" viewBox="0 0 56 56"><path d="M28 6 L48 14 V30 C48 42 38 50 28 52 C18 50 8 42 8 30 V14 Z" fill="none" stroke="#fff" strokeWidth="6" /><path d="M20 30 L26 36 L38 22" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></svg> },
  mersis: { name: 'MERSİS', bg: '#7A1F2B', icon: () => <svg width="56" height="56" viewBox="0 0 56 56"><rect x="10" y="18" width="36" height="32" rx="4" fill="none" stroke="#fff" strokeWidth="5" /><path d="M18 18 V12 C18 4 38 4 38 12 V18" fill="none" stroke="#fff" strokeWidth="5" /></svg> },
  cimer: { name: 'CİMER', bg: '#B3122E', icon: () => <svg width="56" height="56" viewBox="0 0 56 56"><path d="M8 12 H48 V38 H24 L14 48 V38 H8 Z" fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="round" /></svg> },
};
export const InstBadge: React.FC<{ t: number; at: number; k: Inst; size?: number; orbit?: boolean }> = ({ t, at, k, size = 1, orbit = true }) => {
  if (t < at) return null; const p = r(t, at, 16, 'cubicOut'); const d = INST[k];
  return <div style={{ perspective: '1200px', display: 'inline-block' }}><div style={{ display: 'inline-flex', alignItems: 'center', gap: 18 * size, padding: `${16 * size}px ${30 * size}px`, background: d.bg, border: BORDER, borderRadius: 26 * size, boxShadow: `10px 10px 0 ${INK}`, transform: `rotateY(${orbit ? (1 - p) * 360 : 0}deg) scale(${0.6 + 0.4 * r(t, at, 10, 'backOut')}) translateY(${Math.sin((t - at) / 10) * 4}px)` }}>
    <div style={{ transform: `scale(${size})` }}>{d.icon(t)}</div>
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 64 * size, color: d.fg ?? '#fff', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>{d.name}</div>
  </div></div>;
};

/** TIM-80 SVG Path Morph kart: daire/damla biçimi akışkan şekilde yuvarlak köşeli karta dönüşür (dönme yok), sonra içerik belirir.
 *  Çerçeve ve sert gölge de aynı yoldan çizilir; şekil oturduktan sonra kenarlar çok hafif nefes alır. */
const rrectPts = (w: number, h: number, rad: number, n: number): Array<[number, number]> => {
  const segs: Array<(u: number) => [number, number]> = []; const L: number[] = [];
  const line = (x0: number, y0: number, x1: number, y1: number) => { segs.push((u) => [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u]); L.push(Math.hypot(x1 - x0, y1 - y0)); };
  const arc = (cx: number, cy: number, a0: number) => { segs.push((u) => { const a = a0 + u * Math.PI / 2; return [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]; }); L.push((Math.PI * rad) / 2); };
  line(rad, 0, w - rad, 0); arc(w - rad, rad, -Math.PI / 2); line(w, rad, w, h - rad); arc(w - rad, h - rad, 0); line(w - rad, h, rad, h); arc(rad, h - rad, Math.PI / 2); line(0, h - rad, 0, rad); arc(rad, rad, Math.PI);
  const tot = L.reduce((a, b) => a + b, 0); const out: Array<[number, number]> = [];
  for (let i = 0; i < n; i++) { let d = (i / n) * tot; let k = 0; while (d > L[k]) { d -= L[k]; k++; } out.push(segs[k](d / L[k])); }
  return out;
};
export const MorphCard: React.FC<{ t: number; at?: number; w: number; h: number; d?: number; from?: 'circle' | 'blob'; children?: React.ReactNode; style?: React.CSSProperties; pad?: number; radius?: number }> = ({ t, at = 0, w, h, d = 16, from = 'blob', children, style, pad = 46, radius = 30 }) => {
  if (t < at) return null;
  const N = 120; const tgt = rrectPts(w, h, radius, N); const cx = w / 2, cy = h / 2; const R = Math.min(w, h) * 0.22;
  const e = r(t, at, d, 'backOut'); const pp = Math.min(1, Math.max(0, e));
  const pts = tgt.map(([x, y], i) => { const a = Math.atan2(y - cy, x - cx); const wob = from === 'blob' ? 1 + 0.18 * Math.sin(a * 3 + (t - at) / 3) : 1; const sx = cx + Math.cos(a) * R * wob, sy = cy + Math.sin(a) * R * wob;
    const breathe = pp >= 1 ? Math.sin(i / 6 + t / 9) * 1.2 : 0; return [sx + (x - sx) * e + breathe, sy + (y - sy) * e + breathe] as [number, number]; });
  const dd = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + ' Z';
  const show = r(t, at + d * 0.7, 8);
  return <div style={{ position: 'absolute', width: w, height: h, ...style }}>
    <svg data-free width={w + 30} height={h + 30} viewBox={`-8 -8 ${w + 30} ${h + 30}`} style={{ position: 'absolute', left: -8, top: -8, overflow: 'visible' }}>
      <path d={dd} transform="translate(14 14)" fill={INK} />
      <path d={dd} fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    </svg>
    <div style={{ position: 'absolute', inset: 0, padding: pad, boxSizing: 'border-box', opacity: show, transform: `translateY(${(1 - show) * 16}px)` }}>{children}</div>
  </div>;
};

/** rehber dosyası kutucuğu (VİDEO / PDF): kapanışlarda farklı sunumlarla kullanılır */
export const FileTile: React.FC<{ kind: 'VİDEO' | 'PDF'; name?: string; t?: number; s?: number }> = ({ kind, name, t = 0, s = 1 }) => (
  <div style={{ boxSizing: 'border-box', width: 260 * s, padding: 14 * s, background: '#fff', border: `${6 * s}px solid ${INK}`, borderRadius: 20 * s, boxShadow: `${8 * s}px ${8 * s}px 0 ${INK}` }}>
    <div style={{ height: 110 * s, border: `${5 * s}px solid ${INK}`, borderRadius: 12 * s, background: kind === 'VİDEO' ? '#F4F6FB' : '#fff', display: 'grid', placeItems: 'center' }}>
      {kind === 'VİDEO' ? <div style={{ width: 0, height: 0, borderLeft: `${40 * s}px solid ${RED}`, borderTop: `${25 * s}px solid transparent`, borderBottom: `${25 * s}px solid transparent`, marginLeft: 10 * s, transform: `scale(${1 + Math.sin(t / 5) * 0.08})` }} />
        : <div style={{ width: 62 * s, height: 80 * s, border: `${5 * s}px solid ${INK}`, borderRadius: 6 * s, padding: 7 * s, boxSizing: 'border-box' }}>{[0, 1, 2].map((i) => <div key={i} style={{ marginTop: 7 * s, height: 6 * s, background: '#C9CEDA', borderRadius: 3 }} />)}</div>}
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 * s }}><span style={{ fontFamily: F.m, fontSize: 20 * s, color: C.dim }}>{name ?? (kind === 'VİDEO' ? 'rehber.mp4' : 'rehber.pdf')}</span><span style={{ padding: `${2 * s}px ${10 * s}px`, background: YEL, border: `${4 * s}px solid ${INK}`, borderRadius: 8 * s, fontFamily: F.d, fontWeight: 900, fontSize: 20 * s, color: INK }}>{kind}</span></div>
  </div>
);
/** yaylı giriş yardımcı: t>=at iken 0→1 (backOut), önce null döndürmek için kullanılır */
export const pop = (t: number, at: number, d = 9) => (t < at ? 0 : Math.min(1, r(t, at, d, 'backOut')));
