/**
 * Video engine CLI.  npm run vid -- <command> [args]
 *
 *   new <slug> --audio <file> --script <file> [--topic "..."] [--style auto|cinematic|…] [--format 1080p30|vertical30|4k30|…] [--captions phrase|karaoke|bold|minimal|none] [--lang tr]
 *   analyze <slug>                 audio analysis (duration, loudness, pauses)
 *   align <slug> [--model large-v3-turbo|base] [--proportional]
 *   plan <slug>                    semantic analysis → work/storyboard.json (draft for creative pass)
 *   validate <slug>                schema + timeline sanity
 *   stills <slug> [--scale 0.5]    one still per scene (+ contact sheet) for review before full render
 *   render <slug> [--preset 1080p30] [--out name.mp4] [--concurrency N]
 *   qc <slug> [--file out/x.mp4]
 *   produce <slug> [--preset …]    analyze → align → plan → stills → render → qc
 *   search-assets <query> [--source openverse|wikimedia]
 *   fetch-asset <slug> --url … --id … --license … [--author …] [--attribution …] [--scene sXX]
 *   credits <slug>
 *   from-dataset <VID_ID> --audio <mp3> [--short]   create a project from data/scripts.json (verbatim narration)
 *   doctor                         environment self-check
 *   selftest [--preset draft]      full end-to-end test on the synthetic fixture
 */
