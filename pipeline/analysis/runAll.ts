/** Analyse every script in data/scripts.json → data/analysis/<ID>.json + data/analysis/INDEX.md */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../lib/paths';
import { analyzeContent } from './contentAnalysis';
import type { ScriptRecord } from '../dataset/import';

const recs: ScriptRecord[] = JSON.parse(readFileSync(join(ROOT, 'data', 'scripts.json'), 'utf8'));
const dir = join(ROOT, 'data', 'analysis'); mkdirSync(dir, { recursive: true });
const rows: string[] = ['| ID | başlık | adım | kurum / platform | süreler | kanun | önerilen görseller |', '|---|---|---|---|---|---|---|'];
for (const r of recs) {
  const a = analyzeContent(r.id, r.longTts, r.longTitle);
  writeFileSync(join(dir, `${r.id}.json`), JSON.stringify(a, null, 2));
  const vis = [...new Set(a.sentences.map((s) => s.visual.split(':')[0]))].join(', ');
  rows.push(`| ${r.id} | ${(r.longTitle ?? '').replace(/\|/g, '/').slice(0, 70)} | ${a.stepCount} | ${a.institutions.join(', ')} | ${a.deadlines.slice(0, 3).join('; ')} | ${a.laws.join(', ')} | ${vis} |`);
}
writeFileSync(join(dir, 'INDEX.md'), `# İçerik analizi (${recs.length} senaryo)\n\n${rows.join('\n')}\n`);
console.log(`${recs.length} analyses → data/analysis/`);
