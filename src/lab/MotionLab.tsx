/**
 * MotionLab — visual regression reel of the motion library. Each 4s cell demos one family under a
 * different style preset, labelled with the component names. Used by QC (contact sheet) and for review.
 */
import React from 'react';
import { AbsoluteFill, Sequence, useVideoConfig, useCurrentFrame } from 'remotion';
import { TransitionSeries } from '@remotion/transitions';
import { ThemeProvider, useTheme } from '../design/theme';
import { ensureFonts, ALL_FAMILIES } from '../design/fonts';
import { StyleName } from '../design/styles';
import { StyleBackground, AuroraBackground } from '../motion/graphics/Backgrounds';
import { WordReveal, CharReveal, ScrambleText, TypeOn, RotatingWords, HighlightText, Misregister, MaskLines } from '../motion/typography';
import { buildTransition } from '../motion/transitions/factory';
import { Camera, ParallaxLayer } from '../motion/camera/Camera';
import { ParticleField } from '../motion/graphics/ParticleField';
import { ShapeMorph, SHAPES } from '../motion/graphics/ShapeMorph';
import { DrawPath } from '../motion/graphics/LineDraw';
import { HalftoneField, PulseRings } from '../motion/graphics/Geometry';
import { BarChart, LineChart, DonutChart } from '../motion/infographics/Charts';
import { CountUp, RollingDigits } from '../motion/infographics/Numbers';
import { Timeline } from '../motion/infographics/Diagrams';
import { WorldMap } from '../motion/infographics/WorldMap';
import { LightRays, Bokeh, Glow, FilmGrain, Vignette } from '../motion/effects/Effects';
import { DrawIcon } from '../motion/svg/DrawIcon';
import { Crowd, IsoBlock } from '../motion/svg/Illustrations';
import { ThreeStage, ParticleSphere, FloatingSolids } from '../motion/three/ThreeScenes';
import { TransitionKind } from '../design/styles';

ensureFonts([...ALL_FAMILIES]);

const CELL = 120; // frames per cell

const Label: React.FC<{ cat: string; name: string }> = ({ cat, name }) => {
  const t = useTheme();
  return (
    <div style={{ position: 'absolute', left: t.u(48), top: t.u(36), fontFamily: `'${t.type.mono}'`, fontSize: t.u(20), letterSpacing: '0.14em', color: t.palette.muted, zIndex: 10 }}>
      <span style={{ color: t.palette.accent }}>{cat}</span> · {name} · <span style={{ opacity: 0.7 }}>{t.name}</span>
    </div>
  );
};

const Cell: React.FC<{ style: StyleName; cat: string; name: string; children: React.ReactNode; bg?: boolean }> = ({ style, cat, name, children, bg = true }) => (
  <ThemeProvider style={style}>
    <AbsoluteFill>
      {bg && <StyleBackground />}
      {children}
      <Label cat={cat} name={name} />
    </AbsoluteFill>
  </ThemeProvider>
);

const center: React.CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 40 };

const TypeCell: React.FC = () => {
  const t = useTheme();
  const disp = { fontFamily: `'${t.type.display}'`, fontWeight: t.type.displayWeight, fontSize: t.u(110), color: t.palette.ink, letterSpacing: `${t.type.displayTracking}em`, lineHeight: 1 };
  return (
    <AbsoluteFill style={{ ...center, padding: t.u(120) }}>
      <div style={disp}><WordReveal text="Kelimeler sesle birlikte" mode="mask" start={4} emphasis={[2]} /></div>
      <div style={{ ...disp, fontSize: t.u(80) }}><CharReveal text="Ğ Ş İ ı Ç Ö Ü — Türkçe" start={20} mode="flip" order="center" /></div>
      <div style={{ ...disp, fontSize: t.u(60), fontFamily: `'${t.type.mono}'` }}><ScrambleText text="SİNYAL / GÜRÜLTÜ" start={40} scrambleColor={t.palette.accent} /></div>
      <div style={{ fontFamily: `'${t.type.body}'`, fontSize: t.u(44), color: t.palette.ink }}>Biz daha <RotatingWords words={['hızlı', 'net', 'cesur']} changeFrames={[0, 60, 90]} /> anlatırız</div>
    </AbsoluteFill>
  );
};

