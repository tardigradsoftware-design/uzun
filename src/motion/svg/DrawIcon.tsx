/**
 * Lucide icons (ISC license, 1,600+ glyphs) rendered from raw icon nodes so every stroke can
 * "draw on" individually (pathLength=1 trick). Consistent stroke weight across the whole film.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { icons } from 'lucide';
import { progress } from '../../core/timing';
import { springStep } from '../../core/springs';
import { useTheme } from '../../design/theme';

type IconNode = Array<[string, Record<string, string | number>]>;

/** Name lookup accepts "ArrowRight", "arrow-right" or "arrowRight". */
export function getIconNode(name: string): IconNode | null {
  const pascal = name.replace(/(^|[-_ ])(\w)/g, (_, __, c) => c.toUpperCase());
  return ((icons as any)[pascal] ?? (icons as any)[name] ?? null) as IconNode | null;
}

export const DrawIcon: React.FC<{ name: string; size?: number; color?: string; strokeWidth?: number; start?: number; duration?: number; stagger?: number; mode?: 'draw' | 'pop' | 'none'; fill?: string; style?: React.CSSProperties }> = ({
  name, size = 96, color, strokeWidth = 1.75, start = 0, duration = 24, stagger = 4, mode = 'draw', fill = 'none', style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const node = getIconNode(name);
  if (!node) return null;
  const col = color ?? t.palette.ink;
  const pop = mode === 'pop' ? springStep((frame - start) / fps, t.motion.spring) : 1;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={col} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ transform: `scale(${pop})`, overflow: 'visible', ...style }}>
      {node.map(([tag, attrs], i) => {
        const p = mode === 'draw' ? progress(frame, start + i * stagger, duration, 'cubicInOut') : 1;
        const { key: _k, ...rest } = attrs as any;
        return React.createElement(tag, { key: i, ...rest, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - p, opacity: p > 0 ? 1 : 0 });
      })}
    </svg>
  );
};

/** Icon inside a soft badge (used for process steps, lists, feature grids). */
export const IconBadge: React.FC<{ name: string; size?: number; start?: number; color?: string; bg?: string }> = ({ name, size = 120, start = 0, color, bg }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const p = springStep((frame - start) / fps, t.motion.spring);
  return (
    <div style={{ width: size, height: size, borderRadius: size * 0.3, background: bg ?? t.palette.surface, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`, border: `1.5px solid ${t.palette.faint}` }}>
      <DrawIcon name={name} size={size * 0.5} color={color ?? t.palette.accent} start={start + 4} />
    </div>
  );
};
