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

export const CaptionLayer: React.FC<{ sb: Storyboard; hiddenRanges: Array<[number, number]>; topRanges?: Array<[number, number]> }> = ({ sb, hiddenRanges, topRanges = [] }) => {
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
  const pos = topRanges.some(([a, b]) => frame >= a && frame < b) ? 'top' : sb.captions.position;
  const bottomPad = t.vertical ? t.height * 0.2 : t.height * 0.085;
  const mode = sb.captions.mode;
  const fs = t.u(mode === 'bold' ? 54 : mode === 'minimal' ? 36 : 42);
  return (
    <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: pos === 'top' ? 'flex-start' : pos === 'center' ? 'center' : 'flex-end', paddingBottom: pos === 'bottom' ? bottomPad : 0, paddingTop: pos === 'top' ? t.height * 0.08 : 0, pointerEvents: 'none' }}>
      <div style={{ maxWidth: t.width * (t.vertical ? 0.86 : 0.72), textAlign: 'center', opacity: inP * (1 - outP), transform: `translateY(${(1 - inP) * 14}px)`,
        fontFamily: `'${t.type.caption}'`, fontWeight: mode === 'bold' ? 800 : 550, fontSize: fs, lineHeight: 1.3,
        padding: mode === 'minimal' ? 0 : `${fs * 0.28}px ${fs * 0.6}px`, borderRadius: fs * 0.35,
        background: mode === 'minimal' || mode === 'bold' ? 'transparent' : alpha(t.palette.mode === 'dark' ? '#000' : '#fff', 0.55),
        backdropFilter: mode === 'phrase' || mode === 'karaoke' ? 'blur(12px)' : undefined,
        color: t.palette.ink, textShadow: mode === 'minimal' || mode === 'bold' ? `0 2px 12px ${alpha('#000', 0.6)}` : undefined }}>
        {ph.words.map((w) => {
          const spoken = sec >= w.start - 0.02;
          const active = spoken && sec < w.end + 0.05;
          const karaoke = mode === 'karaoke' || mode === 'bold';
          const kind = sb.captions.emphasis === false ? null : captionKind(w.text);
          const kc = kind === 'number' ? t.palette.accent : kind === 'term' ? t.palette.accent2 : kind === 'warn' ? t.palette.negative : undefined;
          return (
            <span key={w.i} style={{ color: kc ?? (karaoke ? (active ? t.palette.accent : spoken ? t.palette.ink : alpha(t.palette.ink, 0.55)) : undefined), fontWeight: kind ? 750 : undefined, transform: karaoke && active ? 'scale(1.06)' : undefined, display: 'inline-block', marginRight: '0.28em', textTransform: mode === 'bold' ? 'uppercase' : undefined }}>
              {w.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
