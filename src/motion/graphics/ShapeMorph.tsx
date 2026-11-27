import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
// @ts-expect-error flubber has no types
import { interpolate as flubberInterpolate } from 'flubber';
import { progress } from '../../core/timing';
import { EaseName } from '../../core/easing';

/**
 * Morph through a list of SVG path shapes (flubber handles mismatched point counts).
 * Gotcha (from practice): for unrelated letterforms prefer occlusion/match-cuts over raw point morphs.
 */
export const ShapeMorph: React.FC<{ shapes: string[]; at: number[]; duration?: number; fill: string; stroke?: string; strokeWidth?: number; ease?: EaseName; maxSegmentLength?: number }> = ({
  shapes, at, duration = 20, fill, stroke, strokeWidth = 0, ease = 'expoInOut', maxSegmentLength = 6,
}) => {
  const frame = useCurrentFrame();
  const interps = useMemo(() => shapes.slice(1).map((s, i) => flubberInterpolate(shapes[i], s, { maxSegmentLength })), [shapes.join('|'), maxSegmentLength]);
  let d = shapes[0];
  for (let i = 0; i < interps.length; i++) {
    const p = progress(frame, at[i], duration, ease);
    if (p <= 0) break;
    d = p >= 1 ? shapes[i + 1] : interps[i](p);
    if (p < 1) break;
  }
  return <path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />;
};

/** Helpers to generate common shapes as path strings centred at (cx, cy). */
export const SHAPES = {
  circle: (cx: number, cy: number, r: number) => `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${r * 2} 0 a ${r} ${r} 0 1 0 ${-r * 2} 0 Z`,
  rect: (cx: number, cy: number, w: number, h: number, rr = 0) => {
    const x = cx - w / 2, y = cy - h / 2, r = Math.min(rr, w / 2, h / 2);
    return `M ${x + r} ${y} H ${x + w - r} Q ${x + w} ${y} ${x + w} ${y + r} V ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} H ${x + r} Q ${x} ${y + h} ${x} ${y + h - r} V ${y + r} Q ${x} ${y} ${x + r} ${y} Z`;
  },
  polygon: (cx: number, cy: number, r: number, n: number, rot = -Math.PI / 2) =>
    'M ' + Array.from({ length: n }, (_, i) => { const a = rot + (i / n) * Math.PI * 2; return `${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`; }).join(' L ') + ' Z',
  star: (cx: number, cy: number, r: number, n = 5, inner = 0.45) =>
    'M ' + Array.from({ length: n * 2 }, (_, i) => { const a = -Math.PI / 2 + (i / (n * 2)) * Math.PI * 2; const rr = i % 2 ? r * inner : r; return `${cx + Math.cos(a) * rr} ${cy + Math.sin(a) * rr}`; }).join(' L ') + ' Z',
  blob: (cx: number, cy: number, r: number, seed = 1, wobble = 0.18, n = 8) => {
    let s = seed;
    const rand = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; const rr = r * (1 - wobble + rand() * wobble * 2); return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]; });
    let d = `M ${(pts[0][0] + pts[n - 1][0]) / 2} ${(pts[0][1] + pts[n - 1][1]) / 2}`;
    for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n]; d += ` Q ${p[0]} ${p[1]} ${(p[0] + q[0]) / 2} ${(p[1] + q[1]) / 2}`; }
    return d + ' Z';
  },
};
