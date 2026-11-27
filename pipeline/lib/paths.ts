import { existsSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

export const ROOT = resolve(__dirname, '..', '..');
export const PUBLIC = join(ROOT, 'public');
export const PROJECTS = join(ROOT, 'projects');
export const TOOLS = join(ROOT, 'tools');

export function projectPaths(slug: string) {
  const dir = join(PROJECTS, slug);
  const p = {
    dir,
    input: join(dir, 'input'),
    work: join(dir, 'work'),
    out: join(dir, 'out'),
    stills: join(dir, 'out', 'stills'),
    /** media for this project are served from public/projects/<slug>/ */
    publicDir: join(PUBLIC, 'projects', slug),
    publicRel: `projects/${slug}`,
    brief: join(dir, 'input', 'brief.json'),
    script: join(dir, 'input', 'script.txt'),
    analysis: join(dir, 'work', 'audio-analysis.json'),
    asr: join(dir, 'work', 'asr.json'),
    alignment: join(dir, 'work', 'alignment.json'),
    scriptAnalysis: join(dir, 'work', 'script-analysis.json'),
    storyboard: join(dir, 'work', 'storyboard.json'),
    qcReport: join(dir, 'out', 'qc-report.json'),
    assets: join(dir, 'assets.json'),
  };
  return p;
}

export const ensureDir = (d: string) => { if (!existsSync(d)) mkdirSync(d, { recursive: true }); return d; };
