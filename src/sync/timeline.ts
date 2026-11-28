/**
 * Sahne zaman çizelgesi: sahneler seslendirmedeki İFADELERE bağlanır (saniye yazılmaz).
 * Kesme noktası = çapa kelimeden önceki duraklamanın ortası.
 */
export type Word = { text: string; start: number; end: number; sentence?: number; emphasis?: number; pauseAfter?: number };
export type Alignment = { durationSec: number; words: Word[] };
export type TransitionName = 'cut' | 'slide' | 'zoom' | 'mask' | 'fade' | 'wipe' | 'whip' | 'flash' | 'zoomThrough' | 'smear';
export type Anchor = { from: string; id: string; title: string; transition?: TransitionName; step?: number };
export type TimedScene = Anchor & { w0: number; w1: number; startSec: number; endSec: number; text: string };

/** seslendirme bittikten sonra son sahnenin tutulduğu süre ve kapanış ekranı süresi (sn) */
export const TAIL_SEC = 0.8;
export const OUTRO_SEC = 10;
export const totalSec = (al: Alignment) => al.durationSec + TAIL_SEC + OUTRO_SEC;

export const normTok = (s: string) => s.toLocaleLowerCase('tr-TR').replace(/ı/g, 'i').replace(/[’']/g, '').replace(/[^\p{L}\p{N}%]+/gu, '');

export function findPhrase(words: Word[], phrase: string, fromIndex = 0, toIndex = words.length): number {
  const parts = phrase.split(/\s+/).map(normTok).filter(Boolean);
  for (let i = fromIndex; i < toIndex; i++) {
    let ok = true;
    for (let k = 0; k < parts.length; k++) if (!words[i + k] || !normTok(words[i + k].text).startsWith(parts[k])) { ok = false; break; }
    if (ok) return i;
  }
  return -1;
}

export function timeScenes(al: Alignment, anchors: Anchor[]): TimedScene[] {
  const { words, durationSec } = al;
  let cursor = 0;
  const idx = anchors.map((a) => {
    const i = findPhrase(words, a.from, cursor);
    if (i < 0) throw new Error(`Çapa ifade bulunamadı (kelime ${cursor} sonrası): "${a.from}" [${a.id}]`);
    cursor = i + 1; return i;
  });
  if (idx[0] !== 0) throw new Error('İlk sahne ilk kelimeye bağlanmalı');
  const cut = (wi: number) => (wi === 0 ? 0 : (words[wi - 1].end + words[wi].start) / 2);
  return anchors.map((a, k) => {
    const w1 = (idx[k + 1] ?? words.length) - 1;
    return { ...a, w0: idx[k], w1, startSec: cut(idx[k]), endSec: k + 1 < idx.length ? cut(idx[k + 1]) : durationSec + TAIL_SEC, text: words.slice(idx[k], w1 + 1).map((w) => w.text).join(' ') };
  });
}
