/**
 * Per-script content analysis (runs BEFORE any animation): subject, objective, facts, legal concepts,
 * procedures, institutions/platforms, deadlines/amounts/laws, warnings, CTAs, and visual opportunities.
 * Output feeds the director's creative pass and the legal-preservation QC.
 */
import { INSTITUTIONS, ACTIONS, WARNINGS, CTA, LEGAL_TERMS } from './legalLexicon';
import { splitSentences } from '../planner/segment';
import { extractNumbers } from '../planner/numbers';

export type Fact = { kind: 'deadline' | 'amount' | 'percent' | 'law' | 'count' | 'duration' | 'url' | 'date'; text: string; sentence: number };
export type SentenceInfo = {
  i: number; text: string; role: 'hook' | 'promise' | 'step-header' | 'instruction' | 'fact' | 'warning' | 'question' | 'cta' | 'transition' | 'outro' | 'statement';
  step?: number; institutions: string[]; actions: string[]; facts: Fact[]; legalTerms: string[]; visual: string;
};
export type ContentAnalysis = {
  id: string; subject: string; objective: string; audience: string; stepCount: number;
  institutions: string[]; platforms: string[]; urls: string[]; laws: string[]; deadlines: string[]; amounts: string[];
  warnings: string[]; ctas: string[]; legalTerms: string[]; sentences: SentenceInfo[];
  /** every number/law/deadline token that the narration states — on-screen text may only use these */
  allowedFacts: string[];
};

const lc = (s: string) => s.toLocaleLowerCase('tr-TR');
const ORD: Record<string, number> = { birinci: 1, ilk: 1, ikinci: 2, üçüncü: 3, dördüncü: 4, beşinci: 5, altıncı: 6, yedinci: 7, sekizinci: 8, dokuzuncu: 9, onuncu: 10 };

