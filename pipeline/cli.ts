/**
 * Video CLI.  npx tsx pipeline/cli.ts <komut> <ID> [bayraklar]
 *
 *   check  <ID>                     storyboard çapaları + sahne içi at()/end() ifadeleri seslendirmede var mı (statik)
 *   export <ID>                     storyboard.json/md, sahne zaman çizelgesi, SRT/VTT, kaynak listesi
 *   stills <ID> [--scale 0.5]       sahne başına bir kare (+ kontak tabaka) → previews/<ID>/   (yalnızca CI)
 *   render <ID> [--preset 1080p30]  outputs/uzun/"ID - Başlık.mp4"                              (yalnızca CI)
 *   qc     <ID> --file <mp4>        teknik kalite kontrol → reports/qc/<ID>.md
 *   done   <ID> [--preset …]        bu video bu preset ile zaten bitmiş mi (CI devam/atla)
 */
import { copyFileSync, existsSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, ensureDir, videoPaths } from './lib/paths';
import { log } from './lib/exec';
import { renderStills, renderVideo } from './render/render';
import { contactSheetFromImages } from './render/contactSheet';
import { PRESETS } from './render/presets';
import { qcVideo, writeQcReport } from './qc/qc';
import { timeScenes, findPhrase, type Alignment } from '../src/sync/timeline';
import { buildCues, toSrt, toVtt } from '../src/sync/captions';

const [, , cmd, id, ...rest] = process.argv;
const flags: Record<string, string> = {};
for (let i = 0; i < rest.length; i++) if (rest[i].startsWith('--')) flags[rest[i].slice(2)] = rest[i + 1] && !rest[i + 1].startsWith('--') ? rest[++i] : 'true';

const readJSON = <T,>(f: string): T => JSON.parse(readFileSync(f, 'utf8'));
const writeJSON = (f: string, d: unknown) => { ensureDir(join(f, '..')); writeFileSync(f, JSON.stringify(d, null, 2) + '\n'); };
const safe = (s: string) => s.replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, ' ').trim();

async function load(id: string) {
  const p = videoPaths(id);
  const sbMod = await import(join(ROOT, 'src', 'compositions', id, 'storyboard.ts'));
  const al = readJSON<Alignment>(p.alignment);
  const timed = timeScenes(al, sbMod.BOARD);
  return { p, al, timed, meta: sbMod.META as { id: string; title: string; category: string; steps: string[] }, board: sbMod.BOARD as Array<{ id: string; title: string; purpose: string; visual: string; components: string[]; transition?: string }> };
}
const outName = (meta: { id: string; title: string }) => `${meta.id} - ${safe(meta.title)}.mp4`;

