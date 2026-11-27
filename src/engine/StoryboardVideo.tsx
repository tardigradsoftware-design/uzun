/**
 * The master composition: Storyboard JSON → themed scenes in a TransitionSeries, locked to the narration.
 */
import React, { useMemo } from 'react';
import { AbsoluteFill, Sequence, staticFile, useVideoConfig, interpolate, useCurrentFrame } from 'remotion';
import { Audio } from '@remotion/media';
import { TransitionSeries } from '@remotion/transitions';
import { ThemeProvider, useTheme } from '../design/theme';
import { ensureFonts, FONT } from '../design/fonts';
import { resolveStyle, styleFamilies, StyleName } from '../design/styles';
import { SCENE_REGISTRY } from '../scenes/registry';
import { SceneTimingProvider } from './wordContext';
import { computeTimeline } from './timeline';
import { CaptionLayer } from './Captions';
import { FilmGrain, Vignette } from '../motion/effects/Effects';
import type { Storyboard } from './schema';

const SceneError: React.FC<{ type: string }> = ({ type }) => {
  const t = useTheme();
  return <AbsoluteFill style={{ background: t.palette.bg, color: t.palette.negative, alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>Unknown scene type: {type}</AbsoluteFill>;
};

const ProgressLine: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = useTheme();
  return <div style={{ position: 'absolute', left: 0, bottom: 0, height: t.u(5), width: `${(frame / durationInFrames) * 100}%`, background: t.palette.accent, opacity: 0.8 }} />;
};

export const StoryboardVideo: React.FC<{ storyboard: Storyboard }> = ({ storyboard: sb }) => {
  const { fps } = useVideoConfig();
  const baseStyle = useMemo(() => resolveStyle(sb.style.name, sb.style.overrides as any), [sb.style]);
  const sceneStyles = useMemo(() => [...new Set(sb.scenes.map((s) => s.style).filter(Boolean))] as StyleName[], [sb.scenes]);
  useMemo(() => {
    const fams = new Set<string>(styleFamilies(baseStyle));
    sceneStyles.forEach((n) => styleFamilies(resolveStyle(n)).forEach((f) => fams.add(f)));
    fams.add(FONT.archivoBlack);
    ensureFonts([...fams]);
  }, [baseStyle, sceneStyles]);

  const tl = useMemo(() => computeTimeline(sb, baseStyle), [sb, baseStyle]);
  const scenes = useMemo(() => [...sb.scenes].sort((a, b) => a.start - b.start), [sb.scenes]);
  const hiddenRanges = useMemo(() => tl.scenes.filter((ts, i) => scenes[i].captions === false || (scenes[i].captions === undefined && ['statement', 'question', 'quote', 'title', 'reveal', 'definition', 'conclusion'].includes(scenes[i].type))).map((ts) => [ts.boundaryStart, ts.boundaryEnd] as [number, number]), [tl, scenes]);

  const voiceVol = sb.audio.volume ?? 1;
  const music = sb.audio.music;
  const words = sb.words;

  return (
    <ThemeProvider style={baseStyle}>
      <AbsoluteFill style={{ background: baseStyle.palette.bg }}>
        <TransitionSeries>
          {tl.scenes.flatMap((ts, i) => {
            const scene = scenes[i];
            const Comp = SCENE_REGISTRY[scene.type];
            const els: React.ReactNode[] = [];
            if (i > 0 && ts.transitionIn) {
              els.push(<TransitionSeries.Transition key={`t-${scene.id}`} presentation={ts.transitionIn.presentation} timing={ts.transitionIn.timing} />);
            }
            const body = (
              <SceneTimingProvider all={words} seqStart={ts.seqStart} boundaryStart={ts.boundaryStart} boundaryEnd={ts.boundaryEnd} range={scene.wordRange ?? null} lead={sb.visualLeadFrames}>
                {Comp ? <Comp props={scene.props ?? {}} text={scene.text} id={scene.id} /> : <SceneError type={scene.type} />}
              </SceneTimingProvider>
            );
            els.push(
              <TransitionSeries.Sequence key={scene.id} durationInFrames={ts.duration} name={`${i + 1}. ${scene.type} — ${scene.id}`}>
                {scene.style ? <ThemeProvider style={scene.style}>{body}</ThemeProvider> : body}
              </TransitionSeries.Sequence>,
            );
            return els;
          })}
        </TransitionSeries>
        <CaptionLayer sb={sb} hiddenRanges={hiddenRanges} />
        <FilmGrain amount={sb.globalFx.grain ?? baseStyle.effects.grain} />
        <Vignette amount={sb.globalFx.vignette ?? baseStyle.effects.vignette} />
        {sb.globalFx.progressBar && <ProgressLine />}
        {sb.audio.src && <Audio src={staticFile(sb.audio.src)} volume={voiceVol} />}
        {music && (
          <Audio src={staticFile(music.src)} loop volume={(f) => {
            // duck music under speech: lower when a word is being spoken (±250ms)
            const s = f / fps;
            const speaking = words.some((w) => s >= w.start - 0.25 && s <= w.end + 0.25);
            const fadeIn = interpolate(f, [0, fps], [0, 1], { extrapolateRight: 'clamp' });
            return music.volume * (speaking ? music.duck : 1) * fadeIn;
          }} />
        )}
        {sb.audio.sfx?.map((s, i) => (
          <Sequence key={i} from={Math.round(s.at * fps)}><Audio src={staticFile(s.src)} volume={s.volume} /></Sequence>
        ))}
      </AbsoluteFill>
    </ThemeProvider>
  );
};
