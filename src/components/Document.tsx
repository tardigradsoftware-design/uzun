/**
 * Belge, finans, süreç ve bilgi bileşenleri (§7–§10).
 * LegalDocument · DocumentHighlight · FinancialCalculation · BankAccountSimulation · AnimatedTimeline ·
 * StepProgress · WarningPanel · ComparisonScene · OfficialSourcePanel · AnimatedChart · SummaryChecklist · VerificationTag · DataTable
 */
import React from 'react';

import { C, F, R, SHADOW, alpha } from '../themes/brand';
import { springStep } from '../core/springs';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';
import { SPRING, TICK, useTick } from '../animations/motion';

const useP = (at: number, cfg = SPRING.ui) => { const f = useTick(); const fps = TICK; return springStep((f - at) / fps, cfg); };
const fade = (f: number, at: number, d = 8) => clamp((f - at) / d);

export type Tone = 'info' | 'ok' | 'warn' | 'danger';
const TONE: Record<Tone, { c: string; soft: string; icon: string }> = {
  info: { c: C.blue, soft: C.blueSoft, icon: 'i' }, ok: { c: C.green, soft: C.greenSoft, icon: '✓' },
  warn: { c: C.amber, soft: C.amberSoft, icon: '!' }, danger: { c: C.red, soft: C.redSoft, icon: '✕' },
};

export const ToneIcon: React.FC<{ tone: Tone; size?: number }> = ({ tone, size = 34 }) => (
  <span style={{ flex: 'none', width: size, height: size, borderRadius: 99, background: TONE[tone].c, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.ui, fontWeight: 800, fontSize: size * 0.56 }}>{TONE[tone].icon}</span>
);

/** Small tag shown wherever a statement is still under official verification (§9). */
export const VerificationTag: React.FC<{ text?: string; style?: React.CSSProperties }> = ({ text = 'Doğrulama bekliyor', style }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 999, background: C.amberSoft, color: '#92400E', border: `1.5px solid ${alpha(C.amber, 0.5)}`, fontFamily: F.ui, fontWeight: 700, fontSize: 18, ...style }}>
    <span style={{ fontWeight: 900 }}>!</span>{text}
  </span>
);

/** Highlighter / underline / frame drawn over a text span. Wrap words with it inside LegalDocument. */
export const DocumentHighlight: React.FC<{ at: number; mode?: 'marker' | 'underline' | 'frame'; color?: string; children: React.ReactNode }> = ({ at, mode = 'marker', color, children }) => {
  const f = useTick();
  const p = EASE.cubicOut(clamp((f - at) / 14));
  const col = color ?? (mode === 'frame' ? C.red : mode === 'underline' ? C.blue : C.highlight);
  return (
    <span style={{ position: 'relative', display: 'inline' }}>
      {mode === 'marker' && <span style={{ position: 'absolute', left: -4, top: '8%', height: '88%', width: `calc(${p * 100}% + 8px)`, background: col, borderRadius: 4, zIndex: 0 }} />}
      {mode === 'underline' && <span style={{ position: 'absolute', left: 0, bottom: -4, height: 4, width: `${p * 100}%`, background: col, borderRadius: 2 }} />}
      {mode === 'frame' && <span style={{ position: 'absolute', left: -8, top: -6, right: -8, bottom: -6, border: `3px solid ${col}`, borderRadius: 8, opacity: p, transform: `scale(${1.08 - p * 0.08})` }} />}
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </span>
  );
};

