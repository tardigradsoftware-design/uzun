/**
 * Scene planner: aligned narration → beats → semantic analysis → scene type + props + transition →
 * Storyboard draft. This is a deterministic first pass; the creative director (Claude) then refines
 * storyboard.json by hand for each real video (metaphors, wording, assets, pacing).
 */
import type { Alignment } from '../align';
import type { Storyboard, Scene } from '../../src/engine/schema';
import { storyboardSchema } from '../../src/engine/schema';
import { LEX, has, iconFor } from './lexicon';
import { extractNumbers } from './numbers';
import { PRESETS } from '../render/presets';
import { STYLES, type StyleName, type TransitionKind } from '../../src/design/styles';

export type Brief = {
  topic?: string; title?: string; language?: string; style?: StyleName | 'auto'; format?: string;
  captions?: Storyboard['captions']['mode']; music?: string; notes?: string;
};

type Beat = { words: Alignment['words']; w0: number; w1: number; start: number; end: number; text: string; sentenceIdx: number[]; pauseBefore: number };

export type BeatAnalysis = { beat: Beat; type: Scene['type']; score: Record<string, number>; reason: string; props: Record<string, any>; tone: 'neutral' | 'positive' | 'negative' | 'dramatic' };

const MIN_SCENE = 2.2, TARGET = 6.5, MAX_SCENE = 11;

