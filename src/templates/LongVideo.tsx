/**
 * Uzun video şablonu: arka plan → sahneler (geçişli) → adım göstergesi → altyazı → ses.
 * Her video kendi storyboard'unu (çapalar + sahne bileşenleri) verir; şablon yalnızca düzeni kurar.
 */
import React, { useMemo } from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadBrandFonts } from '../themes/fonts';
import { C, F } from '../themes/brand';
import { TICK, useTick } from '../animations/motion';
import { clamp } from '../core/timing';
import { Alignment, Anchor, OUTRO_SEC, TAIL_SEC, findPhrase, timeScenes } from '../sync/timeline';
import { AchievementToast, Outro, TeaserLock, TopProgress } from '../components/Retention';
import { HudFrame } from '../components/Editorial';
import { buildCues } from '../sync/captions';
import { SceneProvider, useScene } from '../sync/scene';
import { springStep } from '../core/springs';
import { Backdrop, Sfx, SubtitleSystem, TransitionIn, T_TICKS } from '../components/System';
import { StepProgress } from '../components/Document';

loadBrandFonts();

export type SceneDef = Anchor & { C: React.FC; subtitle?: 'bottom' | 'top' | 'off'; sfx?: boolean; cam?: 'beat' | 'soft' | 'none' };

/** Sanal kamera: vurgulu kelimelerde/duraklamalarda çerçeve değiştirir (geniş ↔ sola/sağa yakın plan ↔ hafif eğim). Ekran hiç durağan kalmaz. */
const FRAMES = [{ z: 1, x: 0, y: 0, r: 0 }, { z: 1.07, x: 22, y: -14, r: -0.4 }, { z: 1.05, x: 34, y: 10, r: 0.35 }, { z: 1.08, x: 12, y: -18, r: 0 }, { z: 1.04, x: 0, y: 14, r: 0.25 }]; // içerik sol kenarı (x≈150) kadrajda kalır
const BeatCam: React.FC<{ mode: 'beat' | 'soft'; children: React.ReactNode }> = ({ mode, children }) => {
  const sc = useScene(); const t = useTick();
  if (mode === 'soft') { const z = 1 + clamp(t / 300) * 0.05; return <AbsoluteFill style={{ transform: `scale(${z})` }}>{children}</AbsoluteFill>; }
  const beats: number[] = []; let last = -1e9;
  sc.words.forEach((w, i) => { const gap = i ? w.t0 - sc.words[i - 1].t1 : 99; if ((gap > 4 || (w.emphasis ?? 0) > 0.55) && w.t0 - last >= 30) { beats.push(w.t0); last = w.t0; } });
  let x = 0, y = 0, z = 1, r = 0;
  beats.forEach((b, i) => { const f = FRAMES[i % FRAMES.length], g = FRAMES[(i + FRAMES.length - 1) % FRAMES.length]; const p = springStep((t - b) / TICK, { stiffness: 140, damping: 22, mass: 1 }); if (t >= b) { x = g.x + (f.x - g.x) * p; y = g.y + (f.y - g.y) * p; z = g.z + (f.z - g.z) * p; r = g.r + (f.r - g.r) * p; } });
  return <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) scale(${z}) rotate(${r}deg)` }}>{children}</AbsoluteFill>;
};
export type Teaser = { text: string; from: string; unlock: string };
export type LongVideoProps = { id: string; title: string; alignment: Alignment; scenes: SceneDef[]; steps: string[]; keywords?: Record<string, string>; voice: string; teaser?: Teaser; nextTitle?: string; darkScenes?: string[]; light?: boolean };

const StepHeader: React.FC<{ steps: string[]; current: number }> = ({ steps, current }) => {
  const t = useTick(); const o = clamp(t / 10);
  return <div style={{ position: 'absolute', top: 34, left: 48, zIndex: 80, opacity: o }}><StepProgress steps={steps} current={current} /></div>;
};

export const LongVideo: React.FC<LongVideoProps> = ({ id, alignment, scenes, steps, keywords, voice, teaser, nextTitle, darkScenes = [], light }) => {
  const { fps } = useVideoConfig();
  const timed = useMemo(() => timeScenes(alignment, scenes), [alignment, scenes]);
  const cues = useMemo(() => buildCues(alignment.words), [alignment]);
  const t = useCurrentFrame() / fps;
  const cur = timed.findIndex((s) => t >= s.startSec && t < s.endSec);
  const subPos = scenes[cur]?.subtitle ?? 'bottom';
  const teaserTicks = useMemo(() => { if (!teaser) return null; const a = findPhrase(alignment.words, teaser.from), b = findPhrase(alignment.words, teaser.unlock); if (a < 0 || b < 0) throw new Error('teaser ifadesi yok'); return [alignment.words[a].start * TICK, alignment.words[b].start * TICK] as [number, number]; }, [alignment, teaser]);
  const half = Math.round((T_TICKS / 2) * fps / TICK);
  return (
    <AbsoluteFill lang="tr" style={{ background: C.bg, fontFamily: F.ui }}>
      <Backdrop />
      {timed.map((s, k) => {
        const def = scenes[k]; const Comp = def.C;
        const from = k === 0 ? 0 : Math.round(s.startSec * fps) - half;
        const to = Math.round(s.endSec * fps) + (k < timed.length - 1 ? half : 0);
        const kind = k === 0 ? 'fade' : s.transition ?? 'slide';
        return (
          <Sequence key={s.id} name={`${s.id} · ${s.title}`} from={from} durationInFrames={Math.max(1, to - from)}>
            <SceneProvider id={s.id} words={alignment.words} w0={s.w0} w1={s.w1} seqStartSec={from / fps}>
              <TransitionIn kind={kind}><AbsoluteFill style={{ background: C.bg }}><Backdrop />{def.cam && def.cam !== 'none' ? <BeatCam mode={def.cam}><Comp /></BeatCam> : <Comp />}</AbsoluteFill></TransitionIn>
              {k > 0 && kind !== 'cut' && def.sfx !== false && <Sfx at={0} name={kind === 'flash' || kind === 'zoomThrough' ? 'impact' : 'whoosh'} volume={kind === 'flash' || kind === 'zoomThrough' ? 0.3 : 0.18} />}
            </SceneProvider>
          </Sequence>
        );
      })}
      {timed.map((s, k) => s.step !== undefined && (
        <Sequence key={`h${k}`} from={Math.round(s.startSec * fps)} durationInFrames={Math.max(1, Math.round((s.endSec - s.startSec) * fps))} layout="none">
          <StepHeader steps={steps} current={s.step} />
        </Sequence>
      ))}
      {/* izleyici tutma katmanı */}
      {timed.map((s, k) => k > 0 && s.step !== undefined && timed[k - 1].step !== undefined && s.step > (timed[k - 1].step as number) && (
        <Sequence key={`a${k}`} from={Math.round(s.startSec * fps) + Math.round(fps * 0.6)} durationInFrames={Math.round(fps * 2.2)} layout="none">
          <AchievementToast n={s.step} total={steps.length} label={steps[(s.step as number) - 1]} />
        </Sequence>
      ))}
      {teaserTicks && <TeaserLock text={teaser!.text} lockAt={teaserTicks[0]} unlockAt={teaserTicks[1]} />}
      <TopProgress nowSec={t} totalSec={alignment.durationSec + TAIL_SEC} marks={timed.filter((s, k) => s.step !== undefined && (k === 0 || timed[k - 1].step !== s.step)).map((s) => s.startSec)} dark={!light && (darkScenes.includes(timed[cur]?.id ?? '') || t >= alignment.durationSec + TAIL_SEC)} />
      <Sequence from={Math.round((alignment.durationSec + TAIL_SEC) * fps)} durationInFrames={Math.round(OUTRO_SEC * fps)}>
        <Outro steps={steps} nextTitle={nextTitle} light={light} />
      </Sequence>
      <HudFrame label={`HAK REHBERİ · ${id.replace('_', ' ')}`} dark={!light && (darkScenes.includes(timed[cur]?.id ?? '') || t >= alignment.durationSec + TAIL_SEC)} />
      {subPos !== 'off' && <SubtitleSystem words={alignment.words} cues={cues} keywords={keywords} position={subPos} />}
      <Audio src={staticFile(voice)} />
    </AbsoluteFill>
  );
};
