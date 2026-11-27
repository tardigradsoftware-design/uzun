/**
 * Director tool: author a storyboard by PHRASE ANCHORS instead of seconds.
 * Each scene says which spoken words it starts on (`from: "Birinci adım"`); times are resolved from the
 * real word alignment. Cuts land in the middle of the pause before the anchor word, so the edit always
 * breathes with the voice. Used for the mandatory creative pass (projects/<slug>/director.ts).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import type { Alignment } from '../align';
import { storyboardSchema, type Storyboard, type Scene } from '../../src/engine/schema';
import { normalizeToken } from '../../src/engine/wordContext';
import { PRESETS } from '../render/presets';
import { sceneTypo } from './artDirection';

export type SceneSpec = Omit<Scene, 'start' | 'end' | 'id' | 'wordRange' | 'text' | 'props'> & { from: string; id?: string; props?: Record<string, any> };
export type ChapterSpec = { from: string; to?: string; label: string };

export function findPhrase(words: Alignment['words'], phrase: string, fromIndex = 0): number {
  const parts = phrase.split(/\s+/).map(normalizeToken).filter(Boolean);
  for (let i = fromIndex; i < words.length; i++) {
    let ok = true;
    for (let k = 0; k < parts.length; k++) { const w = words[i + k]; if (!w || normalizeToken(w.text) !== parts[k]) { ok = false; break; } }
    if (ok) return i;
  }
  throw new Error(`anchor not found after word ${fromIndex}: "${phrase}"`);
}

export function directStoryboard(opts: {
  alignment: Alignment; slug: string; title: string; audioSrc: string; format?: string; style: Storyboard['style'];
  scenes: SceneSpec[]; chapters?: ChapterSpec[]; captions?: Partial<Storyboard['captions']>; globalFx?: Storyboard['globalFx'];
}): Storyboard {
  const { alignment: al } = opts;
  const W = al.words;
  let cursor = 0;
  const idx = opts.scenes.map((s) => { const i = findPhrase(W, s.from, cursor); cursor = i + 1; return i; });
  if (idx[0] !== 0) throw new Error('first scene must anchor on the first word');
  const cutAt = (wi: number) => (wi === 0 ? 0 : Math.round(((W[wi - 1].end + W[wi].start) / 2) * 1000) / 1000);
  const scenes: Scene[] = opts.scenes.map((s, k) => {
    const w0 = idx[k], w1 = (idx[k + 1] ?? W.length) - 1;
    const { from, id, props, ...rest } = s;
    const typo = rest.typo ?? (opts.style.typo ? sceneTypo(s.type, opts.style.typo) : undefined);
    const td = opts.style.typo;
    if (td?.typeTransition && s.type === 'chapter' && s.props?.step !== undefined) (rest as any).transitionIn = { kind: 'typeWipe', durationFrames: 22, options: { text: String(s.props.step).padStart(2, '0'), font: td.fonts.display, color: td.accent } };
    return { ...rest, ...(typo ? { typo } : {}), id: id ?? `s${String(k + 1).padStart(2, '0')}-${s.type}`, start: cutAt(w0), end: k + 1 < idx.length ? cutAt(idx[k + 1]) : al.durationSec, text: W.slice(w0, w1 + 1).map((w) => w.text).join(' '), wordRange: [w0, w1], props: props ?? {} } as Scene;
  });
  const chapters = (opts.chapters ?? []).map((c) => {
    const a = findPhrase(W, c.from);
    const b = c.to ? findPhrase(W, c.to, a + 1) : W.length;
    return { from: cutAt(a), to: b >= W.length ? al.durationSec : cutAt(b), label: c.label };
  });
  const preset = PRESETS[opts.format ?? '1080p30'];
  return storyboardSchema.parse({
    version: 1,
    meta: { title: opts.title, slug: opts.slug, language: al.language },
    format: { width: preset.width, height: preset.height, fps: preset.fps },
    style: opts.style,
    audio: { src: opts.audioSrc, durationSec: al.durationSec, volume: 1 },
    words: W.map((w) => ({ text: w.text, start: w.start, end: w.end, sentence: w.sentence, emphasis: w.emphasis, pauseAfter: w.pauseAfter })),
    captions: { mode: 'phrase', position: 'bottom', maxWords: preset.height > preset.width ? 4 : 7, ...opts.captions },
    globalFx: { ...opts.globalFx, chapters },
    visualLeadFrames: 2,
    scenes,
  });
}

export function writeDirected(file: string, sb: Storyboard) {
  writeFileSync(file, JSON.stringify(sb, null, 2));
  console.log(`directed storyboard: ${sb.scenes.length} scenes, ${sb.audio.durationSec.toFixed(1)}s → ${file}`);
  sb.scenes.forEach((s) => console.log(`  ${s.start.toFixed(1).padStart(6)}–${s.end.toFixed(1).padEnd(6)} ${(s.end - s.start).toFixed(1).padStart(5)}s ${s.type.padEnd(12)} ${(s.transitionIn?.kind ?? '').padEnd(13)} ${s.text?.slice(0, 60)}`));
}
export const loadAlignment = (file: string): Alignment => JSON.parse(readFileSync(file, 'utf8'));
