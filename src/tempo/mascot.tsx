/**
 * Kanal maskotu (kullanıcının tasarımı, referans: assets/mascot/reference.png): kepli siyah dolma kalem.
 * Kodla çizilir → göz kırpar, el sallar, gösterir, uyarır. Kullanım yerleri (CLAUDE.md): bölüm geçişi, "dikkat" anı,
 * ara abone çağrısı, yorum çağrısı, kapanış, bitiş ekranı, küçük resim. Ekran/tablo/hassas anlatımlarda YOK.
 */
import React from 'react';
import { useTick } from '../animations/motion';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';

export type Pose = 'idle' | 'wave' | 'point' | 'pointDown' | 'warn';
export type Expr = 'happy' | 'surprised' | 'warn';

const INK = '#151515', INK2 = '#2B2B2B', GOLD = '#E3A928', GOLD2 = '#B87F0E', OUT = '#F4F4F4', GLOVE = '#FFFFFF';
const W = 300, H = 560; // viewBox
const SH_L = [100, 292] as const, SH_R = [200, 292] as const; // omuzlar

/** beyaz eldiven; finger = işaret parmağı yönü (derece, 0 = sağ) */
const Hand: React.FC<{ x: number; y: number; finger?: number }> = ({ x, y, finger }) => (
  <g>
    {finger !== undefined && <rect x={x} y={y - 7} width={30} height={14} rx={7} fill={GLOVE} stroke={INK} strokeWidth={3} transform={`rotate(${finger} ${x} ${y})`} />}
    <circle cx={x} cy={y} r={21} fill={GLOVE} stroke={INK} strokeWidth={3} />
    <path d={`M${x - 9} ${y - 4} q 4 -8 8 0 M${x - 1} ${y - 6} q 4 -8 8 0`} stroke="#C9C9C9" strokeWidth={2.5} fill="none" />
  </g>
);
/** kol: omuzdan ele kavisli çizgi (beyaz dış hat + siyah) */
const Arm: React.FC<{ from: readonly [number, number]; to: [number, number]; bend?: number; finger?: number }> = ({ from, to, bend = 20, finger }) => {
  const mx = (from[0] + to[0]) / 2 + bend, my = (from[1] + to[1]) / 2;
  const d = `M${from[0]} ${from[1]} Q ${mx} ${my} ${to[0]} ${to[1]}`;
  return <g><path d={d} stroke={OUT} strokeWidth={15} fill="none" strokeLinecap="round" /><path d={d} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" /><Hand x={to[0]} y={to[1]} finger={finger} /></g>;
};

