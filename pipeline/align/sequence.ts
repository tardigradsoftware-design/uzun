/**
 * Script ↔ ASR alignment. The SCRIPT is the source of truth for text; the ASR provides timing.
 * Both sides are expanded to normalised sub-tokens (numbers → words), aligned with a Needleman–Wunsch
 * DP using fuzzy similarity, then script words inherit times from matched ASR sub-tokens. Unmatched
 * script words are interpolated between anchors weighted by syllables.
 */
import { expandToken, similarity, syllables } from './normalize';
import type { AsrWord } from './whisper';

export type TimedWord = { text: string; start: number; end: number; matched: boolean; sentence?: number };

type Sub = { tok: string; wi: number; start?: number; end?: number };

export function alignScriptToAsr(scriptWords: string[], asr: AsrWord[], lang = 'tr'): { words: TimedWord[]; matchedRatio: number } {
  const S: Sub[] = scriptWords.flatMap((w, wi) => { const e = expandToken(w, lang); return (e.length ? e : [w.toLowerCase()]).map((tok) => ({ tok, wi })); });
  const A: Sub[] = asr.flatMap((w, wi) => {
    const e = expandToken(w.text, lang);
    const parts = e.length ? e : [w.text.toLowerCase()];
    const tot = parts.reduce((s, p) => s + p.length, 0) || 1;
    let t = w.start;
    return parts.map((tok) => { const d = ((w.end - w.start) * tok.length) / tot; const sub = { tok, wi, start: t, end: t + d }; t += d; return sub; });
  });
  const n = S.length, m = A.length;
  const GAP = 0.7;
  const cost = (a: string, b: string) => { if (a === b) return 0; const sim = similarity(a, b); if (sim >= 0.8) return 0.15; if (sim >= 0.6) return 0.45; if (a.length >= 4 && (b.startsWith(a.slice(0, 4)) || a.startsWith(b.slice(0, 4)))) return 0.5; return 1.4; };
  // DP with banding for long inputs (keep memory bounded)
  const W = m + 1;
  const D = new Float32Array((n + 1) * W);
  const P = new Uint8Array((n + 1) * W); // 0 diag, 1 up (skip script), 2 left (skip asr)
  for (let i = 1; i <= n; i++) { D[i * W] = i * GAP; P[i * W] = 1; }
  for (let j = 1; j <= m; j++) { D[j] = j * GAP; P[j] = 2; }
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const d = D[(i - 1) * W + j - 1] + cost(S[i - 1].tok, A[j - 1].tok);
      const u = D[(i - 1) * W + j] + GAP;
      const l = D[i * W + j - 1] + GAP;
      if (d <= u && d <= l) { D[i * W + j] = d; P[i * W + j] = 0; } else if (u <= l) { D[i * W + j] = u; P[i * W + j] = 1; } else { D[i * W + j] = l; P[i * W + j] = 2; }
    }
  }
  // backtrace
  let i = n, j = m;
  const match: Array<number | null> = new Array(n).fill(null);
  while (i > 0 || j > 0) {
    const p = P[i * W + j];
    if (i > 0 && j > 0 && p === 0) { if (cost(S[i - 1].tok, A[j - 1].tok) < 1) match[i - 1] = j - 1; i--; j--; }
    else if (i > 0 && (p === 1 || j === 0)) i--;
    else j--;
  }
  // script word times from matched subs
  const words: TimedWord[] = scriptWords.map((text) => ({ text, start: NaN, end: NaN, matched: false }));
  S.forEach((s, k) => {
    const a = match[k];
    if (a === null) return;
    const w = words[s.wi];
    w.start = isNaN(w.start) ? A[a].start! : Math.min(w.start, A[a].start!);
    w.end = isNaN(w.end) ? A[a].end! : Math.max(w.end, A[a].end!);
    w.matched = true;
  });
  // interpolate gaps between anchors by syllables
  const total = asr.length ? asr[asr.length - 1].end : 0;
  let k = 0;
  while (k < words.length) {
    if (words[k].matched) { k++; continue; }
    let e = k; while (e < words.length && !words[e].matched) e++;
    const t0 = k > 0 ? words[k - 1].end : asr[0]?.start ?? 0;
    const t1 = e < words.length ? words[e].start : total;
    const syl = words.slice(k, e).map((w) => syllables(w.text));
    const sum = syl.reduce((a, b) => a + b, 0);
    let t = t0;
    for (let q = k; q < e; q++) { const d = ((t1 - t0) * syl[q - k]) / sum; words[q].start = t; words[q].end = t + Math.max(0.02, d); t += d; }
    k = e;
  }
  // monotonic + sane durations
  for (let q = 1; q < words.length; q++) {
    if (words[q].start < words[q - 1].start) words[q].start = words[q - 1].start + 0.01;
    if (words[q].end < words[q].start + 0.04) words[q].end = words[q].start + 0.04;
  }
  const matchedRatio = words.filter((w) => w.matched).length / Math.max(1, words.length);
  return { words, matchedRatio };
}
