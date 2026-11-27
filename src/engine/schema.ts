/**
 * Storyboard = the single source of truth for a video. Produced by the planner (pipeline/planner),
 * refined by the creative pass, consumed by <StoryboardVideo>. All times are in SECONDS on the
 * narration clock (the supplied audio), so the edit is always locked to the real voice.
 */
import { z } from 'zod';
import { typoSchema } from '../design/typography';

export const TRANSITION_KINDS = ['cut', 'blurDissolve', 'iris', 'shapeWipe', 'zoomThrough', 'whipPan', 'glitch', 'splitPanels', 'lightSweep', 'perspectiveFlip', 'maskReveal', 'pixelDissolve', 'slide', 'wipe', 'fade', 'cube', 'inkBleed', 'typeWipe'] as const;
export const STYLE_NAMES = ['cinematic', 'editorial', 'minimalist', 'documentary', 'premium', 'infographic', 'technical', 'abstract', 'dramatic', 'illustrative', 'experimental', 'legal'] as const;
export const SCENE_TYPES = ['title', 'statement', 'editorial', 'stat', 'chart', 'process', 'timeline', 'comparison', 'list', 'quote', 'map', 'metaphor', 'question', 'reveal', 'threeD', 'beforeAfter', 'definition', 'image', 'conclusion', 'chapter', 'summaryCard', 'endScreen', 'walkthrough', 'document', 'decision', 'table', 'warning', 'calculation', 'notification'] as const;

export const wordSchema = z.object({
  text: z.string(),
  start: z.number(),
  end: z.number(),
  /** index of sentence in script */
  sentence: z.number().optional(),
  /** emphasis score 0..1 from audio/text analysis */
  emphasis: z.number().optional(),
  /** whether a pause (>= 250ms) follows this word */
  pauseAfter: z.number().optional(),
});
export type Word = z.infer<typeof wordSchema>;

export const transitionSchema = z.object({
  kind: z.enum(TRANSITION_KINDS),
  durationFrames: z.number().int().positive().optional(),
  options: z.record(z.string(), z.any()).optional(),
});

export const sceneSchema = z.object({
  id: z.string(),
  type: z.enum(SCENE_TYPES),
  /** narration-clock seconds */
  start: z.number(),
  end: z.number(),
  /** narration text covered by this scene (for reference / captions) */
  text: z.string().optional(),
  /** first/last global word index covered */
  wordRange: z.tuple([z.number(), z.number()]).optional(),
  props: z.record(z.string(), z.any()).default({}),
  transitionIn: transitionSchema.optional(),
  style: z.enum(STYLE_NAMES).optional(),
  /** per-scene typographic deviation when the educational context requires it */
  typo: typoSchema.partial().optional(),
  /** show global captions over this scene (statement scenes usually render the words themselves) */
  captions: z.boolean().optional(),
  /** move subtitles away from important UI for this scene */
  captionPosition: z.enum(['bottom', 'top', 'none']).optional(),
  /** why this scene exists (planner rationale; kept for review) */
  intent: z.string().optional(),
});
export type Scene = z.infer<typeof sceneSchema>;

export const storyboardSchema = z.object({
  version: z.literal(1),
  meta: z.object({ title: z.string(), slug: z.string(), language: z.string().default('tr'), topic: z.string().optional() }),
  format: z.object({ width: z.number().int(), height: z.number().int(), fps: z.number() }),
  style: z.object({ name: z.enum(STYLE_NAMES), overrides: z.record(z.string(), z.any()).optional(),
    /** typographic art direction for THIS video (pipeline/director/artDirection.ts) */
    typo: typoSchema.optional() }),
  audio: z.object({
    /** path relative to /public (served via staticFile) */
    src: z.string().nullable(),
    durationSec: z.number(),
    volume: z.number().default(1),
    music: z.object({ src: z.string(), volume: z.number().default(0.12), duck: z.number().default(0.45) }).optional(),
    sfx: z.array(z.object({ src: z.string(), at: z.number(), volume: z.number().default(0.5) })).optional(),
  }),
  words: z.array(wordSchema).default([]),
  captions: z.object({
    mode: z.enum(['none', 'karaoke', 'phrase', 'minimal', 'bold']).default('phrase'),
    position: z.enum(['bottom', 'center', 'top']).default('bottom'),
    maxWords: z.number().default(7),
    /** highlight numbers / legal terms / institutions / warnings inside subtitles */
    emphasis: z.boolean().default(true),
  }).default({ mode: 'phrase', position: 'bottom', maxWords: 7, emphasis: true }),
  globalFx: z.object({ grain: z.number().optional(), vignette: z.number().optional(), progressBar: z.boolean().optional(),
    /** persistent chapter chip (e.g. 'ADIM 2/5 · …') shown between from/to seconds, hidden over chapter scenes */
    chapters: z.array(z.object({ from: z.number(), to: z.number(), label: z.string() })).optional() }).default({}),
  /** visual lead (frames) — visuals land slightly before the voice; ~2 frames feels "on" */
  visualLeadFrames: z.number().default(2),
  scenes: z.array(sceneSchema).min(1),
});
export type Storyboard = z.infer<typeof storyboardSchema>;
