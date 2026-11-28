import { loadFont } from '@remotion/fonts';
import { continueRender, delayRender, staticFile } from 'remotion';
import manifest from './fonts.generated.json';

let started = false;
/** Loads all brand fonts (latin + latin-ext → full Turkish coverage) before the first frame renders. */
export function loadBrandFonts() {
  if (started) return; started = true;
  const h = delayRender('brand fonts', { timeoutInMilliseconds: 60000 });
  Promise.all(manifest.faces.map((f) => loadFont({ family: f.family, url: staticFile(f.file), weight: f.weight, style: f.style, unicodeRange: f.unicodeRange, format: 'woff2' })))
    .then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
}
