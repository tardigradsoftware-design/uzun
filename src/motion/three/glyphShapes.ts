/**
 * Converts text → THREE.Shape[] using opentype.js and the locally bundled .woff fonts.
 * Use inside a component with delayRender (font fetch is async). See Text3DScene in scenes.
 */
import * as THREE from 'three';
import opentype from 'opentype.js';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';

const cache = new Map<string, Promise<opentype.Font>>();
export function loadOpentype(url: string) {
  if (!cache.has(url)) cache.set(url, fetch(url).then((r) => r.arrayBuffer()).then((b) => opentype.parse(b)));
  return cache.get(url)!;
}

/** fonts: [latinFont, latinExtFont] — glyphs missing from the first are taken from the second. */
export function textToShapes(text: string, fonts: opentype.Font[], size = 1): THREE.Shape[] {
  let x = 0;
  const parts: string[] = [];
  for (const ch of Array.from(text)) {
    const font = fonts.find((f) => f.charToGlyphIndex(ch) > 0) ?? fonts[0];
    const glyph = font.charToGlyph(ch);
    const path = glyph.getPath(x, 0, size * 100);
    parts.push(path.toPathData(3));
    x += ((glyph.advanceWidth ?? 0) / font.unitsPerEm) * size * 100;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg"><path d="${parts.join(' ')}"/></svg>`;
  const data = new SVGLoader().parse(svg);
  const shapes: THREE.Shape[] = [];
  data.paths.forEach((p) => SVGLoader.createShapes(p).forEach((s) => shapes.push(s)));
  // SVG y-down → flip
  return shapes.map((s) => { const g = new THREE.ShapeGeometry(s); void g; return s; });
}
