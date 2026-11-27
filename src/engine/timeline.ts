/**
 * Converts narration-clock scenes into TransitionSeries sequence lengths so that each
 * transition is CENTERED on the narration boundary and total length == audio length.
 *
 *  D_i = (end_i + T_out/2) - (start_i - T_in/2)    with T at the first/last scene = 0
 *  Σ D_i − Σ T = total  → audio stays in sync.
 */
import type { Storyboard } from './schema';
import { buildTransition } from '../motion/transitions/factory';
import type { DesignStyle } from '../design/styles';

export type TimedScene = {
  index: number;
  sceneId: string;
  /** absolute frame where this sequence begins (incl. transition overlap) */
  seqStart: number;
  /** absolute frame of the narration boundary where the scene "officially" starts */
  boundaryStart: number;
  boundaryEnd: number;
  duration: number;
  transitionIn: ReturnType<typeof buildTransition> | null;
};

export function computeTimeline(sb: Storyboard, style: DesignStyle): { totalFrames: number; scenes: TimedScene[] } {
  const fps = sb.format.fps;
  const total = Math.max(1, Math.round(sb.audio.durationSec * fps));
  const scenes = [...sb.scenes].sort((a, b) => a.start - b.start);
  // boundaries in frames (first starts at 0, last ends at total, contiguous)
  const bounds: number[] = scenes.map((s, i) => (i === 0 ? 0 : Math.round(s.start * fps)));
  bounds.push(total);
  for (let i = 1; i < bounds.length; i++) if (bounds[i] <= bounds[i - 1]) bounds[i] = bounds[i - 1] + 1;

  const trans = scenes.map((s, i) => {
    if (i === 0 || !s.transitionIn || s.transitionIn.kind === 'cut') return null;
    const tr = buildTransition(s.transitionIn, { accent: style.palette.accent, defaultDuration: Math.round((style.transitions.durationFrames * fps) / 30) });
    // never let a transition eat more than 40% of either neighbour
    const lenPrev = bounds[i] - bounds[i - 1];
    const lenNext = bounds[i + 1] - bounds[i];
    const maxT = Math.floor(Math.min(lenPrev, lenNext) * 0.8);
    if (maxT < 2) return null;
    if (tr.durationFrames > maxT) return buildTransition({ ...s.transitionIn, durationFrames: maxT }, { accent: style.palette.accent, defaultDuration: maxT });
    return tr;
  });

  const out: TimedScene[] = scenes.map((s, i) => {
    const tIn = trans[i]?.durationFrames ?? 0;
    const tOut = trans[i + 1]?.durationFrames ?? 0;
    const inHalfA = Math.floor(tIn / 2);
    const outHalfB = tOut - Math.floor(tOut / 2);
    const seqStart = bounds[i] - inHalfA; // overlap with previous = inHalfA + (tIn - inHalfA) = tIn
    const seqEnd = bounds[i + 1] + outHalfB;
    return { index: i, sceneId: s.id, seqStart, boundaryStart: bounds[i], boundaryEnd: bounds[i + 1], duration: seqEnd - seqStart, transitionIn: trans[i] };
  });
  // fix the first/last edges exactly
  if (out.length) { out[0].duration += out[0].seqStart; out[0].seqStart = 0; }
  const last = out[out.length - 1];
  last.duration = total - last.seqStart;
  return { totalFrames: total, scenes: out };
}
