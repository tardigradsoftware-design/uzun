/** FAZ 1: analyse all scripts → videos/<ID>/analysis.json + reports/analysis-index.md */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../lib/paths';
import { extractVideo } from './extract';
import { importDataset } from '../dataset/import';

(async () => {
  const recs = await importDataset();
  mkdirSync(join(ROOT, 'reports'), { recursive: true });
  const rows = ['| ID | Başlık | Kategori | Adım | Kurumlar | Belgeler | Süreler | Mutlak ifade |', '|---|---|---|---|---|---|---|---|'];
  const cats: Record<string, number> = {};
  for (const r of recs) {
    const a = extractVideo(r.id, r.longTts, r.longTitle);
    mkdirSync(join(ROOT, 'videos', r.id), { recursive: true });
    writeFileSync(join(ROOT, 'videos', r.id, 'analysis.json'), JSON.stringify(a, null, 2));
    cats[a.kategori] = (cats[a.kategori] ?? 0) + 1;
    rows.push(`| ${r.id} | ${(r.longTitle ?? '').replace(/\|/g, '/').slice(0, 60)} | ${a.kategori} | ${a.basvuruAdimlari.length} | ${a.kurumlar.slice(0, 4).join(', ')} | ${a.gerekliBelgeler.slice(0, 3).join(', ')} | ${a.onemliSureler.slice(0, 3).join('; ')} | ${a.mutlakIfadeler.length} |`);
  }
  const catTable = Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([k, v]) => `- ${k}: ${v}`).join('\n');
  writeFileSync(join(ROOT, 'reports', 'analysis-index.md'), `# FAZ 1 — Excel analizi (${recs.length} video)\n\nKaynak: input/uzun_tts.xlsx (salt okunur)\n\n## Kategoriler\n${catTable}\n\n## Videolar\n${rows.join('\n')}\n`);
  console.log(`${recs.length} videos analysed`); console.log(catTable);
})();
