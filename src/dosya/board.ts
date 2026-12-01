/** Vaka Dosyası storyboard yardımcıları (saf, React'sız) — kompozisyon ve pipeline ortak kullanır. */
import type { Anchor, Word } from '../sync/timeline';
import { findPhrase } from '../sync/timeline';
import type { SpeedPlan } from '../sync/speed';

export type SceneKind = 'Kapak' | 'Bolum' | 'Not' | 'Madde' | 'Cevap' | 'Yanilgi' | 'Rakam' | 'Akis' | 'Liste' | 'Soru' | 'Abone' | 'Sonraki' | 'Ekran';
export type Gecis = 'cut' | 'page' | 'slide';

export type ThumbSpec = { kicker: string; lines: Array<{ text: string; tone?: 'ink' | 'red' | 'block' }>; stamp?: string };
export type DosyaMeta = { id: string; title: string; category: string; speed: SpeedPlan; thumb: ThumbSpec };
export type DosyaEntry = { id: string; from: string; title: string; type: SceneKind; props: Record<string, unknown>; enter?: Gecis };
export type ResolvedEntry = DosyaEntry & Anchor & { enter: Gecis };

/** İlk sahne kesme; Bölüm sayfa çevirme; diğerleri kâğıt kaydırma. */
export function resolveDosya(board: DosyaEntry[]): ResolvedEntry[] {
  return board.map((b, k) => ({ ...b, enter: b.enter ?? (k === 0 ? 'cut' : b.type === 'Bolum' ? 'page' : 'slide') }));
}

/** Altyazı kapalı sahneler: ekrandaki metin zaten seslendirmenin kendisi. */
export const NO_CAPTION: SceneKind[] = ['Kapak', 'Cevap', 'Madde', 'Bolum'];

const AT_KEYS = new Set(['at', 'type', 'typeEnd', 'resultsAt', 'click', 'until', 'hintAt']);
export function collectPhrases(props: unknown, out: string[] = []): string[] {
  if (Array.isArray(props)) props.forEach((x) => collectPhrases(x, out));
  else if (props && typeof props === 'object') for (const [k, v] of Object.entries(props)) {
    if (AT_KEYS.has(k) && typeof v === 'string') out.push(v);
    else collectPhrases(v, out);
  }
  return out;
}
export function checkPhrases(words: Word[], scenes: Array<{ id: string; w0: number; w1: number; text: string; props?: unknown }>): string[] {
  const errs: string[] = [];
  for (const s of scenes) for (const ph of collectPhrases(s.props)) if (findPhrase(words, ph, s.w0, s.w1 + 1) < 0) errs.push(`${s.id}: "${ph}" sahne metninde yok → "${s.text.slice(0, 100)}…"`);
  return errs;
}

/** YouTube bölümleri: giriş + her Bölüm sahnesi. */
export function chapters(timed: Array<{ startSec: number; type?: string; props?: Record<string, unknown> }>, durationSec: number): string[] {
  const mmss = (x: number) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
  const ch = ['0:00 Giriş'];
  for (const s of timed) if (s.type === 'Bolum') ch.push(`${mmss(s.startSec)} ${String(s.props?.title ?? '')}`);
  ch.push(`${mmss(durationSec)} Kapanış`);
  return ch;
}