/** Paper document (dilekçe, form, sözleşme) with header, body slot, optional stamp/signature. */
export const LegalDocument: React.FC<{ width: number; height: number; title: string; subtitle?: string; children: React.ReactNode; at?: number; stampAt?: number; stamp?: string; signature?: boolean; badge?: string | null; fontSize?: number }> = ({ width, height, title, subtitle, children, at = 0, stampAt, stamp = 'TESLİM ALINDI', signature, badge = 'Temsili örnek belge', fontSize = 23 }) => {
  const f = useTick(); const p = useP(at, SPRING.soft); const sp = useP(stampAt ?? 1e9, SPRING.pop);
  return (
    <div style={{ position: 'relative', width, height, background: C.white, borderRadius: 6, boxShadow: '0 30px 60px -20px rgba(15,23,42,0.35), 0 2px 6px rgba(15,23,42,0.08)', padding: '64px 72px', fontFamily: F.doc, color: C.ink, opacity: fade(f, at), transform: `translateY(${(1 - p) * 40}px) rotate(${(1 - p) * -1.5}deg)` }}>
      <div style={{ textAlign: 'center', fontWeight: 700, fontSize: Math.max(30, fontSize * 1.2), letterSpacing: '0.02em' }}>{title}</div>
      {subtitle && <div style={{ textAlign: 'center', fontSize: 20, color: C.muted, marginTop: 8 }}>{subtitle}</div>}
      <div style={{ marginTop: 40, fontSize, lineHeight: 1.6, whiteSpace: 'pre-line' }}>{children}</div>
      {signature && <svg width="220" height="80" viewBox="0 0 220 80" style={{ position: 'absolute', right: 80, bottom: 70 }}><path d="M10 55 C 40 10, 60 70, 85 35 S 130 20, 140 50 S 190 30, 210 40" fill="none" stroke={C.ink2} strokeWidth="3" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - clamp((f - (stampAt ?? at + 60) + 30) / 20)} /></svg>}
      {stampAt !== undefined && f >= stampAt && (
        <div style={{ position: 'absolute', right: 90, top: height * 0.55, padding: '12px 26px', border: `5px solid ${C.green}`, borderRadius: 12, color: C.green, fontFamily: F.head, fontWeight: 900, fontSize: 30, letterSpacing: '0.08em', transform: `rotate(-12deg) scale(${1.6 - sp * 0.6})`, opacity: clamp(sp * 1.5) }}>{stamp}</div>
      )}
      {badge && <span style={{ position: 'absolute', left: 24, bottom: 18, fontFamily: F.ui, fontSize: 15, fontWeight: 600, color: C.faint }}>{badge}</span>}
    </div>
  );
};

/** Table with rows sliding in; a row can be highlighted. Used for e-Devlet result tables. */
export const DataTable: React.FC<{ columns: string[]; rows: Array<Array<React.ReactNode>>; at: number; each?: number; rowAt?: number[]; widths?: number[]; highlight?: { row: number; at: number; color?: string }; colAt?: Array<{ col: number; at: number }>; fontSize?: number }> = ({ columns, rows, at, each = 5, rowAt, widths, highlight, colAt = [], fontSize = 22 }) => {
  const f = useTick(); const fps = TICK;
  const grid = (widths ?? columns.map(() => 1)).map((w) => `${w}fr`).join(' ');
  return (
    <div style={{ borderRadius: R.md, overflow: 'hidden', border: `1px solid ${C.line}`, background: C.white, fontFamily: F.ui, boxShadow: SHADOW.card }}>
      <div style={{ display: 'grid', gridTemplateColumns: grid, background: '#F1F5F9', fontWeight: 700, fontSize: fontSize * 0.8, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.05em', opacity: fade(f, at) }}>
        {columns.map((c, j) => { const hot = colAt.filter((h) => h.col === j && f >= h.at).length > 0; return <div key={c} style={{ padding: '16px 22px', color: hot ? C.blue : undefined, boxShadow: hot ? `inset 0 -4px 0 ${C.blue}` : 'none', background: hot ? C.blueSoft : undefined }}>{c}</div>; })}
      </div>
      {rows.map((r, i) => {
        const t = rowAt?.[i] ?? at + 6 + i * each; const p = springStep((f - t) / fps, SPRING.ui);
        const hot = highlight && highlight.row === i && f >= highlight.at;
        return (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: grid, borderTop: `1px solid ${C.line}`, fontSize, color: C.ink, background: hot ? alpha(highlight!.color ?? C.blue, 0.1) : C.white, boxShadow: hot ? `inset 5px 0 0 ${highlight!.color ?? C.blue}` : 'none', opacity: fade(f, t, 6), transform: `translateX(${(1 - p) * 30}px)` }}>
            {r.map((c, j) => { const hot = colAt.some((h) => h.col === j && f >= h.at); return <div key={j} style={{ padding: '18px 22px', fontWeight: j === 0 || hot ? 650 : 450, background: hot ? alpha(C.blue, 0.05) : undefined }}>{c}</div>; })}
          </div>
        );
      })}
    </div>
  );
};

