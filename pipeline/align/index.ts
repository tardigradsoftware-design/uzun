/**
 * Narration alignment orchestrator → work/alignment.json
 *   1. whisper.cpp word timestamps (if available) → script/ASR DP alignment (script text wins)
 *   2. onset refinement against measured speech segments
 *   3. fallback: proportional pause-mapped alignment
 *   4. emphasis + pause annotations, sentence spans, quality metrics
 */
import { writeFileSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { analyzeAudio, AudioAnalysis } from '../audio/analyze';
import { transcribe, whisperAvailable } from './whisper';
import { alignScriptToAsr, TimedWord } from './sequence';
import { proportionalAlign } from './proportional';
import { refineWithSpeech } from './refine';
import { scoreEmphasis } from './emphasis';
import { segmentScript } from '../text/segment';
import { log, warn } from '../lib/exec';

export type Alignment = {
  method: 'whisper+script' | 'proportional';
  model?: string; language: string; durationSec: number;
  words: Array<{ text: string; start: number; end: number; sentence: number; emphasis: number; pauseAfter: number; matched: boolean }>;
  sentences: Array<{ index: number; text: string; start: number; end: number; wordStart: number; wordEnd: number }>;
  quality: { matchedRatio?: number; refineAdjustments?: number; meanOnsetShift?: number; asrText?: string; crossCheckMeanDiff?: number };
};

export async function alignNarration(opts: { audioFile: string; script: string; lang?: string; workDir: string; model?: string; forceProportional?: boolean; analysis?: AudioAnalysis }): Promise<Alignment> {
  const lang = opts.lang ?? 'tr';
  const audio = opts.analysis ?? analyzeAudio(opts.audioFile);
  const sentences = segmentScript(opts.script);
  const scriptWords = sentences.flatMap((s) => s.words);
  let words: TimedWord[];
  let method: Alignment['method'] = 'proportional';
  const quality: Alignment['quality'] = {};
  let model: string | undefined;
  const prop = proportionalAlign(scriptWords, audio.speech);
  if (!opts.forceProportional && whisperAvailable()) {
    const asrPath = join(opts.workDir, 'asr');
    // önbellek ses dosyasının boyutuna bağlı: ses değişirse yeniden transkripsiyon
    const audioKey = statSync(opts.audioFile).size;
    const cached = existsSync(asrPath + '.cache.json') ? JSON.parse(readFileSync(asrPath + '.cache.json', 'utf8')) : null;
    const res = cached && cached.model === (opts.model ?? 'large-v3-turbo') && cached.audioKey === audioKey
      ? cached
      : { ...transcribe(opts.audioFile, asrPath, { lang, model: opts.model }), audioKey };
    writeFileSync(asrPath + '.cache.json', JSON.stringify(res));
    model = res.model;
    const al = alignScriptToAsr(scriptWords, res.words, lang);
    quality.matchedRatio = al.matchedRatio; quality.asrText = res.text;
    if (al.matchedRatio < 0.5) { warn(`low script/ASR match (${(al.matchedRatio * 100).toFixed(0)}%) — script may differ from audio; using proportional alignment`); words = prop; }
    else { words = al.words; method = 'whisper+script'; }
  } else {
    if (!opts.forceProportional) warn('whisper unavailable — using proportional alignment');
    words = prop;
  }
  const ref = refineWithSpeech(words, audio.speech);
  words = ref.words;
  quality.refineAdjustments = ref.adjustments; quality.meanOnsetShift = ref.meanShift;
  if (method !== 'proportional') quality.crossCheckMeanDiff = words.reduce((s, w, i) => s + Math.abs(w.start - prop[i].start), 0) / words.length;
  // annotate
  let wi = 0;
  sentences.forEach((s) => s.words.forEach(() => { (words[wi] as any).sentence = s.index; wi++; }));
  const emph = scoreEmphasis(words, audio);
  const out: Alignment = {
    method, model, language: lang, durationSec: audio.probe.durationSec,
    words: words.map((w, i) => ({ text: w.text, start: r3(w.start), end: r3(w.end), sentence: w.sentence ?? 0, emphasis: r3(emph[i]), pauseAfter: r3(Math.max(0, (words[i + 1]?.start ?? audio.probe.durationSec) - w.end)), matched: w.matched })),
    sentences: sentences.map((s) => ({ index: s.index, text: s.text, wordStart: s.wordStart, wordEnd: s.wordEnd, start: r3(words[s.wordStart].start), end: r3(words[s.wordEnd].end) })),
    quality,
  };
  log(`aligned ${out.words.length} words via ${method}${model ? ` (${model})` : ''}; refine adj=${ref.adjustments}`);
  return out;
}

const r3 = (x: number) => Math.round(x * 1000) / 1000;
