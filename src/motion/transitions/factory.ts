/**
 * Transition factory — maps a semantic TransitionKind (chosen by the planner/style) to
 * a concrete presentation + timing. Keeps scene code free of transition plumbing.
 */
import { linearTiming, springTiming, TransitionPresentation } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import { none } from '@remotion/transitions/none';
import { Easing } from 'remotion';
import type { TransitionKind } from '../../design/styles';
import { typeWipe, blurDissolve, cube, glitch, inkBleed, iris, lightSweep, maskReveal, perspectiveFlip, pixelDissolve, shapeWipe, splitPanels, whipPan, zoomThrough } from './presentations';

export type TransitionSpec = { kind: TransitionKind; durationFrames?: number; options?: Record<string, unknown> };

export function buildTransition(spec: TransitionSpec, ctx: { accent: string; defaultDuration: number }) {
  const d = Math.max(1, spec.durationFrames ?? ctx.defaultDuration);
  const o = spec.options ?? {};
  const lin = (ease = Easing.bezier(0.65, 0, 0.35, 1)) => linearTiming({ durationInFrames: d, easing: ease });
  let presentation: TransitionPresentation<any>;
  let timing = lin();
  switch (spec.kind) {
    case 'cut': presentation = none(); timing = linearTiming({ durationInFrames: 1 }); break;
    case 'fade': presentation = fade(); break;
    case 'slide': presentation = slide({ direction: (o.direction as any) ?? 'from-right' }); timing = springTiming({ config: { damping: 200 }, durationInFrames: d }); break;
    case 'wipe': presentation = wipe({ direction: (o.direction as any) ?? 'from-left' }); break;
    case 'blurDissolve': presentation = blurDissolve(o); timing = lin(Easing.linear); break;
    case 'zoomThrough': presentation = zoomThrough(o); timing = lin(Easing.linear); break;
    case 'whipPan': presentation = whipPan(o); timing = lin(Easing.linear); break;
    case 'iris': presentation = iris(o); timing = lin(Easing.linear); break;
    case 'shapeWipe': presentation = shapeWipe(o); timing = lin(Easing.linear); break;
    case 'inkBleed': presentation = inkBleed(o); timing = lin(Easing.linear); break;
    case 'glitch': presentation = glitch(o); timing = lin(Easing.linear); break;
    case 'splitPanels': presentation = splitPanels(o); timing = lin(Easing.linear); break;
    case 'lightSweep': presentation = lightSweep(o); timing = lin(Easing.linear); break;
    case 'perspectiveFlip': presentation = perspectiveFlip(o); timing = lin(Easing.linear); break;
    case 'cube': presentation = cube(o); timing = lin(Easing.linear); break;
    case 'maskReveal': presentation = maskReveal({ color: ctx.accent, ...o }); timing = lin(Easing.linear); break;
    case 'pixelDissolve': presentation = pixelDissolve(o); timing = lin(Easing.linear); break;
    case 'typeWipe': presentation = typeWipe({ color: ctx.accent, ...o }); timing = linearTiming({ durationInFrames: Math.max(d, 18), easing: Easing.linear }); break;
    default: presentation = fade();
  }
  return { presentation, timing, durationFrames: spec.kind === 'cut' ? 1 : spec.kind === 'typeWipe' ? Math.max(d, 18) : d };
}
