/**
 * Veri tabanlı sahne kütüphanesi. Storyboard yalnızca VERİ yazar: { type, props } ve zamanlar seslendirmedeki ifadelerdir.
 * Panel sahneleri (Search/Table/Form/Phone) okunaklı; diğerleri Energy katmanıyla yüksek tempolu.
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, R, SHADOW, alpha } from '../themes/brand';
import { SPRING, TICK, useTick } from '../animations/motion';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';
import { springStep } from '../core/springs';
import { AnimatedCursor, DynamicCamera, MobilePhoneSimulation, SearchInteraction } from '../components/Interface';
import { AnimatedChart, AnimatedTimeline, BankAccountSimulation, DataTable, DocumentHighlight, FinancialCalculation, LegalDocument, OfficialSourcePanel, StatusPill, StepIntro, SummaryChecklist, Tone, WarningPanel } from '../components/Document';
import { Sfx, TypingSfx } from '../components/System';
import { Flash, GlowField, LightSweep, Particles, RingBurst, SlamText, Streaks, TiltCard, punchAt, shakeAt } from '../components/Fx';
import { Energy, Flow, Headline, Icon, IconName, InfoCard, Kicker, Note, Tile, fadeIn, fadeOut, sp } from './ui';
import { PortalStage, PortalSpec } from './Portal';
import { At, useAt } from './time';
import { BLOCKS, BlockBg, BlockName, DisplayType, SerifLine } from '../components/Editorial';
import { Montage } from './montage';
import { CATALOG } from '../catalog';

export type Accent = { a: string; b: string; mode?: 'dark' | 'light' };
const ThemeCtx = React.createContext<Accent>({ a: C.blue, b: C.green });
export const ThemeProvider = ThemeCtx.Provider;
const useAccent = () => React.useContext(ThemeCtx);

/* ───────────────────────── HOOK (koyu, görsel şölen) ───────────────────────── */
export type Beat = { text: string; at: At; color?: string; size?: number; hit?: boolean };
export type HookItem = { icon?: IconName; label: string; sub?: string; color?: string; at: At };
export type HookProps = { mode: 'reveal' | 'alarm' | 'countdown' | 'stack' | 'phone' | 'split'; beats: Beat[]; reveal?: { text: string; at: At; color?: string; sub?: string }; items?: HookItem[]; count?: { from: number; to: number; at: At; until: At; suffix?: string }; riser?: boolean };

/** açık temada pastel vurgu renklerini okunur tonlara çevir */
const STRONG: Record<string, string> = { '#4ADE80': C.green, '#86EFAC': C.green, '#F87171': C.red, '#FCA5A5': C.red, '#FDE68A': C.amber, '#FCD34D': C.amber, '#FBBF24': C.amber, '#93C5FD': C.blue, '#60A5FA': C.blue, '#5EEAD4': '#0F766E', '#C4B5FD': '#6D28D9', '#D8B4FE': '#7E22CE', '#FDBA74': '#C2410C', '#F9A8D4': '#BE185D', '#A5B4FC': '#4338CA', '#7DD3FC': '#0369A1', '#67E8F9': '#0E7490' };
export const useLight = () => React.useContext(ThemeCtx).mode === 'light';
const strong = (c: string | undefined, light: boolean) => (c && light ? STRONG[c.toUpperCase()] ?? c : c);
const Glass: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; tint?: string }> = ({ children, style, tint = '#93C5FD' }) => {
  const L = useLight();
  if (L) { const tc = strong(tint, true)!; return <div style={{ borderRadius: 28, background: C.white, border: `2px solid ${alpha(tc, 0.35)}`, boxShadow: `0 30px 70px ${alpha(C.ink, 0.14)}, 0 0 0 6px ${alpha(tc, 0.06)}`, color: C.ink, fontFamily: F.ui, ...style }}>{children}</div>; }
  return <div style={{ borderRadius: 28, background: `linear-gradient(150deg, ${alpha('#FFFFFF', 0.14)}, ${alpha('#FFFFFF', 0.04)})`, border: `1.5px solid ${alpha(tint, 0.4)}`, boxShadow: `0 30px 80px rgba(0,0,0,0.45), inset 0 1px 0 ${alpha('#FFFFFF', 0.25)}, 0 0 60px ${alpha(tint, 0.18)}`, color: '#fff', fontFamily: F.ui, ...style }}>{children}</div>;
};

const Scramble: React.FC<{ text: string; at: number; settle: number; size: number; color: string }> = ({ text, at, settle, size, color }) => {
  const t = useTick(); if (t < at) return null;
  const pool = '0123456789';
  const out = text.split('').map((ch, i) => (ch === ' ' || t >= settle + i * 2 ? ch : pool[Math.floor((t * 5 + i * 7) % pool.length)])).join('');
  return <div style={{ fontFamily: F.head, fontWeight: 800, fontSize: size, color, letterSpacing: '-0.03em', textShadow: `0 0 70px ${alpha(color, 0.75)}`, fontVariantNumeric: 'tabular-nums', transform: `scale(${0.7 + 0.3 * springStep((t - at) / TICK, SPRING.pop)})`, whiteSpace: 'nowrap' }}>{out}</div>;
};

