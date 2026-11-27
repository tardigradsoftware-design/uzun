import React from 'react';
import { useCurrentFrame } from 'remotion';
import { rng } from '../../core/random';
import { graphemes } from './split';

const GLYPHS = 'ABCDEFGHIJKLMNOPRSTUVYZÇĞİÖŞÜ0123456789#%&*+=/<>';

/** Seeded per-glyph scramble that resolves left→right (deterministic per frame). */
export const ScrambleText: React.FC<{ text: string; start?: number; resolveFrames?: number; spread?: number; seed?: number; style?: React.CSSProperties; scrambleColor?: string }> = ({
  text, start = 0, resolveFrames = 18, spread = 1.2, seed = 3, style, scrambleColor,
}) => {
  const frame = useCurrentFrame();
  const chars = graphemes(text);
  return (
    <span style={{ whiteSpace: 'pre', fontVariantNumeric: 'tabular-nums', ...style }}>
      {chars.map((c, i) => {
        const lock = start + resolveFrames + i * spread;
        if (c === ' ') return ' ';
        if (frame < start) return <span key={i} style={{ opacity: 0 }}>{c}</span>;
        if (frame >= lock) return <span key={i}>{c}</span>;
        const r = rng(seed * 1000 + i * 31 + Math.floor(frame / 2));
        const g = GLYPHS[Math.floor(r() * GLYPHS.length)];
        return <span key={i} style={{ color: scrambleColor, opacity: 0.85 }}>{g}</span>;
      })}
    </span>
  );
};
