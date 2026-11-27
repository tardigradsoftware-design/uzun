/** Cinematic opening: kicker → title (char/word reveal) → subtitle; light, particles, slow push. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { SceneProps, SceneShell, Kicker, displayStyle, bodyStyle, useEnter } from './common';
import { useTheme } from '../design/theme';
import { useSceneTiming } from '../engine/wordContext';
import { CharReveal } from '../motion/typography/CharReveal';
import { WordReveal } from '../motion/typography/WordReveal';
import { LightRays, Bokeh } from '../motion/effects/Effects';
import { ParticleField } from '../motion/graphics/ParticleField';

export const TitleScene: React.FC<SceneProps<{ title: string; kicker?: string; subtitle?: string; variant?: 'chars' | 'words' | 'mask'; particles?: boolean; rays?: boolean; align?: 'center' | 'left' }>> = ({ props }) => {
  const t = useTheme();
  const { sceneIn, at } = useSceneTiming();
  const s0 = sceneIn + t.f(6);
  const titleAt = props.title ? at(props.title.split(' ')[0], s0 + t.f(8)) : s0;
  const center = (props.align ?? 'center') === 'center';
  const sub = useEnter(titleAt + t.f(26), { y: 20 });
  const size = props.title.length > 28 ? 96 : props.title.length > 16 ? 128 : 168;
  return (
    <SceneShell>
      {props.particles !== false && <ParticleField mode="dust" count={220} color={t.palette.highlight} opacity={0.5} size={[0.6, 2.2]} />}
      {props.rays !== false && t.palette.mode === 'dark' && <LightRays x={50} y={-15} color={t.palette.highlight} intensity={0.18} />}
      {t.palette.mode === 'dark' && <Bokeh count={8} color={t.palette.highlight} opacity={0.12} />}
      <AbsoluteFill style={{ padding: t.u(t.layout.margin), display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: center ? 'center' : 'flex-start', textAlign: center ? 'center' : 'left', gap: t.u(28) }}>
        {props.kicker && <Kicker text={props.kicker} at={s0} line={!center} />}
        <div style={{ ...displayStyle(t, size), maxWidth: t.u(1500) }}>
          {props.variant === 'words' ? (
            <WordReveal text={props.title} start={titleAt} mode="blur" align={center ? 'center' : 'left'} />
          ) : props.variant === 'mask' ? (
            <WordReveal text={props.title} start={titleAt} mode="mask" align={center ? 'center' : 'left'} />
          ) : (
            <CharReveal text={props.title} start={titleAt} mode="blur" order="center" stagger={t.f(1.4)} />
          )}
        </div>
        {props.subtitle && <div style={{ ...bodyStyle(t, 36), maxWidth: t.u(1100), ...sub }}>{props.subtitle}</div>}
      </AbsoluteFill>
    </SceneShell>
  );
};
