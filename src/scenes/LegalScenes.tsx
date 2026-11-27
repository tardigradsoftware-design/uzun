/**
 * Legal-education scene families: UI walkthrough, document/petition, decision tree, table, warning,
 * calculation (symbolic — never invents amounts), phone notifications.
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell, Kicker, headlineStyle, bodyStyle, displayStyle, useEnter } from './common';
import { useTheme } from '../design/theme';
import { useSceneTiming } from '../engine/wordContext';
import { springStep, SPRINGS } from '../core/springs';
import { clamp, progress } from '../core/timing';
import { alpha } from '../design/palettes';
import { DrawIcon } from '../motion/svg/DrawIcon';
import { Walkthrough, WStep } from '../motion/ui/Walkthrough';
import { PhoneFrame } from '../motion/ui/Devices';
import { skin as getSkin } from '../motion/ui/skins';
import { upper } from '../motion/typography/split';

type Cued<T> = T & { cue?: string };

/* ───────────────────────── walkthrough ───────────────────────── */
export const WalkthroughScene: React.FC<SceneProps<{ device?: 'browser' | 'phone'; skin?: string; url?: string; homeTitle?: string; tiles?: string[]; badge?: string | null; steps: Array<Cued<Omit<WStep, 'at'> & { at?: number }>>; side?: { kicker?: string; title?: string; points?: Array<{ text: string; cue?: string }> } }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const { sceneIn, sceneOut, at } = useSceneTiming();
  const n = props.steps.length;
  const span = Math.max(t.f(20), sceneOut - sceneIn - t.f(20));
  const steps = props.steps.map((s, i) => ({ ...s, at: at(s.cue, sceneIn + t.f(6) + Math.round((i * span) / Math.max(1, n))) })) as WStep[];
  for (let i = 1; i < steps.length; i++) if (steps[i].at <= steps[i - 1].at) steps[i].at = steps[i - 1].at + t.f(8);
  const device = props.device ?? 'browser';
  const hasSide = !!props.side && !t.vertical;
  const devW = device === 'phone' ? Math.min(width * (t.vertical ? 0.62 : 0.26), (height * 0.8) / 2.1) : Math.min(width * (hasSide ? 0.6 : 0.8), (height * 0.78) / (800 / 1400) * (1 - 0.075));
  const enter = springStep((frame - sceneIn + t.f(6)) / fps, t.motion.spring);
  const side = props.side;
  const pts = (side?.points ?? []).map((p, i) => ({ ...p, f: at(p.cue, steps[Math.min(i, steps.length - 1)]?.at ?? sceneIn) }));
  const activePt = pts.filter((p) => frame >= p.f).length - 1;
  return (
    <SceneShell drift={0.01}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: t.vertical ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: t.u(70), padding: t.u(80), paddingTop: t.height * 0.15, paddingBottom: t.vertical ? t.height * 0.12 : t.u(60) }}>
        <div style={{ transform: `translateY(${(1 - enter) * t.u(80)}px) scale(${0.94 + 0.06 * enter})`, opacity: clamp(enter * 2), flex: 'none' }}>
          <Walkthrough device={device} skinKey={props.skin} url={props.url} steps={steps} width={devW} homeTitle={props.homeTitle} tiles={props.tiles} badge={props.badge === undefined ? 'Temsilî arayüz' : props.badge} />
        </div>
        {hasSide && side && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: t.u(22), maxWidth: t.u(560) }}>
            {side.kicker && <Kicker text={side.kicker} at={sceneIn} />}
            {side.title && <div style={{ ...headlineStyle(t, 50), fontWeight: 700 }}>{side.title}</div>}
            {pts.map((p, i) => {
              const s = springStep((frame - sceneIn - t.f(4) - i * t.f(3)) / fps, t.motion.spring);
              const on = i === activePt, done = i < activePt;
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: t.u(16), opacity: clamp(s * 2) * (on ? 1 : done ? 0.55 : 0.35), transform: `translateX(${on ? t.u(6) : 0}px)` }}>
                  <span style={{ flex: 'none', width: t.u(40), height: t.u(40), borderRadius: '50%', background: on || done ? t.palette.accent : 'transparent', border: `2px solid ${t.palette.accent}`, color: on || done ? '#fff' : t.palette.accent, fontFamily: `'${t.type.mono}'`, fontSize: t.u(20), fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{done ? '✓' : i + 1}</span>
                  <span style={{ ...headlineStyle(t, 32), fontWeight: on ? 650 : 500, lineHeight: 1.25 }}>{p.text}</span>
                </div>
              );
            })}
          </div>
        )}
      </AbsoluteFill>
    </SceneShell>
  );
};

