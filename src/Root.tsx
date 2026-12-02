/** Her video ayrı composition. fps input props ile değişir (30 → 60 fps; 4K = scale 2). */
import React from 'react';
import { Composition, Still } from 'remotion';
import { Thumbnail } from './tempo/Thumbnail';
import { VIDEOS } from './registry';

export const RemotionRoot: React.FC = () => (
  <>
    {VIDEOS.map((v) => (
      <Composition key={v.id} id={v.id.replace(/_/g, '-')} component={v.Component} width={v.vertical ? 1080 : 1920} height={v.vertical ? 1920 : 1080} fps={30} durationInFrames={Math.ceil(v.durationSec * 30)}
        defaultProps={{ fps: 30 }}
        calculateMetadata={({ props }) => { const fps = Number((props as { fps?: number }).fps) || 30; return { fps, durationInFrames: Math.ceil(v.durationSec * fps) }; }} />
    ))}
    {VIDEOS.map((v) => <Still key={v.id + 't'} id={`${v.id.replace(/_/g, '-')}-thumb`} component={Thumbnail} width={1920} height={1080} defaultProps={{ spec: v.thumb, id: v.id }} />)}
  </>
);