export const Mascot: React.FC<{ h?: number; pose?: Pose; expr?: Expr; flip?: boolean; style?: React.CSSProperties }> = ({ h = 400, pose = 'idle', expr = 'happy', flip, style }) => {
  const t = useTick();
  const bob = Math.sin(t / 12) * 5, tilt = Math.sin(t / 22) * 2.5;
  const blink = (t + 60) % 96 < 4 ? 0.12 : 1; // ilk karede (küçük resim) gözler açık
  const wave = Math.sin(t / 3) * 16;
  const brow = expr === 'surprised' ? -10 : 0;
  const look = pose === 'point' ? 5 : pose === 'pointDown' ? 3 : 0, lookY = pose === 'pointDown' ? 5 : 0;
  // kollar
  let left: React.ReactNode, right: React.ReactNode;
  const idleL = <Arm from={SH_L} to={[62, 372]} bend={-18} />, idleR = <Arm from={SH_R} to={[238, 372]} bend={18} />;
  if (pose === 'wave') { left = <g transform={`rotate(${wave} ${SH_L[0]} ${SH_L[1]})`}><Arm from={SH_L} to={[42, 186]} bend={-30} /></g>; right = idleR; }
  else if (pose === 'point') { left = idleL; right = <Arm from={SH_R} to={[284, 270]} bend={0} finger={-8} />; }
  else if (pose === 'pointDown') { left = idleL; right = <Arm from={SH_R} to={[262, 410]} bend={26} finger={60} />; }
  else if (pose === 'warn') { left = idleL; right = <g transform={`rotate(${Math.sin(t / 4) * 6} ${SH_R[0]} ${SH_R[1]})`}><Arm from={SH_R} to={[252, 196]} bend={30} finger={-90} /></g>; }
  else { left = idleL; right = idleR; }
  const mouth = expr === 'surprised'
    ? <ellipse cx={151} cy={252} rx={13} ry={17} fill="#7A1020" stroke={OUT} strokeWidth={3} />
    : expr === 'warn'
      ? <path d="M130 254 Q150 244 172 254" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
      : <g><path d="M124 238 Q150 282 178 238 Z" fill="#7A1020" stroke={OUT} strokeWidth={3} strokeLinejoin="round" /><ellipse cx={157} cy={258} rx={11} ry={7} fill="#E3445B" /></g>;
  const browL = expr === 'warn' ? 'M110 160 L144 172' : `M110 ${168 + brow} Q127 ${154 + brow} 144 ${166 + brow}`;
  const browR = expr === 'warn' ? 'M158 172 L192 160' : `M158 ${166 + brow} Q175 ${154 + brow} 192 ${168 + brow}`;
  return (
    <svg width={(h * W) / H} height={h} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible', transform: `${flip ? 'scaleX(-1) ' : ''}translateY(${bob}px) rotate(${tilt}deg)`, ...style }}>
      <ellipse cx={150} cy={552} rx={62} ry={9} fill="rgba(0,0,0,0.35)" />
      {left}{right}
      {/* uç (altın) */}
      <path d="M106 440 L194 440 L150 548 Z" fill={GOLD} stroke={OUT} strokeWidth={5} paintOrder="stroke" strokeLinejoin="round" />
      <path d="M150 470 L150 538" stroke={INK} strokeWidth={4} /><circle cx={150} cy={474} r={7} fill={INK} />
      <path d="M112 440 L150 548" stroke={GOLD2} strokeWidth={3} opacity={0.6} />
      {/* gövde */}
      <path d="M96 168 A54 54 0 0 1 204 168 L204 410 Q204 444 186 444 L114 444 Q96 444 96 410 Z" fill={INK} stroke={OUT} strokeWidth={8} paintOrder="stroke" />
      <rect x={110} y={150} width={11} height={250} rx={5.5} fill={INK2} />
      <rect x={90} y={300} width={120} height={22} rx={7} fill={GOLD} stroke={GOLD2} strokeWidth={2} />
      <rect x={92} y={396} width={116} height={14} rx={5} fill={GOLD} stroke={GOLD2} strokeWidth={2} />
      {/* yüz */}
      {[127, 175].map((x) => (
        <g key={x} transform={`translate(0 ${200 * (1 - blink)}) scale(1 ${blink})`}>
          <ellipse cx={x} cy={200} rx={21} ry={27} fill="#fff" stroke={INK} strokeWidth={2} />
          <ellipse cx={x + 3 + look} cy={204 + lookY} rx={10} ry={13} fill={INK} />
          <circle cx={x + 6 + look} cy={198 + lookY} r={3.5} fill="#fff" />
        </g>
      ))}
      <path d={browL} stroke="#D9D9D9" strokeWidth={5} fill="none" strokeLinecap="round" /><path d={browR} stroke="#D9D9D9" strokeWidth={5} fill="none" strokeLinecap="round" />
      {mouth}
      {/* kep */}
      <path d="M108 118 Q150 100 192 118 L192 96 Q150 82 108 96 Z" fill={INK} stroke={OUT} strokeWidth={6} paintOrder="stroke" />
      <path d="M150 40 L246 74 L150 108 L54 74 Z" fill={INK2} stroke={OUT} strokeWidth={6} paintOrder="stroke" strokeLinejoin="round" />
      <path d="M150 46 L232 74 L150 102 L68 74 Z" fill="#232323" />
      <g transform={`rotate(${Math.sin(t / 7) * 8} 226 80)`}>
        <path d="M150 74 L226 80 L226 140" stroke={GOLD} strokeWidth={4} fill="none" />
        <rect x={219} y={138} width={14} height={30} rx={3} fill={GOLD} stroke={GOLD2} strokeWidth={1.5} />
      </g>
      <circle cx={150} cy={74} r={6} fill={GOLD} />
    </svg>
  );
};

/** sahneye giriş/çıkış: `at` tikinde aşağıdan yaylanarak gelir, `until` tikinde iner */
export const MascotPop: React.FC<{ at: number; until?: number; x: number; y: number; h?: number; pose?: Pose; expr?: Expr; flip?: boolean }> = ({ at, until, x, y, h = 400, ...m }) => {
  const t = useTick(); if (t < at - 1 || (until !== undefined && t > until + 10)) return null;
  const pin = EASE.backOut(clamp((t - at) / 10)); const pout = until === undefined ? 0 : EASE.cubicIn(clamp((t - until) / 10));
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translateY(${(1 - pin) * (h * 0.9) + pout * h}px) rotate(${(1 - pin) * -12}deg)`, opacity: clamp(pin * 3) * (1 - pout), transformOrigin: '50% 100%' }}>
      <Mascot h={h} {...m} />
    </div>
  );
};
