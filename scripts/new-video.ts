/** Yeni video iskeleti: src/compositions/<ID>/index.tsx + registry satırı (storyboard.tsx elle/ajanla yazılır). */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const ROOT = join(__dirname, '..');
for (const id of process.argv.slice(2)) {
  const dir = join(ROOT, 'src', 'compositions', id);
  const idx = join(dir, 'index.tsx');
  if (!existsSync(idx)) writeFileSync(idx, `import raw from '../../../videos/${id}/alignment.json';\nimport { makeTempo } from '../../tempo/engine';\nimport { META, SHOTS } from './storyboard';\n\nexport default makeTempo(META, SHOTS, raw);\n`);
  const reg = join(ROOT, 'src', 'registry.ts'); let r = readFileSync(reg, 'utf8');
  const v = id.replace('VID_', 'V');
  if (!r.includes(`'${id}'`)) {
    r = r.replace("import type React from 'react';", `import ${v} from './compositions/${id}';\nimport type React from 'react';`);
    r = r.replace('];', `  ${v},\n];`);
    writeFileSync(reg, r);
  }
  console.log('ok', id);
}
