/**
 * Copies open-source font files (latin + latin-ext subsets → full Turkish coverage)
 * from @fontsource packages into public/fonts and writes src/design/fonts.generated.json.
 * Run: npm run fonts   (also part of scripts/setup.sh)
 */
import { copyFileSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

type Spec = { pkg: string; css: string[]; role: string; license: string };
// css: which fontsource css entry files to harvest (variable packages: wght / wght-italic)
const SPECS: Spec[] = [
  { pkg: '@fontsource-variable/inter', css: ['wght.css', 'wght-italic.css'], role: 'sans / UI / body', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/inter-tight', css: ['wght.css'], role: 'tight display sans', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/manrope', css: ['wght.css'], role: 'geometric sans', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/sora', css: ['wght.css'], role: 'tech sans', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/space-grotesk', css: ['wght.css'], role: 'grotesk / technical', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/syne', css: ['wght.css'], role: 'experimental display', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/unbounded', css: ['wght.css'], role: 'wide display', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/oswald', css: ['wght.css'], role: 'condensed display', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/fraunces', css: ['wght.css', 'wght-italic.css'], role: 'editorial serif', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/playfair-display', css: ['wght.css', 'wght-italic.css'], role: 'high-contrast serif', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/cormorant-garamond', css: ['wght.css', 'wght-italic.css'], role: 'classical serif', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/jetbrains-mono', css: ['wght.css'], role: 'mono / code / data', license: 'OFL-1.1' },
  { pkg: '@fontsource/ibm-plex-mono', css: ['400.css', '500.css', '700.css'], role: 'mono labels', license: 'OFL-1.1' },
  { pkg: '@fontsource/archivo-black', css: ['400.css'], role: 'heavy poster display', license: 'OFL-1.1' },
  { pkg: '@fontsource/bebas-neue', css: ['400.css'], role: 'condensed caps display', license: 'OFL-1.1' },
  { pkg: '@fontsource/instrument-serif', css: ['400.css', '400-italic.css'], role: 'elegant display serif', license: 'OFL-1.1' },
  { pkg: '@fontsource/dm-serif-display', css: ['400.css', '400-italic.css'], role: 'display serif', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/newsreader', css: ['wght.css', 'wght-italic.css'], role: 'news serif', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/bricolage-grotesque', css: ['wght.css'], role: 'expressive grotesque', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/schibsted-grotesk', css: ['wght.css'], role: 'editorial grotesk', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/literata', css: ['wght.css', 'wght-italic.css'], role: 'book serif', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/source-serif-4', css: ['wght.css', 'wght-italic.css'], role: 'text serif', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/dm-sans', css: ['wght.css'], role: 'geometric sans', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/plus-jakarta-sans', css: ['wght.css'], role: 'modern sans', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/figtree', css: ['wght.css'], role: 'friendly sans', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/onest', css: ['wght.css'], role: 'civic sans', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/ibm-plex-sans', css: ['wght.css', 'wght-italic.css'], role: 'institutional sans', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/work-sans', css: ['wght.css'], role: 'workhorse sans', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/epilogue', css: ['wght.css'], role: 'display grotesk', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/instrument-sans', css: ['wght.css'], role: 'refined sans', license: 'OFL-1.1' },
  { pkg: '@fontsource-variable/hanken-grotesk', css: ['wght.css'], role: 'neutral grotesk', license: 'OFL-1.1' },
  { pkg: '@fontsource/young-serif', css: ['400.css'], role: 'soft display serif', license: 'OFL-1.1' },
];

const ROOT = process.cwd();
const OUT = join(ROOT, 'public', 'fonts');
const faces: Array<{ family: string; file: string; woff?: string; weight: string; style: string; unicodeRange: string; subset: string; pkg: string }> = [];

for (const spec of SPECS) {
  const base = join(ROOT, 'node_modules', spec.pkg);
  if (!existsSync(base)) throw new Error(`Missing font package ${spec.pkg}. Run npm install.`);
  for (const cssName of spec.css) {
    const cssPath = join(base, cssName);
    if (!existsSync(cssPath)) { console.warn(`skip ${spec.pkg}/${cssName}`); continue; }
    const css = readFileSync(cssPath, 'utf8');
    const re = /\/\*\s*([^*]+?)\s*\*\/\s*@font-face\s*{([^}]*)}/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(css))) {
      const label = m[1];
      const body = m[2];
      const subset = /latin-ext/.test(label) ? 'latin-ext' : /-latin-/.test(label) ? 'latin' : null;
      if (!subset) continue; // Turkish needs latin + latin-ext only
      const get = (k: string) => (body.match(new RegExp(`${k}:\\s*([^;]+);`)) ?? [])[1]?.trim() ?? '';
      const family = get('font-family').replace(/['"]/g, '');
      const urls = [...body.matchAll(/url\(\.\/files\/([^)]+)\)/g)].map((x) => x[1]);
      const woff2 = urls.find((u) => u.endsWith('.woff2'))!;
      const woff = urls.find((u) => u.endsWith('.woff'));
      const dest = join(OUT, spec.pkg.replace('@', ''));
      mkdirSync(dest, { recursive: true });
      copyFileSync(join(base, 'files', woff2), join(dest, woff2));
      if (woff) copyFileSync(join(base, 'files', woff), join(dest, woff));
      const rel = `fonts/${spec.pkg.replace('@', '')}/`;
      faces.push({
        family,
        file: rel + woff2,
        woff: woff ? rel + woff : undefined,
        weight: get('font-weight'),
        style: get('font-style'),
        unicodeRange: get('unicode-range'),
        subset,
        pkg: spec.pkg,
      });
    }
  }
}

const families = [...new Set(faces.map((f) => f.family))];
const manifest = {
  note: 'Generated by scripts/sync-fonts.ts — do not edit by hand.',
  families: families.map((family) => {
    const spec = SPECS.find((s) => faces.find((f) => f.family === family)!.pkg === s.pkg)!;
    return { family, pkg: spec.pkg, role: spec.role, license: spec.license };
  }),
  faces,
};
const target = join(ROOT, 'src', 'design', 'fonts.generated.json');
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, JSON.stringify(manifest, null, 2));
console.log(`fonts: ${families.length} families, ${faces.length} faces → public/fonts`);
console.log(families.join(', '));
