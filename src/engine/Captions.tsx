/**
 * Narration-synced subtitles. Phrases break on punctuation, pauses or maxWords; the active word
 * is highlighted. Captions are suppressed over scenes that already typeset the narration.
 */
import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Storyboard, Word } from './schema';
import { useTheme } from '../design/theme';
import { alpha } from '../design/palettes';
import { springStep } from '../core/springs';
import { clamp } from '../core/timing';
import { LEGAL_TERMS, INSTITUTIONS, WARNINGS } from '../../pipeline/analysis/legalLexicon';

const fold = (x: string) => x.toLocaleLowerCase('tr-TR').replace(/[^\p{L}\p{N}%-]+/gu, '');
const KEY_STEMS = [...LEGAL_TERMS.flatMap((x) => x.split(' ')), ...INSTITUTIONS.filter((i) => i.key !== 'bank').flatMap((i) => i.match.map((m) => m.split(' ')[0]))].map(fold).filter((x) => x.length >= 3);
const WARN_STEMS = WARNINGS.map((w) => fold(w.split(' ')[0]));
/** caption keyword class: number/date/amount, legal term/institution, warning */
export function captionKind(word: string): 'number' | 'term' | 'warn' | null {
  const f = fold(word);
  if (/\d/.test(word) || /^%/.test(word)) return 'number';
  if (WARN_STEMS.some((w) => w.length >= 4 && f.startsWith(w))) return 'warn';
  if (KEY_STEMS.some((k) => f.startsWith(k) && f.length - k.length <= 5)) return 'term';
  return null;
}

export type Phrase = { words: Array<Word & { i: number }>; start: number; end: number };

export function buildPhrases(words: Word[], maxWords = 7, pauseSec = 0.35): Phrase[] {
  const out: Phrase[] = [];
  let cur: Array<Word & { i: number }> = [];
  words.forEach((w, i) => {
    cur.push({ ...w, i });
    const next = words[i + 1];
    const punct = /[.!?…:;]$/.test(w.text) || (/,$/.test(w.text) && cur.length >= 3);
    const pause = next ? next.start - w.end >= pauseSec : true;
    if (punct || pause || cur.length >= maxWords || !next) {
      out.push({ words: cur, start: cur[0].start, end: cur[cur.length - 1].end });
      cur = [];
    }
  });
  return out;
}

