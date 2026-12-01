/** Video kataloğu (saf veri) — otomatik üretilir: npx tsx scripts/gen-registry.ts */

export type CatalogEntry = { id: string; title: string; thumb: { kicker: string; lines: Array<{ text: string; color?: string }>; badge?: string; big?: string; bigColor?: string } };
export const CATALOG: Record<string, CatalogEntry> = Object.fromEntries([].map((m: any) => [m.id, { id: m.id, title: m.title, thumb: m.thumb }]));
