/**
 * Video CLI.  npx tsx pipeline/cli.ts <komut> <ID> [bayraklar]
 *
 *   check  <ID>                     storyboard çapaları + sahne içi at()/end() ifadeleri seslendirmede var mı (statik)
 *   prepare <ID>                    seslendirmeyi hız eğrisiyle public/voice/'a hazırla (orijinal değişmez)
 *   export <ID>                     storyboard.json/md, sahne zaman çizelgesi, SRT/VTT, kaynak listesi
 *   thumb  <ID>                     YouTube küçük resmi 1280×720 → previews/<ID>/thumbnail.png  (yalnızca CI)
 *   stills <ID> [--scale 0.5]       sahne başına bir kare (+ kontak tabaka) → previews/<ID>/   (yalnızca CI)
 *   render <ID> [--preset 1080p30]  outputs/uzun/"ID - Başlık.mp4"                              (yalnızca CI)
 *   qc     <ID> --file <mp4>        teknik kalite kontrol → reports/qc/<ID>.md
 *   done   <ID> [--preset …]        bu video bu preset ile zaten bitmiş mi (CI devam/atla)
 *   deneme <stil>                   stil denemesi (kolaj|izgara|telefon|tahta) → outputs/test/DENEME-<stil>.mp4 (yalnızca CI)
 */
import { copyFileSync, existsSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, ensureDir, videoPaths } from './lib/paths';
import { log } from './lib/exec';
import { renderStills, renderVideo } from './render/render';
import { contactSheetFromImages } from './render/contactSheet';
import { PRESETS } from './render/presets';
import { qcVideo, writeQcReport } from './qc/qc';
import { timeScenes, totalSec, TAIL_SEC, type Alignment } from '../src/sync/timeline';
import { buildCues, toSrt, toVtt } from '../src/sync/captions';
import { applySpeed, speedMap, type SpeedPlan } from '../src/sync/speed';
import { resolveDosya, checkPhrases, chapters, type DosyaEntry, type DosyaMeta } from '../src/dosya/board';
import { run } from './lib/exec';

const [, , cmd, id, ...rest] = process.argv;
const flags: Record<string, string> = {};
for (let i = 0; i < rest.length; i++) if (rest[i].startsWith('--')) flags[rest[i].slice(2)] = rest[i + 1] && !rest[i + 1].startsWith('--') ? rest[++i] : 'true';

const readJSON = <T,>(f: string): T => JSON.parse(readFileSync(f, 'utf8'));
const writeJSON = (f: string, d: unknown) => { ensureDir(join(f, '..')); writeFileSync(f, JSON.stringify(d, null, 2) + '\n'); };
const safe = (s: string) => s.replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, ' ').trim();

async function load(id: string) {
  const p = videoPaths(id);
  const sbMod = await import(join(ROOT, 'src', 'compositions', id, 'storyboard.ts'));
  const meta = sbMod.META as DosyaMeta;
  const raw = readJSON<Alignment>(p.alignment);
  const speed = meta.speed as SpeedPlan | undefined;
  const al = applySpeed(raw, speed);
  const board = resolveDosya(sbMod.BOARD as DosyaEntry[]);
  const timed = timeScenes(al, board).map((s, k) => ({ ...s, type: board[k].type, props: board[k].props, enter: board[k].enter }));
  return { p, raw, speed, al, timed, meta, board };
}
const outName = (meta: { id: string; title: string }) => `${meta.id} - ${safe(meta.title)}.mp4`;

/** Static check: every at('…')/end('…') phrase inside scene S## must exist in that scene's words. */
async function check(id: string) {
  const { al, timed } = await load(id);
  const errs = checkPhrases(al.words, timed);
  timed.forEach((s) => { if (s.endSec - s.startSec < 1.2) log(`not: ${s.id} kısa (${(s.endSec - s.startSec).toFixed(2)} sn)`); });
  if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
  log(`${id}: ${timed.length} sahne, tüm senkron ifadeleri bulundu ✓`);
}

async function exportAll(id: string) {
  const { p, al, timed, meta, board } = await load(id);
  const scenes = timed.map((s, k) => ({ id: s.id, title: s.title, startSec: +s.startSec.toFixed(3), endSec: +s.endSec.toFixed(3), type: s.type, enter: s.enter, narration: s.text }));
  writeJSON(p.storyboard, { id, title: meta.title, category: meta.category, durationSec: al.durationSec, scenes });
  const fmt = (x: number) => `${Math.floor(x / 60)}:${(x % 60).toFixed(1).padStart(4, '0')}`;
  const md = [`# ${id} — ${meta.title}`, '', `Kategori: ${meta.category} · Süre: ${fmt(al.durationSec)} · ${scenes.length} sahne`, '', '| # | Zaman | Sahne | Tip | Seslendirme | Geçiş |', '|---|---|---|---|---|---|',
    ...scenes.map((s) => `| ${s.id} | ${fmt(s.startSec)}–${fmt(s.endSec)} | ${s.title} | ${s.type} | ${s.narration.replace(/\|/g, '/')} | ${s.enter} |`)].join('\n');
  ensureDir(join(p.storyboardMd, '..')); writeFileSync(p.storyboardMd, md + '\n');
  const ch = chapters(timed, al.durationSec);
  writeFileSync(join(ROOT, 'storyboards', `${id}.chapters.txt`), ch.join('\n') + '\n');
  const cues = buildCues(al.words);
  ensureDir(join(p.subtitlesSrt, '..')); writeFileSync(p.subtitlesSrt, toSrt(cues)); writeFileSync(p.subtitlesVtt, toVtt(cues));
  log(`${id}: storyboard.json, ${p.storyboardMd.replace(ROOT + '/', '')}, ${cues.length} altyazı kümesi (SRT/VTT)`);
}