export const StatusPill: React.FC<{ tone: Tone; children: React.ReactNode }> = ({ tone, children }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 14px', borderRadius: 999, background: TONE[tone].soft, color: TONE[tone].c, fontWeight: 700, fontSize: '0.82em' }}>
    <span style={{ width: 8, height: 8, borderRadius: 99, background: TONE[tone].c }} />{children}
  </span>
);

/** Counts up to a value; renders TL with Turkish separators. Always labelled temsilî unless official. */
export const MoneyCounter: React.FC<{ value: number; at: number; dur?: number; decimals?: number; suffix?: string; style?: React.CSSProperties }> = ({ value, at, dur = 30, decimals = 2, suffix = ' TL', style }) => {
  const f = useTick();
  const v = value * EASE.cubicOut(clamp((f - at) / dur));
  return <span style={{ fontVariantNumeric: 'tabular-nums', ...style }}>{v.toLocaleString('tr-TR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
};

/** Sum of line items with a total line (§8). */
export const FinancialCalculation: React.FC<{ items: Array<{ label: string; value: number }>; at: number; each?: number; totalLabel?: string; note?: string; width?: number }> = ({ items, at, each = 10, totalLabel = 'Toplam', note = 'Temsilî tutarlar', width = 640 }) => {
  const f = useTick();
  const tAt = at + items.length * each + 8; const total = items.reduce((s, i) => s + i.value, 0);
  return (
    <div style={{ width, padding: 32, borderRadius: R.lg, background: C.white, boxShadow: SHADOW.float, fontFamily: F.ui }}>
      {items.map((it, i) => (
        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', fontSize: 25, color: C.ink2, opacity: fade(f, at + i * each), borderBottom: `1px dashed ${C.line}` }}>
          <span>{it.label}</span><MoneyCounter value={it.value} at={at + i * each} dur={16} style={{ fontWeight: 600 }} />
        </div>
      ))}
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '18px 0 4px', fontSize: 32, fontWeight: 800, color: C.green, opacity: fade(f, tAt) }}>
        <span>{totalLabel}</span><MoneyCounter value={total} at={tAt} dur={26} />
      </div>
      {note && <div style={{ marginTop: 10, fontSize: 16, color: C.faint, fontWeight: 600 }}>{note}</div>}
    </div>
  );
};

