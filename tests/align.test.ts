import { describe, it, expect } from 'vitest';
import { numberToWordsTR, expandToken, foldTR, syllables } from '../pipeline/align/normalize';
import { alignScriptToAsr } from '../pipeline/align/sequence';
import { fixCollapsedWords } from '../pipeline/align/refine';
import { proportionalAlign } from '../pipeline/align/proportional';

describe('Turkish normalisation', () => {
  it('numbers to words', () => {
    expect(numberToWordsTR(62).join(' ')).toBe('altmış iki');
    expect(numberToWordsTR(1969).join(' ')).toBe('bin dokuz yüz altmış dokuz');
    expect(numberToWordsTR(2_500_000).join(' ')).toBe('iki milyon beş yüz bin');
    expect(numberToWordsTR(100).join(' ')).toBe('yüz');
  });
  it('expands ASR tokens', () => {
    expect(expandToken('%62')).toEqual(['yüzde', 'altmış', 'iki']);
    expect(expandToken("1990'larda")).toEqual(['bin', 'dokuz', 'yüz', 'doksan', 'larda']);
    expect(expandToken('İstanbul,')).toEqual(['istanbul']);
  });
  it('Turkish case folding', () => { expect(foldTR('IŞIK İLE')).toBe('ışık ile'); });
  it('syllables', () => { expect(syllables('teknolojisi')).toBe(5); });
});

describe('script/ASR alignment', () => {
  it('maps digits & spelling variants onto script words', () => {
    const script = 'Bugün yüzde altmış iki oranında şirket yapay zekâ kullanıyor.'.split(' ');
    const asr = [
      { text: 'Bugün', start: 0, end: 0.4 }, { text: '%62', start: 0.4, end: 1.4 }, { text: 'oranında', start: 1.4, end: 2 },
      { text: 'şirket', start: 2, end: 2.4 }, { text: 'yapay', start: 2.4, end: 2.8 }, { text: 'Zeka', start: 2.8, end: 3.2 }, { text: 'kullanıyor.', start: 3.2, end: 4 },
    ];
    const { words, matchedRatio } = alignScriptToAsr(script, asr);
    expect(matchedRatio).toBe(1);
    expect(words[1].start).toBeCloseTo(0.4, 2);
    expect(words[3].end).toBeCloseTo(1.4, 2);
    expect(words.map((w) => w.text)).toEqual(script);
  });
  it('interpolates words missing from ASR', () => {
    const { words } = alignScriptToAsr(['bir', 'iki', 'üç', 'dört'], [{ text: 'bir', start: 0, end: 0.5 }, { text: 'dört', start: 2, end: 2.5 }]);
    expect(words[1].start).toBeGreaterThanOrEqual(0.5);
    expect(words[2].end).toBeLessThanOrEqual(2.0001);
  });
  it('repairs zero-length words', () => {
    const w = fixCollapsedWords([{ text: 'Peki', start: 10.92, end: 10.92, matched: true }, { text: 'bu', start: 10.94, end: 11, matched: true }, { text: 'değişim', start: 11, end: 11.67, matched: true }]);
    expect(w[0].end - w[0].start).toBeGreaterThan(0.15);
    expect(w[2].end).toBeCloseTo(11.67);
  });
  it('proportional fallback respects pauses', () => {
    const words = proportionalAlign(['Bir', 'cümle.', 'İkinci', 'cümle.'], [{ start: 0, end: 1 }, { start: 1.6, end: 2.6 }]);
    expect(words[2].start).toBeCloseTo(1.6, 1);
  });
});
