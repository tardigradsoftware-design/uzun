/** Tüm videolar. Yeni video: src/compositions/<ID>/{storyboard.ts,index.tsx} + buraya bir satır. */
import * as V001 from './compositions/VID_001';
import V002 from './compositions/VID_002';
import V003 from './compositions/VID_003';
import V004 from './compositions/VID_004';
import type React from 'react';
export type VideoEntry = { id: string; Component: React.FC; durationSec: number; thumb: any };
export const VIDEOS: VideoEntry[] = [
  { id: 'VID_001', Component: V001.VID_001, durationSec: V001.durationSec, thumb: V001.THUMB },
  V002,
  V003,
  V004,
];
