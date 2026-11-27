/**
 * License-aware asset search. Sources return license metadata so the gate can decide automatically.
 *  - Openverse (CC-licensed images/audio aggregator; api.openverse.org)
 *  - Wikimedia Commons (extmetadata license fields; commons.wikimedia.org)
 * Both need their hosts on the environment allowlist. If unreachable, the planner falls back to
 * original procedural graphics (never blocks production).
 */
import { normalizeLicense, LICENSES } from './registry';

export type AssetCandidate = { title: string; url: string; thumb?: string; width?: number; height?: number; license: string; licenseUrl?: string; author?: string; attribution?: string; source: 'openverse' | 'wikimedia'; landing?: string };

export async function searchOpenverse(q: string, opts: { pageSize?: number; aspect?: 'wide' | 'tall' | 'square' } = {}): Promise<AssetCandidate[]> {
  const u = new URL('https://api.openverse.org/v1/images/');
  u.searchParams.set('q', q); u.searchParams.set('license_type', 'commercial'); u.searchParams.set('page_size', String(opts.pageSize ?? 20));
  if (opts.aspect) u.searchParams.set('aspect_ratio', opts.aspect);
  const r = await fetch(u, { headers: { 'User-Agent': 'video-engine/1.0' } });
  if (!r.ok) throw new Error(`openverse ${r.status}`);
  const j: any = await r.json();
  return (j.results ?? []).map((x: any) => ({ title: x.title, url: x.url, thumb: x.thumbnail, width: x.width, height: x.height, license: normalizeLicense(`${x.license === 'cc0' ? 'CC0' : x.license === 'pdm' ? 'PDM' : 'CC-' + String(x.license).toUpperCase()}-${x.license_version ?? ''}`), licenseUrl: x.license_url, author: x.creator, attribution: x.attribution, source: 'openverse', landing: x.foreign_landing_url }))
    .filter((c: AssetCandidate) => LICENSES[c.license]?.commercial);
}

export async function searchWikimedia(q: string, limit = 20): Promise<AssetCandidate[]> {
  const u = new URL('https://commons.wikimedia.org/w/api.php');
  Object.entries({ action: 'query', format: 'json', generator: 'search', gsrsearch: `filetype:bitmap ${q}`, gsrnamespace: '6', gsrlimit: String(limit), prop: 'imageinfo', iiprop: 'url|size|extmetadata', iiurlwidth: '1920', origin: '*' }).forEach(([k, v]) => u.searchParams.set(k, v));
  const r = await fetch(u, { headers: { 'User-Agent': 'video-engine/1.0' } });
  if (!r.ok) throw new Error(`wikimedia ${r.status}`);
  const j: any = await r.json();
  return Object.values(j.query?.pages ?? {}).map((p: any) => {
    const ii = p.imageinfo?.[0]; const md = ii?.extmetadata ?? {};
    const strip = (s?: string) => (s ?? '').replace(/<[^>]+>/g, '').trim();
    return { title: p.title, url: ii?.thumburl ?? ii?.url, width: ii?.thumbwidth, height: ii?.thumbheight, license: normalizeLicense(strip(md.LicenseShortName?.value) || 'unknown'), licenseUrl: md.LicenseUrl?.value, author: strip(md.Artist?.value), attribution: `${strip(md.Artist?.value)} / Wikimedia Commons / ${strip(md.LicenseShortName?.value)}`, source: 'wikimedia' as const, landing: ii?.descriptionurl };
  }).filter((c) => c.url && LICENSES[c.license]?.commercial);
}
