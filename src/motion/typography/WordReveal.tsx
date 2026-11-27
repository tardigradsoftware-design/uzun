import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { springStep, SpringConfig } from '../../core/springs';
import { clamp, progress } from '../../core/timing';
import { useTheme } from '../../design/theme';
import { words as splitWords } from './split';

export type WordRevealMode = 'rise' | 'blur' | 'mask' | 'fade' | 'slam' | 'scale' | 'drop' | 'skew';

export type WordRevealProps = {
  text: string;
  /** frame (relative to parent Sequence) at which the first word starts */
  start?: number;
  /** per-word start frames (e.g. from narration word timings). Overrides start/stagger. */
  wordStarts?: number[];
  stagger?: number;
  mode?: WordRevealMode;
  spring?: SpringConfig;
  /** indices of words to emphasize (accent color + weight) */
  emphasis?: number[];
  emphasisColor?: string;
  /** exit: frame at which words start leaving (staggered) */
  exitAt?: number;
  style?: React.CSSProperties;
  wordStyle?: React.CSSProperties;
  align?: 'left' | 'center' | 'right';
  /** distance in px for rise/drop */
  distance?: number;
};

export const WordReveal: React.FC<WordRevealProps> = ({
  text, start = 0, wordStarts, stagger, mode = 'rise', spring, emphasis = [], emphasisColor, exitAt, style, wordStyle, align = 'left', distance,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const ws = splitWords(text);
  const st = stagger ?? theme.f(theme.motion.wordStagger);
  const cfg = spring ?? theme.motion.spring;
  const dist = distance ?? theme.u(mode === 'slam' ? 120 : 48);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start', columnGap: '0.26em', rowGap: '0.05em', ...style }}>
      {ws.map((w, i) => {
        const s0 = wordStarts?.[i] ?? start + i * st;
        const t = (frame - s0) / fps;
        const p = springStep(t, cfg);
        const lin = clamp((frame - s0) / theme.f(10));
        let out = 0;
        if (exitAt !== undefined) out = progress(frame, exitAt + i * Math.max(1, st * 0.5), theme.f(12), theme.motion.exitEase);
        const isEm = emphasis.includes(i);
        let transform = '';
        let opacity = lin * (1 - out);
        let filter = '';
        switch (mode) {
          case 'rise': transform = `translateY(${(1 - p) * dist - out * dist * 0.5}px)`; break;
          case 'drop': transform = `translateY(${-(1 - p) * dist}px)`; break;
          case 'blur': filter = `blur(${(1 - lin) * 14 + out * 10}px)`; transform = `scale(${1.08 - 0.08 * p})`; break;
          case 'mask': transform = `translateY(${(1 - p) * 105 - out * 105}%)`; opacity = 1; break;
          case 'fade': break;
          case 'slam': transform = `translateY(${(1 - p) * dist}px) scale(${1 + (1 - p) * 0.35})`; filter = `blur(${Math.max(0, 1 - p) * 8}px)`; break;
          case 'scale': transform = `scale(${0.6 + 0.4 * p})`; break;
          case 'skew': transform = `translateX(${(1 - p) * dist}px) skewX(${(1 - p) * -18}deg)`; break;
        }
        const inner = (
          <span style={{ display: 'inline-block', transform, opacity, filter, willChange: 'transform', color: isEm ? emphasisColor ?? theme.palette.accent : undefined, ...wordStyle }}>
            {w}
          </span>
        );
        return mode === 'mask' ? (
          <span key={i} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: '0.08em', marginBottom: '-0.08em', verticalAlign: 'top' }}>{inner}</span>
        ) : (
          <React.Fragment key={i}>{inner}</React.Fragment>
        );
      })}
    </div>
  );
};
