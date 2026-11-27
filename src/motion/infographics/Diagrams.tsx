/** Process / flow / timeline / comparison diagrams. */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { springStep } from '../../core/springs';
import { progress, clamp } from '../../core/timing';
import { useTheme } from '../../design/theme';
import { alpha } from '../../design/palettes';
import { Connector } from '../graphics/Geometry';

export type FlowNode = { id: string; label: string; x: number; y: number; sub?: string; icon?: React.ReactNode; at?: number };

/** Nodes appear at their `at` frames; edges draw after both ends exist. Active node can be highlighted. */
export const Flowchart: React.FC<{ nodes: FlowNode[]; edges: Array<[string, string]>; width: number; height: number; nodeW?: number; nodeH?: number; activeId?: string }> = ({ nodes, edges, width, height, nodeW, nodeH, activeId }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const w = nodeW ?? t.u(300), h = nodeH ?? t.u(120);
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <div style={{ position: 'relative', width, height }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        {edges.map(([a, b], i) => {
          const A = byId[a], B = byId[b];
          const st = Math.max(A.at ?? 0, B.at ?? 0) - 6;
          const dx = B.x - A.x, dy = B.y - A.y;
          const horiz = Math.abs(dx) > Math.abs(dy);
          const from: [number, number] = horiz ? [A.x + Math.sign(dx) * w / 2, A.y] : [A.x, A.y + Math.sign(dy) * h / 2];
          const to: [number, number] = horiz ? [B.x - Math.sign(dx) * w / 2, B.y] : [B.x, B.y - Math.sign(dy) * h / 2];
          return <Connector key={i} from={from} to={to} start={st} duration={t.f(14)} curve={0.08} color={alpha(t.palette.ink, 0.6)} />;
        })}
      </svg>
      {nodes.map((n) => {
        const p = springStep((frame - (n.at ?? 0)) / fps, t.motion.spring);
        const active = activeId === n.id;
        return (
          <div key={n.id} style={{ position: 'absolute', left: n.x - w / 2, top: n.y - h / 2, width: w, height: h, transform: `scale(${0.85 + 0.15 * p}) translateY(${(1 - p) * 20}px)`, opacity: clamp(p * 2),
            borderRadius: t.layout.radius, background: active ? t.palette.accent : t.palette.surface, color: active ? t.palette.bg : t.palette.ink,
            border: `2px solid ${active ? t.palette.accent : alpha(t.palette.ink, 0.12)}`, display: 'flex', alignItems: 'center', gap: t.u(16), padding: `0 ${t.u(24)}px`,
            boxShadow: `0 ${t.u(20)}px ${t.u(50)}px ${alpha('#000', t.palette.mode === 'dark' ? 0.35 : 0.1)}`, fontFamily: `'${t.type.headline}'` }}>
            {n.icon}
            <div>
              <div style={{ fontSize: t.u(30), fontWeight: 650, lineHeight: 1.1 }}>{n.label}</div>
              {n.sub && <div style={{ fontSize: t.u(20), opacity: 0.7, marginTop: 4, fontFamily: `'${t.type.body}'` }}>{n.sub}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export type TimelineEvent = { label: string; title: string; detail?: string; at: number };

/** Horizontal timeline: axis draws, a playhead travels, events pop as it passes. */
export const Timeline: React.FC<{ events: TimelineEvent[]; width: number; height: number; start?: number; axisFrames?: number }> = ({ events, width, height, start = 0, axisFrames = 30 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const y = height * 0.5;
  const margin = t.u(60);
  const axisP = progress(frame, start, axisFrames, 'cubicInOut');
  const xs = events.map((_, i) => margin + (i / Math.max(1, events.length - 1)) * (width - margin * 2));
  const firsts = events.map((e) => e.at);
  let head = margin;
  for (let i = 0; i < events.length; i++) if (frame >= firsts[i]) head = xs[i];
  const prevIdx = events.findIndex((e, i) => frame < e.at && (i === 0 || frame >= events[i - 1].at));
  if (prevIdx > 0) { const a = events[prevIdx - 1].at, b = events[prevIdx].at; head = xs[prevIdx - 1] + (xs[prevIdx] - xs[prevIdx - 1]) * progress(frame, b - t.f(14), t.f(14), 'cubicInOut') * (frame >= a ? 1 : 0); }
  if (t.vertical) {
    // vertical axis on the left, events stacked top→bottom
    const x0 = t.u(40);
    const ys = events.map((_, i) => margin + (i / Math.max(1, events.length - 1)) * (height - margin * 2));
    let headY = margin;
    events.forEach((e, i) => { if (frame >= e.at) headY = ys[i]; });
    return (
      <div style={{ position: 'relative', width, height, fontFamily: `'${t.type.body}'` }}>
        <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
          <line x1={x0} y1={margin} x2={x0} y2={margin + (height - margin * 2) * axisP} stroke={alpha(t.palette.ink, 0.25)} strokeWidth={3} />
          <line x1={x0} y1={margin} x2={x0} y2={headY} stroke={t.palette.accent} strokeWidth={5} />
        </svg>
        {events.map((e, i) => {
          const pre = progress(frame, start + t.f(6) + i * t.f(3), t.f(12), 'cubicOut');
          const p = springStep((frame - e.at) / fps, t.motion.spring);
          const lit = frame >= e.at;
          return (
            <div key={i} style={{ position: 'absolute', left: x0, top: ys[i], transform: 'translate(-50%, -50%)', display: 'flex', alignItems: 'center' }}>
              <div style={{ width: t.u(30), height: t.u(30), borderRadius: '50%', background: lit ? t.palette.accent : t.palette.bg, border: `3px solid ${lit ? t.palette.accent : alpha(t.palette.ink, 0.35)}`, opacity: lit ? 1 : pre, flex: 'none' }} />
              <div style={{ position: 'absolute', left: t.u(60), top: '50%', transform: `translateY(-50%) translateX(${(1 - (lit ? p : 0)) * 20}px)`, width: width - t.u(120), opacity: lit ? 0.55 + 0.45 * clamp(p * 2) : 0.6 * pre }}>
                <div style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(34), color: lit ? t.palette.accent : t.palette.muted, fontWeight: 600 }}>{e.label}</div>
                <div style={{ fontFamily: `'${t.type.headline}'`, fontSize: t.u(50), color: t.palette.ink, fontWeight: 650, lineHeight: 1.12, opacity: lit ? 1 : 0 }}>{e.title}</div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
  return (
    <div style={{ position: 'relative', width, height, fontFamily: `'${t.type.body}'` }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <line x1={margin} y1={y} x2={margin + (width - margin * 2) * axisP} y2={y} stroke={alpha(t.palette.ink, 0.25)} strokeWidth={3} />
        <line x1={margin} y1={y} x2={head} y2={y} stroke={t.palette.accent} strokeWidth={5} />
      </svg>
      {events.map((e, i) => {
        const pre = progress(frame, start + t.f(6) + i * t.f(3), t.f(12), 'cubicOut'); // structure preview
        const p = springStep((frame - e.at) / fps, t.motion.spring);
        const lit = frame >= e.at;
        const above = i % 2 === 0;
        return (
          <div key={i} style={{ position: 'absolute', left: xs[i], top: y, transform: 'translate(-50%, -50%)' }}>
            <div style={{ width: t.u(26), height: t.u(26), borderRadius: '50%', background: lit ? t.palette.accent : t.palette.bg, border: `3px solid ${lit ? t.palette.accent : alpha(t.palette.ink, 0.35)}`, opacity: lit ? 1 : pre, transform: `scale(${1 + 0.4 * Math.max(0, 1 - Math.abs(frame - e.at) / 10)})` }} />
            <div style={{ position: 'absolute', left: '50%', [above ? 'bottom' : 'top']: t.u(44), transform: `translateX(-50%) translateY(${(1 - (lit ? p : 0)) * (above ? 14 : -14)}px)`, opacity: lit ? 0.55 + 0.45 * clamp(p * 2) : 0.6 * pre, width: t.u(420), textAlign: 'center' } as React.CSSProperties}>
              <div style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(30), color: lit ? t.palette.accent : t.palette.muted, fontWeight: 600 }}>{e.label}</div>
              <div style={{ fontFamily: `'${t.type.headline}'`, fontSize: t.u(42), color: t.palette.ink, fontWeight: 650, lineHeight: 1.15, marginTop: 6, opacity: lit ? 1 : 0 }}>{e.title}</div>
              {e.detail && <div style={{ fontSize: t.u(22), color: t.palette.muted, marginTop: 6, lineHeight: 1.3 }}>{e.detail}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Two-sided comparison with a divider that draws, sides building row by row. */
export const Comparison: React.FC<{ left: { title: string; items: string[]; tone?: 'negative' | 'neutral' | 'positive' }; right: { title: string; items: string[]; tone?: 'negative' | 'neutral' | 'positive' }; width: number; height: number; start?: number; rightStart?: number; rowStagger?: number; vsLabel?: string }> = ({
  left, right, width, height, start = 0, rightStart, rowStagger = 8, vsLabel = 'VS',
}) => {
  const sideStart = (i: number) => (i === 1 && rightStart !== undefined ? rightStart : start + i * 6);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const toneColor = (tone?: string) => (tone === 'negative' ? t.palette.negative : tone === 'positive' ? t.palette.positive : t.palette.ink);
  const div = progress(frame, Math.max(0, start - t.f(10)), t.f(20), 'cubicInOut');
  const col = (side: typeof left, sideIdx: number) => (
    <div style={{ flex: 1, padding: `0 ${t.u(60)}px`, display: 'flex', flexDirection: 'column', gap: t.u(22) }}>
      {(() => { const p = springStep((frame - sideStart(sideIdx)) / fps, t.motion.spring); return (
        <div style={{ fontFamily: `'${t.type.display}'`, fontSize: t.u(96), fontWeight: t.type.displayWeight, color: toneColor(side.tone), transform: `translateY(${(1 - p) * 30}px)`, opacity: clamp(p * 2), letterSpacing: `${t.type.displayTracking}em` }}>{side.title}</div>); })()}
      {side.items.map((it, i) => {
        const p = springStep((frame - sideStart(sideIdx) - t.f(12) - i * rowStagger) / fps, t.motion.spring);
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: t.u(16), fontFamily: `'${t.type.body}'`, fontSize: t.u(40), lineHeight: 1.3, color: t.palette.ink, transform: `translateX(${(1 - p) * (sideIdx ? 40 : -40)}px)`, opacity: clamp(p * 2) }}>
            <span style={{ width: t.u(12), height: t.u(12), borderRadius: '50%', background: toneColor(side.tone), flex: 'none' }} />{it}
          </div>
        );
      })}
    </div>
  );
  return (
    <div style={{ position: 'relative', width, height, display: 'flex', alignItems: 'center' }}>
      {col(left, 0)}
      <div style={{ position: 'absolute', left: width / 2 - 1, top: height * (0.5 - div / 2), width: 2, height: height * div, background: alpha(t.palette.ink, 0.25) }} />
      <div style={{ position: 'absolute', left: width / 2, top: height / 2, transform: `translate(-50%,-50%) scale(${springStep((frame - start - t.f(10)) / fps, t.motion.spring)})`, background: t.palette.bg, padding: t.u(14), fontFamily: `'${t.type.mono}'`, fontSize: t.u(26), color: t.palette.muted }}>{vsLabel}</div>
      {col(right, 1)}
    </div>
  );
};

/** Before/after with a wiping divider handle. */
export const BeforeAfter: React.FC<{ before: React.ReactNode; after: React.ReactNode; width: number; height: number; start?: number; duration?: number; labels?: [string, string] }> = ({ before, after, width, height, start = 0, duration = 40, labels = ['ÖNCE', 'SONRA'] }) => {
  const frame = useCurrentFrame();
  const t = useTheme();
  const p = progress(frame, start, duration, 'cubicInOut');
  const x = width * (1 - p);
  const lab = (s: string, side: 'l' | 'r') => <div style={{ position: 'absolute', top: t.u(20), [side === 'l' ? 'left' : 'right']: t.u(20), fontFamily: `'${t.type.mono}'`, fontSize: t.u(22), letterSpacing: '0.12em', color: t.palette.ink, background: alpha(t.palette.bg, 0.7), padding: `${t.u(6)}px ${t.u(12)}px`, borderRadius: 6 } as React.CSSProperties}>{s}</div>;
  return (
    <div style={{ position: 'relative', width, height, overflow: 'hidden', borderRadius: t.layout.radius }}>
      <div style={{ position: 'absolute', inset: 0 }}>{before}{lab(labels[0], 'l')}</div>
      <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 0 0 ${x}px)` }}>{after}{lab(labels[1], 'r')}</div>
      <div style={{ position: 'absolute', left: x - 2, top: 0, width: 4, height, background: t.palette.accent }} />
      <div style={{ position: 'absolute', left: x, top: height / 2, width: t.u(54), height: t.u(54), transform: 'translate(-50%,-50%)', borderRadius: '50%', background: t.palette.accent, boxShadow: `0 0 0 6px ${alpha(t.palette.accent, 0.25)}` }} />
    </div>
  );
};

/** Data card: big number, label, delta pill. */
export const StatCard: React.FC<{ value: React.ReactNode; label: string; delta?: string; deltaTone?: 'positive' | 'negative'; start?: number; width?: number }> = ({ value, label, delta, deltaTone = 'positive', start = 0, width }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const p = springStep((frame - start) / fps, t.motion.spring);
  return (
    <div style={{ width, padding: t.u(40), borderRadius: t.layout.radius, background: t.palette.surface, border: `1.5px solid ${alpha(t.palette.ink, 0.08)}`, transform: `translateY(${(1 - p) * 40}px)`, opacity: clamp(p * 2), boxShadow: `0 ${t.u(30)}px ${t.u(60)}px ${alpha('#000', t.palette.mode === 'dark' ? 0.4 : 0.08)}` }}>
      <div style={{ fontFamily: `'${t.type.display}'`, fontSize: t.u(110), fontWeight: t.type.displayWeight, color: t.palette.ink, letterSpacing: `${t.type.displayTracking}em`, lineHeight: 1 }}>{value}</div>
      <div style={{ fontFamily: `'${t.type.body}'`, fontSize: t.u(28), color: t.palette.muted, marginTop: t.u(14) }}>{label}</div>
      {delta && <div style={{ display: 'inline-block', marginTop: t.u(18), padding: `${t.u(6)}px ${t.u(14)}px`, borderRadius: 999, background: alpha(deltaTone === 'positive' ? t.palette.positive : t.palette.negative, 0.15), color: deltaTone === 'positive' ? t.palette.positive : t.palette.negative, fontFamily: `'${t.type.mono}'`, fontSize: t.u(24), fontWeight: 600 }}>{delta}</div>}
    </div>
  );
};
