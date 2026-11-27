/** Data family: hero statistic, charts. Numbers land on the spoken number. */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell, Kicker, displayStyle, bodyStyle, useEnter, headlineStyle } from './common';
import { useTheme } from '../design/theme';
import { useSceneTiming } from '../engine/wordContext';
import { CountUp, formatNumber, RollingDigits } from '../motion/infographics/Numbers';
import { BarChart, LineChart, DonutChart, UnitChart, ProgressBar } from '../motion/infographics/Charts';
import { Crowd } from '../motion/svg/Illustrations';
import { PulseRings } from '../motion/graphics/Geometry';
import { springStep } from '../core/springs';
import { alpha } from '../design/palettes';
import { clamp } from '../core/timing';

export const StatScene: React.FC<SceneProps<{ value: number; prefix?: string; suffix?: string; decimals?: number; label: string; context?: string; kicker?: string; cue?: string; visual?: 'rings' | 'crowd' | 'units' | 'bar' | 'none'; of?: number; preValue?: string }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const { sceneIn, at } = useSceneTiming();
  const numAt = at(props.cue, sceneIn + t.f(8));
  const label = useEnter(sceneIn + t.f(4), { y: 20 });
  const ctx = useEnter(sceneIn + t.f(12), { y: 16 });
  const visual = props.visual ?? 'rings';
  const pct = props.suffix === '%' || props.prefix === '%' ? props.value / 100 : props.of ? props.value / props.of : null;
  const pop = springStep((frame - numAt) / fps, { stiffness: 200, damping: 18 });
  const pre = props.preValue;
  const preIn = clamp((frame - sceneIn - t.f(4)) / t.f(10));
  const swap = clamp((frame - numAt + 4) / 6);
  const numberEl = (
    <div style={{ position: 'relative' }}>
      {pre && <div style={{ ...displayStyle(t, 260), color: t.palette.ink, lineHeight: 0.9, position: swap > 0 ? 'absolute' : 'relative', inset: 0, opacity: preIn * (1 - swap), transform: `translateY(${-swap * t.u(60)}px)`, filter: `blur(${swap * 10}px)`, whiteSpace: 'nowrap' }}>{pre}</div>}
      {(!pre || swap > 0) && (
        <div style={{ ...displayStyle(t, 260), color: t.palette.accent, lineHeight: 0.9, transform: `scale(${0.9 + 0.1 * pop})`, transformOrigin: 'left bottom', opacity: swap, filter: `blur(${Math.max(0, 1 - (frame - numAt + 4) / 8) * 12}px)` }}>
          {(() => {
            const nt = t.typo.numbers;
            const txt = `${props.prefix ?? ''}${formatNumber(props.value, { decimals: props.decimals })}${props.suffix ?? ''}`;
            if (nt === 'odometer') return <>{props.prefix}<RollingDigits value={formatNumber(props.value, { decimals: props.decimals })} start={numAt} />{props.suffix}</>;
            if (nt === 'slam') return <span style={{ display: 'inline-block', transform: `scale(${1 + Math.max(0, 1 - pop) * 0.6})` }}>{txt}</span>;
            if (nt === 'outline') return <span style={{ color: 'transparent', WebkitTextStroke: `${t.u(4)}px ${t.palette.accent}` }}><CountUp to={props.value} prefix={props.prefix} suffix={props.suffix} decimals={props.decimals} start={numAt} duration={t.f(36)} /></span>;
            if (nt === 'tabular') return <span style={{ fontFamily: `'${t.type.mono}'`, letterSpacing: '-0.04em' }}><CountUp to={props.value} prefix={props.prefix} suffix={props.suffix} decimals={props.decimals} start={numAt} duration={t.f(36)} /></span>;
            return <CountUp to={props.value} prefix={props.prefix} suffix={props.suffix} decimals={props.decimals} start={numAt} duration={t.f(36)} />;
          })()}
        </div>
      )}
    </div>
  );
  return (
    <SceneShell>
      {visual === 'rings' && <AbsoluteFill><svg width="100%" height="100%"><PulseRings cx={width * (t.vertical ? 0.5 : 0.74)} cy={t.vertical ? t.u(1500) : t.u(540)} maxR={t.u(520)} start={numAt} period={t.f(70)} color={alpha(t.palette.accent, 0.5)} /></svg></AbsoluteFill>}
      <div style={{ display: 'flex', flexDirection: t.vertical ? 'column' : 'row', alignItems: t.vertical ? 'flex-start' : 'center', gap: t.u(100) }}>
        <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: t.u(20) }}>
          {props.kicker && <Kicker text={props.kicker} at={sceneIn} />}
          {numberEl}
          <div style={{ ...headlineStyle(t, 50), maxWidth: t.u(900), ...label }}>{props.label}</div>
          {props.context && <div style={{ ...bodyStyle(t, 30), maxWidth: t.u(800), ...ctx }}>{props.context}</div>}
        </div>
        {visual !== 'rings' && visual !== 'none' && (
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            {visual === 'crowd' && <Crowd cols={10} rows={5} width={t.u(760)} height={t.u(520)} highlight={frame >= numAt ? Math.round((pct ?? 0.5) * 50) : 0} at={sceneIn} />}
            {visual === 'units' && <UnitChart total={100} active={Math.round((pct ?? 0.5) * 100)} cols={10} cell={t.u(52)} start={sceneIn} stagger={0.35} activateAt={numAt} />}
            {visual === 'bar' && <ProgressBar value={pct ?? 0.5} width={t.u(760)} height={t.u(28)} start={numAt} label={props.label} />}
          </div>
        )}
      </div>
    </SceneShell>
  );
};

