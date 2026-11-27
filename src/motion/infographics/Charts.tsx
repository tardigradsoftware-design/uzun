/**
 * Animated charts built on d3 scales/shapes, rendered as SVG.
 * Rules: build in reading order, label directly (no legends when avoidable), one highlighted series.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { scaleBand, scaleLinear } from 'd3-scale';
import { arc as d3arc, line as d3line, area as d3area, curveMonotoneX, pie as d3pie } from 'd3-shape';
import { evolvePath } from '@remotion/paths';
import { progress } from '../../core/timing';
import { springStep } from '../../core/springs';
import { useTheme } from '../../design/theme';
import { formatNumber } from './Numbers';
import { alpha } from '../../design/palettes';

export type Datum = { label: string; value: number; highlight?: boolean; color?: string };

export const BarChart: React.FC<{ data: Datum[]; width: number; height: number; start?: number; stagger?: number; horizontal?: boolean; max?: number; valueSuffix?: string; valuePrefix?: string; decimals?: number; showValues?: boolean; fontSize?: number }> = ({
  data, width, height, start = 0, stagger = 4, horizontal = false, max, valueSuffix = '', valuePrefix = '', decimals = 0, showValues = true, fontSize,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const fs = fontSize ?? t.u(26);
  const m = max ?? Math.max(...data.map((d) => d.value)) * 1.08;
  const anyHi = data.some((d) => d.highlight);
  const labelSpace = horizontal ? Math.min(width * 0.32, fs * 9) : fs * 2.4;
  if (horizontal) {
    const y = scaleBand().domain(data.map((d) => d.label)).range([0, height]).padding(0.28);
    const x = scaleLinear().domain([0, m]).range([0, width - labelSpace - fs * 5]);
    return (
      <svg width={width} height={height} style={{ overflow: 'visible' }}>
        {data.map((d, i) => {
          const p = springStep((frame - start - i * stagger) / fps, t.motion.spring);
          const col = d.color ?? (anyHi ? (d.highlight ? t.palette.accent : alpha(t.palette.ink, 0.25)) : t.palette.series[i % t.palette.series.length]);
          const w = Math.max(0, x(d.value) * p);
          return (
            <g key={d.label} transform={`translate(0, ${y(d.label)})`} opacity={Math.min(1, p * 3)}>
              <text x={labelSpace - fs * 0.6} y={y.bandwidth() / 2} dy="0.35em" textAnchor="end" fontSize={fs} fill={t.palette.ink} fontFamily={`'${t.type.body}'`}>{d.label}</text>
              <rect x={labelSpace} y={0} width={w} height={y.bandwidth()} rx={Math.min(t.layout.radius / 2, y.bandwidth() / 2)} fill={col} />
              {showValues && <text x={labelSpace + w + fs * 0.5} y={y.bandwidth() / 2} dy="0.35em" fontSize={fs} fontWeight={600} fill={t.palette.ink} fontFamily={`'${t.type.mono}'`}>{valuePrefix}{formatNumber(d.value * p, { decimals })}{valueSuffix}</text>}
            </g>
          );
        })}
      </svg>
    );
  }
  const x = scaleBand().domain(data.map((d) => d.label)).range([0, width]).padding(0.3);
  const yS = scaleLinear().domain([0, m]).range([0, height - labelSpace - fs * 1.6]);
  return (
    <svg width={width} height={height} style={{ overflow: 'visible' }}>
      <line x1={0} x2={width} y1={height - labelSpace} y2={height - labelSpace} stroke={t.palette.faint} strokeWidth={2} />
      {data.map((d, i) => {
        const p = springStep((frame - start - i * stagger) / fps, t.motion.spring);
        const col = d.color ?? (anyHi ? (d.highlight ? t.palette.accent : alpha(t.palette.ink, 0.25)) : t.palette.series[i % t.palette.series.length]);
        const h = Math.max(0, yS(d.value) * p);
        const bx = x(d.label)!;
        return (
          <g key={d.label}>
            <rect x={bx} y={height - labelSpace - h} width={x.bandwidth()} height={h} rx={Math.min(6, x.bandwidth() / 4)} fill={col} />
            {showValues && <text x={bx + x.bandwidth() / 2} y={height - labelSpace - h - fs * 0.5} textAnchor="middle" fontSize={fs} fontWeight={600} fill={t.palette.ink} opacity={Math.min(1, p * 2)} fontFamily={`'${t.type.mono}'`}>{valuePrefix}{formatNumber(d.value * p, { decimals })}{valueSuffix}</text>}
            <text x={bx + x.bandwidth() / 2} y={height - labelSpace + fs * 1.3} textAnchor="middle" fontSize={fs * 0.9} fill={t.palette.muted} fontFamily={`'${t.type.body}'`}>{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
};

export const LineChart: React.FC<{ series: Array<{ name: string; points: number[]; color?: string; highlight?: boolean }>; labels?: string[]; width: number; height: number; start?: number; duration?: number; area?: boolean; min?: number; max?: number; endLabels?: boolean; valueSuffix?: string }> = ({
  series, labels, width, height, start = 0, duration = 60, area = true, min, max, endLabels = true, valueSuffix = '',
}) => {
  const frame = useCurrentFrame();
  const t = useTheme();
  const n = Math.max(...series.map((s) => s.points.length));
  const all = series.flatMap((s) => s.points);
  const pad = t.u(60);
  const x = scaleLinear().domain([0, n - 1]).range([pad, width - pad * 2.4]);
  const y = scaleLinear().domain([min ?? Math.min(0, ...all), max ?? Math.max(...all) * 1.1]).range([height - pad, pad * 0.5]);
  const p = progress(frame, start, duration, 'cubicInOut');
  const fs = t.u(22);
  return (
    <svg width={width} height={height} style={{ overflow: 'visible' }}>
      {y.ticks(4).map((tk) => (
        <g key={tk} opacity={progress(frame, start - 10, 15)}>
          <line x1={pad} x2={width - pad * 2.4} y1={y(tk)} y2={y(tk)} stroke={t.palette.grid} strokeWidth={1.5} />
          <text x={pad - 12} y={y(tk)} dy="0.35em" textAnchor="end" fontSize={fs} fill={t.palette.muted} fontFamily={`'${t.type.mono}'`}>{formatNumber(tk)}</text>
        </g>
      ))}
      {labels?.map((l, i) => <text key={l + i} x={x(i)} y={height - pad + fs * 1.6} textAnchor="middle" fontSize={fs} fill={t.palette.muted} fontFamily={`'${t.type.body}'`} opacity={progress(frame, start - 10, 15)}>{l}</text>)}
      {series.map((s, si) => {
        const col = s.color ?? (s.highlight || series.length === 1 ? t.palette.accent : t.palette.series[(si + 1) % t.palette.series.length]);
        const pts = s.points.map((v, i) => [x(i), y(v)] as [number, number]);
        const d = d3line().curve(curveMonotoneX)(pts)!;
        const ev = evolvePath(Math.max(0.0001, p), d);
        const ad = d3area().curve(curveMonotoneX).y0(y(y.domain()[0]))(pts)!;
        const headIdx = Math.min(pts.length - 1, Math.floor(p * (pts.length - 1)));
        const last = pts[pts.length - 1];
        return (
          <g key={s.name}>
            {area && <path d={ad} fill={alpha(col, 0.14)} clipPath={undefined} style={{ clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }} />}
            <path d={d} fill="none" stroke={col} strokeWidth={t.u(5)} strokeLinecap="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />
            {p > 0.02 && p < 1 && <circle cx={pts[headIdx][0]} cy={pts[headIdx][1]} r={t.u(8)} fill={col} />}
            {endLabels && p >= 1 && <text x={last[0] + 16} y={last[1]} dy="0.35em" fontSize={fs * 1.1} fontWeight={700} fill={col} fontFamily={`'${t.type.headline}'`}>{s.name} {formatNumber(s.points[s.points.length - 1])}{valueSuffix}</text>}
          </g>
        );
      })}
    </svg>
  );
};

export const DonutChart: React.FC<{ data: Datum[]; size: number; thickness?: number; start?: number; duration?: number; centerLabel?: React.ReactNode }> = ({ data, size, thickness, start = 0, duration = 45, centerLabel }) => {
  const frame = useCurrentFrame();
  const t = useTheme();
  const p = progress(frame, start, duration, 'cubicInOut');
  const R = size / 2;
  const th = thickness ?? size * 0.14;
  const arcs = d3pie<Datum>().value((d) => d.value).sort(null).endAngle(Math.PI * 2 * p)(data);
  const a = d3arc<any>().innerRadius(R - th).outerRadius(R).cornerRadius(th / 6).padAngle(0.012);
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size}><g transform={`translate(${R},${R})`}>
        <circle r={R - th / 2} fill="none" stroke={t.palette.faint} strokeWidth={th} opacity={0.35} />
        {arcs.map((ar, i) => <path key={i} d={a(ar)!} fill={data[i].color ?? (data[i].highlight ? t.palette.accent : t.palette.series[i % t.palette.series.length])} />)}
      </g></svg>
      {centerLabel && <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>{centerLabel}</div>}
    </div>
  );
};

export const ProgressBar: React.FC<{ value: number; width: number; height?: number; start?: number; duration?: number; color?: string; track?: string; label?: string; showValue?: boolean }> = ({ value, width, height = 18, start = 0, duration = 40, color, track, label, showValue = true }) => {
  const frame = useCurrentFrame();
  const t = useTheme();
  const p = progress(frame, start, duration, 'expoOut');
  const fs = t.u(28);
  return (
    <div style={{ width, fontFamily: `'${t.type.body}'`, color: t.palette.ink }}>
      {(label || showValue) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: fs, marginBottom: fs * 0.4 }}>
          <span>{label}</span>{showValue && <span style={{ fontFamily: `'${t.type.mono}'`, fontWeight: 600 }}>%{formatNumber(value * p * 100)}</span>}
        </div>
      )}
      <div style={{ width, height, borderRadius: height, background: track ?? alpha(t.palette.ink, 0.1), overflow: 'hidden' }}>
        <div style={{ width: `${value * p * 100}%`, height: '100%', borderRadius: height, background: color ?? t.palette.accent }} />
      </div>
    </div>
  );
};

/** Pictogram / unit chart: N of M icons lit (e.g. "7 of 10 people"). */
export const UnitChart: React.FC<{ total: number; active: number; cols: number; cell: number; start?: number; stagger?: number; activateAt?: number; render?: (on: boolean, i: number) => React.ReactNode }> = ({ total, active, cols, cell, start = 0, stagger = 1.5, activateAt, render }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap: cell * 0.25 }}>
      {Array.from({ length: total }, (_, i) => {
        const p = springStep((frame - start - i * stagger) / fps, t.motion.spring);
        const on = i < active && frame >= (activateAt ?? start + total * stagger * 0.6) + i * 0.5;
        return (
          <div key={i} style={{ width: cell, height: cell, transform: `scale(${p})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {render ? render(on, i) : <div style={{ width: '80%', height: '80%', borderRadius: '50%', background: on ? t.palette.accent : alpha(t.palette.ink, 0.15) }} />}
          </div>
        );
      })}
    </div>
  );
};