export function analyzeContent(id: string, text: string, title?: string): ContentAnalysis {
  const sents = splitSentences(text);
  const out: SentenceInfo[] = [];
  let curStep = 0;
  const all = { inst: new Set<string>(), urls: new Set<string>(), laws: new Set<string>(), deadlines: new Set<string>(), amounts: new Set<string>(), warn: new Set<string>(), cta: new Set<string>(), terms: new Set<string>() };
  sents.forEach((s, i) => {
    const l = lc(s);
    const inst = INSTITUTIONS.filter((x) => x.match.some((m) => l.includes(m))).map((x) => x.key);
    inst.forEach((k) => all.inst.add(k));
    const actions = [...new Set(ACTIONS.filter((a) => a.stem.test(l)).map((a) => a.action))];
    const facts: Fact[] = [];
    for (const m of s.matchAll(/\b(\d{3,5}) sayılı [\p{L} ]{0,40}?(kanun|yönetmelik|kararname)\w*/giu)) { facts.push({ kind: 'law', text: m[0], sentence: i }); all.laws.add(m[1]); }
    for (const m of s.matchAll(/\b[\w-]+\.(org|gov\.tr|com\.tr|com|net|org\.tr)\b/giu)) { facts.push({ kind: 'url', text: m[0], sentence: i }); all.urls.add(m[0]); }
    for (const m of s.matchAll(/(\d+|\p{L}+) (ila|ile|-) (\d+|\p{L}+) (gün|iş günü|ay|yıl|hafta)/giu)) { facts.push({ kind: 'deadline', text: m[0], sentence: i }); all.deadlines.add(m[0]); }
    for (const n of extractNumbers(s)) {
      const unit = n.unit ?? '';
      const kind: Fact['kind'] = n.percent ? 'percent' : /^(gün|iş|ay|yıl|hafta|saat|dakika)/.test(unit) ? 'deadline' : /^(tl|lira|bin|milyon)/.test(unit) || n.scaleWord ? 'amount' : n.year ? 'date' : 'count';
      const text = `${n.display}${unit && !n.display.includes(unit) ? ' ' + unit : ''}`;
      facts.push({ kind, text, sentence: i });
      if (kind === 'deadline') all.deadlines.add(text); if (kind === 'amount') all.amounts.add(text);
    }
    const warns = WARNINGS.filter((w) => l.includes(w)); warns.forEach((w) => all.warn.add(w));
    const ctas = CTA.filter((w) => l.includes(w)); ctas.forEach((w) => all.cta.add(w));
    const terms = LEGAL_TERMS.filter((w) => l.includes(w)); terms.forEach((w) => all.terms.add(w));
    const ordMatch = l.match(/^(birinci|ikinci|üçüncü|dördüncü|beşinci|altıncı|yedinci|sekizinci|dokuzuncu|onuncu) adım/);
    if (ordMatch) curStep = ORD[ordMatch[1]];
    let role: SentenceInfo['role'] = 'statement';
    if (i === 0) role = 'hook';
    else if (ordMatch) role = 'step-header';
    else if (/\?$/.test(s)) role = 'question';
    else if (ctas.length) role = 'cta';
    else if (i === sents.length - 1) role = 'outro';
    else if (warns.length && actions.length === 0) role = 'warning';
    else if (actions.length && /(\b\p{L}+(t|y)?\b)[.;]?$/u.test(s) && curStep) role = 'instruction';
    else if (facts.length) role = 'fact';
    else if (/adım(ın)?a geçiyoruz|şimdi .* geçiyoruz/.test(l)) role = 'transition';
    else if (/adımda|adım adım|anlatıyorum/.test(l) && i < 4) role = 'promise';
    // visual opportunity
    const portal = INSTITUTIONS.find((x) => inst.includes(x.key) && x.ui);
    let visual = 'kinetic-statement';
    if (role === 'step-header') visual = 'chapter-card';
    else if (portal && actions.some((a) => ['search', 'type', 'click', 'open', 'login', 'select'].includes(a))) visual = `ui-walkthrough:${portal.key}:${portal.ui}`;
    else if (actions.includes('send') || actions.includes('apply')) visual = facts.some((f) => f.kind === 'url') ? 'ui-walkthrough:web' : 'document-or-form';
    else if (role === 'question') visual = 'question';
    else if (role === 'warning') visual = 'warning';
    else if (role === 'cta') visual = l.includes('ekran görüntüsü') ? 'summary-card' : l.includes('ekrandaki videoda') ? 'end-screen' : 'cta';
    else if (facts.some((f) => f.kind === 'deadline') && facts.length >= 2) visual = 'timeline';
    else if (facts.some((f) => f.kind === 'percent' || f.kind === 'amount')) visual = 'stat';
    else if (facts.some((f) => f.kind === 'law')) visual = 'legal-reference';
    else if (/ama |fakat |ancak |yerine|ise /.test(l) && s.split(/[,;]/).length >= 2) visual = 'comparison';
    else if (/(,.*){3,}/.test(s) && s.split(',').every((c) => c.trim().split(' ').length <= 6)) visual = 'checklist';
    else if (terms.length) visual = 'definition-or-editorial';
    out.push({ i, text: s, role, step: curStep || undefined, institutions: inst, actions, facts, legalTerms: terms, visual });
  });
  const stepCount = Math.max(0, ...out.map((s) => s.step ?? 0));
  const allowedFacts = [...new Set(out.flatMap((s) => s.facts.map((f) => f.text)))];
  return {
    id, subject: title ?? sents[0].slice(0, 120), objective: sents.find((s) => /adım|nasıl|alabilirsin|yapabilirsin|hakkın/.test(lc(s))) ?? sents[0],
    audience: 'Türkiye’de yaşayan, hakkını öğrenmek isteyen genel izleyici (tüketici / vatandaş)', stepCount,
    institutions: [...all.inst].map((k) => INSTITUTIONS.find((x) => x.key === k)!.name), platforms: [...all.inst].filter((k) => INSTITUTIONS.find((x) => x.key === k)!.ui).map((k) => INSTITUTIONS.find((x) => x.key === k)!.name),
    urls: [...all.urls], laws: [...all.laws], deadlines: [...all.deadlines], amounts: [...all.amounts], warnings: [...all.warn], ctas: [...all.cta], legalTerms: [...all.terms], sentences: out, allowedFacts,
  };
}
