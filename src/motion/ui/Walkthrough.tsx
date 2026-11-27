/**
 * Script-driven UI walkthrough simulator. A list of steps (each landing on a spoken cue frame) drives a
 * simulated portal / app: search typing, results, opening a service, cards, focus + callouts, form filling,
 * submission and confirmation. Cursor path and camera focus are derived from the steps automatically.
 * All screens are SIMULATIONS (see skins.ts); nothing interacts with real services.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { stackedSpring, springStep, SPRINGS } from '../../core/springs';
import { clamp, progress } from '../../core/timing';
import { alpha } from '../../design/palettes';
import { DrawIcon } from '../svg/DrawIcon';
import { BrowserFrame, PhoneFrame } from './Devices';
import { Cursor, CursorKey } from './Cursor';
import { skin as getSkin, Skin } from './skins';

export type WField = { label: string; value: string };
export type WCard = { title: string; tag?: string; fields?: WField[] };
export type WStep =
  | { kind: 'home'; at: number; label?: string }
  | { kind: 'type'; at: number; text: string; label?: string }
  | { kind: 'results'; at: number; items: string[]; pick?: number; label?: string }
  | { kind: 'open'; at: number; label?: string }
  | { kind: 'page'; at: number; heading: string; breadcrumb?: string; cards: WCard[]; button?: string; label?: string }
  | { kind: 'focus'; at: number; target: string; note?: string; label?: string }
  | { kind: 'tap'; at: number; target: string; label?: string }
  | { kind: 'form'; at: number; heading: string; fields: WField[]; button?: string; label?: string }
  | { kind: 'submit'; at: number; label?: string }
  | { kind: 'done'; at: number; title: string; text?: string; label?: string }
  | { kind: 'toast'; at: number; text: string; tone?: 'positive' | 'negative' | 'info'; label?: string };

type Rect = { x: number; y: number; w: number; h: number };
type Geo = { CW: number; CH: number; header: number; pad: number; search: Rect; result: (i: number) => Rect; card: (i: number, n: number) => Rect; field: (i: number) => Rect; button: (n: number) => Rect; fs: number };

function geometry(device: 'browser' | 'phone'): Geo {
  if (device === 'phone') {
    const CW = 390, CH = 770, pad = 18, header = 64, fs = 15;
    return { CW, CH, header, pad, fs, search: { x: pad, y: 150, w: CW - pad * 2, h: 50 }, result: (i) => ({ x: pad, y: 206 + i * 58, w: CW - pad * 2, h: 54 }),
      card: (i) => ({ x: pad, y: 150 + i * 150, w: CW - pad * 2, h: 138 }), field: (i) => ({ x: pad, y: 150 + i * 86, w: CW - pad * 2, h: 74 }), button: (n) => ({ x: pad, y: 150 + n * 86 + 10, w: CW - pad * 2, h: 52 }) };
  }
  const CW = 1400, CH = 800, pad = 120, header = 84, fs = 22;
  return { CW, CH, header, pad, fs, search: { x: 300, y: 290, w: 800, h: 72 }, result: (i) => ({ x: 300, y: 370 + i * 66, w: 800, h: 62 }),
    card: (i, n) => (n <= 2 ? { x: pad, y: 250 + i * 190, w: CW - pad * 2, h: 170 } : { x: pad + (i % 2) * ((CW - pad * 2) / 2 + 10), y: 250 + Math.floor(i / 2) * 190, w: (CW - pad * 2) / 2 - 10, h: 170 }),
    field: (i) => ({ x: 300, y: 240 + i * 104, w: 800, h: 86 }), button: (n) => ({ x: 300, y: 240 + n * 104 + 14, w: 300, h: 64 }) };
}

const center = (r: Rect) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });

function targetRect(g: Geo, target: string, steps: WStep[], idx: number): Rect {
  const lastOf = <K extends WStep['kind']>(k: K) => [...steps.slice(0, idx + 1)].reverse().find((s) => s.kind === k) as Extract<WStep, { kind: K }> | undefined;
  const [t, a, b] = target.split(':');
  if (t === 'search') return g.search;
  if (t === 'result') return g.result(Number(a ?? lastOf('results')?.pick ?? 0));
  if (t === 'card') {
    const page = lastOf('page'); const r = g.card(Number(a), page?.cards.length ?? 1);
    if (b !== undefined && page) { const f = page.cards[Number(a)]?.fields?.length ?? 1; const cw = r.w / Math.min(3, f); const k = Number(b); return { x: r.x + 24 + (k % 3) * cw, y: r.y + 64 + Math.floor(k / 3) * 50, w: cw - 30, h: 56 }; }
    return r;
  }
  if (t === 'field') return g.field(Number(a));
  if (t === 'button') { const form = lastOf('form'); return form ? g.button(form.fields.length) : { x: g.CW - g.pad - 280, y: 170, w: 280, h: 60 }; }
  return { x: 0, y: 0, w: g.CW, h: g.CH };
}

const Logo: React.FC<{ s: Skin; size: number }> = ({ s, size }) => {
  const icon = { shield: 'ShieldCheck', bank: 'Landmark', umbrella: 'Umbrella', scale: 'Scale', signal: 'Wifi', cross: 'HeartPulse', building: 'Building2' }[s.logoMark];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: size * 0.35 }}>
      <div style={{ width: size, height: size, borderRadius: size * 0.28, background: alpha('#FFFFFF', 0.16), display: 'flex', alignItems: 'center', justifyContent: 'center' }}><DrawIcon name={icon} size={size * 0.62} color={s.headerInk} mode="none" strokeWidth={2} /></div>
      <span style={{ fontFamily: 'Inter Tight Variable, sans-serif', fontWeight: 700, fontSize: size * 0.5, color: s.headerInk, letterSpacing: '-0.01em' }}>{s.name}</span>
    </div>
  );
};

export const Walkthrough: React.FC<{ device?: 'browser' | 'phone'; skinKey?: string; url?: string; steps: WStep[]; width: number; homeTitle?: string; tiles?: string[]; badge?: string | null; zoomStrength?: number }> = ({ device = 'browser', skinKey, url, steps, width, homeTitle, tiles, badge, zoomStrength = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = getSkin(skinKey);
  const g = geometry(device);
  const sorted = [...steps].sort((a, b) => a.at - b.at);
  const idx = Math.max(0, sorted.filter((st) => frame >= st.at).length - 1);
  const cur = sorted[idx];
  const upTo = sorted.slice(0, idx + 1);
  const last = <K extends WStep['kind']>(k: K) => [...upTo].reverse().find((x) => x.kind === k) as Extract<WStep, { kind: K }> | undefined;
  const lastIndexOf = (k: WStep['kind']) => { for (let i = upTo.length - 1; i >= 0; i--) if (upTo[i].kind === k) return i; return -1; };
  // which screen is showing
  const screenIdx = Math.max(lastIndexOf('home'), lastIndexOf('page'), lastIndexOf('form'), lastIndexOf('done'));
  const screen = screenIdx >= 0 ? upTo[screenIdx].kind : 'home';
  const screenAt = screenIdx >= 0 ? upTo[screenIdx].at : 0;

  // ── cursor path ────────────────────────────────────────────────
  const keys: CursorKey[] = [{ frame: 0, x: g.CW * 0.78, y: g.CH * 0.86 }];
  sorted.forEach((st, i) => {
    let r: Rect | null = null; let click = false;
    if (st.kind === 'type') { r = g.search; click = true; }
    if (st.kind === 'open') { r = targetRect(g, 'result', sorted, i); click = true; }
    if (st.kind === 'focus') r = targetRect(g, st.target, sorted, i);
    if (st.kind === 'tap') { r = targetRect(g, st.target, sorted, i); click = true; }
    if (st.kind === 'form') r = g.field(0);
    if (st.kind === 'submit') { r = targetRect(g, 'button', sorted, i); click = true; }
    if (r) { const c = center(r); keys.push({ frame: st.at - Math.round(fps * 0.2), x: c.x + (st.kind === 'focus' ? r.w * 0.3 : 0), y: c.y, click }); }
  });
  const firstMove = keys[1]?.frame ?? Infinity;

  // ── camera focus ───────────────────────────────────────────────
  const focusFor = (st: WStep, i: number): { r: Rect; z: number } => {
    const full = { r: { x: 0, y: 0, w: g.CW, h: g.CH }, z: 1 };
    switch (st.kind) {
      case 'type': return { r: g.search, z: 1.45 };
      case 'results': return { r: { ...g.search, h: g.search.h + st.items.length * (g.result(1).y - g.result(0).y) + 20 }, z: 1.28 };
      case 'focus': return { r: targetRect(g, st.target, sorted, i), z: device === 'phone' ? 1.35 : 1.7 };
      case 'form': return { r: g.field(0), z: 1.3 };
      default: return full;
    }
  };
  const camKeys = sorted.map((st, i) => ({ frame: st.at, ...focusFor(st, i) }));
  const zs = (v: (k: (typeof camKeys)[number]) => number) => stackedSpring(frame, fps, [{ frame: 0, value: v({ frame: 0, r: { x: 0, y: 0, w: g.CW, h: g.CH }, z: 1 }) }, ...camKeys.map((k) => ({ frame: k.frame, value: v(k) }))], SPRINGS.heavy);
  const zoom = 1 + (zs((k) => k.z) - 1) * zoomStrength;
  const fx = zs((k) => center(k.r).x), fy = zs((k) => center(k.r).y);

  // ── layout of the device in the scene ─────────────────────────
  const devW = width;
  const contentW = device === 'phone' ? devW * (1 - 0.07) : devW;
  const scale = contentW / g.CW;
  const contentH = device === 'phone' ? devW * 2.1 - devW * 0.07 - devW * 0.11 : (g.CH * scale);
  const browserH = contentH / (1 - 0.075);
  // keep focus point centered while zooming (clamped so edges stay inside)
  const tx = (g.CW / 2 - fx) * (zoom - 1) / zoom;
  const ty = (g.CH / 2 - fy) * (zoom - 1) / zoom;

  const fs = g.fs;
  const S = (style: React.CSSProperties) => style;
  const typeStep = last('type');
  const typed = typeStep ? (() => { const next = sorted.find((x) => x.at > typeStep.at)?.at ?? typeStep.at + fps * 2; const dur = Math.min(fps * 1.6, Math.max(fps * 0.6, next - typeStep.at - 4)); const n = Math.floor(clamp((frame - typeStep.at - 6) / dur) * typeStep.text.length); return typeStep.text.slice(0, n); })() : '';
  const res = last('results');
  const openIdx = lastIndexOf('open');
  const showResults = res && screen === 'home' && (openIdx < 0 || openIdx < lastIndexOf('results'));
  const caret = Math.floor(frame / (fps * 0.5)) % 2 === 0;

  const header = (
    <div style={S({ position: 'absolute', left: 0, top: 0, right: 0, height: g.header, background: s.header, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `0 ${g.pad * (device === 'phone' ? 1 : 0.5)}px` })}>
      <Logo s={s} size={g.header * 0.56} />
      {device === 'browser' && <div style={{ fontFamily: 'Inter Variable', fontWeight: 600, fontSize: fs * 0.8, color: s.header, background: s.headerInk, borderRadius: 99, padding: `${fs * 0.35}px ${fs * 0.9}px` }}>Giriş Yap</div>}
    </div>
  );

  const searchBox = (
    <div style={S({ position: 'absolute', left: g.search.x, top: g.search.y, width: g.search.w, height: g.search.h, borderRadius: g.search.h / 2, background: '#FFFFFF', border: `2px solid ${typeStep ? s.accent : s.line}`, boxShadow: typeStep ? `0 0 0 6px ${alpha(s.accent, 0.12)}` : `0 6px 18px ${alpha('#0B1530', 0.06)}`, display: 'flex', alignItems: 'center', gap: fs * 0.6, padding: `0 ${fs}px`, fontFamily: 'Inter Variable', fontSize: fs * 1.05, color: s.ink })}>
      <DrawIcon name="Search" size={fs * 1.2} color={s.muted} mode="none" strokeWidth={2} />
      {typed ? <span>{typed}</span> : <span style={{ color: '#9AA1AD' }}>Hizmet ara…</span>}
      {typeStep && caret && <span style={{ width: 2, height: fs * 1.2, background: s.accent }} />}
    </div>
  );

  const home = (
    <>
      {header}
      <div style={S({ position: 'absolute', left: 0, right: 0, top: g.header + (device === 'phone' ? 18 : 80), textAlign: 'center', fontFamily: 'Inter Tight Variable', fontWeight: 700, fontSize: fs * (device === 'phone' ? 1.35 : 2), color: s.ink })}>{homeTitle ?? 'Ne yapmak istiyorsunuz?'}</div>
      {searchBox}
      {!showResults && (tiles ?? ['Popüler hizmetler', 'Belgelerim', 'Başvurularım', 'Bildirimler']).slice(0, device === 'phone' ? 4 : 4).map((tl, i) => {
        const cols = device === 'phone' ? 2 : 4; const tw = device === 'phone' ? (g.CW - g.pad * 2 - 12) / 2 : 190; const x0 = device === 'phone' ? g.pad : (g.CW - (tw * 4 + 30 * 3)) / 2;
        const x = x0 + (i % cols) * (tw + (device === 'phone' ? 12 : 30)), y = g.search.y + g.search.h + (device === 'phone' ? 24 : 70) + Math.floor(i / cols) * (device === 'phone' ? 100 : 0);
        return (<div key={i} style={S({ position: 'absolute', left: x, top: y, width: tw, height: device === 'phone' ? 88 : 120, borderRadius: 16, background: '#FFFFFF', border: `1px solid ${s.line}`, padding: fs * 0.8, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontFamily: 'Inter Variable', fontSize: fs * 0.8, color: s.ink })}>
          <span style={{ width: fs * 1.6, height: fs * 1.6, borderRadius: 8, background: alpha(s.accent, 0.12) }} />{tl}</div>);
      })}
      {showResults && res!.items.map((it, i) => {
        const r = g.result(i);
        const p = springStep((frame - res!.at - i * 3) / fps, SPRINGS.snappy);
        const hover = i === (res!.pick ?? 0) && frame >= res!.at + Math.round(fps * 0.5);
        return (<div key={i} style={S({ position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h - 4, borderRadius: 14, background: hover ? alpha(s.accent, 0.08) : '#FFFFFF', border: `1.5px solid ${hover ? s.accent : s.line}`, display: 'flex', alignItems: 'center', gap: fs * 0.7, padding: `0 ${fs}px`, fontFamily: 'Inter Variable', fontSize: fs * 0.95, color: s.ink, opacity: clamp(p * 2), transform: `translateY(${(1 - p) * -10}px)` })}>
          <DrawIcon name="FileText" size={fs * 1.1} color={hover ? s.accent : s.muted} mode="none" strokeWidth={2} /><span style={{ fontWeight: hover ? 650 : 450 }}>{it}</span>
          <span style={{ marginLeft: 'auto', color: s.muted, fontSize: fs * 0.8 }}>›</span></div>);
      })}
    </>
  );

  const page = last('page');
  const pageEl = page && (
    <>
      {header}
      {page.breadcrumb && <div style={S({ position: 'absolute', left: g.pad, top: g.header + (device === 'phone' ? 12 : 30), fontFamily: 'Inter Variable', fontSize: fs * 0.75, color: s.muted })}>{page.breadcrumb}</div>}
      <div style={S({ position: 'absolute', left: g.pad, right: g.pad, top: g.header + (device === 'phone' ? 32 : 66), fontFamily: 'Inter Tight Variable', fontWeight: 700, fontSize: fs * (device === 'phone' ? 1.2 : 1.6), color: s.ink })}>{page.heading}</div>
      {page.cards.map((c, i) => {
        const r = g.card(i, page.cards.length);
        const p = springStep((frame - page.at - 4 - i * 4) / fps, SPRINGS.snappy);
        return (
          <div key={i} style={S({ position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: 18, background: '#FFFFFF', border: `1px solid ${s.line}`, boxShadow: `0 8px 24px ${alpha('#0B1530', 0.06)}`, padding: fs, opacity: clamp(p * 2), transform: `translateY(${(1 - p) * 20}px)`, fontFamily: 'Inter Variable' })}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 700, fontSize: fs * 1.05, color: s.ink }}>{c.title}</span>
              {c.tag && <span style={{ fontSize: fs * 0.7, fontWeight: 600, color: '#1E8A5A', background: alpha('#1E8A5A', 0.12), borderRadius: 99, padding: `${fs * 0.2}px ${fs * 0.6}px` }}>{c.tag}</span>}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${device === 'phone' ? 2 : Math.min(3, c.fields?.length ?? 1)}, 1fr)`, gap: `${fs * 0.5}px ${fs}px`, marginTop: fs * 0.7 }}>
              {(c.fields ?? []).map((f, k) => (
                <div key={k}><div style={{ fontSize: fs * 0.62, letterSpacing: '0.06em', color: s.muted, textTransform: 'uppercase' }}>{f.label}</div><div style={{ fontSize: fs * 0.9, fontWeight: 600, color: s.ink, marginTop: 2 }}>{f.value}</div></div>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );

  const form = last('form');
  const formEl = form && (() => {
    const next = sorted.find((x) => x.at > form.at && x.kind !== 'focus')?.at ?? form.at + fps * 4;
    const span = Math.max(fps, next - form.at - 8);
    const per = span / form.fields.length;
    return (
      <>
        {header}
        <div style={S({ position: 'absolute', left: g.search.x, top: g.header + (device === 'phone' ? 24 : 60), fontFamily: 'Inter Tight Variable', fontWeight: 700, fontSize: fs * (device === 'phone' ? 1.2 : 1.6), color: s.ink })}>{form.heading}</div>
        {form.fields.map((f, i) => {
          const r = g.field(i);
          const t0 = form.at + i * per;
          const n = Math.floor(clamp((frame - t0) / Math.max(6, per * 0.7)) * f.value.length);
          const active = frame >= t0 && frame < t0 + per;
          return (
            <div key={i} style={S({ position: 'absolute', left: r.x, top: r.y, width: r.w, fontFamily: 'Inter Variable' })}>
              <div style={{ fontSize: fs * 0.7, color: s.muted, marginBottom: 6 }}>{f.label}</div>
              <div style={{ height: r.h - fs * 1.3, borderRadius: 12, background: '#FFFFFF', border: `2px solid ${active ? s.accent : s.line}`, boxShadow: active ? `0 0 0 5px ${alpha(s.accent, 0.12)}` : undefined, display: 'flex', alignItems: 'center', padding: `0 ${fs * 0.8}px`, fontSize: fs * 0.92, color: s.ink }}>
                {f.value.slice(0, n)}{active && caret && <span style={{ width: 2, height: fs * 1.1, background: s.accent, marginLeft: 1 }} />}
              </div>
            </div>
          );
        })}
        {(() => { const b = g.button(form.fields.length); const sub = last('submit'); const pressed = sub && frame >= sub.at + fps * 0.4 && frame < sub.at + fps * 0.6; return (
          <div style={S({ position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: 14, background: s.accent, color: '#fff', fontFamily: 'Inter Variable', fontWeight: 650, fontSize: fs, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pressed ? 0.96 : 1})`, boxShadow: `0 10px 24px ${alpha(s.accent, 0.3)}` })}>{form.button ?? 'Gönder'}</div>); })()}
      </>
    );
  })();

  const done = last('done');
  const doneEl = done && (() => { const p = springStep((frame - done.at) / fps, SPRINGS.bouncy); return (
    <>
      {header}
      <div style={S({ position: 'absolute', left: 0, right: 0, top: g.CH * 0.26, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: fs, fontFamily: 'Inter Variable', textAlign: 'center', padding: `0 ${g.pad}px` })}>
        <div style={{ width: fs * 4.4, height: fs * 4.4, borderRadius: '50%', background: '#1E8A5A', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})` }}><DrawIcon name="Check" size={fs * 2.6} color="#fff" start={done.at + 4} strokeWidth={3} /></div>
        <div style={{ fontFamily: 'Inter Tight Variable', fontWeight: 700, fontSize: fs * 1.5, color: s.ink, opacity: clamp(p * 2) }}>{done.title}</div>
        {done.text && <div style={{ fontSize: fs * 0.95, color: s.muted, maxWidth: g.CW * 0.7, opacity: clamp(p * 2) }}>{done.text}</div>}
      </div>
    </>); })();

  // focus spotlight + callout
  const focus = cur.kind === 'focus' ? cur : null;
  const fr = focus ? targetRect(g, focus.target, sorted, idx) : null;
  const fp = focus ? progress(frame, focus.at, 10, 'cubicOut') : 0;

  const toast = last('toast');
  const toastP = toast ? springStep((frame - toast.at) / fps, SPRINGS.snappy) : 0;
  const toastCol = toast?.tone === 'negative' ? '#C2362F' : toast?.tone === 'info' ? s.accent : '#1E8A5A';

  // screen swap: quick slide when a new screen appears
  const swapP = springStep((frame - screenAt) / fps, SPRINGS.snappy);

  const content = (
    <div style={{ position: 'absolute', left: 0, top: 0, width: g.CW, height: g.CH, transformOrigin: '0 0', transform: `scale(${scale})`, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transformOrigin: `${g.CW / 2}px ${g.CH / 2}px`, transform: `scale(${zoom}) translate(${tx}px, ${ty}px)` }}>
        <div style={{ position: 'absolute', inset: 0, transform: `translateX(${screenAt > 0 ? (1 - swapP) * 60 : 0}px)`, opacity: screenAt > 0 ? clamp(swapP * 1.6) : 1 }}>
          {screen === 'home' && home}
          {screen === 'page' && pageEl}
          {screen === 'form' && formEl}
          {screen === 'done' && doneEl}
        </div>
        {fr && (
          <>
            <div style={{ position: 'absolute', left: fr.x - 8, top: fr.y - 8, width: fr.w + 16, height: fr.h + 16, borderRadius: 16, boxShadow: `0 0 0 9999px ${alpha('#0B1530', 0.38 * fp)}`, border: `3px solid ${alpha(s.accent, fp)}` }} />
            {focus!.note && <div style={{ position: 'absolute', left: Math.min(fr.x, g.CW - 380), top: fr.y + fr.h + 18, maxWidth: device === 'phone' ? g.CW - 36 : 420, background: '#FFFFFF', borderRadius: 14, padding: `${fs * 0.5}px ${fs * 0.8}px`, fontFamily: 'Inter Variable', fontWeight: 600, fontSize: fs * 0.9, color: s.ink, boxShadow: `0 12px 30px ${alpha('#0B1530', 0.25)}`, opacity: fp, transform: `translateY(${(1 - fp) * 10}px)`, borderLeft: `4px solid ${s.accent}` }}>{focus!.note}</div>}
          </>
        )}
        <Cursor keys={keys} mode={device === 'phone' ? 'touch' : 'mouse'} scale={device === 'phone' ? 0.8 : 1.1} color={s.accent} visibleFrom={firstMove - 8} />
        {toast && toastP > 0 && (
          <div style={{ position: 'absolute', right: device === 'phone' ? 12 : 30, left: device === 'phone' ? 12 : undefined, top: g.header + 14 + (1 - toastP) * -40, minWidth: device === 'phone' ? undefined : 420, background: '#FFFFFF', borderRadius: 16, padding: `${fs * 0.6}px ${fs}px`, display: 'flex', alignItems: 'center', gap: fs * 0.6, fontFamily: 'Inter Variable', fontWeight: 600, fontSize: fs * 0.9, color: s.ink, boxShadow: `0 16px 40px ${alpha('#0B1530', 0.22)}`, opacity: clamp(toastP * 2), borderLeft: `5px solid ${toastCol}` }}>
            <DrawIcon name={toast.tone === 'negative' ? 'CircleX' : 'BellRing'} size={fs * 1.3} color={toastCol} mode="none" strokeWidth={2} />{toast.text}
          </div>
        )}
      </div>
    </div>
  );

  return device === 'phone'
    ? <PhoneFrame width={devW} skin={s} badge={badge}>{content}</PhoneFrame>
    : <BrowserFrame width={devW} height={browserH} url={url ?? s.host} skin={s} badge={badge}>{content}</BrowserFrame>;
};