const HighlightCell: React.FC = () => {
  const t = useTheme();
  return (
    <AbsoluteFill style={{ ...center, padding: t.u(160), alignItems: 'flex-start' }}>
      <MaskLines start={2} lines={['Editoryal başlık', 'maske arkasından gelir']} lineStyle={{ fontFamily: `'${t.type.display}'`, fontSize: t.u(96), color: t.palette.ink, lineHeight: 1.05 }} />
      <HighlightText text="Önemli kelimeler anlatımla aynı anda vurgulanır ve dikkat doğru yere yönelir." highlights={[{ index: 1, at: 30, kind: 'marker' }, { index: 5, at: 50, kind: 'underline' }, { index: 7, at: 70, kind: 'circle' }, { index: 10, at: 88, kind: 'box' }]} style={{ fontFamily: `'${t.type.body}'`, fontSize: t.u(46), color: t.palette.ink, maxWidth: t.u(1400) }} />
      <div style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(34), color: t.palette.accent }}><TypeOn text="> render --preset 4k --fps 60" start={20} cps={18} /></div>
    </AbsoluteFill>
  );
};

const KineticCell: React.FC = () => {
  const t = useTheme();
  return (
    <AbsoluteFill style={{ ...center }}>
      <Misregister hits={[10, 40, 70]} colors={[t.palette.accent2, t.palette.accent]}>
        <div style={{ fontFamily: `'${t.type.display}'`, fontSize: t.u(220), color: t.palette.ink, letterSpacing: `${t.type.displayTracking}em`, lineHeight: 0.9, textAlign: 'center' }}>
          <WordReveal text="DUR VE BAK" mode="slam" start={8} stagger={14} align="center" emphasis={[2]} />
        </div>
      </Misregister>
    </AbsoluteFill>
  );
};

const TransitionsCell: React.FC<{ kinds: TransitionKind[] }> = ({ kinds }) => {
  const t = useTheme();
  const seg = Math.floor(CELL / kinds.length) + 12;
  const colors = [t.palette.surface, t.palette.accent, t.palette.surface2, t.palette.accent2, t.palette.bg2];
  return (
    <TransitionSeries>
      {kinds.flatMap((k, i) => {
        const tr = buildTransition({ kind: k, durationFrames: 12 }, { accent: t.palette.accent, defaultDuration: 12 });
        const els: React.ReactNode[] = [];
        if (i > 0) els.push(<TransitionSeries.Transition key={'t' + i} presentation={tr.presentation} timing={tr.timing} />);
        els.push(
          <TransitionSeries.Sequence key={'s' + i} durationInFrames={seg}>
            <AbsoluteFill style={{ background: colors[i % colors.length], ...center }}>
              <div style={{ fontFamily: `'${t.type.display}'`, fontSize: t.u(120), color: i % 2 ? t.palette.bg : t.palette.ink }}>{k}</div>
            </AbsoluteFill>
          </TransitionSeries.Sequence>,
        );
        return els;
      })}
    </TransitionSeries>
  );
};

const CameraCell: React.FC = () => {
  const t = useTheme();
  return (
    <Camera keys={[{ frame: 0, zoom: 1, x: -200 }, { frame: 60, zoom: 1.35, x: 120, y: -40 }, { frame: 110, zoom: 1.1, x: 0, rotate: -2 }]} mode="spring">
      <ParallaxLayer depth={0.3}><AuroraBackground /></ParallaxLayer>
      <ParallaxLayer depth={0.6}><ParticleField mode="drift" count={200} color={t.palette.ink} opacity={0.5} /></ParallaxLayer>
      <ParallaxLayer depth={1}><AbsoluteFill style={center}><div style={{ fontFamily: `'${t.type.display}'`, fontSize: t.u(140), color: t.palette.ink }}>Parallax</div></AbsoluteFill></ParallaxLayer>
      <ParallaxLayer depth={1.6} blurByDepth><Bokeh count={10} color={t.palette.highlight} opacity={0.3} /></ParallaxLayer>
    </Camera>
  );
};