import { copyFileSync, existsSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { basename, extname, join } from 'node:path';
import { cpus, totalmem, freemem } from 'node:os';
import { projectPaths, ensureDir, ROOT } from './lib/paths';
import { log, warn, run } from './lib/exec';
import { analyzeAudio } from './audio/analyze';
import { alignNarration } from './align';
import { planStoryboard, Brief } from './planner/plan';
import { storyboardSchema, Storyboard } from '../src/engine/schema';
import { computeTimeline } from '../src/engine/timeline';
import { resolveStyle } from '../src/design/styles';
import { renderStills, renderVideo } from './render/render';
import { contactSheetFromImages, contactSheetFromVideo } from './render/contactSheet';
import { PRESETS } from './render/presets';
import { qcVideo, writeQcReport } from './qc/qc';
import { storyboardQc } from './qc/storyboardQc';
import { creditsMarkdown, fetchAsset } from './assets/registry';
import { searchOpenverse, searchWikimedia } from './assets/search';
import { availableModels, whisperAvailable, WHISPER_BIN } from './align/whisper';
import { browserExecutable } from './render/browser';
import { analyzeContent } from './analysis/contentAnalysis';
import { artDirection, sceneTypo } from './director/artDirection';

const [, , cmd, ...rest] = process.argv;
const flags: Record<string, string> = {};
const pos: string[] = [];
for (let i = 0; i < rest.length; i++) { if (rest[i].startsWith('--')) { const k = rest[i].slice(2); const v = rest[i + 1] && !rest[i + 1].startsWith('--') ? rest[++i] : 'true'; flags[k] = v; } else pos.push(rest[i]); }

const readJSON = <T,>(f: string): T => JSON.parse(readFileSync(f, 'utf8'));
const writeJSON = (f: string, d: unknown) => writeFileSync(f, JSON.stringify(d, null, 2));

function narrationFile(slug: string) {
  const p = projectPaths(slug);
  const f = existsSync(p.publicDir) ? readdirSync(p.publicDir).find((x) => x.startsWith('narration.')) : undefined;
  if (!f) throw new Error(`No narration audio for ${slug}. Run: vid new ${slug} --audio <file> --script <file>`);
  return { abs: join(p.publicDir, f), rel: `${p.publicRel}/${f}` };
}

async function cmdNew(slug: string) {
  const p = projectPaths(slug);
  [p.input, p.work, p.out, p.publicDir].forEach(ensureDir);
  if (!flags.audio || !flags.script) throw new Error('--audio and --script are required');
  const ext = extname(flags.audio).toLowerCase() || '.wav';
  copyFileSync(flags.audio, join(p.input, 'narration' + ext));           // pristine archival copy
  copyFileSync(flags.audio, join(p.publicDir, 'narration' + ext));       // served to the renderer (byte-identical)
  copyFileSync(flags.script, p.script);
  const brief: Brief = { topic: flags.topic, title: flags.title, language: flags.lang ?? 'tr', style: (flags.style as any) ?? 'auto', format: flags.format ?? '1080p30', captions: (flags.captions as any) ?? 'phrase', music: flags.music, notes: flags.notes };
  writeJSON(p.brief, brief);
  log(`project ${slug} created → ${p.dir}`);
}

async function cmdAnalyze(slug: string) {
  const p = projectPaths(slug);
  const a = analyzeAudio(narrationFile(slug).abs);
  writeJSON(p.analysis, a);
  log(`audio: ${a.probe.durationSec.toFixed(2)}s ${a.probe.codec} ${a.probe.sampleRate}Hz, ${a.loudness.integratedLUFS} LUFS, ${a.speech.length} speech segments, ${a.silences.length} pauses`);
  return a;
}

async function cmdAlign(slug: string) {
  const p = projectPaths(slug);
  const brief = readJSON<Brief>(p.brief);
  const analysis = existsSync(p.analysis) ? readJSON<any>(p.analysis) : await cmdAnalyze(slug);
  const al = await alignNarration({ audioFile: narrationFile(slug).abs, script: readFileSync(p.script, 'utf8'), lang: brief.language ?? 'tr', workDir: p.work, model: flags.model, forceProportional: flags.proportional === 'true', analysis });
  writeJSON(p.alignment, al);
  log(`alignment quality: ${JSON.stringify({ ...al.quality, asrText: undefined })}`);
  return al;
}

async function cmdPlan(slug: string) {
  const p = projectPaths(slug);
  const brief = readJSON<Brief>(p.brief);
  const al = existsSync(p.alignment) ? readJSON<any>(p.alignment) : await cmdAlign(slug);
  const { storyboard, analysis } = planStoryboard(al, brief, { slug, audioSrc: narrationFile(slug).rel, scriptText: readFileSync(p.script, 'utf8') });
  // fresh typographic art direction for THIS video (content-driven, anti-repetition)
  const vidId = slug.replace(/^vid-?/i, 'VID_').replace(/-short$/i, '').toUpperCase();
  const tad = artDirection(vidId, analyzeContent(vidId, readFileSync(p.script, 'utf8'), brief.title));
  storyboard.style.typo = tad;
  storyboard.scenes.forEach((sc) => { const d = sceneTypo(sc.type, tad); if (d) sc.typo = d; });
  log(`typographic art direction: ${tad.name}`);
  if (existsSync(p.storyboard) && flags.force !== 'true') { const draft = p.storyboard.replace(/\.json$/, '.draft.json'); writeJSON(draft, storyboard); warn(`storyboard.json exists (creative pass preserved) → new draft at ${draft}. Use --force to overwrite.`); }
  else writeJSON(p.storyboard, storyboard);
  writeJSON(p.scriptAnalysis, analysis.map((a) => ({ type: a.type, start: a.beat.start, end: a.beat.end, text: a.beat.text, reason: a.reason, tone: a.tone, score: a.score })));
  log(`planned ${storyboard.scenes.length} scenes, style=${storyboard.style.name}`);
  storyboard.scenes.forEach((s) => console.log(`  ${s.start.toFixed(1).padStart(6)}–${s.end.toFixed(1).padEnd(6)} ${s.type.padEnd(11)} ${(s.transitionIn?.kind ?? '').padEnd(14)} ${s.text?.slice(0, 70)}`));
  return storyboard;
}

function loadStoryboard(slug: string): Storyboard {
  const p = projectPaths(slug);
  return storyboardSchema.parse(readJSON(p.storyboard));
}

function cmdValidate(slug: string) {
  const sb = loadStoryboard(slug);
  const tl = computeTimeline(sb, resolveStyle(sb.style.name));
  const errs: string[] = [];
  tl.scenes.forEach((s, i) => { if (s.duration < 1) errs.push(`scene ${i} duration ${s.duration}`); });
  const total = tl.scenes.reduce((a, s) => a + s.duration, 0) - tl.scenes.reduce((a, s) => a + (s.transitionIn?.durationFrames ?? 0), 0);
  if (total !== tl.totalFrames) errs.push(`timeline frames ${total} ≠ audio frames ${tl.totalFrames}`);
  if (errs.length) throw new Error('validation failed: ' + errs.join('; '));
  const planChecks = storyboardQc(sb);
  const p = projectPaths(slug);
  ensureDir(p.out);
  console.log(writeQcReport(planChecks, join(p.out, 'plan-qc.json'), { storyboard: `${slug}/work/storyboard.json` }));
  if (planChecks.some((c) => c.status === 'fail') && flags['allow-fail'] !== 'true') throw new Error('plan QC failed (see out/plan-qc.md)');
  log(`storyboard valid: ${sb.scenes.length} scenes, ${tl.totalFrames} frames @${sb.format.fps}fps, style ${sb.style.name}`);
  return { sb, tl };
}

async function cmdStills(slug: string) {
  const p = projectPaths(slug);
  const { sb, tl } = cmdValidate(slug);
  const frames = tl.scenes.map((s) => Math.round(s.boundaryStart + (s.boundaryEnd - s.boundaryStart) * 0.62));
  const { files } = await renderStills({ inputProps: { storyboard: sb }, frames, outDir: p.stills, scale: parseFloat(flags.scale ?? '0.5') });
  const sheet = contactSheetFromImages(files, join(p.out, 'storyboard-contact.png'), sb.format.height > sb.format.width ? 6 : 4, sb.format.height > sb.format.width ? 270 : 480);
  log(`${files.length} scene stills → ${p.stills}\ncontact sheet → ${sheet}`);
}

async function cmdRender(slug: string) {
  const p = projectPaths(slug);
  const { sb } = cmdValidate(slug);
  const preset = PRESETS[flags.preset ?? ''] ?? Object.values(PRESETS).find((x) => x.width === sb.format.width && x.height === sb.format.height && x.fps === sb.format.fps) ?? PRESETS['1080p30'];
  // the storyboard is laid out at its own format; presets with `scale` upscale (4K) or downscale (draft)
  const outName = flags.out ?? `${slug}-${preset.name}.mp4`;
  const outFile = join(p.out, outName);
  const res = await renderVideo({ inputProps: { storyboard: sb }, outFile, preset: { ...preset, fps: sb.format.fps }, concurrency: flags.concurrency ? parseInt(flags.concurrency, 10) : undefined });
  writeJSON(join(p.out, outName.replace(/\.mp4$/, '.render.json')), { ...res, preset: preset.name, cpus: cpus().length, realtimeFactor: res.seconds / (res.frames / res.fps), renderedAt: new Date().toISOString() });
  log(`render speed: ${(res.frames / res.seconds).toFixed(2)} frames/s (${(res.seconds / (res.frames / res.fps)).toFixed(1)}× realtime)`);
  return { outFile, preset, res };
}

async function cmdQc(slug: string, file?: string, expected?: { width: number; height: number; fps: number }) {
  const p = projectPaths(slug);
  const sb = loadStoryboard(slug);
  const video = file ?? (flags.file ? join(p.dir, flags.file) : readdirSync(p.out).filter((f) => f.endsWith('.mp4')).map((f) => join(p.out, f)).sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0]);
  const exp = flags['no-resolution'] === 'true' ? undefined : expected;
  const { checks: c0, ok: ok0 } = qcVideo({ video, storyboard: sb, sourceAudio: narrationFile(slug).abs, expected: exp, assetsRegistry: p.assets, framesDir: join(p.out, 'qc-frames') });
  const checks = flags['no-resolution'] === 'true' ? c0.filter((c) => c.name !== 'resolution') : c0; const ok = ok0 || !checks.some((c) => c.status === 'fail');
  const sheet = contactSheetFromVideo(video, join(p.out, basename(video).replace(/\.mp4$/, '-contact.jpg')), 16, 4);
  const md = writeQcReport(checks, join(p.out, basename(video).replace(/\.mp4$/, '.qc.json')), { video: basename(video), contactSheet: basename(sheet) });
  console.log(md);
  writeFileSync(join(p.out, 'CREDITS.md'), creditsMarkdown(p.assets));
  if (!ok) { warn('QC FAILED'); process.exitCode = 2; } else log('QC passed');
  return ok;
}

