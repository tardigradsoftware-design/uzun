import { describe, it, expect } from 'vitest';
import { extractNumbers } from '../pipeline/planner/numbers';
import { splitSentences } from '../pipeline/planner/segment';
import { planStoryboard } from '../pipeline/planner/plan';
import { computeTimeline } from '../src/engine/timeline';
import { resolveStyle } from '../src/design/styles';

describe('number extraction', () => {
  it('percent words', () => { const n = extractNumbers('Dünya nüfusunun yüzde altmış yedisi çevrimiçi.'); expect(n[0].value).toBe(67); expect(n[0].percent).toBe(true); });
  it('years', () => { const n = extractNumbers('1969 yılında başladı, 1991 yılında web doğdu'); expect(n.filter((x) => x.year).map((x) => x.value)).toEqual([1969, 1991]); });
  it('scaled digits', () => { expect(extractNumbers('4,5 milyar insan')[0].value).toBe(4.5e9); });
  it('article "bir" is not a number', () => { expect(extractNumbers('bir ağ nasıl çalışıyor')).toHaveLength(0); });
});

describe('segmentation', () => {
  it('keeps T.C. abbreviation', () => { expect(splitSentences('Metne T.C. kimlik numaranı yaz. Gönder.')).toHaveLength(2); });
  it('keeps abbreviations and decimals', () => { expect(splitSentences('Dr. Ayşe geldi. Oran 3.5 oldu! Neden?')).toEqual(['Dr. Ayşe geldi.', 'Oran 3.5 oldu!', 'Neden?']); });
});

describe('planner + timeline', () => {
  const text = 'Yapay zekâ hayatımızı değiştiriyor. Bugün şirketlerin yüzde kırkı bu teknolojiyi kullanıyor. Peki bu nasıl oldu? Önce veri toplandı, sonra modeller eğitildi, en sonunda ürünler doğdu. Gelecek şimdiden burada.';
  const words: any[] = []; const sentences: any[] = [];
  let t = 0.3;
  splitSentences(text).forEach((s, si) => { const ws = s.split(' '); const w0 = words.length; ws.forEach((w) => { words.push({ text: w, start: t, end: t + 0.35, sentence: si, emphasis: 0.2, pauseAfter: 0.05, matched: true }); t += 0.4; }); sentences.push({ index: si, text: s, wordStart: w0, wordEnd: words.length - 1, start: words[w0].start, end: words[words.length - 1].end }); t += 0.6; });
  const al: any = { method: 'proportional', language: 'tr', durationSec: t + 0.5, words, sentences, quality: {} };
  const { storyboard } = planStoryboard(al, { language: 'tr', format: '1080p30' }, { slug: 't', audioSrc: null, scriptText: text });
  it('picks semantic scene types', () => {
    const types = storyboard.scenes.map((s) => s.type);
    expect(types[0]).toBe('title');
    expect(types).toContain('stat');
    expect(types).toContain('question');
    expect(types).toContain('process');
    expect(types[types.length - 1]).toBe('conclusion');
  });
  it('scenes are contiguous and cover the narration', () => {
    const sc = storyboard.scenes;
    expect(sc[0].start).toBe(0);
    for (let i = 1; i < sc.length; i++) expect(sc[i].start).toBeCloseTo(sc[i - 1].end, 3);
    expect(sc[sc.length - 1].end).toBeCloseTo(al.durationSec, 3);
  });
  it('timeline frames sum exactly to the audio length (sync invariant)', () => {
    const tl = computeTimeline(storyboard, resolveStyle(storyboard.style.name));
    const total = tl.scenes.reduce((a, s) => a + s.duration, 0) - tl.scenes.reduce((a, s) => a + (s.transitionIn?.durationFrames ?? 0), 0);
    expect(total).toBe(tl.totalFrames);
    tl.scenes.forEach((s, i) => { if (i) expect(s.seqStart).toBe(tl.scenes[i - 1].seqStart + tl.scenes[i - 1].duration - (s.transitionIn?.durationFrames ?? 0)); });
  });
});
