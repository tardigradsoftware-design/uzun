/**
 * ASR-free fallback aligner: maps punctuation breaks in the script onto detected pauses in the audio
 * (DP over expected positions), then distributes words inside each chunk by syllable weight.
 * Accurate to phrase level on clean TTS; used when whisper is unavailable or as a sanity cross-check.
 */
import { syllables } from './normalize';
import type { Segment } from '../audio/analyze';
import type { TimedWord } from './sequence';

export function proportionalAlign(scriptWords: string[], speech: Segment[]): TimedWord[] {
  if (!speech.length) throw new Error('no speech detected');
  const syl = scriptWords.map(syllables);
  const totalSyl = syl.reduce((a, b) => a + b, 0);
  const speechDur = speech.reduce((s, x) => s + (x.end - x.start), 0);
  // candidate break after word i (punctuation strength)
  const strength = scriptWords.map((w) => (/[.!?…]["”']?$/.test(w) ? 3 : /[:;]$/.test(w) ? 2 : /[,—–]$/.test(w) ? 1 : 0));
  // expected speech-time position (seconds of speech) of each break
  let acc = 0;
  const breaks: Array<{ i: number; pos: number; s: number }> = [];
  scriptWords.forEach((_, i) => { acc += syl[i]; if (strength[i] > 0 && i < scriptWords.length - 1) breaks.push({ i, pos: (acc / totalSyl) * speechDur, s: strength[i] }); });
  // gaps between speech segments in speech-time coordinates
  const gaps: Array<{ g: number; at: number; len: number }> = [];
  let sp = 0;
  for (let g = 0; g < speech.length - 1; g++) { sp += speech[g].end - speech[g].start; gaps.push({ g, at: sp, len: speech[g + 1].start - speech[g].end }); }
  // DP: assign gaps (in order) to breaks (in order), cost = |pos diff| - bonus(len*strength)
  const B = breaks.length, G = gaps.length;
  const INF = 1e9;
  const dp = Array.from({ length: G + 1 }, () => new Float64Array(B + 1).fill(INF));
  const from = Array.from({ length: G + 1 }, () => new Int8Array(B + 1));
  dp[0][0] = 0;
  for (let g = 0; g <= G; g++) for (let b = 0; b <= B; b++) {
    if (dp[g][b] >= INF) continue;
    if (g < G && dp[g][b] + 0.6 + gaps[g].len < dp[g + 1][b]) { dp[g + 1][b] = dp[g][b] + 0.6 + gaps[g].len; from[g + 1][b] = 1; } // gap unused (mid-phrase breath) – penalise long gaps
    if (b < B && dp[g][b] + 0.4 / breaks[b].s < dp[g][b + 1]) { dp[g][b + 1] = dp[g][b] + 0.4 / breaks[b].s; from[g][b + 1] = 2; } // break without audible pause
    if (g < G && b < B) { const c = Math.abs(gaps[g].at - breaks[b].pos) * 0.8 - Math.min(0.5, gaps[g].len) * breaks[b].s; if (dp[g][b] + c < dp[g + 1][b + 1]) { dp[g + 1][b + 1] = dp[g][b] + c; from[g + 1][b + 1] = 3; } }
  }
  const pairs: Array<[number, number]> = [];
  let g = G, b = B;
  while (g > 0 || b > 0) { const f = from[g][b]; if (f === 3) { pairs.push([gaps[g - 1].g, breaks[b - 1].i]); g--; b--; } else if (f === 1) g--; else b--; }
  pairs.reverse();
  // build chunks: word ranges ↔ speech-segment ranges
  const out: TimedWord[] = [];
  let wStart = 0, sStart = 0;
  const chunks = [...pairs, [speech.length - 1, scriptWords.length - 1] as [number, number]];
  for (const [gapIdx, wordIdx] of chunks) {
    const segs = speech.slice(sStart, gapIdx + 1);
    const words = scriptWords.slice(wStart, wordIdx + 1);
    const ws = syl.slice(wStart, wordIdx + 1);
    const dur = segs.reduce((s, x) => s + x.end - x.start, 0);
    const sum = ws.reduce((a, c) => a + c, 0);
    // map cumulative speech time inside chunk → absolute time (skipping internal pauses)
    const abs = (tt: number) => { let rem = tt; for (const s of segs) { const d = s.end - s.start; if (rem <= d) return s.start + rem; rem -= d; } return segs[segs.length - 1].end; };
    let c = 0;
    words.forEach((w, k) => { const d = (dur * ws[k]) / sum; out.push({ text: w, start: abs(c), end: abs(c + d), matched: false }); c += d; });
    wStart = wordIdx + 1; sStart = gapIdx + 1;
  }
  return out;
}
