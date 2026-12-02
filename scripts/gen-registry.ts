/** src/compositions/* klasörlerinden src/registry.ts üretir. */
import { readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const ROOT = join(__dirname, '..');
const ids = readdirSync(join(ROOT, 'src', 'compositions')).filter((d) => /^VID_\d+(_K\d*)?$/.test(d) && existsSync(join(ROOT, 'src', 'compositions', d, 'storyboard.tsx'))).sort();
const v = (id: string) => id.replace('VID_', 'V').replace('_K', 'K');
writeFileSync(join(ROOT, 'src', 'registry.ts'), `/** Tüm videolar — otomatik üretilir: npx tsx scripts/gen-registry.ts */\n${ids.map((id) => `import ${v(id)} from './compositions/${id}';`).join('\n')}\nimport type React from 'react';\nexport type VideoEntry = { id: string; Component: React.FC; durationSec: number; thumb: any; vertical?: boolean };\nexport const VIDEOS: VideoEntry[] = [\n${ids.map((id) => `  ${v(id)},`).join('\n')}\n];\n`);
console.log(ids.length, 'video kayıtlı');