export const ChartScene: React.FC<SceneProps<{ kind: 'bar' | 'barH' | 'line' | 'donut'; title?: string; kicker?: string; data?: Array<{ label: string; value: number; highlight?: boolean }>; series?: Array<{ name: string; points: number[]; highlight?: boolean }>; labels?: string[]; suffix?: string; prefix?: string; note?: string; cue?: string; centerLabel?: string }>> = ({ props }) => {
  const t = useTheme();
  const { width, height } = useVideoConfig();
  const { sceneIn, at } = useSceneTiming();
  const start = at(props.cue, sceneIn + t.f(14));
  const title = useEnter(sceneIn + t.f(2), { y: 24 });
  const note = useEnter(start + t.f(40), { y: 12 });
  const cw = width - t.u(t.layout.margin) * 2;
  const ch = height - t.u(t.layout.margin) * 2 - t.u(220);
  return (
    <SceneShell>
      <div style={{ display: 'flex', flexDirection: 'column', gap: t.u(30), height: '100%' }}>
        {props.kicker && <Kicker text={props.kicker} at={sceneIn} />}
        {props.title && <div style={{ ...headlineStyle(t, 60), ...title }}>{props.title}</div>}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {props.kind === 'bar' && props.data && <BarChart data={props.data} width={cw} height={ch} start={start} valueSuffix={props.suffix} valuePrefix={props.prefix} />}
          {props.kind === 'barH' && props.data && <BarChart horizontal data={props.data} width={cw} height={Math.min(ch, props.data.length * t.u(110))} start={start} valueSuffix={props.suffix} valuePrefix={props.prefix} />}
          {props.kind === 'line' && props.series && <LineChart series={props.series} labels={props.labels} width={cw} height={ch} start={start} duration={t.f(60)} valueSuffix={props.suffix} />}
          {props.kind === 'donut' && props.data && (
            <div style={{ display: 'flex', alignItems: 'center', gap: t.u(100) }}>
              <DonutChart data={props.data} size={Math.min(ch, t.u(620))} start={start} centerLabel={props.centerLabel ? <span style={{ ...displayStyle(t, 90) }}>{props.centerLabel}</span> : undefined} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: t.u(22) }}>
                {props.data.map((d, i) => <Legend key={i} i={i} label={d.label} value={`${props.prefix ?? ''}${formatNumber(d.value)}${props.suffix ?? ''}`} at={start + t.f(8) + i * t.f(5)} highlight={d.highlight} />)}
              </div>
            </div>
          )}
        </div>
        {props.note && <div style={{ ...bodyStyle(t, 24), fontFamily: `'${t.type.mono}'`, ...note }}>{props.note}</div>}
      </div>
    </SceneShell>
  );
};

const Legend: React.FC<{ i: number; label: string; value: string; at: number; highlight?: boolean }> = ({ i, label, value, at, highlight }) => {
  const t = useTheme();
  const e = useEnter(at, { x: 30, y: 0 });
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: t.u(18), ...e }}>
      <span style={{ width: t.u(22), height: t.u(22), borderRadius: 6, background: highlight ? t.palette.accent : t.palette.series[i % t.palette.series.length] }} />
      <span style={{ fontFamily: `'${t.type.body}'`, fontSize: t.u(32), color: t.palette.ink }}>{label}</span>
      <span style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(30), color: t.palette.muted }}>{value}</span>
    </div>
  );
};