/** Group sentences into beats of ~TARGET seconds; split long sentences at clause pauses. */
export function buildBeats(al: Alignment): Beat[] {
  const words = al.words;
  const units: Array<{ w0: number; w1: number }> = [];
  for (const s of al.sentences) {
    const dur = s.end - s.start;
    if (dur <= MAX_SCENE) { units.push({ w0: s.wordStart, w1: s.wordEnd }); continue; }
    // split at the best clause pauses
    let a = s.wordStart;
    for (let i = s.wordStart; i < s.wordEnd; i++) {
      const tooLong = words[i].end - words[a].start > TARGET && /[,;:—–]$/.test(words[i].text) && words[i].pauseAfter > 0.12;
      const hard = words[i].end - words[a].start > MAX_SCENE && words[i].pauseAfter > 0.08;
      if ((tooLong || hard) && s.wordEnd - i > 3) { units.push({ w0: a, w1: i }); a = i + 1; }
    }
    units.push({ w0: a, w1: s.wordEnd });
  }
  // units with a strong visual identity (numbers, questions, sequences, places) keep their own scene
  const textOf = (u: { w0: number; w1: number }) => words.slice(u.w0, u.w1 + 1).map((w) => w.text).join(' ');
  const strong = (u: { w0: number; w1: number }) => { const tx = textOf(u); return extractNumbers(tx).length > 0 || /\?$/.test(tx) || has(tx, LEX.sequence).length > 1 || Object.values(LEX.geo).some((k) => has(tx, k).length > 0) || /[“"«]/.test(tx); };
  const beats: Beat[] = [];
  for (let ui = 0; ui < units.length; ui++) {
    const u = units[ui];
    const last = beats[beats.length - 1];
    const dur = words[u.w1].end - words[u.w0].start;
    const lastDur = last ? last.end - last.start : 0;
    const isQuestion = /\?$/.test(words[u.w1].text);
    const lastIsQuestion = last ? /\?$/.test(words[last.w1].text) : false;
    const lastUnit = beats.length ? { w0: last.w0, w1: last.w1 } : null;
    const protectedPair = ui === units.length - 1 || beats.length === 1 && last!.w0 === 0 || strong(u) || (lastUnit && strong(lastUnit));
    if (last && !protectedPair && (dur < MIN_SCENE || lastDur < MIN_SCENE) && lastDur + dur <= TARGET + 1.5 && !isQuestion && !lastIsQuestion) {
      last.w1 = u.w1; last.end = words[u.w1].end; last.words = words.slice(last.w0, last.w1 + 1); last.text = last.words.map((w) => w.text).join(' ');
      last.sentenceIdx = [...new Set(last.words.map((w) => w.sentence))];
    } else {
      const ws = words.slice(u.w0, u.w1 + 1);
      beats.push({ words: ws, w0: u.w0, w1: u.w1, start: ws[0].start, end: ws[ws.length - 1].end, text: ws.map((w) => w.text).join(' '), sentenceIdx: [...new Set(ws.map((w) => w.sentence))], pauseBefore: u.w0 > 0 ? ws[0].start - words[u.w0 - 1].end : ws[0].start });
    }
  }
  return beats;
}

const shorten = (s: string, n = 6) => { const w = s.replace(/[.,;:!?]+$/g, '').split(/\s+/); return w.length <= n ? w.join(' ') : w.slice(0, n).join(' ') + '…'; };
const cap = (s: string) => s.charAt(0).toLocaleUpperCase('tr-TR') + s.slice(1);
const cleanWord = (w: string) => w.replace(/[.,;:!?"“”'’()]+/g, '');

const STOPWORDS = new Set(['ve', 'ile', 'de', 'da', 'bu', 'bir', 'şu', 'o', 'için', 'gibi', 'ama', 'ki', 'ne', 'daha', 'çok', 'en', 'her', 'şey', 'olan', 'olarak', 'kadar', 'sonra', 'önce', 'ise', 'veya', 'ya', 'hem', 'bile', 'artık', 'bugün', 'peki', 'nasıl', 'neden', 'yılında', 'yılı', 'yıl', 'şekilde', 'zaman', 'kendi', 'diğer', 'tüm', 'bütün', 'olacak', 'oldu', 'olur', 'değil', 'içinde', 'arasında', 'başına', 'gibi', 'the', 'and', 'of', 'to', 'in', 'is', 'it', 'that', 'for', 'on', 'with', 'as', 'are', 'was', 'this', 'by', 'be']);
const contentWords = (s: string) => s.split(/\s+/).map(cleanWord).filter((w) => w.length >= 3 && !STOPWORDS.has(w.toLocaleLowerCase('tr-TR')) && !/^\d/.test(w));
/** Simple stem (first 5 letters) frequency across the script → topical keywords. */
export function topKeywords(text: string, k = 4): string[] {
  const counts = new Map<string, { n: number; form: string }>();
  for (const w of contentWords(text)) { const st = w.toLocaleLowerCase('tr-TR').slice(0, 5); const c = counts.get(st); if (c) c.n++; else counts.set(st, { n: 1, form: w }); }
  return [...counts.values()].sort((a, b) => b.n - a.n || b.form.length - a.form.length).slice(0, k).map((c) => cap(c.form.toLocaleLowerCase('tr-TR')));
}
let GLOBAL_KEYWORDS: string[] = [];
let TOPIC_KICKER = '';

export function analyzeBeat(beat: Beat, i: number, n: number, lang: string): BeatAnalysis {
  const t = beat.text;
  const score: Record<string, number> = { statement: 1 };
  const reasons: string[] = [];
  const nums = extractNumbers(t, lang);
  const years = nums.filter((x) => x.year);
  const stats = nums.filter((x) => !x.year);
  const seq = has(t, LEX.sequence);
  const contrast = has(t, LEX.contrast);
  const defn = has(t, LEX.definition);
  const problem = has(t, LEX.problem), solution = has(t, LEX.solution), dramatic = has(t, LEX.dramatic);
  const geos = Object.entries(LEX.geo).filter(([, keys]) => has(t, keys).length).map(([name]) => name);
  const metaphors = Object.entries(LEX.metaphor).map(([k, keys]) => [k, has(t, keys).length] as const).filter(([, c]) => c > 0).sort((a, b) => b[1] - a[1]);
  const clauses = t.split(/[,;]/).map((c) => c.trim()).filter(Boolean);
  const emphWords = beat.words.filter((w) => w.emphasis >= 0.45).sort((a, b) => b.emphasis - a.emphasis).slice(0, 3).map((w) => cleanWord(w.text));

  if (i === 0) { score.title = 3; reasons.push('opening line'); }
  if (i === n - 1) { score.conclusion = 3; reasons.push('closing line'); }
  if (/\?\s*$/.test(t)) { score.question = 2.6; reasons.push('rhetorical question'); }
  if (/[“"«].{12,}[”"»]/.test(t)) { score.quote = 2.4; reasons.push('quotation'); }
  if (defn.length) { score.definition = 2.3; reasons.push(`definition marker "${defn[0]}"`); }
  if (stats.length === 1) { score.stat = 2.5 + (stats[0].percent ? 0.4 : 0); reasons.push(`number ${stats[0].display}`); }
  if (stats.length >= 2) { score.chart = 2.2 + stats.length * 0.2; reasons.push(`${stats.length} numbers → chart`); }
  if (years.length >= 2) { score.timeline = 2.8; reasons.push(`${years.length} years → timeline`); }
  else if (years.length === 1 && !stats.length) { score.editorial = 1.6; }
  if (seq.length >= 2 || (seq.length && clauses.length >= 3)) { score.process = 2.4 + seq.length * 0.2; reasons.push(`sequence markers ${seq.join('/')}`); }
  if (contrast.length && clauses.length >= 2) { score.comparison = 1.9; reasons.push(`contrast "${contrast[0]}"`); }
  if (clauses.length >= 4 && clauses.every((c) => c.split(/\s+/).length <= 5)) { score.list = 2.3; reasons.push('enumeration'); }
  if (geos.length) { score.map = 2.1 + geos.length * 0.2; reasons.push(`geography ${geos.join(', ')}`); }
  if (metaphors.length) { score.metaphor = 1.7 + metaphors[0][1] * 0.25; reasons.push(`metaphor:${metaphors[0][0]}`); }
  if (dramatic.length || (problem.length && t.length < 80)) { score.reveal = 1.5 + dramatic.length * 0.3; }
  if (has(t, LEX.science).length || has(t, ['küresel', 'dünya genelinde', 'global']).length) { score.threeD = 1.6; }
  if (beat.end - beat.start > 7.5 && (score.statement ?? 0) >= 1) { score.editorial = Math.max(score.editorial ?? 0, 1.5); }

  const type = (Object.entries(score).sort((a, b) => b[1] - a[1])[0][0]) as Scene['type'];
  const tone: BeatAnalysis['tone'] = dramatic.length ? 'dramatic' : problem.length > solution.length ? 'negative' : solution.length ? 'positive' : 'neutral';
  const props = buildProps(type, beat, { nums, stats, years, seq, contrast, geos, metaphors, clauses, emphWords, lang });
  return { beat, type, score, reason: reasons.join('; ') || 'narrative line', props, tone };
}

function buildProps(type: Scene['type'], beat: Beat, a: { nums: ReturnType<typeof extractNumbers>; stats: ReturnType<typeof extractNumbers>; years: ReturnType<typeof extractNumbers>; seq: string[]; contrast: string[]; geos: string[]; metaphors: ReadonlyArray<readonly [string, number]>; clauses: string[]; emphWords: string[]; lang: string }): Record<string, any> {
  const t = beat.text;
  switch (type) {
    case 'title': {
      // "X, rest" → title X, subtitle rest; short sentence → whole; else strongest content words
      const m = t.match(/^([^,;:]{2,40})[,;:]\s*(.+)$/);
      if (m) return { title: m[1].trim(), subtitle: cap(m[2].trim()), kicker: TOPIC_KICKER, variant: 'chars' };
      const wc = t.split(/\s+/).length;
      if (wc <= 6) return { title: t.replace(/[.]$/, ''), kicker: TOPIC_KICKER, variant: 'chars' };
      return { title: GLOBAL_KEYWORDS[0] ?? shorten(t, 4), subtitle: t, variant: 'chars' };
    }
    case 'stat': {
      const s = a.stats[0];
      const words = t.split(/\s+/);
      const rest = [...words.slice(0, s.wordIndex), ...words.slice(s.wordIndex + s.wordCount)].join(' ');
      const big = s.value >= 1e6;
      return { value: big ? s.value / (s.value >= 1e9 ? 1e9 : 1e6) : s.value, suffix: s.percent ? '%' : big ? (s.value >= 1e9 ? ' milyar' : ' milyon') : '', prefix: '', decimals: Number.isInteger(s.value) ? 0 : 1, label: cap(shorten(rest, 9)), cue: s.cueWord, visual: s.percent ? (s.value <= 100 ? 'units' : 'rings') : 'rings' };
    }
    case 'chart': return { kind: 'barH', title: cap(shorten(t, 8)), data: a.stats.slice(0, 6).map((s, k) => ({ label: s.unit ? cap(s.unit) : `#${k + 1}`, value: s.value, highlight: k === 0 })), suffix: a.stats.every((s) => s.percent) ? '%' : '', cue: a.stats[0].cueWord };
    case 'timeline': {
      const ws = t.split(/\s+/);
      return { title: '', events: a.years.slice(0, 6).map((y, k) => {
        const next = a.years[k + 1]?.wordIndex ?? ws.length;
        let tail = ws.slice(y.wordIndex + y.wordCount, next);
        while (tail.length && /^(yılında|yılı|yılda|senesinde|in|the|ve|and)[,]?$/i.test(cleanWord(tail[0]) + (tail[0].endsWith(',') ? ',' : ''))) tail = tail.slice(1);
        const cut = tail.findIndex((w) => /[,;.]$/.test(w));
        const phrase = (cut >= 0 ? tail.slice(0, cut + 1) : tail).join(' ').replace(/[,;.]$/, '').replace(/\s+(ve|and)$/i, '');
        return { label: String(y.value), title: cap(shorten(phrase || ws.slice(Math.max(0, y.wordIndex - 3), y.wordIndex).join(' '), 4).replace(/…$/, '')), cue: y.cueWord };
      }) };
    }
    case 'process': {
      const parts = a.clauses.length >= 2 ? a.clauses : t.split(/\s+(?=sonra|ardından|then|next)/i);
      return { steps: parts.slice(0, 5).map((c) => { const ws = c.split(/\s+/).filter((w) => !LEX.sequence.includes(w.toLocaleLowerCase('tr-TR'))); const key = ws.find((w) => w.length > 3) ?? ws[0]; return { title: cap(cleanWord(key ?? c)), sub: shorten(c, 5), icon: iconFor(c), cue: key }; }) };
    }
    case 'comparison': {
      // split into two sides: at a mid-sentence contrast marker, else at ';' / ',' when the marker opens the sentence
      const lowered = t.toLocaleLowerCase('tr-TR');
      const opener = a.contrast.find((c) => lowered.startsWith(c + ' ') || lowered.startsWith(c + ','));
      const body = opener ? t.slice(opener.length).replace(/^[\s,]+/, '') : t;
      let parts: string[] = [];
      const mid = a.contrast.filter((c) => c !== opener).map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      if (mid.length) parts = body.split(new RegExp(`\\s(?:${mid.join('|')})\\s`, 'i'));
      if (parts.length < 2) parts = body.split(/[;]|,\s/);
      const [l, r] = [parts[0] ?? body, parts.slice(1).join(', ') || ''];
      const key = (s: string) => cap(contentWords(s)[0] ?? shorten(s, 2));
      return { left: { title: key(l), items: [cap(l.trim().replace(/[.;,]$/, ''))], tone: 'neutral' }, right: { title: key(r), items: [cap(r.trim().replace(/[.;,]$/, ''))], tone: 'positive' } };
    }
    case 'list': return { items: a.clauses.slice(0, 6).map((c) => ({ text: cap(c.replace(/[.]$/, '')), icon: iconFor(c), cue: c.split(/\s+/)[0] })) };
    case 'quote': { const m = t.match(/[“"«](.+?)[”"»]/); return { quote: m ? m[1] : t, author: '' }; }
    case 'definition': { const term = t.split(/[,\s]/)[0]; return { term: cap(cleanWord(term)), definition: t, category: '' }; }
    case 'map': return { title: cap(shorten(t, 7)), highlight: a.geos.map((g) => ({ name: g, cue: LEX.geo[g][0] })), ...(a.geos.length === 1 ? { projection: 'globe' } : {}) };
    case 'metaphor': return { kind: a.metaphors[0][0], title: cap(shorten(t, 6)), caption: t.split(/\s+/).length > 6 ? t : undefined, labels: a.emphWords.map(cap) };
    case 'question': return { question: t, emphasis: a.emphWords.slice(0, 1) };
    case 'reveal': { const w = a.emphWords[0] ?? cleanWord(t.split(/\s+/).sort((x, y) => y.length - x.length)[0]); return { word: w, subline: t, cue: w }; }
    case 'threeD': return { kind: 'globe', title: cap(shorten(t, 5)), caption: t };
    case 'editorial': return { kicker: '', headline: cap(shorten(t, 9)), body: t.split(/\s+/).length > 9 ? t : undefined, highlight: a.emphWords.slice(0, 2).map((w) => ({ word: w })), icon: iconFor(t, 'Sparkles') };
    case 'conclusion': return { line: t.length > 90 ? shorten(t, 12) : t, keywords: GLOBAL_KEYWORDS.slice(0, 3) };
    default: return { text: t, emphasis: a.emphWords, variant: 'center' };
  }
}

export function chooseStyle(text: string, brief: Brief): StyleName {
  if (brief.style && brief.style !== 'auto') return brief.style;
  const c = (l: string[]) => has(text + ' ' + (brief.topic ?? ''), l).length;
  const nums = extractNumbers(text).length;
  const scores: Partial<Record<StyleName, number>> = {
    infographic: nums * 0.6, documentary: c(LEX.history) * 1.2, technical: c(LEX.tech) * 1.0, legal: c(LEX.legal) * 1.3 + c(LEX.business) * 0.6 + 2.5, editorial: c(LEX.legal) * 0.5,
    dramatic: c(LEX.dramatic) * 1.1 + c(LEX.problem) * 0.4, premium: c(LEX.business) * 1.0, cinematic: c(LEX.science) * 1.1 + 1, illustrative: c(LEX.nature) * 1.0,
  };
  return (Object.entries(scores).sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0))[0][0]) as StyleName;
}

function chooseTransition(prev: BeatAnalysis | null, cur: BeatAnalysis, style: StyleName, used: TransitionKind[]): { kind: TransitionKind } | undefined {
  if (!prev) return undefined;
  const st = STYLES[style].transitions;
  const t = cur.beat.text.toLocaleLowerCase('tr-TR');
  // least-used first, never the same kind twice in a row
  const pick = (pool: TransitionKind[]) => [...pool].filter((k) => k !== used[used.length - 1]).sort((a, b) => used.filter((u) => u === a).length - used.filter((u) => u === b).length)[0] ?? pool[0];
  if (cur.type === 'reveal') return { kind: STYLES[style].palette.mode === 'dark' ? 'cut' : 'lightSweep' };
  if (LEX.contrast.some((c) => t.startsWith(c + ' ') || t.startsWith(c + ','))) return { kind: pick(['splitPanels', 'whipPan']) };
  if (cur.beat.pauseBefore >= 0.9 || cur.type === 'conclusion') return { kind: pick(st.accent) };
  if (cur.type === 'question') return { kind: 'blurDissolve' };
  if (prev.type === cur.type && cur.beat.pauseBefore < 0.35) return { kind: 'cut' };
  return { kind: pick(st.primary) };
}

const STATEMENT_VARIANTS = ['center', 'left', 'stacked', 'giant'] as const;

export function planStoryboard(al: Alignment, brief: Brief, opts: { slug: string; audioSrc: string | null; scriptText: string }): { storyboard: Storyboard; analysis: BeatAnalysis[] } {
  const lang = brief.language ?? al.language ?? 'tr';
  const beats = buildBeats(al);
  GLOBAL_KEYWORDS = topKeywords(opts.scriptText, 4);
  TOPIC_KICKER = (brief.topic ?? '').replace(/\(.*?\)/g, '').trim().split(/\s+/).slice(0, 4).join(' ');
  let analysis = beats.map((b, i) => analyzeBeat(b, i, beats.length, lang));
  // variety rules: no identical non-statement type back-to-back; limit expensive 3D to 2; statements rotate variants
  let threeD = 0, sv = 0;
  analysis = analysis.map((a, i) => {
    const prev = analysis[i - 1];
    if (a.type === 'threeD') { if (threeD >= 2) a = { ...a, type: 'statement', props: { text: a.beat.text, emphasis: a.props.emphasis ?? [], variant: 'center' } }; else threeD++; }
    if (prev && prev.type === a.type && !['statement', 'stat', 'process'].includes(a.type)) {
      const alt = Object.entries(a.score).sort((x, y) => y[1] - x[1]).find(([k]) => k !== a.type);
      if (alt) { const re = analyzeBeat({ ...a.beat }, i, analysis.length, lang); a = { ...re, reason: `${re.reason} (variety: ${a.type}→${alt[0]})`, type: alt[0] as Scene['type'], props: alt[0] === 'statement' ? { text: a.beat.text, emphasis: re.props.emphasis ?? [], variant: 'center' } : re.props }; }
    }
    if (a.type === 'statement') { a.props.variant = STATEMENT_VARIANTS[sv++ % STATEMENT_VARIANTS.length]; a.props.text = a.props.text ?? a.beat.text; }
    return a;
  });
  const style = chooseStyle(opts.scriptText, brief);
  const preset = PRESETS[brief.format ?? '1080p30'] ?? PRESETS['1080p30'];
  const used: TransitionKind[] = [];
  const scenes: Scene[] = analysis.map((a, i) => {
    const tr = chooseTransition(analysis[i - 1] ?? null, a, style, used);
    if (tr) used.push(tr.kind);
    // scene spans: from midpoint of the pause before to midpoint of pause after (cuts land in silence)
    const start = i === 0 ? 0 : (analysis[i - 1].beat.end + a.beat.start) / 2;
    const end = i === analysis.length - 1 ? al.durationSec : (a.beat.end + analysis[i + 1].beat.start) / 2;
    return { id: `s${String(i + 1).padStart(2, '0')}-${a.type}`, type: a.type, start: r3(start), end: r3(end), text: a.beat.text, wordRange: [a.beat.w0, a.beat.w1], props: a.props, transitionIn: tr, intent: a.reason } as Scene;
  });
  const sb = storyboardSchema.parse({
    version: 1,
    meta: { title: brief.title ?? brief.topic ?? opts.slug, slug: opts.slug, language: lang, topic: brief.topic },
    format: { width: preset.width, height: preset.height, fps: preset.fps },
    style: { name: style },
    audio: { src: opts.audioSrc, durationSec: al.durationSec, volume: 1, ...(brief.music ? { music: { src: brief.music, volume: 0.12, duck: 0.45 } } : {}) },
    words: al.words.map((w) => ({ text: w.text, start: w.start, end: w.end, sentence: w.sentence, emphasis: w.emphasis, pauseAfter: w.pauseAfter })),
    captions: { mode: brief.captions ?? 'phrase', position: 'bottom', maxWords: preset.height > preset.width ? 4 : 7 },
    globalFx: {},
    visualLeadFrames: 2,
    scenes,
  });
  return { storyboard: sb, analysis };
}

const r3 = (x: number) => Math.round(x * 1000) / 1000;
