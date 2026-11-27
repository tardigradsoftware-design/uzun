/**
 * Emphasis scoring per word (0..1) from audio (local loudness, lengthening, following pause) and
 * text (numbers, superlatives/intensifiers, quoted words, capitalised mid-sentence, sentence-final).
 */
import type { AudioAnalysis } from '../audio/analyze';
import { meanDb } from '../audio/analyze';
import { syllables, foldTR } from './normalize';
import type { TimedWord } from './sequence';

const INTENSIFIERS = new Set(['en', 'çok', 'asla', 'hiç', 'hiçbir', 'tamamen', 'kesinlikle', 'mutlaka', 'sadece', 'yalnızca', 'bile', 'büyük', 'dev', 'kritik', 'önemli', 'tek', 'ilk', 'son', 'never', 'always', 'only', 'most', 'every', 'critical', 'huge', 'first', 'last', 'all', 'hep', 'her', 'milyon', 'milyar', 'yüzde']);
const STOP = new Set(['ve', 'ile', 'de', 'da', 'bu', 'bir', 'şu', 'o', 'için', 'gibi', 'ama', 'ki', 'mi', 'mı', 'mu', 'mü', 'ne', 'daha', 'the', 'a', 'an', 'and', 'of', 'to', 'in', 'is', 'it', 'that', 'on', 'for']);

export function scoreEmphasis(words: TimedWord[], audio: AudioAnalysis | null): number[] {
  const scores: number[] = [];
  // per-sentence loudness baseline
  const sentMeans = new Map<number, { db: number; rate: number }>();
  if (audio) {
    const bySent = new Map<number, TimedWord[]>();
    words.forEach((w) => { const k = w.sentence ?? 0; if (!bySent.has(k)) bySent.set(k, []); bySent.get(k)!.push(w); });
    bySent.forEach((ws, k) => {
      const db = ws.reduce((s, w) => s + meanDb(audio, w.start, w.end), 0) / ws.length;
      const rate = ws.reduce((s, w) => s + (w.end - w.start) / syllables(w.text), 0) / ws.length;
      sentMeans.set(k, { db, rate });
    });
  }
  words.forEach((w, i) => {
    const f = foldTR(w.text).replace(/[^\p{L}\p{N}%]/gu, '');
    let s = 0;
    if (STOP.has(f)) { scores.push(0); return; }
    if (/\d/.test(w.text) || w.text.includes('%')) s += 0.45;
    if (INTENSIFIERS.has(f)) s += 0.25;
    if (/^["“'‘«]/.test(w.text) || /["”'’»]$/.test(w.text.replace(/[.,!?]$/, ''))) s += 0.2;
    if (i > 0 && /^\p{Lu}/u.test(w.text) && !/[.!?]$/.test(words[i - 1].text)) s += 0.15;
    if (f.length >= 8) s += 0.1;
    if (audio) {
      const base = sentMeans.get(w.sentence ?? 0)!;
      const db = meanDb(audio, w.start, w.end);
      s += Math.max(0, Math.min(0.35, (db - base.db) / 12));
      const rate = (w.end - w.start) / syllables(w.text);
      s += Math.max(0, Math.min(0.2, (rate / base.rate - 1.15) * 0.4));
      const next = words[i + 1];
      if (next && next.start - w.end > 0.3) s += 0.12;
    }
    scores.push(Math.max(0, Math.min(1, s)));
  });
  return scores;
}
