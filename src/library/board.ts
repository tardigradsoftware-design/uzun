/** Saf (React'sız) storyboard yardımcıları — hem kompozisyon hem pipeline kullanır. */
import { rng } from '../core/random';
import type { Anchor, TransitionName, Word } from '../sync/timeline';
import { findPhrase } from '../sync/timeline';
import type { SpeedPlan } from '../sync/speed';

export type BoardEntry = { id: string; from: string; title: string; type: string; props: Record<string, unknown>; transition?: TransitionName; step?: number };
export type Meta = {
  id: string; title: string; category: string; steps: string[]; speed: SpeedPlan;
  accent: { a: string; b: string }; theme?: 'dark' | 'light'; teaser?: { text: string; from: string; unlock: string }; nextTitle?: string;
  keywords?: Record<string, string>; thumb: { kicker: string; lines: Array<{ text: string; color?: string }>; badge?: string; big?: string; bigColor?: string };
};
const PANEL = ['Search', 'Table', 'Form', 'Phone'];

/** step index otomatik: ilk Step sahnesinden itibaren her Step bir artırır; transition seçimi video id'si ile tohumlanır (her videoda farklı ritim). */
export function resolveBoard(meta: Meta, board: BoardEntry[]): Array<BoardEntry & Anchor> {
  const r = rng(meta.id + 'tr'); let step: number | undefined; let n = 0;
  const energy: TransitionName[] = ['smear', 'whip', 'flash', 'smear', 'zoomThrough', 'mask'], panel: TransitionName[] = ['slide', 'fade', 'wipe', 'slide'];
  return board.map((b, k) => {
    if (b.type === 'Step') step = n++;
    const isHook = b.type === 'Hook' || b.type === 'Montage';
    const tr: TransitionName = b.transition ?? (k === 0 ? 'fade' : b.type === 'Step' || b.type === 'Poster' ? (r() < 0.5 ? 'smear' : 'flash') : b.type === 'NextVideo' ? 'smear' : b.type === 'Montage' ? 'cut' : PANEL.includes(b.type) ? panel[Math.floor(r() * panel.length)] : energy[Math.floor(r() * energy.length)]);
    return { ...b, transition: tr, step: isHook ? undefined : b.step ?? step };
  });
}

export const AT_KEYS = new Set(['at', 'type', 'typeEnd', 'resultsAt', 'click', 'highlight', 'commentAt', 'until']);
/** storyboard prop'larındaki tüm zaman ifadelerini topla (statik kontrol için) */
export function collectPhrases(props: unknown, out: string[] = []): string[] {
  if (Array.isArray(props)) props.forEach((x) => collectPhrases(x, out));
  else if (props && typeof props === 'object') for (const [k, v] of Object.entries(props)) {
    if (AT_KEYS.has(k) && typeof v === 'string') out.push(v);
    else if (AT_KEYS.has(k) && Array.isArray(v) && typeof v[0] === 'string' && typeof v[1] === 'number') out.push(v[0]);
    else collectPhrases(v, out);
  }
  return out;
}
export function checkBoardPhrases(words: Word[], scenes: Array<{ id: string; w0: number; w1: number; text: string; props?: unknown }>): string[] {
  const errs: string[] = [];
  for (const s of scenes) for (const ph of collectPhrases(s.props)) if (findPhrase(words, ph, s.w0, s.w1 + 1) < 0) errs.push(`${s.id}: "${ph}" sahne metninde yok → "${s.text.slice(0, 100)}…"`);
  return errs;
}