/* ───────────────────────── document / petition ───────────────────────── */
export const DocumentScene: React.FC<SceneProps<{ docTitle: string; to?: string; from?: string; lines: Array<{ text: string; cue?: string; highlight?: boolean; label?: string }>; stamp?: { text: string; cue?: string }; side?: { kicker?: string; title?: string } }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps, height, width } = useVideoConfig();
  const { sceneIn, sceneOut, at } = useSceneTiming();
  const docH = Math.min(height * 0.78, t.u(900)), docW = docH * 0.74;
  const n = props.lines.length;
  const span = Math.max(t.f(20), sceneOut - sceneIn - t.f(30));
  const cues = props.lines.map((l, i) => at(l.cue, sceneIn + t.f(14) + (i * span) / n));
  const enter = springStep((frame - sceneIn + t.f(4)) / fps, t.motion.spring);
  const tilt = (1 - enter) * -6 + Math.sin((frame / fps) * 0.4) * 0.4;
  const stampAt = props.stamp ? at(props.stamp.cue, sceneOut - t.f(30)) : -1;
  const stampP = stampAt >= 0 ? springStep((frame - stampAt) / fps, SPRINGS.bouncy) : 0;
  const active = cues.filter((c) => frame >= c).length - 1;
  const side = props.side;
  const sideE = useEnter(sceneIn + t.f(6), { x: 40, y: 0 });
  return (
    <SceneShell drift={0.015}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: t.vertical ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: t.u(90), paddingBottom: t.vertical ? t.height * 0.2 : t.height * 0.06 }}>
        <div style={{ position: 'relative', width: docW, height: docH, background: '#FFFFFF', borderRadius: t.u(8), boxShadow: `0 ${t.u(30)}px ${t.u(80)}px ${alpha('#0B1530', 0.16)}, 0 0 0 1px ${alpha('#0B1530', 0.06)}`, transform: `perspective(1800px) rotateY(${tilt}deg) translateY(${(1 - enter) * t.u(60)}px)`, opacity: clamp(enter * 2), padding: docW * 0.09, fontFamily: `'${t.type.serif}'`, color: '#1D2330' }}>
          <div style={{ fontFamily: `'${t.type.mono}'`, fontSize: docW * 0.022, color: '#8A8F99', display: 'flex', justifyContent: 'space-between' }}><span>{props.from ?? 'Ad Soyad'}</span><span>../../20..</span></div>
          {props.to && <div style={{ marginTop: docH * 0.05, fontSize: docW * 0.032, fontWeight: 600 }}>{props.to}</div>}
          <div style={{ marginTop: docH * 0.04, fontSize: docW * 0.05, fontWeight: 700, letterSpacing: '0.02em', textAlign: 'center' }}>{upper(props.docTitle)}</div>
          <div style={{ marginTop: docH * 0.05, display: 'flex', flexDirection: 'column', gap: docH * 0.028 }}>
            {props.lines.map((l, i) => {
              const p = progress(frame, cues[i], t.f(18), 'cubicOut');
              const chars = Math.floor(p * l.text.length);
              const on = i === active;
              return (
                <div key={i} style={{ position: 'relative', fontFamily: `'${t.type.body}'`, fontSize: docW * 0.031, lineHeight: 1.45, opacity: frame >= cues[i] ? 1 : 0.0 }}>
                  {l.label && <div style={{ fontFamily: `'${t.type.mono}'`, fontSize: docW * 0.02, color: t.palette.accent, letterSpacing: '0.1em' }}>{upper(l.label)}</div>}
                  {(l.highlight || on) && <span style={{ position: 'absolute', left: -docW * 0.02, right: -docW * 0.02, top: l.label ? docW * 0.03 : 0, bottom: 0, background: alpha(l.highlight ? t.palette.highlight : t.palette.accent2, l.highlight ? 0.35 : 0.08), borderRadius: 4, transformOrigin: 'left', transform: `scaleX(${progress(frame, cues[i] + t.f(6), t.f(14), 'quintOut')})`, zIndex: 0 }} />}
                  <span style={{ position: 'relative' }}>{l.text.slice(0, chars)}</span>
                  {i < n && <span style={{ display: 'block', height: 1, background: '#EEF0F3', marginTop: docH * 0.01 }} />}
                </div>
              );
            })}
          </div>
          <div style={{ position: 'absolute', right: docW * 0.09, bottom: docH * 0.08, fontFamily: `'${t.type.serif}'`, fontStyle: 'italic', fontSize: docW * 0.045, color: '#2A3550', opacity: progress(frame, cues[n - 1] + t.f(20), t.f(12)) }}>İmza</div>
          {props.stamp && stampP > 0 && (
            <div style={{ position: 'absolute', left: docW * 0.1, bottom: docH * 0.06, transform: `rotate(-12deg) scale(${2 - stampP})`, opacity: clamp(stampP * 1.5) * 0.9, border: `${docW * 0.008}px solid ${t.palette.positive}`, color: t.palette.positive, borderRadius: docW * 0.02, padding: `${docW * 0.015}px ${docW * 0.04}px`, fontFamily: `'${t.type.mono}'`, fontWeight: 700, fontSize: docW * 0.045, letterSpacing: '0.12em' }}>{upper(props.stamp.text)}</div>
          )}
        </div>
        {side && !t.vertical && (
          <div style={{ maxWidth: width * 0.34, display: 'flex', flexDirection: 'column', gap: t.u(20), ...sideE }}>
            {side.kicker && <Kicker text={side.kicker} at={sceneIn} />}
            {side.title && <div style={{ ...displayStyle(t, 72) }}>{side.title}</div>}
          </div>
        )}
      </AbsoluteFill>
    </SceneShell>
  );
};

