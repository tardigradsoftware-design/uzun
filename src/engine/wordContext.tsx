/**
 * Narration sync: scenes read the spoken words (already converted to LOCAL frames) so visual events
 * can land on specific words — the core of "visual emphasis synchronized with important phrases".
 */
import React, { createContext, useContext, useMemo } from 'react';
import { useVideoConfig } from 'remotion';
import type { Word } from './schema';
import { lower } from '../motion/typography/split';

export type LocalWord = Word & { index: number; f0: number; f1: number };
type Ctx = { all: Word[]; seqStart: number; boundaryStart: number; boundaryEnd: number; range: [number, number] | null; lead: number };
const C = createContext<Ctx>({ all: [], seqStart: 0, boundaryStart: 0, boundaryEnd: 0, range: null, lead: 2 });

export const SceneTimingProvider: React.FC<Ctx & { children: React.ReactNode }> = ({ children, ...v }) => <C.Provider value={v}>{children}</C.Provider>;

export const normalizeToken = (s: string) => lower(s).replace(/[^\p{L}\p{N}%]+/gu, '');

export function useSceneTiming() {
  const ctx = useContext(C);
  const { fps } = useVideoConfig();
  return useMemo(() => {
    const toLocal = (sec: number) => Math.round(sec * fps) - ctx.seqStart - ctx.lead;
    const words: LocalWord[] = ctx.all
      .map((w, index) => ({ ...w, index, f0: toLocal(w.start), f1: toLocal(w.end) }))
      .filter((w) => (ctx.range ? w.index >= ctx.range[0] && w.index <= ctx.range[1] : w.f0 >= ctx.boundaryStart - ctx.seqStart && w.f0 < ctx.boundaryEnd - ctx.seqStart));
    /** local frame where the narration boundary (scene start) is */
    const sceneIn = Math.max(0, ctx.boundaryStart - ctx.seqStart - Math.round(0.2 * fps)); // structural entrances start during the transition (shots enter already moving)
    const sceneOut = ctx.boundaryEnd - ctx.seqStart;
    /** frame where `needle` (word or phrase, case/punct-insensitive) is spoken inside this scene; fallback if absent */
    const at = (needle: string | number | undefined, fallback = sceneIn): number => {
      if (needle === undefined) return fallback;
      if (typeof needle === 'number') return words[needle]?.f0 ?? fallback;
      const parts = needle.split(/\s+/).map(normalizeToken).filter(Boolean);
      for (let i = 0; i < words.length; i++) {
        let ok = true;
        for (let k = 0; k < parts.length; k++) {
          const w = words[i + k];
          if (!w || !normalizeToken(w.text).startsWith(parts[k])) { ok = false; break; }
        }
        if (ok) return words[i].f0;
      }
      return fallback;
    };
    return { words, sceneIn, sceneOut, at, toLocal };
  }, [ctx, fps]);
}
