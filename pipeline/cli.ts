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
 *   chunk  <ID> --preset P --part i --parts n   parçalı render: i. kare aralığı, sessiz → outputs/chunks/<ID>-<i>.mp4 (yalnızca CI)
 *   audio  <ID> --preset P                       tüm sesi tek seferde (WAV) → outputs/chunks/<ID>-audio.wav (yalnızca CI)
 *   merge  <ID> --preset P --parts n             parçaları kayıpsız birleştir + ses → outputs/uzun/"ID - Başlık.mp4"
 */
import { copyFileSync, existsSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, ensureDir, isShort, videoPaths } from './lib/paths';
import { log } from './lib/exec';
import { renderAudio, renderStills, renderVideo } from './render/render';
import { contactSheetFromImages } from './render/contactSheet';
import { PRESETS } from './render/presets';
import { qcVideo, writeQcReport } from './qc/qc';
import { timeScenes, totalSec, TAIL_SEC, type Alignment } from '../src/sync/timeline';
import { buildCues, toSrt, toVtt } from '../src/sync/captions';
import { applySpeed, speedMap, type SpeedPlan } from '../src/sync/speed';
import { checkShots, endWindow, timeShots, type Shot, type TempoMeta } from '../src/tempo/engine';
import { run } from './lib/exec';

const [, , cmd, id, ...rest] = process.argv;
const flags: Record<string, string> = {};
for (let i = 0; i < rest.length; i++) if (rest[i].startsWith('--')) flags[rest[i].slice(2)] = rest[i + 1] && !rest[i + 1].startsWith('--') ? rest[++i] : 'true';

const readJSON = <T,>(f: string): T => JSON.parse(readFileSync(f, 'utf8'));
const writeJSON = (f: string, d: unknown) => { ensureDir(join(f, '..')); writeFileSync(f, JSON.stringify(d, null, 2) + '\n'); };
const safe = (s: string) => s.replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, ' ').trim();

async function load(id: string) {
  const p = videoPaths(id);
  const sbMod = await import(join(ROOT, 'src', 'compositions', id, 'storyboard.tsx'));
  const meta = sbMod.META as TempoMeta;
  const raw = readJSON<Alignment>(p.alignment);
  const speed = meta.speed as SpeedPlan | undefined;
  const al = applySpeed(raw, speed);
  const timed = timeShots(al, sbMod.SHOTS as Shot[]);
  return { p, raw, speed, al, timed, meta };
}
const outName = (meta: { id: string; title: string }) => `${meta.id} - ${safe(meta.title)}.mp4`;
/** çıktı klasörü: taslak → test, kısa → kisa, uzun → uzun */
const outDir = (id: string, preset: string) => (preset === 'draft' ? 'test' : isShort(id) ? 'kisa' : 'uzun');

/** Static check: every at('…')/end('…') phrase inside scene S## must exist in that scene's words. */
async function check(id: string) {
  const { al, timed } = await load(id);
  const errs = checkShots(al, timed);
  if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
  const long = timed.filter((s) => s.endSec - s.startSec > 9).map((s) => `${s.id} ${(s.endSec - s.startSec).toFixed(1)} sn`);
  log(`${id}: ${timed.length} çekim, tüm senkron ifadeleri bulundu ✓${long.length ? ` · uzun çekimler: ${long.join(', ')}` : ''}`);
}

async function exportAll(id: string) {
  const { p, al, timed, meta } = await load(id);
  const shots = timed.map((s) => ({ id: s.id, at: s.at, startSec: +s.startSec.toFixed(3), endSec: +s.endSec.toFixed(3), chapter: s.chapter ?? null, narration: s.text }));
  writeJSON(p.storyboard, { id, title: meta.title, category: meta.category, durationSec: al.durationSec, shots });
  const fmt = (x: number) => `${Math.floor(x / 60)}:${(x % 60).toFixed(1).padStart(4, '0')}`;
  const md = [`# ${id} — ${meta.title}`, '', `Kategori: ${meta.category} · Süre: ${fmt(al.durationSec)} · ${shots.length} çekim`, '', '| # | Zaman | Bölüm | Seslendirme |', '|---|---|---|---|',
    ...shots.map((s) => `| ${s.id} | ${fmt(s.startSec)}–${fmt(s.endSec)} | ${s.chapter ?? ''} | ${s.narration.replace(/\|/g, '/')} |`)].join('\n');
  ensureDir(join(p.storyboardMd, '..')); writeFileSync(p.storyboardMd, md + '\n');
  const mmss = (x: number) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
  const ch = ['0:00 Giriş', ...timed.filter((s) => s.chapter).map((s) => `${mmss(s.startSec)} ${s.chapter}`), `${mmss(al.durationSec)} Kapanış`];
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
  const { p, timed, al, meta } = await load(id); await ensureVoice(id);
  const fps = 30; const dir = join(p.previewDir, 'stills');
  const step = Math.max(1, Math.ceil(timed.length / 12));
  const frames = timed.filter((_, k) => k % step === 0).map((s) => Math.round(((s.startSec + s.endSec) / 2) * fps));
  const end = endWindow(meta, al).start; if (!isShort(id)) frames.push(Math.round((end + 2.6) * fps), Math.round((end + 6.5) * fps));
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
  const out = join(ROOT, 'outputs', outDir(id, preset.name), outName(meta));
  const warns = new Map<string, number[]>();
  const r = await renderVideo({ compositionId: id.replace(/_/g, '-'), inputProps: { fps: preset.fps }, outFile: out, preset, onWarn: (t) => { const m = t.match(/\[taşma\] (.*) t=(\d+) → (.*)$/); const k = m ? `${m[1]} → ${m[3]}` : t; const v = warns.get(k) ?? []; v.push(m ? +m[2] : 0); warns.set(k, v); } });
  // ekran dışına taşan yazı raporu (kare sayısıyla; giriş animasyonundaki 1–2 karelik değmeler de listelenir)
  const lines = [...warns.entries()].map(([k, v]) => `${v.length} kare (t ${Math.min(...v)}–${Math.max(...v)}) · ${k}`).sort((a, b) => parseInt(b) - parseInt(a));
  ensureDir(join(ROOT, 'logs', id)); writeFileSync(join(ROOT, 'logs', id, 'overflow.txt'), lines.length ? lines.join('\n') + '\n' : 'taşma yok\n');
  console.error(lines.length ? `UYARI: ${lines.length} taşma kaydı → logs/${id}/overflow.txt\n${lines.slice(0, 30).join('\n')}` : 'taşma yok ✓');
  writeJSON(join(ROOT, 'logs', id, `render-${preset.name}.json`), { ...r, file: out.replace(ROOT + '/', ''), at: new Date().toISOString() });
  console.log(out);
}