async function cmdDoctor() {
  const ok = (b: boolean) => (b ? '✅' : '❌');
  const v = (c: string, a: string[]) => { try { return run(c, a).split('\n')[0].trim(); } catch { return 'missing'; } };
  console.log(`${ok(true)} node ${process.version}  cpus=${cpus().length}  mem=${(totalmem() / 1e9).toFixed(1)}GB (free ${(freemem() / 1e9).toFixed(1)}GB)`);
  console.log(`${ok(v('ffmpeg', ['-version']) !== 'missing')} ${v('ffmpeg', ['-version'])}`);
  const exe = browserExecutable(); console.log(`${ok(!!exe)} chromium: ${exe ?? 'none (Remotion would download one)'}`);
  console.log(`${ok(existsSync(WHISPER_BIN))} whisper.cpp: ${WHISPER_BIN}`);
  console.log(`${ok(whisperAvailable())} whisper models: ${availableModels().join(', ') || 'none'}`);
  console.log(`${ok(existsSync(join(ROOT, 'public', 'fonts')))} fonts synced to public/fonts`);
  const rp = JSON.parse(readFileSync(join(ROOT, 'node_modules', 'remotion', 'package.json'), 'utf8')).version;
  console.log(`${ok(true)} remotion ${rp}`);
}