/** Mobile bank app: balance + incoming transfer notification (§8). */
export const BankAccountSimulation: React.FC<{ bank?: string; ibanMasked: string; balanceBefore: number; incoming: number; incomingAt: number; incomingLabel: string; at?: number }> = ({ bank = 'Örnek Bank', ibanMasked, balanceBefore, incoming, incomingAt, incomingLabel, at = 0 }) => {
  const f = useTick(); const pn = useP(incomingAt, SPRING.pop);
  const bal = balanceBefore + (f >= incomingAt + 8 ? incoming * EASE.cubicOut(clamp((f - incomingAt - 8) / 26)) : 0);
  return (
    <div style={{ position: 'absolute', inset: 0, fontFamily: F.ui, background: C.bg }}>
      <div style={{ background: `linear-gradient(160deg, ${C.blueInk}, ${C.blue})`, color: '#fff', padding: '28px 30px 40px', opacity: fade(f, at) }}>
        <div style={{ fontSize: 20, fontWeight: 700, opacity: 0.9 }}>{bank}</div>
        <div style={{ marginTop: 26, fontSize: 17, opacity: 0.8 }}>Vadesiz TL Hesabı</div>
        <div style={{ fontSize: 46, fontWeight: 800, marginTop: 6, fontVariantNumeric: 'tabular-nums' }}>{bal.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} TL</div>
        <div style={{ fontFamily: F.mono, fontSize: 16, opacity: 0.85, marginTop: 8 }}>{ibanMasked}</div>
      </div>
      <div style={{ padding: '22px 22px 0', fontSize: 17, fontWeight: 700, color: C.muted }}>Son hareketler</div>
      {f >= incomingAt && (
        <div style={{ margin: '12px 18px', padding: '18px 20px', borderRadius: 18, background: C.white, boxShadow: SHADOW.card, display: 'flex', alignItems: 'center', gap: 14, transform: `translateY(${(1 - pn) * -30}px) scale(${0.94 + pn * 0.06})`, opacity: clamp(pn * 2), border: `2px solid ${alpha(C.green, 0.35)}` }}>
          <span style={{ width: 44, height: 44, borderRadius: 99, background: C.greenSoft, color: C.green, fontSize: 24, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>↓</span>
          <div style={{ flex: 1 }}><div style={{ fontSize: 19, fontWeight: 700, color: C.ink }}>Gelen havale</div><div style={{ fontSize: 15, color: C.muted }}>{incomingLabel}</div></div>
          <div style={{ fontSize: 21, fontWeight: 800, color: C.green }}>+{incoming.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}</div>
        </div>
      )}
      {[0, 1].map((i) => <div key={i} style={{ margin: '12px 18px', height: 72, borderRadius: 18, background: C.white, opacity: 0.6 }} />)}
    </div>
  );
};

/** Horizontal timeline with milestones (§10). */
export const AnimatedTimeline: React.FC<{ points: Array<{ label: string; sub?: string; tone?: Tone }>; at: number; each?: number; width: number }> = ({ points, at, each = 14, width }) => {
  const f = useTick();
  const lineP = EASE.cubicOut(clamp((f - at) / (points.length * each)));
  return (
    <div style={{ position: 'relative', width, height: 200, fontFamily: F.ui }}>
      <div style={{ position: 'absolute', left: 30, right: 30, top: 50, height: 6, borderRadius: 3, background: C.line }} />
      <div style={{ position: 'absolute', left: 30, top: 50, height: 6, borderRadius: 3, background: C.blue, width: (width - 60) * lineP }} />
      {points.map((p, i) => {
        const x = 30 + ((width - 60) * i) / Math.max(1, points.length - 1); const t = at + i * each; const s = springStep((f - t) / TICK, SPRING.pop);
        const col = TONE[p.tone ?? 'info'].c;
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: 0, transform: 'translateX(-50%)', textAlign: 'center', width: 260, opacity: fade(f, t) }}>
            <div style={{ margin: '34px auto 0', width: 38, height: 38, borderRadius: 99, background: C.white, border: `6px solid ${col}`, transform: `scale(${s})` }} />
            <div style={{ marginTop: 16, fontSize: 24, fontWeight: 750, color: C.ink }}>{p.label}</div>
            {p.sub && <div style={{ fontSize: 18, color: C.muted, marginTop: 4 }}>{p.sub}</div>}
          </div>
        );
      })}
    </div>
  );
};

