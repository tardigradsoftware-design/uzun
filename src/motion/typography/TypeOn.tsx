import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { graphemes } from './split';

/** Typewriter with blinking caret. `cps` = characters per second, or pass explicit per-char frames. */
export const TypeOn: React.FC<{ text: string; start?: number; cps?: number; caret?: boolean; caretColor?: string; style?: React.CSSProperties; endAt?: number }> = ({
  text, start = 0, cps = 24, caret = true, caretColor, style, endAt,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chars = graphemes(text);
  const rate = endAt !== undefined ? chars.length / Math.max(1, endAt - start) : cps / fps;
  const n = Math.max(0, Math.min(chars.length, Math.floor((frame - start) * rate)));
  const blinkOn = Math.floor(frame / (fps * 0.5)) % 2 === 0 || n < chars.length;
  return (
    <span style={{ whiteSpace: 'pre-wrap', ...style }}>
      {chars.slice(0, n).join('')}
      {caret && <span style={{ display: 'inline-block', width: '0.08em', height: '1em', marginLeft: '0.05em', transform: 'translateY(0.12em)', background: caretColor ?? 'currentColor', opacity: blinkOn ? 1 : 0 }} />}
    </span>
  );
};
