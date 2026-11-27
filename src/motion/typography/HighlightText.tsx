import React from 'react';
import { useCurrentFrame } from 'remotion';
import { progress } from '../../core/timing';
import { useTheme } from '../../design/theme';
import { alpha } from '../../design/palettes';
import { words as splitWords } from './split';

export type HighlightKind = 'marker' | 'underline' | 'color' | 'box' | 'strike' | 'circle';

/**
 * Body text where specific words get a timed emphasis (synced to narration).
 * Avoid "selection box" look: marker sits low (lower 40%), slightly skewed, sweeps L→R.
 */
export const HighlightText: React.FC<{
  text: string;
  highlights: Array<{ index: number; at: number; kind?: HighlightKind; color?: string }>;
  dimOthers?: boolean;
  style?: React.CSSProperties;
}> = ({ text, highlights, dimOthers = false, style }) => {
  const frame = useCurrentFrame();
  const theme = useTheme();
  const ws = splitWords(text);
  const anyActive = highlights.some((h) => frame >= h.at);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', columnGap: '0.28em', ...style }}>
      {ws.map((w, i) => {
        const h = highlights.find((x) => x.index === i);
        const p = h ? progress(frame, h.at, theme.f(12), 'quintOut') : 0;
        const kind = h?.kind ?? 'marker';
        const col = h?.color ?? theme.palette.accent;
        const dim = dimOthers && anyActive && !h ? 0.45 : 1;
        return (
          <span key={i} style={{ position: 'relative', display: 'inline-block', opacity: dim, color: h && kind === 'color' ? col : undefined, transition: 'none' }}>
            {h && kind === 'marker' && (
              <span style={{ position: 'absolute', left: '-0.08em', right: '-0.08em', bottom: '0.06em', height: '0.42em', background: alpha(col, 0.55), transformOrigin: 'left center', transform: `scaleX(${p}) skewX(-8deg)`, zIndex: -1, borderRadius: '0.06em' }} />
            )}
            {h && kind === 'box' && (
              <span style={{ position: 'absolute', inset: '-0.04em -0.14em', background: col, transformOrigin: 'left', transform: `scaleX(${p})`, zIndex: -1 }} />
            )}
            {h && kind === 'underline' && (
              <span style={{ position: 'absolute', left: 0, right: 0, bottom: '-0.04em', height: '0.07em', background: col, transformOrigin: 'left', transform: `scaleX(${p})` }} />
            )}
            {h && kind === 'strike' && (
              <span style={{ position: 'absolute', left: '-0.05em', right: '-0.05em', top: '52%', height: '0.08em', background: col, transformOrigin: 'left', transform: `scaleX(${p})` }} />
            )}
            {h && kind === 'circle' && (
              <svg style={{ position: 'absolute', left: '-18%', top: '-30%', width: '136%', height: '160%', overflow: 'visible' }} viewBox="0 0 100 60" preserveAspectRatio="none">
                <ellipse cx="50" cy="30" rx="48" ry="27" fill="none" stroke={col} strokeWidth="2.4" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} transform="rotate(-4 50 30)" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
            <span style={{ position: 'relative', color: h && kind === 'box' && p > 0.5 ? theme.palette.bg : undefined }}>{w}</span>
          </span>
        );
      })}
    </div>
  );
};
