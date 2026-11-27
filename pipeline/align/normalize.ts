/**
 * Text normalisation for alignment (Turkish-first, English supported):
 * case-folding with Turkish rules, punctuation stripping, and number → words expansion so that
 * ASR output "%62" / "10" matches script text "yüzde altmış iki" / "on" (and vice versa).
 */
const ONES_TR = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
const TENS_TR = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
const SCALES_TR = ['', 'bin', 'milyon', 'milyar', 'trilyon'];

function tr999(n: number): string[] {
  const out: string[] = [];
  const h = Math.floor(n / 100), t = Math.floor((n % 100) / 10), o = n % 10;
  if (h) { if (h > 1) out.push(ONES_TR[h]); out.push('yüz'); }
  if (t) out.push(TENS_TR[t]);
  if (o) out.push(ONES_TR[o]);
  return out;
}

export function numberToWordsTR(n: number): string[] {
  if (n === 0) return ['sıfır'];
  const neg = n < 0; n = Math.abs(Math.floor(n));
  const out: string[] = [];
  let scale = 0;
  const groups: string[][] = [];
  while (n > 0) { const g = n % 1000; groups.unshift(g === 0 ? [] : scale === 1 && g === 1 ? ['bin'] : [...tr999(g), ...(SCALES_TR[scale] ? [SCALES_TR[scale]] : [])]); n = Math.floor(n / 1000); scale++; }
  groups.forEach((g) => out.push(...g));
  return neg ? ['eksi', ...out] : out;
}

const ONES_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS_EN = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
export function numberToWordsEN(n: number): string[] {
  n = Math.floor(Math.abs(n));
  if (n < 20) return [ONES_EN[n]];
  if (n < 100) return [TENS_EN[Math.floor(n / 10)], ...(n % 10 ? [ONES_EN[n % 10]] : [])];
  if (n < 1000) return [ONES_EN[Math.floor(n / 100)], 'hundred', ...(n % 100 ? numberToWordsEN(n % 100) : [])];
  for (const [v, w] of [[1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand']] as const) if (n >= v) return [...numberToWordsEN(Math.floor(n / v)), w, ...(n % v ? numberToWordsEN(n % v) : [])];
  return [String(n)];
}

export const foldTR = (s: string) => s.replace(/İ/g, 'i').replace(/I/g, 'ı').toLocaleLowerCase('tr-TR').normalize('NFC');
export const fold = (s: string, lang: string) => (lang.startsWith('tr') ? foldTR(s) : s.toLowerCase());

/** Strip punctuation but keep letters, digits, %, decimal separators inside numbers. */
export const clean = (s: string) => s.replace(/[“”"'‘’«»()\[\]{}…!?;:]/g, '').replace(/(?<!\d)[.,](?!\d)/g, '').replace(/[-–—]+$/g, '').trim();

/** Expands one surface word into normalised sub-tokens. */
export function expandToken(word: string, lang = 'tr'): string[] {
  const w = clean(fold(word, lang));
  if (!w) return [];
  const toWords = lang.startsWith('tr') ? numberToWordsTR : numberToWordsEN;
  // percent
  let m = w.match(/^%(\d+(?:[.,]\d+)?)$/) ?? w.match(/^(\d+(?:[.,]\d+)?)%$/);
  if (m) return [lang.startsWith('tr') ? 'yüzde' : '', ...numberWords(m[1], lang)].filter(Boolean).concat(lang.startsWith('tr') ? [] : ['percent']);
  // number with suffix: 2024'te, 1990'larda, 3'ü
  m = w.match(/^(\d[\d.,]*)['’]?(\p{L}+)?$/u);
  if (m) return [...numberWords(m[1], lang), ...(m[2] ? [m[2]] : [])];
  // ordinal "1." handled by clean; plain
  void toWords;
  return w.split(/[-/]/).filter(Boolean);
}

function numberWords(s: string, lang: string): string[] {
  const toWords = lang.startsWith('tr') ? numberToWordsTR : numberToWordsEN;
  // Turkish: "." thousands, "," decimal; English: "," thousands, "." decimal
  const tr = lang.startsWith('tr');
  const thousands = tr ? /\./g : /,/g;
  const dec = tr ? ',' : '.';
  const looksThousands = tr ? /^\d{1,3}(\.\d{3})+$/.test(s) : /^\d{1,3}(,\d{3})+$/.test(s);
  if (looksThousands) return toWords(parseInt(s.replace(thousands, ''), 10));
  const [a, b] = s.replace(tr ? '.' : ',', dec).split(dec);
  const out = toWords(parseInt(a, 10));
  if (b) out.push(tr ? 'virgül' : 'point', ...b.split('').flatMap((d) => toWords(parseInt(d, 10))));
  return out;
}

/** Rough syllable count (vowel groups) — used for proportional timing. */
export function syllables(word: string): number {
  const m = foldTR(word).match(/[aeıioöuüâîûy]+/g);
  return Math.max(1, m ? m.length : Math.ceil(word.length / 3));
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const dp = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0]; dp[0] = i;
    for (let j = 1; j <= b.length; j++) { const tmp = dp[j]; dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = tmp; }
  }
  return dp[b.length];
}
export const similarity = (a: string, b: string) => 1 - levenshtein(a, b) / Math.max(1, Math.max(a.length, b.length));
