/** Render review stills of the MotionLab reel (+ contact sheet). Usage: tsx scripts/lab-stills.ts [composition] */
import { join } from 'node:path';
import { renderStills } from '../pipeline/render/render';
import { contactSheetFromImages } from '../pipeline/render/contactSheet';
import { ROOT } from '../pipeline/lib/paths';

const id = process.argv[2] ?? 'MotionLab';
const frames = (process.argv[3] ?? '').split(',').filter(Boolean).map(Number);
(async () => {
  const fr = frames.length ? frames : Array.from({ length: 15 }, (_, i) => i * 120 + 75);
  const outDir = join(ROOT, 'out', 'lab', id);
  const { files } = await renderStills({ compositionId: id, frames: fr, outDir, scale: 0.5 });
  contactSheetFromImages(files, join(outDir, 'contact.png'), 4, id === 'TypoLab' ? 400 : 480);
  console.log(files.length, 'stills →', outDir);
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
