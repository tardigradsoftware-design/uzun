/**
 * Typographic Art Direction (TAD) — a per-video (optionally per-scene) typographic system that the
 * renderer actually consumes. Nothing about type is a global default anymore: fonts, hierarchy, case,
 * alignment, entrance/exit motion, emphasis, subtitles, numbers, kickers and chapter numerals all come
 * from the active TAD (useTheme().typo). Produced by pipeline/director/artDirection.ts per video.
 */
import { z } from 'zod';

export const ENTRANCES = ['maskRise', 'blurFocus', 'letterTrack', 'clipWipe', 'slideSkew', 'scaleSettle', 'typewriter', 'splitLines', 'fadeUp', 'dropIn'] as const;
export const EMPHASES = ['color', 'marker', 'underline', 'invert', 'outline', 'serifItalic', 'weight', 'scale'] as const;
export const CAPTIONS = ['band', 'shadow', 'rail', 'chips', 'editorial', 'ticker', 'stack'] as const;
export const NUMBERS = ['countUp', 'odometer', 'slam', 'outline', 'tabular'] as const;
export const KICKERS = ['ruleMono', 'pill', 'index', 'slash', 'none'] as const;
export const CHAPTERS = ['outlineFill', 'solidGiant', 'croppedEdge', 'smallIndex'] as const;
export const ALIGNS = ['left', 'center', 'asymmetric'] as const;
export const COMPOSITIONS = ['poster', 'editorialGrid', 'minimal', 'layered', 'spatial'] as const;
export const DECORS = ['none', 'rules', 'shapes', 'frame'] as const;

export const typoSchema = z.object({
  name: z.string(),
  rationale: z.string().optional(),
  fonts: z.object({ display: z.string(), headline: z.string(), body: z.string(), mono: z.string(), serif: z.string(), caption: z.string() }),
  displayWeight: z.number(), headlineWeight: z.number(),
  /** display letter-spacing (em) */ tracking: z.number(),
  leading: z.number(),
  /** global multiplier on display sizes */ scale: z.number(),
  /** ratio of display to headline sizes: flat < 1 < extreme */ contrast: z.number(),
  case: z.enum(['none', 'upper']),
  align: z.enum(ALIGNS),
  entrance: z.enum(ENTRANCES),
  exit: z.enum(['fade', 'blurOut', 'slideUp', 'none']),
  unit: z.enum(['word', 'line', 'char']),
  emphasis: z.enum(EMPHASES),
  captions: z.enum(CAPTIONS),
  captionPosition: z.enum(['bottom', 'top']),
  numbers: z.enum(NUMBERS),
  kicker: z.enum(KICKERS),
  chapter: z.enum(CHAPTERS),
  /** composition grammar: how text occupies the frame (layout, scale, bleed, depth) */
  composition: z.enum(COMPOSITIONS).default('editorialGrid'),
  /** geometric companions of type */
  decor: z.enum(DECORS).default('none'),
  /** typography-driven transition for section changes */
  typeTransition: z.boolean().default(false),
  /** optional accent override (keeps palette, swaps accent) */ accent: z.string().optional(),
});
export type TypoDirection = z.infer<typeof typoSchema>;

/** Neutral fallback used only when a storyboard has no TAD (legacy/demo). */
export const FALLBACK_TYPO: TypoDirection = {
  name: 'fallback', fonts: { display: 'Inter Tight Variable', headline: 'Inter Tight Variable', body: 'Inter Variable', mono: 'JetBrains Mono Variable', serif: 'Fraunces Variable', caption: 'Inter Variable' },
  displayWeight: 700, headlineWeight: 650, tracking: -0.035, leading: 1.04, scale: 1, contrast: 1, case: 'none', align: 'center', entrance: 'blurFocus', exit: 'fade', unit: 'word',
  emphasis: 'color', captions: 'band', captionPosition: 'bottom', numbers: 'countUp', kicker: 'ruleMono', chapter: 'outlineFill', composition: 'editorialGrid', decor: 'none', typeTransition: false,
};

