import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { stackedSpring } from '../../core/springs';
import { useTheme } from '../../design/theme';

/** Slot-machine word rotator: words[i] becomes active at changeFrames[i]. */
export const RotatingWords: React.FC<{ words: string[]; changeFrames: number[]; style?: React.CSSProperties; color?: string }> = ({ words, changeFrames, style, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const keys = changeFrames.map((f, i) => ({ frame: f, value: i }));
  const pos = stackedSpring(frame, fps, [{ frame: 0, value: 0 }, ...keys.slice(1)], theme.motion.spring);
  return (
    <span style={{ display: 'inline-block', position: 'relative', overflow: 'hidden', height: '1.15em', verticalAlign: 'bottom', ...style }}>
      <span style={{ display: 'flex', flexDirection: 'column', transform: `translateY(${-pos * 1.15}em)` }}>
        {words.map((w, i) => {
          const d = Math.abs(pos - i);
          return <span key={i} style={{ height: '1.15em', lineHeight: '1.15em', color: color ?? theme.palette.accent, opacity: 1 - Math.min(1, d) * 0.85, filter: `blur(${Math.min(1, d) * 6}px)` }}>{w}</span>;
        })}
      </span>
    </span>
  );
};
