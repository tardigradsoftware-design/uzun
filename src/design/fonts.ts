/**
 * Font loading (deterministic, local files only — no network at render time).
 * Faces come from fonts.generated.json (scripts/sync-fonts.ts): latin + latin-ext → Turkish safe.
 */
import { loadFont } from '@remotion/fonts';
import { continueRender, delayRender, staticFile } from 'remotion';
import manifest from './fonts.generated.json';

export const FONT = {
  inter: 'Inter Variable',
  interTight: 'Inter Tight Variable',
  manrope: 'Manrope Variable',
  sora: 'Sora Variable',
  spaceGrotesk: 'Space Grotesk Variable',
  syne: 'Syne Variable',
  unbounded: 'Unbounded Variable',
  oswald: 'Oswald Variable',
  fraunces: 'Fraunces Variable',
  playfair: 'Playfair Display Variable',
  cormorant: 'Cormorant Garamond Variable',
  jetbrains: 'JetBrains Mono Variable',
  plexMono: 'IBM Plex Mono',
  archivoBlack: 'Archivo Black',
  bebas: 'Bebas Neue',
  instrumentSerif: 'Instrument Serif',
  dmSerif: 'DM Serif Display',
} as const;
export type FontFamily = (typeof FONT)[keyof typeof FONT];

const loaded = new Map<string, Promise<void>>();

export function ensureFamily(family: string): Promise<void> {
  const existing = loaded.get(family);
  if (existing) return existing;
  const faces = manifest.faces.filter((f) => f.family === family);
  if (faces.length === 0) {
    console.warn(`[fonts] unknown family ${family}`);
    return Promise.resolve();
  }
  const p = Promise.all(
    faces.map((f) =>
      loadFont({ family: f.family, url: staticFile(f.file), weight: f.weight, style: f.style, unicodeRange: f.unicodeRange, format: 'woff2' }),
    ),
  ).then(() => undefined);
  loaded.set(family, p);
  return p;
}

/** Blocks rendering until the given families are ready. Call at module level or in a component. */
export function ensureFonts(families: string[]) {
  const handle = delayRender(`fonts: ${families.join(', ')}`, { timeoutInMilliseconds: 60000 });
  Promise.all(families.map(ensureFamily))
    .then(() => continueRender(handle))
    .catch((err) => { console.error(err); continueRender(handle); });
}

/** CSS font-family stack with safe fallbacks. */
export const stack = (family: string, kind: 'sans' | 'serif' | 'mono' = 'sans') =>
  `'${family}', ${kind === 'serif' ? 'Georgia, serif' : kind === 'mono' ? 'ui-monospace, monospace' : 'system-ui, sans-serif'}`;

export const ALL_FAMILIES = Object.values(FONT);
