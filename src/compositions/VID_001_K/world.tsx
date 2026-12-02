/** VID_001_K'ya özel izometrik dünya: "Unutulmuş hazine" şehri (dış çizgi siyah, içi gölgeli/gerçekçi tonlar). Yalnızca bu videoda kullanılır. */
import React from 'react';

export const INK = '#0B0D12';
const U = 1; const OX = 540, OY = 470;
/** izometrik izdüşüm: x sağ-aşağı, y sol-aşağı, z yukarı */
export const P = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * 0.866 * U, OY + (x + y) * 0.5 * U - z * U];
const pts = (a: Array<[number, number]>) => a.map((p) => p.join(',')).join(' ');
const shade = (hex: string, k: number) => { const n = parseInt(hex.slice(1), 16); const f = (c: number) => Math.max(0, Math.min(255, Math.round(c * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };

/** kutu: üst açık ton, ön orta, yan koyu; siyah kontur */
export const Box: React.FC<{ x: number; y: number; z?: number; w: number; d: number; h: number; c: string; sw?: number; win?: boolean }> = ({ x, y, z = 0, w, d, h, c, sw = 3, win }) => {
  const top = [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const front = [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const side = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)];
  const wins: React.ReactNode[] = [];
  if (win) for (let zz = z + 14; zz < z + h - 14; zz += 22) for (let xx = x + 8; xx < x + w - 10; xx += 16) wins.push(<polygon key={`${xx}-${zz}`} points={pts([P(xx, y + d, zz), P(xx + 8, y + d, zz), P(xx + 8, y + d, zz + 10), P(xx, y + d, zz + 10)])} fill="#3B4766" opacity={0.75} />);
  return <g stroke={INK} strokeWidth={sw} strokeLinejoin="round"><polygon points={pts(front)} fill={shade(c, 0.92)} /><polygon points={pts(side)} fill={shade(c, 0.72)} /><polygon points={pts(top)} fill={shade(c, 1.08)} />{wins}</g>;
};
/** piramit çatı */
export const Roof: React.FC<{ x: number; y: number; z: number; w: number; d: number; h: number; c?: string }> = ({ x, y, z, w, d, h, c = '#E8673C' }) => {
  const apex = P(x + w / 2, y + d / 2, z + h);
  return <g stroke={INK} strokeWidth={3} strokeLinejoin="round"><polygon points={pts([P(x, y + d, z), P(x + w, y + d, z), apex])} fill={shade(c, 0.95)} /><polygon points={pts([P(x + w, y, z), P(x + w, y + d, z), apex])} fill={shade(c, 0.75)} /></g>;
};
export const Tree: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => { const [a, b] = P(x, y, 0); const sway = Math.sin(t / 20 + x) * 2;
  return <g><rect x={a - 3} y={b - 18} width={6} height={18} fill="#7A5230" stroke={INK} strokeWidth={2} /><circle cx={a + sway} cy={b - 30} r={17} fill="#5FAE57" stroke={INK} strokeWidth={3} /><circle cx={a + sway - 5} cy={b - 35} r={6} fill="#7CC873" /></g>; };
/** zemin elması + yollar */
export const Ground: React.FC = () => <g>
  <polygon points={pts([P(-320, -320), P(320, -320), P(320, 320), P(-320, 320)])} fill="#D7ECCB" stroke={INK} strokeWidth={4} />
  <polygon points={pts([P(-320, -24), P(320, -24), P(320, 24), P(-320, 24)])} fill="#E7E9EE" />
  <polygon points={pts([P(-24, -320), P(24, -320), P(24, 320), P(-24, 320)])} fill="#E7E9EE" />
  {[-260, -180, -100, 100, 180, 260].map((k) => <line key={k} x1={P(k, 0)[0]} y1={P(k, 0)[1]} x2={P(k + 30, 0)[0]} y2={P(k + 30, 0)[1]} stroke="#fff" strokeWidth={4} />)}
</g>;
/** jeton (yan dönüşlü) */
export const Coin: React.FC<{ x: number; y: number; r?: number; t: number; o?: number }> = ({ x, y, r = 13, t, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}><ellipse rx={r * (0.35 + 0.65 * Math.abs(Math.cos(t / 6 + x)))} ry={r} fill="#FFC93C" stroke={INK} strokeWidth={3} /><ellipse rx={r * 0.25 * Math.abs(Math.cos(t / 6 + x))} ry={r * 0.55} fill="#FFE38A" /></g>
);
/** kasa binası (sütunlu devlet binası) + ön yüzde altın kasa kapısı; `shut` 0→1 kapı kapanır */
export const Vault: React.FC<{ t: number; shut: number; glow: number }> = ({ t, shut, glow }) => {
  const [dx, dy] = P(30, 110, 34);
  return <g>
    <Box x={-60} y={-60} w={180} d={170} h={14} c="#C9CDD8" />
    <Box x={-50} y={-50} z={14} w={160} d={150} h={86} c="#F1EEE6" />
    {[-36, 0, 36, 72, 98].map((xx) => <Box key={xx} x={xx} y={100} z={14} w={8} d={8} h={86} c="#FFFFFF" sw={2} />)}
    <Box x={-60} y={-60} z={100} w={180} d={170} h={14} c="#3A4560" />
    <g stroke={INK} strokeWidth={3}><polygon points={pts([P(-60, 110, 114), P(120, 110, 114), P(30, 110, 156)])} fill="#F1EEE6" /><polygon points={pts([P(120, -60, 114), P(120, 110, 114), P(30, 110, 156), P(30, -60, 156)])} fill="#C7C2B6" /></g>
    {glow > 0 && <ellipse cx={dx} cy={dy} rx={70 * glow} ry={56 * glow} fill="#FFD84D" opacity={0.35 + 0.15 * Math.sin(t / 5)} />}
    <ellipse cx={dx} cy={dy} rx={30} ry={34} fill="#E0A21C" stroke={INK} strokeWidth={4} />
    <g transform={`translate(${dx} ${dy}) rotate(${t * 2 + shut * 180})`}>{[0, 60, 120].map((a) => <line key={a} x1={-18} y1={0} x2={18} y2={0} stroke={INK} strokeWidth={4} transform={`rotate(${a})`} />)}<circle r={6} fill={INK} /></g>
    {shut > 0 && <g opacity={shut} stroke="#5B6270" strokeWidth={10} strokeDasharray="14 6" strokeLinecap="round"><line x1={dx - 70} y1={dy - 60} x2={dx + 70} y2={dy + 60} /><line x1={dx + 70} y1={dy - 60} x2={dx - 70} y2={dy + 60} /></g>}
  </g>;
};
/** boru: noktalar listesi; içinden akan jetonlar (p 0..1 açık) */
export const Pipe: React.FC<{ path: Array<[number, number]>; t: number; on: number; color: string; label: string; flow: boolean }> = ({ path, t, on, color, label, flow }) => {
  const seg = path.map((p, i) => (i ? Math.hypot(p[0] - path[i - 1][0], p[1] - path[i - 1][1]) : 0)); const L = seg.reduce((a, b) => a + b, 0);
  const at = (u: number): [number, number] => { let d = u * L; for (let i = 1; i < path.length; i++) { if (d <= seg[i]) { const k = d / seg[i]; return [path[i - 1][0] + (path[i][0] - path[i - 1][0]) * k, path[i - 1][1] + (path[i][1] - path[i - 1][1]) * k]; } d -= seg[i]; } return path[path.length - 1]; };
  const d = 'M' + path.map((p) => p.join(' ')).join(' L');
  const vis = Math.min(1, on);
  return <g opacity={vis}>
    <path d={d} fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - vis)} />
    <path d={d} fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - vis)} />
    {flow && vis >= 1 && [0, 1, 2, 3].map((i) => { const u = (((t / 40 + i / 4) % 1) + 1) % 1; const [x, y] = at(u); return <Coin key={i} x={x} y={y - 2} r={10} t={t + i * 7} />; })}
    {vis >= 1 && (() => { const [x, y] = path[0]; return <g transform={`translate(${x} ${y - 46})`}><rect x={-80} y={-26} width={160} height={50} rx={14} fill={color} stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize={26} fill="#fff">{label}</text></g>; })()}
  </g>;
};
