/**
 * Abstract visual metaphors for concepts that have no literal image.
 * kind: growth | network | convergence | orbit | layers | pathway | ripple | gears | fragments | balance
 */
import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell, Kicker, displayStyle, bodyStyle, useEnter } from './common';
import { useTheme } from '../design/theme';
import { useSceneTiming } from '../engine/wordContext';
import { ParticleField } from '../motion/graphics/ParticleField';
import { PulseRings, Orbit } from '../motion/graphics/Geometry';
import { DrawPath } from '../motion/graphics/LineDraw';
import { IsoBlock, Gear } from '../motion/svg/Illustrations';
import { Stage3D, Plane3D } from '../motion/camera/Dolly3D';
import { springStep } from '../core/springs';
import { progress, clamp } from '../core/timing';
import { rng } from '../core/random';
import { alpha } from '../design/palettes';

export type MetaphorKind = 'growth' | 'network' | 'convergence' | 'orbit' | 'layers' | 'pathway' | 'ripple' | 'gears' | 'fragments' | 'balance';

export const MetaphorScene: React.FC<SceneProps<{ kind: MetaphorKind; title?: string; caption?: string; kicker?: string; labels?: string[]; cue?: string; textSide?: 'left' | 'bottom' | 'none' }>> = ({ props }) => {
  const t = useTheme();
  const { width, height } = useVideoConfig();
  const { sceneIn, at } = useSceneTiming();
  const cue = at(props.cue, sceneIn + t.f(6));
  const side = props.textSide ?? (t.vertical ? 'bottom' : 'left');
  const title = useEnter(sceneIn + t.f(4), { y: 30, blur: 8 });
  const cap = useEnter(sceneIn + t.f(16), { y: 16 });
  const visW = side === 'left' ? width * 0.58 : width;
  const visX = side === 'left' ? width * 0.42 : 0;
  return (
    <SceneShell>
      <AbsoluteFill style={{ left: visX, width: visW }}>
        <Visual kind={props.kind} w={visW} h={height} cue={cue} labels={props.labels ?? []} />
      </AbsoluteFill>
      {side !== 'none' && (props.title || props.caption) && (
        <div style={{ position: 'absolute', left: t.u(t.layout.margin), ...(side === 'left' ? { top: '50%', transform: 'translateY(-50%)', width: width * 0.36 } : t.vertical ? { top: t.u(t.layout.margin * 1.6), right: t.u(t.layout.margin) } : { bottom: t.u(t.layout.margin * 1.4), right: t.u(t.layout.margin) }) }}>
          {props.kicker && <Kicker text={props.kicker} at={sceneIn} style={{ marginBottom: t.u(20) }} />}
          {props.title && <div style={{ ...displayStyle(t, 84), ...title }}>{props.title}</div>}
          {props.caption && <div style={{ ...bodyStyle(t, 32), marginTop: t.u(24), ...cap }}>{props.caption}</div>}
        </div>
      )}
    </SceneShell>
  );
};

