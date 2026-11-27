/**
 * Onset refinement: whisper often places phrase-initial words late (up to ~0.5 s) or with zero length.
 * Snap the first word after every measured pause to the pause's end (true acoustic onset), the last
 * word before a pause to the pause's start, and keep words out of silences.
 */
import type { Segment } from '../audio/analyze';
import type { TimedWord } from './sequence';
import { syllables } from './normalize';

/** Redistribute spans where whisper produced (near) zero-length words: spread the run's total span by syllables. */
export function fixCollapsedWords(words: TimedWord[], minDur = 0.08): TimedWord[] {
  const w = words.map((x) => ({ ...x }));
  const healthy = (k: number) => w[k].end - w[k].start >= Math.max(minDur, 0.09 * syllables(w[k].text));
  let i = 0;
  while (i < w.length) {
    if (w[i].end - w[i].start >= minDur) { i++; continue; }
    // run = collapsed word(s) + following words until a healthy one (which donates time), max 4
    let e = i + 1;
    while (e < w.length - 1 && e - i < 4 && !healthy(e) && w[e + 1].start - w[e].end < 0.15) e++;
    if (e >= w.length || w[e].start - w[e - 1].end > 0.15) { i++; continue; }
    const t0 = w[i].start, t1 = w[e].end;
    const syl = w.slice(i, e + 1).map((x) => syllables(x.text));
    const sum = syl.reduce((a, b) => a + b, 0);
    let t = t0;
    for (let k = i; k <= e; k++) { const d = ((t1 - t0) * syl[k - i]) / sum; w[k].start = t; w[k].end = t + d; t += d; }
    i = e + 1;
  }
  return w;
}

export function refineWithSpeech(words: TimedWord[], speech: Segment[], tol = 0.6): { words: TimedWord[]; adjustments: number; meanShift: number } {
  const w = words.map((x) => ({ ...x }));
  let adj = 0, shift = 0;
  for (let s = 0; s < speech.length; s++) {
    const seg = speech[s];
    // first word whose (start) is closest to seg.start, searching words not yet before previous seg
    let best = -1, bd = tol;
    for (let i = 0; i < w.length; i++) { const d = Math.abs(w[i].start - seg.start); if (d < bd && (i === 0 || w[i - 1].end <= seg.start + 0.15)) { bd = d; best = i; } }
    if (best >= 0 && bd > 0.03) { shift += Math.abs(w[best].start - seg.start); w[best].start = seg.start; adj++; }
    let bestE = -1, be = tol;
    for (let i = 0; i < w.length; i++) { const d = Math.abs(w[i].end - seg.end); if (d < be && (i === w.length - 1 || w[i + 1].start >= seg.end - 0.15)) { be = d; bestE = i; } }
    if (bestE >= 0 && be > 0.03) { w[bestE].end = seg.end; adj++; }
  }
  // push starts out of silences
  const silAt = (t: number) => { for (let s = 0; s < speech.length - 1; s++) if (t > speech[s].end + 0.02 && t < speech[s + 1].start - 0.02) return speech[s + 1].start; if (speech.length && t < speech[0].start) return speech[0].start; return null; };
  for (const x of w) { const ns = silAt(x.start); if (ns !== null && ns - x.start < 0.8) { x.start = ns; if (x.end < x.start + 0.05) x.end = x.start + 0.05; } }
  // collapsed (zero-length) words
  const fixed = fixCollapsedWords(w);
  for (let i = 0; i < w.length; i++) { w[i].start = fixed[i].start; w[i].end = fixed[i].end; }
  for (let i = 1; i < w.length; i++) { if (w[i].start < w[i - 1].start + 0.02) w[i].start = w[i - 1].start + 0.02; if (w[i - 1].end > w[i].start) w[i - 1].end = Math.max(w[i - 1].start + 0.03, w[i].start); if (w[i].end <= w[i].start) w[i].end = w[i].start + 0.05; }
  return { words: w, adjustments: adj, meanShift: adj ? shift / adj : 0 };
}
