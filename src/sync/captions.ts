/** Altyazı kümeleri: ekranda ve SRT/VTT'de aynı bölme kullanılır (tek kaynak). */
import type { Word } from './timeline';

export type Cue = { i0: number; i1: number; start: number; end: number; text: string };
const MAX_CHARS = 44, MAX_WORDS = 8;

export function buildCues(words: Word[]): Cue[] {
  const len = (i0: number, i1: number) => words.slice(i0, i1 + 1).map((w) => w.text).join(' ').length;
  // 1) clause segments at punctuation; tiny clauses merge with the next one when it still fits
  let segs: Array<[number, number]> = []; let s0 = 0;
  words.forEach((w, i) => { const abbr = /^(\p{Lu}\.)+$/u.test(w.text); if ((!abbr && /[.!?;:,]$/.test(w.text)) || i === words.length - 1) { segs.push([s0, i]); s0 = i + 1; } });
  const merged: Array<[number, number]> = [];
  for (const sg of segs) {
    const last = merged[merged.length - 1];
    const lastEndsSentence = last && /[.!?]$/.test(words[last[1]].text);
    if (last && !lastEndsSentence && (last[1] - last[0] < 2 || sg[1] - sg[0] < 2) && len(last[0], sg[1]) <= MAX_CHARS) last[1] = sg[1]; else merged.push([...sg] as [number, number]);
  }
  segs = merged;
  // 2) balanced split of long segments at word boundaries
  const cues: Cue[] = [];
  for (const [a, b] of segs) {
    const L = len(a, b); const k = Math.max(Math.ceil(L / MAX_CHARS), Math.ceil((b - a + 1) / MAX_WORDS));
    let start = a;
    for (let part = 1; part <= k; part++) {
      let end = b;
      if (part < k) { const target = (L * part) / k; let best = start, bd = Infinity; for (let j = start; j < b; j++) { const d = Math.abs(len(a, j) - target); if (d < bd) { bd = d; best = j; } } end = best; }
      const ws = words.slice(start, end + 1);
      cues.push({ i0: start, i1: end, start: ws[0].start, end: ws[ws.length - 1].end, text: ws.map((w) => w.text).join(' ') });
      start = end + 1;
    }
  }
  // hold each cue until the next one starts (max +0.6 s) so the text doesn't flicker off in short gaps
  for (let k = 0; k < cues.length; k++) cues[k].end = Math.min(cues[k + 1]?.start ?? cues[k].end + 0.8, cues[k].end + 0.6);
  return cues;
}

const ts = (s: number, sep: string) => { const ms = Math.round(s * 1000); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, ss = Math.floor(ms / 1000) % 60, r = ms % 1000; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}${sep}${String(r).padStart(3, '0')}`; };
export const toSrt = (cues: Cue[]) => cues.map((c, k) => `${k + 1}\n${ts(c.start, ',')} --> ${ts(c.end, ',')}\n${c.text}\n`).join('\n');
export const toVtt = (cues: Cue[]) => 'WEBVTT\n\n' + cues.map((c) => `${ts(c.start, '.')} --> ${ts(c.end, '.')}\n${c.text}\n`).join('\n');
