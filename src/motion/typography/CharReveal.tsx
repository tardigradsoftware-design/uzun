import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { springStep, SpringConfig } from '../../core/springs';
import { clamp } from '../../core/timing';
import { shuffle } from '../../core/random';
import { useTheme } from '../../design/theme';
import { graphemes } from './split';

export type CharRevealProps = {
  text: string;
  start?: number;
  stagger?: number;
  order?: 'forward' | 'reverse' | 'center' | 'random';
  mode?: 'rise' | 'flip' | 'blur' | 'scale' | 'track';
  spring?: SpringConfig;
  seed?: number;
  style?: React.CSSProperties;
  charStyle?: (i: number) => React.CSSProperties | undefined;
};

/** Per-glyph spring animation (y / rotation / blur / tracking). Wraps between words, never inside them. */
export const CharReveal: React.FC<CharRevealProps> = ({ text, start = 0, stagger, order = 'forward', mode = 'rise', spring, seed = 7, style, charStyle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const chars = graphemes(text);
  const n = chars.length;
  const st = stagger ?? theme.f(theme.motion.charStagger);
  const ranks = order === 'random' ? shuffle(chars.map((_, i) => i), seed) : null;
  const groups: number[][] = [[]];
  chars.forEach((c, i) => { if (c === ' ') groups.push([]); else groups[groups.length - 1].push(i); });

  const renderChar = (i: number) => {
    let rank = i;
    if (order === 'reverse') rank = n - 1 - i;
    if (order === 'center') rank = Math.abs(i - (n - 1) / 2);
    if (ranks) rank = ranks.indexOf(i);
    const s0 = start + rank * st;
    const p = springStep((frame - s0) / fps, spring ?? theme.motion.spring);
    const o = clamp((frame - s0) / theme.f(6));
    let transform = '';
    let filter = '';
    let letterSpacing: string | undefined;
    switch (mode) {
      case 'rise': transform = `translateY(${(1 - p) * 0.9}em)`; break;
      case 'flip': transform = `perspective(600px) rotateX(${(1 - p) * -95}deg)`; break;
      case 'blur': filter = `blur(${(1 - o) * 12}px)`; break;
      case 'scale': transform = `scale(${p})`; break;
      case 'track': letterSpacing = `${(1 - p) * 0.6}em`; break;
    }
    return (
      <span key={i} style={{ display: 'inline-block', transform, filter, opacity: o, letterSpacing, transformOrigin: '50% 100%', ...charStyle?.(i) }}>{chars[i]}</span>
    );
  };

  return (
    <span style={{ display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'inherit', columnGap: '0.25em', ...style }}>
      {groups.filter((g) => g.length).map((g, gi) => (
        <span key={gi} style={{ display: 'inline-flex', whiteSpace: 'nowrap' }}>{g.map(renderChar)}</span>
      ))}
    </span>
  );
};
