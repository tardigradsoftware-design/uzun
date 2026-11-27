/**
 * Original procedural vector illustrations (no external assets).
 * Built from primitives so they inherit the palette and animate natively.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { springStep } from '../../core/springs';
import { progress } from '../../core/timing';
import { useTheme } from '../../design/theme';
import { alpha } from '../../design/palettes';
import { rng } from '../../core/random';

/** Abstract human figure (head + shoulders), used for people/crowd metaphors. */
export const Person: React.FC<{ x: number; y: number; s?: number; color?: string; at?: number }> = ({ x, y, s = 1, color, at = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const p = springStep((frame - at) / fps, t.motion.spring);
  const c = color ?? t.palette.ink;
  return (
    <g transform={`translate(${x},${y + (1 - p) * 30}) scale(${s})`} opacity={Math.min(1, p * 2)}>
      <circle cx={0} cy={-58} r={20} fill={c} />
      <path d="M -38 0 Q -38 -30 0 -32 Q 38 -30 38 0 Z" fill={c} />
    </g>
  );
};

/** Crowd of people: `highlight` count lit in accent (statistics about people). */
export const Crowd: React.FC<{ cols: number; rows: number; width: number; height: number; highlight?: number; at?: number; seed?: number }> = ({ cols, rows, width, height, highlight = 0, at = 0, seed = 2 }) => {
  const t = useTheme();
  const r = rng(seed);
  const order = Array.from({ length: cols * rows }, (_, i) => ({ i, k: r() })).sort((a, b) => a.k - b.k).map((o) => o.i);
  const lit = new Set(order.slice(0, highlight));
  const cw = width / cols, ch = height / rows;
  return (
    <svg width={width} height={height} style={{ overflow: 'visible' }}>
      {Array.from({ length: cols * rows }, (_, i) => (
        <Person key={i} x={(i % cols + 0.5) * cw} y={(Math.floor(i / cols) + 0.85) * ch} s={Math.min(cw, ch) / 110} at={at + (i % cols) * 0.8 + Math.floor(i / cols) * 1.5} color={lit.has(i) ? t.palette.accent : alpha(t.palette.ink, 0.22)} />
      ))}
    </svg>
  );
};

/** Isometric block (buildings / stacks / growth metaphors). */
export const IsoBlock: React.FC<{ x: number; y: number; w: number; d: number; h: number; color: string; at?: number }> = ({ x, y, w, d, h, color, at = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const p = springStep((frame - at) / fps, t.motion.spring);
  const H = h * p;
  const cos = Math.cos(Math.PI / 6), sin = Math.sin(Math.PI / 6);
  const A = [x, y], B = [x + w * cos, y + w * sin], C = [x + w * cos - d * cos, y + w * sin + d * sin], D = [x - d * cos, y + d * sin];
  const up = (p2: number[]) => [p2[0], p2[1] - H];
  const pts = (arr: number[][]) => arr.map((q) => q.join(',')).join(' ');
  return (
    <g>
      <polygon points={pts([D, C, up(C), up(D)])} fill={color} style={{ filter: 'brightness(0.75)' }} />
      <polygon points={pts([C, B, up(B), up(C)])} fill={color} style={{ filter: 'brightness(0.9)' }} />
      <polygon points={pts([up(A), up(B), up(C), up(D)])} fill={color} style={{ filter: 'brightness(1.15)' }} />
    </g>
  );
};

/** Document / card stack (information, reports, paperwork). */
export const DocStack: React.FC<{ x: number; y: number; w?: number; h?: number; count?: number; at?: number }> = ({ x, y, w = 220, h = 280, count = 3, at = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const p = springStep((frame - at - i * 4) / fps, t.motion.spring);
        const k = count - 1 - i;
        return (
          <g key={i} transform={`translate(${x + k * 14},${y - k * 14 + (1 - p) * 60}) rotate(${(k - 1) * 3 * p})`} opacity={Math.min(1, p * 2)}>
            <rect width={w} height={h} rx={14} fill={t.palette.surface} stroke={alpha(t.palette.ink, 0.12)} strokeWidth={2} />
            {[0, 1, 2, 3, 4].map((l) => <rect key={l} x={24} y={36 + l * 34} width={(w - 48) * (l === 0 ? 0.6 : l === 4 ? 0.4 : 0.9) * progress(frame, at + 8 + i * 4 + l * 2, 12)} height={l === 0 ? 14 : 9} rx={4} fill={l === 0 ? t.palette.accent : alpha(t.palette.ink, 0.18)} />)}
          </g>
        );
      })}
    </g>
  );
};

/** Gear (process / mechanism metaphors); rotates continuously. */
export const Gear: React.FC<{ cx: number; cy: number; r: number; teeth?: number; color?: string; speed?: number; phase?: number }> = ({ cx, cy, r, teeth = 10, color, speed = 20, phase = 0 }) => {
  const frame = useCurrentFrame();
  const t = useTheme();
  const pts: string[] = [];
  for (let i = 0; i < teeth * 4; i++) {
    const a = (i / (teeth * 4)) * Math.PI * 2;
    const rr = i % 4 === 0 || i % 4 === 1 ? r : r * 0.82;
    pts.push(`${Math.cos(a) * rr},${Math.sin(a) * rr}`);
  }
  return (
    <g transform={`translate(${cx},${cy}) rotate(${(frame * speed) / 30 + phase})`}>
      <polygon points={pts.join(' ')} fill={color ?? t.palette.accent} />
      <circle r={r * 0.32} fill={t.palette.bg} />
    </g>
  );
};
