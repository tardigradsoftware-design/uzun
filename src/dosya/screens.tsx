/** Ekran simülasyonu: dosyaya ataşla tutturulmuş tarayıcı penceresi (arama / tablo / form). Tüm veriler temsilî, kişisel alanlar maskeli. */
import React from 'react';
import { useTick } from '../animations/motion';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';
import { FONT, P, PORTALS, type PortalKey } from './theme';
import { Icon, Sfx, Typed, rise, useClock } from './kit';

type Tone = 'ok' | 'warn' | 'danger' | 'info';
const TONE: Record<Tone, { bg: string; fg: string }> = {
  ok: { bg: '#E3F1E8', fg: '#1E6B47' }, warn: { bg: '#FBF0D5', fg: '#8A5A00' }, danger: { bg: '#F9E0E0', fg: '#B3141F' }, info: { bg: '#E6ECF7', fg: '#294C9A' },
};
type Cell = string | { pill: string; tone: Tone };

export type EkranProps =
  | { kind: 'arama'; portal: PortalKey; query: string; type: string; typeEnd?: string; results?: Array<{ title: string; org?: string }>; resultsAt?: string; click?: string }
  | { kind: 'tablo'; portal: PortalKey; breadcrumb?: string; title: string; columns: string[]; widths?: number[]; rows: Array<{ cells: Cell[]; at: string }>; cols?: Array<{ col: number; at: string }>; highlight?: { row: number; at: string }; note?: string }
  | { kind: 'form'; portal: PortalKey; breadcrumb?: string; title: string; fields: Array<{ label: string; value: string; at: string; mono?: boolean }>; checks?: Array<{ label: string; at: string }>; submit: { label: string; at: string }; success?: { title: string; sub?: string } };

const W = 1400, H = 790, X0 = 260, Y0 = 150; // pencere (sahne koordinatı)

/** İmleç: hedef noktalar arasında yumuşak geçiş, tıklamada halka. */
const Cursor: React.FC<{ path: Array<{ t: number; x: number; y: number; click?: boolean }> }> = ({ path }) => {
  const t = useTick(); if (!path.length || t < path[0].t - 16) return null;
  let x = path[0].x + 260, y = path[0].y + 220, click = -1e9;
  path.forEach((p, i) => {
    const prev = i ? path[i - 1] : { x: p.x + 260, y: p.y + 220 };
    const k = EASE.cubicInOut(clamp((t - (p.t - 14)) / 14));
    if (t >= p.t - 14) { x = prev.x + (p.x - prev.x) * k; y = prev.y + (p.y - prev.y) * k; }
    if (p.click && t >= p.t) click = p.t;
  });
  const r = clamp((t - click) / 12);
  return (
    <div style={{ position: 'absolute', left: x, top: y, zIndex: 20 }}>
      {r < 1 && <div style={{ position: 'absolute', left: -26, top: -26, width: 52, height: 52, borderRadius: 99, border: `3px solid ${P.red}`, opacity: 1 - r, transform: `scale(${0.4 + r})` }} />}
      <svg width="34" height="34" viewBox="0 0 24 24" style={{ filter: 'drop-shadow(0 3px 4px rgba(0,0,0,0.3))' }}><path d="M5 3l14 8-6 1.5L10 19z" fill={P.ink} stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>
    </div>
  );
};

