/** Tüm videolar — otomatik üretilir: npx tsx scripts/gen-registry.ts */
import V001 from './compositions/VID_001';
import V014 from './compositions/VID_014';
import V021 from './compositions/VID_021';
import V022 from './compositions/VID_022';
import V023 from './compositions/VID_023';
import type React from 'react';
export type VideoEntry = { id: string; Component: React.FC; durationSec: number; thumb: any };
export const VIDEOS: VideoEntry[] = [
  V001,
  V014,
  V021,
  V022,
  V023,
];
