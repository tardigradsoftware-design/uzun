/**
 * Structural scenes for step-by-step explainers:
 *  - chapter:     "ADIM 03 / 05" card with giant numeral and step progress rail
 *  - summaryCard: screenshot-ready recap card (rows land on cues, optional "screenshot" flash + subscribe CTA)
 *  - endScreen:   closing line + placeholders where YouTube end-screen elements (video + subscribe) sit
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell, displayStyle, headlineStyle, bodyStyle, useEnter, Kicker } from './common';
import { useTheme } from '../design/theme';
import { useSceneTiming } from '../engine/wordContext';
import { springStep, SPRINGS } from '../core/springs';
import { progress, clamp } from '../core/timing';
import { alpha } from '../design/palettes';
import { DrawIcon } from '../motion/svg/DrawIcon';
import { Flash } from '../motion/effects/Effects';
import { upper } from '../motion/typography/split';
import { MaskLines } from '../motion/typography/MaskLines';
import { splitHeadline } from './EditorialScenes';
import { TypeSet } from '../motion/typography/TypeSet';
import { Compose } from '../motion/typography/Compose';

export const ChapterScene: React.FC<SceneProps<{ step: number; total: number; title: string; label?: string; icon?: string; cue?: string }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const { sceneIn, at } = useSceneTiming();
  const hit = at(props.cue, sceneIn);
  const num = String(props.step).padStart(2, '0');
  const numP = springStep((frame - sceneIn) / fps, SPRINGS.snappy);
  const fill = progress(frame, hit, t.f(18), 'expoOut');
  const lines = splitHeadline(props.title, t.vertical ? 14 : 24);
  const kick = useEnter(sceneIn + t.f(4), { y: 10 });
  const comp = t.typo.composition;
  const numeralEl = (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end' }}>
        {(() => {
          const ch = t.typo.chapter;
          const fsz = ch === 'smallIndex' ? t.u(120) : ch === 'croppedEdge' ? height * 0.9 : Math.min(t.u(520), height * 0.5);
          const base: React.CSSProperties = { position: ch === 'croppedEdge' ? 'absolute' : 'relative', left: ch === 'croppedEdge' ? -fsz * 0.12 : undefined, bottom: ch === 'croppedEdge' ? -fsz * 0.2 : undefined, fontFamily: `'${t.type.display}'`, fontWeight: 800, fontSize: fsz, lineHeight: 0.82, letterSpacing: '-0.06em', transform: `translateY(${(1 - numP) * t.u(80)}px)`, opacity: clamp(numP * 2) * (ch === 'croppedEdge' ? 0.14 : 1), zIndex: 0 };
          if (ch === 'solidGiant' || ch === 'croppedEdge' || ch === 'smallIndex') return <div style={{ ...base, color: t.palette.accent }}>{num}</div>;
          return (
            <div style={base}>
              <span style={{ color: 'transparent', WebkitTextStroke: `${t.u(3)}px ${alpha(t.palette.accent, 0.7)}` }}>{num}</span>
              <span style={{ position: 'absolute', inset: 0, color: t.palette.accent, clipPath: `inset(${(1 - fill) * 100}% 0 0 0)` }}>{num}</span>
            </div>
          );
        })()}
    </div>
  );
  return (
    <SceneShell>
      <Compose at={sceneIn} density={Math.min(1, props.title.length / 50)} keyword={comp === 'layered' || comp === 'poster' ? num : undefined} folio={`${String(props.step).padStart(2, '0')} / ${String(props.total).padStart(2, '0')}`}
        kicker={
          <div style={{ display: 'flex', flexDirection: 'column', gap: t.u(18) }}>
            {comp !== 'layered' && comp !== 'poster' && numeralEl}
            <div style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(26), letterSpacing: '0.22em', color: t.palette.muted, ...kick }}>{upper(props.label ?? 'Adım')} <span style={{ color: t.palette.accent }}>{num}</span></div>
          </div>
        }
        main={(size) => <TypeSet text={props.title} start={hit + t.f(2)} unit="line" lineChars={t.vertical ? 14 : 22} style={displayStyle(t, size * 0.9)} />}
        aside={
          <div style={{ display: 'flex', gap: t.u(14), marginTop: t.u(30) }}>
            {Array.from({ length: props.total }, (_, i) => {
              const s = springStep((frame - sceneIn - t.f(6) - i * t.f(3)) / fps, t.motion.spring);
              const cur = i === props.step - 1;
              const done = i < props.step - 1;
              const pulse = cur ? 0.6 + 0.4 * Math.sin((frame / fps) * Math.PI * 2 * 0.8) : 1;
              return <div key={i} style={{ width: t.u(cur ? 120 : 70), height: t.u(10), borderRadius: 99, background: cur ? t.palette.accent : done ? alpha(t.palette.accent, 0.55) : alpha(t.palette.ink, 0.14), opacity: clamp(s * 2) * (cur ? pulse : 1), transform: `scaleX(${s})`, transformOrigin: 'left' }} />;
            })}
          </div>
        } />
      {props.icon && !t.vertical && comp !== 'minimal' && <div style={{ position: 'absolute', right: t.u(t.layout.margin), bottom: t.height * 0.18, opacity: 0.6 }}><DrawIcon name={props.icon} size={t.u(160)} color={alpha(t.palette.ink, 0.45)} strokeWidth={1.1} start={hit + t.f(6)} duration={t.f(30)} /></div>}
    </SceneShell>
  );
};

type Row = { label: string; value: string; icon?: string; tone?: 'accent' | 'positive' | 'negative' };

export const SummaryCardScene: React.FC<SceneProps<{ kicker?: string; title: string; rows: Row[]; footer?: string; screenshotCue?: string; subscribeCue?: string; subscribeLabel?: string }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const { sceneIn, at } = useSceneTiming();
  const cardP = springStep((frame - sceneIn) / fps, t.motion.spring);
  const shot = props.screenshotCue ? at(props.screenshotCue, -1) : -1;
  const sub = props.subscribeCue ? at(props.subscribeCue, -1) : -1;
  const subP = sub >= 0 ? springStep((frame - sub) / fps, SPRINGS.bouncy) : 0;
  const cols = t.vertical ? 1 : 2;
  const cw = Math.min(width - t.u(t.layout.margin) * 2, t.u(1560));
  const toneCol = (r: Row) => (r.tone === 'positive' ? t.palette.positive : r.tone === 'negative' ? t.palette.negative : t.palette.accent);
  const shotP = shot >= 0 ? springStep((frame - shot) / fps, SPRINGS.snappy) : 0;
  return (
    <SceneShell drift={0.012}>
      <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: t.u(36), paddingBottom: t.vertical ? t.height * 0.12 : 0 }}>
        <div style={{ position: 'relative', width: cw, padding: t.u(56), borderRadius: t.u(34), background: `linear-gradient(160deg, ${t.palette.surface2} 0%, ${t.palette.surface} 100%)`, border: `1.5px solid ${alpha(t.palette.accent, 0.35)}`,
          boxShadow: `0 ${t.u(40)}px ${t.u(120)}px ${alpha('#000', 0.45)}, inset 0 1px 0 ${alpha('#fff', 0.06)}`, transform: `translateY(${(1 - cardP) * t.u(80)}px) scale(${(0.96 + 0.04 * cardP) * (1 - 0.015 * Math.sin(Math.PI * Math.min(1, shotP)))})`, opacity: clamp(cardP * 2) }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: t.u(40) }}>
            <div>
              {props.kicker && <Kicker text={props.kicker} at={sceneIn + t.f(4)} style={{ marginBottom: t.u(14) }} />}
              <div style={{ ...headlineStyle(t, 56), fontWeight: 700 }}>{props.title}</div>
            </div>
            <DrawIcon name="ClipboardCheck" size={t.u(84)} color={t.palette.accent} start={sceneIn + t.f(8)} strokeWidth={1.5} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, columnGap: t.u(48), rowGap: t.u(26) }}>
            {props.rows.map((r, i) => {
              const p = springStep((frame - sceneIn - t.f(10) - i * t.f(4)) / fps, t.motion.spring);
              return (
                <div key={i} style={{ display: 'flex', gap: t.u(22), alignItems: 'flex-start', paddingTop: t.u(22), borderTop: `1.5px solid ${alpha(t.palette.ink, 0.09)}`, opacity: clamp(p * 2), transform: `translateY(${(1 - p) * t.u(24)}px)` }}>
                  <div style={{ width: t.u(64), height: t.u(64), borderRadius: t.u(18), background: alpha(toneCol(r), 0.13), display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
                    <DrawIcon name={r.icon ?? 'Check'} size={t.u(36)} color={toneCol(r)} start={sceneIn + t.f(14) + i * t.f(4)} strokeWidth={1.8} />
                  </div>
                  <div>
                    <div style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(21), letterSpacing: '0.12em', color: t.palette.muted }}>{upper(r.label)}</div>
                    <div style={{ ...headlineStyle(t, 33), fontWeight: 600, marginTop: t.u(6), lineHeight: 1.2 }}>{r.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
          {props.footer && <div style={{ ...bodyStyle(t, 22), fontFamily: `'${t.type.mono}'`, marginTop: t.u(34), opacity: progress(frame, sceneIn + t.f(40), t.f(14)) }}>{props.footer}</div>}
          {shot >= 0 && frame >= shot && (['tl', 'tr', 'bl', 'br'] as const).map((c) => {
            const off = t.u(26) + (1 - Math.min(1, shotP)) * t.u(40);
            const L = t.u(56), w = t.u(4);
            const pos: React.CSSProperties = { position: 'absolute', width: L, height: L, [c[0] === 't' ? 'top' : 'bottom']: -off, [c[1] === 'l' ? 'left' : 'right']: -off,
              [c[0] === 't' ? 'borderTop' : 'borderBottom']: `${w}px solid ${t.palette.accent}`, [c[1] === 'l' ? 'borderLeft' : 'borderRight']: `${w}px solid ${t.palette.accent}`, opacity: clamp(shotP * 2) } as React.CSSProperties;
            return <div key={c} style={pos} />;
          })}
        </div>
        {sub >= 0 && frame >= sub - 2 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: t.u(18), padding: `${t.u(18)}px ${t.u(40)}px`, borderRadius: 999, background: '#E5302A', color: '#fff', fontFamily: `'${t.type.headline}'`, fontWeight: 700, fontSize: t.u(34), transform: `scale(${subP})`, boxShadow: `0 ${t.u(16)}px ${t.u(40)}px ${alpha('#E5302A', 0.4)}` }}>
            <DrawIcon name="BellRing" size={t.u(38)} color="#fff" start={sub + 4} strokeWidth={2} />{props.subscribeLabel ?? 'Abone ol'}
          </div>
        )}
      </AbsoluteFill>
      {shot >= 0 && <Flash at={shot} duration={t.f(9)} color="#ffffff" peak={0.5} />}
      {shot >= 0 && frame >= shot && frame < shot + t.f(40) && (
        <div style={{ position: 'absolute', top: t.u(60), left: '50%', transform: `translateX(-50%) translateY(${(1 - Math.min(1, shotP)) * -30}px)`, opacity: 1 - progress(frame, shot + t.f(28), t.f(12)), display: 'flex', alignItems: 'center', gap: t.u(12), padding: `${t.u(10)}px ${t.u(22)}px`, borderRadius: 999, background: alpha(t.palette.bg, 0.85), border: `1px solid ${alpha(t.palette.ink, 0.15)}`, fontFamily: `'${t.type.mono}'`, fontSize: t.u(22), color: t.palette.ink }}>
          <DrawIcon name="Camera" size={t.u(26)} color={t.palette.accent} mode="none" /> EKRAN GÖRÜNTÜSÜ AL
        </div>
      )}
    </SceneShell>
  );
};

export const EndScreenScene: React.FC<SceneProps<{ kicker?: string; line: string; chips?: Array<{ text: string; cue?: string; icon?: string }>; nextLabel?: string; nextTitle?: string; nextCue?: string }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps, width, durationInFrames } = useVideoConfig();
  const { sceneIn, at } = useSceneTiming();
  const line = useEnter(sceneIn + t.f(4), { y: 30, blur: 8 });
  const nextAt = at(props.nextCue, sceneIn + t.f(40));
  const frameP = springStep((frame - nextAt) / fps, t.motion.spring);
  // YouTube end-screen video element ≈ 16:9 box; keep it on the right, subscribe circle below it
  const bw = t.vertical ? width * 0.8 : width * 0.36, bh = bw * 9 / 16;
  const fadeOut = 1 - progress(frame, durationInFrames - t.f(10), t.f(10));
  return (
    <SceneShell>
      <AbsoluteFill style={{ display: 'flex', flexDirection: t.vertical ? 'column' : 'row', alignItems: 'center', padding: t.u(t.layout.margin), gap: t.u(80), opacity: fadeOut }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: t.u(30) }}>
          {props.kicker && <Kicker text={props.kicker} at={sceneIn} />}
          <TypeSet text={props.line} start={sceneIn + t.f(4)} unit="line" lineChars={22} align="left" style={displayStyle(t, props.line.length > 50 ? 70 : 86)} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: t.u(18), marginTop: t.u(10) }}>
            {(props.chips ?? []).map((c, i) => {
              const p = springStep((frame - at(c.cue, sceneIn + t.f(20) + i * t.f(10))) / fps, t.motion.spring);
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: t.u(18), opacity: clamp(p * 2), transform: `translateX(${(1 - p) * -30}px)` }}>
                  <div style={{ width: t.u(58), height: t.u(58), borderRadius: t.u(16), background: alpha(t.palette.accent, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <DrawIcon name={c.icon ?? 'Coins'} size={t.u(32)} color={t.palette.accent} start={at(c.cue, sceneIn + t.f(20)) + 2} strokeWidth={1.8} />
                  </div>
                  <span style={{ ...headlineStyle(t, 40) }}>{c.text}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: t.u(36), opacity: clamp(frameP * 2), transform: `translateY(${(1 - frameP) * t.u(40)}px)` }}>
          <div style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(24), letterSpacing: '0.2em', color: t.palette.accent }}>{upper(props.nextLabel ?? 'Sıradaki video')} ▸</div>
          <div style={{ position: 'relative', width: bw, height: bh, borderRadius: t.u(20), border: `2px dashed ${alpha(t.palette.ink, 0.28)}`, background: alpha(t.palette.ink, 0.03), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <DrawIcon name="CirclePlay" size={t.u(90)} color={alpha(t.palette.ink, 0.35)} mode="none" strokeWidth={1.2} />
            {props.nextTitle && <div style={{ position: 'absolute', bottom: t.u(-54), left: 0, right: 0, textAlign: 'center', ...bodyStyle(t, 26), color: t.palette.ink }}>{props.nextTitle}</div>}
          </div>
          <div style={{ width: t.u(150), height: t.u(150), borderRadius: '50%', border: `2px dashed ${alpha(t.palette.ink, 0.28)}`, marginTop: t.u(40) }} />
        </div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 0, bottom: 0, height: t.u(4), width: `${progress(frame, sceneIn, durationInFrames - sceneIn, 'linear') * 100}%`, background: alpha(t.palette.accent, 0.6) }} />
    </SceneShell>
  );
};
