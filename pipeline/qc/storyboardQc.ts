/**
 * Plan-level QC (no rendering needed): legal content preservation, visual repetition, text overflow
 * risk, pacing. Runs in `vid validate` and in CI before rendering.
 */
import type { Storyboard } from '../../src/engine/schema';
import { extractNumbers } from '../planner/numbers';
import type { Check } from './qc';

const SKIP_KEYS = new Set(['cue', 'icon', 'kind', 'skin', 'device', 'variant', 'layout', 'tone', 'target', 'visual', 'projection', 'strikeCue', 'screenshotCue', 'subscribeCue', 'nextCue', 'rightCue', 'src', 'style', 'badge']);

function onScreenStrings(o: any, out: string[] = [], key = ''): string[] {
  if (o == null) return out;
  if (typeof o === 'string') { if (!SKIP_KEYS.has(key)) out.push(o); return out; }
  if (typeof o === 'number') { if (!SKIP_KEYS.has(key) && !['step', 'total', 'pick', 'value'].includes(key)) out.push(String(o)); if (key === 'value') out.push(String(o)); return out; }
  if (Array.isArray(o)) { o.forEach((v) => onScreenStrings(v, out, key)); return out; }
  if (typeof o === 'object') for (const [k, v] of Object.entries(o)) onScreenStrings(v, out, k);
  return out;
}

const numsIn = (s: string) => [...s.matchAll(/\d+(?:[.,]\d+)?/g)].map((m) => parseFloat(m[0].replace(/\.(?=\d{3}\b)/g, '').replace(',', '.')));

export function storyboardQc(sb: Storyboard): Check[] {
  const checks: Check[] = [];
  const narration = sb.words.map((w) => w.text).join(' ');
  // ── legal content preservation: every number on screen must be stated in the narration ──
  const spoken = new Set<number>([0, 1, ...extractNumbers(narration).map((n) => n.value), ...numsIn(narration)]);
  extractNumbers(narration).forEach((n) => { if (n.scaleWord) { spoken.add(n.value / 1e3); spoken.add(n.value / 1e6); spoken.add(n.value / 1e9); } });
  const steps = sb.scenes.filter((s) => s.type === 'chapter').map((s) => s.props.total).filter(Boolean);
  for (let i = 0; i <= Math.max(0, ...steps); i++) spoken.add(i);
  const bad: string[] = [];
  for (const s of sb.scenes) {
    for (const str of onScreenStrings(s.props)) for (const n of numsIn(str)) if (!spoken.has(n)) bad.push(`${s.id}: "${str}" → ${n}`);
  }
  for (const c of sb.globalFx.chapters ?? []) for (const n of numsIn(c.label)) if (!spoken.has(n)) bad.push(`chapter chip "${c.label}" → ${n}`);
  checks.push({ name: 'legal-preservation', status: bad.length ? 'fail' : 'pass', detail: bad.length ? `numbers on screen not stated in narration (invented facts?): ${bad.slice(0, 8).join('; ')}` : 'every number / law / deadline on screen is stated in the narration' });

  // ── visual repetition ──
  const rep: string[] = [];
  sb.scenes.forEach((s, i) => {
    const p = sb.scenes[i - 1];
    if (!p) return;
    if (p.type === s.type && !['chapter'].includes(s.type)) rep.push(`${p.id}→${s.id} same type ${s.type}`);
    if (p.transitionIn && s.transitionIn && p.transitionIn.kind === s.transitionIn.kind && s.transitionIn.kind !== 'maskReveal' && s.transitionIn.kind !== 'cut') rep.push(`${s.id} repeats transition ${s.transitionIn.kind}`);
  });
  const counts = sb.scenes.reduce<Record<string, number>>((a, s) => ((a[s.type] = (a[s.type] ?? 0) + 1), a), {});
  Object.entries(counts).forEach(([k, v]) => { if (k !== 'chapter' && v / sb.scenes.length > 0.3 && sb.scenes.length > 6) rep.push(`${k} is ${Math.round((v / sb.scenes.length) * 100)}% of scenes`); });
  checks.push({ name: 'visual-variety', status: rep.length > 2 ? 'warn' : 'pass', detail: rep.length ? rep.join('; ') : `${Object.keys(counts).length} distinct scene types across ${sb.scenes.length} scenes` });

  // ── text overflow risk ──
  const over: string[] = [];
  const lim = (s: any, field: string, max: number) => { const v = s.props?.[field]; if (typeof v === 'string' && v.length > max) over.push(`${s.id}.${field} ${v.length}/${max} chars`); };
  for (const s of sb.scenes) {
    lim(s, 'headline', 72); lim(s, 'title', 70); lim(s, 'word', 18); lim(s, 'line', 80); lim(s, 'question', 130); lim(s, 'quote', 150);
    if (s.type === 'statement') lim(s, 'text', 170);
    const arr = (k: string, max: number) => { const a = s.props?.[k]; if (Array.isArray(a) && a.length > max) over.push(`${s.id}.${k} ${a.length}/${max} items`); };
    arr('items', 6); arr('steps', s.type === 'walkthrough' ? 12 : 5); arr('rows', s.type === 'summaryCard' ? 8 : 7); arr('events', 6); arr('lines', 7);
  }
  checks.push({ name: 'text-overflow-risk', status: over.length ? 'warn' : 'pass', detail: over.length ? over.join('; ') : 'all on-screen texts within layout limits' });

  // ── pacing ──
  const pace: string[] = [];
  for (const s of sb.scenes) {
    const d = s.end - s.start;
    const cues = JSON.stringify(s.props).match(/"(cue|strikeCue|screenshotCue|subscribeCue|rightCue|nextCue)"/g)?.length ?? 0;
    const itemCount = ['steps', 'items', 'rows', 'events', 'lines'].reduce((a, k) => a + (Array.isArray(s.props?.[k]) ? s.props[k].length : 0), 0);
    if (d > 15 && cues + itemCount < 3) pace.push(`${s.id} ${d.toFixed(1)}s with little internal change`);
    if (d < 1.5 && s.type !== 'chapter') pace.push(`${s.id} only ${d.toFixed(1)}s`);
  }
  const avg = sb.audio.durationSec / sb.scenes.length;
  checks.push({ name: 'pacing', status: pace.length ? 'warn' : 'pass', detail: `${sb.scenes.length} scenes, avg ${avg.toFixed(1)}s/scene${pace.length ? ' — ' + pace.join('; ') : ''}` });
  return checks;
}
