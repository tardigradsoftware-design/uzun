/** Script segmentation: sentences → clauses → words, with Turkish-aware abbreviation & number handling. */
export type Sentence = { index: number; text: string; words: string[]; wordStart: number; wordEnd: number; clauses: Array<{ text: string; wordStart: number; wordEnd: number }> };

const ABBR = /\b(Dr|Prof|Doç|Av|Sn|vb|vs|örn|yy|bkz|St|Mr|Mrs|Ms|Inc|Ltd|No|Fig|vol|ca|approx|etc|e\.g|i\.e)\.$/i;

export function normalizeScript(raw: string): string {
  return raw.replace(/\r/g, '').replace(/[ \t]+/g, ' ').replace(/\n{2,}/g, '\n\n').trim();
}

export function splitSentences(text: string): string[] {
  const t = normalizeScript(text).replace(/\n+/g, ' ');
  const out: string[] = [];
  let cur = '';
  const tokens = t.split(/(\s+)/);
  for (let i = 0; i < tokens.length; i++) {
    cur += tokens[i];
    const tok = tokens[i];
    if (/\s/.test(tok) || !tok) continue;
    const end = /[.!?…]+["”'’»)]*$/.test(tok) && !ABBR.test(tok) && !/^\d+\.$/.test(tok) && !/^(\p{Lu}\.){1,3}$/u.test(tok);
    if (end) { out.push(cur.trim()); cur = ''; }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

export function segmentScript(text: string): Sentence[] {
  const sents = splitSentences(text);
  let w = 0;
  return sents.map((s, index) => {
    const words = s.split(/\s+/).filter(Boolean);
    const clauses: Sentence['clauses'] = [];
    let cs = 0;
    words.forEach((wd, k) => {
      if (/[,;:—–]$/.test(wd) || k === words.length - 1) { clauses.push({ text: words.slice(cs, k + 1).join(' '), wordStart: w + cs, wordEnd: w + k }); cs = k + 1; }
    });
    const r = { index, text: s, words, wordStart: w, wordEnd: w + words.length - 1, clauses };
    w += words.length;
    return r;
  });
}
