/** Video kataloğu (saf veri) — otomatik üretilir: npx tsx scripts/gen-registry.ts */
import { META as M001 } from './compositions/VID_001/storyboard';
import { META as M014 } from './compositions/VID_014/storyboard';
import { META as M021 } from './compositions/VID_021/storyboard';
import { META as M022 } from './compositions/VID_022/storyboard';
import { META as M023 } from './compositions/VID_023/storyboard';
export type CatalogEntry = { id: string; title: string; thumb: { kicker: string; lines: Array<{ text: string; color?: string }>; badge?: string; big?: string; bigColor?: string } };
export const CATALOG: Record<string, CatalogEntry> = Object.fromEntries([M001, M014, M021, M022, M023].map((m: any) => [m.id, { id: m.id, title: m.title, thumb: m.thumb }]));
