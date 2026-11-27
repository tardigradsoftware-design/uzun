/** Extract numeric facts (value, unit, percent, year) from a sentence — digits or Turkish/English number words. */
const TR: Record<string, number> = { sıfır: 0, bir: 1, iki: 2, üç: 3, dört: 4, beş: 5, altı: 6, yedi: 7, sekiz: 8, dokuz: 9, on: 10, yirmi: 20, otuz: 30, kırk: 40, elli: 50, altmış: 60, yetmiş: 70, seksen: 80, doksan: 90 };
const TR_SCALE: Record<string, number> = { yüz: 100, bin: 1000, milyon: 1e6, milyar: 1e9, trilyon: 1e12 };
const EN: Record<string, number> = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const EN_SCALE: Record<string, number> = { hundred: 100, thousand: 1000, million: 1e6, billion: 1e9, trillion: 1e12 };

export type NumFact = { value: number; display: string; percent: boolean; year: boolean; unit?: string; scaleWord?: string; wordIndex: number; wordCount: number; cueWord: string };

const strip = (w: string) => w.toLocaleLowerCase('tr-TR').replace(/[^\p{L}\p{N}%.,]/gu, '').replace(/[.,]$/, '');

export function extractNumbers(text: string, lang = 'tr'): NumFact[] {
  const words = text.split(/\s+/);
  const out: NumFact[] = [];
  const ones = lang.startsWith('tr') ? TR : EN, scales = lang.startsWith('tr') ? TR_SCALE : EN_SCALE;
  let i = 0;
  while (i < words.length) {
    const w = strip(words[i]);
    let percent = false, start = i;
    if (w === 'yüzde' || w === '%') { percent = true; i++; }
    const d = strip(words[i] ?? '');
    let value: number | null = null, count = 0, scaleWord: string | undefined;
    const dm = d.match(/^%?(\d{1,3}(?:[.]\d{3})+|\d+(?:[.,]\d+)?)%?/);
    if (dm) {
      const raw = dm[1];
      value = /^\d{1,3}(\.\d{3})+$/.test(raw) && lang.startsWith('tr') ? parseInt(raw.replace(/\./g, ''), 10) : parseFloat(raw.replace(',', '.'));
      if (d.includes('%')) percent = true;
      count = 1;
      const nx = strip(words[i + 1] ?? '');
      const sc = Object.keys(scales).find((k) => nx.startsWith(k) && k !== 'yüz');
      if (sc) { value *= scales[sc]; scaleWord = sc; count++; }
    } else {
      let total = 0, cur = 0, k = i, any = false;
      while (k < words.length) {
        const t = strip(words[k]);
        const base = Object.keys(ones).find((x) => t === x || (t.startsWith(x) && t.length - x.length <= 4 && x.length >= 3));
        const sc = Object.keys(scales).find((x) => t === x || (t.startsWith(x) && t.length - x.length <= 4));
        if (base !== undefined && !(base === 'bir' && !any && !/^(bir)$/.test(t))) { cur += ones[base]; any = true; k++; continue; }
        if (sc) { if (scales[sc] === 100) cur = (cur || 1) * 100; else { total += (cur || 1) * scales[sc]; cur = 0; scaleWord = sc; } any = true; k++; continue; }
        break;
      }
      // a lone "bir" is the article "a", not a number
      if (any && !(k - i === 1 && /^bir$/.test(strip(words[i])))) { value = total + cur; count = k - i; }
    }
    if (value !== null && count > 0) {
      const year = !percent && Number.isInteger(value) && value >= 1000 && value <= 2100 && !scaleWord;
      const unitWord = strip(words[i + count] ?? '');
      out.push({ value, display: words.slice(start, i + count).join(' '), percent, year, unit: unitWord || undefined, scaleWord, wordIndex: start, wordCount: i + count - start, cueWord: words[start] });
      i += count;
    } else i = Math.max(i, start) + 1;
  }
  return out;
}