const GraphicsCell: React.FC = () => {
  const t = useTheme();
  const { width, height } = useVideoConfig();
  const cx = width * 0.3, cy = height / 2, r = t.u(220);
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={width} height={height}>
        <ShapeMorph shapes={[SHAPES.circle(cx, cy, r), SHAPES.rect(cx, cy, r * 1.7, r * 1.7, 30), SHAPES.star(cx, cy, r * 1.1, 6), SHAPES.blob(cx, cy, r, 3)]} at={[15, 45, 75]} duration={22} fill={t.palette.accent} />
        <DrawPath d={`M ${width * 0.55} ${height * 0.7} C ${width * 0.65} ${height * 0.2}, ${width * 0.75} ${height * 0.9}, ${width * 0.9} ${height * 0.3}`} stroke={t.palette.ink} strokeWidth={6} start={10} duration={60} head />
        <PulseRings cx={width * 0.72} cy={height * 0.5} start={0} maxR={260} />
      </svg>
      <div style={{ position: 'absolute', right: 0, top: 0, width: width * 0.45, height: height * 0.4, overflow: 'hidden', opacity: 0.6 }}>
        <HalftoneField width={width * 0.45} height={height * 0.4} cols={30} rows={12} focus={[0.5 + 0.4 * Math.sin(frame / 20), 0.5]} radius={0.5} />
      </div>
    </AbsoluteFill>
  );
};

const ParticlesCell: React.FC = () => {
  const t = useTheme();
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ParticleField mode="stars" count={500} color={t.palette.ink} />
      <ParticleField mode="converge" count={600} colors={[t.palette.accent, t.palette.accent2]} t={Math.min(1, frame / 80)} focus={[0.5, 0.5]} size={[1, 3]} />
      <LightRays x={50} y={50} color={t.palette.highlight} intensity={0.2} />
    </AbsoluteFill>
  );
};

const ChartsCell: React.FC = () => {
  const t = useTheme();
  return (
    <AbsoluteFill style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', padding: t.u(100) }}>
      <BarChart data={[{ label: '2021', value: 32 }, { label: '2022', value: 48 }, { label: '2023', value: 61 }, { label: '2024', value: 87, highlight: true }]} width={t.u(700)} height={t.u(560)} start={6} valueSuffix="%" />
      <LineChart series={[{ name: 'Gelir', points: [12, 18, 15, 26, 31, 44], highlight: true }, { name: 'Gider', points: [10, 12, 14, 15, 17, 19] }]} labels={['O', 'Ş', 'M', 'N', 'M', 'H']} width={t.u(760)} height={t.u(560)} start={10} duration={70} />
    </AbsoluteFill>
  );
};

const NumbersCell: React.FC = () => {
  const t = useTheme();
  return (
    <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', flexDirection: 'row', padding: t.u(100) }}>
      <DonutChart data={[{ label: 'A', value: 62, highlight: true }, { label: 'B', value: 23 }, { label: 'C', value: 15 }]} size={t.u(520)} start={4} centerLabel={<span style={{ fontFamily: `'${t.type.display}'`, fontSize: t.u(100), color: t.palette.ink }}><CountUp to={62} start={4} duration={45} suffix="%" /></span>} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
        <div style={{ fontFamily: `'${t.type.display}'`, fontSize: t.u(150), color: t.palette.accent }}><CountUp to={1250000} start={10} duration={60} /></div>
        <div style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(110), color: t.palette.ink }}><RollingDigits value="2026" start={10} /></div>
        <Crowd cols={10} rows={2} width={t.u(700)} height={t.u(200)} highlight={7} at={20} />
      </div>
    </AbsoluteFill>
  );
};

const TimelineCell: React.FC = () => {
  const t = useTheme();
  const { width } = useVideoConfig();
  return (
    <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Timeline width={width * 0.86} height={t.u(600)} start={2} events={[{ label: '1969', title: 'ARPANET', at: 20 }, { label: '1991', title: 'Web', at: 45 }, { label: '2007', title: 'Akıllı telefon', at: 70 }, { label: '2022', title: 'Üretken YZ', at: 95 }]} />
    </AbsoluteFill>
  );
};

const MapCell: React.FC = () => {
  const t = useTheme();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <WorldMap width={width * 0.9} height={height * 0.8} start={0} highlight={[{ name: 'Turkey', at: 20 }, { name: 'Brazil', at: 35 }, { name: 'Japan', at: 50 }]} pins={[{ lon: 28.97, lat: 41.0, label: 'İstanbul', at: 25 }]} arcs={[{ from: [28.97, 41.0], to: [139.7, 35.7], at: 55, duration: 40 }, { from: [28.97, 41.0], to: [-46.6, -23.5], at: 60, duration: 40 }]} />
    </AbsoluteFill>
  );
};

