import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { springStep } from '../../core/springs';
import { progress } from '../../core/timing';
import { useTheme } from '../../design/theme';

/** Lines slide up from behind an invisible mask (editorial headline reveal). */
export const MaskLines: React.FC<{
  lines: React.ReactNode[];
  start?: number;
  stagger?: number;
  exitAt?: number;
  direction?: 'up' | 'down';
  lineStyle?: React.CSSProperties;
  style?: React.CSSProperties;
}> = ({ lines, start = 0, stagger, exitAt, direction = 'up', lineStyle, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const st = stagger ?? theme.f(5);
  const sign = direction === 'up' ? 1 : -1;
  return (
    <div style={style}>
      {lines.map((l, i) => {
        const p = springStep((frame - start - i * st) / fps, theme.motion.spring);
        const out = exitAt !== undefined ? progress(frame, exitAt + i * Math.round(st / 2), theme.f(14), theme.motion.exitEase) : 0;
        return (
          <div key={i} style={{ overflow: 'hidden', paddingBottom: '0.1em', marginBottom: '-0.1em' }}>
            <div style={{ transform: `translateY(${sign * ((1 - p) * 110 - out * 110)}%)`, ...lineStyle }}>{l}</div>
          </div>
        );
      })}
    </div>
  );
};
