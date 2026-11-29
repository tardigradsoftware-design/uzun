/** src/compositions/* klasörlerinden src/registry.ts ve src/catalog.ts üretir. */
import { readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const ROOT = join(__dirname, '..');
const ids = readdirSync(join(ROOT, 'src', 'compositions')).filter((d) => /^VID_\d+$/.test(d) && existsSync(join(ROOT, 'src', 'compositions', d, 'storyboard.ts'))).sort();
const v = (id: string) => id.replace('VID_', 'V');
writeFileSync(join(ROOT, 'src', 'registry.ts'), `/** Tüm videolar — otomatik üretilir: npx tsx scripts/gen-registry.ts */\n${ids.map((id) => `import ${v(id)} from './compositions/${id}';`).join('\n')}\nimport type React from 'react';\nexport type VideoEntry = { id: string; Component: React.FC; durationSec: number; thumb: any };\nexport const VIDEOS: VideoEntry[] = [\n${ids.map((id) => `  ${v(id)},`).join('\n')}\n];\n`);
writeFileSync(join(ROOT, 'src', 'catalog.ts'), `/** Video kataloğu (saf veri) — otomatik üretilir: npx tsx scripts/gen-registry.ts */\n${ids.map((id) => `import { META as M${id.slice(4)} } from './compositions/${id}/storyboard';`).join('\n')}\nexport type CatalogEntry = { id: string; title: string; thumb: { kicker: string; lines: Array<{ text: string; color?: string }>; badge?: string; big?: string; bigColor?: string } };\nexport const CATALOG: Record<string, CatalogEntry> = Object.fromEntries([${ids.map((id) => 'M' + id.slice(4)).join(', ')}].map((m: any) => [m.id, { id: m.id, title: m.title, thumb: m.thumb }]));\n`);
console.log(ids.length, 'video kayıtlı');
