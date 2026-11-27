/**
 * Compose — composition grammar for text-led scenes. The SAME content (kicker, main text, aside, keyword)
 * is laid out completely differently depending on theme.typo.composition:
 *   poster        oversized type that bleeds off the frame, anchored low, accent bar
 *   editorialGrid 12-column page: folio + kicker column, text columns, hairline rules
 *   minimal       small type in a corner, vast negative space, one hairline
 *   layered       giant outlined keyword behind, foreground text overlapping it with depth drift
 *   spatial       text plane in perspective, slow orbit, depth-stacked layers
 * plus decor (rules / shapes / frame) as geometric companions.
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { useTheme } from '../../design/theme';
import { alpha } from '../../design/palettes';
import { progress, clamp } from '../../core/timing';
import { springStep } from '../../core/springs';
import { caseText } from '../../design/typography';

/** inside Compose the composition owns placement: TypeSet must not add its own asymmetric offsets */
export const InCompose = React.createContext(false);

export type ComposeProps = {
  /** main text block (already a TypeSet etc.) — rendered at a size picked by the composition */
  main: (size: number) => React.ReactNode;
  kicker?: React.ReactNode;
  aside?: React.ReactNode;
  /** one strong word for layered/poster backgrounds */
  keyword?: string;
  /** relative text length 0..1 (short..long) to pick sizes */
  density?: number;
  at?: number;
  folio?: string;
};

export const Compose: React.FC<ComposeProps> = (props) => <InCompose.Provider value={true}><ComposeInner {...props} /></InCompose.Provider>;

