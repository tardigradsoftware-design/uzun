/**
 * Dataset import: data/source/uzun_tts.xlsx (+ toplu_seneryolar.xlsx metadata) → data/scripts.json
 * Every script is kept VERBATIM (narration must not be altered).
 */
import ExcelJS from 'exceljs';
import { existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../lib/paths';

export type ScriptRecord = {
  id: string; longTts: string; shortTts?: string; longTitle?: string; shortTitle?: string;
  longTags?: string; shortTags?: string; longHashtags?: string; shortHashtags?: string; endScreenId?: string;
  audio: { long: string; short: string };
};

const cellText = (v: any): string => (v == null ? '' : typeof v === 'object' ? (v.richText ? v.richText.map((r: any) => r.text).join('') : v.text ?? v.result ?? String(v)) : String(v)).trim();

async function readSheet(file: string): Promise<Array<Record<string, string>>> {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(file);
  const ws = wb.worksheets[0];
  const rows: Array<Record<string, string>> = [];
  let header: string[] = [];
  ws.eachRow((row, n) => {
    const vals = (row.values as any[]).slice(1).map(cellText);
    if (n === 1) header = vals.map((h) => h.toLowerCase());
    else if (vals[0]) rows.push(Object.fromEntries(header.map((h, i) => [h, vals[i] ?? ''])));
  });
  return rows;
}

export async function importDataset() {
  const src = join(ROOT, 'input'); // original Excel files — read-only, never written
  const long = await readSheet(join(src, 'uzun_tts.xlsx'));
  const metaFile = join(src, 'toplu_seneryolar.xlsx');
  const meta = existsSync(metaFile) ? await readSheet(metaFile) : [];
  const byId = new Map(meta.map((m) => [m['video id'], m]));
  const records: ScriptRecord[] = long.map((r) => {
    const id = r['video id'];
    const m = byId.get(id) ?? {};
    return {
      id, longTts: r['uzun video tts'], shortTts: m['shorts video tts'] || undefined,
      longTitle: m['uzun video başlığı'] || undefined, shortTitle: m['shorts video başlığı'] || undefined,
      longTags: m['uzun video etiketler'] || undefined, shortTags: m['shorts etiketler'] || undefined,
      longHashtags: m['uzun video hastaglar'] || undefined, shortHashtags: m['shorts hastaglar'] || undefined,
      endScreenId: m['end_screen_id'] || undefined,
      audio: { long: `input/voiceovers/${id}_uzun.mp3`, short: `input/voiceovers/${id}_kisa.mp3` },
    };
  });
  mkdirSync(join(ROOT, 'storyboards'), { recursive: true });
  writeFileSync(join(ROOT, 'storyboards', 'scripts.json'), JSON.stringify(records, null, 2));
  return records;
}

if (require.main === module) importDataset().then((r) => console.log(`${r.length} scripts → storyboards/scripts.json`));
