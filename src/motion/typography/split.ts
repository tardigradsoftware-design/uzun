/** Grapheme/word splitting that is safe for Turkish (İ, ı, ğ, ş …) and emoji. */
const seg = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter('tr', { granularity: 'grapheme' }) : null;

export const graphemes = (s: string): string[] => (seg ? Array.from(seg.segment(s), (x) => x.segment) : Array.from(s));
export const words = (s: string): string[] => s.split(/\s+/).filter(Boolean);
/** Turkish-correct case mapping */
export const upper = (s: string) => s.toLocaleUpperCase('tr-TR');
export const lower = (s: string) => s.toLocaleLowerCase('tr-TR');
