/** World map (Natural Earth 110m via world-atlas, ISC/public domain) with highlights, pins and arcs. */
import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { geoEqualEarth, geoOrthographic, geoPath, geoGraticule10, geoInterpolate } from 'd3-geo';
import { feature } from 'topojson-client';
import world from 'world-atlas/countries-110m.json';
import { progress } from '../../core/timing';
import { springStep } from '../../core/springs';
import { useTheme } from '../../design/theme';
import { alpha } from '../../design/palettes';

const countries = (feature(world as any, (world as any).objects.countries) as any).features as any[];

export const WorldMap: React.FC<{
  width: number; height: number; projection?: 'flat' | 'globe';
  highlight?: Array<{ name: string; color?: string; at?: number }>;
  pins?: Array<{ lon: number; lat: number; label?: string; at?: number }>;
  arcs?: Array<{ from: [number, number]; to: [number, number]; at?: number; duration?: number }>;
  rotate?: [number, number]; spin?: number; start?: number; focus?: { lon: number; lat: number; scale: number; at: number; duration?: number };
}> = ({ width, height, projection = 'flat', highlight = [], pins = [], arcs = [], rotate = [-20, -20], spin = 0, start = 0, focus }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const proj = useMemo(() => (projection === 'globe' ? geoOrthographic().clipAngle(90) : geoEqualEarth()), [projection]);
  proj.fitSize([width, height], { type: 'Sphere' } as any);
  if (projection === 'globe') proj.rotate([rotate[0] + (frame / fps) * spin, rotate[1]]);
  if (focus) {
    const p = progress(frame, focus.at, focus.duration ?? 40, 'cubicInOut');
    const base = proj.scale();
    proj.scale(base * (1 + (focus.scale - 1) * p));
    if (projection === 'globe') proj.rotate([rotate[0] + (-focus.lon - rotate[0]) * p, rotate[1] + (-focus.lat - rotate[1]) * p]);
    else { const c = proj([focus.lon, focus.lat])!; proj.translate([width / 2 + (proj.translate()[0] - c[0]) * p, height / 2 + (proj.translate()[1] - c[1]) * p]); }
  }
  const path = geoPath(proj);
  const draw = progress(frame, start, 30, 'cubicOut');
  return (
    <svg width={width} height={height}>
      {projection === 'globe' && <path d={path({ type: 'Sphere' } as any)!} fill={alpha(t.palette.accent2, 0.06)} stroke={alpha(t.palette.ink, 0.2)} />}
      <path d={path(geoGraticule10())!} fill="none" stroke={t.palette.grid} strokeWidth={0.8} opacity={draw} />
      {countries.map((c, i) => {
        const h = highlight.find((x) => x.name === c.properties.name);
        const hp = h ? progress(frame, h.at ?? start, 18, 'cubicOut') : 0;
        return <path key={i} d={path(c)!} fill={h && hp > 0 ? (h.color ?? t.palette.accent) : alpha(t.palette.ink, 0.12)} fillOpacity={h ? 0.25 + 0.75 * hp : draw} stroke={alpha(t.palette.bg, 0.8)} strokeWidth={0.6} />;
      })}
      {arcs.map((a, i) => {
        const p = progress(frame, a.at ?? start, a.duration ?? 40, 'cubicInOut');
        const interp = geoInterpolate(a.from, a.to);
        const coords = Array.from({ length: 41 }, (_, k) => interp((k / 40) * p));
        const d = path({ type: 'LineString', coordinates: coords } as any);
        return d ? <path key={i} d={d} fill="none" stroke={t.palette.accent} strokeWidth={3} strokeLinecap="round" /> : null;
      })}
      {pins.map((pn, i) => {
        const xy = proj([pn.lon, pn.lat]);
        if (!xy) return null;
        const p = springStep((frame - (pn.at ?? start)) / fps, t.motion.spring);
        return (
          <g key={i} transform={`translate(${xy[0]},${xy[1]}) scale(${p})`}>
            <circle r={14} fill={alpha(t.palette.accent, 0.25)} /><circle r={6} fill={t.palette.accent} />
            {pn.label && <text x={18} y={6} fontSize={t.u(24)} fill={t.palette.ink} fontFamily={`'${t.type.body}'`} fontWeight={600}>{pn.label}</text>}
          </g>
        );
      })}
    </svg>
  );
};
