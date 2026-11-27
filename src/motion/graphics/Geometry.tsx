/** Geometric motion primitives: pulsing rings, orbits, halftone fields, connector lines, bracket frames. */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { progress, clamp } from '../../core/timing';
import { springStep } from '../../core/springs';
import { useTheme } from '../../design/theme';

export const PulseRings: React.FC<{ cx: number; cy: number; color?: string; count?: number; period?: number; maxR?: number; start?: number; strokeWidth?: number }> = ({ cx, cy, color, count = 3, period = 60, maxR = 300, start = 0, strokeWidth = 2 }) => {
  const frame = useCurrentFrame();
  const t = useTheme();
  const c = color ?? t.palette.accent;
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const local = frame - start - (i * period) / count;
        if (local < 0) return null;
        const ph = (local % period) / period;
        return <circle key={i} cx={cx} cy={cy} r={ph * maxR} fill="none" stroke={c} strokeWidth={strokeWidth} opacity={(1 - ph) * 0.8} />;
      })}
    </g>
  );
};

export const Orbit: React.FC<{ cx: number; cy: number; rx: number; ry?: number; items: React.ReactNode[]; speed?: number; phase?: number; tilt?: number }> = ({ cx, cy, rx, ry, items, speed = 0.15, phase = 0, tilt = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a0 = (frame / fps) * speed * Math.PI * 2 + phase;
  return (
    <AbsoluteFill>
      {items.map((it, i) => {
        const a = a0 + (i / items.length) * Math.PI * 2;
        const x = cx + Math.cos(a) * rx;
        const y = cy + Math.sin(a) * (ry ?? rx) * Math.cos((tilt * Math.PI) / 180 || 0);
        const depth = (Math.sin(a) + 1) / 2;
        return <div key={i} style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${0.75 + depth * 0.35})`, opacity: 0.45 + depth * 0.55, zIndex: Math.round(depth * 100) }}>{it}</div>;
      })}
    </AbsoluteFill>
  );
};

/** Halftone dot field whose dot size responds to a moving focus point (radial falloff). */
export const HalftoneField: React.FC<{ cols?: number; rows?: number; color?: string; focus?: [number, number]; radius?: number; grow?: number; width: number; height: number }> = ({ cols = 48, rows = 27, color, focus = [0.5, 0.5], radius = 0.45, grow = 1, width, height }) => {
  const t = useTheme();
  const cw = width / cols, ch = height / rows;
  const dots: React.ReactNode[] = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = (i + 0.5) * cw, y = (j + 0.5) * ch;
    const d = Math.hypot(x / width - focus[0], (y / height - focus[1]) * (height / width));
    const k = clamp(1 - d / radius) * grow;
    if (k <= 0.01) continue;
    dots.push(<circle key={`${i}-${j}`} cx={x} cy={y} r={(Math.min(cw, ch) / 2) * k} fill={color ?? t.palette.accent} />);
  }
  return <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>{dots}</svg>;
};

/** Corner brackets that frame a region (viewfinder / focus device). */
export const Brackets: React.FC<{ x: number; y: number; w: number; h: number; len?: number; color?: string; start?: number; strokeWidth?: number }> = ({ x, y, w, h, len = 40, color, start = 0, strokeWidth = 3 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const p = springStep((frame - start) / fps, t.motion.spring);
  const c = color ?? t.palette.accent;
  const off = (1 - p) * 40;
  const corners = [[x - off, y - off, 1, 1], [x + w + off, y - off, -1, 1], [x - off, y + h + off, 1, -1], [x + w + off, y + h + off, -1, -1]];
  return (
    <g opacity={clamp(p * 2)}>
      {corners.map(([cx, cy, sx, sy], i) => <path key={i} d={`M ${cx} ${cy + sy * len} V ${cy} H ${cx + sx * len}`} fill="none" stroke={c} strokeWidth={strokeWidth} />)}
    </g>
  );
};

/** Animated connector between two points with a travelling pulse (flowcharts / networks). */
export const Connector: React.FC<{ from: [number, number]; to: [number, number]; start?: number; duration?: number; color?: string; curve?: number; pulse?: boolean; strokeWidth?: number; arrow?: boolean }> = ({ from, to, start = 0, duration = 20, color, curve = 0.25, pulse = true, strokeWidth = 2.5, arrow = true }) => {
  const frame = useCurrentFrame();
  const t = useTheme();
  const c = color ?? t.palette.accent;
  const p = progress(frame, start, duration, 'cubicInOut');
  const mx = (from[0] + to[0]) / 2 - (to[1] - from[1]) * curve;
  const my = (from[1] + to[1]) / 2 + (to[0] - from[0]) * curve;
  const d = `M ${from[0]} ${from[1]} Q ${mx} ${my} ${to[0]} ${to[1]}`;
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]) * 1.2;
  const ph = ((frame - start - duration) % 45) / 45;
  const bez = (u: number) => [(1 - u) ** 2 * from[0] + 2 * (1 - u) * u * mx + u * u * to[0], (1 - u) ** 2 * from[1] + 2 * (1 - u) * u * my + u * u * to[1]];
  const [px, py] = bez(Math.max(0, ph));
  const [ax, ay] = bez(0.98);
  const ang = Math.atan2(to[1] - ay, to[0] - ax);
  return (
    <g>
      <path d={d} fill="none" stroke={c} strokeWidth={strokeWidth} strokeDasharray={len} strokeDashoffset={len * (1 - p)} strokeLinecap="round" opacity={0.85} />
      {arrow && p > 0.95 && <path d={`M ${to[0]} ${to[1]} l ${-14 * Math.cos(ang - 0.45)} ${-14 * Math.sin(ang - 0.45)} M ${to[0]} ${to[1]} l ${-14 * Math.cos(ang + 0.45)} ${-14 * Math.sin(ang + 0.45)}`} stroke={c} strokeWidth={strokeWidth} strokeLinecap="round" />}
      {pulse && p >= 1 && <circle cx={px} cy={py} r={strokeWidth * 2.2} fill={c} opacity={0.9} />}
    </g>
  );
};