/** public/voice/<ID>.mp3 = seslendirme, hız eğrisiyle (ton korunarak) hızlandırılmış. Orijinal dosyaya dokunulmaz. */
async function prepare(id: string) {
  const { p, raw, speed } = await load(id);
  ensureDir(join(p.publicVoice, '..'));
  if (!speed) { copyFileSync(p.voice, p.publicVoice); return; }
  const { cut } = speedMap(raw, speed);
  const fc = `[0:a]atrim=0:${cut.toFixed(3)},asetpts=PTS-STARTPTS,atempo=${speed.hook}[a];[0:a]atrim=${cut.toFixed(3)},asetpts=PTS-STARTPTS,atempo=${speed.body}[b];[a][b]concat=n=2:v=0:a=1[o]`;
  run('ffmpeg', ['-y', '-loglevel', 'error', '-i', p.voice, '-filter_complex', fc, '-map', '[o]', '-ar', '48000', '-c:a', 'libmp3lame', '-q:a', '0', p.publicVoice]);
  log(`${id}: ses ${speed.hook}x (0–${cut.toFixed(2)} sn) + ${speed.body}x → ${p.publicVoiceRel}`);
}
const ensureVoice = (id: string) => prepare(id);

async function stills(id: string) {
  const { p, timed, al } = await load(id); await ensureVoice(id);
  const fps = 30; const dir = join(p.previewDir, 'stills');
  const frames = timed.map((s) => Math.round(((s.startSec + Math.min(s.endSec, s.startSec + 8)) / 2 + 1.2) * fps));
  const end = al.durationSec + TAIL_SEC; frames.push(Math.round((end + 2.6) * fps), Math.round((end + 6.5) * fps));
  const { files } = await renderStills({ compositionId: id.replace(/_/g, '-'), inputProps: { fps }, frames, outDir: dir, scale: Number(flags.scale ?? 0.5), prefix: 'f' });
  contactSheetFromImages(files, join(p.previewDir, 'contact.png'), 4, 480);
  log(`${files.length} kare → ${p.previewDir.replace(ROOT + '/', '')}`);
}

async function thumb(id: string) {
  const { p } = await load(id);
  const { files } = await renderStills({ compositionId: `${id.replace(/_/g, '-')}-thumb`, frames: [0], outDir: p.previewDir, scale: 2 / 3, prefix: 'thumb-' });
  const out = join(p.previewDir, 'thumbnail.png'); copyFileSync(files[0], out); rmSync(files[0]);
  log(`küçük resim → ${out.replace(ROOT + '/', '')}`);
}

async function render(id: string) {
  const { meta } = await load(id); await ensureVoice(id);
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
  const spec = { durationSec: totalSec(al), width: 1920 * scale, height: 1080 * scale, fps: preset.fps, scenes: timed.map((s) => ({ id: s.id, startSec: s.startSec, endSec: s.endSec })), words: al.words };
  if (!existsSync(p.publicVoice)) await prepare(id);
  const res = qcVideo({ video: file, spec, sourceAudio: p.publicVoice, framesDir: join(p.work, 'qc-frames') });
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

/** Stil denemesi: DENEME-<stil> kompozisyonu (VID_001 ilk sahneleri) taslak kalitede → outputs/test/DENEME-<stil>.mp4 */
async function deneme(style: string) {
  await prepare('VID_001');
  const out = join(ROOT, 'outputs', 'test', `DENEME-${style}.mp4`);
  await renderVideo({ compositionId: `DENEME-${style}`, inputProps: {}, outFile: out, preset: PRESETS[flags.preset ?? 'draft'] });
  console.log(out);
}

const cmds: Record<string, (id: string) => Promise<void>> = { check, prepare, export: exportAll, thumb, stills, render, qc, done, deneme };
if (!cmds[cmd] || !id) { console.log(readFileSync(__filename, 'utf8').split('*/')[0]); process.exit(cmd ? 1 : 0); }
cmds[cmd](id).catch((e) => { console.error(e); process.exit(1); });
