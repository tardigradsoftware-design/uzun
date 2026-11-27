import React from 'react';
import { useCurrentFrame } from 'remotion';
import { evolvePath } from '@remotion/paths';
import { progress } from '../../core/timing';
import { EaseName } from '../../core/easing';

/** Draw-on SVG path (stroke reveal) with optional travelling head dot. */
export const DrawPath: React.FC<{ d: string; start?: number; duration?: number; stroke: string; strokeWidth?: number; ease?: EaseName; fill?: string; head?: boolean; dash?: string; opacity?: number; linecap?: 'round' | 'butt' | 'square' }> = ({
  d, start = 0, duration = 30, stroke, strokeWidth = 3, ease = 'cubicInOut', fill = 'none', head = false, dash, opacity = 1, linecap = 'round',
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, start, duration, ease);
  const { strokeDasharray, strokeDashoffset } = evolvePath(Math.max(0.0001, p), d);
  return (
    <g opacity={opacity}>
      <path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap={linecap} strokeLinejoin="round"
        strokeDasharray={dash && p >= 1 ? dash : strokeDasharray} strokeDashoffset={dash && p >= 1 ? 0 : strokeDashoffset} />
      {head && p > 0 && p < 1 && <PathHead d={d} p={p} color={stroke} r={strokeWidth * 2} />}
    </g>
  );
};

import { getPointAtLength, getLength } from '@remotion/paths';
const PathHead: React.FC<{ d: string; p: number; color: string; r: number }> = ({ d, p, color, r }) => {
  const pt = getPointAtLength(d, getLength(d) * p);
  return pt ? <circle cx={pt.x} cy={pt.y} r={r} fill={color} /> : null;
};

/** Point on a path at progress p (for objects travelling along routes). */
export const pointOnPath = (d: string, p: number) => getPointAtLength(d, getLength(d) * Math.max(0, Math.min(1, p)));