export const Hook: React.FC<HookProps> = ({ mode, beats, reveal: reveal0, items: items0 = [], count, riser = true }) => {
  let reveal = reveal0; let items = items0;
  const { T } = useAt(); const t = useTick(); const acc = useAccent(); const L = acc.mode === 'light';
  const bs = beats.map((b) => ({ ...b, t0: T(b.at), color: strong(b.color, L) }));
  if (reveal) reveal = { ...reveal, color: strong(reveal.color, L) };
  items = items.map((x) => ({ ...x, color: strong(x.color, L) }));
  const cur = bs.reduce((k, b, i) => (t >= b.t0 - 2 ? i : k), 0);
  const rAt = reveal ? T(reveal.at) : 1e9; const its = items.map((x) => ({ ...x, t0: T(x.at) }));
  const hits = [...bs.filter((b) => b.hit !== false).map((b) => b.t0), ...(reveal ? [rAt] : [])];
  const s = shakeAt(t, hits, mode === 'alarm' ? 24 : 18); const z = punchAt(t, hits, 0.05) * (1 + (t / TICK) * 0.012);
  const hue = mode === 'alarm' ? '#DC2626' : acc.a; const hue2 = mode === 'alarm' ? '#7F1D1D' : mode === 'split' ? '#DC2626' : acc.b;
  const beat = bs[cur]; const words = beat.text.split(' ');
  const center = mode === 'reveal' || mode === 'alarm' || mode === 'countdown';
  return (
    <AbsoluteFill>
      <GlowField hue={hue} hue2={hue2} intensity={mode === 'alarm' ? 1.2 : 1} light={L} />
      <Particles n={60} seed={'h' + beats[0].text} color={L ? acc.a : mode === 'alarm' ? '#FCA5A5' : '#93C5FD'} speed={1.5} burstAt={rAt < 1e9 ? rAt : undefined} />
      <AbsoluteFill style={{ transform: `translate(${s.x}px, ${s.y}px) rotate(${s.r}deg) scale(${z})` }}>
        {/* beat lines: each beat replaces the previous one */}
        <div key={cur} style={{ position: 'absolute', left: 0, right: 0, top: center ? (t >= rAt ? 150 : 330) : 110, textAlign: 'center', transition: 'none' }}>
          <SlamText color={L ? C.ink : '#fff'} size={beat.size ?? (center && t < rAt ? (its.length && mode !== 'countdown' ? 100 : 120) : 84)} words={words.map((w, i) => ({ text: w, at: beat.t0 + i * 2.2, color: beat.color && i === words.length - 1 ? beat.color : undefined, glow: !!beat.color && i === words.length - 1 }))} maxWidth={its.length && (mode === 'reveal' || mode === 'alarm') ? 1250 : 1650} style={{ margin: '0 auto' }} />
        </div>
        {mode === 'alarm' && (() => { const pulse = 1 + 0.06 * Math.sin(t / 3); return (
          <div style={{ position: 'absolute', left: 960 - 150, top: t >= rAt ? 640 : 120, width: 300, height: 300, borderRadius: 999, background: 'radial-gradient(circle, rgba(248,113,113,0.5), rgba(127,29,29,0.1) 70%)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pulse * (t >= rAt ? 0.7 : 1)})`, opacity: t >= rAt ? 0.9 : 1, filter: 'drop-shadow(0 0 40px #EF4444)' }}><Icon name="alert" size={170} color={L ? C.red : "#FEE2E2"} stroke={1.8} /></div>); })()}
        {mode === 'countdown' && count && (() => { const a = T(count.at), u = T(count.until); const p = EASE.cubicInOut(clamp((t - a) / Math.max(1, u - a))); const v = Math.round(count.from + (count.to - count.from) * p); return t >= a - 2 && t < rAt ? (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 240, color: L ? C.amber : '#FDE68A', textShadow: L ? 'none' : '0 0 80px rgba(250,204,21,0.6)', fontVariantNumeric: 'tabular-nums' }}>{v}{count.suffix ?? ''}</div>) : null; })()}
        {mode === 'reveal' && reveal && <div style={{ position: 'absolute', left: 0, right: 0, top: 420, display: 'flex', justifyContent: 'center' }}><Scramble text={reveal.text} at={rAt} settle={rAt + 8} size={230} color={reveal.color ?? (L ? C.green : '#4ADE80')} /></div>}
        {mode !== 'reveal' && reveal && t >= rAt && <div style={{ position: 'absolute', left: 0, right: 0, top: mode === 'alarm' ? 360 : 420, textAlign: 'center' }}><SlamText size={150} color={L ? C.ink : '#fff'} words={[{ text: reveal.text, at: rAt, color: reveal.color ?? (L ? C.amber : '#FDE68A'), glow: !L }]} /></div>}
        {reveal?.sub && t >= rAt + 8 && <div style={{ position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', fontFamily: F.ui, fontWeight: 700, fontSize: 40, color: L ? C.muted : '#CBD5E1', opacity: fadeIn(t, rAt + 8) }}>{reveal.sub}</div>}
        {mode === 'stack' && <div style={{ position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', gap: 28, perspective: 1400 }}>
          {its.map((x, i) => { const p = springStep((t - x.t0) / TICK, SPRING.pop); const col = x.color ?? acc.a; return (
            <div key={i} style={{ opacity: clamp((t - x.t0) / 4), transform: `translateY(${(1 - p) * 260}px) rotateY(${(i - (its.length - 1) / 2) * 10}deg) scale(${0.8 + 0.2 * p})` }}>
              <Glass tint={col} style={{ width: 300, height: 300, padding: 30, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div style={{ fontFamily: F.head, fontWeight: 800, fontSize: 80, color: col, lineHeight: 1 }}>{i + 1}</div>
                {x.icon && <Icon name={x.icon} size={60} color={col} />}
                <div><div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.15 }}>{x.label}</div>{x.sub && <div style={{ fontSize: 20, color: L ? C.muted : '#CBD5E1', marginTop: 4 }}>{x.sub}</div>}</div>
              </Glass>
            </div>); })}
        </div>}
        {(mode === 'reveal' || mode === 'alarm' || mode === 'countdown') && its.map((x, i) => { const pos = [[110, 560], [1530, 520], [1520, 770], [120, 790]][i % 4]; const col = x.color ?? acc.a; return (
          <div key={i} style={{ position: 'absolute', left: pos[0], top: pos[1] }}><TiltCard at={x.t0} depth={0.8 + i * 0.6}>
            <Glass tint={col} style={{ width: 280, padding: '24px 26px', display: 'flex', alignItems: 'center', gap: 16 }}>
              {x.icon && <div style={{ width: 64, height: 64, borderRadius: 18, background: alpha(col, 0.22), display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={x.icon} size={38} color={col} /></div>}
              <div><div style={{ fontSize: 28, fontWeight: 800 }}>{x.label}</div>{x.sub && <div style={{ fontSize: 20, color: col, fontWeight: 700 }}>{x.sub}</div>}</div>
            </Glass></TiltCard></div>); })}
        {mode === 'phone' && <div style={{ position: 'absolute', left: 760, top: 250 }}>
          <div style={{ width: 400, height: 760, borderRadius: 60, background: '#0B1220', padding: 14, boxShadow: `0 0 0 2px ${alpha('#93C5FD', 0.4)}, 0 40px 120px rgba(0,0,0,0.6), 0 0 90px ${alpha(acc.a, 0.4)}`, transform: `rotate(${Math.sin(t / 40) * 2}deg)` }}>
            <div style={{ width: '100%', height: '100%', borderRadius: 48, background: 'linear-gradient(180deg,#1E293B,#0F172A)', padding: '70px 16px 0', overflow: 'hidden' }}>
              {its.map((x, i) => { const p = springStep((t - x.t0) / TICK, SPRING.pop); const col = x.color ?? acc.a; return t >= x.t0 - 1 ? (
                <div key={i} style={{ marginBottom: 14, padding: '16px 18px', borderRadius: 22, background: alpha('#FFFFFF', 0.12), border: `1px solid ${alpha(col, 0.5)}`, color: '#fff', fontFamily: F.ui, transform: `translateY(${(1 - p) * -60}px) scale(${0.9 + 0.1 * p})`, opacity: clamp(p * 2) }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 16, fontWeight: 700, color: col }}>{x.icon && <Icon name={x.icon} size={20} color={col} />}{x.sub ?? 'şimdi'}</div>
                  <div style={{ marginTop: 6, fontSize: 22, fontWeight: 700, lineHeight: 1.25 }}>{x.label}</div>
                </div>) : null; })}
            </div>
          </div>
        </div>}
        {mode === 'split' && its.length >= 2 && <div style={{ position: 'absolute', left: 140, right: 140, top: 340, display: 'flex', gap: 60, alignItems: 'stretch' }}>
          {its.slice(0, 2).map((x, i) => { const p = springStep((t - x.t0) / TICK, SPRING.pop); const col = x.color ?? (i ? (L ? C.green : '#4ADE80') : (L ? C.red : '#F87171')); return (
            <div key={i} style={{ flex: 1, opacity: clamp((t - x.t0) / 4), transform: `translateX(${(1 - p) * (i ? 200 : -200)}px)` }}>
              <Glass tint={col} style={{ height: 380, padding: 40, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 24 }}>
                {x.icon && <Icon name={x.icon} size={90} color={col} />}
                <div style={{ fontFamily: F.head, fontSize: 56, fontWeight: 800, color: col, lineHeight: 1.05 }}>{x.label}</div>
                {x.sub && <div style={{ fontSize: 30, color: L ? C.muted : '#E2E8F0', fontWeight: 600 }}>{x.sub}</div>}
              </Glass>
            </div>); })}
          <div style={{ position: 'absolute', left: '50%', top: 150, transform: 'translateX(-50%)', width: 110, height: 110, borderRadius: 99, background: L ? C.ink : '#fff', color: L ? '#fff' : C.ink, fontFamily: F.head, fontWeight: 800, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: L ? `0 20px 40px ${alpha(C.ink, 0.3)}` : '0 0 60px rgba(255,255,255,0.5)', opacity: fadeIn(t, its[1].t0) }}>VS</div>
        </div>}
      </AbsoluteFill>
      {hits.map((h, i) => <RingBurst key={i} at={h} color={L ? acc.a : mode === 'alarm' ? '#F87171' : '#93C5FD'} size={1100 + i * 100} />)}
      <Streaks at={bs[0].t0} /><LightSweep at={rAt < 1e9 ? rAt + 4 : bs[bs.length - 1].t0 + 6} />
      <Flash at={hits.filter((_, i) => i % 2 === 0 || i === hits.length - 1)} max={L ? 0.35 : 0.7} color={L ? acc.a : '#FFFFFF'} />
      {riser && <Sfx at={0} name="riser" volume={0.3} />}
      {hits.map((h, i) => <Sfx key={i} at={h} name="impact" volume={0.38} />)}
      {its.map((x, i) => <Sfx key={'i' + i} at={x.t0} name={mode === 'phone' ? 'notify' : 'swish'} volume={0.22} />)}
      {reveal && <Sfx at={rAt + 2} name="cash" volume={0.25} />}
    </AbsoluteFill>
  );
};

/* ───────────────────────── ADIM GİRİŞİ ───────────────────────── */
export type StepProps = { n: number; total: number; title: string; icon: IconName; color?: string; org?: string; variant?: 'orb' | 'giant' | 'poster' };
export const Step: React.FC<StepProps> = ({ n, total, title, icon, color, org, variant: v0 }) => {
  const acc = useAccent(); const col = color ?? acc.a; const t = useTick(); const words = title.split(' ');
  const variant = v0 ?? (n % 2 ? 'poster' : 'orb');
  if (variant === 'poster') {
    const blk: BlockName = (['coral', 'blue', 'black', 'lime', 'coral'] as BlockName[])[(n - 1) % 5]; const k = BLOCKS[blk];
    let nd = 1; while (nd < words.length && words.slice(0, nd + 1).join(' ').length <= 16) nd++;
    return (
      <AbsoluteFill>
        <BlockBg name={blk} />
        <div style={{ position: 'absolute', right: 70, top: 40, fontFamily: F.display, fontWeight: 900, fontStretch: '125%', fontSize: 640, lineHeight: 1, color: alpha(k.ink, 0.12), transform: `translateX(${(1 - EASE.expoOut(clamp(t / 12))) * 200}px)` }}>{String(n).padStart(2, '0')}</div>
        <div style={{ position: 'absolute', left: 150, top: 300, fontFamily: F.mono, fontSize: 24, letterSpacing: '0.24em', color: alpha(k.ink, 0.75), opacity: fadeIn(t, 0, 4) }}>ADIM {String(n).padStart(2, '0')} / {String(total).padStart(2, '0')}</div>
        <div style={{ position: 'absolute', left: 150, top: 360, width: 1600 }}><DisplayType text={words.slice(0, nd).join(' ')} at={2} size={150} color={k.ink} align="left" dot={k.accent} maxWidth={1500} /></div>
        {words.length > nd && <div style={{ position: 'absolute', left: 150, top: 540, width: 1600 }}><SerifLine text={words.slice(nd).join(' ')} at={8} size={78} color={k.ink} align="left" /></div>}
        {org && <div style={{ position: 'absolute', left: 150, top: 680, fontFamily: F.mono, fontSize: 22, letterSpacing: '0.16em', color: alpha(k.ink, 0.7), textTransform: 'uppercase', opacity: fadeIn(t, 12) }}>{org}</div>}
        <Sfx at={2} name="impact" volume={0.38} /><Sfx at={8} name="swish" volume={0.2} />
      </AbsoluteFill>
    );
  }
  const s = shakeAt(t, [2, 8 + words.length * 2], 16); const z = punchAt(t, [2], 0.05); const p = sp(t, 2, SPRING.pop);
  return (
    <AbsoluteFill>
      <Particles n={45} seed={'st' + n + title} color={col} speed={2} burstAt={2} />
      <AbsoluteFill style={{ transform: `translate(${s.x}px, ${s.y}px) rotate(${s.r}deg) scale(${z})` }}>
        {variant === 'giant' && <div style={{ position: 'absolute', right: 90, top: 60, fontFamily: F.head, fontWeight: 800, fontSize: 900, lineHeight: 1, color: alpha(col, 0.12), transform: `scale(${0.6 + 0.4 * p})` }}>{n}</div>}
        <div style={{ position: 'absolute', left: 150, top: 290 }}>
          <div style={{ display: 'inline-flex', padding: '14px 30px', borderRadius: 999, background: col, color: '#fff', fontFamily: F.head, fontWeight: 800, fontSize: 40, letterSpacing: '0.08em', boxShadow: `0 20px 50px ${alpha(col, 0.45)}`, transform: `scale(${2 - p})`, opacity: fadeIn(t, 0, 3) }}>ADIM {n}/{total}</div>
          <SlamText align="left" color={C.ink} size={84} maxWidth={variant === 'giant' ? 1500 : 1050} style={{ marginTop: 34 }} words={words.map((w, i) => ({ text: w, at: 6 + i * 2, color: i === words.length - 1 ? col : undefined }))} />
          {org && variant === 'giant' && <div style={{ marginTop: 26, fontFamily: F.ui, fontSize: 28, fontWeight: 700, color: C.muted, opacity: fadeIn(t, 12) }}>{org}</div>}
        </div>
        {variant === 'orb' && <div style={{ position: 'absolute', right: 190, top: 250, width: 480, height: 480 }}>
          <svg width={480} height={480} style={{ position: 'absolute', inset: 0, transform: `rotate(${t * 2}deg)` }}><circle cx={240} cy={240} r={226} fill="none" stroke={col} strokeWidth={5} strokeDasharray="18 22" opacity={0.6} /></svg>
          <div style={{ position: 'absolute', inset: 50, borderRadius: 999, background: `radial-gradient(circle at 35% 30%, #fff, ${alpha(col, 0.18)} 70%)`, boxShadow: `0 40px 90px ${alpha(col, 0.35)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.4 + 0.6 * p}) rotate(${(1 - p) * -30}deg)` }}><Icon name={icon} size={200} color={col} stroke={1.7} /></div>
          {org && <div style={{ position: 'absolute', left: -40, right: -40, top: 500, textAlign: 'center', fontFamily: F.ui, fontSize: 26, fontWeight: 700, color: C.muted, opacity: fadeIn(t, 12) }}>{org}</div>}
        </div>}
      </AbsoluteFill>
      <RingBurst at={2} x={variant === 'orb' ? 1490 : 400} y={490} color={col} size={1100} />
      <LightSweep at={10} opacity={0.7} /><Flash at={[2]} max={0.6} /><Sfx at={2} name="impact" volume={0.4} />
    </AbsoluteFill>
  );
};

/* ───────────────────────── PANEL: ARAMA ───────────────────────── */
export type SearchProps = { portal: string | PortalSpec; heading?: string; query: string; type: At; typeEnd?: At; results?: Array<{ title: string; org?: string }>; resultsAt?: At; click?: At; pick?: number; zoom?: boolean };
export const Search: React.FC<SearchProps> = ({ portal, heading = 'Size nasıl yardımcı olabiliriz?', query, type, typeEnd, results = [], resultsAt, click, pick = 0, zoom = true }) => {
  const { T } = useAt();
  const ty = T(type); const d = typeEnd !== undefined ? Math.max(10, T(typeEnd) - ty) : Math.min(54, Math.max(18, query.length * 1.6));
  const res = T(resultsAt, ty + d + 4); const ck = T(click, res + 20);
  const stage = (
    <PortalStage p={portal}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: F.head, fontSize: 36, fontWeight: 800, color: C.ink }}>{heading}</div>
      <SearchInteraction x={160} y={110} width={1280} query={query} typeAt={ty} typeFrames={d} resultsAt={results.length ? res : undefined} results={results} pickAt={ck - 8} pick={pick} />
      <AnimatedCursor keys={[{ frame: ty - 16, x: 1300, y: 420 }, { frame: ty - 6, x: 760, y: 146, click: true }, ...(results.length ? [{ frame: ck - 14, x: 680, y: 236 + pick * 92 }, { frame: ck - 4, x: 640, y: 236 + pick * 92, click: true }] : [])]} />
    </PortalStage>
  );
  return (
    <AbsoluteFill>
      {zoom ? <DynamicCamera width={1920} height={1080} keys={[{ frame: 0, x: 960, y: 540, zoom: 1 }, { frame: ty - 8, x: 960, y: 430, zoom: 1.25 }, { frame: res + 4, x: 960, y: 520, zoom: 1.1 }, { frame: ck + 8, x: 960, y: 540, zoom: 1 }]}>{stage}</DynamicCamera> : stage}
      <TypingSfx at={ty} chars={query.length} dur={d} />{results.length > 0 && <><Sfx at={res} name="pop" volume={0.18} /><Sfx at={ck + 1} name="click" /></>}
    </AbsoluteFill>
  );
};

/* ───────────────────────── PANEL: TABLO ───────────────────────── */
export type TableProps = { portal: string | PortalSpec; breadcrumb?: string; title: string; columns: string[]; widths?: number[]; rows: Array<{ cells: Array<string | { pill: string; tone: Tone; at?: At }>; at: At }>; cols?: Array<{ col: number; at: At }>; highlight?: { row: number; at: At }; note?: string };
export const Table: React.FC<TableProps> = ({ portal, breadcrumb, title, columns, widths, rows, cols = [], highlight, note = 'Temsilî kayıtlar' }) => {
  const { T } = useAt(); const t = useTick();
  const rowAt = rows.map((r) => T(r.at));
  return (
    <AbsoluteFill>
      <PortalStage p={portal} breadcrumb={breadcrumb}>
        <div style={{ position: 'absolute', left: 40, right: 40, top: 26 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <div style={{ fontFamily: F.head, fontSize: 30, fontWeight: 800, color: C.ink }}>{title}</div>
            <span style={{ fontFamily: F.ui, fontSize: 17, fontWeight: 700, color: C.amber }}>{note}</span>
          </div>
          <DataTable at={rowAt[0] - 6} rowAt={rowAt} widths={widths} fontSize={21} columns={columns} colAt={cols.map((c) => ({ col: c.col, at: T(c.at) }))}
            highlight={highlight ? { row: highlight.row, at: T(highlight.at) } : undefined}
            rows={rows.map((r) => r.cells.map((c) => (typeof c === 'string' ? c : <span style={{ opacity: c.at !== undefined ? fadeIn(t, T(c.at)) : 1 }}><StatusPill tone={c.tone}>{c.pill}</StatusPill></span>)))} />
        </div>
      </PortalStage>
      {rowAt.map((a, i) => <Sfx key={i} at={a} name="pop" volume={0.12} />)}
    </AbsoluteFill>
  );
};

/* ───────────────────────── PANEL: FORM ───────────────────────── */
export type FormProps = { portal: string | PortalSpec; breadcrumb?: string; title: string; fields: Array<{ label: string; value: string; at: At; mono?: boolean }>; checks?: Array<{ label: string; at: At }>; submit: { label: string; at: At }; success?: { title: string; sub?: string } };
export const Form: React.FC<FormProps> = ({ portal, breadcrumb, title, fields, checks = [], submit, success }) => {
  const { T } = useAt(); const t = useTick();
  const fa = fields.map((f) => T(f.at)); const ca = checks.map((c) => T(c.at)); const sa = T(submit.at); const done = t >= sa + 12;
  const rowH = 96; const y0 = 80;
  const first = fa[0] ?? ca[0] ?? sa;
  const cursor = [{ frame: first - 14, x: 1100, y: 500 }, ...fa.map((a, i) => ({ frame: a - 10, x: 560, y: y0 + 40 + i * rowH, click: true })), ...ca.map((a, i) => ({ frame: a - 10, x: 58, y: y0 + fields.length * rowH + 30 + i * 50, click: true })), { frame: sa - 12, x: 120, y: y0 + fields.length * rowH + checks.length * 50 + 70, click: true }];
  return (
    <AbsoluteFill>
      <PortalStage p={portal} breadcrumb={breadcrumb}>
        <div style={{ position: 'absolute', left: 40, top: 20, width: 940, fontFamily: F.ui }}>
          <div style={{ fontFamily: F.head, fontSize: 30, fontWeight: 800, color: C.ink }}>{title}</div>
          {fields.map((f, i) => { const n = Math.floor(clamp((t - fa[i]) / Math.min(26, f.value.length * 1.2)) * f.value.length); const hot = t >= fa[i] && t < (fa[i + 1] ?? ca[0] ?? sa);
            return (<div key={i} style={{ marginTop: 18, opacity: 0.5 + 0.5 * fadeIn(t, fa[i] - 20) }}>
              <div style={{ fontSize: 19, fontWeight: 650, color: C.muted }}>{f.label}</div>
              <div style={{ marginTop: 8, height: 58, borderRadius: 12, border: `2px solid ${hot ? C.blue : C.line}`, background: C.white, display: 'flex', alignItems: 'center', padding: '0 18px', fontSize: 23, color: C.ink, fontFamily: f.mono ? F.mono : F.ui, boxShadow: hot ? SHADOW.focus : 'none' }}>{f.value.slice(0, n)}</div>
            </div>); })}
          {checks.map((c, i) => { const on = t >= ca[i]; return (
            <div key={i} style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 14, fontSize: 21, color: C.ink2 }}>
              <span style={{ width: 30, height: 30, borderRadius: 8, border: `2.5px solid ${on ? C.green : C.line2}`, background: on ? C.green : C.white, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900 }}>{on ? '✓' : ''}</span>{c.label}
            </div>); })}
          <div style={{ marginTop: 26, display: 'inline-flex', padding: '18px 40px', borderRadius: 14, background: done ? C.green : C.blue, color: '#fff', fontWeight: 800, fontSize: 24 }}>{done ? '✓ ' + (success?.title ?? 'Gönderildi') : submit.label}</div>
          <AnimatedCursor keys={cursor} />
        </div>
      </PortalStage>
      {done && success && <div style={{ position: 'absolute', right: 190, top: 330, padding: '24px 30px', borderRadius: R.lg, background: C.white, boxShadow: SHADOW.float, borderLeft: `8px solid ${C.green}`, fontFamily: F.ui, display: 'flex', gap: 16, alignItems: 'center', opacity: fadeIn(t, sa + 12), transform: `translateY(${(1 - sp(t, sa + 12)) * 20}px)` }}>
        <Tile icon="check" color={C.green} size={60} /><div><div style={{ fontSize: 26, fontWeight: 800, color: C.ink }}>{success.title}</div>{success.sub && <div style={{ fontSize: 19, color: C.muted }}>{success.sub}</div>}</div></div>}
      {fa.map((a, i) => <TypingSfx key={i} at={a} chars={fields[i].value.length} dur={Math.min(26, fields[i].value.length * 1.2)} />)}
      {ca.map((a, i) => <Sfx key={'c' + i} at={a} name="click" />)}<Sfx at={sa + 1} name="click" /><Sfx at={sa + 12} name="success" volume={0.22} />
    </AbsoluteFill>
  );
};

/* ───────────────────────── PANEL: TELEFON UYGULAMASI ───────────────────────── */
export type PhoneProps = { app: string; appColor?: string; title?: string; items: Array<{ title: string; sub?: string; right?: string; tone?: Tone; at: At }>; tap?: { item: number; at: At; action?: string }; side?: Array<{ icon: IconName; title: string; sub?: string; at: At; color?: string }> };
export const Phone: React.FC<PhoneProps> = ({ app, appColor, title, items, tap, side = [] }) => {
  const { T } = useAt(); const t = useTick(); const acc = useAccent(); const col = appColor ?? acc.a;
  const ia = items.map((x) => T(x.at)); const ta = tap ? T(tap.at) : 1e9;
  const toneCol = (tn?: Tone) => (tn === 'danger' ? C.red : tn === 'ok' ? C.green : tn === 'warn' ? C.amber : C.ink);
  return (
    <AbsoluteFill>
      {title && <div style={{ position: 'absolute', left: 160, top: 150, width: 820 }}><Headline text={title} at={0} size={64} mark={[title.split(' ').slice(-1)[0]]} /></div>}
      <div style={{ position: 'absolute', left: side.length ? 1180 : 760, top: 120, opacity: fadeIn(t, -10), transform: `translateY(${(1 - sp(t, -10)) * 40}px)` }}>
        <MobilePhoneSimulation width={400}>
          <div style={{ background: col, color: '#fff', padding: '18px 22px', fontFamily: F.head, fontWeight: 800, fontSize: 24 }}>{app}</div>
          <div style={{ padding: 14 }}>
            {items.map((x, i) => { const p = sp(t, ia[i]); const hot = tap && tap.item === i && t >= ta; return (
              <div key={i} style={{ marginBottom: 10, padding: '14px 16px', borderRadius: 16, background: hot ? C.blueSoft : C.white, boxShadow: SHADOW.card, border: `1.5px solid ${hot ? C.blue : C.line}`, fontFamily: F.ui, display: 'flex', alignItems: 'center', gap: 10, opacity: fadeIn(t, ia[i], 5), transform: `translateX(${(1 - p) * 40}px)` }}>
                <div style={{ flex: 1 }}><div style={{ fontSize: 18, fontWeight: 750, color: C.ink }}>{x.title}</div>{x.sub && <div style={{ fontSize: 14, color: C.muted, marginTop: 2 }}>{x.sub}</div>}</div>
                {x.right && <div style={{ fontSize: 16, fontWeight: 800, color: toneCol(x.tone) }}>{x.right}</div>}
              </div>); })}
            {tap?.action && t >= ta && <div style={{ marginTop: 14, padding: '14px 0', borderRadius: 14, background: C.red, color: '#fff', textAlign: 'center', fontFamily: F.ui, fontWeight: 800, fontSize: 19, opacity: fadeIn(t, ta + 4), transform: `scale(${0.9 + 0.1 * sp(t, ta + 4, SPRING.pop)})` }}>{tap.action}</div>}
          </div>
        </MobilePhoneSimulation>
      </div>
      {side.length > 0 && <div style={{ position: 'absolute', left: 160, top: title ? 380 : 200, display: 'flex', flexDirection: 'column', gap: 22 }}>
        {side.map((x, i) => <InfoCard key={i} icon={x.icon} color={x.color ?? acc.a} title={x.title} sub={x.sub} at={T(x.at)} width={860} style={{ padding: 24 }} />)}
      </div>}
      {tap && <AnimatedCursor keys={[{ frame: ta - 18, x: (side.length ? 1180 : 760) + 330, y: 700 }, { frame: ta - 4, x: (side.length ? 1180 : 760) + 260, y: 190 + tap.item * 78, click: true }]} />}
      {ia.map((a, i) => <Sfx key={i} at={a} name="pop" volume={0.13} />)}{tap && <Sfx at={ta + 1} name="click" />}
    </AbsoluteFill>
  );
};

/* ───────────────────────── SMS / MESAJ ───────────────────────── */
export type SmsProps = { title?: string; messages: Array<{ from: string; text: string; at: At; scam?: boolean }>; verdict?: { text: string; at: At; tone?: Tone } };
export const Sms: React.FC<SmsProps> = ({ title, messages, verdict }) => {
  const { T } = useAt(); const t = useTick(); const ma = messages.map((m) => T(m.at)); const va = verdict ? T(verdict.at) : 1e9;
  return (
    <Energy hits={verdict ? [va] : []} flash={verdict ? [va] : []} particles={'sms' + messages[0].text.slice(0, 6)}>
      {title && <div style={{ position: 'absolute', left: 160, top: 160, width: 760 }}><Headline text={title} at={0} size={66} /></div>}
      <div style={{ position: 'absolute', left: title ? 1060 : 600, top: 150, width: 720, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {messages.map((m, i) => { const p = sp(t, ma[i], SPRING.pop); return t >= ma[i] - 1 ? (
          <div key={i} style={{ alignSelf: 'flex-start', maxWidth: 680, padding: '18px 24px', borderRadius: '26px 26px 26px 8px', background: C.white, boxShadow: SHADOW.float, fontFamily: F.ui, border: `2px solid ${m.scam && t >= va ? C.red : C.line}`, transform: `translateY(${(1 - p) * 30}px) scale(${0.92 + 0.08 * p})`, opacity: clamp(p * 2) }}>
            <div style={{ fontSize: 17, fontWeight: 800, color: m.scam && t >= va ? C.red : C.muted }}>{m.from}</div>
            <div style={{ marginTop: 6, fontSize: 25, color: C.ink, lineHeight: 1.35 }}>{m.text}</div>
          </div>) : null; })}
        {verdict && t >= va && <div style={{ marginTop: 10 }}><WarningPanel tone={verdict.tone ?? 'danger'} title={verdict.text} at={va} width={700} /></div>}
      </div>
      {ma.map((a, i) => <Sfx key={i} at={a} name="notify" volume={0.2} />)}
    </Energy>
  );
};

/* ───────────────────────── ENERJİK GÖVDE SAHNELERİ ───────────────────────── */
export type StatementProps = { kicker?: string; lines: Array<{ text: string; at: At; mark?: string[]; size?: number }>; big?: { text: string; at: At; color?: string; sub?: string }; icon?: IconName; hits?: At[] };
export const Statement: React.FC<StatementProps> = ({ kicker, lines, big, icon, hits = [] }) => {
  const { T } = useAt(); const t = useTick(); const acc = useAccent(); const ba = big ? T(big.at) : 1e9;
  const H = [...hits.map((h) => T(h)), ...(big ? [ba] : [])];
  return (
    <Energy hits={H} flash={big ? [ba] : []} particles={'stm' + lines[0].text.slice(0, 8)}>
      <div style={{ position: 'absolute', left: 160, top: big ? 150 : 260, width: big ? 1000 : 1600 }}>
        {kicker && <Kicker text={kicker} at={0} color={acc.a} />}
        {lines.map((l, i) => <Headline key={i} text={l.text} at={T(l.at)} size={l.size ?? 70} mark={l.mark} style={{ marginTop: 18 }} each={2} maxWidth={big ? 1000 : 1600} />)}
      </div>
      {big && <div style={{ position: 'absolute', right: 160, top: 240, width: 620, height: 560, borderRadius: 48, background: `linear-gradient(150deg, ${alpha(big.color ?? acc.a, 0.14)}, ${alpha(big.color ?? acc.a, 0.04)})`, border: `2px solid ${alpha(big.color ?? acc.a, 0.3)}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: fadeIn(t, ba - 6), transform: `scale(${0.8 + 0.2 * sp(t, ba - 6, SPRING.pop)}) rotate(${(1 - sp(t, ba - 6)) * 4}deg)` }}>
        {icon && <Icon name={icon} size={110} color={big.color ?? acc.a} stroke={1.8} />}
        <div style={{ fontFamily: F.head, fontWeight: 800, fontSize: big.text.length > 8 ? 96 : 150, color: big.color ?? acc.a, letterSpacing: '-0.04em', textAlign: 'center', lineHeight: 1 }}>{big.text}</div>
        {big.sub && <div style={{ fontFamily: F.ui, fontWeight: 700, fontSize: 28, color: C.muted, textAlign: 'center', padding: '0 30px' }}>{big.sub}</div>}
      </div>}
      {!big && icon && <div style={{ position: 'absolute', right: 200, top: 560, opacity: 0.9 }}><Tile icon={icon} color={acc.a} size={200} /></div>}
    </Energy>
  );
};

export type CardsProps = { title?: string; cards: Array<{ icon: IconName; title: string; sub?: string; at: At; color?: string; tone?: Tone }>; hits?: At[] };
export const Cards: React.FC<CardsProps> = ({ title, cards, hits = [] }) => {
  const { T } = useAt(); const acc = useAccent(); const n = cards.length; const cols = n <= 3 ? n : 2; const w = cols === 1 ? 1100 : cols === 2 ? 790 : 510;
  const toneCol = (tn?: Tone) => (tn === 'danger' ? C.red : tn === 'ok' ? C.green : tn === 'warn' ? C.amber : undefined);
  return (
    <Energy hits={hits.map((h) => T(h))} particles={'cd' + (title ?? cards[0].title)}>
      {title && <div style={{ position: 'absolute', left: 160, top: 150 }}><Headline text={title} at={0} size={64} mark={[title.split(' ').slice(-1)[0]]} maxWidth={1600} /></div>}
      <div style={{ position: 'absolute', left: 160, top: title ? 330 : 220, width: 1600, display: 'flex', flexWrap: 'wrap', gap: 40 }}>
        {cards.map((c, i) => <InfoCard key={i} icon={c.icon} color={c.color ?? toneCol(c.tone) ?? (i % 2 ? acc.b : acc.a)} title={c.title} sub={c.sub} at={T(c.at)} width={w} />)}
      </div>
      {cards.map((c, i) => <Sfx key={i} at={T(c.at)} name="pop" volume={0.18} />)}
    </Energy>
  );
};

export type FlowProps = { title?: string; nodes: Array<{ icon: IconName; title: string; sub?: string; at: At; color?: string }> };
export const FlowScene: React.FC<FlowProps> = ({ title, nodes }) => {
  const { T } = useAt(); const acc = useAccent(); const n = nodes.length; const nodeW = n <= 3 ? 470 : 360;
  const nn = nodes.map((x, i) => ({ ...x, at: T(x.at), color: x.color ?? [acc.a, C.amber, acc.b, C.blue][i % 4] }));
  return (
    <Energy hits={[nn[n - 1].at]} particles={'fl' + nodes[0].title}>
      {title && <div style={{ position: 'absolute', left: 160, top: 170 }}><Headline text={title} at={0} size={64} mark={[title.split(' ').slice(-1)[0]]} maxWidth={1600} /></div>}
      <div style={{ position: 'absolute', left: 160, top: title ? 430 : 380 }}><Flow width={1600} nodeW={nodeW} nodes={nn} /></div>
      {nn.map((x, i) => <Sfx key={i} at={x.at} name={i === n - 1 ? 'success' : 'swish'} volume={0.2} />)}
    </Energy>
  );
};

export type TimelineProps = { title?: string; points: Array<{ label: string; sub?: string; tone?: Tone; at: At }>; card?: { icon: IconName; title: string; sub?: string; at: At; color?: string } };
export const TimelineScene: React.FC<TimelineProps> = ({ title, points, card }) => {
  const { T } = useAt(); const a0 = T(points[0].at); const aN = T(points[points.length - 1].at);
  return (
    <Energy hits={[aN]} particles={'tl' + points[0].label}>
      {title && <div style={{ position: 'absolute', left: 160, top: 160 }}><Headline text={title} at={0} size={64} maxWidth={1600} /></div>}
      <div style={{ position: 'absolute', left: 140, top: title ? 340 : 280 }}><AnimatedTimeline width={1640} at={a0} each={(aN - a0) / Math.max(1, points.length - 1)} points={points} /></div>
      {card && <div style={{ position: 'absolute', left: 160, top: 640 }}><InfoCard icon={card.icon} color={card.color ?? C.green} title={card.title} sub={card.sub} at={T(card.at)} width={1100} /></div>}
    </Energy>
  );
};

export type CompareProps = { title?: string; wrong: { title: string; items: string[]; at: At }; right: { title: string; items: string[]; at: At } };
export const Compare: React.FC<CompareProps> = ({ title, wrong, right }) => {
  const { T } = useAt(); const t = useTick(); const wa = T(wrong.at), ra = T(right.at);
  const col = (side: typeof wrong, tone: 'danger' | 'ok', a: number) => { const p = sp(t, a); const c = tone === 'ok' ? C.green : C.red; return (
    <div style={{ flex: 1, padding: 40, borderRadius: R.lg, background: C.white, boxShadow: SHADOW.float, borderTop: `10px solid ${c}`, opacity: fadeIn(t, a), transform: `translateY(${(1 - p) * 40}px) rotate(${(1 - p) * (tone === 'ok' ? 2 : -2)}deg)`, fontFamily: F.ui }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 38, fontWeight: 800, color: c }}><span style={{ width: 50, height: 50, borderRadius: 99, background: c, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{tone === 'ok' ? '✓' : '✕'}</span>{side.title}</div>
      {side.items.map((it, i) => <div key={i} style={{ marginTop: 22, fontSize: 28, color: C.ink2, lineHeight: 1.4, opacity: fadeIn(t, a + 8 + i * 6) }}>• {it}</div>)}
    </div>); };
  return (
    <Energy hits={[wa, ra]} flash={[ra]} particles={'cp' + wrong.title}>
      {title && <div style={{ position: 'absolute', left: 160, top: 150 }}><Headline text={title} at={0} size={64} maxWidth={1600} /></div>}
      <div style={{ position: 'absolute', left: 160, right: 160, top: title ? 320 : 220, display: 'flex', gap: 44 }}>{col(wrong, 'danger', wa)}{col(right, 'ok', ra)}</div>
      <Sfx at={wa} name="alert" volume={0.25} /><Sfx at={ra} name="success" volume={0.25} />
    </Energy>
  );
};

export type DocProps = { title: string; subtitle?: string; body: string; highlight?: At; stamp?: { text: string; at: At }; signature?: boolean; side?: Array<{ icon: IconName; title: string; sub?: string; at: At; color?: string }>; at?: At };
/** body: metin; **çift yıldız** arası vurgulanır. */
export const Doc: React.FC<DocProps> = ({ title, subtitle, body, highlight, stamp, signature, side = [], at }) => {
  const { T } = useAt(); const acc = useAccent(); const a0 = T(at, 0); const ha = T(highlight, a0 + 30); const sa = stamp ? T(stamp.at) : undefined;
  const parts = body.split('**');
  return (
    <Energy hits={sa !== undefined ? [sa] : []} particles={'doc' + title}>
      <div style={{ position: 'absolute', left: side.length ? 150 : 460, top: 125 }}>
        <LegalDocument width={side.length ? 860 : 1000} height={790} title={title} subtitle={subtitle} at={a0} stampAt={sa} stamp={stamp?.text} signature={signature} badge="Temsilî örnek belge" fontSize={32}>
          {parts.map((p, i) => (i % 2 ? <DocumentHighlight key={i} at={ha + (i - 1) * 6}>{p}</DocumentHighlight> : <span key={i}>{p}</span>))}
        </LegalDocument>
      </div>
      {side.length > 0 && <div style={{ position: 'absolute', left: 1080, top: 200, display: 'flex', flexDirection: 'column', gap: 26 }}>
        {side.map((x, i) => <InfoCard key={i} icon={x.icon} color={x.color ?? acc.a} title={x.title} sub={x.sub} at={T(x.at)} width={700} style={{ padding: 26 }} />)}
      </div>}
      <Sfx at={a0} name="paper" volume={0.22} />{sa !== undefined && <Sfx at={sa} name="stamp" volume={0.35} />}
    </Energy>
  );
};

export type BankProps = { title?: string; label: string; amount: number; at: At; before?: number; side?: Array<{ icon: IconName; title: string; sub?: string; at: At; color?: string }> };
export const Bank: React.FC<BankProps> = ({ title, label, amount, at, before = 2340.5, side = [] }) => {
  const { T } = useAt(); const t = useTick(); const a = T(at); const acc = useAccent();
  return (
    <Energy hits={[a]} flash={[a]} particles={'bk' + label}>
      {title && <div style={{ position: 'absolute', left: 160, top: 160, width: 860 }}><Headline text={title} at={0} size={64} mark={[title.split(' ').slice(-1)[0]]} maxWidth={860} /></div>}
      {side.length > 0 && <div style={{ position: 'absolute', left: 160, top: title ? 400 : 220, display: 'flex', flexDirection: 'column', gap: 22 }}>{side.map((x, i) => <InfoCard key={i} icon={x.icon} color={x.color ?? acc.a} title={x.title} sub={x.sub} at={T(x.at)} width={820} style={{ padding: 24 }} />)}</div>}
      <div style={{ position: 'absolute', left: 1220, top: 130, opacity: fadeIn(t, a - 20), transform: `translateY(${(1 - sp(t, a - 20)) * 40}px)` }}>
        <MobilePhoneSimulation width={380}><BankAccountSimulation ibanMasked="TR•• •••• •••• •••• •••• •••• 00" balanceBefore={before} incoming={amount} incomingAt={a} incomingLabel={label} /></MobilePhoneSimulation>
      </div>
      <RingBurst at={a + 8} x={1410} y={420} color={C.green} size={700} />
      <Sfx at={a} name="notify" volume={0.25} /><Sfx at={a + 8} name="cash" volume={0.3} />
    </Energy>
  );
};

export type CalcProps = { title: string; items: Array<{ label: string; value: number }>; at: At; totalLabel?: string; note?: string; side?: string };
export const Calc: React.FC<CalcProps> = ({ title, items, at, totalLabel, note, side }) => {
  const { T } = useAt(); const t = useTick(); const a = T(at);
  return (
    <Energy hits={[a + items.length * 10 + 8]} particles={'calc' + title}>
      <div style={{ position: 'absolute', left: 160, top: 170, width: 820 }}><Headline text={title} at={0} size={64} maxWidth={820} />{side && <div style={{ marginTop: 26, fontFamily: F.ui, fontSize: 30, color: C.muted, lineHeight: 1.4, opacity: fadeIn(t, a) }}>{side}</div>}</div>
      <div style={{ position: 'absolute', left: 1080, top: 200 }}><FinancialCalculation items={items} at={a} totalLabel={totalLabel} note={note ?? 'Temsilî tutarlar'} width={680} /></div>
      <Sfx at={a + items.length * 10 + 8} name="cash" volume={0.3} />
    </Energy>
  );
};

export type WarnProps = { title: string; body?: string; at: At; tone?: Tone; big?: string };
export const Warn: React.FC<WarnProps> = ({ title, body, at, tone = 'danger', big = 'DİKKAT' }) => {
  const { T } = useAt(); const t = useTick(); const a = T(at); const col = tone === 'danger' ? C.red : tone === 'warn' ? C.amber : tone === 'ok' ? C.green : C.blue;
  return (
    <Energy hits={[a]} flash={[a]} amp={22} particles={'wr' + title}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, transparent 45%, ${alpha(col, 0.18 * (1 - clamp((t - a) / 30)))})` }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center' }}><SlamText size={150} color={col} words={[{ text: big, at: a, color: col }]} /></div>
      <div style={{ position: 'absolute', left: 310, top: 440 }}><WarningPanel tone={tone} title={title} body={body} at={a + 6} width={1300} /></div>
      <Sfx at={a} name="alert" volume={0.3} />
    </Energy>
  );
};

export type QuestionProps = { question: string; comment: string; at: At; commentAt: At };
export const Question: React.FC<QuestionProps> = ({ question, comment, at, commentAt }) => {
  const { T } = useAt(); const t = useTick(); const ca = T(commentAt); const n = Math.floor(clamp((t - ca) / 20) * comment.length);
  return (
    <Energy hits={[]} particles={'q' + question.slice(0, 6)}>
      <div style={{ position: 'absolute', left: 160, top: 190 }}><Headline text={question} at={T(at)} size={68} maxWidth={1500} each={2} /></div>
      <div style={{ position: 'absolute', left: 160, top: 540, width: 1100, padding: 30, borderRadius: R.lg, background: C.white, boxShadow: SHADOW.float, display: 'flex', alignItems: 'center', gap: 20, fontFamily: F.ui, opacity: fadeIn(t, ca - 6) }}>
        <div style={{ width: 60, height: 60, borderRadius: 99, background: C.blueSoft, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="user" size={34} color={C.blue} /></div>
        <div style={{ flex: 1, height: 64, borderRadius: 14, border: `2px solid ${t >= ca ? C.blue : C.line}`, display: 'flex', alignItems: 'center', padding: '0 20px', fontSize: 26, color: n ? C.ink : C.faint }}>{n ? comment.slice(0, n) : 'Yorum ekle…'}</div>
        <div style={{ padding: '16px 26px', borderRadius: 14, background: t >= ca + 30 ? C.green : C.blue, color: '#fff', fontWeight: 800, fontSize: 22 }}>Gönder</div>
      </div>
      <Note text="Örnek yorum" at={ca} style={{ position: 'absolute', left: 160, top: 680 }} />
      <TypingSfx at={ca} chars={comment.length} dur={20} />
    </Energy>
  );
};

export type ChecklistProps = { title: string; items: Array<{ text: string; sub?: string; at: At }>; at?: At };
export const Checklist: React.FC<ChecklistProps> = ({ title, items, at }) => {
  const { T } = useAt(); const t = useTick(); const a = T(at, 0);
  return (
    <Energy hits={[T(items[items.length - 1].at)]} particles={'ck' + title}>
      <div style={{ position: 'absolute', left: 260, top: 130, transform: `translateY(${(1 - sp(t, a)) * 50}px)`, opacity: fadeIn(t, a) }}>
        <SummaryChecklist title={title} at={a} width={1400} items={items.map((x) => ({ text: x.text, sub: x.sub, at: T(x.at) }))} />
      </div>
      {items.map((x, i) => <Sfx key={i} at={T(x.at)} name="pop" volume={0.22} />)}
    </Energy>
  );
};

export type CtaProps = { text: string; at: At; button?: string };
export const Cta: React.FC<CtaProps> = ({ text, at, button = 'Abone ol' }) => {
  const { T } = useAt(); const t = useTick(); const a = T(at); const on = t >= a + 10;
  return (
    <Energy hits={[a]} style={{ alignItems: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column' }} particles={'cta' + text.slice(0, 5)}>
      <Headline text={text} at={0} size={64} align="center" maxWidth={1300} each={2} />
      <div style={{ marginTop: 60, position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 16, padding: '24px 44px', borderRadius: 999, background: on ? C.ink : C.red, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 34, opacity: fadeIn(t, a - 20), transform: `scale(${0.9 + 0.1 * sp(t, a - 20, SPRING.pop)})` }}>
        <Icon name="bell" size={40} color="#fff" />{on ? '✓ ' + button : button}
        <AnimatedCursor keys={[{ frame: a - 20, x: 420, y: 140 }, { frame: a - 4, x: 180, y: 50, click: true }]} />
      </div>
      <Sfx at={a + 10} name="click" />
    </Energy>
  );
};

export type SourcesProps = { title: string; sources: Array<{ org: string; title: string; url: string }>; at: At; checkedAt?: string };
export const Sources: React.FC<SourcesProps> = ({ title, sources, at, checkedAt = '28.11.2026' }) => {
  const { T } = useAt(); const acc = useAccent();
  return (
    <Energy hits={[T(at)]} particles={'src' + title}>
      <div style={{ position: 'absolute', left: 160, top: 190, width: 700 }}><Kicker text="Kapanış" at={0} color={acc.a} /><Headline text={title} at={T(at)} size={76} mark={[title.split(' ')[0]]} style={{ marginTop: 16 }} maxWidth={700} /></div>
      <div style={{ position: 'absolute', left: 940, top: 150 }}><OfficialSourcePanel at={8} checkedAt={checkedAt} width={840} sources={sources} /></div>
    </Energy>
  );
};

export type ChartProps = { title: string; bars: Array<{ label: string; value: number; tone?: Tone }>; at: At; unit?: string; note?: string; side?: string };
export const Chart: React.FC<ChartProps> = ({ title, bars, at, unit = '', note = 'Temsilî örnek', side }) => {
  const { T } = useAt(); const t = useTick(); const a = T(at);
  return (
    <Energy hits={[a + bars.length * 6 + 10]} particles={'ch' + title}>
      <div style={{ position: 'absolute', left: 160, top: 180, width: 700 }}><Headline text={title} at={0} size={60} maxWidth={700} />{side && <div style={{ marginTop: 24, fontFamily: F.ui, fontSize: 28, color: C.muted, lineHeight: 1.4, opacity: fadeIn(t, a) }}>{side}</div>}</div>
      <div style={{ position: 'absolute', left: 980, top: 170, width: 780, padding: 36, borderRadius: R.lg, background: C.white, boxShadow: SHADOW.float, opacity: fadeIn(t, a - 6) }}>
        <div style={{ marginTop: 40 }}><AnimatedChart width={700} height={460} at={a} unit={unit} bars={bars} /></div>
        <div style={{ marginTop: 40, fontFamily: F.ui, fontSize: 17, fontWeight: 700, color: C.amber }}>{note}</div>
      </div>
    </Energy>
  );
};


/* ───────────────────────── İNFOGRAFİKLER ───────────────────────── */
const Panel: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; at: number }> = ({ children, style, at }) => {
  const t = useTick(); const p = sp(t, at, SPRING.ui);
  return <div style={{ borderRadius: R.xl, background: C.white, boxShadow: `0 30px 70px ${alpha(C.ink, 0.12)}`, border: `1px solid ${C.line}`, padding: 36, fontFamily: F.ui, opacity: fadeIn(t, at), transform: `translateY(${(1 - p) * 40}px) scale(${0.96 + 0.04 * p})`, ...style }}>{children}</div>;
};
const countFmt = (v: number, d = 0) => v.toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });

/** KPI kutuları: sayaçla dolan büyük rakamlar + halka ilerleme. */
export type StatsProps = { title?: string; stats: Array<{ value: number; prefix?: string; suffix?: string; decimals?: number; label: string; sub?: string; icon?: IconName; at: At; color?: string; ring?: number }>; hits?: At[] };
export const Stats: React.FC<StatsProps> = ({ title, stats, hits = [] }) => {
  const { T } = useAt(); const t = useTick(); const acc = useAccent(); const n = stats.length; const w = (1600 - (n - 1) * 36) / n;
  return (
    <Energy hits={hits.map((h) => T(h))} particles={'kpi' + stats[0].label}>
      {title && <div style={{ position: 'absolute', left: 160, top: 160 }}><Headline text={title} at={0} size={64} mark={[title.split(' ').slice(-1)[0]]} maxWidth={1600} /></div>}
      <div style={{ position: 'absolute', left: 160, top: title ? 360 : 260, display: 'flex', gap: 36 }}>
        {stats.map((st, i) => { const a = T(st.at); const col = st.color ?? [acc.a, acc.b, C.amber, C.blue][i % 4]; const p = EASE.cubicOut(clamp((t - a) / 28)); const R0 = 70, L0 = 2 * Math.PI * R0; const ring = st.ring ?? 1;
          return (
            <Panel key={i} at={a - 4} style={{ width: w, height: 430, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderTop: `8px solid ${col}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {st.icon && <Tile icon={st.icon} color={col} size={76} />}
                <svg width={160} height={160}><circle cx={80} cy={80} r={R0} fill="none" stroke={alpha(col, 0.15)} strokeWidth={14} /><circle cx={80} cy={80} r={R0} fill="none" stroke={col} strokeWidth={14} strokeLinecap="round" strokeDasharray={L0} strokeDashoffset={L0 * (1 - p * ring)} transform="rotate(-90 80 80)" /><text x={80} y={92} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={34} fill={col}>{Math.round(p * ring * 100)}%</text></svg>
              </div>
              <div>
                <div style={{ fontFamily: F.head, fontWeight: 800, fontSize: 92, color: C.ink, letterSpacing: '-0.04em', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{st.prefix ?? ''}{countFmt(st.value * p, st.decimals ?? 0)}<span style={{ fontSize: 52, color: col }}>{st.suffix ?? ''}</span></div>
                <div style={{ marginTop: 14, fontSize: 28, fontWeight: 750, color: C.ink2 }}>{st.label}</div>
                {st.sub && <div style={{ marginTop: 6, fontSize: 21, color: C.muted }}>{st.sub}</div>}
              </div>
            </Panel>); })}
      </div>
      {stats.map((st, i) => <Sfx key={i} at={T(st.at)} name="pop" volume={0.2} />)}
    </Energy>
  );
};

/** Halka grafik + açıklamalar. */
export type DonutProps = { title: string; segments: Array<{ label: string; value: number; color?: string; sub?: string }>; at: At; center?: { value: string; label: string }; note?: string };
export const Donut: React.FC<DonutProps> = ({ title, segments, at, center, note = 'Temsilî dağılım' }) => {
  const { T } = useAt(); const t = useTick(); const acc = useAccent(); const a = T(at);
  const total = segments.reduce((s, x) => s + x.value, 0); const R0 = 210, L0 = 2 * Math.PI * R0; const cols = [acc.a, acc.b, C.amber, C.red, C.blue];
  let acc0 = 0;
  return (
    <Energy hits={[a + 30]} particles={'dn' + title}>
      <div style={{ position: 'absolute', left: 160, top: 170, width: 760 }}><Headline text={title} at={0} size={62} maxWidth={760} /></div>
      <div style={{ position: 'absolute', left: 170, top: 380, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {segments.map((sg, i) => { const c = sg.color ?? cols[i % cols.length]; const d = a + i * 8; return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18, fontFamily: F.ui, opacity: fadeIn(t, d), transform: `translateX(${(1 - sp(t, d)) * -30}px)` }}>
            <span style={{ width: 26, height: 26, borderRadius: 8, background: c }} />
            <div><div style={{ fontSize: 30, fontWeight: 800, color: C.ink }}>{sg.label} <span style={{ color: c }}>%{Math.round((sg.value / total) * 100)}</span></div>{sg.sub && <div style={{ fontSize: 21, color: C.muted }}>{sg.sub}</div>}</div>
          </div>); })}
        <div style={{ marginTop: 10, fontSize: 17, fontWeight: 700, color: C.amber, fontFamily: F.ui, opacity: fadeIn(t, a + 20) }}>{note}</div>
      </div>
      <div style={{ position: 'absolute', left: 1080, top: 170, opacity: fadeIn(t, a - 6) }}>
        <svg width={620} height={620} style={{ filter: `drop-shadow(0 30px 50px ${alpha(C.ink, 0.15)})` }}>
          <circle cx={310} cy={310} r={R0} fill="none" stroke={C.line} strokeWidth={90} />
          {segments.map((sg, i) => { const c = sg.color ?? cols[i % cols.length]; const frac = sg.value / total; const p = EASE.cubicOut(clamp((t - a - i * 8) / 22)); const off = acc0; acc0 += frac;
            return <circle key={i} cx={310} cy={310} r={R0} fill="none" stroke={c} strokeWidth={90} strokeDasharray={`${L0 * frac * p} ${L0}`} strokeDashoffset={-L0 * off} transform="rotate(-90 310 310)" />; })}
        </svg>
        {center && <div style={{ position: 'absolute', left: 0, top: 0, width: 620, height: 620, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, opacity: fadeIn(t, a + 16) }}><div style={{ fontSize: 86, fontWeight: 800, color: C.ink, letterSpacing: '-0.03em' }}>{center.value}</div><div style={{ fontSize: 26, fontWeight: 700, color: C.muted, fontFamily: F.ui }}>{center.label}</div></div>}
      </div>
      <Sfx at={a} name="whoosh" volume={0.2} />
    </Energy>
  );
};

/** Yatay çubuk karşılaştırma. */
export type BarsProps = { title: string; bars: Array<{ label: string; value: number; display?: string; at: At; tone?: Tone }>; unit?: string; note?: string; side?: string };
export const Bars: React.FC<BarsProps> = ({ title, bars, unit = '', note, side }) => {
  const { T } = useAt(); const t = useTick(); const acc = useAccent(); const max = Math.max(...bars.map((b) => b.value));
  const tc = (tn?: Tone, i = 0) => (tn === 'ok' ? C.green : tn === 'danger' ? C.red : tn === 'warn' ? C.amber : [acc.a, acc.b][i % 2]);
  return (
    <Energy hits={[T(bars[bars.length - 1].at)]} particles={'br' + title}>
      <div style={{ position: 'absolute', left: 160, top: 160, width: 1600 }}><Headline text={title} at={0} size={62} maxWidth={1600} />{side && <div style={{ marginTop: 14, fontFamily: F.ui, fontSize: 28, color: C.muted, opacity: fadeIn(t, 10) }}>{side}</div>}</div>
      <Panel at={T(bars[0].at) - 8} style={{ position: 'absolute', left: 160, top: side ? 380 : 330, width: 1600 - 72, display: 'flex', flexDirection: 'column', gap: 30 }}>
        {bars.map((b, i) => { const a = T(b.at); const p = EASE.cubicOut(clamp((t - a) / 22)); const c = tc(b.tone, i); return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 24, opacity: 0.25 + 0.75 * fadeIn(t, a - 4) }}>
            <div style={{ width: 330, fontSize: 28, fontWeight: 750, color: C.ink }}>{b.label}</div>
            <div style={{ flex: 1, height: 56, borderRadius: 16, background: alpha(c, 0.1), overflow: 'hidden' }}><div style={{ height: '100%', width: `${(b.value / max) * 100 * p}%`, borderRadius: 16, background: `linear-gradient(90deg, ${alpha(c, 0.75)}, ${c})` }} /></div>
            <div style={{ width: 200, textAlign: 'right', fontFamily: F.head, fontSize: 40, fontWeight: 800, color: c, fontVariantNumeric: 'tabular-nums' }}>{b.display ?? countFmt(b.value * p) + unit}</div>
          </div>); })}
        {note && <div style={{ fontSize: 17, fontWeight: 700, color: C.amber }}>{note}</div>}
      </Panel>
      {bars.map((b, i) => <Sfx key={i} at={T(b.at)} name="pop" volume={0.16} />)}
    </Energy>
  );
};

/** Piktogram: N ikondan K tanesi vurgulanır (ör. 10 yılın 10'u). */
export type PictogramProps = { title: string; total: number; highlight: number; icon: IconName; at: At; label: string; sub?: string; color?: string; perRow?: number };
export const Pictogram: React.FC<PictogramProps> = ({ title, total, highlight, icon, at, label, sub, color, perRow = 10 }) => {
  const { T } = useAt(); const t = useTick(); const acc = useAccent(); const a = T(at); const col = color ?? acc.a; const each = 3;
  const on = Math.min(highlight, Math.max(0, Math.floor((t - a) / each)));
  return (
    <Energy hits={[a + highlight * each]} particles={'pg' + title}>
      <div style={{ position: 'absolute', left: 160, top: 170 }}><Headline text={title} at={0} size={64} maxWidth={1600} /></div>
      <div style={{ position: 'absolute', left: 160, top: 370, width: 1600, display: 'grid', gridTemplateColumns: `repeat(${perRow}, 1fr)`, gap: 20 }}>
        {Array.from({ length: total }, (_, i) => { const lit = i < on; const p = sp(t, a + i * each, SPRING.pop); return (
          <div key={i} style={{ height: 150, borderRadius: 26, background: lit ? alpha(col, 0.12) : C.white, border: `3px solid ${lit ? col : C.line}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, transform: `scale(${lit ? 0.9 + 0.1 * p : 0.92})`, boxShadow: lit ? `0 16px 30px ${alpha(col, 0.25)}` : 'none' }}>
            <Icon name={icon} size={60} color={lit ? col : C.line2} stroke={2} /><span style={{ fontFamily: F.head, fontWeight: 800, fontSize: 22, color: lit ? col : C.faint }}>{i + 1}</span>
          </div>); })}
      </div>
      <div style={{ position: 'absolute', left: 160, top: 760, display: 'flex', alignItems: 'baseline', gap: 22, fontFamily: F.head, opacity: fadeIn(t, a + 6) }}>
        <span style={{ fontSize: 110, fontWeight: 800, color: col, letterSpacing: '-0.04em', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{on}/{total}</span>
        <span style={{ fontSize: 40, fontWeight: 800, color: C.ink }}>{label}</span>{sub && <span style={{ fontFamily: F.ui, fontSize: 26, color: C.muted }}>{sub}</span>}
      </div>
      {Array.from({ length: highlight }, (_, i) => <Sfx key={i} at={a + i * each} name="key" volume={0.18} />)}<Sfx at={a + highlight * each} name="success" volume={0.25} />
    </Energy>
  );
};

/** Gösterge (yarım daire) — 0..100 değer. */
export type GaugeProps = { title: string; value: number; at: At; label: string; sub?: string; left?: { text: string; tone?: Tone }; right?: { text: string; tone?: Tone }; side?: Array<{ icon: IconName; title: string; sub?: string; at: At; color?: string }> };
export const Gauge: React.FC<GaugeProps> = ({ title, value, at, label, sub, left, right, side = [] }) => {
  const { T } = useAt(); const t = useTick(); const acc = useAccent(); const a = T(at); const p = EASE.cubicOut(clamp((t - a) / 34)); const v = value * p;
  const R0 = 300, cx = 360, cy = 360; const ang = Math.PI * (1 - v / 100); const nx = cx + Math.cos(ang) * (R0 - 40), ny = cy - Math.sin(ang) * (R0 - 40); const L0 = Math.PI * R0;
  const col = v > 66 ? C.green : v > 33 ? C.amber : C.red;
  return (
    <Energy hits={[a + 34]} particles={'gg' + title}>
      <div style={{ position: 'absolute', left: 160, top: 160, width: side.length ? 760 : 1600 }}><Headline text={title} at={0} size={62} maxWidth={side.length ? 760 : 1600} /></div>
      <div style={{ position: 'absolute', left: side.length ? 160 : 600, top: 330, opacity: fadeIn(t, 0) }}>
        <svg width={720} height={420}>
          <path d={`M ${cx - R0} ${cy} A ${R0} ${R0} 0 0 1 ${cx + R0} ${cy}`} fill="none" stroke={C.line} strokeWidth={56} strokeLinecap="round" />
          <path d={`M ${cx - R0} ${cy} A ${R0} ${R0} 0 0 1 ${cx + R0} ${cy}`} fill="none" stroke={col} strokeWidth={56} strokeLinecap="round" strokeDasharray={L0} strokeDashoffset={L0 * (1 - v / 100)} />
          <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={C.ink} strokeWidth={10} strokeLinecap="round" /><circle cx={cx} cy={cy} r={22} fill={C.ink} />
        </svg>
        <div style={{ position: 'absolute', left: 0, width: 720, top: 200, textAlign: 'center', fontFamily: F.head }}><div style={{ fontSize: 96, fontWeight: 800, color: col, letterSpacing: '-0.04em' }}>%{Math.round(v)}</div></div>
        <div style={{ textAlign: 'center', width: 720, marginTop: 6, fontFamily: F.ui }}><div style={{ fontSize: 32, fontWeight: 800, color: C.ink }}>{label}</div>{sub && <div style={{ fontSize: 22, color: C.muted, marginTop: 4 }}>{sub}</div>}</div>
        {left && <div style={{ position: 'absolute', left: 0, top: 380, fontFamily: F.ui, fontWeight: 700, fontSize: 20, color: C.muted }}>{left.text}</div>}
        {right && <div style={{ position: 'absolute', right: 0, top: 380, fontFamily: F.ui, fontWeight: 700, fontSize: 20, color: C.muted }}>{right.text}</div>}
      </div>
      {side.length > 0 && <div style={{ position: 'absolute', left: 1000, top: 330, display: 'flex', flexDirection: 'column', gap: 24 }}>{side.map((x, i) => <InfoCard key={i} icon={x.icon} color={x.color ?? acc.a} title={x.title} sub={x.sub} at={T(x.at)} width={760} style={{ padding: 24 }} />)}</div>}
      <Sfx at={a} name="riser" volume={0.18} /><Sfx at={a + 34} name="success" volume={0.25} />
    </Energy>
  );
};

/* ───────────────────────── ÖNERİLEN VİDEO KARTI ───────────────────────── */
export type NextProps = { id?: string; at: At; recap?: string };
/**
 * Sıradaki rehber tanıtımı (bitiş ekranı DEĞİL; o yalnızca son 10 sn'de açılır): renk bloklarında hedef konunun
 * anahtar kelimeleri sert kesmelerle gelir, ardından "ekranda" vuruşu. Sahte/tıklanmaz video kartı yok.
 */
export const NextVideo: React.FC<NextProps> = ({ id, at, recap }) => {
  const { T } = useAt(); const t = useTick(); const a = T(at); const v = id ? CATALOG[id] : undefined;
  const words = v ? v.thumb.lines.map((l) => l.text.replace(/[“”"]/g, '')) : ['Sıradaki', 'rehber'];
  const blocks: BlockName[] = ['blue', 'coral', 'black', 'lime'];
  const per = Math.max(10, (a - 6) / Math.max(1, words.length + (recap ? 1 : 0)));
  const seq = [...(recap ? [{ text: recap, serif: true }] : []), ...words.map((w) => ({ text: w, serif: false }))];
  const idx = Math.min(seq.length - 1, Math.floor(Math.max(0, t - 2) / per)); const final = t >= a - 2;
  const blk = final ? 'cream' : blocks[idx % blocks.length]; const K = BLOCKS[blk];
  return (
    <AbsoluteFill>
      <div key={final ? 'f' : idx} style={{ position: 'absolute', inset: 0 }}><BlockBg name={blk} /></div>
      {!final && <AbsoluteFill key={'w' + idx} style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 20 }}>
        <div style={{ fontFamily: F.mono, fontSize: 22, letterSpacing: '0.28em', color: alpha(K.ink, 0.7) }}>{seq[idx].serif ? 'TAMAM. ŞİMDİ SIRADA' : 'SIRADAKİ REHBER'}</div>
        {seq[idx].serif ? <SerifLine text={seq[idx].text} at={idx * per + 2} size={96} color={K.ink} /> : <DisplayType text={seq[idx].text} at={idx * per + 2} size={230} color={K.ink} dot={K.accent} dir={idx % 2 ? -1 : 1} />}
      </AbsoluteFill>}
      {final && <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 18 }}>
        <DisplayType text="Ekranda" at={a - 2} size={220} color={K.ink} dot={K.accent} />
        <SerifLine text="bir sonraki adımın seni bekliyor" at={a + 4} size={74} color={K.ink} />
      </AbsoluteFill>}
      {seq.map((_, i) => <Sfx key={i} at={i * per + 2} name={i ? 'swish' : 'impact'} volume={0.28} />)}<Sfx at={a - 2} name="impact" volume={0.35} />
    </AbsoluteFill>
  );
};

/* ───────────────────────── POSTER (editoryal renk bloğu) ───────────────────────── */
export type PosterProps = { beats: Array<{ text: string; at: At; serif?: string; block?: BlockName; dot?: boolean }>; kicker?: string };
/** Her vuruşta tam ekran renk değişir, dev yazı sürüklenerek girer, altında italik serif açıklama. */
export const Poster: React.FC<PosterProps> = ({ beats, kicker }) => {
  const { T } = useAt(); const t = useTick();
  const order: BlockName[] = ['coral', 'black', 'cream', 'blue', 'lime'];
  const bs = beats.map((b, i) => ({ ...b, t0: T(b.at), block: b.block ?? order[i % order.length] }));
  const cur = bs.reduce((k, b, i) => (t >= b.t0 - 2 ? i : k), 0); const b = bs[cur]; const k = BLOCKS[b.block];
  const s = shakeAt(t, bs.map((x) => x.t0), 10);
  return (
    <AbsoluteFill>
      <div key={cur} style={{ position: 'absolute', inset: 0 }}><BlockBg name={b.block} /></div>
      <AbsoluteFill style={{ transform: `translate(${s.x}px, ${s.y}px)`, alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 26 }}>
        {kicker && <div style={{ position: 'absolute', top: 280, fontFamily: F.mono, fontSize: 20, letterSpacing: '0.24em', color: alpha(k.ink, 0.7), textTransform: 'uppercase' }}>{kicker}</div>}
        <div key={'d' + cur}><DisplayType text={b.text} at={b.t0} color={k.ink} dot={b.dot !== false ? k.accent : undefined} dir={cur % 2 ? -1 : 1} /></div>
        {b.serif && <div key={'s' + cur}><SerifLine text={b.serif} at={b.t0 + 6} color={k.ink} size={70} /></div>}
      </AbsoluteFill>
      {bs.map((x, i) => <Sfx key={i} at={x.t0} name={i ? 'swish' : 'impact'} volume={i ? 0.28 : 0.35} />)}
    </AbsoluteFill>
  );
};

export const LIB = { Hook, Step, Search, Table, Form, Phone, Sms, Statement, Cards, Flow: FlowScene, Timeline: TimelineScene, Compare, Doc, Bank, Calc, Warn, Question, Checklist, Cta, Sources, Chart, Stats, Donut, Bars, Pictogram, Gauge, NextVideo, Poster, Montage } as const;
export type SceneType = keyof typeof LIB;
/** panel (okunaklı) sahne tipleri — geçiş ve enerji seçiminde kullanılır */
export const PANEL_TYPES: SceneType[] = ['Search', 'Table', 'Form', 'Phone'];
