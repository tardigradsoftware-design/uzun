/** Render a project's storyboard in another format (e.g. vertical) as stills — layout check. Usage: tsx scripts/format-stills.ts <slug> <width> <height> */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderStills } from '../pipeline/render/render';
import { contactSheetFromImages } from '../pipeline/render/contactSheet';
import { computeTimeline } from '../src/engine/timeline';
import { resolveStyle } from '../src/design/styles';
import { ROOT } from '../pipeline/lib/paths';

const [slug, w, h] = process.argv.slice(2);
(async () => {
  const sb = JSON.parse(readFileSync(join(ROOT, 'projects', slug, 'work', 'storyboard.json'), 'utf8'));
  sb.format = { ...sb.format, width: +w, height: +h };
  sb.captions.maxWords = +h > +w ? 4 : 7;
  const tl = computeTimeline(sb, resolveStyle(sb.style.name));
  const frames = tl.scenes.map((s) => Math.round(s.boundaryStart + (s.boundaryEnd - s.boundaryStart) * 0.75));
  const outDir = join(ROOT, 'out', 'format', `${slug}-${w}x${h}`);
  const { files } = await renderStills({ inputProps: { storyboard: sb }, frames, outDir, scale: 0.4 });
  contactSheetFromImages(files, join(outDir, 'contact.png'), 5, 270);
  console.log(outDir); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
