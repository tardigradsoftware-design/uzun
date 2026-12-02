/** Kısa video önizleme sayfasını derler → preview/dist (index.html + app.js + fonts + sfx + voice). Render değildir: tarayıcıda Remotion Player oynatır.
 *  npx tsx scripts/preview.ts [VID_002_K7 ...]   (boşsa tüm kısa kompozisyonlar) */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { build } from 'esbuild';
const ROOT = join(__dirname, '..'); const LAB = process.argv.includes('--lab'); const OUT = join(ROOT, 'preview', LAB ? 'lab' : 'dist');
const all = readdirSync(join(ROOT, 'src', 'compositions')).filter((d) => /^VID_\d+_K\d*$/.test(d) && existsSync(join(ROOT, 'videos', d, 'alignment.json'))).sort();
const args = process.argv.slice(2).filter((a) => a !== '--lab'); const ids = LAB ? [] : args.length ? args : all;
writeFileSync(join(ROOT, 'src', 'preview', 'list.generated.ts'), `/** otomatik: scripts/preview.ts */\n${ids.map((id, i) => `import V${i} from '../compositions/${id}';`).join('\n')}\nexport const SHORTS = [${ids.map((_, i) => `V${i}`).join(', ')}];\n`);
rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
for (const id of ids) execFileSync('npx', ['tsx', 'pipeline/cli.ts', 'prepare', id], { cwd: ROOT, stdio: 'inherit' });
// medya → data: URI tablosu (ses + sfx + yazı tipleri)
const media: Record<string, string> = {};
const add = (rel: string, mime: string) => { media[rel] = `data:${mime};base64,${readFileSync(join(ROOT, 'public', rel)).toString('base64')}`; };
for (const id of ids) add(`voice/${id}.mp3`, 'audio/mpeg');
for (const f of readdirSync(join(ROOT, 'public', 'sfx'))) add(`sfx/${f}`, 'audio/wav');
add('brand/logo.png', 'image/png');
for (const f of (JSON.parse(readFileSync(join(ROOT, 'src', 'themes', 'fonts.generated.json'), 'utf8')).faces as Array<{ file: string }>)) add(f.file.replace(/^\/+/, ''), 'font/woff2');
writeFileSync(join(ROOT, 'src', 'preview', 'media.generated.json'), JSON.stringify(media));
const MEDIA_TS = join(ROOT, 'src', 'preview', 'media.ts');
/** derlemede kaynak dosyalardaki staticFile( → __pstatic( (yalnızca önizleme paketi; kaynak değişmez) */
const pstatic = { name: 'pstatic', setup(b: any) { b.onLoad({ filter: /[\\/]src[\\/].*\.(tsx|ts)$/ }, (a: any) => { let c = readFileSync(a.path, 'utf8'); if (a.path === MEDIA_TS || !/\bstaticFile\(/.test(c)) return undefined; c = `import { __pstatic } from ${JSON.stringify(MEDIA_TS)};\n` + c.replace(/\bstaticFile\(/g, '__pstatic('); return { contents: c, loader: a.path.endsWith('x') ? 'tsx' : 'ts' }; }); } };
build({ plugins: [pstatic], entryPoints: [join(ROOT, 'src', 'preview', LAB ? 'lab.tsx' : 'main.tsx')], bundle: true, minify: true, format: 'iife', outfile: join(OUT, 'app.js'), jsx: 'automatic', loader: { '.json': 'json' }, define: { 'process.env.NODE_ENV': '"production"' }, logLevel: 'warning' }).then(() => {
  writeFileSync(join(OUT, 'index.html'), `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${LAB ? 'Efekt Vitrini' : 'Hukuk Notu Önizleme'}</title><script>window.remotion_staticBase='.';</script></head><body style="margin:0;background:#f4f5f8"><div id="root"></div><script src="app.js"></script></body></html>`);
  console.log(`önizleme: ${ids.join(', ')} → preview/dist`);
});