const IconsCell: React.FC = () => {
  const t = useTheme();
  const names = ['Brain', 'Globe', 'Rocket', 'ShieldCheck', 'ChartLine', 'Users', 'Leaf', 'Cpu', 'Scale', 'Lightbulb', 'Database', 'Clock'];
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ ...center }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: t.u(60) }}>
        {names.map((n, i) => <Glow key={n} color={t.palette.accent} radius={14} strength={0.3}><DrawIcon name={n} size={t.u(110)} color={i % 4 === 0 ? t.palette.accent : t.palette.ink} start={4 + i * 4} /></Glow>)}
      </div>
      <svg width={width} height={height * 0.3} style={{ position: 'absolute', bottom: 0 }}>{[0, 1, 2, 3, 4].map((i) => <IsoBlock key={i} x={width * 0.4 + i * 70} y={height * 0.25 - i * 20} w={50} d={50} h={40 + i * 30} color={t.palette.series[i]} at={40 + i * 6} />)}</svg>
    </AbsoluteFill>
  );
};

const ThreeCell: React.FC<{ kind: 'globe' | 'solids' }> = ({ kind }) => {
  const t = useTheme();
  return (
    <ThreeStage>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 6]} intensity={1.8} />
      {kind === 'globe' ? <ParticleSphere color={t.palette.accent} assembleAt={0} assembleFrames={70} /> : <FloatingSolids colors={[t.palette.accent, t.palette.accent2, t.palette.ink]} />}
    </ThreeStage>
  );
};

export const MotionLab: React.FC = () => {
  const cells: Array<[StyleName, string, string, React.ReactNode, boolean?]> = [
    ['cinematic', 'TYPOGRAPHY', 'WordReveal · CharReveal · Scramble · RotatingWords', <TypeCell />],
    ['editorial', 'TYPOGRAPHY', 'MaskLines · HighlightText · TypeOn', <HighlightCell />],
    ['experimental', 'KINETIC', 'slam · Misregister', <KineticCell />],
    ['premium', 'TRANSITIONS', 'blurDissolve · zoomThrough · whipPan · iris · shapeWipe', <TransitionsCell kinds={['blurDissolve', 'zoomThrough', 'whipPan', 'iris', 'shapeWipe']} />, false],
    ['abstract', 'TRANSITIONS', 'glitch · splitPanels · lightSweep · cube · maskReveal · pixel · ink', <TransitionsCell kinds={['glitch', 'splitPanels', 'lightSweep', 'cube', 'maskReveal', 'pixelDissolve', 'inkBleed']} />, false],
    ['cinematic', 'CAMERA', 'Camera(spring) · ParallaxLayer · depth blur', <CameraCell />, false],
    ['minimalist', 'GRAPHICS', 'ShapeMorph · DrawPath · PulseRings · Halftone', <GraphicsCell />],
    ['technical', 'PARTICLES', 'stars · converge · LightRays', <ParticlesCell />],
    ['infographic', 'DATA', 'BarChart · LineChart', <ChartsCell />],
    ['premium', 'DATA', 'DonutChart · CountUp · RollingDigits · Crowd', <NumbersCell />],
    ['documentary', 'DIAGRAM', 'Timeline', <TimelineCell />],
    ['documentary', 'MAP', 'WorldMap · pins · arcs', <MapCell />],
    ['illustrative', 'SVG', 'DrawIcon (Lucide) · IsoBlock', <IconsCell />],
    ['technical', '3D', 'ParticleSphere (R3F)', <ThreeCell kind="globe" />],
    ['dramatic', '3D', 'FloatingSolids (R3F)', <ThreeCell kind="solids" />],
  ];
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {cells.map(([style, cat, name, el, bg], i) => (
        <Sequence key={i} from={i * CELL} durationInFrames={CELL} name={`${cat} ${name}`}>
          <Cell style={style} cat={cat} name={name} bg={bg !== false}>{el}</Cell>
        </Sequence>
      ))}
      <ThemeProvider style="cinematic"><FilmGrain amount={0.03} /><Vignette amount={0.25} /></ThemeProvider>
    </AbsoluteFill>
  );
};