(async () => {
  const slug = pos[0];
  switch (cmd) {
    case 'new': await cmdNew(slug); break;
    case 'analyze': await cmdAnalyze(slug); break;
    case 'align': await cmdAlign(slug); break;
    case 'plan': await cmdPlan(slug); break;
    case 'validate': cmdValidate(slug); break;
    case 'stills': await cmdStills(slug); break;
    case 'render': await cmdRender(slug); break;
    case 'qc': await cmdQc(slug); break;
    case 'produce': {
      await cmdAnalyze(slug); await cmdAlign(slug); await cmdPlan(slug); await cmdStills(slug);
      const { outFile, preset } = await cmdRender(slug);
      await cmdQc(slug, outFile, { width: preset.width, height: preset.height, fps: preset.fps });
      break;
    }
    case 'search-assets': {
      const q = pos.join(' ');
      const src = flags.source ?? 'openverse';
      const res = src === 'wikimedia' ? await searchWikimedia(q) : await searchOpenverse(q);
      res.slice(0, 15).forEach((r) => console.log(`${r.license.padEnd(14)} ${r.width}x${r.height}  ${r.title?.slice(0, 50)}\n   ${r.url}\n   by ${r.author ?? '?'}`));
      break;
    }
    case 'fetch-asset': {
      const p = projectPaths(slug);
      const rec = await fetchAsset({ url: flags.url, destDir: join(p.publicDir, 'assets'), publicRel: `${p.publicRel}/assets`, registry: p.assets, rec: { id: flags.id, type: (flags.type as any) ?? 'image', source: flags.source ?? new URL(flags.url).host, url: flags.url, author: flags.author, license: flags.license, attribution: flags.attribution, scenes: flags.scene ? flags.scene.split(',') : [], notes: flags.notes } });
      log(`asset ${rec.id} → public/${rec.file} (${rec.license})`);
      break;
    }
    case 'credits': console.log(creditsMarkdown(projectPaths(slug).assets)); break;
    case 'from-dataset': {
      // npm run vid -- from-dataset VID_005 --audio <mp3> [--format 1080p30|vertical30] [--short]
      const id = pos[0];
      const recs = JSON.parse(readFileSync(join(ROOT, 'data', 'scripts.json'), 'utf8')) as any[];
      const r = recs.find((x) => x.id === id);
      if (!r) throw new Error(`${id} not in data/scripts.json (run: npx tsx pipeline/dataset/import.ts)`);
      const short = flags.short === 'true';
      const s2 = `${id.toLowerCase().replace('_', '-')}${short ? '-short' : ''}`;
      const tmp = join(ROOT, 'projects', `.${s2}.script.txt`);
      writeFileSync(tmp, (short ? r.shortTts : r.longTts) + '\n');
      flags.script = tmp; flags.title = short ? r.shortTitle : r.longTitle; flags.topic = r.longTitle; flags.format = flags.format ?? (short ? 'vertical30' : '1080p30');
      await cmdNew(s2);
      const p = projectPaths(s2);
      writeJSON(join(p.work, 'content-analysis.json'), analyzeContent(id, short ? r.shortTts : r.longTts, flags.title));
      log(`${id} → projects/${s2} (script verbatim from dataset, content analysis in work/content-analysis.json)`);
      break;
    }
    case 'doctor': await cmdDoctor(); break;
    case 'selftest': {
      // end-to-end test with the synthetic (espeak) fixture — exercises every stage incl. render + QC
      flags.audio = join(ROOT, 'tests', 'fixtures', 'selftest-narration.wav'); flags.script = join(ROOT, 'tests', 'fixtures', 'selftest-script.txt');
      flags.topic = flags.topic ?? 'İnternetin kısa tarihi (otomatik test)'; flags.force = 'true';
      const s = slug ?? '_selftest';
      await cmdNew(s); await cmdAnalyze(s); await cmdAlign(s); await cmdPlan(s); await cmdStills(s);
      const { outFile, preset } = await cmdRender(s);
      await cmdQc(s, outFile, { width: preset.width, height: preset.height, fps: preset.fps });
      break;
    }
    default: console.log(readFileSync(__filename, 'utf8').split('*/')[0]);
  }
  process.exit(process.exitCode ?? 0);
})().catch((e) => { console.error('\x1b[31m✖\x1b[0m', e?.message ?? e); process.exit(1); });
