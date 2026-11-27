/**
 * Built-in demo storyboard (no audio) — exercises every scene family so the library can be
 * previewed in Studio and smoke-rendered without a project. Word timings are synthetic.
 */
import type { Storyboard, Word } from '../engine/schema';

const script: Array<[string, number]> = [
  ['Bilgi, hiç olmadığı kadar hızlı akıyor.', 0],
  ['Her gün dört yüz milyon terabayt veri üretiyoruz.', 1],
  ['Peki bu veri nereye gidiyor?', 2],
  ['Önce toplanıyor, sonra işleniyor, en sonunda anlama dönüşüyor.', 3],
];

function synthWords(): Word[] {
  const words: Word[] = [];
  let t = 0.4;
  script.forEach(([s, si]) => {
    s.split(/\s+/).forEach((w) => { const d = 0.18 + w.length * 0.045; words.push({ text: w, start: t, end: t + d, sentence: si }); t += d + 0.05; });
    t += 0.5;
  });
  return words;
}

const words = synthWords();
const sentEnd = (si: number) => Math.max(...words.filter((w) => w.sentence === si).map((w) => w.end));
const sentStart = (si: number) => Math.min(...words.filter((w) => w.sentence === si).map((w) => w.start));

export const demoStoryboard: Storyboard = {
  version: 1,
  meta: { title: 'Motion engine demo', slug: 'demo', language: 'tr' },
  format: { width: 1920, height: 1080, fps: 30 },
  style: { name: 'cinematic' },
  audio: { src: null, durationSec: sentEnd(3) + 1.2, volume: 1 },
  words,
  captions: { mode: 'karaoke', position: 'bottom', maxWords: 7, emphasis: true },
  globalFx: {},
  visualLeadFrames: 2,
  scenes: [
    { id: 's1', type: 'title', start: 0, end: sentStart(1) - 0.1, props: { kicker: 'Veri Çağı', title: 'Bilgi akıyor', subtitle: 'Hiç olmadığı kadar hızlı.' } },
    { id: 's2', type: 'stat', start: sentStart(1) - 0.1, end: sentStart(2) - 0.1, props: { value: 400, suffix: ' milyon TB', label: 'her gün üretilen veri', cue: 'dört', visual: 'rings', kicker: 'Günlük' }, transitionIn: { kind: 'zoomThrough' } },
    { id: 's3', type: 'question', start: sentStart(2) - 0.1, end: sentStart(3) - 0.1, props: { question: 'Peki bu veri nereye gidiyor?', emphasis: ['nereye'] }, transitionIn: { kind: 'blurDissolve' } },
    { id: 's4', type: 'process', start: sentStart(3) - 0.1, end: sentEnd(3) + 1.2, props: { title: 'Veriden anlama', steps: [{ title: 'Toplama', icon: 'database', cue: 'toplanıyor' }, { title: 'İşleme', icon: 'cpu', cue: 'işleniyor' }, { title: 'Anlam', icon: 'lightbulb', cue: 'anlama' }] }, transitionIn: { kind: 'maskReveal' } },
  ],
};