const ComposeInner: React.FC<ComposeProps> = ({ main, kicker, aside, keyword, density = 0.5, at = 0, folio }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const c = t.typo.composition;
  const M = t.u(t.layout.margin);
  const capPad = t.vertical ? height * 0.24 : height * 0.14;
  const enter = springStep((frame - at) / fps, t.motion.spring);
  const drift = frame / Math.max(1, durationInFrames);
  const base = density > 0.75 ? 72 : density > 0.5 ? 92 : density > 0.25 ? 118 : 150;

  const decor = (() => {
    const d = t.typo.decor;
    if (d === 'rules') return (
      <>
        <div style={{ position: 'absolute', left: M, right: M, top: M * 0.7, height: 1.5, background: alpha(t.palette.ink, 0.25), transformOrigin: 'left', transform: `scaleX(${progress(frame, at, t.f(20), 'editorial')})` }} />
        <div style={{ position: 'absolute', left: M, right: M, bottom: capPad * 0.75, height: 1.5, background: alpha(t.palette.ink, 0.25), transformOrigin: 'right', transform: `scaleX(${progress(frame, at + 4, t.f(20), 'editorial')})` }} />
      </>
    );
    if (d === 'shapes') return (
      <>
        <div style={{ position: 'absolute', right: -height * 0.12, top: -height * 0.12, width: height * 0.55, height: height * 0.55, borderRadius: '50%', background: alpha(t.palette.accent, 0.1), transform: `scale(${0.6 + 0.4 * enter}) translateY(${drift * 30}px)` }} />
        <div style={{ position: 'absolute', left: M * 0.5, bottom: capPad * 0.6, width: t.u(140), height: t.u(14), background: t.palette.accent, transformOrigin: 'left', transform: `scaleX(${enter})` }} />
      </>
    );
    if (d === 'frame') return <div style={{ position: 'absolute', inset: M * 0.55, bottom: capPad * 0.55, border: `1.5px solid ${alpha(t.palette.ink, 0.2)}`, clipPath: `inset(0 ${(1 - progress(frame, at, t.f(26), 'editorial')) * 100}% 0 0)` }} />;
    return null;
  })();

  const folioEl = folio && (
    <div style={{ position: 'absolute', right: M, top: M * 0.45, fontFamily: `'${t.type.mono}'`, fontSize: t.u(20), letterSpacing: '0.12em', color: t.palette.muted, opacity: progress(frame, at, t.f(14)) }}>{folio}</div>
  );

  switch (c) {
    case 'poster': {
      const size = Math.min(base * 1.55, 150);
      return (
        <AbsoluteFill>
          {decor}{folioEl}
          {keyword && <div style={{ position: 'absolute', right: -width * 0.04, top: height * 0.04, fontFamily: `'${t.type.display}'`, fontWeight: 900, fontSize: height * 0.42, lineHeight: 0.8, letterSpacing: '-0.06em', color: alpha(t.palette.accent, 0.08), whiteSpace: 'nowrap', transform: `translateX(${(1 - enter) * 120 - drift * 60}px)` }}>{caseText(t.typo, keyword)}</div>}
          <div style={{ position: 'absolute', left: M, right: M, bottom: capPad, display: 'flex', flexDirection: 'column', gap: t.u(26) }}>
            {kicker}
            <div style={{ width: width - M * 2 }}>{main(size)}</div>
            <div style={{ width: t.u(220) * enter, height: t.u(12), background: t.palette.accent }} />
            {aside && <div style={{ maxWidth: width * 0.5 }}>{aside}</div>}
          </div>
        </AbsoluteFill>
      );
    }
    case 'minimal': {
      const size = base * 0.62;
      return (
        <AbsoluteFill>
          {decor}{folioEl}
          <div style={{ position: 'absolute', left: M * 1.2, bottom: capPad + t.u(10), width: width * 0.5, display: 'flex', flexDirection: 'column', gap: t.u(20) }}>
            {kicker}
            <div style={{ width: t.u(80) * enter, height: 2, background: t.palette.ink }} />
            {main(size)}
            {aside}
          </div>
        </AbsoluteFill>
      );
    }
    case 'layered': {
      const size = base * 1.2;
      return (
        <AbsoluteFill>
          {decor}{folioEl}
          {keyword && (
            <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <div style={{ fontFamily: `'${t.type.display}'`, fontWeight: 900, fontSize: Math.min(height * 0.62, (width / Math.max(4, keyword.length)) * 1.75), letterSpacing: '-0.05em', lineHeight: 0.8, color: 'transparent', WebkitTextStroke: `${t.u(2.5)}px ${alpha(t.palette.accent, 0.5)}`, whiteSpace: 'nowrap', transform: `translateY(${(1 - enter) * 60}px) translateX(${(0.5 - drift) * t.u(120)}px)` }}>{caseText(t.typo, keyword)}</div>
            </AbsoluteFill>
          )}
          <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: `0 ${M}px ${capPad * 0.6}px`, gap: t.u(24), transform: `translateX(${(drift - 0.5) * t.u(30)}px)` }}>
            {kicker}
            <div style={{ maxWidth: width * 0.78, background: alpha(t.palette.bg, 0.0) }}>{main(size)}</div>
            {aside && <div style={{ maxWidth: width * 0.5 }}>{aside}</div>}
          </AbsoluteFill>
        </AbsoluteFill>
      );
    }
    case 'spatial': {
      const size = base * 0.95;
      const ry = -16 + 10 * drift, rx = 6 - 4 * drift;
      return (
        <AbsoluteFill style={{ perspective: 1600 }}>
          {decor}{folioEl}
          <AbsoluteFill style={{ transformStyle: 'preserve-3d', transform: `rotateY(${ry * clamp(enter)}deg) rotateX(${rx * clamp(enter)}deg) translateZ(${(1 - enter) * -300}px)`, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: `0 ${M * 1.3}px ${capPad * 0.6}px`, gap: t.u(26) }}>
            <div style={{ transform: 'translateZ(80px)' }}>{kicker}</div>
            <div style={{ maxWidth: width * 0.74, transform: 'translateZ(0px)' }}>{main(size)}</div>
            {aside && <div style={{ maxWidth: width * 0.5, transform: 'translateZ(-60px)', opacity: 0.9 }}>{aside}</div>}
            <div style={{ position: 'absolute', left: M * 1.3, right: M, bottom: capPad * 0.9, height: 2, background: alpha(t.palette.accent, 0.5), transform: 'translateZ(-120px)' }} />
          </AbsoluteFill>
        </AbsoluteFill>
      );
    }
    default: {
      // editorialGrid
      const size = base * 0.92;
      const col = (width - M * 2) / 12;
      return (
        <AbsoluteFill>
          {decor}{folioEl}
          <div style={{ position: 'absolute', left: M, top: height * 0.22, width: col * 3 - t.u(30) }}>{kicker}</div>
          <div style={{ position: 'absolute', left: M + col * (t.vertical ? 0 : 3), top: t.vertical ? height * 0.3 : height * 0.2, width: col * (t.vertical ? 12 : 8.5), display: 'flex', flexDirection: 'column', gap: t.u(28) }}>
            {main(size)}
            {aside && <div style={{ width: col * 5.5, borderTop: `1.5px solid ${alpha(t.palette.ink, 0.18)}`, paddingTop: t.u(18) }}>{aside}</div>}
          </div>
        </AbsoluteFill>
      );
    }
  }
};
