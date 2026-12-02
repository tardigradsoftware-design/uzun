/**
 * "Ders Notu" kısa video stili (kullanıcının referansı): beyaz noktalı zemin, kalın siyah çerçeveli kartlar + sert gölge,
 * çizgi (line-art) ikonlar, sarı fosforlu etiketler, kırmızı vurgu. Koordinatlar 1080×1920; kart alanı x 70–1010, y 220–1000.
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, r } from './art';
import { sp } from './fx';

export const INK = '#0B0D12';
export const YEL = '#FFD23F';
export const RED = '#E5302F';
export const BORDER = `6px solid ${INK}`;
export const HARD = `12px 12px 0 ${INK}`;

/** zemin: beyaz + çok soluk nokta ızgara */
export const Dots: React.FC = () => (
  <AbsoluteFill style={{ background: '#FFFFFF', backgroundImage: 'radial-gradient(#E6E8EE 2.4px, transparent 2.6px)', backgroundSize: '34px 34px' }} />
);
/** giriş: yerinde büyüme + bulanıklıktan netleşme (TIM-82) + önemli girişte hafif 3 px sarsıntı (CAM-08) */
export const Enter: React.FC<{ t: number; at?: number; children: React.ReactNode; shake?: boolean; style?: React.CSSProperties }> = ({ t, at = 0, children, shake, style }) => {
  if (t < at) return null; const p = r(t, at, 9); const s = sp(t, at, 12);
  const k = shake && t - at < 10 ? (1 - (t - at) / 10) * 3 : 0;
  return <div style={{ position: 'absolute', transform: `translate(${Math.sin(t * 3) * k}px, ${Math.cos(t * 3.4) * k}px) scale(${Math.min(1.02, 0.9 + 0.1 * s)})`, filter: `blur(${(1 - p) * 10}px)`, opacity: Math.min(1, p * 1.4), ...style }}>{children}</div>;
};
/** kart: kalın çerçeve + sert gölge; sol üstte sarı fosforlu başlık etiketi */
export const Card: React.FC<{ w?: number; h?: number; tag?: React.ReactNode; children?: React.ReactNode; style?: React.CSSProperties; pad?: number }> = ({ w = 940, h = 700, tag, children, style, pad = 44 }) => (
  <div style={{ position: 'relative', boxSizing: 'border-box', width: w, height: h, padding: pad, background: '#fff', border: BORDER, borderRadius: 18, boxShadow: HARD, ...style }}>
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
/** UI-19 numaralı satır: renkli numara kutusu + ikon + başlık + mono alt yazı (+ istenirse üstü çizili) */
export const Row: React.FC<{ n: number; color: string; icon: React.ReactNode; title: string; sub: string; strike?: number; w?: number }> = ({ n, color, icon, title, sub, strike = 0, w = 920 }) => (
  <div style={{ position: 'relative', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 28, width: w, padding: '22px 30px', background: '#fff', border: BORDER, borderRadius: 18, boxShadow: `10px 10px 0 ${INK}` }}>
    <div style={{ width: 86, height: 86, borderRadius: 16, background: color, border: BORDER, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 52, color: '#fff' }}>{n}</div>
    <div style={{ width: 90, height: 76, borderRadius: 12, border: BORDER, display: 'grid', placeItems: 'center' }}>{icon}</div>
    <div>
      <div style={{ position: 'relative', display: 'inline-block', fontFamily: F.d, fontWeight: 900, fontSize: 50, color: INK }}>{title}{strike > 0 && <div data-free style={{ position: 'absolute', left: 0, top: '52%', height: 8, width: `${strike * 100}%`, background: RED, borderRadius: 4 }} />}</div>
      <div style={{ fontFamily: F.m, fontSize: 30, color: C.dim }}>{sub}</div>
    </div>
  </div>
);
/** çizgi ikonlar (siyah kontur, az dolgu) */
const sw = { fill: 'none', stroke: INK, strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
export const Ico = {
  id: (s = 1) => <svg width={180 * s} height={120 * s} viewBox="0 0 180 120"><rect x="6" y="6" width="168" height="108" rx="12" {...sw} fill="#fff" /><circle cx="52" cy="50" r="18" {...sw} /><path d="M26 96 C30 74 74 74 78 96" {...sw} /><path d="M100 40 H156 M100 62 H146 M100 84 H132" {...sw} /></svg>,
  building: (s = 1, label?: string) => <svg width={200 * s} height={180 * s} viewBox="0 0 200 180"><path d="M10 54 L100 10 L190 54 Z" {...sw} fill="#fff" /><rect x="14" y="54" width="172" height="20" {...sw} fill={INK} />{[34, 74, 114, 154].map((x) => <rect key={x} x={x - 8} y="80" width="16" height="70" {...sw} fill="#fff" />)}<rect x="6" y="150" width="188" height="22" {...sw} fill={INK} />{label && <text x="100" y="47" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="20" fill={INK}>{label}</text>}</svg>,
  doc: (s = 1, accent = RED) => <svg width={140 * s} height={170 * s} viewBox="0 0 140 170"><path d="M10 6 H98 L130 38 V164 H10 Z" {...sw} fill="#fff" /><path d="M98 6 V38 H130" {...sw} /><path d="M32 70 H108 M32 94 H108 M32 118 H84" {...sw} /><rect x="30" y="134" width="48" height="16" rx="4" fill={accent} /></svg>,
  door: (s = 1) => <svg width={200 * s} height={300 * s} viewBox="0 0 200 300"><rect x="20" y="10" width="160" height="284" rx="8" {...sw} fill="#fff" /><rect x="44" y="40" width="112" height="90" rx="6" {...sw} /><rect x="44" y="160" width="112" height="100" rx="6" {...sw} /><circle cx="150" cy="150" r="9" fill={INK} /></svg>,
  lock: (s = 1, color = C.green) => <svg width={150 * s} height={180 * s} viewBox="0 0 150 180"><path d="M40 78 V52 C40 24 110 24 110 52 V78" {...sw} /><rect x="16" y="78" width="118" height="94" rx="14" {...sw} fill={color} /><circle cx="75" cy="118" r="11" fill={INK} /><path d="M75 128 V148" {...sw} /></svg>,
  shield: (s = 1) => <svg width={150 * s} height={170 * s} viewBox="0 0 150 170"><path d="M75 8 L138 30 V84 C138 124 108 150 75 162 C42 150 12 124 12 84 V30 Z" {...sw} fill={C.green} /><path d="M44 86 L66 108 L108 62" {...sw} stroke="#fff" strokeWidth={12} /></svg>,
  bell: (s = 1) => <svg width={120 * s} height={130 * s} viewBox="0 0 120 130"><path d="M24 92 V60 C24 36 40 20 60 20 C80 20 96 36 96 60 V92 L108 106 H12 Z" {...sw} fill={YEL} /><path d="M48 112 C50 124 70 124 72 112" {...sw} /><path d="M60 8 V20" {...sw} /></svg>,
  send: (s = 1) => <svg width={60 * s} height={60 * s} viewBox="0 0 60 60"><path d="M6 28 L54 8 L36 54 L28 34 Z" fill="none" stroke="#fff" strokeWidth="6" strokeLinejoin="round" /><path d="M28 34 L54 8" stroke="#fff" strokeWidth="6" /></svg>,
  user: (s = 1) => <svg width={70 * s} height={70 * s} viewBox="0 0 70 70"><circle cx="35" cy="35" r="30" {...sw} strokeWidth={6} /><circle cx="35" cy="28" r="10" {...sw} strokeWidth={6} /><path d="M17 56 C22 42 48 42 53 56" {...sw} strokeWidth={6} /></svg>,
  check: (s = 1) => <svg width={60 * s} height={50 * s} viewBox="0 0 60 50"><path d="M6 26 L22 42 L54 8" {...sw} /></svg>,
  browser: (s = 1) => <svg width={60 * s} height={50 * s} viewBox="0 0 60 50"><rect x="4" y="4" width="52" height="42" rx="6" {...sw} strokeWidth={5} /><path d="M4 16 H56" {...sw} strokeWidth={5} /></svg>,
};
/** TL banknot benzeri değil: sarı jeton (çizgi) */
export const Coin: React.FC<{ s?: number }> = ({ s = 1 }) => <svg width={70 * s} height={70 * s} viewBox="0 0 70 70"><circle cx="35" cy="35" r="29" fill={YEL} stroke={INK} strokeWidth="6" /><text x="35" y="46" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="22" fill={INK}>TL</text></svg>;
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
      <div style={{ display: 'flex', boxSizing: 'border-box', alignItems: 'center', gap: 24, width: 940, padding: '24px 30px', background: '#fff', border: BORDER, borderRadius: 22, boxShadow: HARD }}>
        {Ico.user(1.1)}
        <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 76, color: INK }}>{word.slice(0, n)}{n < word.length && <span style={{ color: RED }}>|</span>}</div>
        <div style={{ marginLeft: 'auto', width: 110, height: 110, borderRadius: 999, background: RED, border: BORDER, display: 'grid', placeItems: 'center', transform: `scale(${t >= send ? 1 + 0.12 * Math.max(0, 1 - (t - send) / 8) : 1})` }}>{Ico.send(1.2)}</div>
      </div>
    </Enter>
    <Enter t={t} at={6} style={{ left: 80, top: 470 }}>
      <div style={{ boxSizing: 'border-box', width: 500, height: 380, padding: 20, background: '#fff', border: BORDER, borderRadius: 20, boxShadow: `10px 10px 0 ${INK}` }}>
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
      <div style={{ boxSizing: 'border-box', width: 380, height: 380, padding: 20, background: '#fff', border: BORDER, borderRadius: 20, boxShadow: `10px 10px 0 ${INK}` }}>
        <div style={{ margin: '20px auto 0', width: 170, height: 220, border: `5px solid ${INK}`, borderRadius: 8, padding: 16 }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ marginTop: 12, height: 8, width: `${90 - i * 12}%`, background: '#C9CEDA', borderRadius: 4 }} />)}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 30, fontFamily: F.m, fontSize: 26, color: C.dim }}>rehber.pdf <span style={{ padding: '2px 12px', background: YEL, border: `4px solid ${INK}`, borderRadius: 8, fontFamily: F.d, fontWeight: 900, color: INK }}>PDF</span></div>
      </div>
    </Enter>
    <Enter t={t} at={14} style={{ left: 640, top: 900 }}><Tag text="GÖNDER" rot={-3} size={40} /></Enter>
    <Enter t={t} at={send} shake style={{ left: 90, top: 1010 }}><div style={{ padding: '22px 44px', background: RED, border: BORDER, borderRadius: 18, boxShadow: `10px 10px 0 ${INK}`, transform: 'rotate(-2deg)', fontFamily: F.d, fontWeight: 900, fontSize: 58, color: '#fff', whiteSpace: 'nowrap' }}>YORUMA “{word}” YAZ</div></Enter>
  </AbsoluteFill>;
};
