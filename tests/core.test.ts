import { describe, it, expect } from 'vitest';
import { springStep, stackedSpring, SPRINGS, springSettleTime } from '../src/core/springs';
import { EASE, expApproach } from '../src/core/easing';
import { shuffle, rng } from '../src/core/random';

describe('closed-form springs', () => {
  it('starts at 0 and settles at 1', () => {
    for (const cfg of Object.values(SPRINGS)) {
      expect(springStep(0, cfg)).toBe(0);
      expect(springStep(10, cfg)).toBeCloseTo(1, 3);
    }
  });
  it('critical spring never overshoots; bouncy does', () => {
    const max = (cfg: any) => Math.max(...Array.from({ length: 300 }, (_, i) => springStep(i / 100, cfg)));
    expect(max(SPRINGS.critical)).toBeLessThanOrEqual(1.0005);
    expect(max(SPRINGS.bouncy)).toBeGreaterThan(1.05);
  });
  it('is a pure function of time (order independent)', () => {
    const a = [0.5, 0.1, 0.9].map((t) => springStep(t, SPRINGS.snappy));
    const b = [0.9, 0.5, 0.1].map((t) => springStep(t, SPRINGS.snappy)).reverse();
    expect(a).toEqual([b[1], b[0], b[2]]);
  });
  it('stacked springs reach each new target', () => {
    const keys = [{ frame: 0, value: 0 }, { frame: 10, value: 100 }, { frame: 100, value: 40 }];
    expect(stackedSpring(95, 30, keys)).toBeCloseTo(100, 0);
    expect(stackedSpring(400, 30, keys)).toBeCloseTo(40, 1);
  });
  it('settle time is finite', () => { expect(springSettleTime(SPRINGS.critical)).toBeLessThan(2); });
});

describe('easing & randomness', () => {
  it('eases map 0→0 and 1→1', () => { for (const [k, f] of Object.entries(EASE)) { expect(f(0), k).toBeCloseTo(0, 3); expect(f(1), k).toBeCloseTo(1, 3); } });
  it('exp approach', () => { expect(expApproach(0)).toBe(0); expect(expApproach(1000)).toBeCloseTo(1); });
  it('seeded rng is deterministic', () => { expect(rng(5)()).toBe(rng(5)()); expect(shuffle([1, 2, 3, 4, 5], 'x')).toEqual(shuffle([1, 2, 3, 4, 5], 'x')); });
});
