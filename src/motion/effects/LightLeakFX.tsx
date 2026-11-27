import React from 'react';
import { LightLeak } from '@remotion/light-leaks';

/** Remotion's WebGL light-leak (falls back gracefully if WebGL is unavailable in the renderer). */
export const LightLeakFX: React.FC<{ seed?: number; hueShift?: number; durationInFrames?: number; from?: number }> = ({ seed = 1, hueShift = 0, durationInFrames, from }) => (
  <LightLeak seed={seed} hueShift={hueShift} durationInFrames={durationInFrames} from={from} />
);