export const typoFamilies = (t: TypoDirection) => [...new Set(Object.values(t.fonts))];

/** Entrance motion → CSS for one text unit. p = spring 0..1 (may overshoot), o = linear 0..1. */
export function enterCss(kind: TypoDirection['entrance'], p: number, o: number, dist: number): React.CSSProperties {
  const q = 1 - p;
  switch (kind) {
    case 'maskRise': return { transform: `translateY(${q * 105}%)` }; // used inside overflow:hidden wrapper
    case 'blurFocus': return { opacity: o, filter: `blur(${(1 - o) * 14}px)`, transform: `scale(${1 + q * 0.06})` };
    case 'letterTrack': return { opacity: o, letterSpacing: `${q * 0.35}em` };
    case 'clipWipe': return { clipPath: `inset(0 ${Math.max(0, q) * 100}% 0 0)` };
    case 'slideSkew': return { opacity: o, transform: `translateX(${q * dist}px) skewX(${q * -14}deg)` };
    case 'scaleSettle': return { opacity: o, transform: `scale(${0.7 + 0.3 * p})` };
    case 'typewriter': return { opacity: o > 0.05 ? 1 : 0 };
    case 'splitLines': return { opacity: o, transform: `translateY(${q * dist * 0.6}px) rotateX(${q * 40}deg)`, transformOrigin: '50% 100%' };
    case 'dropIn': return { opacity: o, transform: `translateY(${-q * dist}px)` };
    default: return { opacity: o, transform: `translateY(${q * dist}px)` };
  }
}
export const needsMask = (k: TypoDirection['entrance']) => k === 'maskRise';

/** Exit motion (e = 0..1 progress of exit) */
export function exitCss(kind: TypoDirection['exit'], e: number): React.CSSProperties {
  if (e <= 0 || kind === 'none') return {};
  if (kind === 'blurOut') return { opacity: 1 - e, filter: `blur(${e * 12}px)` };
  if (kind === 'slideUp') return { opacity: 1 - e, transform: `translateY(${-e * 40}px)` };
  return { opacity: 1 - e };
}

/** Emphasis treatment for a highlighted word (returns wrapper style + optional decoration). */
export function emphasisCss(kind: TypoDirection['emphasis'], accent: string, ink: string, bg: string, serif: string, p: number): { style: React.CSSProperties; deco?: React.CSSProperties } {
  switch (kind) {
    case 'marker': return { style: { position: 'relative', zIndex: 0 }, deco: { position: 'absolute', left: '-0.06em', right: '-0.06em', bottom: '0.06em', height: '0.4em', background: accent, opacity: 0.32, transformOrigin: 'left', transform: `scaleX(${p}) skewX(-8deg)`, zIndex: -1 } };
    case 'underline': return { style: { position: 'relative' }, deco: { position: 'absolute', left: 0, right: 0, bottom: '-0.02em', height: '0.07em', background: accent, transformOrigin: 'left', transform: `scaleX(${p})` } };
    case 'invert': return { style: { position: 'relative', zIndex: 0, color: p > 0.5 ? bg : ink }, deco: { position: 'absolute', inset: '-0.02em -0.12em', background: accent, transformOrigin: 'left', transform: `scaleX(${p})`, zIndex: -1 } };
    case 'outline': return { style: { color: 'transparent', WebkitTextStroke: `0.035em ${accent}` } as React.CSSProperties };
    case 'serifItalic': return { style: { fontFamily: `'${serif}'`, fontStyle: 'italic', fontWeight: 500, color: accent, letterSpacing: '-0.01em' } };
    case 'weight': return { style: { fontWeight: 900, color: ink } };
    case 'scale': return { style: { color: accent, display: 'inline-block', transform: `scale(${1 + 0.18 * p})`, transformOrigin: '50% 80%' } };
    default: return { style: { color: accent } };
  }
}

export const caseText = (t: TypoDirection, s: string) => (t.case === 'upper' ? s.toLocaleUpperCase('tr-TR') : s);
