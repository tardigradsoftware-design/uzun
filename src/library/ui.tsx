/** Ortak UI yardımcıları: başlık, kart, akış, ikon, enerji katmanı. */
import React from 'react';
import { C, F, R, SHADOW, alpha } from '../themes/brand';
import { useTick, TICK, SPRING } from '../animations/motion';
import { springStep } from '../core/springs';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';
import { BrowserSimulation, GovernmentPortalSimulation } from '../components/Interface';

export const fadeIn = (t: number, at: number, d = 8) => clamp((t - at) / d);
export const fadeOut = (t: number, at: number, d = 8) => 1 - clamp((t - at) / d);
export const sp = (t: number, at: number, cfg = SPRING.ui) => springStep((t - at) / TICK, cfg);

/** Kinetic headline: words rise in one by one starting at `at`. `mark` words get a highlighter. */
export const Headline: React.FC<{ text: string; at: number; size?: number; mark?: string[]; color?: string; align?: 'left' | 'center'; each?: number; maxWidth?: number; style?: React.CSSProperties }> = ({ text, at, size = 72, mark = [], color = C.ink, align = 'left', each = 2.5, maxWidth = 1500, style }) => {
  const t = useTick();
  const words = text.split(' ');
  return (
    <div style={{ fontFamily: F.head, fontSize: size, fontWeight: 800, letterSpacing: '-0.028em', lineHeight: 1.1, color, textAlign: align, maxWidth, ...style }}>
      {words.map((w, i) => {
        const a = at + i * each; const p = sp(t, a);
        const m = mark.some((k) => w.toLocaleLowerCase('tr-TR').startsWith(k.toLocaleLowerCase('tr-TR')));
        const mp = EASE.cubicOut(clamp((t - a - 6) / 12));
        return (
          <span key={i} style={{ display: 'inline-block', marginRight: '0.24em', opacity: fadeIn(t, a, 6), transform: `translateY(${(1 - p) * 0.45 * size}px)`, position: 'relative' }}>
            {m && <span style={{ position: 'absolute', left: '-0.08em', right: `${(1 - mp) * 100}%`, bottom: '0.06em', height: '0.38em', background: alpha(C.blue, 0.2), borderRadius: 6 }} />}
            <span style={{ position: 'relative', color: m ? C.blueInk : undefined }}>{w}</span>
          </span>
        );
      })}
    </div>
  );
};

export const Kicker: React.FC<{ text: string; at: number; color?: string }> = ({ text, at, color = C.blue }) => {
  const t = useTick();
  return <div style={{ fontFamily: F.ui, fontWeight: 800, fontSize: 22, letterSpacing: '0.14em', color, opacity: fadeIn(t, at), textTransform: 'uppercase' }}>{text}</div>;
};

