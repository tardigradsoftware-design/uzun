/** FAZ 2: legal claim reports for every video → reports/legal/*.md + reports/legal/INDEX.md */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../lib/paths';
import { legalReport, extractClaims } from './claims';

const recs = JSON.parse(readFileSync(join(ROOT, 'storyboards', 'scripts.json'), 'utf8')) as any[];
const only = process.argv[2];
const rows = ['| ID | yayın | doğrulandı | kısmen | doğrulanamadı | sorunlu | toplam iddia |', '|---|---|---|---|---|---|---|'];
let claimsTotal = 0;
for (const r of recs) {
  if (only && r.id !== only) continue;
  const st = legalReport(r.id, r.longTts, r.longTitle);
  claimsTotal += extractClaims(r.id, r.longTts).length;
  rows.push(`| [${r.id}](${r.id}.md) | ${st.publishable ? '✅' : '⛔'} | ${st.counts['doğrulandı']} | ${st.counts['kısmen']} | ${st.counts['doğrulanamadı']} | ${st.counts['sorunlu']} | ${Object.values(st.counts).reduce((a: number, b: any) => a + b, 0)} |`);
}
if (!only) writeFileSync(join(ROOT, 'reports', 'legal', 'INDEX.md'), `# FAZ 2 — Hukuki doğrulama durumu\n\nToplam ${claimsTotal} iddia. Doğrulama kaynakları: sources/legal-claims.json\n\n${rows.join('\n')}\n`);
console.log(`legal reports written (${claimsTotal} claims)`);
