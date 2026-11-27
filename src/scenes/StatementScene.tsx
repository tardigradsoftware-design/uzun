/**
 * Kinetic narration typography: the spoken line builds word-by-word ON the voice, with emphasis
 * words switching to accent/scale. Layout variants avoid template sameness.
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell, Kicker, displayStyle } from './common';
import { useTheme } from '../design/theme';
import { normalizeToken, useSceneTiming } from '../engine/wordContext';
import { springStep } from '../core/springs';
import { clamp } from '../core/timing';
import { alpha } from '../design/palettes';
import { upper } from '../motion/typography/split';
import { TypeSet } from '../motion/typography/TypeSet';

type Variant = 'center' | 'left' | 'stacked' | 'giant' | 'split';

export const StatementScene: React.FC<SceneProps<{ text?: string; emphasis?: string[]; variant?: Variant; kicker?: string; size?: number; dimSpoken?: boolean }>> = ({ props, text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const { words, sceneIn, sceneOut } = useSceneTiming();
  const variant = props.variant ?? 'center';
  const content = props.text ?? text ?? words.map((w) => w.text).join(' ');
  const tokens = content.split(/\s+/).filter(Boolean);
  // map displayed tokens to spoken word frames (same order; fallback to even spacing)
  const starts = tokens.map((tk, i) => {
    const w = words.find((x, k) => k >= i - 2 && normalizeToken(x.text) === normalizeToken(tk));
    return w?.f0 ?? words[i]?.f0 ?? sceneIn + i * t.f(5);
  });
  for (let i = 1; i < starts.length; i++) if (starts[i] < starts[i - 1]) starts[i] = starts[i - 1];
  // fallback emphasis: highest-scored spoken word, else the longest content word
  let emphList = props.emphasis ?? [];
  if (emphList.length === 0) {
    const scored = words.filter((w) => (w.emphasis ?? 0) > 0.3).sort((a, b) => (b.emphasis ?? 0) - (a.emphasis ?? 0));
    emphList = scored.length ? [scored[0].text] : [[...tokens].sort((a, b) => b.length - a.length)[0] ?? ''];
  }
  const emph = new Set(emphList.map(normalizeToken));
  const ghost = tokens.find((tk) => emph.has(normalizeToken(tk)))?.replace(/[.,;:!?]+$/, '');
  const n = content.length;
  const base = props.size ?? (variant === 'giant' ? (n > 40 ? 130 : 190) : n > 120 ? 64 : n > 70 ? 80 : n > 35 ? 100 : 128);
  const align = variant === 'left' || variant === 'stacked' || t.typo.align !== 'center' ? 'flex-start' : 'center';
  const lastSpoken = starts.filter((s) => s <= frame).length - 1;

  const renderWord = (tk: string, i: number) => {
    const p = springStep((frame - starts[i]) / fps, t.motion.spring);
    const o = clamp((frame - starts[i]) / t.f(5));
    const isEm = emph.has(normalizeToken(tk));
    const recent = props.dimSpoken && i < lastSpoken - 6 ? 0.5 : 1;
    const display = t.type.uppercaseDisplay ? upper(tk) : tk;
    return (
      <span key={i} style={{ display: 'inline-block', opacity: o * recent, transform: `translateY(${(1 - p) * t.u(isEm ? 60 : 36)}px) scale(${isEm ? 1 + (1 - p) * 0.25 : 1})`, filter: `blur(${(1 - o) * 8}px)`, color: isEm ? t.palette.accent : undefined, fontStyle: isEm && t.type.display === t.type.serif ? 'italic' : undefined, marginRight: '0.24em' }}>
        {display}
        {isEm && (
          <span style={{ display: 'block', height: t.u(6), marginTop: t.u(-4), background: t.palette.accent, transformOrigin: 'left', transform: `scaleX(${springStep((frame - starts[i] - t.f(4)) / fps, t.motion.spring)})`, opacity: variant === 'giant' ? 0 : 0.9 }} />
        )}
      </span>
    );
  };

  if (variant === 'stacked') {
    // each phrase on its own line, alternating weight/size — editorial poster stack
    const lines: number[][] = [];
    let cur: number[] = [];
    tokens.forEach((tk, i) => { cur.push(i); if (/[,.;:!?—]$/.test(tk) || cur.length >= 4) { lines.push(cur); cur = []; } });
    if (cur.length) lines.push(cur);
    return (
      <SceneShell>
        {props.kicker && <Kicker text={props.kicker} at={sceneIn} style={{ marginBottom: t.u(30) }} />}
        <div style={{ display: 'flex', flexDirection: 'column', gap: t.u(6) }}>
          {lines.map((ln, li) => (
            <div key={li} style={{ ...displayStyle(t, li % 2 ? base * 0.72 : base), color: li % 2 ? alpha(t.palette.ink, 0.65) : t.palette.ink, display: 'flex', flexWrap: 'wrap' }}>
              {ln.map((i) => renderWord(tokens[i], i))}
            </div>
          ))}
        </div>
      </SceneShell>
    );
  }
  if (variant === 'split') {
    const half = Math.ceil(tokens.length / 2);
    return (
      <SceneShell>
        <AbsoluteFill style={{ display: 'flex', flexDirection: t.vertical ? 'column' : 'row' }}>
          <div style={{ flex: 1, background: t.palette.ink, color: t.palette.bg, display: 'flex', alignItems: 'center', padding: t.u(100) }}>
            <div style={{ ...displayStyle(t, base * 0.9), color: t.palette.bg, display: 'flex', flexWrap: 'wrap' }}>{tokens.slice(0, half).map((tk, i) => renderWord(tk, i))}</div>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', padding: t.u(100) }}>
            <div style={{ ...displayStyle(t, base * 0.9), display: 'flex', flexWrap: 'wrap' }}>{tokens.slice(half).map((tk, i) => renderWord(tk, i + half))}</div>
          </div>
        </AbsoluteFill>
      </SceneShell>
    );
  }
  const ghostIn = clamp((frame - sceneIn) / t.f(20));
  return (
    <SceneShell>
      {ghost && variant !== 'giant' && (
        <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          <div style={{ fontFamily: `'${t.type.display}'`, fontWeight: 800, fontSize: Math.min(t.width / Math.max(4, ghost.length) * 1.7, t.height * 0.7), whiteSpace: 'nowrap', letterSpacing: '-0.04em', color: alpha(t.palette.accent, 0.06 * ghostIn), transform: `translateX(${(0.5 - frame / Math.max(1, sceneOut)) * t.u(160)}px)` }}>{t.type.uppercaseDisplay ? upper(ghost) : ghost}</div>
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{ padding: t.u(t.layout.margin), display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: align, gap: t.u(30) }}>
        {props.kicker && <Kicker text={props.kicker} at={sceneIn} line={align !== 'center'} />}
        <TypeSet text={content} starts={starts} emphasis={[...emph]} dimSpoken={props.dimSpoken} align={variant === 'left' ? 'left' : undefined} style={{ ...displayStyle(t, base), maxWidth: t.u(variant === 'giant' ? 1700 : 1500) }} />
      </AbsoluteFill>
    </SceneShell>
  );
};