/** Static check: every at('…')/end('…') phrase inside scene S## must exist in that scene's words. */
async function check(id: string) {
  const { al, timed } = await load(id);
  const dir = join(ROOT, 'src', 'compositions', id);
  const src = readdirSync(dir).filter((f) => /^scenes.*\.tsx$/.test(f)).map((f) => readFileSync(join(dir, f), 'utf8')).join('\n');
  const blocks = [...src.matchAll(/export const (S\d+): React\.FC = \(\) =>([\s\S]*?)(?=\nexport const |\n\/\*|$)/g)];
  const errs: string[] = [];
  for (const [, sid, body] of blocks) {
    const s = timed.find((x) => x.id === sid);
    if (!s) { errs.push(`${sid}: storyboard'da yok`); continue; }
    for (const m of body.matchAll(/\b(?:at|end)\('([^']+)'/g)) if (findPhrase(al.words, m[1], s.w0, s.w1 + 1) < 0) errs.push(`${sid}: "${m[1]}" sahne metninde yok → "${s.text.slice(0, 90)}…"`);
  }
  for (const s of timed) if (!blocks.some((b) => b[1] === s.id)) errs.push(`${s.id}: sahne bileşeni yok`);
  timed.forEach((s) => { if (s.endSec - s.startSec < 1.2) log(`not: ${s.id} kısa (${(s.endSec - s.startSec).toFixed(2)} sn)`); });
  if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
  log(`${id}: ${timed.length} sahne, ${blocks.length} bileşen, tüm senkron ifadeleri bulundu ✓`);
}

async function exportAll(id: string) {
  const { p, al, timed, meta, board } = await load(id);
  const scenes = timed.map((s, k) => ({ id: s.id, title: s.title, startSec: +s.startSec.toFixed(3), endSec: +Math.min(s.endSec, al.durationSec + 1.5).toFixed(3), transition: k ? s.transition ?? 'slide' : 'fade', step: s.step ?? null, narration: s.text, purpose: board[k].purpose, visual: board[k].visual, components: board[k].components }));
  writeJSON(p.storyboard, { id, title: meta.title, category: meta.category, durationSec: al.durationSec, steps: meta.steps, scenes });
  const fmt = (x: number) => `${Math.floor(x / 60)}:${(x % 60).toFixed(1).padStart(4, '0')}`;
  const md = [`# ${id} — ${meta.title}`, '', `Kategori: ${meta.category} · Süre: ${fmt(al.durationSec)} · ${scenes.length} sahne`, '', '| # | Zaman | Sahne | Seslendirme | Görsel | Bileşenler | Geçiş |', '|---|---|---|---|---|---|---|',
    ...scenes.map((s) => `| ${s.id} | ${fmt(s.startSec)}–${fmt(s.endSec)} | ${s.title} | ${s.narration.replace(/\|/g, '/')} | ${s.visual} | ${s.components.join(', ')} | ${s.transition} |`)].join('\n');
  ensureDir(join(p.storyboardMd, '..')); writeFileSync(p.storyboardMd, md + '\n');
  const cues = buildCues(al.words);
  ensureDir(join(p.subtitlesSrt, '..')); writeFileSync(p.subtitlesSrt, toSrt(cues)); writeFileSync(p.subtitlesVtt, toVtt(cues));
  log(`${id}: storyboard.json, ${p.storyboardMd.replace(ROOT + '/', '')}, ${cues.length} altyazı kümesi (SRT/VTT)`);
}

function ensureVoice(id: string) {
  const p = videoPaths(id);
  if (!existsSync(p.publicVoice)) { ensureDir(join(p.publicVoice, '..')); copyFileSync(p.voice, p.publicVoice); }
}

async function stills(id: string) {
  const { p, timed } = await load(id); ensureVoice(id);
  const fps = 30; const dir = join(p.previewDir, 'stills');
  const frames = timed.map((s) => Math.round(((s.startSec + Math.min(s.endSec, s.startSec + 8)) / 2 + 1.2) * fps));
  const { files } = await renderStills({ compositionId: id.replace(/_/g, '-'), inputProps: { fps }, frames, outDir: dir, scale: Number(flags.scale ?? 0.5), prefix: 'f' });
  contactSheetFromImages(files, join(p.previewDir, 'contact.png'), 4, 480);
  log(`${files.length} kare → ${p.previewDir.replace(ROOT + '/', '')}`);
}

async function render(id: string) {
  const { meta } = await load(id); ensureVoice(id);
  const preset = PRESETS[flags.preset ?? '1080p30'];
  if (!preset) throw new Error(`preset yok: ${flags.preset}`);
  const out = join(ROOT, 'outputs', preset.name === 'draft' ? 'test' : 'uzun', outName(meta));
  const r = await renderVideo({ compositionId: id.replace(/_/g, '-'), inputProps: { fps: preset.fps }, outFile: out, preset });
  writeJSON(join(ROOT, 'logs', id, `render-${preset.name}.json`), { ...r, file: out.replace(ROOT + '/', ''), at: new Date().toISOString() });
  console.log(out);
}

async function qc(id: string) {
  const { p, al, timed } = await load(id);
  const file = flags.file; if (!file) throw new Error('--file gerekli');
  const preset = PRESETS[flags.preset ?? '1080p30'];
  const scale = preset.scale ?? 1;
  const spec = { durationSec: al.durationSec + 1.5, width: 1920 * scale, height: 1080 * scale, fps: preset.fps, scenes: timed.map((s) => ({ id: s.id, startSec: s.startSec, endSec: Math.min(s.endSec, al.durationSec + 1.5) })), words: al.words };
  const res = qcVideo({ video: file, spec, sourceAudio: p.voice, framesDir: join(p.work, 'qc-frames') });
  ensureDir(join(p.qcReport, '..'));
  writeQcReport(res.checks, p.qcReport.replace(/\.md$/, '.json'), { video: id, file: file.replace(ROOT + '/', ''), preset: preset.name });
  log(`QC ${res.ok ? 'geçti' : 'KALDI'} → ${p.qcReport.replace(ROOT + '/', '')}`);
  if (!res.ok) process.exit(2);
}

async function done(id: string) {
  const { meta } = await load(id); const preset = PRESETS[flags.preset ?? '1080p30'];
  const out = join(ROOT, 'outputs', preset.name === 'draft' ? 'test' : 'uzun', outName(meta));
  console.log(existsSync(out) && existsSync(join(ROOT, 'logs', id, `render-${preset.name}.json`)) ? 'yes' : 'no');
}

const cmds: Record<string, (id: string) => Promise<void>> = { check, export: exportAll, stills, render, qc, done };
if (!cmds[cmd] || !id) { console.log(readFileSync(__filename, 'utf8').split('*/')[0]); process.exit(cmd ? 1 : 0); }
cmds[cmd](id).catch((e) => { console.error(e); process.exit(1); });
