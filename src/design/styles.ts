/**
 * Style presets = complete design languages (type + color + motion + effects + transitions).
 * The planner chooses one per video (or per act) from the narration's tone; scenes read it via useTheme().
 * Styles can be blended: `blendStyle(base, overrides)`.
 */
import { FONT } from './fonts';
import { PALETTES, Palette, PaletteName } from './palettes';
import { SPRINGS, SpringConfig } from '../core/springs';
import { EaseName } from '../core/easing';

export type TransitionKind =
  | 'cut' | 'blurDissolve' | 'iris' | 'shapeWipe' | 'zoomThrough' | 'whipPan' | 'glitch' | 'splitPanels'
  | 'lightSweep' | 'perspectiveFlip' | 'maskReveal' | 'pixelDissolve' | 'slide' | 'wipe' | 'fade' | 'cube' | 'inkBleed' | 'typeWipe';

export type StyleName =
  | 'cinematic' | 'editorial' | 'minimalist' | 'documentary' | 'premium' | 'infographic'
  | 'technical' | 'abstract' | 'dramatic' | 'illustrative' | 'experimental' | 'legal';

export type DesignStyle = {
  name: StyleName;
  description: string;
  palette: Palette;
  type: {
    display: string; headline: string; body: string; mono: string; serif: string;
    /** display letter-spacing in em */
    displayTracking: number;
    displayWeight: number; headlineWeight: number;
    /** caption/subtitle family */
    caption: string;
    uppercaseDisplay: boolean;
  };
  motion: {
    spring: SpringConfig;
    ease: EaseName;
    exitEase: EaseName;
    /** default per-word stagger (frames @30fps; scale by fps/30) */
    wordStagger: number;
    charStagger: number;
    /** default enter duration in frames @30fps */
    enterFrames: number;
    /** camera drift: zoom gained per scene (e.g. 0.04 = 1.00 → 1.04) */
    cameraDrift: number;
    /** 0..1 how energetic / how much overshoot is allowed */
    energy: number;
  };
  effects: { grain: number; vignette: number; glow: number; chromatic: number; lightLeaks: boolean; motionBlur: boolean };
  layout: { margin: number; grid: number; radius: number };
  transitions: { primary: TransitionKind[]; accent: TransitionKind[]; durationFrames: number };
  background: 'solid' | 'gradient' | 'grid' | 'noise' | 'paper' | 'particles' | 'aurora';
};

const base = (p: PaletteName) => PALETTES[p];

