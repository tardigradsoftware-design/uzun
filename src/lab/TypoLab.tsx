/**
 * TypoLab — proof that typography is re-art-directed per video: each 4 s cell renders the SAME scene
 * components (title, chapter, statement, question) under a different video's TAD.
 */
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { ThemeProvider } from '../design/theme';
import { ensureFonts, ALL_FAMILIES } from '../design/fonts';
import manifest from '../design/fonts.generated.json';
import { SceneTimingProvider } from '../engine/wordContext';
import { TitleScene } from '../scenes/TitleScene';
import { ChapterScene } from '../scenes/StructureScenes';
import { StatementScene } from '../scenes/StatementScene';
import { QuestionScene } from '../scenes/DramaScenes';
import samples from './typoSamples.json';

ensureFonts([...new Set([...ALL_FAMILIES, ...manifest.families.map((f) => f.family)])]);
const CELL = 120;

export const TypoLab: React.FC = () => (
  <AbsoluteFill style={{ background: '#fff' }}>
    {samples.flatMap((smp: any, i: number) => {
      const scenes = [
        <TitleScene key="t" id="t" props={{ kicker: smp.id, title: smp.title.split('?')[0].slice(0, 46), variant: 'words' }} />,
        <ChapterScene key="c" id="c" props={{ step: 2, total: 5, title: 'Başvuruyu yazılı olarak yap', icon: 'FileText' }} />,
        <StatementScene key="s" id="s" props={{ text: smp.first.slice(0, 120), emphasis: [smp.first.split(' ').sort((a: string, b: string) => b.length - a.length)[0]] }} />,
        <QuestionScene key="q" id="q" props={{ question: 'Peki başvurun reddedilirse ne yapacaksın?', emphasis: ['reddedilirse'] }} />,
      ];
      return scenes.map((el, k) => (
        <Sequence key={`${i}-${k}`} from={(i * scenes.length + k) * CELL} durationInFrames={CELL} name={`${smp.id} ${smp.tad.name}`}>
          <ThemeProvider style="legal" typo={smp.tad}>
            <SceneTimingProvider all={[]} seqStart={0} boundaryStart={0} boundaryEnd={CELL} range={null} lead={0}>{el}</SceneTimingProvider>
            <div style={{ position: 'absolute', left: 24, bottom: 18, fontFamily: 'JetBrains Mono Variable', fontSize: 18, color: '#667085' }}>{smp.id} · {smp.tad.name}</div>
          </ThemeProvider>
        </Sequence>
      ));
    })}
  </AbsoluteFill>
);
