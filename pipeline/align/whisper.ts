/**
 * whisper.cpp (built from source in tools/whisper.cpp) — word-level timestamps via -ml 1 -sow + DTW.
 * Models live in tools/models (ggml). Default: large-v3-turbo (multilingual, strong Turkish).
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cpus } from 'node:os';
import { TOOLS } from '../lib/paths';
import { run, log } from '../lib/exec';

export const WHISPER_BIN = join(TOOLS, 'whisper.cpp', 'build', 'bin', 'whisper-cli');
const MODELS: Record<string, { file: string; dtw: string }> = {
  'large-v3-turbo': { file: 'ggml-large-v3-turbo.bin', dtw: 'large.v3.turbo' },
  'medium': { file: 'ggml-medium.bin', dtw: 'medium' },
  'small': { file: 'ggml-small.bin', dtw: 'small' },
  'base': { file: 'ggml-base.bin', dtw: 'base' },
};

export function availableModels() {
  return Object.entries(MODELS).filter(([, m]) => existsSync(join(TOOLS, 'models', m.file))).map(([k]) => k);
}
export const whisperAvailable = () => existsSync(WHISPER_BIN) && availableModels().length > 0;

export type AsrWord = { text: string; start: number; end: number; p?: number };

export function transcribe(wavFile: string, outBase: string, opts: { lang?: string; model?: string; prompt?: string } = {}): { words: AsrWord[]; model: string; text: string } {
  const models = availableModels();
  const model = opts.model && models.includes(opts.model) ? opts.model : models[0];
  if (!model) throw new Error('No whisper model in tools/models — run scripts/setup.sh');
  const m = MODELS[model];
  // 16 kHz mono PCM is what whisper.cpp expects
  const wav16 = outBase + '.16k.wav';
  run('ffmpeg', ['-y', '-v', 'error', '-i', wavFile, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', wav16]);
  const args = ['-m', join(TOOLS, 'models', m.file), '-f', wav16, '-l', opts.lang ?? 'auto', '-ojf', '-of', outBase, '-t', String(Math.max(1, cpus().length)), '-ml', '1', '-sow', '--dtw', m.dtw, '-np'];
  if (opts.prompt) args.push('--prompt', opts.prompt.slice(0, 600));
  log(`whisper ${model} (${opts.lang ?? 'auto'})…`);
  run(WHISPER_BIN, args);
  const j = JSON.parse(readFileSync(outBase + '.json', 'utf8'));
  const words: AsrWord[] = [];
  for (const seg of j.transcription ?? []) {
    const text = String(seg.text ?? '').trim();
    if (!text || /^\[.*\]$/.test(text)) continue;
    const toks = (seg.tokens ?? []).filter((t: any) => !String(t.text).startsWith('[_'));
    const p = toks.length ? toks.reduce((s: number, t: any) => s + (t.p ?? 0), 0) / toks.length : undefined;
    words.push({ text, start: seg.offsets.from / 1000, end: seg.offsets.to / 1000, p });
  }
  return { words, model, text: words.map((w) => w.text).join(' ') };
}
