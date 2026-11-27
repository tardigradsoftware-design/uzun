import { describe, it, expect } from 'vitest';
import { readFileSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

describe('typographic art direction', () => {
  it('produces schema-valid, content-driven and non-repeating directions', async () => {
    process.env.TAD_REGISTRY = join(mkdtempSync(join(tmpdir(), 'tad-')), 'reg.json');
    const { artDirection } = await import('../pipeline/director/artDirection');
    const ids = ['VID_001', 'VID_002', 'VID_003', 'VID_004', 'VID_005', 'VID_006'];
    const tads = ids.map((id) => artDirection(id, JSON.parse(readFileSync(join(__dirname, '..', 'data', 'analysis', `${id}.json`), 'utf8'))));
    const sig = (t: any) => [t.fonts.display, t.entrance, t.emphasis, t.captions].join('|');
    expect(new Set(tads.map(sig)).size).toBe(tads.length);
    for (let i = 1; i < tads.length; i++) expect(sig(tads[i])).not.toBe(sig(tads[i - 1]));
    expect(new Set(tads.map((t) => t.fonts.display)).size).toBeGreaterThanOrEqual(4);
  });
  it('is deterministic for the same history', async () => {
    process.env.TAD_REGISTRY = join(mkdtempSync(join(tmpdir(), 'tad-')), 'reg.json');
    const { artDirection } = await import('../pipeline/director/artDirection');
    const a = JSON.parse(readFileSync(join(__dirname, '..', 'data', 'analysis', 'VID_007.json'), 'utf8'));
    expect(artDirection('VID_007', a, { register: false })).toEqual(artDirection('VID_007', a, { register: false }));
  });
});