const Visual: React.FC<{ kind: MetaphorKind; w: number; h: number; cue: number; labels: string[] }> = ({ kind, w, h, cue, labels }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const cx = w / 2, cy = h / 2;
  const nodes = useMemo(() => { const r = rng(42); return Array.from({ length: 14 }, (_, i) => ({ x: cx + (r() - 0.5) * w * 0.75, y: cy + (r() - 0.5) * h * 0.7, i })); }, [w, h]);
  switch (kind) {
    case 'growth': {
      const cols = 6;
      return (
        <svg width={w} height={h}>
          {Array.from({ length: cols }, (_, i) => (
            <IsoBlock key={i} x={cx - t.u(260) + i * t.u(95)} y={cy + t.u(200) - i * t.u(30)} w={t.u(70)} d={t.u(70)} h={t.u(60 + i * i * 22)} color={i === cols - 1 ? t.palette.accent : t.palette.series[(i + 1) % t.palette.series.length]} at={cue + i * t.f(5)} />
          ))}
          <DrawPath d={`M ${cx - t.u(300)} ${cy + t.u(120)} C ${cx - t.u(100)} ${cy + t.u(80)}, ${cx + t.u(80)} ${cy - t.u(60)}, ${cx + t.u(300)} ${cy - t.u(330)}`} stroke={t.palette.accent} strokeWidth={t.u(5)} start={cue + t.f(20)} duration={t.f(40)} head />
        </svg>
      );
    }
    case 'network': {
      const p = progress(frame, cue, t.f(50), 'cubicOut');
      const links: Array<[number, number]> = [];
      nodes.forEach((a, i) => nodes.forEach((b, j) => { if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < w * 0.28) links.push([i, j]); }));
      return (
        <svg width={w} height={h}>
          {links.map(([i, j], k) => { const lp = clamp(p * links.length / 6 - k / 6); const a = nodes[i], b = nodes[j]; return <line key={k} x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * lp} y2={a.y + (b.y - a.y) * lp} stroke={alpha(t.palette.ink, 0.28)} strokeWidth={2} />; })}
          {nodes.map((n, i) => { const s = springStep((frame - cue - i * 2) / fps, t.motion.spring); const hub = i % 5 === 0; return <circle key={i} cx={n.x} cy={n.y} r={(hub ? t.u(18) : t.u(9)) * s} fill={hub ? t.palette.accent : t.palette.ink} />; })}
          {labels.slice(0, 4).map((l, i) => { const n = nodes[i * 5 % nodes.length]; return <text key={l} x={n.x + t.u(26)} y={n.y + t.u(8)} fontSize={t.u(26)} fill={t.palette.ink} fontFamily={`'${t.type.body}'`} opacity={progress(frame, cue + t.f(20) + i * t.f(6), t.f(10))}>{l}</text>; })}
        </svg>
      );
    }
    case 'convergence':
      return (
        <AbsoluteFill>
          <ParticleField mode="converge" count={700} colors={[t.palette.accent, t.palette.ink, t.palette.accent2]} t={progress(frame, cue, t.f(60), 'linear')} focus={[0.5, 0.5]} size={[1, 3]} />
          <svg width={w} height={h}><PulseRings cx={cx} cy={cy} start={cue + t.f(50)} maxR={t.u(300)} /></svg>
        </AbsoluteFill>
      );
    case 'orbit':
      return (
        <AbsoluteFill>
          <div style={{ position: 'absolute', left: cx, top: cy, transform: `translate(-50%,-50%) scale(${springStep((frame - cue) / fps, t.motion.spring)})`, width: t.u(180), height: t.u(180), borderRadius: '50%', background: t.palette.accent, boxShadow: `0 0 ${t.u(80)}px ${alpha(t.palette.accent, 0.6)}` }} />
          <Orbit cx={cx} cy={cy} rx={w * 0.32} ry={h * 0.22} speed={0.06} items={(labels.length ? labels : ['•', '•', '•', '•', '•']).map((l, i) => (
            <div key={i} style={{ padding: `${t.u(12)}px ${t.u(24)}px`, borderRadius: 999, background: t.palette.surface, border: `1.5px solid ${alpha(t.palette.ink, 0.15)}`, fontFamily: `'${t.type.headline}'`, fontSize: t.u(30), color: t.palette.ink, whiteSpace: 'nowrap', opacity: progress(frame, cue + t.f(10) + i * t.f(5), t.f(10)) }}>{l}</div>
          ))} />
        </AbsoluteFill>
      );
    case 'layers':
      return (
        <Stage3D perspective={1600} orbitY={[[cue, cue + t.f(120)], [-28, -12]]} orbitX={[[cue, cue + t.f(120)], [52, 46]]}>
          {(labels.length ? labels : ['', '', '', '']).map((l, i, arr) => {
            const s = springStep((frame - cue - i * t.f(6)) / fps, t.motion.spring);
            return (
              <Plane3D key={i} z={(i - arr.length / 2) * t.u(110) * s}>
                <div style={{ width: t.u(560), height: t.u(380), borderRadius: t.u(26), background: i === arr.length - 1 ? alpha(t.palette.accent, 0.9) : alpha(t.palette.surface2, 0.85), border: `2px solid ${alpha(t.palette.ink, 0.2)}`, display: 'flex', alignItems: 'flex-end', padding: t.u(24), fontFamily: `'${t.type.mono}'`, fontSize: t.u(28), color: i === arr.length - 1 ? t.palette.bg : t.palette.ink, opacity: clamp(s * 2), boxShadow: `0 ${t.u(30)}px ${t.u(60)}px ${alpha('#000', 0.3)}` }}>{l}</div>
              </Plane3D>
            );
          })}
        </Stage3D>
      );
    case 'pathway': {
      const d = `M ${w * 0.08} ${h * 0.75} C ${w * 0.3} ${h * 0.75}, ${w * 0.3} ${h * 0.3}, ${w * 0.5} ${h * 0.45} S ${w * 0.75} ${h * 0.7}, ${w * 0.9} ${h * 0.25}`;
      return (
        <svg width={w} height={h}>
          <path d={d} fill="none" stroke={alpha(t.palette.ink, 0.12)} strokeWidth={t.u(18)} strokeLinecap="round" />
          <DrawPath d={d} stroke={t.palette.accent} strokeWidth={t.u(6)} start={cue} duration={t.f(70)} head />
          {[0.08, 0.5, 0.9].map((fx, i) => <circle key={i} cx={w * fx} cy={[h * 0.75, h * 0.45, h * 0.25][i]} r={t.u(16) * springStep((frame - cue - i * t.f(28)) / fps, t.motion.spring)} fill={t.palette.ink} stroke={t.palette.accent} strokeWidth={4} />)}
          {labels.slice(0, 3).map((l, i) => <text key={l} x={w * [0.08, 0.5, 0.9][i]} y={[h * 0.75, h * 0.45, h * 0.25][i] - t.u(40)} textAnchor="middle" fontSize={t.u(28)} fill={t.palette.ink} fontFamily={`'${t.type.headline}'`} opacity={progress(frame, cue + i * t.f(28), t.f(10))}>{l}</text>)}
        </svg>
      );
    }
    case 'ripple':
      return <svg width={w} height={h}><PulseRings cx={cx} cy={cy} start={cue} count={5} period={t.f(80)} maxR={Math.min(w, h) * 0.55} strokeWidth={3} /><circle cx={cx} cy={cy} r={t.u(16)} fill={t.palette.accent} /></svg>;
    case 'gears':
      return (
        <svg width={w} height={h}>
          <Gear cx={cx - t.u(120)} cy={cy} r={t.u(150)} teeth={12} speed={12} />
          <Gear cx={cx + t.u(118)} cy={cy - t.u(130)} r={t.u(100)} teeth={8} speed={-18} phase={11} color={t.palette.ink} />
          <Gear cx={cx + t.u(150)} cy={cy + t.u(130)} r={t.u(80)} teeth={7} speed={-22} phase={5} color={t.palette.accent2} />
        </svg>
      );
    case 'fragments': {
      const r = rng(7);
      const p = progress(frame, cue, t.f(45), 'expoOut');
      return (
        <svg width={w} height={h}>
          {Array.from({ length: 24 }, (_, i) => { const a = r() * Math.PI * 2, d = (0.2 + r()) * w * 0.35; const x = cx + Math.cos(a) * d * p, y = cy + Math.sin(a) * d * p; const s = t.u(30 + r() * 50); return <rect key={i} x={x - s / 2} y={y - s / 2} width={s} height={s} transform={`rotate(${r() * 180 * p} ${x} ${y})`} fill={i % 4 === 0 ? t.palette.accent : alpha(t.palette.ink, 0.2 + r() * 0.5)} />; })}
        </svg>
      );
    }
    case 'balance': {
      const tilt = Math.sin(Math.min(1, (frame - cue) / t.f(60)) * Math.PI * 1.5) * 12 * Math.exp(-Math.max(0, frame - cue) / t.f(60));
      return (
        <svg width={w} height={h}>
          <g transform={`translate(${cx},${cy})`}>
            <path d={`M 0 ${t.u(40)} L ${-t.u(60)} ${t.u(260)} H ${t.u(60)} Z`} fill={alpha(t.palette.ink, 0.25)} />
            <g transform={`rotate(${tilt})`}>
              <rect x={-t.u(380)} y={-t.u(8)} width={t.u(760)} height={t.u(16)} rx={8} fill={t.palette.ink} />
              <circle cx={-t.u(340)} cy={-t.u(60)} r={t.u(52)} fill={t.palette.accent} />
              <rect x={t.u(290)} y={-t.u(110)} width={t.u(100)} height={t.u(100)} rx={12} fill={t.palette.accent2} />
            </g>
          </g>
          {labels.slice(0, 2).map((l, i) => <text key={l} x={cx + (i ? 1 : -1) * t.u(340)} y={cy - t.u(150)} textAnchor="middle" fontSize={t.u(30)} fill={t.palette.ink} fontFamily={`'${t.type.headline}'`}>{l}</text>)}
        </svg>
      );
    }
  }
};
