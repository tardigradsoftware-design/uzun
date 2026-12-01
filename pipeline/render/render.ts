/**
 * Programmatic rendering: bundle once (cached per process), select composition with input props,
 * render video / stills. Concurrency defaults to CPU count; reports throughput.
 */
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition, ensureBrowser } from '@remotion/renderer';
import { cpus } from 'node:os';
import { join } from 'node:path';
import { ROOT, ensureDir } from '../lib/paths';
import { log } from '../lib/exec';
import { browserExecutable, chromiumOptions } from './browser';
import { PRESETS, RenderPreset } from './presets';

let bundleCache: Promise<string> | null = null;
export function getBundle(): Promise<string> {
  if (!bundleCache) {
    log('bundling…');
    bundleCache = bundle({ entryPoint: join(ROOT, 'src', 'index.ts'), publicDir: join(ROOT, 'public'), onProgress: () => undefined });
  }
  return bundleCache;
}

async function compose(id: string, inputProps: Record<string, unknown>) {
  const serveUrl = await getBundle();
  const exe = browserExecutable();
  if (!exe) await ensureBrowser();
  const composition = await selectComposition({ serveUrl, id, inputProps, browserExecutable: exe, chromiumOptions, logLevel: 'error', timeoutInMilliseconds: 120000 });
  return { serveUrl, composition, exe };
}

export async function renderVideo(opts: { compositionId?: string; inputProps?: Record<string, unknown>; outFile: string; preset?: RenderPreset | string; concurrency?: number; frameRange?: [number, number]; muted?: boolean; onWarn?: (text: string) => void }) {
  const preset = typeof opts.preset === 'string' ? PRESETS[opts.preset] : opts.preset ?? PRESETS['1080p30'];
  const { serveUrl, composition, exe } = await compose(opts.compositionId ?? 'Storyboard', opts.inputProps ?? {});
  const t0 = Date.now();
  let last = 0;
  ensureDir(join(opts.outFile, '..'));
  await renderMedia({
    serveUrl, composition, outputLocation: opts.outFile, inputProps: opts.inputProps ?? {}, codec: preset.codec, crf: preset.crf, x264Preset: preset.x264Preset,
    audioBitrate: preset.audioBitrate, audioCodec: 'aac', pixelFormat: 'yuv420p', imageFormat: 'jpeg', jpegQuality: preset.jpegQuality, scale: preset.scale ?? 1,
    concurrency: opts.concurrency ?? Math.max(1, cpus().length), browserExecutable: exe, chromiumOptions, frameRange: opts.frameRange ?? null, muted: opts.muted,
    timeoutInMilliseconds: 180000, logLevel: 'error', colorSpace: 'bt709',
    onBrowserLog: opts.onWarn ? (l) => { if (l.text.includes('[taşma]')) opts.onWarn!(l.text); } : undefined,
    onProgress: ({ progress, renderedFrames }) => {
      const pct = Math.floor(progress * 100);
      if (pct >= last + 10) { last = pct; const s = (Date.now() - t0) / 1000; log(`render ${pct}% (${renderedFrames} frames, ${(renderedFrames / Math.max(0.1, s)).toFixed(1)} fps)`); }
    },
  });
  const secs = (Date.now() - t0) / 1000;
  log(`rendered ${composition.durationInFrames} frames in ${secs.toFixed(1)}s → ${opts.outFile}`);
  return { seconds: secs, frames: composition.durationInFrames, fps: composition.fps, width: composition.width * (preset.scale ?? 1), height: composition.height * (preset.scale ?? 1) };
}

export async function renderStills(opts: { compositionId?: string; inputProps?: Record<string, unknown>; frames: number[]; outDir: string; scale?: number; prefix?: string }) {
  const { serveUrl, composition, exe } = await compose(opts.compositionId ?? 'Storyboard', opts.inputProps ?? {});
  ensureDir(opts.outDir);
  const files: string[] = [];
  for (const f of opts.frames) {
    const frame = Math.max(0, Math.min(composition.durationInFrames - 1, Math.round(f)));
    const file = join(opts.outDir, `${opts.prefix ?? 'f'}${String(frame).padStart(5, '0')}.png`);
    await renderStill({ serveUrl, composition, output: file, frame, inputProps: opts.inputProps ?? {}, browserExecutable: exe, chromiumOptions, scale: opts.scale ?? 1, logLevel: 'error', timeoutInMilliseconds: 120000 });
    files.push(file);
  }
  return { files, composition };
}

/** Yalnızca ses (kayıpsız WAV): parçalı render'da ses bölünmez, tek seferde alınır. */
export async function renderAudio(opts: { compositionId: string; inputProps?: Record<string, unknown>; outFile: string }) {
  const { serveUrl, composition, exe } = await compose(opts.compositionId, opts.inputProps ?? {});
  ensureDir(join(opts.outFile, '..'));
  await renderMedia({ serveUrl, composition, outputLocation: opts.outFile, inputProps: opts.inputProps ?? {}, codec: 'wav', browserExecutable: exe, chromiumOptions, logLevel: 'error', timeoutInMilliseconds: 180000, concurrency: Math.max(1, cpus().length) });
  log(`ses → ${opts.outFile}`);
}
