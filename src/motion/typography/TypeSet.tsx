/**
 * TypeSet — the single typesetter for display/headline text. Every typographic decision comes from the
 * active Typographic Art Direction (theme.typo): unit (word/line/char), entrance family, emphasis
 * treatment, case, alignment. Timings can follow spoken word frames (`starts`).
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { springStep } from '../../core/springs';
import { clamp, progress } from '../../core/timing';
import { useTheme } from '../../design/theme';
import { caseText, emphasisCss, enterCss, exitCss, needsMask, TypoDirection } from '../../design/typography';
import { normalizeToken } from '../../engine/wordContext';
import { graphemes } from './split';
import { InCompose } from './Compose';

export type TypeSetProps = {
  text: string;
  start?: number;
  /** spoken frame per word (same order as text words) */
  starts?: number[];
  emphasis?: string[];
  style?: React.CSSProperties;
  align?: TypoDirection['align'];
  unit?: TypoDirection['unit'];
  entrance?: TypoDirection['entrance'];
  exitAt?: number;
  /** chars per line for unit=line */
  lineChars?: number;
  /** dim words already spoken long ago (reading guide) */
  dimSpoken?: boolean;
};

export const TypeSet: React.FC<TypeSetProps> = ({ text, start = 0, starts, emphasis = [], style, align, unit, entrance, exitAt, lineChars = 22, dimSpoken }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const td = t.typo;
  const fam = entrance ?? td.entrance;
  const u = unit ?? (fam === 'typewriter' ? 'char' : td.unit);
  const inCompose = React.useContext(InCompose);
  const al0 = align ?? td.align;
  const al = inCompose && al0 === 'asymmetric' ? 'left' : al0;
  const words = text.split(/\s+/).filter(Boolean);
  const st = t.f(Math.max(2, t.motion.wordStagger));
  const ws = words.map((_, i) => starts?.[i] ?? start + i * st);
  for (let i = 1; i < ws.length; i++) if (ws[i] < ws[i - 1]) ws[i] = ws[i - 1];
  const emph = new Set(emphasis.map(normalizeToken));
  const out = exitAt !== undefined ? progress(frame, exitAt, t.f(12), t.motion.exitEase) : 0;
  const justify = al === 'center' ? 'center' : 'flex-start';
  const dist = t.u(46);
  const accent = t.palette.accent;

  const unitStyle = (s0: number) => {
    const p = springStep((frame - s0) / fps, t.motion.spring);
    const o = clamp((frame - s0) / t.f(6));
    return { p, o, css: enterCss(fam, p, o, dist) };
  };

  const renderWord = (w: string, i: number, s0: number) => {
    const isEm = emph.has(normalizeToken(w));
    const ep = progress(frame, s0 + t.f(3), t.f(12), 'quintOut');
    const em = isEm ? emphasisCss(td.emphasis, accent, t.palette.ink, t.palette.bg, t.type.serif, ep) : null;
    const disp = caseText(td, w);
    const lastSpoken = ws.filter((x) => x <= frame).length - 1;
    const dim = dimSpoken && i < lastSpoken - 7 ? 0.45 : 1;
    let content: React.ReactNode = disp;
    if (u === 'char') {
      const cs = graphemes(disp);
      const per = fam === 'typewriter' ? Math.max(1, t.f(1.2)) : t.f(t.motion.charStagger);
      content = cs.map((c, k) => { const x = unitStyle(s0 + k * per); return <span key={k} style={{ display: 'inline-block', ...x.css }}>{c}</span>; });
    }
    const wrapCss = u === 'word' ? unitStyle(s0).css : {};
    const inner = (
      <span style={{ display: 'inline-block', position: 'relative', opacity: dim, ...wrapCss, ...(em?.style ?? {}) }}>
        {em?.deco && <span style={em.deco} />}
        <span style={{ position: 'relative' }}>{content}</span>
      </span>
    );
    return u === 'word' && needsMask(fam)
      ? <span key={i} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: '0.08em', marginBottom: '-0.08em', verticalAlign: 'top' }}>{inner}</span>
      : <React.Fragment key={i}>{inner}</React.Fragment>;
  };

  const box: React.CSSProperties = { display: 'flex', flexWrap: 'wrap', justifyContent: justify, columnGap: '0.24em', textAlign: al === 'center' ? 'center' : 'left', ...exitCss(td.exit, out), ...style };
  if (al === 'asymmetric') { box.marginLeft = '16%'; box.maxWidth = '72%'; }

  if (u === 'line') {
    // greedy line breaking; each line enters as one unit at its first word's frame
    const lines: number[][] = [];
    let cur: number[] = [], len = 0;
    words.forEach((w, i) => { if (len + w.length > lineChars && cur.length) { lines.push(cur); cur = []; len = 0; } cur.push(i); len += w.length + 1; });
    if (cur.length) lines.push(cur);
    return (
      <div style={{ ...box, flexDirection: 'column', alignItems: al === 'center' ? 'center' : 'flex-start' }}>
        {lines.map((ln, li) => {
          const x = unitStyle(ws[ln[0]]);
          const lineEl = <div style={{ display: 'flex', flexWrap: 'wrap', columnGap: '0.24em', ...x.css }}>{ln.map((i) => renderWord(words[i], i, ws[i]))}</div>;
          return needsMask(fam) ? <div key={li} style={{ overflow: 'hidden', paddingBottom: '0.1em', marginBottom: '-0.1em' }}>{lineEl}</div> : <React.Fragment key={li}>{lineEl}</React.Fragment>;
        })}
      </div>
    );
  }
  return <div style={box}>{words.map((w, i) => renderWord(w, i, ws[i]))}</div>;
};