async function qc(id: string) {
  const { p, al, timed, meta } = await load(id);
  const file = flags.file; if (!file) throw new Error('--file gerekli');
  const preset = PRESETS[flags.preset ?? '1080p30'];
  const scale = preset.scale ?? 1;
  const spec = { durationSec: endWindow(meta, al).total, width: (isShort(id) ? 1080 : 1920) * scale, height: (isShort(id) ? 1920 : 1080) * scale, fps: preset.fps, scenes: timed.map((s) => ({ id: s.id, startSec: s.startSec, endSec: s.endSec })), words: al.words };
  if (!existsSync(p.publicVoice)) await prepare(id);
  const res = qcVideo({ video: file, spec, sourceAudio: p.publicVoice, framesDir: join(p.work, 'qc-frames') });
  ensureDir(join(p.qcReport, '..'));
  writeQcReport(res.checks, p.qcReport.replace(/\.md$/, '.json'), { video: id, file: file.replace(ROOT + '/', ''), preset: preset.name });
  log(`QC ${res.ok ? 'geçti' : 'KALDI'} → ${p.qcReport.replace(ROOT + '/', '')}`);
  if (!res.ok) process.exit(2);
}

async function done(id: string) {
  const { meta } = await load(id); const preset = PRESETS[flags.preset ?? '1080p30'];
  const out = join(ROOT, 'outputs', outDir(id, preset.name), outName(meta));
  console.log(existsSync(out) && existsSync(join(ROOT, 'logs', id, `render-${preset.name}.json`)) ? 'yes' : 'no');
}

/** Parçalı final render. Kare aralıkları bitişik (atlama/tekrar yok); her parça aynı kodlayıcı ayarlarıyla, anahtar kareyle başlar. */
const CHUNKS = join(ROOT, 'outputs', 'chunks');
async function frameCount(id: string, fps: number) { const { al, meta } = await load(id); return Math.ceil(endWindow(meta, al).total * fps); }
async function chunk(id: string) {
  const preset = PRESETS[flags.preset ?? '1080p60']; const i = Number(flags.part), n = Number(flags.parts);
  await ensureVoice(id); const N = await frameCount(id, preset.fps);
  const a = Math.floor((i * N) / n), b = Math.floor(((i + 1) * N) / n) - 1;
  const out = join(CHUNKS, `${id}-${String(i).padStart(2, '0')}.mp4`);
  await renderVideo({ compositionId: id.replace(/_/g, '-'), inputProps: { fps: preset.fps }, outFile: out, preset, frameRange: [a, b], muted: true });
  log(`${id} parça ${i + 1}/${n}: kare ${a}–${b} → ${out.replace(ROOT + '/', '')}`);
}
async function audio(id: string) {
  const preset = PRESETS[flags.preset ?? '1080p60']; await ensureVoice(id);
  await renderAudio({ compositionId: id.replace(/_/g, '-'), inputProps: { fps: preset.fps }, outFile: join(CHUNKS, `${id}-audio.wav`) });
}
async function merge(id: string) {
  const { meta } = await load(id); const preset = PRESETS[flags.preset ?? '1080p60']; const n = Number(flags.parts);
  const parts = Array.from({ length: n }, (_, i) => join(CHUNKS, `${id}-${String(i).padStart(2, '0')}.mp4`));
  parts.forEach((f) => { if (!existsSync(f)) throw new Error(`parça yok: ${f}`); });
  const list = join(CHUNKS, `${id}-list.txt`); writeFileSync(list, parts.map((f) => `file '${f}'`).join('\n') + '\n');
  const out = join(ROOT, 'outputs', outDir(id, preset.name), outName(meta)); ensureDir(join(out, '..'));
  // video: yeniden sıkıştırma yok (-c:v copy); ses: kayıpsız WAV → AAC 320k; web için baştan oynatma (faststart)
  run('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-i', join(CHUNKS, `${id}-audio.wav`), '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', preset.audioBitrate, '-ar', '48000', '-shortest', '-movflags', '+faststart', out]);
  writeJSON(join(ROOT, 'logs', id, `render-${preset.name}.json`), { parts: n, file: out.replace(ROOT + '/', ''), fps: preset.fps, width: preset.width, height: preset.height, at: new Date().toISOString() });
  console.log(out);
}

const cmds: Record<string, (id: string) => Promise<void>> = { check, prepare, export: exportAll, thumb, stills, render, qc, done, chunk, audio, merge };
if (!cmds[cmd] || !id) { console.log(readFileSync(__filename, 'utf8').split('*/')[0]); process.exit(cmd ? 1 : 0); }
cmds[cmd](id).catch((e) => { console.error(e); process.exit(1); });
