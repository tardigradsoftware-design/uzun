/**
 * Audio analysis of the SUPPLIED narration (never modified): duration, loudness, speech/silence map,
 * energy envelope (for emphasis), all from ffmpeg-decoded PCM. Pure Node + ffmpeg, no GPU.
 */
import { spawnSync } from 'node:child_process';
import { run } from '../lib/exec';

export type Probe = { durationSec: number; sampleRate: number; channels: number; codec: string; bitRate: number | null; format: string };
export type Segment = { start: number; end: number };
export type AudioAnalysis = {
  file: string; probe: Probe;
  loudness: { integratedLUFS: number | null; truePeakDBTP: number | null; lra: number | null };
  noiseFloorDb: number; speechThresholdDb: number;
  silences: Segment[]; speech: Segment[];
  /** 100 Hz RMS envelope in dBFS */
  envelopeHz: number; envelope: number[];
  leadingSilence: number; trailingSilence: number;
};

export function probe(file: string): Probe {
  const j = JSON.parse(run('ffprobe', ['-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', file]).replace(/^[^{]*/, ''));
  const a = j.streams.find((s: any) => s.codec_type === 'audio');
  if (!a) throw new Error(`No audio stream in ${file}`);
  return { durationSec: parseFloat(j.format.duration ?? a.duration), sampleRate: parseInt(a.sample_rate, 10), channels: a.channels, codec: a.codec_name, bitRate: j.format.bit_rate ? parseInt(j.format.bit_rate, 10) : null, format: j.format.format_name };
}

/** Decode to mono float32 PCM at `sr` Hz. */
export function decodePCM(file: string, sr = 16000): Float32Array {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', file, '-ac', '1', '-ar', String(sr), '-f', 'f32le', '-'], { maxBuffer: 1024 * 1024 * 1024 });
  if (r.status !== 0) throw new Error('ffmpeg decode failed: ' + r.stderr.toString());
  const buf = r.stdout as Buffer;
  return new Float32Array(buf.buffer, buf.byteOffset, Math.floor(buf.byteLength / 4));
}

export function rmsEnvelope(pcm: Float32Array, sr: number, hz = 100): number[] {
  const win = Math.floor(sr / hz);
  const out: number[] = [];
  for (let i = 0; i + win <= pcm.length; i += win) {
    let s = 0;
    for (let k = 0; k < win; k++) s += pcm[i + k] * pcm[i + k];
    out.push(10 * Math.log10(s / win + 1e-12));
  }
  return out;
}

const pct = (arr: number[], p: number) => { const s = [...arr].sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.max(0, Math.floor(p * s.length)))]; };

/** Adaptive two-threshold VAD with hangover; returns silences ≥ minSilence. */
export function detectSilences(env: number[], hz: number, opts: { minSilence?: number; minSpeech?: number } = {}) {
  const minSil = opts.minSilence ?? 0.12, minSp = opts.minSpeech ?? 0.06;
  const floor = pct(env, 0.08);
  const loud = pct(env, 0.9);
  const thr = floor + Math.max(6, (loud - floor) * 0.22);
  // smooth with 3-frame median
  const sm = env.map((_, i) => { const w = [env[i - 1] ?? env[i], env[i], env[i + 1] ?? env[i]].sort((a, b) => a - b); return w[1]; });
  const isSpeech = sm.map((v) => v > thr);
  // merge
  const segs: Segment[] = [];
  let cur: boolean | null = null, start = 0;
  isSpeech.forEach((s, i) => { if (s !== cur) { if (cur !== null) segs.push({ start: start / hz, end: i / hz, ...(cur ? { s: 1 } : {}) } as any); cur = s; start = i; } });
  if (cur !== null) segs.push({ start: start / hz, end: isSpeech.length / hz, ...(cur ? { s: 1 } : {}) } as any);
  let speech = segs.filter((x: any) => x.s).map(({ start, end }) => ({ start, end }));
  // remove tiny blips, then bridge short gaps
  speech = speech.filter((x) => x.end - x.start >= minSp);
  const merged: Segment[] = [];
  for (const s of speech) { const last = merged[merged.length - 1]; if (last && s.start - last.end < minSil) last.end = s.end; else merged.push({ ...s }); }
  const total = env.length / hz;
  const silences: Segment[] = [];
  let t = 0;
  for (const s of merged) { if (s.start - t >= minSil || (t === 0 && s.start > 0)) silences.push({ start: t, end: s.start }); t = s.end; }
  if (total - t > 0.01) silences.push({ start: t, end: total });
  return { floor, thr, speech: merged, silences };
}

export function loudness(file: string) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 1024 * 1024 * 64 });
  const s = r.stderr ?? '';
  const sum = s.slice(s.lastIndexOf('Summary:'));
  const num = (re: RegExp) => { const m = sum.match(re); return m ? parseFloat(m[1]) : null; };
  return { integratedLUFS: num(/I:\s+(-?[\d.]+) LUFS/), truePeakDBTP: num(/Peak:\s+(-?[\d.]+) dBFS/), lra: num(/LRA:\s+(-?[\d.]+) LU/) };
}

export function analyzeAudio(file: string): AudioAnalysis {
  const pr = probe(file);
  const sr = 16000;
  const pcm = decodePCM(file, sr);
  const hz = 100;
  const env = rmsEnvelope(pcm, sr, hz);
  const { floor, thr, speech, silences } = detectSilences(env, hz);
  return {
    file, probe: pr, loudness: loudness(file), noiseFloorDb: floor, speechThresholdDb: thr, silences, speech,
    envelopeHz: hz, envelope: env.map((v) => Math.round(v * 10) / 10),
    leadingSilence: speech[0]?.start ?? pr.durationSec, trailingSilence: speech.length ? pr.durationSec - speech[speech.length - 1].end : pr.durationSec,
  };
}

/** Mean dB of envelope between t0..t1 */
export const meanDb = (a: AudioAnalysis, t0: number, t1: number) => {
  const i0 = Math.max(0, Math.floor(t0 * a.envelopeHz)), i1 = Math.min(a.envelope.length, Math.max(i0 + 1, Math.ceil(t1 * a.envelopeHz)));
  let s = 0; for (let i = i0; i < i1; i++) s += a.envelope[i]; return s / Math.max(1, i1 - i0);
};