/** "ADIM x/5 — başlık" progress indicator; completed steps get a check (§10). */
export const StepProgress: React.FC<{ steps: string[]; current: number; at?: number; compact?: boolean }> = ({ steps, current, at = 0, compact }) => {
  const f = useTick();
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: F.ui, opacity: fade(f, at) }}>
      {steps.map((s, i) => {
        const done = i < current, now = i === current;
        return (
          <React.Fragment key={i}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: now ? '8px 18px 8px 8px' : 8, borderRadius: 999, background: now ? C.ink : done ? C.greenSoft : alpha(C.white, 0.9), border: `1.5px solid ${now ? C.ink : done ? alpha(C.green, 0.4) : C.line}`, boxShadow: now ? SHADOW.card : 'none' }}>
              <span style={{ width: 30, height: 30, borderRadius: 99, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 800, background: now ? C.blue : done ? C.green : C.line, color: now || done ? '#fff' : C.muted }}>{done ? '✓' : i + 1}</span>
              {now && !compact && <span style={{ color: '#fff', fontWeight: 700, fontSize: 18, whiteSpace: 'nowrap' }}>{s}</span>}
            </div>
            {i < steps.length - 1 && <span style={{ width: 18, height: 2, background: done ? C.green : C.line }} />}
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** Full-width step title card: "ADIM 2/5" + title (StepIntro). */
export const StepIntro: React.FC<{ n: number; total: number; title: string; at: number; out?: number }> = ({ n, total, title, at, out }) => {
  const f = useTick(); const p = useP(at, SPRING.ui);
  const o = out !== undefined ? 1 - clamp((f - out) / 8) : 1;
  return (
    <div style={{ fontFamily: F.head, opacity: fade(f, at, 6) * o, transform: `translateY(${(1 - p) * 30}px)` }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '10px 22px', borderRadius: 999, background: C.blue, color: '#fff', fontWeight: 800, fontSize: 26, letterSpacing: '0.08em' }}>ADIM {n}/{total}</div>
      <div style={{ marginTop: 22, fontSize: 70, fontWeight: 800, color: C.ink, letterSpacing: '-0.025em', lineHeight: 1.08, maxWidth: 1300 }}>{title}</div>
    </div>
  );
};

export const WarningPanel: React.FC<{ tone?: Tone; title: string; body?: React.ReactNode; at: number; width?: number; style?: React.CSSProperties }> = ({ tone = 'warn', title, body, at, width = 720, style }) => {
  const f = useTick(); const p = useP(at, SPRING.ui);
  return (
    <div style={{ width, display: 'flex', gap: 20, padding: '26px 30px', borderRadius: R.lg, background: C.white, boxShadow: SHADOW.float, borderLeft: `8px solid ${TONE[tone].c}`, fontFamily: F.ui, opacity: fade(f, at), transform: `translateY(${(1 - p) * 24}px)`, ...style }}>
      <ToneIcon tone={tone} size={42} />
      <div><div style={{ fontSize: 29, fontWeight: 800, color: C.ink, lineHeight: 1.2 }}>{title}</div>{body && <div style={{ marginTop: 8, fontSize: 22, color: C.muted, lineHeight: 1.45 }}>{body}</div>}</div>
    </div>
  );
};

/** Split screen: wrong (left, red) vs right (right, green) (§10). */
export const ComparisonScene: React.FC<{ wrong: { title: string; items: string[] }; right: { title: string; items: string[] }; at: number; rightAt: number; width: number }> = ({ wrong, right, at, rightAt, width }) => {
  const f = useTick();
  const col = (side: typeof wrong, tone: Tone, t: number) => {
    const p = springStep((f - t) / TICK, SPRING.ui);
    return (
      <div style={{ flex: 1, padding: 36, borderRadius: R.lg, background: C.white, boxShadow: SHADOW.float, borderTop: `8px solid ${TONE[tone].c}`, opacity: fade(f, t), transform: `translateY(${(1 - p) * 30}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 32, fontWeight: 800, color: TONE[tone].c }}><ToneIcon tone={tone} size={40} />{side.title}</div>
        {side.items.map((it, i) => <div key={i} style={{ marginTop: 20, fontSize: 25, color: C.ink2, lineHeight: 1.4, opacity: fade(f, t + 8 + i * 6) }}>{it}</div>)}
      </div>
    );
  };
  return <div style={{ width, display: 'flex', gap: 36, fontFamily: F.ui }}>{col(wrong, 'danger', at)}{col(right, 'ok', rightAt)}</div>;
};

/** Official source card shown in-video (§9): institution, page title, address, check date. */
export const OfficialSourcePanel: React.FC<{ sources: Array<{ org: string; title: string; url: string }>; at: number; checkedAt: string; width?: number }> = ({ sources, at, checkedAt, width = 820 }) => {
  const f = useTick();
  return (
    <div style={{ width, padding: 30, borderRadius: R.lg, background: C.white, boxShadow: SHADOW.float, fontFamily: F.ui, opacity: fade(f, at) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 19, fontWeight: 800, letterSpacing: '0.1em', color: C.blue }}>RESMİ KAYNAKLAR</div>
      {sources.map((s, i) => (
        <div key={i} style={{ display: 'flex', gap: 16, marginTop: 18, paddingTop: 18, borderTop: `1px solid ${C.line}`, opacity: fade(f, at + 6 + i * 6) }}>
          <ToneIcon tone="ok" size={30} />
          <div><div style={{ fontSize: 23, fontWeight: 700, color: C.ink }}>{s.title}</div><div style={{ fontSize: 18, color: C.muted, marginTop: 2 }}>{s.org} · <span style={{ fontFamily: F.mono, fontSize: 16 }}>{s.url}</span></div></div>
        </div>
      ))}
      <div style={{ marginTop: 18, fontSize: 16, color: C.faint, fontWeight: 600 }}>Kontrol tarihi: {checkedAt}</div>
    </div>
  );
};

/** Bar chart (§10). */
export const AnimatedChart: React.FC<{ bars: Array<{ label: string; value: number; tone?: Tone }>; at: number; width: number; height: number; unit?: string }> = ({ bars, at, width, height, unit = '' }) => {
  const f = useTick(); const max = Math.max(...bars.map((b) => b.value)); const bw = width / bars.length;
  return (
    <div style={{ position: 'relative', width, height, fontFamily: F.ui }}>
      {bars.map((b, i) => {
        const p = EASE.cubicOut(clamp((f - at - i * 6) / 24)); const h = (height - 70) * (b.value / max) * p;
        return (
          <div key={i} style={{ position: 'absolute', left: i * bw + bw * 0.18, width: bw * 0.64, bottom: 40, height: h, background: TONE[b.tone ?? 'info'].c, borderRadius: '12px 12px 4px 4px' }}>
            <div style={{ position: 'absolute', top: -36, width: '100%', textAlign: 'center', fontSize: 22, fontWeight: 800, color: C.ink, opacity: p }}>{Math.round(b.value * p).toLocaleString('tr-TR')}{unit}</div>
            <div style={{ position: 'absolute', bottom: -36, width: '100%', textAlign: 'center', fontSize: 19, color: C.muted }}>{b.label}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Closing checklist; each item ticks on its own frame (§10). */
export const SummaryChecklist: React.FC<{ title: string; items: Array<{ text: string; sub?: string; at: number; tag?: string }>; at: number; width?: number }> = ({ title, items, at, width = 1100 }) => {
  const f = useTick(); const fps = TICK;
  return (
    <div style={{ width, padding: '40px 48px', borderRadius: R.xl, background: C.white, boxShadow: SHADOW.float, fontFamily: F.ui, opacity: fade(f, at) }}>
      <div style={{ fontFamily: F.head, fontSize: 40, fontWeight: 800, color: C.ink, letterSpacing: '-0.02em' }}>{title}</div>
      {items.map((it, i) => {
        const p = springStep((f - it.at) / fps, SPRING.pop); const on = f >= it.at;
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 22, paddingTop: 22, borderTop: `1px solid ${C.line}`, opacity: 0.35 + 0.65 * fade(f, it.at - 4) }}>
            <span style={{ flex: 'none', width: 44, height: 44, borderRadius: 12, border: `3px solid ${on ? C.green : C.line2}`, background: on ? C.green : C.white, color: '#fff', fontSize: 26, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ transform: `scale(${p})` }}>✓</span></span>
            <div style={{ flex: 1 }}><div style={{ fontSize: 28, fontWeight: 700, color: C.ink }}>{it.text}</div>{it.sub && <div style={{ fontSize: 20, color: C.muted, marginTop: 4 }}>{it.sub}</div>}</div>
            {it.tag && <VerificationTag text={it.tag} />}
          </div>
        );
      })}
    </div>
  );
};
