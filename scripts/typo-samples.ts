/** Writes src/lab/typoSamples.json: the TADs the generator would give VID_001…VID_010 in sequential production. */
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
process.env.TAD_REGISTRY = join(mkdtempSync(join(tmpdir(), 'tad-')), 'reg.json');
(async () => {
  const { artDirection } = await import('../pipeline/director/artDirection');
  const recs = JSON.parse(readFileSync(join(__dirname, '..', 'data', 'scripts.json'), 'utf8'));
  const out = ['VID_001', 'VID_002', 'VID_003', 'VID_004', 'VID_005', 'VID_006', 'VID_007', 'VID_008', 'VID_009', 'VID_010'].map((id) => {
    const a = JSON.parse(readFileSync(join(__dirname, '..', 'data', 'analysis', `${id}.json`), 'utf8'));
    const r = recs.find((x: any) => x.id === id);
    return { id, title: r.longTitle, first: a.sentences.find((s: any) => s.role !== 'hook')?.text ?? a.sentences[0].text, tad: artDirection(id, a) };
  });
  writeFileSync(join(__dirname, '..', 'src', 'lab', 'typoSamples.json'), JSON.stringify(out, null, 2));
  console.log(`${out.length} samples → src/lab/typoSamples.json`);
})();
