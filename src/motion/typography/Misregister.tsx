import React from 'react';
import { useCurrentFrame } from 'remotion';
import { rng } from '../../core/random';

/**
 * Print misregistration: two offset color plates behind the content,
 * active only near `hits` (accent frames) so it reads as impact, not noise.
 */
export const Misregister: React.FC<{ children: React.ReactNode; hits: number[]; colors?: [string, string]; window?: number; maxOffset?: number }> = ({
  children, hits, colors = ['#FF2BD6', '#B8FF00'], window = 6, maxOffset = 6,
}) => {
  const frame = useCurrentFrame();
  const near = hits.map((h) => frame - h).filter((d) => d >= 0 && d < window);
  const k = near.length ? 1 - near[0] / window : 0;
  const r = rng(frame * 13 + 1);
  const dx = (r() - 0.5) * 2 * maxOffset * k;
  const dy = (r() - 0.5) * 2 * maxOffset * k * 0.5;
  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {k > 0 && (
        <>
          <div style={{ position: 'absolute', inset: 0, color: colors[0], transform: `translate(${dx}px, ${dy}px)`, opacity: 0.55, mixBlendMode: 'screen' }}>{children}</div>
          <div style={{ position: 'absolute', inset: 0, color: colors[1], transform: `translate(${-dx}px, ${-dy}px)`, opacity: 0.55, mixBlendMode: 'screen' }}>{children}</div>
        </>
      )}
      <div style={{ position: 'relative' }}>{children}</div>
    </div>
  );
};
