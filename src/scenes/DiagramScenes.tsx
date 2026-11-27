/** Process / timeline / comparison / list / before-after scenes — each step lands on its spoken cue. */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell, Kicker, headlineStyle, bodyStyle, useEnter, displayStyle } from './common';
import { useTheme } from '../design/theme';
import { useSceneTiming } from '../engine/wordContext';
import { Flowchart, Timeline, Comparison, BeforeAfter } from '../motion/infographics/Diagrams';
import { DrawIcon } from '../motion/svg/DrawIcon';
import { springStep, stackedSpring } from '../core/springs';
import { progress, clamp } from '../core/timing';
import { alpha } from '../design/palettes';

type Step = { title: string; sub?: string; icon?: string; cue?: string };

export const ProcessScene: React.FC<SceneProps<{ title?: string; kicker?: string; steps: Step[]; layout?: 'cards' | 'flow' | 'cycle' }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const { sceneIn, sceneOut, at } = useSceneTiming();
  const n = props.steps.length;
  const span = Math.max(t.f(20), sceneOut - sceneIn - t.f(30));
  const cues = props.steps.map((s, i) => at(s.cue ?? s.title, sceneIn + t.f(12) + (i * span) / n));
  for (let i = 1; i < n; i++) if (cues[i] < cues[i - 1] + t.f(6)) cues[i] = cues[i - 1] + t.f(6);
  const active = cues.filter((c) => frame >= c).length - 1;
  const title = useEnter(sceneIn, { y: 24 });
  const layout = props.layout ?? 'cards';
  if (layout === 'flow' || layout === 'cycle') {
    const W = width - t.u(t.layout.margin) * 2, H = height - t.u(t.layout.margin) * 2 - t.u(props.title ? 180 : 40);
    const nodes = props.steps.map((s, i) => {
      const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
      const x = layout === 'cycle' ? W / 2 + Math.cos(a) * W * 0.3 : ((i + 0.5) / n) * W;
      const y = layout === 'cycle' ? H / 2 + Math.sin(a) * H * 0.36 : H / 2 + (i % 2 ? 1 : -1) * H * 0.18;
      return { id: `s${i}`, label: s.title, sub: s.sub, x, y, at: cues[i], icon: s.icon ? <DrawIcon name={s.icon} size={t.u(48)} color={i === active ? t.palette.bg : t.palette.accent} start={cues[i] + t.f(4)} /> : undefined };
    });
    const edges: Array<[string, string]> = nodes.slice(1).map((nd, i) => [nodes[i].id, nd.id]);
    if (layout === 'cycle' && n > 2) edges.push([nodes[n - 1].id, nodes[0].id]);
    return (
      <SceneShell>
        {props.title && <div style={{ ...headlineStyle(t, 56), marginBottom: t.u(40), ...title }}>{props.title}</div>}
        <Flowchart nodes={nodes} edges={edges} width={W} height={H} nodeW={Math.min(t.u(380), (W / n) * 0.86)} nodeH={t.u(130)} activeId={active >= 0 ? `s${active}` : undefined} />
      </SceneShell>
    );
  }
  // cards: large numbered panels joined by a progress rail; the active step is lit
  const vertical = t.vertical;
  const gap = t.u(vertical ? 30 : 44);
  const railP = n > 1 ? stackedSpring(frame, fps, [{ frame: 0, value: 0 }, ...cues.slice(1).map((c, i) => ({ frame: c, value: (i + 1) / (n - 1) }))], t.motion.spring) : 1;
  return (
    <SceneShell>
      {props.kicker && <Kicker text={props.kicker} at={sceneIn} style={{ marginBottom: t.u(16) }} />}
      {props.title && <div style={{ ...headlineStyle(t, 60), marginBottom: t.u(50), ...title }}>{props.title}</div>}
      <div style={{ position: 'relative', display: 'flex', flexDirection: vertical ? 'column' : 'row', gap, alignItems: 'stretch' }}>
        {!vertical && <div style={{ position: 'absolute', left: t.u(60), right: t.u(60), top: t.u(64), height: t.u(3), background: alpha(t.palette.ink, 0.12) }} />}
        {!vertical && <div style={{ position: 'absolute', left: t.u(60), top: t.u(64), height: t.u(3), width: `calc((100% - ${t.u(120)}px) * ${railP})`, background: t.palette.accent, boxShadow: `0 0 ${t.u(16)}px ${alpha(t.palette.accent, 0.7)}` }} />}
        {props.steps.map((s, i) => {
          const pre = springStep((frame - sceneIn - t.f(4) - i * t.f(4)) / fps, t.motion.spring); // structure preview
          const p = springStep((frame - cues[i]) / fps, t.motion.spring);
          const on = i === active;
          const past = i < active;
          const lit = frame >= cues[i];
          return (
            <div key={i} style={{ flex: 1, position: 'relative', opacity: clamp(pre * 2) * (lit ? (past ? 0.62 : 1) : 0.3), transform: `translateY(${(1 - pre) * t.u(60) - (lit ? 0 : 0)}px) scale(${on ? 1 + 0.03 * p : 1})` }}>
              <div style={{ width: t.u(128), height: t.u(128), borderRadius: '50%', background: on ? t.palette.accent : t.palette.surface, border: `${t.u(3)}px solid ${on || past ? t.palette.accent : alpha(t.palette.ink, 0.2)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: on ? `0 0 ${t.u(50)}px ${alpha(t.palette.accent, 0.55)}` : undefined, position: 'relative', zIndex: 2 }}>
                {s.icon ? <DrawIcon name={s.icon} size={t.u(60)} color={on ? t.palette.bg : t.palette.accent} start={cues[i] + t.f(3)} strokeWidth={1.8} /> : <span style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(40), fontWeight: 700, color: on ? t.palette.bg : t.palette.accent }}>{i + 1}</span>}
              </div>
              <div style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(22), letterSpacing: '0.16em', color: t.palette.accent, marginTop: t.u(34) }}>{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</div>
              <div style={{ ...headlineStyle(t, n > 4 ? 40 : 52), marginTop: t.u(12) }}>{s.title}</div>
              {s.sub && <div style={{ ...bodyStyle(t, n > 4 ? 24 : 28), marginTop: t.u(12), maxWidth: t.u(460) }}>{s.sub}</div>}
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
};

export const TimelineScene: React.FC<SceneProps<{ title?: string; kicker?: string; events: Array<{ label: string; title: string; detail?: string; cue?: string }>; bigLabel?: boolean }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const { sceneIn, sceneOut, at } = useSceneTiming();
  const n = props.events.length;
  const span = Math.max(t.f(20), sceneOut - sceneIn - t.f(30));
  const events = props.events.map((e, i) => ({ ...e, at: at(e.cue ?? e.label, sceneIn + t.f(20) + (i * span) / n) }));
  for (let i = 1; i < n; i++) if (events[i].at < events[i - 1].at + t.f(6)) events[i].at = events[i - 1].at + t.f(6);
  const title = useEnter(sceneIn, { y: 24 });
  // giant background label: the CURRENT event's label (e.g. year), swapping with a vertical slot move
  const cur = Math.max(0, events.filter((e) => frame >= e.at - t.f(4)).length - 1);
  const swap = springStep((frame - (events[cur]?.at ?? 0) + t.f(4)) / fps, t.motion.spring);
  const bigOn = (props.bigLabel ?? true) && events.length > 0;
  const bigIn = progress(frame, sceneIn, t.f(18), 'cubicOut');
  return (
    <SceneShell>
      {bigOn && (
        <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', pointerEvents: 'none' }}>
          <div style={{ fontFamily: `'${t.type.display}'`, fontWeight: 800, fontSize: Math.min(width * 0.36, height * 0.62), lineHeight: 1, letterSpacing: '-0.04em', color: 'transparent', WebkitTextStroke: `${t.u(3)}px ${alpha(t.palette.accent, 0.6)}`, transform: `translateY(${-t.u(60) + (1 - swap) * t.u(120)}px)`, opacity: bigIn * (0.35 + 0.65 * swap) }}>
            {events[cur]?.label}
          </div>
        </AbsoluteFill>
      )}
      {props.kicker && <Kicker text={props.kicker} at={sceneIn} style={{ marginBottom: t.u(16) }} />}
      {props.title && <div style={{ ...headlineStyle(t, 56), ...title }}>{props.title}</div>}
      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', paddingBottom: t.u(40) }}>
        <Timeline events={events} width={width - t.u(t.layout.margin) * 2} height={t.vertical ? height * 0.5 : t.u(520)} start={sceneIn} axisFrames={t.f(24)} />
      </div>
    </SceneShell>
  );
};

export const ComparisonScene: React.FC<SceneProps<{ left: { title: string; items: string[]; tone?: any }; right: { title: string; items: string[]; tone?: any }; title?: string; vsLabel?: string; cue?: string; rightCue?: string }>> = ({ props }) => {
  const t = useTheme();
  const { width, height } = useVideoConfig();
  const { sceneIn, at } = useSceneTiming();
  const title = useEnter(sceneIn, { y: 24 });
  return (
    <SceneShell>
      {props.title && <div style={{ ...headlineStyle(t, 56), textAlign: 'center', marginBottom: t.u(30), ...title }}>{props.title}</div>}
      <Comparison left={props.left} right={props.right} width={width - t.u(t.layout.margin) * 2} height={height * 0.6} start={at(props.cue, sceneIn)} rightStart={props.rightCue ? at(props.rightCue, sceneIn + t.f(20)) : undefined} vsLabel={props.vsLabel} />
    </SceneShell>
  );
};

export const ListScene: React.FC<SceneProps<{ title?: string; kicker?: string; items: Array<{ text: string; icon?: string; cue?: string; detail?: string }>; layout?: 'list' | 'grid'; check?: boolean }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { sceneIn, sceneOut, at } = useSceneTiming();
  const n = props.items.length;
  const span = Math.max(t.f(20), sceneOut - sceneIn - t.f(30));
  const cues = props.items.map((it, i) => at(it.cue ?? it.text.split(' ')[0], sceneIn + t.f(10) + (i * span) / n));
  const grid = (props.layout ?? (n >= 4 && !t.vertical ? 'grid' : 'list')) === 'grid';
  const title = useEnter(sceneIn, { y: 24 });
  const activeIdx = cues.filter((c) => frame >= c).length - 1;
  const big = grid && n <= 3;
  return (
    <SceneShell>
      {props.kicker && <Kicker text={props.kicker} at={sceneIn} style={{ marginBottom: t.u(16) }} />}
      {props.title && <div style={{ ...headlineStyle(t, big ? 72 : 60), marginBottom: t.u(50), ...title }}>{props.title}</div>}
      <div style={{ display: 'grid', gridTemplateColumns: grid ? `repeat(${big ? n : Math.min(3, Math.ceil(n / 2))}, 1fr)` : '1fr', gap: t.u(grid ? 36 : 26) }}>
        {props.items.map((it, i) => {
          const pre = springStep((frame - sceneIn - t.f(4) - i * t.f(3)) / fps, t.motion.spring); // structure preview
          const lit = frame >= cues[i] - t.f(2);
          const p = lit ? 1 : pre;
          const isActive = i === activeIdx;
          return (
            <div key={i} style={{ display: 'flex', alignItems: grid ? 'flex-start' : 'center', flexDirection: grid ? 'column' : 'row', gap: t.u(24), padding: grid ? t.u(big ? 54 : 34) : `${t.u(18)}px 0`, minHeight: big ? t.u(380) : undefined, justifyContent: big ? 'space-between' : undefined, borderRadius: t.layout.radius, background: grid ? t.palette.surface : undefined, borderBottom: grid ? undefined : `1.5px solid ${alpha(t.palette.ink, 0.1)}`,
              opacity: clamp(pre * 2) * (lit ? (activeIdx > i && !grid ? 0.55 : 1) : 0.28), transform: `translateY(${(1 - p) * 40}px) scale(${lit ? 1 + 0.02 * Math.max(0, 1 - (frame - cues[i]) / t.f(10)) : 0.98})`, boxShadow: grid && isActive ? `0 0 0 2px ${t.palette.accent}` : undefined }}>
              {props.check ? (
                <span style={{ flex: 'none', width: t.u(54), height: t.u(54), borderRadius: t.u(14), border: `3px solid ${lit ? t.palette.positive : alpha(t.palette.ink, 0.25)}`, background: lit ? t.palette.positive : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{lit && <DrawIcon name="Check" size={t.u(36)} color="#fff" start={cues[i]} duration={t.f(10)} strokeWidth={3.2} />}</span>
              ) : it.icon ? <DrawIcon name={it.icon} size={t.u(big ? 110 : grid ? 64 : 52)} color={t.palette.accent} start={cues[i]} /> : <span style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(28), color: t.palette.accent, fontWeight: 600 }}>{String(i + 1).padStart(2, '0')}</span>}
              <div>
                <div style={{ ...headlineStyle(t, big ? 54 : grid ? 38 : 46) }}>{it.text}</div>
                {it.detail && <div style={{ ...bodyStyle(t, 26), marginTop: t.u(8) }}>{it.detail}</div>}
              </div>
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
};

export const BeforeAfterScene: React.FC<SceneProps<{ title?: string; before: { label: string; caption: string; icon?: string }; after: { label: string; caption: string; icon?: string }; cue?: string }>> = ({ props }) => {
  const t = useTheme();
  const { width, height } = useVideoConfig();
  const { sceneIn, at } = useSceneTiming();
  const W = width - t.u(t.layout.margin) * 2, H = height * 0.62;
  const panel = (side: { caption: string; icon?: string }, tone: 'muted' | 'accent') => (
    <AbsoluteFill style={{ background: tone === 'accent' ? t.palette.surface2 : t.palette.surface, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: t.u(30) }}>
      {side.icon && <DrawIcon name={side.icon} size={t.u(160)} color={tone === 'accent' ? t.palette.accent : t.palette.muted} mode="none" />}
      <div style={{ ...displayStyle(t, 64), color: tone === 'accent' ? t.palette.ink : t.palette.muted, textAlign: 'center', maxWidth: W * 0.7 }}>{side.caption}</div>
    </AbsoluteFill>
  );
  const title = useEnter(sceneIn, { y: 20 });
  return (
    <SceneShell>
      {props.title && <div style={{ ...headlineStyle(t, 56), marginBottom: t.u(30), ...title }}>{props.title}</div>}
      <BeforeAfter width={W} height={H} start={at(props.cue, sceneIn + t.f(24))} duration={t.f(40)} before={panel(props.before, 'muted')} after={panel(props.after, 'accent')} labels={[props.before.label, props.after.label]} />
    </SceneShell>
  );
};
