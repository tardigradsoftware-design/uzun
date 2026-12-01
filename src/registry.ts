/** Tüm videolar — otomatik üretilir: npx tsx scripts/gen-registry.ts */
import V001 from './compositions/VID_001';
import V002 from './compositions/VID_002';
import V003 from './compositions/VID_003';
import type React from 'react';
export type VideoEntry = { id: string; Component: React.FC; durationSec: number; thumb: any };
export const VIDEOS: VideoEntry[] = [
  V001,
  V002,
  V003,
];
