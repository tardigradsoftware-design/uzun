/**
 * AudioSyncSystem: her sahne kendi kelimelerini görür; görsel olaylar söylenen kelimeye bağlanır.
 * at('ifade') → sahne başından itibaren TİK (30 tik = 1 sn). Bulunamazsa render hata verir (sessiz kayma yok).
 */
import React, { createContext, useContext } from 'react';
import { TICK } from '../animations/motion';
import { findPhrase, Word } from './timeline';

type V = { words: Word[]; w0: number; w1: number; seqStartSec: number; id: string };
const Ctx = createContext<V | null>(null);
export const SceneProvider: React.FC<V & { children: React.ReactNode }> = ({ children, ...v }) => <Ctx.Provider value={v}>{children}</Ctx.Provider>;

export function useScene() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useScene sahne dışında');
  const tk = (sec: number) => (sec - v.seqStartSec) * TICK;
  /** tick where phrase starts being spoken (search limited to this scene; `n` = n-th occurrence) */
  const at = (phrase: string, offset = 0, n = 0) => {
    let i = v.w0 - 1;
    for (let k = 0; k <= n; k++) { i = findPhrase(v.words, phrase, i + 1, v.w1 + 1); if (i < 0) throw new Error(`[${v.id}] sahnede ifade yok: "${phrase}"`); }
    return tk(v.words[i].start) + offset;
  };
  /** tick where phrase ends */
  const end = (phrase: string) => { const i = findPhrase(v.words, phrase, v.w0, v.w1 + 1); if (i < 0) throw new Error(`[${v.id}] sahnede ifade yok: "${phrase}"`); const m = phrase.split(/\s+/).filter(Boolean).length; return tk(v.words[i + m - 1].end); };
  const words = v.words.slice(v.w0, v.w1 + 1).map((w) => ({ ...w, t0: tk(w.start), t1: tk(w.end) }));
  return { at, end, start: tk(v.words[v.w0].start), last: tk(v.words[v.w1].end), tk, words };
}
