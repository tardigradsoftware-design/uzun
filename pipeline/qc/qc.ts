/**
 * Quality control for a rendered video. Every check returns pass/warn/fail with evidence.
 * A video is "finished" only when there are no FAILs (warnings are reviewed by the director).
 */
import { existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { spawnSync } from 'node:child_process';
import { run } from '../lib/exec';
import { decodePCM, rmsEnvelope, loudness } from '../audio/analyze';
import type { Storyboard } from '../../src/engine/schema';
import { computeTimeline } from '../../src/engine/timeline';
import { resolveStyle } from '../../src/design/styles';
import { PUBLIC } from '../lib/paths';
import { checkLicenses } from '../assets/registry';

/**
 * Visual-content timeline: grayscale 160x90 frames at 4 fps; "ink" = share of pixels that differ from the
 * frame's dominant tone (works for dark AND light designs, unlike blackdetect). The caption band (bottom 20%)
 * is excluded so subtitles cannot mask an empty scene.
 */
export function inkTimeline(video: string, sampleFps = 4) {
  const W = 160, H = 90;
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', video, '-vf', `fps=${sampleFps},scale=${W}:${H},format=gray`, '-f', 'rawvideo', '-'], { maxBuffer: 1024 * 1024 * 1024 });
  const buf = r.stdout as Buffer;
  const n = Math.floor(buf.length / (W * H));
  const rows = Math.floor(H * 0.8);
  const out: Array<{ t: number; ink: number; faint: number; mean: number; max: number }> = [];
  for (let f = 0; f < n; f++) {
    const hist = new Uint32Array(256);
    let sum = 0, max = 0;
    const off = f * W * H;
    for (let i = 0; i < W * rows; i++) { const v = buf[off + i]; hist[v]++; sum += v; if (v > max) max = v; }
    let acc = 0, med = 0;
    for (let v = 0; v < 256; v++) { acc += hist[v]; if (acc >= (W * rows) / 2) { med = v; break; } }
    let ink = 0, faint = 0;
    for (let v = 0; v < 256; v++) { const d = Math.abs(v - med); if (d > 20) ink += hist[v]; if (d > 12) faint += hist[v]; }
    out.push({ t: f / sampleFps, ink: ink / (W * rows), faint: faint / (W * rows), mean: sum / (W * rows), max });
  }
  return out;
}

function runsWhere<T extends { t: number }>(arr: T[], pred: (x: T) => boolean, step: number) {
  const res: Array<{ start: number; end: number }> = [];
  let s: number | null = null;
  arr.forEach((x, i) => { if (pred(x)) { if (s === null) s = x.t; } else if (s !== null) { res.push({ start: s, end: arr[i - 1].t + step }); s = null; } });
  if (s !== null) res.push({ start: s, end: arr[arr.length - 1].t + step });
  return res;
}

export type Check = { name: string; status: 'pass' | 'warn' | 'fail'; detail: string; data?: unknown };

const ff = (args: string[]) => spawnSync('ffmpeg', ['-hide_banner', '-nostats', ...args], { encoding: 'utf8', maxBuffer: 1024 * 1024 * 256 }).stderr ?? '';

export function qcVideo(opts: { video: string; storyboard?: Storyboard; sourceAudio?: string; expected?: { width: number; height: number; fps: number }; assetsRegistry?: string; framesDir?: string }): { checks: Check[]; ok: boolean } {
  const checks: Check[] = [];
  const add = (c: Check) => checks.push(c);
  const { video, storyboard: sb } = opts;
  if (!existsSync(video)) return { checks: [{ name: 'file', status: 'fail', detail: 'output missing' }], ok: false };

  // 1. container / streams
  const probe = JSON.parse(run('ffprobe', ['-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', video]).replace(/^[^{]*/, ''));
  const v = probe.streams.find((s: any) => s.codec_type === 'video');
  const a = probe.streams.find((s: any) => s.codec_type === 'audio');
  const dur = parseFloat(probe.format.duration);
  const [fn, fd] = String(v?.r_frame_rate ?? '0/1').split('/').map(Number);
  const fps = fn / (fd || 1);
  const exp = opts.expected ?? (sb ? { width: sb.format.width, height: sb.format.height, fps: sb.format.fps } : null);
  add({ name: 'integrity', status: v ? 'pass' : 'fail', detail: v ? `${v.codec_name} ${v.pix_fmt}, ${probe.format.format_name}` : 'no video stream' });
  // full decode test catches truncated/corrupt files
  const dec = ff(['-v', 'error', '-i', video, '-f', 'null', '-']);
  add({ name: 'decode', status: dec.trim() ? 'fail' : 'pass', detail: dec.trim() ? dec.trim().slice(0, 400) : 'full decode without errors' });
  if (exp) {
    add({ name: 'resolution', status: v.width === exp.width && v.height === exp.height ? 'pass' : 'fail', detail: `${v.width}x${v.height} (expected ${exp.width}x${exp.height})` });
    add({ name: 'framerate', status: Math.abs(fps - exp.fps) < 0.01 ? 'pass' : 'fail', detail: `${fps.toFixed(3)} fps (expected ${exp.fps})` });
  }
  if (sb) {
    const diff = Math.abs(dur - sb.audio.durationSec);
    add({ name: 'duration', status: diff <= 1.5 / (exp?.fps ?? 30) + 0.05 ? 'pass' : diff < 0.5 ? 'warn' : 'fail', detail: `${dur.toFixed(3)}s vs narration ${sb.audio.durationSec.toFixed(3)}s (Δ ${(diff * 1000).toFixed(0)} ms)` });
  }
  add({ name: 'audio-present', status: a ? 'pass' : sb?.audio.src ? 'fail' : 'warn', detail: a ? `${a.codec_name} ${a.sample_rate}Hz ${a.channels}ch ${Math.round((a.bit_rate ?? 0) / 1000)}kbps` : 'no audio stream' });

  // 2. audio sync vs supplied narration (envelope cross-correlation)
  if (a && opts.sourceAudio && existsSync(opts.sourceAudio)) {
    const sr = 16000;
    const e1 = rmsEnvelope(decodePCM(opts.sourceAudio, sr), sr, 100);
    const e2 = rmsEnvelope(decodePCM(video, sr), sr, 100);
    const n = Math.min(e1.length, e2.length, 100 * 120);
    let best = 0, bestLag = 0;
    const m1 = e1.slice(0, n).reduce((s, x) => s + x, 0) / n, m2 = e2.slice(0, n).reduce((s, x) => s + x, 0) / n;
    for (let lag = -50; lag <= 50; lag++) {
      let s = 0;
      for (let i = Math.max(0, -lag); i < n - Math.max(0, lag); i++) s += (e1[i] - m1) * (e2[i + lag] - m2);
      if (s > best) { best = s; bestLag = lag; }
    }
    const ms = bestLag * 10;
    add({ name: 'audio-sync', status: Math.abs(ms) <= 20 ? 'pass' : Math.abs(ms) <= 45 ? 'warn' : 'fail', detail: `rendered audio offset vs source: ${ms} ms (±10 ms resolution)` });
    const lsrc = loudness(opts.sourceAudio), lout = loudness(video);
    // BS.1770 sums channels: a mono voice duplicated to stereo measures +3.01 LU without any change to the signal
    const srcCh = parseInt(run('ffprobe', ['-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=channels', '-of', 'csv=p=0', opts.sourceAudio]).trim(), 10);
    const comp = srcCh === 1 && a.channels === 2 ? 3.01 : 0;
    const dl = lsrc.integratedLUFS !== null && lout.integratedLUFS !== null ? Math.abs(lsrc.integratedLUFS + comp - lout.integratedLUFS) : null;
    add({ name: 'audio-fidelity', status: dl === null ? 'warn' : dl <= 0.6 || sb?.audio.music ? 'pass' : 'warn', detail: `source ${lsrc.integratedLUFS} LUFS${comp ? ' (mono, +3.01 LU as dual-mono)' : ''} → output ${lout.integratedLUFS} LUFS (Δ ${dl?.toFixed(2)} LU), true peak ${lout.truePeakDBTP} dBFS` });
    if (lout.truePeakDBTP !== null && lout.truePeakDBTP > -0.1) add({ name: 'clipping', status: 'warn', detail: `true peak ${lout.truePeakDBTP} dBFS` });
  }

  // 3. black / empty frames (ink coverage) and freezes
  const ink = inkTimeline(video);
  const step = 0.25;
  const blacks = runsWhere(ink, (x) => x.mean < 10 && x.max < 28, step).filter((b) => !(b.end >= dur - 0.7));
  add({ name: 'black-frames', status: blacks.length ? 'fail' : 'pass', detail: blacks.length ? `black at ${blacks.map((b) => `${b.start.toFixed(2)}-${b.end.toFixed(2)}s`).join(', ')}` : 'no unintended black frames' });
  const empty = runsWhere(ink, (x) => x.faint < 0.0015, step).filter((r) => r.end - r.start >= 1.0 && r.end < dur - 0.7);
  const sparse = runsWhere(ink, (x) => x.ink < 0.003, step).filter((r) => r.end - r.start >= 1.5 && r.end < dur - 0.7);
  add({ name: 'empty-frames', status: empty.length ? 'fail' : sparse.length ? 'warn' : 'pass', detail: empty.length ? `visually empty ≥1s: ${empty.map((b) => `${b.start.toFixed(1)}-${b.end.toFixed(1)}s`).join(', ')}` : sparse.length ? `low-contrast / sparse ≥1.5s (review): ${sparse.map((b) => `${b.start.toFixed(1)}-${b.end.toFixed(1)}s`).join(', ')}` : `content on screen throughout (min ink ${(Math.min(...ink.map((x) => x.ink)) * 100).toFixed(2)}%)`, data: { inkMean: ink.reduce((a, x) => a + x.ink, 0) / ink.length } });
  const fz = ff(['-i', video, '-vf', 'freezedetect=n=0.0008:d=2.5', '-an', '-f', 'null', '-']);
  const freezes = [...fz.matchAll(/freeze_start: ([\d.]+)[\s\S]*?freeze_end: ([\d.]+)/g)].map((m) => ({ start: +m[1], end: +m[2] }));
  add({ name: 'static-frames', status: freezes.length ? 'warn' : 'pass', detail: freezes.length ? `static ≥2.5s at ${freezes.map((f) => `${f.start.toFixed(1)}-${f.end.toFixed(1)}s`).join(', ')} (motion should never fully stop)` : 'motion present throughout', data: freezes });

  // 4. per-scene blank check + review frames
  if (sb) {
    const tl = computeTimeline(sb, resolveStyle(sb.style.name));
    const framesDir = opts.framesDir ?? join(dirname(video), 'qc-frames');
    mkdirSync(framesDir, { recursive: true });
    const blank: string[] = [];
    tl.scenes.forEach((s, i) => {
      const tsec = ((s.boundaryStart + s.boundaryEnd) / 2) / sb.format.fps;
      const out = join(framesDir, `scene-${String(i + 1).padStart(2, '0')}.png`);
      ff(['-y', '-ss', tsec.toFixed(3), '-i', video, '-frames:v', '1', '-vf', 'scale=640:-2', out]);
      const k = ink.reduce((best, x) => (Math.abs(x.t - tsec) < Math.abs(best.t - tsec) ? x : best), ink[0]);
      if (!k || k.faint < 0.002) blank.push(`${sb.scenes[i].id}@${tsec.toFixed(1)}s`);
    });
    add({ name: 'blank-scenes', status: blank.length ? 'fail' : 'pass', detail: blank.length ? `near-uniform frames: ${blank.join(', ')}` : `${tl.scenes.length} scene midpoints have visual content`, data: { framesDir } });

    // 5. timing sanity
    const issues: string[] = [];
    const sorted = [...sb.scenes].sort((x, y) => x.start - y.start);
    sorted.forEach((s, i) => {
      if (s.end - s.start < 1.2) issues.push(`${s.id} very short (${(s.end - s.start).toFixed(2)}s)`);
      if (i > 0 && Math.abs(s.start - sorted[i - 1].end) > 0.05) issues.push(`gap/overlap before ${s.id}`);
    });
    if (sorted[0].start > 0.05) issues.push('first scene does not start at 0');
    if (Math.abs(sorted[sorted.length - 1].end - sb.audio.durationSec) > 0.1) issues.push('last scene does not end at audio end');
    add({ name: 'scene-timing', status: issues.some((x) => x.includes('gap')) ? 'fail' : issues.length ? 'warn' : 'pass', detail: issues.length ? issues.join('; ') : `${sb.scenes.length} contiguous scenes covering the narration` });

    // 6. caption / word timing sanity
    const w = sb.words;
    const bad = w.filter((x, i) => x.end < x.start || (i && x.start < w[i - 1].start - 0.001) || x.end > sb.audio.durationSec + 0.05);
    add({ name: 'subtitle-sync', status: w.length === 0 ? (sb.captions.mode === 'none' ? 'pass' : 'warn') : bad.length ? 'fail' : 'pass', detail: w.length ? `${w.length} timed words, ${bad.length} invalid; captions mode ${sb.captions.mode}` : 'no word timings' });

    // 7. missing assets referenced by scenes
    const refs: string[] = [];
    const walk = (o: any) => { if (!o || typeof o !== 'object') return; for (const [k, val] of Object.entries(o)) { if (typeof val === 'string' && (k === 'src' || k.endsWith('Src')) && !val.startsWith('http')) refs.push(val); else walk(val); } };
    walk(sb.scenes); if (sb.audio.src) refs.push(sb.audio.src); if (sb.audio.music) refs.push(sb.audio.music.src); sb.audio.sfx?.forEach((s) => refs.push(s.src));
    const missing = refs.filter((r) => !existsSync(join(PUBLIC, r)));
    add({ name: 'assets-present', status: missing.length ? 'fail' : 'pass', detail: missing.length ? `missing: ${missing.join(', ')}` : `${refs.length} referenced files present` });
  }

  // 8. licensing
  if (opts.assetsRegistry) { const lic = checkLicenses(opts.assetsRegistry); add({ name: 'asset-licenses', status: lic.problems.length ? 'fail' : 'pass', detail: lic.problems.length ? lic.problems.join('; ') : `${lic.count} registered assets, all licenses cleared` }); }

  // 9. size / bitrate
  const size = statSync(video).size;
  const mbps = (size * 8) / dur / 1e6;
  add({ name: 'file-size', status: mbps < 1 ? 'warn' : 'pass', detail: `${(size / 1e6).toFixed(1)} MB, ${mbps.toFixed(1)} Mbit/s average` });

  return { checks, ok: !checks.some((c) => c.status === 'fail') };
}

export function writeQcReport(checks: Check[], file: string, meta: Record<string, unknown> = {}) {
  writeFileSync(file, JSON.stringify({ ...meta, checks, ok: !checks.some((c) => c.status === 'fail') }, null, 2));
  const icon = (s: Check['status']) => (s === 'pass' ? '✅' : s === 'warn' ? '⚠️' : '❌');
  const md = [`# QC report`, '', ...Object.entries(meta).map(([k, v]) => `- **${k}**: ${v}`), '', '| | check | detail |', '|---|---|---|', ...checks.map((c) => `| ${icon(c.status)} | ${c.name} | ${c.detail.replace(/\|/g, '/')} |`)].join('\n');
  writeFileSync(file.replace(/\.json$/, '.md'), md + '\n');
  return md;
}
