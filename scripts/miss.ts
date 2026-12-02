/** Çekim ifadelerinden seslendirme METNİNDE bulunmayanları listeler (hizalama gerekmez): npx tsx scripts/miss.ts VID_001 [...] */
import { readFileSync } from 'node:fs';
import { findPhrase, type Word } from '../src/sync/timeline';
import type { Shot } from '../src/tempo/engine';
const recs = JSON.parse(readFileSync('storyboards/scripts.json', 'utf8')) as Array<{ id: string; longTts: string; shortTts: string }>;
(async () => {
  for (const id of process.argv.slice(2)) {
    const rec = recs.find((r) => r.id === id.replace(/_K\d*$/, ''))!; const words: Word[] = (/_K\d*$/.test(id) ? rec.shortTts : rec.longTts).split(/\s+/).map((t) => ({ text: t, start: 0, end: 0 }));
    const { META, SHOTS } = (await import(`../src/compositions/${id}/storyboard.tsx`)) as { META: { speed: { hookEnd: string } }; SHOTS: Shot[] };
    const out: string[] = [];
    if (findPhrase(words, META.speed.hookEnd) < 0) out.push(`hookEnd "${META.speed.hookEnd}"`);
    let cur = 0; const idx = SHOTS.map((s, k) => { const i = findPhrase(words, s.at, cur); if (i < 0) out.push(`#${k + 1} at "${s.at}"`); else cur = i + 1; return i < 0 ? cur : i; });
    SHOTS.forEach((s, k) => { const end = idx[k + 1] ?? words.length; for (const p of s.uses ?? []) if (findPhrase(words, p, idx[k], end) < 0) out.push(`#${k + 1} "${s.at}" → "${p}"`); });
    console.log(`${id}: ${out.length ? out.join(' | ') : 'OK'}`);
  }
})();
