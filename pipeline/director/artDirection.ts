/**
 * Typographic Art Direction generator. For each video:
 *   content profile (from the script analysis) → score every option on every typographic axis by fit,
 *   penalise options used by recent videos (anti-repetition registry: data/art-directions.json),
 *   deterministic tie-break by video id → TAD + human-readable rationale.
 * Variation is intentional (content fit + distance from recent work), never random.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../lib/paths';
import type { ContentAnalysis } from '../analysis/contentAnalysis';
import { typoSchema, type TypoDirection } from '../../src/design/typography';
import { hashString } from '../../src/core/random';

type Tag = 'finance' | 'digitalGov' | 'legal' | 'health' | 'telecom' | 'consumer' | 'urgent' | 'technical' | 'editorial' | 'friendly' | 'calm' | 'bold' | 'modern' | 'classic' | 'authoritative' | 'warm' | 'civic';
type Opt<T> = { value: T; tags: Tag[] };

const PAIRINGS: Opt<{ name: string; display: string; headline: string; body: string; serif: string; mono: string; dw: number; hw: number; tracking: number; leading: number; upper?: boolean }>[] = [
  { value: { name: 'Kurumsal grotesk', display: 'Schibsted Grotesk Variable', headline: 'Schibsted Grotesk Variable', body: 'Inter Variable', serif: 'Newsreader Variable', mono: 'IBM Plex Mono', dw: 800, hw: 650, tracking: -0.035, leading: 1.0 }, tags: ['finance', 'authoritative', 'modern'] },
  { value: { name: 'Gazete manşeti', display: 'Newsreader Variable', headline: 'Schibsted Grotesk Variable', body: 'Schibsted Grotesk Variable', serif: 'Newsreader Variable', mono: 'IBM Plex Mono', dw: 600, hw: 600, tracking: -0.02, leading: 1.02 }, tags: ['legal', 'editorial', 'classic'] },
  { value: { name: 'Dijital devlet', display: 'Onest Variable', headline: 'Onest Variable', body: 'Onest Variable', serif: 'Literata Variable', mono: 'JetBrains Mono Variable', dw: 750, hw: 600, tracking: -0.03, leading: 1.04 }, tags: ['digitalGov', 'civic', 'technical'] },
  { value: { name: 'Sıcak rehber', display: 'Bricolage Grotesque Variable', headline: 'Figtree Variable', body: 'Figtree Variable', serif: 'Young Serif', mono: 'JetBrains Mono Variable', dw: 750, hw: 650, tracking: -0.03, leading: 1.02 }, tags: ['health', 'friendly', 'consumer', 'warm'] },
  { value: { name: 'Kitap serif', display: 'Literata Variable', headline: 'Instrument Sans Variable', body: 'Instrument Sans Variable', serif: 'Literata Variable', mono: 'IBM Plex Mono', dw: 600, hw: 600, tracking: -0.02, leading: 1.06 }, tags: ['legal', 'classic', 'calm'] },
  { value: { name: 'Afiş', display: 'Epilogue Variable', headline: 'Work Sans Variable', body: 'Work Sans Variable', serif: 'Fraunces Variable', mono: 'JetBrains Mono Variable', dw: 850, hw: 650, tracking: -0.045, leading: 0.96 }, tags: ['urgent', 'consumer', 'bold'] },
  { value: { name: 'Kurumsal Plex', display: 'IBM Plex Sans Variable', headline: 'IBM Plex Sans Variable', body: 'IBM Plex Sans Variable', serif: 'Source Serif 4 Variable', mono: 'IBM Plex Mono', dw: 700, hw: 600, tracking: -0.025, leading: 1.04 }, tags: ['technical', 'authoritative', 'finance', 'civic'] },
  { value: { name: 'Modern Jakarta', display: 'Plus Jakarta Sans Variable', headline: 'Plus Jakarta Sans Variable', body: 'Inter Variable', serif: 'Fraunces Variable', mono: 'JetBrains Mono Variable', dw: 800, hw: 650, tracking: -0.04, leading: 1.0 }, tags: ['modern', 'friendly', 'finance'] },
  { value: { name: 'Dergi kontrastı', display: 'DM Serif Display', headline: 'DM Sans Variable', body: 'DM Sans Variable', serif: 'DM Serif Display', mono: 'IBM Plex Mono', dw: 400, hw: 600, tracking: -0.015, leading: 1.02 }, tags: ['editorial', 'consumer', 'classic'] },
  { value: { name: 'Nötr Hanken', display: 'Hanken Grotesk Variable', headline: 'Hanken Grotesk Variable', body: 'Hanken Grotesk Variable', serif: 'Newsreader Variable', mono: 'JetBrains Mono Variable', dw: 750, hw: 600, tracking: -0.035, leading: 1.02 }, tags: ['calm', 'modern', 'civic'] },
  { value: { name: 'Yumuşak serif', display: 'Young Serif', headline: 'Manrope Variable', body: 'Manrope Variable', serif: 'Young Serif', mono: 'JetBrains Mono Variable', dw: 400, hw: 650, tracking: -0.01, leading: 1.05 }, tags: ['friendly', 'warm', 'health'] },
  { value: { name: 'Teknik grotesk', display: 'Space Grotesk Variable', headline: 'Space Grotesk Variable', body: 'Inter Variable', serif: 'Source Serif 4 Variable', mono: 'JetBrains Mono Variable', dw: 700, hw: 600, tracking: -0.035, leading: 1.0 }, tags: ['technical', 'digitalGov', 'telecom'] },
  { value: { name: 'Fraunces editoryal', display: 'Fraunces Variable', headline: 'Inter Tight Variable', body: 'Inter Variable', serif: 'Fraunces Variable', mono: 'IBM Plex Mono', dw: 600, hw: 650, tracking: -0.025, leading: 1.02 }, tags: ['editorial', 'legal', 'warm'] },
  { value: { name: 'Sıkışık uyarı', display: 'Oswald Variable', headline: 'Work Sans Variable', body: 'Work Sans Variable', serif: 'Newsreader Variable', mono: 'JetBrains Mono Variable', dw: 650, hw: 650, tracking: 0.0, leading: 0.98, upper: true }, tags: ['urgent', 'bold'] },
];
const ENTR: Opt<TypoDirection['entrance']>[] = [
  { value: 'maskRise', tags: ['editorial', 'classic', 'authoritative'] }, { value: 'blurFocus', tags: ['calm', 'modern'] }, { value: 'letterTrack', tags: ['classic', 'calm', 'legal'] },
  { value: 'clipWipe', tags: ['technical', 'modern', 'authoritative', 'finance'] }, { value: 'slideSkew', tags: ['urgent', 'bold'] }, { value: 'scaleSettle', tags: ['friendly', 'consumer'] },
  { value: 'typewriter', tags: ['digitalGov', 'technical'] }, { value: 'splitLines', tags: ['editorial', 'modern'] }, { value: 'fadeUp', tags: ['calm', 'friendly', 'health'] }, { value: 'dropIn', tags: ['bold', 'urgent'] },
];
const EMPH: Opt<TypoDirection['emphasis']>[] = [
  { value: 'color', tags: ['modern', 'calm'] }, { value: 'marker', tags: ['friendly', 'consumer', 'editorial'] }, { value: 'underline', tags: ['classic', 'legal', 'authoritative'] },
  { value: 'invert', tags: ['bold', 'urgent', 'technical'] }, { value: 'outline', tags: ['bold', 'modern'] }, { value: 'serifItalic', tags: ['editorial', 'classic', 'warm'] },
  { value: 'weight', tags: ['authoritative', 'calm', 'finance'] }, { value: 'scale', tags: ['friendly', 'consumer'] },
];
const CAPS: Opt<TypoDirection['captions']>[] = [
  { value: 'band', tags: ['consumer', 'friendly'] }, { value: 'shadow', tags: ['calm', 'modern'] }, { value: 'rail', tags: ['editorial', 'authoritative', 'legal'] },
  { value: 'chips', tags: ['digitalGov', 'technical', 'friendly'] }, { value: 'editorial', tags: ['classic', 'editorial', 'legal'] }, { value: 'ticker', tags: ['urgent', 'finance'] }, { value: 'stack', tags: ['bold', 'modern'] },
];
const NUMS: Opt<TypoDirection['numbers']>[] = [
  { value: 'countUp', tags: ['friendly', 'modern'] }, { value: 'odometer', tags: ['finance', 'technical'] }, { value: 'slam', tags: ['urgent', 'bold'] }, { value: 'outline', tags: ['modern', 'editorial'] }, { value: 'tabular', tags: ['authoritative', 'technical', 'finance'] },
];
const KICK: Opt<TypoDirection['kicker']>[] = [
  { value: 'ruleMono', tags: ['editorial', 'authoritative'] }, { value: 'pill', tags: ['friendly', 'digitalGov', 'consumer'] }, { value: 'index', tags: ['legal', 'classic'] }, { value: 'slash', tags: ['technical', 'modern'] }, { value: 'none', tags: ['calm'] },
];
const CHAP: Opt<TypoDirection['chapter']>[] = [
  { value: 'outlineFill', tags: ['modern', 'editorial'] }, { value: 'solidGiant', tags: ['bold', 'urgent', 'consumer'] }, { value: 'croppedEdge', tags: ['editorial', 'classic', 'legal'] }, { value: 'smallIndex', tags: ['calm', 'technical', 'authoritative'] },
];
const ALIGN: Opt<TypoDirection['align']>[] = [
  { value: 'left', tags: ['editorial', 'authoritative', 'technical', 'legal'] }, { value: 'center', tags: ['friendly', 'consumer', 'calm'] }, { value: 'asymmetric', tags: ['editorial', 'modern', 'bold'] },
];
const UNIT: Opt<TypoDirection['unit']>[] = [
  { value: 'word', tags: ['friendly', 'urgent', 'consumer'] }, { value: 'line', tags: ['editorial', 'classic', 'authoritative', 'legal'] }, { value: 'char', tags: ['technical', 'bold'] },
];
const COMP: Opt<TypoDirection['composition']>[] = [
  { value: 'poster', tags: ['bold', 'urgent', 'consumer'] }, { value: 'editorialGrid', tags: ['editorial', 'legal', 'authoritative'] }, { value: 'minimal', tags: ['calm', 'technical', 'classic'] },
  { value: 'layered', tags: ['modern', 'editorial', 'finance'] }, { value: 'spatial', tags: ['technical', 'digitalGov', 'modern'] },
];
const DECOR: Opt<TypoDirection['decor']>[] = [
  { value: 'none', tags: ['calm', 'technical'] }, { value: 'rules', tags: ['editorial', 'legal', 'classic'] }, { value: 'shapes', tags: ['friendly', 'modern', 'consumer'] }, { value: 'frame', tags: ['authoritative', 'classic', 'civic'] },
];
const ACCENTS: Opt<string>[] = [
  { value: '#B4232C', tags: ['legal', 'urgent', 'classic'] }, { value: '#1F5FA8', tags: ['finance', 'authoritative', 'civic'] }, { value: '#0F766E', tags: ['health', 'calm', 'digitalGov'] },
  { value: '#C2410C', tags: ['consumer', 'bold', 'warm'] }, { value: '#6B4FA0', tags: ['editorial', 'modern'] }, { value: '#1E7A46', tags: ['finance', 'friendly', 'calm'] },
];

export type Profile = Record<Tag, number>;

export function contentProfile(a: ContentAnalysis): Profile {
  const text = a.sentences.map((s) => s.text).join(' ').toLocaleLowerCase('tr-TR');
  const has = (re: RegExp) => (text.match(re) ?? []).length;
  const n = Math.max(1, a.sentences.length);
  const warn = a.sentences.filter((s) => s.role === 'warning').length + a.warnings.length;
  const ui = a.sentences.filter((s) => s.visual.startsWith('ui-walkthrough')).length;
  const nums = a.sentences.reduce((x, s) => x + s.facts.length, 0);
  const p: Profile = {
    finance: has(/banka|kredi|faiz|sigorta|prim|iban|hesab|para|ödeme|borç/g) / n,
    digitalGov: (has(/e-devlet|edevlet|sgk|uyap|cimer|portal|başvuru ekran/g) + ui) / n,
    legal: (a.laws.length * 2 + a.legalTerms.length + has(/kanun|mahkeme|dava|hak\b|hakkı|yasal|mevzuat|tahkim/g)) / n,
    health: has(/hastane|sağlık|muayene|tahlil|ilaç|doktor|acil/g) / n,
    telecom: has(/internet|abonelik|operatör|fatura|hat\b|taahhüt/g) / n,
    consumer: 0.22 + has(/tüketici|iade|müşteri|ürün|satıcı/g) / n,
    urgent: warn / n * 2, technical: (ui + a.urls.length) / n, editorial: 0.4, friendly: 0.25, calm: 0.3, bold: warn / n, modern: 0.5,
    classic: a.laws.length ? 0.5 : 0.2, authoritative: (a.laws.length + a.institutions.length * 0.3) / 3, warm: has(/sen\b|senin|hemen|kolay/g) / n * 0.5, civic: a.institutions.length / 6,
  };
  void nums;
  return p;
}

type Registry = Array<{ id: string; at: string; tad: TypoDirection }>;
const REG = process.env.TAD_REGISTRY ?? join(ROOT, 'data', 'art-directions.json');
export const loadRegistry = (): Registry => (existsSync(REG) ? JSON.parse(readFileSync(REG, 'utf8')) : []);

function pick<T>(axis: string, opts: Opt<T>[], profile: Profile, recent: T[], id: string, key: (v: T) => string = (v) => JSON.stringify(v)): { value: T; score: number } {
  const scored = opts.map((o) => {
    const fit = o.tags.reduce((s, tg) => s + (profile[tg] ?? 0), 0) / Math.sqrt(o.tags.length);
    const uses = recent.filter((r) => key(r) === key(o.value)).length;
    const recency = recent.length && key(recent[recent.length - 1]) === key(o.value) ? 0.6 : 0;
    const jitter = (hashString(`${id}:${axis}:${key(o.value)}`) % 1000) / 1000 * 0.12;
    return { value: o.value, score: fit - uses * 0.45 - recency + jitter };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored[0];
}

export function artDirection(id: string, analysis: ContentAnalysis, opts: { register?: boolean; lookback?: number } = {}): TypoDirection {
  const profile = contentProfile(analysis);
  const reg = loadRegistry().filter((r) => r.id !== id);
  const recent = reg.slice(-(opts.lookback ?? 6)).map((r) => r.tad);
  const pair = pick('pair', PAIRINGS, profile, recent.map((r) => PAIRINGS.find((p) => p.value.display === r.fonts.display)?.value ?? PAIRINGS[0].value), id, (v) => v.name).value;
  const R = <K extends keyof TypoDirection>(k: K) => recent.map((r) => r[k]);
  const entrance = pick('entrance', ENTR, profile, R('entrance'), id).value;
  const emphasis = pick('emphasis', EMPH, profile, R('emphasis'), id).value;
  const captions = pick('captions', CAPS, profile, R('captions'), id).value;
  const numbers = pick('numbers', NUMS, profile, R('numbers'), id).value;
  const kicker = pick('kicker', KICK, profile, R('kicker'), id).value;
  const chapter = pick('chapter', CHAP, profile, R('chapter'), id).value;
  const align = pick('align', ALIGN, profile, R('align'), id).value;
  const unit = entrance === 'typewriter' ? 'char' : pick('unit', UNIT, profile, R('unit'), id).value;
  const accent = pick('accent', ACCENTS, profile, recent.map((r) => r.accent ?? ''), id).value;
  const composition = pick('composition', COMP, profile, R('composition'), id).value;
  const decor = pick('decor', DECOR, profile, R('decor'), id).value;
  // typography-driven section transitions when the direction is expressive, alternating with recent videos
  const expressive = composition === 'poster' || composition === 'layered' || profile.bold + profile.modern > 1.0;
  const typeTransition = expressive && !(recent.length && recent[recent.length - 1].typeTransition);
  const density = analysis.sentences.reduce((s, x) => s + x.text.length, 0) / Math.max(1, analysis.sentences.length);
  const scale = Math.round(Math.min(1.22, Math.max(0.88, 1.12 - (density - 90) / 600)) * 100) / 100;
  const contrast = emphasis === 'serifItalic' || pair.display.includes('Serif') || pair.name.includes('Gazete') ? 1.1 : profile.calm > profile.bold ? 0.96 : 1.04;
  const top = (Object.entries(profile) as Array<[Tag, number]>).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, v]) => `${k}:${v.toFixed(2)}`).join(', ');
  const tad = typoSchema.parse({
    name: `${pair.name} · ${composition} · ${entrance} · ${captions}`,
    rationale: `İçerik profili (${top}). Font: ${pair.name}; giriş: ${entrance}; vurgu: ${emphasis}; altyazı: ${captions}; sayılar: ${numbers}; hizalama: ${align}; kompozisyon: ${composition}; dekor: ${decor}; tipografik geçiş: ${typeTransition ? 'evet' : 'hayır'}. Son ${recent.length} videoda kullanılanlar cezalandırıldı.`,
    fonts: { display: pair.display, headline: pair.headline, body: pair.body, mono: pair.mono, serif: pair.serif, caption: pair.body },
    displayWeight: pair.dw, headlineWeight: pair.hw, tracking: pair.tracking, leading: pair.leading, scale, contrast, case: pair.upper ? 'upper' : 'none',
    align, entrance, exit: entrance === 'blurFocus' ? 'blurOut' : entrance === 'maskRise' || entrance === 'splitLines' ? 'slideUp' : 'fade', unit, emphasis, captions,
    captionPosition: 'bottom', numbers, kicker, chapter, accent, composition, decor, typeTransition,
  });
  if (opts.register !== false) {
    const all = loadRegistry().filter((r) => r.id !== id);
    all.push({ id, at: new Date().toISOString(), tad });
    writeFileSync(REG, JSON.stringify(all, null, 2));
  }
  return tad;
}

/** Coherent scene-level deviations (same fonts; behaviour adapts to the educational moment). */
export function sceneTypo(type: string, tad: TypoDirection): Partial<TypoDirection> | undefined {
  switch (type) {
    case 'warning': return { entrance: tad.entrance === 'slideSkew' ? 'dropIn' : 'slideSkew', emphasis: tad.emphasis === 'invert' ? 'weight' : 'invert' };
    case 'quote': return { entrance: 'letterTrack', emphasis: 'serifItalic' };
    case 'walkthrough': case 'document': return { captions: tad.captions === 'ticker' ? 'rail' : tad.captions };
    case 'question': return { unit: 'word' };
    default: return undefined;
  }
}
