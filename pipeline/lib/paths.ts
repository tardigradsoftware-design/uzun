import { existsSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

export const ROOT = resolve(__dirname, '..', '..');
export const PUBLIC = join(ROOT, 'public');
export const TOOLS = join(ROOT, 'tools');

/** Per-video paths (brief §19 folder layout). */
export function videoPaths(id: string) {
  const dir = join(ROOT, 'videos', id);
  return {
    dir,
    voice: join(ROOT, 'input', 'voiceovers', `${id}_uzun.mp3`),
    /** renderer serves media from public/: voice is copied byte-identically to public/voice/<ID>.mp3 */
    publicVoiceRel: `voice/${id}.mp3`,
    publicVoice: join(PUBLIC, 'voice', `${id}.mp3`),
    analysis: join(dir, 'analysis.json'),
    legal: join(dir, 'legal.json'),
    audioAnalysis: join(dir, 'audio-analysis.json'),
    alignment: join(dir, 'alignment.json'),
    storyboard: join(dir, 'storyboard.json'),
    work: join(ROOT, 'logs', id),
    subtitlesSrt: join(ROOT, 'subtitles', `${id}.srt`),
    subtitlesVtt: join(ROOT, 'subtitles', `${id}.vtt`),
    storyboardMd: join(ROOT, 'storyboards', `${id}.md`),
    sourcesMd: join(ROOT, 'sources', `${id}.md`),
    qcReport: join(ROOT, 'reports', 'qc', `${id}.md`),
    previewDir: join(ROOT, 'previews', id),
  };
}

export const ensureDir = (d: string) => { if (!existsSync(d)) mkdirSync(d, { recursive: true }); return d; };
