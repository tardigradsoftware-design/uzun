/**
 * Asset registry & license gate. Every external asset used in a video is recorded with source,
 * license, attribution, file and scene association; QC fails on unknown/incompatible licenses.
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync, createWriteStream } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname, extname } from 'node:path';
import { Readable } from 'node:stream';
import { finished } from 'node:stream/promises';

export type AssetRecord = {
  id: string; type: 'image' | 'video' | 'audio' | 'svg' | 'model3d' | 'font' | 'texture' | 'data' | 'lottie';
  file: string; source: string; url?: string; author?: string; license: string; licenseUrl?: string;
  attribution?: string; requiresAttribution: boolean; scenes: string[]; sha256?: string; retrievedAt?: string; notes?: string;
};

/** Licenses cleared for commercial reuse. "attribution" = must appear in credits. */
export const LICENSES: Record<string, { commercial: boolean; attribution: boolean; note?: string }> = {
  'original': { commercial: true, attribution: false, note: 'created procedurally in this project' },
  'CC0-1.0': { commercial: true, attribution: false }, 'PDM-1.0': { commercial: true, attribution: false }, 'public-domain': { commercial: true, attribution: false },
  'CC-BY-4.0': { commercial: true, attribution: true }, 'CC-BY-3.0': { commercial: true, attribution: true }, 'CC-BY-2.0': { commercial: true, attribution: true },
  'CC-BY-SA-4.0': { commercial: true, attribution: true, note: 'share-alike: adapted asset must stay CC-BY-SA' }, 'CC-BY-SA-3.0': { commercial: true, attribution: true, note: 'share-alike' },
  'Unsplash': { commercial: true, attribution: false, note: 'no selling unaltered copies' }, 'Pexels': { commercial: true, attribution: false }, 'Pixabay': { commercial: true, attribution: false },
  'Mixkit': { commercial: true, attribution: false, note: 'Mixkit free license' }, 'OFL-1.1': { commercial: true, attribution: false }, 'MIT': { commercial: true, attribution: false }, 'ISC': { commercial: true, attribution: false }, 'Apache-2.0': { commercial: true, attribution: false },
};
export const BLOCKED = ['CC-BY-NC', 'CC-BY-ND', 'CC-BY-NC-SA', 'CC-BY-NC-ND', 'all-rights-reserved', 'editorial-only', 'unknown'];

export function loadRegistry(file: string): AssetRecord[] { return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : []; }
export function saveRegistry(file: string, recs: AssetRecord[]) { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, JSON.stringify(recs, null, 2)); }

export function checkLicenses(file: string) {
  const recs = loadRegistry(file);
  const problems: string[] = [];
  for (const r of recs) {
    const norm = normalizeLicense(r.license);
    const lic = LICENSES[norm];
    if (!lic) problems.push(`${r.id}: license "${r.license}" not cleared`);
    else if (lic.attribution && !r.attribution) problems.push(`${r.id}: ${norm} requires attribution text`);
    if (BLOCKED.some((b) => norm.startsWith(b))) problems.push(`${r.id}: ${norm} is not usable commercially`);
  }
  return { count: recs.length, problems };
}

export function normalizeLicense(l: string): string {
  const s = l.trim().toUpperCase().replace(/\s+/g, '-');
  if (/^CC0/.test(s)) return 'CC0-1.0';
  if (/PUBLIC-?DOMAIN|^PDM/.test(s)) return 'public-domain';
  const m = s.match(/^CC-?(BY(?:-(?:NC|SA|ND))*)-?([\d.]+)?/);
  if (m) return `CC-${m[1]}-${m[2] ?? '4.0'}`;
  return Object.keys(LICENSES).find((k) => k.toUpperCase() === s) ?? l;
}

/** Download an asset into the project's public folder and register it (license must be supplied/verified). */
export async function fetchAsset(opts: { url: string; destDir: string; publicRel: string; registry: string; rec: Omit<AssetRecord, 'file' | 'sha256' | 'retrievedAt' | 'requiresAttribution'> }): Promise<AssetRecord> {
  const norm = normalizeLicense(opts.rec.license);
  if (!LICENSES[norm]) throw new Error(`Refusing to download ${opts.url}: license "${opts.rec.license}" not cleared for reuse`);
  mkdirSync(opts.destDir, { recursive: true });
  const res = await fetch(opts.url, { headers: { 'User-Agent': 'video-engine-asset-fetcher/1.0' } });
  if (!res.ok || !res.body) throw new Error(`download failed ${res.status} ${opts.url}`);
  const ext = extname(new URL(opts.url).pathname) || '.bin';
  const name = `${opts.rec.id}${ext}`;
  const full = join(opts.destDir, name);
  await finished(Readable.fromWeb(res.body as any).pipe(createWriteStream(full)));
  const sha256 = createHash('sha256').update(readFileSync(full)).digest('hex');
  const rec: AssetRecord = { ...opts.rec, license: norm, file: `${opts.publicRel}/${name}`, sha256, retrievedAt: new Date().toISOString(), requiresAttribution: LICENSES[norm].attribution };
  const all = loadRegistry(opts.registry).filter((r) => r.id !== rec.id);
  saveRegistry(opts.registry, [...all, rec]);
  return rec;
}

export function creditsMarkdown(file: string): string {
  const recs = loadRegistry(file);
  if (!recs.length) return '# Credits\n\nAll visuals are original procedural graphics. Fonts: SIL Open Font License (see docs/REFERENCES.md). Icons: Lucide (ISC).\n';
  return ['# Credits', '', ...recs.map((r) => `- **${r.id}** (${r.type}) — ${r.attribution ?? r.author ?? r.source}, ${r.license}${r.url ? ` — ${r.url}` : ''}`), '', 'Fonts: SIL Open Font License. Icons: Lucide (ISC). Map data: Natural Earth (public domain) via world-atlas (ISC).'].join('\n') + '\n';
}