const Window: React.FC<{ portal: PortalKey; children: React.ReactNode; enter: number }> = ({ portal, children, enter }) => {
  const t = useTick(); const pt = PORTALS[portal]; const p = rise(t, enter, 16, 'quartOut');
  return (
    <div style={{ position: 'absolute', left: X0, top: Y0, width: W, height: H, transform: `translateY(${(1 - p) * 40}px) rotate(-0.4deg)`, opacity: p }}>
      <div style={{ position: 'absolute', inset: 0, background: '#fff', borderRadius: 14, boxShadow: '0 2px 0 rgba(22,19,15,0.08), 0 40px 80px -30px rgba(22,19,15,0.45)', overflow: 'hidden', border: `1px solid ${P.rule}` }}>
        <div style={{ height: 52, background: '#EFECE6', display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px' }}>
          {['#E5776D', '#E9BE58', '#79B568'].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 99, background: c }} />)}
          <div style={{ marginLeft: 22, flex: 1, height: 32, borderRadius: 8, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: FONT.ui, fontSize: 19, color: '#5E5A52' }}>🔒&nbsp;&nbsp;{pt.url}</div>
        </div>
        <div style={{ height: 68, background: pt.color, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px', color: '#fff', fontFamily: FONT.ui, fontWeight: 650, fontSize: 27 }}>
          <span>{pt.name}</span><span style={{ fontWeight: 500, fontSize: 21, opacity: 0.9 }}>A**** Y****</span>
        </div>
        <div style={{ position: 'absolute', top: 120, left: 0, right: 0, bottom: 0 }}>{children}</div>
        <div style={{ position: 'absolute', right: 18, bottom: 14, fontFamily: FONT.mono, fontSize: 17, color: '#fff', background: 'rgba(22,19,15,0.78)', borderRadius: 6, padding: '5px 10px', letterSpacing: '0.04em' }}>Temsili eğitim ekranı</div>
      </div>
      {/* ataş */}
      <svg width="70" height="150" viewBox="0 0 70 150" style={{ position: 'absolute', left: 60, top: -58 }}><path d="M22 100V25a13 13 0 0126 0v90a20 20 0 01-40 0V40" fill="none" stroke="#8D877B" strokeWidth="6" strokeLinecap="round" /></svg>
    </div>
  );
};

const Arama: React.FC<Extract<EkranProps, { kind: 'arama' }>> = ({ portal, query, type, typeEnd, results = [], resultsAt, click }) => {
  const c = useClock(); const t = c.t;
  const t0 = c.at(type); const t1 = typeEnd ? c.at(typeEnd) : t0 + Math.min(60, query.length * 1.6);
  const tr = resultsAt ? c.at(resultsAt) : t1 + 6; const tc = click ? c.at(click) : -1;
  const pr = rise(t, tr, 12);
  const box = { x: X0 + 200, y: Y0 + 120 + 170 };
  return (
    <>
      <Window portal={portal} enter={0}>
        <div style={{ textAlign: 'center', marginTop: 70, fontFamily: FONT.ui, fontWeight: 600, fontSize: 38, color: P.ink }}>{portal === 'edevlet' ? 'Size nasıl yardımcı olabiliriz?' : 'Hizmet ara'}</div>
        <div style={{ margin: '40px auto 0', width: 1000, height: 78, borderRadius: 14, border: `3px solid ${t >= t0 ? PORTALS[portal].color : P.rule}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 26px', fontFamily: FONT.ui, fontSize: 30, color: P.ink }}>
          <Icon name="search" size={32} color={P.muted} /><span style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}><Typed text={query} start={t0} end={t1} /></span>
        </div>
        <div style={{ margin: '14px auto 0', width: 1000, opacity: pr, transform: `translateY(${(1 - pr) * 12}px)` }}>
          {results.map((r, i) => (
            <div key={i} style={{ padding: '22px 28px', borderRadius: 12, marginBottom: 10, background: tc >= 0 && t >= tc && i === 0 ? '#F6EFE1' : '#FAF9F7', border: `2px solid ${tc >= 0 && t >= tc && i === 0 ? PORTALS[portal].color : '#ECE8E1'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><div style={{ fontFamily: FONT.ui, fontWeight: 600, fontSize: 28, color: P.ink }}>{r.title}</div>{r.org && <div style={{ fontFamily: FONT.ui, fontSize: 21, color: P.muted, marginTop: 4 }}>{r.org}</div>}</div>
              <Icon name="arrow" size={30} color={P.muted} />
            </div>
          ))}
        </div>
      </Window>
      <Sfx at={t0} name="key" volume={0.16} />
      {tc >= 0 && <Sfx at={tc} name="click" volume={0.3} />}
      <Cursor path={[{ t: t0 - 4, x: box.x + 900, y: box.y + 20 }, ...(tc >= 0 ? [{ t: tc, x: box.x + 400, y: box.y + 150, click: true }] : [])]} />
    </>
  );
};

const Tablo: React.FC<Extract<EkranProps, { kind: 'tablo' }>> = ({ portal, breadcrumb, title, columns, widths, rows, cols = [], highlight, note = 'Temsilî kayıtlar' }) => {
  const c = useClock(); const t = c.t;
  const w = widths ?? columns.map(() => 100 / columns.length);
  const colAt = cols.map((x) => ({ col: x.col, at: c.at(x.at) }));
  const activeCol = colAt.filter((x) => t >= x.at).pop()?.col ?? -1;
  const hl = highlight ? { row: highlight.row, at: c.at(highlight.at) } : null;
  return (
    <Window portal={portal} enter={0}>
      <div style={{ padding: '30px 56px' }}>
        {breadcrumb && <div style={{ fontFamily: FONT.ui, fontSize: 20, color: P.muted }}>{breadcrumb}</div>}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6 }}>
          <div style={{ fontFamily: FONT.ui, fontWeight: 650, fontSize: 36, color: P.ink }}>{title}</div>
          <div style={{ fontFamily: FONT.mono, fontSize: 18, color: '#B07A00' }}>{note}</div>
        </div>
        <div style={{ marginTop: 26, border: '1px solid #E6E1D8', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ display: 'flex', background: '#F4F1EB' }}>
            {columns.map((h, i) => <div key={i} style={{ width: `${w[i]}%`, padding: '16px 22px', fontFamily: FONT.ui, fontWeight: 650, fontSize: 19, letterSpacing: '0.06em', textTransform: 'uppercase', color: i === activeCol ? P.red : P.muted, borderBottom: `3px solid ${i === activeCol ? P.red : 'transparent'}` }}>{h}</div>)}
          </div>
          {rows.map((r, ri) => {
            const ra = c.at(r.at); const p = rise(t, ra, 10); const on = hl && hl.row === ri && t >= hl.at;
            return (
              <div key={ri} style={{ display: 'flex', alignItems: 'center', opacity: p, transform: `translateX(${(1 - p) * -20}px)`, background: on ? '#FDF3D0' : ri % 2 ? '#FCFBF9' : '#fff', borderTop: '1px solid #EFEBE4', outline: on ? `3px solid ${P.red}` : 'none', outlineOffset: -3 }}>
                {r.cells.map((cell, ci) => (
                  <div key={ci} style={{ width: `${w[ci]}%`, padding: '19px 22px', fontFamily: ci === 0 ? FONT.ui : FONT.mono, fontWeight: ci === 0 ? 600 : 500, fontSize: 25, color: P.ink, background: ci === activeCol ? 'rgba(193,18,31,0.05)' : 'transparent' }}>
                    {typeof cell === 'string' ? cell : <span style={{ fontFamily: FONT.ui, fontSize: 20, fontWeight: 650, padding: '6px 14px', borderRadius: 99, background: TONE[cell.tone].bg, color: TONE[cell.tone].fg }}>{cell.pill}</span>}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
      {rows.map((r, i) => <Sfx key={i} at={c.at(r.at)} name="pop" volume={0.14} />)}
    </Window>
  );
};

const Form: React.FC<Extract<EkranProps, { kind: 'form' }>> = ({ portal, breadcrumb, title, fields, checks = [], submit, success }) => {
  const c = useClock(); const t = c.t; const ts = c.at(submit.at); const ps = rise(t, ts + 10, 12);
  const fieldY = (i: number) => Y0 + 120 + 150 + i * 116;
  const path = [
    ...fields.map((f, i) => ({ t: c.at(f.at), x: X0 + 480, y: fieldY(i) + 40, click: true })),
    ...checks.map((ch, i) => ({ t: c.at(ch.at), x: X0 + 82, y: fieldY(fields.length) + 20 + i * 58, click: true })),
    { t: ts, x: X0 + 150, y: fieldY(fields.length) + checks.length * 58 + 52, click: true },
  ].sort((a, b) => a.t - b.t);
  return (
    <>
      <Window portal={portal} enter={0}>
        <div style={{ padding: '30px 56px', opacity: 1 - ps * 0.85 }}>
          {breadcrumb && <div style={{ fontFamily: FONT.ui, fontSize: 20, color: P.muted }}>{breadcrumb}</div>}
          <div style={{ fontFamily: FONT.ui, fontWeight: 650, fontSize: 36, color: P.ink, marginTop: 6 }}>{title}</div>
          {fields.map((f, i) => {
            const fa = c.at(f.at); const on = t >= fa;
            return (
              <div key={i} style={{ marginTop: i ? 22 : 30 }}>
                <div style={{ fontFamily: FONT.ui, fontSize: 21, fontWeight: 600, color: P.ink2 }}>{f.label}</div>
                <div style={{ marginTop: 8, width: 860, height: 62, borderRadius: 10, border: `2px solid ${on ? PORTALS[portal].color : '#DDD7CC'}`, display: 'flex', alignItems: 'center', padding: '0 20px', fontFamily: f.mono ? FONT.mono : FONT.ui, fontSize: 26, color: P.ink }}>
                  <Typed text={f.value} start={fa} end={fa + Math.min(36, f.value.length * 1.5)} caret={on} />
                </div>
              </div>
            );
          })}
          {checks.map((ch, i) => {
            const on = t >= c.at(ch.at);
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: i ? 14 : 28, fontFamily: FONT.ui, fontSize: 26, color: P.ink }}>
                <div style={{ width: 38, height: 38, borderRadius: 8, border: `2.5px solid ${on ? PORTALS[portal].color : '#BDB6A8'}`, background: on ? PORTALS[portal].color : '#fff', display: 'grid', placeItems: 'center' }}>{on && <Icon name="check" size={28} color="#fff" stroke={3} />}</div>
                {ch.label}
              </div>
            );
          })}
          <div style={{ marginTop: 30, display: 'inline-block', padding: '16px 40px', borderRadius: 10, background: PORTALS[portal].color, color: '#fff', fontFamily: FONT.ui, fontWeight: 650, fontSize: 26, transform: `scale(${t >= ts && t < ts + 6 ? 0.95 : 1})` }}>{submit.label}</div>
        </div>
        {success && ps > 0 && (
          <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', opacity: ps }}>
            <div style={{ textAlign: 'center', transform: `scale(${0.9 + 0.1 * ps})` }}>
              <div style={{ width: 120, height: 120, borderRadius: 99, background: '#E3F1E8', display: 'grid', placeItems: 'center', margin: '0 auto' }}><Icon name="check" size={76} color={P.green} stroke={2.6} /></div>
              <div style={{ fontFamily: FONT.ui, fontWeight: 650, fontSize: 40, color: P.ink, marginTop: 26 }}>{success.title}</div>
              {success.sub && <div style={{ fontFamily: FONT.ui, fontSize: 26, color: P.muted, marginTop: 10 }}>{success.sub}</div>}
            </div>
          </div>
        )}
      </Window>
      <Sfx at={ts} name="click" volume={0.3} />
      {success && <Sfx at={ts + 10} name="success" volume={0.22} />}
      <Cursor path={path} />
    </>
  );
};

export const Ekran: React.FC<EkranProps> = (p) => (p.kind === 'arama' ? <Arama {...p} /> : p.kind === 'tablo' ? <Tablo {...p} /> : <Form {...p} />);
