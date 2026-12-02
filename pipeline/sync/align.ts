/** FAZ 7 — Audio analysis + word-level alignment for one video (Whisper + script DP + onset refinement). */
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { videoPaths, ensureDir, ROOT, isShort, baseId } from '../lib/paths';
import { analyzeAudio } from '../audio/analyze';
import { alignNarration } from '../align';

export async function alignVideo(id: string) {
  const p = videoPaths(id);
  if (!existsSync(p.voice)) throw new Error(`Seslendirme yok: ${p.voice}`);
  ensureDir(p.dir); ensureDir(p.work); ensureDir(join(ROOT, 'public', 'voice'));
  copyFileSync(p.voice, p.publicVoice); // byte-identical copy for the renderer
  const recs = JSON.parse(readFileSync(join(ROOT, 'storyboards', 'scripts.json'), 'utf8')) as any[];
  const rec = recs.find((r) => r.id === baseId(id))!; const script = (isShort(id) ? rec.shortTts : rec.longTts) as string;
  const audio = analyzeAudio(p.voice);
  writeFileSync(p.audioAnalysis, JSON.stringify({ ...audio, envelope: undefined }, null, 2));
  const al = await alignNarration({ audioFile: p.voice, script, lang: 'tr', workDir: p.work, analysis: audio });
  writeFileSync(p.alignment, JSON.stringify(al, null, 2));
  return { audio, al };
}

if (require.main === module) alignVideo(process.argv[2]).then(({ audio, al }) => console.log(`${process.argv[2]}: ${audio.probe.durationSec.toFixed(1)}s, ${al.words.length} words, ${al.method}, matched ${((al.quality.matchedRatio ?? 0) * 100).toFixed(1)}%`));
