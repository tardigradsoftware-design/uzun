/** Storyboard çapalarından yeni metinde bulunmayanları listeler: npx tsx scripts/miss.ts VID_001 [...] */
import { readFileSync, existsSync } from 'node:fs';
import { findPhrase, type Word } from '../src/sync/timeline';
import { collectPhrases } from '../src/library/board';
const recs = JSON.parse(readFileSync('storyboards/scripts.json', 'utf8')) as any[];
(async () => {
  for (const id of process.argv.slice(2)) {
    const text = recs.find((r) => r.id === id).longTts as string;
    const words: Word[] = text.split(/\s+/).map((t) => ({ text: t, start: 0, end: 0 }));
    const { META, BOARD } = await import(`../src/compositions/${id}/storyboard.ts`);
    const out: string[] = [];
    if (findPhrase(words, META.speed.hookEnd) < 0) out.push(`hookEnd "${META.speed.hookEnd}"`);
    if (META.teaser) for (const k of ['from', 'unlock']) if (findPhrase(words, META.teaser[k]) < 0) out.push(`teaser.${k} "${META.teaser[k]}"`);
    let cur = 0; const idx: number[] = [];
    for (const b of BOARD) { const i = findPhrase(words, b.from, cur); if (i < 0) out.push(`${b.id} from "${b.from}"`); else cur = i + 1; idx.push(i < 0 ? cur : i); }
    BOARD.forEach((b: any, k: number) => { const end = (idx.slice(k + 1).find((x) => x >= 0) ?? words.length) + 1;
      for (const ph of collectPhrases(b.props)) if (findPhrase(words, ph, Math.max(0, idx[k]), end) < 0) out.push(`${b.id}.at "${ph}"`); });
    console.log(`${id}: ${out.length ? out.join(' | ') : 'OK'}`);
  }
})();
