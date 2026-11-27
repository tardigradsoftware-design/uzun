import React from 'react';
import { Composition, CalculateMetadataFunction } from 'remotion';
import { StoryboardVideo } from './engine/StoryboardVideo';
import { storyboardSchema, type Storyboard } from './engine/schema';
import { demoStoryboard } from './demo/demoStoryboard';
import { MotionLab } from './lab/MotionLab';
import { FxProbe } from './lab/FxProbe';
import { TypoLab } from './lab/TypoLab';

type Props = { storyboard: Storyboard };

const calc: CalculateMetadataFunction<Props> = ({ props }) => {
  const sb = storyboardSchema.parse(props.storyboard);
  return {
    durationInFrames: Math.max(1, Math.round(sb.audio.durationSec * sb.format.fps)),
    fps: sb.format.fps,
    width: sb.format.width,
    height: sb.format.height,
    props: { storyboard: sb },
  };
};

export const RemotionRoot: React.FC = () => (
  <>
    {/* Main production composition: pass --props='{"storyboard": ...}' (pipeline does this) */}
    <Composition id="Storyboard" component={StoryboardVideo as any} defaultProps={{ storyboard: demoStoryboard }} calculateMetadata={calc as any} durationInFrames={300} fps={30} width={1920} height={1080} />
    {/* Library showcase / visual regression: every primitive on one timeline */}
    <Composition id="MotionLab" component={MotionLab} durationInFrames={120 * 15} fps={30} width={1920} height={1080} />
    <Composition id="MotionLabVertical" component={MotionLab} durationInFrames={120 * 15} fps={30} width={1080} height={1920} />
    <Composition id="TypoLab" component={TypoLab} durationInFrames={120 * 40} fps={30} width={1920} height={1080} />
    <Composition id="FxProbe" component={FxProbe} durationInFrames={30} fps={30} width={1280} height={720} />
  </>
);