export const CaptionLayer: React.FC<{ sb: Storyboard; hiddenRanges: Array<[number, number]>; topRanges?: Array<[number, number]>; treatRanges?: Array<[number, number, string]> }> = ({ sb, hiddenRanges, topRanges = [], treatRanges = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const phrases = useMemo(() => buildPhrases(sb.words, sb.captions.maxWords), [sb.words, sb.captions.maxWords]);
  if (sb.captions.mode === 'none' || sb.words.length === 0) return null;
  const sec = frame / fps;
  if (hiddenRanges.some(([a, b]) => frame >= a && frame < b)) return null;
  const idx = phrases.findIndex((p, i) => sec >= p.start - 0.05 && sec < (phrases[i + 1]?.start ?? p.end + 0.6) - 0.02 && sec < p.end + 0.6);
  if (idx < 0) return null;
  const ph = phrases[idx];
  const inP = springStep((frame - Math.round(ph.start * fps) + 3) / fps, { stiffness: 260, damping: 26 });
  const outP = clamp((sec - ph.end - 0.35) / 0.25);
  // per-scene caption treatment (scene.typo.captions) overrides the video-level TAD
  const treat = (treatRanges.find(([a, b]) => frame >= a && frame < b)?.[2] as typeof t.typo.captions) ?? t.typo.captions;
  // a full-width ticker never moves to the top (it would cover UI headers); other treatments may
  const pos = treat !== 'ticker' && topRanges.some(([a, b]) => frame >= a && frame < b) ? 'top' : t.typo.captionPosition ?? sb.captions.position;
  const bottomPad = t.vertical ? t.height * 0.2 : t.height * 0.085;
  const fs = t.u(treat === 'ticker' ? 34 : treat === 'editorial' ? 40 : treat === 'stack' ? 44 : 42);
  const keyColor = (kind: ReturnType<typeof captionKind>) => (kind === 'number' ? t.palette.accent : kind === 'term' ? t.palette.accent2 : kind === 'warn' ? t.palette.negative : undefined);
  const word = (w: (typeof ph.words)[number]) => {
    const spoken = sec >= w.start - 0.02;
    const active = spoken && sec < w.end + 0.05;
    const kind = sb.captions.emphasis === false ? null : captionKind(w.text);
    const kc = keyColor(kind);
    if (treat === 'chips') return (
      <span key={w.i} style={{ display: 'inline-block', margin: '0 0.12em 0.18em 0', padding: '0.08em 0.36em', borderRadius: '0.3em', background: active ? t.palette.accent : kind ? alpha(kc ?? t.palette.accent, 0.14) : alpha(t.palette.ink, 0.07), color: active ? '#fff' : kc ?? t.palette.ink, fontWeight: kind || active ? 750 : 550, opacity: spoken ? 1 : 0.45 }}>{w.text}</span>
    );
    const color = kc ?? (treat === 'ticker' || treat === 'stack' ? (spoken ? t.palette.ink : alpha(t.palette.ink, 0.4)) : undefined);
    return <span key={w.i} style={{ display: 'inline-block', marginRight: '0.27em', color, fontWeight: kind ? 760 : undefined, fontStyle: treat === 'editorial' && kind === 'term' ? 'italic' : undefined, borderBottom: treat === 'rail' && active ? `0.07em solid ${t.palette.accent}` : '0.07em solid transparent' }}>{w.text}</span>;
  };
  const common: React.CSSProperties = { opacity: inP * (1 - outP), fontFamily: `'${t.type.caption}'`, fontSize: fs, lineHeight: 1.3, color: t.palette.ink };
  const dark = t.palette.mode === 'dark';
  let box: React.ReactNode;
  switch (treat) {
    case 'shadow':
      box = <div style={{ ...common, maxWidth: t.width * 0.72, textAlign: 'center', fontWeight: 650, color: dark ? '#fff' : t.palette.ink, textShadow: dark ? `0 2px 14px ${alpha('#000', 0.7)}` : `0 1px 0 ${alpha('#fff', 0.9)}, 0 0 18px ${alpha(t.palette.bg, 0.95)}`, transform: `translateY(${(1 - inP) * 12}px)` }}>{ph.words.map(word)}</div>;
      break;
    case 'rail':
      box = <div style={{ ...common, alignSelf: 'flex-start', marginLeft: t.u(t.layout.margin), maxWidth: t.width * 0.6, fontWeight: 600, paddingLeft: t.u(22), borderLeft: `${t.u(5)}px solid ${t.palette.accent}`, background: alpha(t.palette.surface, 0.92), padding: `${fs * 0.3}px ${fs * 0.6}px`, transform: `translateX(${(1 - inP) * -24}px)` }}>{ph.words.map(word)}</div>;
      break;
    case 'chips':
      box = <div style={{ ...common, maxWidth: t.width * 0.78, textAlign: 'center', fontSize: fs * 0.9, transform: `translateY(${(1 - inP) * 12}px)` }}>{ph.words.map(word)}</div>;
      break;
    case 'editorial':
      box = <div style={{ ...common, maxWidth: t.width * 0.62, textAlign: 'center', fontFamily: `'${t.type.serif}'`, fontWeight: 450, letterSpacing: '0.005em', transform: `translateY(${(1 - inP) * 8}px)` }}><span style={{ color: t.palette.accent, marginRight: '0.4em' }}>—</span>{ph.words.map(word)}</div>;
      break;
    case 'ticker':
      box = <div style={{ ...common, width: t.width, background: dark ? alpha('#000', 0.72) : t.palette.ink, color: t.palette.bg, padding: `${fs * 0.45}px ${t.u(t.layout.margin)}px`, display: 'flex', alignItems: 'center', gap: fs * 0.6, fontWeight: 600, transform: `translateY(${(1 - inP) * 20}px)`, opacity: 1 - outP }}>
        <span style={{ fontFamily: `'${t.type.mono}'`, fontSize: fs * 0.6, letterSpacing: '0.15em', color: t.palette.accent }}>●</span>
        <span style={{ color: t.palette.bg }}>{ph.words.map((w) => { const k = captionKind(w.text); const sp = sec >= w.start - 0.02; return <span key={w.i} style={{ marginRight: '0.27em', color: k ? t.palette.highlight : sp ? t.palette.bg : alpha(t.palette.bg, 0.45), fontWeight: k ? 780 : 600 }}>{w.text}</span>; })}</span>
      </div>;
      break;
    case 'stack':
      box = <div style={{ ...common, alignSelf: 'flex-start', marginLeft: t.u(t.layout.margin), maxWidth: t.width * 0.55, fontFamily: `'${t.type.display}'`, fontWeight: t.type.headlineWeight, letterSpacing: '-0.015em', fontSize: fs * 1.05, transform: `translateY(${(1 - inP) * 16}px)` }}>{ph.words.map(word)}</div>;
      break;
    default:
      box = <div style={{ ...common, maxWidth: t.width * (t.vertical ? 0.86 : 0.72), textAlign: 'center', fontWeight: 550, padding: `${fs * 0.28}px ${fs * 0.6}px`, borderRadius: fs * 0.35, background: alpha(dark ? '#000' : '#fff', 0.6), backdropFilter: 'blur(12px)', transform: `translateY(${(1 - inP) * 14}px)` }}>{ph.words.map(word)}</div>;
  }
  return (
    <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: pos === 'top' ? 'flex-start' : 'flex-end', paddingBottom: pos === 'bottom' ? (treat === 'ticker' ? 0 : bottomPad) : 0, paddingTop: pos === 'top' ? t.height * 0.05 : 0, pointerEvents: 'none' }}>
      {box}
    </AbsoluteFill>
  );
};