/* ───────────────────────── decision tree ───────────────────────── */
type DNode = { text: string; tone?: 'positive' | 'negative' | 'neutral'; cue?: string; children?: Array<{ edge: string; node: DNode }> };
export const DecisionScene: React.FC<SceneProps<{ title?: string; root: DNode; path?: number[] }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const { sceneIn, at } = useSceneTiming();
  const W = width - t.u(t.layout.margin) * 2, H = height * 0.66;
  type Placed = { n: DNode; x: number; y: number; depth: number; at: number; edge?: string; parent?: Placed; idxPath: number[] };
  const placed: Placed[] = [];
  const place = (n: DNode, depth: number, x0: number, x1: number, parent: Placed | undefined, edge: string | undefined, idxPath: number[]) => {
    const p: Placed = { n, x: (x0 + x1) / 2, y: depth * (H / 2.4) + t.u(60), depth, at: at(n.cue, sceneIn + t.f(8) + depth * t.f(26)), edge, parent, idxPath };
    placed.push(p);
    const kids = n.children ?? [];
    kids.forEach((c, i) => place(c.node, depth + 1, x0 + ((x1 - x0) * i) / kids.length, x0 + ((x1 - x0) * (i + 1)) / kids.length, p, c.edge, [...idxPath, i]));
  };
  place(props.root, 0, 0, W, undefined, undefined, []);
  const onPath = (p: Placed) => !!props.path && p.idxPath.every((v, i) => props.path![i] === v);
  const title = useEnter(sceneIn, { y: 20 });
  const nodeW = Math.min(t.u(480), W / 4);
  return (
    <SceneShell>
      {props.title && <div style={{ ...headlineStyle(t, 54), marginBottom: t.u(24), ...title }}>{props.title}</div>}
      <div style={{ position: 'relative', width: W, height: H }}>
        <svg width={W} height={H} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          {placed.filter((p) => p.parent).map((p, i) => {
            const a = p.parent!, prog = progress(frame, p.at - t.f(10), t.f(14), 'cubicInOut');
            const x1 = a.x, y1 = a.y + t.u(50), x2 = p.x, y2 = p.y - t.u(40);
            const d = `M ${x1} ${y1} C ${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}`;
            const len = Math.hypot(x2 - x1, y2 - y1) * 1.3;
            const hot = onPath(p);
            return (
              <g key={i}>
                <path d={d} fill="none" stroke={hot ? t.palette.accent : alpha(t.palette.ink, 0.25)} strokeWidth={hot ? 4 : 2.5} strokeDasharray={len} strokeDashoffset={len * (1 - prog)} />
                {p.edge && <text x={(x1 + x2) / 2 + (x2 > x1 ? 14 : x2 < x1 ? -14 : 14)} y={(y1 + y2) / 2} textAnchor={x2 >= x1 ? 'start' : 'end'} fontFamily={`'${t.type.mono}'`} fontSize={t.u(24)} fill={hot ? t.palette.accent : t.palette.muted} opacity={prog}>{p.edge}</text>}
              </g>
            );
          })}
        </svg>
        {placed.map((p, i) => {
          const s = springStep((frame - p.at) / fps, t.motion.spring);
          const tone = p.n.tone === 'positive' ? t.palette.positive : p.n.tone === 'negative' ? t.palette.negative : t.palette.ink;
          const hot = onPath(p) && frame >= p.at;
          const isQ = !!p.n.children?.length;
          return (
            <div key={i} style={{ position: 'absolute', left: p.x - nodeW / 2, top: p.y - t.u(42), width: nodeW, minHeight: t.u(84), borderRadius: isQ ? t.u(18) : t.u(42), background: hot && !isQ ? alpha(tone, 0.1) : t.palette.surface, border: `2px solid ${hot ? (isQ ? t.palette.accent : tone) : alpha(t.palette.ink, 0.12)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: t.u(10), textAlign: 'center', padding: `${t.u(14)}px ${t.u(20)}px`,
              ...headlineStyle(t, p.depth === 0 ? 36 : 31), fontWeight: 650, color: isQ ? t.palette.ink : tone, boxShadow: `0 ${t.u(10)}px ${t.u(30)}px ${alpha('#0B1530', 0.08)}`, transform: `scale(${0.85 + 0.15 * s})`, opacity: clamp(s * 2) }}>
              {!isQ && <DrawIcon name={p.n.tone === 'negative' ? 'CircleX' : p.n.tone === 'positive' ? 'CircleCheck' : 'Circle'} size={t.u(30)} color={tone} mode="none" strokeWidth={2} />}
              {p.n.text}
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
};

/* ───────────────────────── table ───────────────────────── */
export const TableScene: React.FC<SceneProps<{ title?: string; kicker?: string; columns: string[]; rows: Array<{ cells: string[]; cue?: string; highlight?: boolean; tone?: 'positive' | 'negative' }> }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const { sceneIn, sceneOut, at } = useSceneTiming();
  const n = props.rows.length;
  const span = Math.max(t.f(20), sceneOut - sceneIn - t.f(30));
  const cues = props.rows.map((r, i) => at(r.cue, sceneIn + t.f(12) + (i * span) / n));
  const W = Math.min(width - t.u(t.layout.margin) * 2, t.u(1500));
  const title = useEnter(sceneIn, { y: 20 });
  const head = springStep((frame - sceneIn) / fps, t.motion.spring);
  return (
    <SceneShell>
      {props.kicker && <Kicker text={props.kicker} at={sceneIn} style={{ marginBottom: t.u(14) }} />}
      {props.title && <div style={{ ...headlineStyle(t, 54), marginBottom: t.u(34), ...title }}>{props.title}</div>}
      <div style={{ width: W, borderRadius: t.u(18), overflow: 'hidden', background: t.palette.surface, boxShadow: `0 ${t.u(20)}px ${t.u(60)}px ${alpha('#0B1530', 0.08)}`, border: `1px solid ${alpha(t.palette.ink, 0.08)}` }}>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${props.columns.length}, 1fr)`, background: t.palette.ink, color: t.palette.bg, opacity: clamp(head * 2) }}>
          {props.columns.map((c, i) => <div key={i} style={{ padding: `${t.u(20)}px ${t.u(28)}px`, fontFamily: `'${t.type.mono}'`, fontSize: t.u(22), letterSpacing: '0.1em' }}>{upper(c)}</div>)}
        </div>
        {props.rows.map((r, i) => {
          const pre = progress(frame, sceneIn + t.f(6) + i * t.f(2), t.f(10));
          const lit = frame >= cues[i];
          const s = springStep((frame - cues[i]) / fps, t.motion.spring);
          const tone = r.tone === 'positive' ? t.palette.positive : r.tone === 'negative' ? t.palette.negative : t.palette.accent;
          return (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: `repeat(${props.columns.length}, 1fr)`, borderTop: `1px solid ${alpha(t.palette.ink, 0.08)}`, background: lit && r.highlight ? alpha(tone, 0.08) : 'transparent', opacity: lit ? 1 : 0.25 * pre, transform: `translateX(${lit ? (1 - s) * -20 : 0}px)` }}>
              {r.cells.map((c, k) => <div key={k} style={{ padding: `${t.u(22)}px ${t.u(28)}px`, ...headlineStyle(t, 30), fontWeight: k === 0 ? 650 : 450, color: k > 0 && r.tone && lit ? tone : t.palette.ink, borderLeft: k === 0 && lit && r.highlight ? `5px solid ${tone}` : '5px solid transparent' }}>{c}</div>)}
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
};

/* ───────────────────────── warning ───────────────────────── */
export const WarningScene: React.FC<SceneProps<{ kicker?: string; title: string; text?: string; claim?: { text: string; strikeCue?: string; who?: string }; tone?: 'danger' | 'caution'; cue?: string }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { sceneIn, at } = useSceneTiming();
  const col = props.tone === 'caution' ? '#D08A1E' : t.palette.negative;
  const hit = at(props.cue, sceneIn + t.f(4));
  const p = springStep((frame - sceneIn - t.f(2)) / fps, SPRINGS.snappy);
  const pulse = 1 + 0.03 * Math.max(0, Math.sin((frame - hit) / fps * Math.PI * 1.6)) * Math.exp(-Math.max(0, frame - hit) / (fps * 1.5));
  const strikeAt = props.claim ? at(props.claim.strikeCue, -1) : -1;
  const strike = strikeAt >= 0 ? progress(frame, strikeAt, t.f(12), 'quintOut') : 0;
  const title = useEnter(sceneIn + t.f(6), { y: 24 });
  const body = useEnter(sceneIn + t.f(14), { y: 16 });
  const claim = useEnter(sceneIn + t.f(10), { y: 16 });
  return (
    <SceneShell background={<AbsoluteFill style={{ background: t.palette.bg }}><AbsoluteFill style={{ background: `repeating-linear-gradient(-45deg, ${alpha(col, 0.05)} 0 26px, transparent 26px 52px)` }} /></AbsoluteFill>}>
      <div style={{ display: 'flex', alignItems: 'center', gap: t.u(80), flexDirection: t.vertical ? 'column' : 'row' }}>
        <div style={{ flex: 'none', width: t.u(300), height: t.u(300), borderRadius: '50%', background: alpha(col, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p * pulse})` }}>
          <DrawIcon name="TriangleAlert" size={t.u(170)} color={col} start={sceneIn + t.f(4)} duration={t.f(16)} strokeWidth={1.6} />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: t.u(22) }}>
          {props.kicker && <Kicker text={props.kicker} at={sceneIn} color={col} />}
          <div style={{ ...displayStyle(t, 86), ...title }}>{props.title}</div>
          {props.text && <div style={{ ...bodyStyle(t, 36), color: t.palette.ink, maxWidth: t.u(1000), ...body }}>{props.text}</div>}
          {props.claim && (
            <div style={{ position: 'relative', alignSelf: 'flex-start', marginTop: t.u(10), padding: `${t.u(18)}px ${t.u(28)}px`, borderRadius: t.u(16), background: t.palette.surface, border: `1.5px solid ${alpha(col, 0.35)}`, ...claim }}>
              {props.claim.who && <div style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(20), letterSpacing: '0.12em', color: t.palette.muted }}>{upper(props.claim.who)}</div>}
              <div style={{ position: 'relative', ...headlineStyle(t, 40), fontStyle: 'italic' }}>“{props.claim.text}”
                <span style={{ position: 'absolute', left: -6, right: -6, top: '52%', height: t.u(6), background: col, transformOrigin: 'left', transform: `scaleX(${strike}) rotate(-1.5deg)` }} />
              </div>
            </div>
          )}
        </div>
      </div>
    </SceneShell>
  );
};

/* ───────────────────────── calculation (symbolic) ───────────────────────── */
export const CalculationScene: React.FC<SceneProps<{ title?: string; kicker?: string; terms: Array<{ label: string; sub?: string; cue?: string }>; ops: string[]; result: { label: string; sub?: string; cue?: string }; note?: string }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { sceneIn, sceneOut, at } = useSceneTiming();
  const span = Math.max(t.f(20), sceneOut - sceneIn - t.f(40));
  const all = [...props.terms, props.result];
  const cues = all.map((x, i) => at(x.cue, sceneIn + t.f(10) + (i * span) / all.length));
  const title = useEnter(sceneIn, { y: 20 });
  const note = useEnter(cues[cues.length - 1] + t.f(14), { y: 12 });
  const chip = (x: { label: string; sub?: string }, i: number, isResult = false) => {
    const pre = springStep((frame - sceneIn - t.f(4) - i * t.f(4)) / fps, t.motion.spring);
    const lit = frame >= cues[i];
    const s = lit ? springStep((frame - cues[i]) / fps, SPRINGS.snappy) : 0;
    return (
      <div key={`c${i}`} style={{ filter: lit ? undefined : 'grayscale(1)', padding: `${t.u(26)}px ${t.u(34)}px`, borderRadius: t.u(22), background: isResult ? t.palette.accent : t.palette.surface, color: isResult ? '#fff' : t.palette.ink, border: `2px solid ${isResult ? t.palette.accent : alpha(t.palette.ink, 0.12)}`, boxShadow: `0 ${t.u(14)}px ${t.u(40)}px ${alpha(isResult ? t.palette.accent : '#0B1530', isResult ? 0.3 : 0.08)}`, transform: `translateY(${(1 - pre) * t.u(40)}px) scale(${lit ? 0.96 + 0.04 * s + 0.04 * Math.max(0, 1 - (frame - cues[i]) / t.f(10)) : 0.96})`, opacity: clamp(pre * 2) * (lit ? 1 : 0.3), textAlign: 'center' }}>
        <div style={{ ...headlineStyle(t, 40), fontWeight: 700, color: 'inherit' }}>{x.label}</div>
        {x.sub && <div style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(20), marginTop: t.u(6), opacity: 0.75 }}>{x.sub}</div>}
      </div>
    );
  };
  return (
    <SceneShell>
      {props.kicker && <Kicker text={props.kicker} at={sceneIn} style={{ marginBottom: t.u(14) }} />}
      {props.title && <div style={{ ...headlineStyle(t, 56), marginBottom: t.u(60), ...title }}>{props.title}</div>}
      <div style={{ display: 'flex', alignItems: 'center', gap: t.u(28), flexWrap: 'wrap' }}>
        {props.terms.map((x, i) => (
          <React.Fragment key={i}>
            {chip(x, i)}
            <span style={{ ...displayStyle(t, 80), color: t.palette.muted, opacity: 0.3 + 0.7 * progress(frame, cues[i + 1] - t.f(4), t.f(8)) }}>{i < props.terms.length - 1 ? props.ops[i] ?? '×' : '='}</span>
          </React.Fragment>
        ))}
        {chip(props.result, all.length - 1, true)}
      </div>
      {props.note && <div style={{ ...bodyStyle(t, 28), marginTop: t.u(50), ...note }}>{props.note}</div>}
    </SceneShell>
  );
};

/* ───────────────────────── phone notifications ───────────────────────── */
export const NotificationScene: React.FC<SceneProps<{ skin?: string; title?: string; kicker?: string; items: Array<{ app: string; text: string; cue?: string; tone?: 'positive' | 'negative' | 'info' }> }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const { sceneIn, sceneOut, at } = useSceneTiming();
  const s = getSkin(props.skin);
  const pw = Math.min(t.u(420), (height - t.u(140)) / 2.1);
  const span = Math.max(t.f(20), sceneOut - sceneIn - t.f(30));
  const cues = props.items.map((x, i) => at(x.cue, sceneIn + t.f(12) + (i * span) / props.items.length));
  const enter = springStep((frame - sceneIn + t.f(4)) / fps, t.motion.spring);
  const title = useEnter(sceneIn + t.f(4), { y: 20 });
  return (
    <SceneShell drift={0.012}>
      <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: t.u(100), flexDirection: t.vertical ? 'column' : 'row', paddingBottom: t.vertical ? t.height * 0.2 : 0 }}>
        <div style={{ transform: `translateY(${(1 - enter) * t.u(80)}px) rotate(${(1 - enter) * 4}deg)`, opacity: clamp(enter * 2) }}>
          <PhoneFrame width={pw} skin={{ ...s, header: '#1B2333' }} badge="Temsilî bildirim">
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #2B3A55 0%, #6D7F9E 100%)' }} />
            <div style={{ position: 'absolute', top: pw * 0.12, left: 0, right: 0, textAlign: 'center', color: '#fff', fontFamily: 'Inter Tight Variable', fontWeight: 300, fontSize: pw * 0.2 }}>09:41</div>
            {props.items.map((it, i) => {
              const p = springStep((frame - cues[i]) / fps, SPRINGS.snappy);
              const later = props.items.filter((_, k) => k > i && frame >= cues[k]).length;
              const col = it.tone === 'negative' ? '#E0483E' : it.tone === 'info' ? '#1F5FD6' : '#1E8A5A';
              return (
                <div key={i} style={{ position: 'absolute', left: pw * 0.05, right: pw * 0.05, top: pw * 0.42 + later * pw * 0.27, background: alpha('#FFFFFF', 0.92), borderRadius: pw * 0.06, padding: pw * 0.04, display: 'flex', gap: pw * 0.03, fontFamily: 'Inter Variable', opacity: clamp(p * 2), transform: `translateY(${(1 - p) * -pw * 0.2}px) scale(${0.92 + 0.08 * p})`, boxShadow: '0 8px 20px rgba(0,0,0,0.2)' }}>
                  <div style={{ width: pw * 0.1, height: pw * 0.1, borderRadius: pw * 0.025, background: col, flex: 'none' }} />
                  <div><div style={{ fontSize: pw * 0.033, fontWeight: 700, color: '#1D2330' }}>{it.app}</div><div style={{ fontSize: pw * 0.036, color: '#2A3140', marginTop: 2, lineHeight: 1.3 }}>{it.text}</div></div>
                </div>
              );
            })}
          </PhoneFrame>
        </div>
        {(props.title || props.kicker) && !t.vertical && (
          <div style={{ maxWidth: t.u(640), display: 'flex', flexDirection: 'column', gap: t.u(18), ...title }}>
            {props.kicker && <Kicker text={props.kicker} at={sceneIn} />}
            {props.title && <div style={displayStyle(t, 76)}>{props.title}</div>}
          </div>
        )}
      </AbsoluteFill>
    </SceneShell>
  );
};
