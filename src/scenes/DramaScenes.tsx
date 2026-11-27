/** Dramatic beats: rhetorical question and the big reveal. */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell, displayStyle, bodyStyle, useEnter } from './common';
import { useTheme } from '../design/theme';
import { useSceneTiming } from '../engine/wordContext';
import { WordReveal } from '../motion/typography/WordReveal';
import { ScrambleText } from '../motion/typography/ScrambleText';
import { LightRays, Flash } from '../motion/effects/Effects';
import { ParticleField } from '../motion/graphics/ParticleField';
import { springStep, SPRINGS } from '../core/springs';
import { progress } from '../core/timing';
import { alpha } from '../design/palettes';
import { upper } from '../motion/typography/split';
import { TypeSet } from '../motion/typography/TypeSet';

export const QuestionScene: React.FC<SceneProps<{ question: string; emphasis?: string[] }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const { sceneIn, words } = useSceneTiming();
  const lastWord = words[words.length - 1];
  const qAt = lastWord ? lastWord.f0 : sceneIn + t.f(30);
  const qp = springStep((frame - qAt) / fps, SPRINGS.bouncy);
  const emphIdx = (props.emphasis ?? []).map((e) => props.question.split(/\s+/).findIndex((w) => w.toLocaleLowerCase('tr').startsWith(e.toLocaleLowerCase('tr')))).filter((i) => i >= 0);
  return (
    <SceneShell>
      <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: `0 ${t.u(t.layout.margin)}px` }}>
        <div style={{ position: 'absolute', right: t.typo.align === 'center' ? undefined : t.u(60), fontFamily: `'${t.type.serif}'`, fontSize: height * 1.1, lineHeight: 1, color: alpha(t.palette.accent, 0.13), transform: `scale(${0.75 + 0.25 * qp + 0.04 * progress(frame, sceneIn, t.f(90), 'sineInOut')}) rotate(${(1 - qp) * 8}deg)`, opacity: progress(frame, sceneIn, t.f(12)) * (0.35 + 0.65 * Math.min(1, qp)) }}>?</div>
        <div style={{ ...displayStyle(t, props.question.length > 60 ? 88 : 116), maxWidth: t.u(1500), textAlign: t.typo.align === 'center' ? 'center' : 'left', alignSelf: t.typo.align === 'center' ? undefined : 'stretch' }}>
          <TypeSet text={props.question} starts={props.question.split(/\s+/).map((_, i) => words[i]?.f0 ?? sceneIn + i * t.f(5))} emphasis={props.emphasis} />
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};

export const RevealScene: React.FC<SceneProps<{ word: string; kicker?: string; subline?: string; cue?: string; scramble?: boolean; sublineFirst?: boolean }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { sceneIn, at } = useSceneTiming();
  const hit = at(props.cue ?? props.word, sceneIn + t.f(18));
  const p = springStep((frame - hit) / fps, SPRINGS.bouncy);
  const pre = progress(frame, sceneIn, Math.max(1, hit - sceneIn), 'cubicIn');
  const sub = useEnter(props.sublineFirst ? sceneIn + t.f(8) : hit + t.f(18), { y: 20 });
  const kick = useEnter(sceneIn + t.f(2), { y: 10 });
  const word = t.type.uppercaseDisplay ? upper(props.word) : props.word;
  return (
    <SceneShell background={<AbsoluteFill style={{ background: t.palette.bg }} />}>
      <ParticleField mode="converge" count={500} color={t.palette.highlight} t={pre} size={[0.8, 2.4]} opacity={1 - progress(frame, hit, t.f(6))} />
      {frame >= hit && <ParticleField mode="explode" count={260} color={t.palette.accent} t={progress(frame, hit, t.f(50), 'linear')} size={[1, 3]} seed={5} />}
      <LightRays x={50} y={50} color={t.palette.highlight} intensity={0.25 * Math.min(1, p)} rays={18} />
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: t.u(24) }}>
        {props.kicker && <div style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(28), letterSpacing: '0.25em', color: t.palette.muted, ...kick }}>{upper(props.kicker)}</div>}
        <div style={{ ...displayStyle(t, word.length > 12 ? 150 : 230), color: t.palette.ink, transform: `scale(${frame < hit ? 0.001 : 0.7 + 0.3 * p})`, textShadow: `0 0 ${t.u(60)}px ${alpha(t.palette.accent, 0.5)}` }}>
          {props.scramble ? <ScrambleText text={word} start={hit} resolveFrames={t.f(14)} scrambleColor={t.palette.accent} /> : word}
        </div>
        {props.subline && <div style={{ ...bodyStyle(t, props.sublineFirst ? 46 : 36), color: t.palette.ink, maxWidth: t.u(1300), textAlign: 'center', ...sub, opacity: (sub.opacity as number) * (props.sublineFirst && frame >= hit ? 0.7 : 1) }}>{props.subline}</div>}
      </AbsoluteFill>
      <Flash at={hit} duration={t.f(10)} color={t.palette.highlight} peak={0.55} />
    </SceneShell>
  );
};