/** Icon tile (simple stroke icons drawn in SVG). */
export type IconName = 'shield' | 'piggy' | 'bank' | 'card' | 'clock' | 'calendar' | 'search' | 'doc' | 'phone' | 'user' | 'building' | 'post' | 'check' | 'question' | 'bell' | 'camera' | 'id' | 'arrow' | 'lock' | 'alert' | 'car' | 'plane' | 'home' | 'key' | 'cart' | 'gavel' | 'heart' | 'wifi' | 'receipt' | 'msg' | 'scale' | 'money' | 'mic' | 'refund' | 'x' | 'tag' | 'hospital' | 'chart';
export const Icon: React.FC<{ name: IconName; size?: number; color?: string; stroke?: number }> = ({ name, size = 40, color = C.ink, stroke = 2 }) => {
  const P: Record<IconName, React.ReactNode> = {
    shield: <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />,
    piggy: <><path d="M5 11a7 6 0 0 1 13-2h2v4l-2 1-1 3h-3v-2h-4v2H7l-1-3a5 5 0 0 1-1-3z" /><circle cx="15" cy="10" r=".6" /></>,
    bank: <><path d="M3 10l9-6 9 6" /><path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18" /></>,
    card: <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18M7 15h4" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    doc: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M8 13h8M8 17h5" /></>,
    phone: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    building: <><rect x="5" y="3" width="14" height="18" rx="1" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" /></>,
    post: <><rect x="3" y="6" width="18" height="13" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    check: <path d="M5 12l5 5 9-10" />,
    question: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01" /></>,
    bell: <><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" /><path d="M10 20a2 2 0 0 0 4 0" /></>,
    camera: <><rect x="3" y="7" width="18" height="13" rx="2" /><circle cx="12" cy="13" r="4" /><path d="M8 7l2-3h4l2 3" /></>,
    id: <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2.2" /><path d="M6 16a3 3 0 0 1 6 0M14 10h4M14 14h3" /></>,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    lock: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
    alert: <><path d="M12 3 2 21h20z" /><path d="M12 10v5M12 18h.01" /></>,
    car: <><path d="M5 16l1.5-5h11L19 16" /><rect x="3" y="16" width="18" height="4" rx="1" /><circle cx="7.5" cy="20" r="1.2" /><circle cx="16.5" cy="20" r="1.2" /></>,
    plane: <path d="M2 14l8-2 4-8 2 1-2 7 6 2 1 2-7-1-3 5-2-1 1-4-8-1z" />,
    home: <><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></>,
    key: <><circle cx="8" cy="15" r="4" /><path d="m11 12 9-9M17 6l3 3M15 8l2 2" /></>,
    cart: <><path d="M3 4h2l2.5 11h11L21 7H6.2" /><circle cx="9" cy="19" r="1.4" /><circle cx="17" cy="19" r="1.4" /></>,
    gavel: <><path d="m14 4 6 6M11 7l6 6M12.5 5.5l6 6-3 3-6-6z" /><path d="M9.5 11.5 3 18l3 3 6.5-6.5M3 21h9" /></>,
    heart: <path d="M12 20s-7-4.5-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.5-9 9-9 9z" />,
    wifi: <><path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0" /><path d="M12 19.5h.01" /></>,
    receipt: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
    msg: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9h8M8 12h5" /></>,
    scale: <><path d="M12 3v18M5 21h14M6 7h12" /><path d="M6 7 3 13a3 3 0 0 0 6 0zM18 7l-3 6a3 3 0 0 0 6 0z" /></>,
    money: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="3" /><path d="M6 9v6M18 9v6" /></>,
    mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>,
    refund: <><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v4h4" /><path d="M12 7v10M9.5 9.5a2.5 2 0 0 1 5 0c0 2.5-5 1.5-5 4a2.5 2 0 0 0 5 0" /></>,
    x: <path d="M6 6l12 12M18 6 6 18" />,
    tag: <><path d="M3 12V3h9l9 9-9 9z" /><circle cx="7.5" cy="7.5" r="1.3" /></>,
    hospital: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M12 8v6M9 11h6" /></>,
    chart: <><path d="M4 20V4M4 20h16" /><path d="M8 16l4-5 3 3 5-7" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">{P[name]}</svg>;
};

export const Tile: React.FC<{ icon: IconName; color: string; size?: number }> = ({ icon, color, size = 84 }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.28, background: alpha(color, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={icon} size={size * 0.52} color={color} stroke={2.1} /></div>
);

/** Card with icon, title, subtitle; pops in at `at`. */
export const InfoCard: React.FC<{ icon: IconName; color: string; title: string; sub?: React.ReactNode; at: number; width?: number; style?: React.CSSProperties; dim?: number; children?: React.ReactNode }> = ({ icon, color, title, sub, at, width = 480, style, dim = 0, children }) => {
  const t = useTick(); const p = sp(t, at, SPRING.pop);
  return (
    <div style={{ width, padding: 30, borderRadius: R.lg, background: C.white, boxShadow: SHADOW.float, fontFamily: F.ui, opacity: fadeIn(t, at, 6) * (1 - dim * 0.55), transform: `translateY(${(1 - p) * 40}px) scale(${0.94 + 0.06 * p})`, filter: dim ? `grayscale(${dim})` : undefined, ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <Tile icon={icon} color={color} />
        <div><div style={{ fontSize: 30, fontWeight: 800, color: C.ink, lineHeight: 1.15 }}>{title}</div>{sub && <div style={{ marginTop: 6, fontSize: 21, color: C.muted, lineHeight: 1.35 }}>{sub}</div>}</div>
      </div>
      {children}
    </div>
  );
};

/** Process node chain with arrows (FlowMerge / akış). */
export const Flow: React.FC<{ nodes: Array<{ icon: IconName; color: string; title: string; sub?: string; at: number }>; width: number; nodeW?: number }> = ({ nodes, width, nodeW = 400 }) => {
  const t = useTick();
  const gap = (width - nodes.length * nodeW) / Math.max(1, nodes.length - 1);
  return (
    <div style={{ position: 'relative', width, display: 'flex', alignItems: 'stretch', gap }}>
      {nodes.map((n, i) => (
        <React.Fragment key={i}>
          <InfoCard icon={n.icon} color={n.color} title={n.title} sub={n.sub} at={n.at} width={nodeW} style={{ padding: 26 }} />
          {i < nodes.length - 1 && (
            <div style={{ position: 'absolute', left: (i + 1) * nodeW + i * gap + 4, top: '50%', width: gap - 8, height: 6, marginTop: -3, borderRadius: 3, background: C.line }}>
              <div style={{ height: '100%', borderRadius: 3, background: nodes[i + 1].color, width: `${EASE.cubicOut(clamp((t - nodes[i + 1].at + 8) / 10)) * 100}%` }} />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

/** e-Devlet stage: centred browser with the portal shell (always labelled representative). */
export const EDevlet: React.FC<{ width?: number; height?: number; x?: number; y?: number; url?: string; breadcrumb?: string; children: React.ReactNode; at?: number }> = ({ width = 1600, height = 780, x, y, url = 'www.turkiye.gov.tr', breadcrumb, children, at = -100 }) => {
  const t = useTick(); const p = sp(t, at, SPRING.soft);
  return (
    <div style={{ position: 'absolute', left: x ?? (1920 - width) / 2, top: y ?? 130, opacity: fadeIn(t, at, 6), transform: `translateY(${(1 - p) * 40}px)` }}>
      <BrowserSimulation width={width} height={height} url={url}>
        <GovernmentPortalSimulation name="e-Devlet Kapısı" breadcrumb={breadcrumb} user="A*** S****">{children}</GovernmentPortalSimulation>
      </BrowserSimulation>
    </div>
  );
};

export const Note: React.FC<{ text: string; at: number; style?: React.CSSProperties }> = ({ text, at, style }) => {
  const t = useTick();
  return <div style={{ fontFamily: F.ui, fontSize: 18, fontWeight: 600, color: C.muted, opacity: fadeIn(t, at), ...style }}>{text}</div>;
};

export const IBAN_MASKED = 'TR•• •••• •••• •••• •••• •••• 00';

/** Panel dışı sahneler için enerji katmanı: vurgu anlarında sarsıntı + zoom punch + flaş + vuruş sesi + yavaş kamera itişi. */
import { AbsoluteFill } from 'remotion';
import { Flash, Particles, punchAt, shakeAt } from '../components/Fx';
import { Sfx } from '../components/System';
export const Energy: React.FC<{ hits: number[]; flash?: number[]; amp?: number; particles?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ hits, flash = [], amp = 14, particles, style, children }) => {
  const t = useTick(); const s = shakeAt(t, hits, amp); const auto = Array.from({ length: 12 }, (_, i) => 40 + i * 48); const z = punchAt(t, hits, 0.04) * punchAt(t, auto, 0.012) * (1 + (t / TICK) * 0.012); const dx = Math.sin(t / 45) * 6;
  return (
    <AbsoluteFill>
      {particles && <Particles n={35} seed={particles} color={C.blue} speed={1.6} />}
      <AbsoluteFill style={{ transform: `translate(${s.x + dx}px, ${s.y}px) rotate(${s.r}deg) scale(${z})`, ...style }}>{children}</AbsoluteFill>
      <Flash at={flash} max={0.55} />
      {hits.map((h, i) => <Sfx key={i} at={h} name="impact" volume={0.28} />)}
    </AbsoluteFill>
  );
};
