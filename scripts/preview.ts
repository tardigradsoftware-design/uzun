/** Kısa video önizleme sayfasını derler → preview/dist (index.html + app.js + fonts + sfx + voice). Render değildir: tarayıcıda Remotion Player oynatır.
 *  npx tsx scripts/preview.ts [VID_002_K7 ...]   (boşsa tüm kısa kompozisyonlar) */
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { build } from 'esbuild';
const ROOT = join(__dirname, '..'); const OUT = join(ROOT, 'preview', 'dist');
const all = readdirSync(join(ROOT, 'src', 'compositions')).filter((d) => /^VID_\d+_K\d*$/.test(d) && existsSync(join(ROOT, 'videos', d, 'alignment.json'))).sort();
const ids = process.argv.slice(2).length ? process.argv.slice(2) : all;
writeFileSync(join(ROOT, 'src', 'preview', 'list.generated.ts'), `/** otomatik: scripts/preview.ts */\n${ids.map((id, i) => `import V${i} from '../compositions/${id}';`).join('\n')}\nexport const SHORTS = [${ids.map((_, i) => `V${i}`).join(', ')}];\n`);
rmSync(OUT, { recursive: true, force: true }); mkdirSync(join(OUT, 'voice'), { recursive: true });
for (const id of ids) { execFileSync('npx', ['tsx', 'pipeline/cli.ts', 'prepare', id], { cwd: ROOT, stdio: 'inherit' }); cpSync(join(ROOT, 'public', 'voice', `${id}.mp3`), join(OUT, 'voice', `${id}.mp3`)); }
cpSync(join(ROOT, 'public', 'sfx'), join(OUT, 'sfx'), { recursive: true });
cpSync(join(ROOT, 'public', 'fonts'), join(OUT, 'fonts'), { recursive: true });
build({ entryPoints: [join(ROOT, 'src', 'preview', 'main.tsx')], bundle: true, minify: true, format: 'iife', outfile: join(OUT, 'app.js'), jsx: 'automatic', loader: { '.json': 'json' }, define: { 'process.env.NODE_ENV': '"production"' }, logLevel: 'warning' }).then(() => {
  writeFileSync(join(OUT, 'index.html'), `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hukuk Notu Önizleme</title><script>window.remotion_staticBase='.';</script></head><body style="margin:0;background:#f4f5f8"><div id="root"></div><script src="app.js"></script></body></html>`);
  console.log(`önizleme: ${ids.join(', ')} → preview/dist`);
});
