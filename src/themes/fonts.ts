import { continueRender, delayRender, staticFile } from 'remotion';
import manifest from './fonts.generated.json';

let started = false;
/** Loads all brand fonts (latin + latin-ext → full Turkish coverage, incl. variable width axis) before the first frame renders. */
export function loadBrandFonts() {
  if (started || typeof document === 'undefined') return; started = true;
  const h = delayRender('brand fonts', { timeoutInMilliseconds: 60000 });
  const faces = (manifest.faces as Array<{ family: string; file: string; weight: string; style: string; stretch?: string; unicodeRange: string }>).map((f) => {
    const ff = new FontFace(f.family, `url(${staticFile(f.file)}) format('woff2')`, { weight: f.weight, style: f.style, unicodeRange: f.unicodeRange, ...(f.stretch ? { stretch: f.stretch } : {}) });
    document.fonts.add(ff); return ff.load();
  });
  Promise.all(faces).then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
}
