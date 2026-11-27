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
import { typoFamilies } from '../design/typography';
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

/** Persistent chapter chip ("ADIM 2/5 · Poliçeyi bul"), springs in/out at section edges, hidden over chapter cards. */
const ChapterHUD: React.FC<{ chapters: Array<{ from: number; to: number; label: string }>; hidden: Array<[number, number]> }> = ({ chapters, hidden }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const sec = frame / fps;
  const ch = chapters.find((c) => sec >= c.from && sec < c.to);
  if (!ch || hidden.some(([a, b]) => frame >= a && frame < b)) return null;
  const hideStart = hidden.filter(([, b]) => b <= frame).map(([, b]) => b).sort((a, b) => b - a)[0] ?? 0;
  const inAt = Math.max(Math.round(ch.from * fps), hideStart);
  const pIn = Math.min(1, Math.max(0, (frame - inAt) / (fps * 0.35)));
  const pOut = Math.min(1, Math.max(0, (Math.round(ch.to * fps) - frame) / (fps * 0.3)));
  const p = Math.min(pIn, pOut);
  const e = 1 - Math.pow(1 - p, 3);
  const [head, ...rest] = ch.label.split('·');
  return (
    <div style={{ position: 'absolute', top: t.u(44), right: t.u(52), display: 'flex', alignItems: 'center', gap: t.u(12), padding: `${t.u(10)}px ${t.u(22)}px`, borderRadius: 999, background: `${t.palette.bg}D9`, border: `1px solid ${t.palette.faint}`,
      fontFamily: `'${t.type.mono}'`, fontSize: t.u(21), letterSpacing: '0.1em', color: t.palette.muted, opacity: e, transform: `translateY(${(1 - e) * -16}px)` }}>
      <span style={{ width: t.u(8), height: t.u(8), borderRadius: 99, background: t.palette.accent }} />
      <span style={{ color: t.palette.accent, fontWeight: 600 }}>{head.trim()}</span>{rest.length > 0 && <span>· {rest.join('·').trim()}</span>}
    </div>
  );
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
    if (sb.style.typo) typoFamilies(sb.style.typo).forEach((f) => fams.add(f));
    sb.scenes.forEach((sc) => sc.typo?.fonts && Object.values(sc.typo.fonts).forEach((f) => f && fams.add(f)));
    ensureFonts([...fams]);
  }, [baseStyle, sceneStyles, sb.style.typo, sb.scenes]);

  const tl = useMemo(() => computeTimeline(sb, baseStyle), [sb, baseStyle]);
  const scenes = useMemo(() => [...sb.scenes].sort((a, b) => a.start - b.start), [sb.scenes]);
  const hiddenRanges = useMemo(() => tl.scenes.filter((ts, i) => scenes[i].captionPosition === 'none' || scenes[i].captions === false || (scenes[i].captions === undefined && ['statement', 'question', 'quote', 'title', 'reveal', 'definition', 'conclusion', 'chapter', 'summaryCard', 'warning'].includes(scenes[i].type))).map((ts) => [ts.boundaryStart, ts.boundaryEnd] as [number, number]), [tl, scenes]);
  const topRanges = useMemo(() => tl.scenes.filter((_, i) => scenes[i].captionPosition === 'top').map((ts) => [ts.boundaryStart, ts.boundaryEnd] as [number, number]), [tl, scenes]);
  const treatRanges = useMemo(() => tl.scenes.map((ts, i) => [ts.boundaryStart, ts.boundaryEnd, scenes[i].typo?.captions] as [number, number, string | undefined]).filter((r) => r[2]) as Array<[number, number, string]>, [tl, scenes]);

  const voiceVol = sb.audio.volume ?? 1;
  const music = sb.audio.music;
  const words = sb.words;

  return (
    <ThemeProvider style={baseStyle} typo={sb.style.typo}>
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
                {scene.style || scene.typo ? <ThemeProvider style={scene.style ?? baseStyle} typo={scene.typo as any}>{body}</ThemeProvider> : body}
              </TransitionSeries.Sequence>,
            );
            return els;
          })}
        </TransitionSeries>
        <CaptionLayer sb={sb} hiddenRanges={hiddenRanges} topRanges={topRanges} treatRanges={treatRanges} />
        <FilmGrain amount={sb.globalFx.grain ?? baseStyle.effects.grain} />
        <Vignette amount={sb.globalFx.vignette ?? baseStyle.effects.vignette} />
        {sb.globalFx.chapters && <ChapterHUD chapters={sb.globalFx.chapters} hidden={tl.scenes.filter((_, i) => ['chapter', 'title', 'summaryCard', 'endScreen'].includes(scenes[i].type)).map((ts) => [ts.boundaryStart - Math.round(fps * 0.4), ts.boundaryEnd + Math.round(fps * 0.1)] as [number, number])} />}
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