export const STYLES: Record<StyleName, DesignStyle> = {
  legal: {
    name: 'legal', description: 'Premium light legal-education look: ivory paper, navy ink, one civic red accent, serif headlines, crisp UI simulations.',
    palette: base('legalIvory'),
    type: { display: FONT.interTight, headline: FONT.interTight, body: FONT.inter, mono: FONT.jetbrains, serif: FONT.fraunces, displayTracking: -0.035, displayWeight: 700, headlineWeight: 650, caption: FONT.inter, uppercaseDisplay: false },
    motion: { spring: SPRINGS.snappy, ease: 'emphasized', exitEase: 'exit', wordStagger: 2.5, charStagger: 1, enterFrames: 14, cameraDrift: 0.03, energy: 0.6 },
    effects: { grain: 0, vignette: 0, glow: 0, chromatic: 0, lightLeaks: false, motionBlur: false },
    layout: { margin: 120, grid: 12, radius: 22 },
    transitions: { primary: ['blurDissolve', 'zoomThrough', 'whipPan', 'slide'], accent: ['maskReveal', 'iris', 'splitPanels'], durationFrames: 14 },
    background: 'paper',
  },
  cinematic: {
    name: 'cinematic', description: 'Film-title feel: wide serif/sans pairing, slow camera, light, grain, depth.',
    palette: base('midnightGold'),
    type: { display: FONT.playfair, headline: FONT.interTight, body: FONT.inter, mono: FONT.jetbrains, serif: FONT.playfair, displayTracking: -0.02, displayWeight: 600, headlineWeight: 600, caption: FONT.inter, uppercaseDisplay: false },
    motion: { spring: SPRINGS.gentle, ease: 'cinematic', exitEase: 'exit', wordStagger: 4, charStagger: 1.2, enterFrames: 28, cameraDrift: 0.05, energy: 0.3 },
    effects: { grain: 0.06, vignette: 0.55, glow: 0.4, chromatic: 0, lightLeaks: true, motionBlur: true },
    layout: { margin: 140, grid: 12, radius: 18 },
    transitions: { primary: ['blurDissolve', 'zoomThrough', 'lightSweep'], accent: ['iris', 'maskReveal'], durationFrames: 24 },
    background: 'aurora',
  },
  editorial: {
    name: 'editorial', description: 'Magazine layouts: serif headlines, rules, columns, paper tones, precise easing.',
    palette: base('editorialPaper'),
    type: { display: FONT.fraunces, headline: FONT.fraunces, body: FONT.inter, mono: FONT.plexMono, serif: FONT.fraunces, displayTracking: -0.03, displayWeight: 500, headlineWeight: 500, caption: FONT.inter, uppercaseDisplay: false },
    motion: { spring: SPRINGS.critical, ease: 'editorial', exitEase: 'cubicIn', wordStagger: 3, charStagger: 1, enterFrames: 20, cameraDrift: 0.02, energy: 0.35 },
    effects: { grain: 0.05, vignette: 0.15, glow: 0, chromatic: 0, lightLeaks: false, motionBlur: false },
    layout: { margin: 120, grid: 12, radius: 2 },
    transitions: { primary: ['wipe', 'splitPanels', 'maskReveal'], accent: ['shapeWipe', 'slide'], durationFrames: 18 },
    background: 'paper',
  },
  minimalist: {
    name: 'minimalist', description: 'Swiss restraint: one sans, one accent, huge negative space, critically damped motion.',
    palette: base('monoSwiss'),
    type: { display: FONT.interTight, headline: FONT.interTight, body: FONT.inter, mono: FONT.jetbrains, serif: FONT.instrumentSerif, displayTracking: -0.045, displayWeight: 700, headlineWeight: 600, caption: FONT.inter, uppercaseDisplay: false },
    motion: { spring: SPRINGS.critical, ease: 'snappy', exitEase: 'cubicIn', wordStagger: 3, charStagger: 1, enterFrames: 16, cameraDrift: 0.015, energy: 0.3 },
    effects: { grain: 0, vignette: 0, glow: 0, chromatic: 0, lightLeaks: false, motionBlur: false },
    layout: { margin: 160, grid: 12, radius: 0 },
    transitions: { primary: ['cut', 'wipe', 'maskReveal'], accent: ['shapeWipe'], durationFrames: 14 },
    background: 'solid',
  },
  documentary: {
    name: 'documentary', description: 'Modern documentary: warm slate, archival textures, lower-thirds, maps, timelines.',
    palette: base('documentarySlate'),
    type: { display: FONT.dmSerif, headline: FONT.inter, body: FONT.inter, mono: FONT.plexMono, serif: FONT.dmSerif, displayTracking: -0.01, displayWeight: 400, headlineWeight: 600, caption: FONT.inter, uppercaseDisplay: false },
    motion: { spring: SPRINGS.gentle, ease: 'cinematic', exitEase: 'cubicIn', wordStagger: 4, charStagger: 1.2, enterFrames: 26, cameraDrift: 0.045, energy: 0.25 },
    effects: { grain: 0.08, vignette: 0.45, glow: 0.1, chromatic: 0, lightLeaks: false, motionBlur: true },
    layout: { margin: 130, grid: 12, radius: 6 },
    transitions: { primary: ['blurDissolve', 'slide', 'cut'], accent: ['lightSweep', 'zoomThrough'], durationFrames: 22 },
    background: 'noise',
  },
  premium: {
    name: 'premium', description: 'Keynote-grade product feel: bright, glassy, soft shadows, springy precision.',
    palette: base('premiumIce'),
    type: { display: FONT.interTight, headline: FONT.inter, body: FONT.inter, mono: FONT.jetbrains, serif: FONT.instrumentSerif, displayTracking: -0.04, displayWeight: 650, headlineWeight: 600, caption: FONT.inter, uppercaseDisplay: false },
    motion: { spring: SPRINGS.snappy, ease: 'emphasized', exitEase: 'exit', wordStagger: 3, charStagger: 1, enterFrames: 18, cameraDrift: 0.04, energy: 0.5 },
    effects: { grain: 0, vignette: 0.05, glow: 0.2, chromatic: 0, lightLeaks: false, motionBlur: true },
    layout: { margin: 140, grid: 12, radius: 28 },
    transitions: { primary: ['blurDissolve', 'zoomThrough', 'whipPan'], accent: ['iris', 'perspectiveFlip'], durationFrames: 18 },
    background: 'gradient',
  },
  infographic: {
    name: 'infographic', description: 'Data-first: clear hierarchy, grid, mono numerals, charts that build in reading order.',
    palette: base('forestCalm'),
    type: { display: FONT.spaceGrotesk, headline: FONT.spaceGrotesk, body: FONT.inter, mono: FONT.jetbrains, serif: FONT.fraunces, displayTracking: -0.03, displayWeight: 700, headlineWeight: 600, caption: FONT.inter, uppercaseDisplay: false },
    motion: { spring: SPRINGS.critical, ease: 'quintOut', exitEase: 'cubicIn', wordStagger: 2.5, charStagger: 1, enterFrames: 18, cameraDrift: 0.02, energy: 0.45 },
    effects: { grain: 0.03, vignette: 0.2, glow: 0, chromatic: 0, lightLeaks: false, motionBlur: false },
    layout: { margin: 120, grid: 12, radius: 14 },
    transitions: { primary: ['slide', 'wipe', 'maskReveal'], accent: ['zoomThrough', 'splitPanels'], durationFrames: 16 },
    background: 'grid',
  },
  technical: {
    name: 'technical', description: 'Engineering / science: blueprint grids, mono labels, schematic line-draw, cyan accent.',
    palette: base('techNoir'),
    type: { display: FONT.sora, headline: FONT.sora, body: FONT.inter, mono: FONT.jetbrains, serif: FONT.fraunces, displayTracking: -0.03, displayWeight: 600, headlineWeight: 600, caption: FONT.inter, uppercaseDisplay: false },
    motion: { spring: SPRINGS.critical, ease: 'expoOut', exitEase: 'expoIn', wordStagger: 2, charStagger: 0.8, enterFrames: 16, cameraDrift: 0.03, energy: 0.5 },
    effects: { grain: 0.03, vignette: 0.35, glow: 0.35, chromatic: 0, lightLeaks: false, motionBlur: true },
    layout: { margin: 120, grid: 16, radius: 8 },
    transitions: { primary: ['wipe', 'pixelDissolve', 'zoomThrough'], accent: ['glitch', 'splitPanels'], durationFrames: 14 },
    background: 'grid',
  },
  abstract: {
    name: 'abstract', description: 'Shape-led storytelling: geometry, morphs, halftones, bold flat color, no literal imagery.',
    palette: base('abstractAcid'),
    type: { display: FONT.unbounded, headline: FONT.syne, body: FONT.inter, mono: FONT.plexMono, serif: FONT.instrumentSerif, displayTracking: -0.03, displayWeight: 700, headlineWeight: 700, caption: FONT.inter, uppercaseDisplay: true },
    motion: { spring: SPRINGS.snappy, ease: 'expoOut', exitEase: 'expoIn', wordStagger: 2, charStagger: 0.8, enterFrames: 14, cameraDrift: 0.03, energy: 0.75 },
    effects: { grain: 0.04, vignette: 0.1, glow: 0.1, chromatic: 0.4, lightLeaks: false, motionBlur: true },
    layout: { margin: 110, grid: 12, radius: 0 },
    transitions: { primary: ['shapeWipe', 'iris', 'maskReveal'], accent: ['glitch', 'cube'], durationFrames: 14 },
    background: 'particles',
  },
  dramatic: {
    name: 'dramatic', description: 'High stakes: black, red, heavy condensed caps, slams, hard cuts on emphasis, light rays.',
    palette: base('dramaticCrimson'),
    type: { display: FONT.bebas, headline: FONT.oswald, body: FONT.inter, mono: FONT.plexMono, serif: FONT.playfair, displayTracking: 0.01, displayWeight: 400, headlineWeight: 600, caption: FONT.inter, uppercaseDisplay: true },
    motion: { spring: SPRINGS.bouncy, ease: 'expoOut', exitEase: 'expoIn', wordStagger: 3, charStagger: 1, enterFrames: 12, cameraDrift: 0.06, energy: 0.85 },
    effects: { grain: 0.1, vignette: 0.7, glow: 0.5, chromatic: 0.2, lightLeaks: false, motionBlur: true },
    layout: { margin: 120, grid: 12, radius: 0 },
    transitions: { primary: ['cut', 'whipPan', 'glitch'], accent: ['lightSweep', 'zoomThrough'], durationFrames: 10 },
    background: 'noise',
  },
  illustrative: {
    name: 'illustrative', description: 'Warm, friendly vector world: rounded shapes, line-draw icons, playful but controlled springs.',
    palette: base('illustrativeWarm'),
    type: { display: FONT.sora, headline: FONT.manrope, body: FONT.manrope, mono: FONT.jetbrains, serif: FONT.fraunces, displayTracking: -0.025, displayWeight: 700, headlineWeight: 700, caption: FONT.manrope, uppercaseDisplay: false },
    motion: { spring: SPRINGS.snappy, ease: 'backOut', exitEase: 'cubicIn', wordStagger: 3, charStagger: 1.2, enterFrames: 18, cameraDrift: 0.025, energy: 0.6 },
    effects: { grain: 0.04, vignette: 0, glow: 0, chromatic: 0, lightLeaks: false, motionBlur: false },
    layout: { margin: 120, grid: 12, radius: 32 },
    transitions: { primary: ['iris', 'shapeWipe', 'slide'], accent: ['inkBleed', 'perspectiveFlip'], durationFrames: 18 },
    background: 'paper',
  },
  experimental: {
    name: 'experimental', description: 'Rule-breaking type: oversized crops, misregistration, scrambles, mixed families, beat-locked cuts.',
    palette: base('abstractAcid'),
    type: { display: FONT.archivoBlack, headline: FONT.syne, body: FONT.spaceGrotesk, mono: FONT.plexMono, serif: FONT.instrumentSerif, displayTracking: -0.06, displayWeight: 400, headlineWeight: 800, caption: FONT.spaceGrotesk, uppercaseDisplay: true },
    motion: { spring: SPRINGS.bouncy, ease: 'expoOut', exitEase: 'expoIn', wordStagger: 2, charStagger: 0.6, enterFrames: 10, cameraDrift: 0.05, energy: 0.95 },
    effects: { grain: 0.08, vignette: 0.2, glow: 0, chromatic: 0.8, lightLeaks: false, motionBlur: true },
    layout: { margin: 80, grid: 8, radius: 0 },
    transitions: { primary: ['glitch', 'maskReveal', 'whipPan'], accent: ['pixelDissolve', 'cube'], durationFrames: 10 },
    background: 'noise',
  },
};

export type StyleOverrides = Partial<{
  palette: PaletteName | Partial<Palette>;
  type: Partial<DesignStyle['type']>;
  motion: Partial<DesignStyle['motion']>;
  effects: Partial<DesignStyle['effects']>;
  layout: Partial<DesignStyle['layout']>;
  transitions: Partial<DesignStyle['transitions']>;
  background: DesignStyle['background'];
}>;

export function resolveStyle(name: StyleName, o: StyleOverrides = {}): DesignStyle {
  const s = STYLES[name] ?? STYLES.cinematic;
  const palette =
    typeof o.palette === 'string' ? PALETTES[o.palette] : o.palette ? { ...s.palette, ...o.palette } : s.palette;
  return {
    ...s,
    palette,
    type: { ...s.type, ...o.type },
    motion: { ...s.motion, ...o.motion },
    effects: { ...s.effects, ...o.effects },
    layout: { ...s.layout, ...o.layout },
    transitions: { ...s.transitions, ...o.transitions },
    background: o.background ?? s.background,
  };
}

export const styleFamilies = (s: DesignStyle) =>
  [...new Set([s.type.display, s.type.headline, s.type.body, s.type.mono, s.type.serif, s.type.caption])];
