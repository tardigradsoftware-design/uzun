/**
 * Hazır çekim kalıpları (her videoda farklı veriyle): bölüm vuruşu, e-Devlet ekranları (giriş / arama / tablo / form)
 * odak kamerasıyla, yorum çağrısı, abone, kontrol kartı. Ekranlar "Temsili eğitim ekranı"; kişisel alanlar maskeli.
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';
import { C, F, Person, SAFE, SHADOW, Sfx, Slam, Win, fitSize, fitWidth, r } from './art';
import { type Shot, useShot } from './engine';

export const typed = (text: string, t: number, a: number, b: number) => text.slice(0, Math.round(clamp((t - a) / Math.max(1, b - a)) * text.length));

/* ── BÖLÜM: anlatıdaki geçiş ifadesi dev yazı + flaş, ardından konu satırı ── */
export function chapter(at: string, o: { kicker: string; title: string; titleAt: string; tone?: 'gold' | 'red' }): Shot {
  const col = o.tone === 'red' ? C.red : C.gold; const txt = o.tone === 'red' ? C.red : C.hi;
  const Comp: React.FC = () => {
    const { t, T } = useShot(); const s = T(o.titleAt); const strobe = t < 10 && Math.floor(t / 2) % 2 === 0;
    // başlık, (gerekirse iki satıra bölünen) bölüm yazısının altından başlar — üst üste binmez
    const ks = o.kicker.length > 14 ? 130 : o.kicker.length > 10 ? 170 : 230; const kw = fitWidth(o.kicker.toLocaleUpperCase('tr-TR'), ks); const lines = Math.max(1, Math.ceil(kw / 1250));
    const titleTop = Math.max(500, 200 + lines * ks * 0.95 + 50);
    return (
      <AbsoluteFill style={{ background: strobe ? col : 'transparent' }}>
        <div style={{ position: 'absolute', left: 175, top: 130, padding: '6px 18px', borderRadius: 999, background: strobe ? 'rgba(255,255,255,0.6)' : C.ink, fontFamily: F.u, fontWeight: 800, fontSize: 24, letterSpacing: '0.12em', color: strobe ? C.ink : '#fff' }}>HUKUK NOTU</div>
        <Sfx at={0} name="sig" volume={0.35} />
        <Slam at={0} text={o.kicker.toLocaleUpperCase('tr-TR')} size={o.kicker.length > 14 ? 130 : o.kicker.length > 10 ? 170 : 230} color={strobe ? C.ink : txt} style={{ left: 170, top: 200, width: 1250, whiteSpace: 'normal' }} />
        {t >= s && <div style={{ position: 'absolute', left: 175, top: titleTop, width: 1240, fontFamily: F.d, fontWeight: 850, fontSize: 100, lineHeight: 1.02, letterSpacing: '-0.03em', color: C.fg, clipPath: `inset(-10% ${(1 - r(t, s, 12)) * 100}% -10% 0)` }}>{o.title}</div>}
        <div style={{ position: 'absolute', left: 175, top: Math.min(1000, titleTop + 330), height: 14, width: 700 * r(t, s + 6, 14), background: C.red }} />
      </AbsoluteFill>
    );
  };
  return { at, C: Comp, uses: [o.titleAt], sfx: 'impact', shake: true, flash: true, chapter: o.title, caption: false,
    host: o.tone === 'red' ? [{ g: 'stop', e: 'ciddi', place: 'side' }] : [{ g: 'celebrate', e: 'mutlu', place: 'side' }, { at: o.titleAt, g: 'point', e: 'mutlu', place: 'side' }] };
}

/* ── ekran iskeleti ── */
/** odak kamerası: anahtar karelerle (merkez x, y, yakınlık z) yumuşak geçiş */
export const FocusCam: React.FC<{ keys: Key[]; children: React.ReactNode }> = ({ keys, children }) => {
  const { t } = useShot(); let k = keys[0];
  for (let i = 1; i < keys.length; i++) { const a = keys[i - 1], b = keys[i]; if (t >= b.t - 10) { const p = EASE.cubicInOut(clamp((t - b.t + 10) / 14)); k = { t: 0, x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, z: a.z + (b.z - a.z) * p }; } }
  // kullanıcı tercihi: panelde derin yakınlaşma kalır (alan/odak satırı kadrajın ortasında); taşma denetimi bu kırpmayı saymaz (data-zoom)
  return <AbsoluteFill data-zoom style={{ transform: `translate(${960 - k.x * k.z}px, ${540 - k.y * k.z}px) scale(${k.z})`, transformOrigin: '0 0' }}>{children}</AbsoluteFill>;
};
export const WX = 310, WY = 150, WW = 1300, WH = 780, BODY = WY + 40 + 96; // pencere ve gövde üstü (sahne koordinatı)
export type Key = { t: number; x: number; y: number; z: number };
/** e-Devlet benzeri pencere (temsilî) + odak kamerası; çocuklar gövdeye (BODY'den itibaren) yerleşir */
export const Screen: React.FC<{ keys: Key[]; head: string; brand?: string; children: React.ReactNode }> = ({ keys, head, brand = 'e-Devlet Kapısı', children }) => (
  <AbsoluteFill>
    <FocusCam keys={keys}>
      <Win w={WW} h={WH} style={{ left: WX, top: WY }}>
        <div style={{ height: 96, background: C.edv, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 44px', fontFamily: F.u, fontWeight: 800, fontSize: 34, color: '#fff' }}><span>{brand}</span><span style={{ fontWeight: 500, fontSize: 24, opacity: 0.85 }}>{head}</span></div>
        <div style={{ position: 'relative' }}>{children}</div>
      </Win>
    </FocusCam>
    <div style={{ position: 'absolute', left: WX, top: WY + WH + 14, fontFamily: F.u, fontWeight: 700, fontSize: 22, letterSpacing: '0.08em', color: C.dim }}>TEMSİLİ EĞİTİM EKRANI · HUKUK NOTU · kişisel bilgiler maskelidir</div>
  </AbsoluteFill>
);
export const field = (on: boolean): React.CSSProperties => ({ marginTop: 10, height: 84, borderRadius: 14, border: `4px solid ${on ? C.blue : '#D5D9E2'}`, display: 'flex', alignItems: 'center', padding: '0 24px', fontFamily: F.m, fontSize: 38, letterSpacing: '0.06em', color: C.ink, background: '#fff' });
export const btn = (on: boolean, press: boolean): React.CSSProperties => ({ display: 'inline-grid', placeItems: 'center', height: 88, padding: '0 54px', borderRadius: 14, background: on ? '#8E0B16' : C.edv, fontFamily: F.u, fontWeight: 800, fontSize: 34, color: '#fff', transform: `scale(${press ? 0.94 : 1})` });

/* ── GİRİŞ ── */
export function login(at: string, o: { id: string; pass: string; submit: string }): Shot {
  const Comp: React.FC = () => {
    const { t, T } = useShot(); const a = T(o.id), b = T(o.pass), g = T(o.submit);
    const keys = [{ t: 0, x: 960, y: 540, z: 1 }, { t: a, x: 780, y: BODY + 110, z: 1.55 }, { t: b, x: 780, y: BODY + 280, z: 1.55 }, { t: g, x: 900, y: BODY + 360, z: 1.25 }];
    return (
      <>
        <Screen keys={keys} head="Giriş">
          {([['T.C. Kimlik No', '•••••••••••', a], ['e-Devlet Şifresi', '••••••••', b]] as const).map(([l, v, x], i) => (
            <div key={i} style={{ position: 'absolute', left: 120, top: 40 + i * 170, width: 820 }}>
              <div style={{ fontFamily: F.u, fontWeight: 600, fontSize: 28, color: '#4A5268' }}>{l}</div>
              <div style={{ ...field(t >= x), letterSpacing: '0.24em' }}>{typed(v, t, x, x + 14)}</div>
            </div>))}
          <div style={{ position: 'absolute', left: 120, top: 400 }}><div style={btn(t >= g, t >= g && t < g + 5)}>Giriş Yap</div></div>
        </Screen>
        <Sfx at={a} name="key" volume={0.2} /><Sfx at={b} name="key" volume={0.2} /><Sfx at={g} name="click" volume={0.35} />
      </>
    );
  };
  return { at, C: Comp, panel: true, uses: [o.id, o.pass, o.submit], host: [{ g: 'point', place: 'corner' }, { at: o.submit, g: 'thumbs', e: 'mutlu' }] };
}

/* ── ARAMA: yazılır → sonuç → tıklanır ── */
export function search(at: string, o: { query: string; type: string; typeEnd: string; result: { title: string; org?: string; at?: string }; click?: string; brand?: string }): Shot {
  const Comp: React.FC = () => {
    const { t, T, dur } = useShot(); const a = T(o.type), y = T(o.typeEnd); const s = o.result.at ? T(o.result.at) : y + 8; const k = o.click ? T(o.click) : dur + 99;
    const keys = [{ t: 0, x: 960, y: 540, z: 1 }, { t: a, x: 900, y: BODY + 90, z: 1.55 }, { t: s, x: 900, y: BODY + 260, z: 1.3 }, ...(o.click ? [{ t: k, x: 900, y: BODY + 260, z: 1.6 }] : [])];
    const fs = o.query.length > 60 ? 30 : 40;
    return (
      <>
        <Screen keys={keys} head="Arama" brand={o.brand}>
          <div style={{ position: 'absolute', left: 80, top: 40, width: 1140, minHeight: 96, borderRadius: 48, border: `4px solid ${t >= a ? C.blue : '#D5D9E2'}`, display: 'flex', alignItems: 'center', padding: '10px 36px', fontFamily: F.u, fontWeight: 500, fontSize: fs, lineHeight: 1.2, color: C.ink }}>⌕&nbsp;&nbsp;<span>{typed(o.query, t, a, y + 4)}<span style={{ color: C.blue, opacity: Math.floor(t / 8) % 2 }}>|</span></span></div>
          {t >= s && <div style={{ position: 'absolute', left: 80, top: 200, width: 1140, padding: '30px 36px', borderRadius: 20, background: t >= k ? '#FDE8EA' : '#F3F5FA', border: `4px solid ${t >= k ? C.edv : 'transparent'}`, transform: `translateY(${(1 - r(t, s, 8, 'backOut')) * 40}px)`, opacity: r(t, s, 6) }}>
            <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 40, color: C.ink }}>{o.result.title}</div>
            {o.result.org && <div style={{ marginTop: 8, fontFamily: F.u, fontSize: 30, color: '#4A5268' }}>{o.result.org}</div>}
          </div>}
        </Screen>
        <Sfx at={a} name="key" volume={0.2} /><Sfx at={s} name="pop" volume={0.25} />{o.click && <Sfx at={k} name="click" volume={0.35} />}
      </>
    );
  };
  return { at, C: Comp, panel: true, uses: [o.type, o.typeEnd, ...(o.result.at ? [o.result.at] : []), ...(o.click ? [o.click] : [])], host: [{ g: 'explain' }, ...(o.click ? [{ at: o.click, g: 'thumbs' as const, e: 'mutlu' as const }] : [])] };
}

/* ── TABLO: satırlar söylendikçe düşer; sütun vurgusu; odak satırı ── */
type Cell = string | { pill: string; tone: 'warn' | 'danger' | 'ok' | 'info' };
const PILL = { warn: ['#FFF1CC', '#8A5A00'], danger: ['#FDE2E4', '#B3141F'], ok: ['#DDF6EE', '#0E6B55'], info: ['#E5ECFF', '#2846A8'] } as const;
export function table(at: string, o: { brand?: string; title: string; columns: string[]; widths: number[]; rows: Array<{ cells: Cell[]; at: string }>; cols?: Array<{ col: number; at: string }>; focus?: { row: number; at: string }; slam?: { text: string; at: string } }): Shot {
  const ROW0 = 150, RH = 88;
  const Comp: React.FC = () => {
    const { t, T } = useShot(); const ra = o.rows.map((x) => T(x.at)); const ca = (o.cols ?? []).map((c) => ({ ...c, t: T(c.at) })); const fa = o.focus ? T(o.focus.at) : 1e9; const sa = o.slam ? T(o.slam.at) : 1e9;
    const hl = [...ca].reverse().find((c) => t >= c.t);
    const keys = [{ t: 0, x: 960, y: 540, z: 1 }, { t: ra[0], x: 960, y: BODY + ROW0 + 60, z: 1.25 }, ...(ra.length > 3 ? [{ t: ra[3], x: 960, y: BODY + ROW0 + RH * 3, z: 1.25 }] : []), ...(o.focus ? [{ t: fa, x: 1100, y: BODY + ROW0 + RH * o.focus.row + 44, z: 1.7 }] : [])];
    const xs = o.widths.map((_, i) => 60 + (o.widths.slice(0, i).reduce((a, b) => a + b, 0) / 100) * 1180);
    return (
      <>
        <Screen keys={keys} head={o.title} brand={o.brand}>
          <div style={{ position: 'absolute', left: 60, top: 36, fontFamily: F.u, fontWeight: 800, fontSize: 40, color: C.ink }}>{o.title}</div>
          {o.columns.map((c, i) => <div key={c} style={{ position: 'absolute', left: xs[i], top: 106, width: (o.widths[i] / 100) * 1180 - 16, fontFamily: F.u, fontWeight: 700, fontSize: 24, letterSpacing: '0.04em', color: hl?.col === i ? C.edv : '#6B7490', textTransform: 'uppercase' }}>{c}</div>)}
          {hl && <div style={{ position: 'absolute', left: xs[hl.col] - 12, top: 96, width: (o.widths[hl.col] / 100) * 1180, height: 60 + RH * o.rows.length, borderRadius: 12, background: 'rgba(200,16,46,0.08)', border: `3px solid ${C.edv}` }} />}
          {o.rows.map((row, i) => { if (t < ra[i]) return null; const p = r(t, ra[i], 8, 'backOut'); const foc = o.focus?.row === i && t >= fa; return (
            <div key={i} style={{ position: 'absolute', left: 40, top: ROW0 + i * RH, width: 1220, height: RH - 8, borderRadius: 12, background: foc ? '#FFF6DD' : i % 2 ? '#F6F7FB' : '#fff', boxShadow: foc ? `0 0 0 4px ${C.gold}` : 'none', transform: `translateX(${(1 - p) * 120}px)`, opacity: clamp(p * 2) }}>
              {row.cells.map((c, j) => <div key={j} style={{ position: 'absolute', left: xs[j] - 40, top: 0, height: RH - 8, display: 'flex', alignItems: 'center', fontFamily: j === 0 ? F.u : F.m, fontWeight: j === 0 ? 700 : 500, fontSize: 30, color: C.ink }}>
                {typeof c === 'string' ? c : <span style={{ padding: '6px 18px', borderRadius: 99, background: PILL[c.tone][0], color: PILL[c.tone][1], fontFamily: F.u, fontWeight: 800, fontSize: 24 }}>{c.pill}</span>}
              </div>)}
            </div>); })}
          <div style={{ position: 'absolute', right: 40, top: 46, fontFamily: F.u, fontSize: 20, color: '#8A92A8' }}>Temsilî kayıtlar</div>
        </Screen>
        {o.slam && <Slam at={sa} text={o.slam.text} size={130} color={C.ink} bg={C.gold} style={{ left: 200, top: 820 }} rot={-3} />}
        {ra.map((a, i) => <Sfx key={i} at={a} name="pop" volume={0.18} />)}
        {o.slam && <Sfx at={sa} name="cash" volume={0.3} />}
      </>
    );
  };
  return { at, C: Comp, panel: true, uses: [...o.rows.map((x) => x.at), ...(o.cols ?? []).map((c) => c.at), ...(o.focus ? [o.focus.at] : []), ...(o.slam ? [o.slam.at] : [])], host: [{ g: 'point' }, ...(o.focus ? [{ at: o.focus.at, g: 'point' as const, e: 'saskin' as const }] : []), ...(o.slam ? [{ at: o.slam.at, g: 'slam' as const, e: 'mutlu' as const }] : [])] };
}

/* ── FORM: buton → alanlar → kaydet → onay ── */
export function form(at: string, o: { brand?: string; title: string; open?: { label: string; at: string }; fields: Array<{ label: string; value: string; at: string }>; save: { label: string; at: string }; success: string }): Shot {
  const Comp: React.FC = () => {
    const { t, T } = useShot(); const oa = o.open ? T(o.open.at) : -1; const fa = o.fields.map((f) => T(f.at)); const sv = T(o.save.at);
    const top0 = o.open ? 150 : 40;
    const keys = [{ t: 0, x: 960, y: 540, z: 1 }, ...(o.open ? [{ t: oa - 6, x: 700, y: BODY + 70, z: 1.5 }] : []), ...fa.map((a, i) => ({ t: a, x: 760, y: BODY + top0 + i * 150 + 80, z: 1.5 })), { t: sv, x: 900, y: BODY + top0 + fa.length * 150 + 40, z: 1.2 }];
    return (
      <>
        <Screen keys={keys} head={o.title} brand={o.brand}>
          {o.open && <div style={{ position: 'absolute', left: 120, top: 30 }}><div style={{ ...btn(t >= oa, t >= oa && t < oa + 5), background: t >= oa ? '#8E0B16' : C.blue }}>+ {o.open.label}</div></div>}
          {o.fields.map((f, i) => <div key={i} style={{ position: 'absolute', left: 120, top: top0 + i * 150, width: 900, opacity: o.open && t < oa ? 0.25 : 1 }}>
            <div style={{ fontFamily: F.u, fontWeight: 600, fontSize: 26, color: '#4A5268' }}>{f.label}</div>
            <div style={{ ...field(t >= fa[i]), height: 74, whiteSpace: 'nowrap', fontSize: fitSize(f.value, 38, 840, F.m, '500') }}>{typed(f.value, t, fa[i], fa[i] + 16)}</div>
          </div>)}
          <div style={{ position: 'absolute', left: 120, top: top0 + o.fields.length * 150 + 10 }}><div style={btn(t >= sv, t >= sv && t < sv + 5)}>{o.save.label}</div></div>
          {t >= sv + 6 && <div style={{ position: 'absolute', left: 560, top: top0 + o.fields.length * 150 + 10, height: 88, display: 'flex', alignItems: 'center', gap: 16, padding: '0 30px', borderRadius: 14, background: '#DDF6EE', color: '#0E6B55', fontFamily: F.u, fontWeight: 800, fontSize: 32, transform: `scale(${r(t, sv + 6, 8, 'backOut')})` }}>✓ {o.success}</div>}
        </Screen>
        {o.open && <Sfx at={oa} name="click" volume={0.3} />}{fa.map((a, i) => <Sfx key={i} at={a} name="key" volume={0.18} />)}<Sfx at={sv} name="click" volume={0.35} /><Sfx at={sv + 6} name="success" volume={0.25} />
      </>
    );
  };
  return { at, C: Comp, panel: true, uses: [...(o.open ? [o.open.at] : []), ...o.fields.map((f) => f.at), o.save.at], host: [{ g: 'explain' }, { at: o.save.at, g: 'thumbs', e: 'mutlu' }] };
}

/* ── YORUM ÇAĞRISI: soru + boş yorum alanı (sahte yorum yok) ── */
export function ask(at: string, o: { question: string; hintAt: string }): Shot {
  const Comp: React.FC = () => {
    const { t, T } = useShot(); const h = T(o.hintAt);
    return (
      <AbsoluteFill>
        <Slam at={0} text="?" size={520} color={C.hi} style={{ left: 120, top: 60 }} />
        <div style={{ position: 'absolute', left: 520, top: 170, width: 1240, fontFamily: F.d, fontWeight: 850, fontSize: 84, lineHeight: 1.05, letterSpacing: '-0.03em', color: C.fg, opacity: r(t, 4, 10), transform: `translateY(${(1 - r(t, 4, 10)) * 40}px)` }}>{o.question}</div>
        {t >= h && <div style={{ position: 'absolute', left: 520, top: 640, width: 1200, transform: `translateY(${(1 - r(t, h, 10, 'backOut')) * 80}px)`, opacity: r(t, h, 6) }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, background: C.white, borderRadius: 20, padding: '26px 30px', boxShadow: SHADOW }}>
            <div style={{ width: 70, height: 70, borderRadius: 99, background: '#C9CFDF', display: 'grid', placeItems: 'end center', overflow: 'hidden' }}><Person s={0.32} color="#7C86A6" style={{ position: 'relative' }} /></div>
            <div style={{ fontFamily: F.u, fontSize: 38, color: '#8A92A8' }}>Yorum ekle<span style={{ color: C.edv, opacity: Math.floor(t / 8) % 2 ? 0 : 1 }}>|</span></div>
          </div>
          <div style={{ marginTop: 26, fontFamily: F.d, fontWeight: 900, fontSize: 64, color: C.hi, transform: `translateY(${Math.sin(t / 5) * 8}px)` }}>↓ AŞAĞIYA YAZ</div>
        </div>}
        <Sfx at={h} name="notify" volume={0.25} />
      </AbsoluteFill>
    );
  };
  return { at, C: Comp, uses: [o.hintAt], sfx: 'pop', host: [{ g: 'think', e: 'suphe', place: 'side' }, { at: o.hintAt, g: 'pointDown', e: 'mutlu', place: 'side' }] };
}

/* ── ABONE (yalnızca KAPANIŞ): büyük kırmızı buton basılır + zil. Video ortasında kullanma → midCta ── */
export function subscribe(at: string, o: { text: string; at: string }): Shot {
  const Comp: React.FC = () => {
    const { t, T } = useShot(); const a = T(o.at); const press = t >= a && t < a + 6; const on = t >= a + 3;
    return (
      <AbsoluteFill>
        <div style={{ position: 'absolute', left: 170, top: 190, width: 1150, fontFamily: F.d, fontWeight: 900, fontSize: 110, lineHeight: 0.98, letterSpacing: '-0.04em', color: C.fg, opacity: r(t, 0, 8) }}>{o.text}</div>
        <div style={{ position: 'absolute', left: 170, top: 560, display: 'flex', alignItems: 'center', gap: 40 }}>
          <div style={{ padding: '30px 70px', borderRadius: 24, background: on ? '#8A93AD' : C.red, fontFamily: F.d, fontWeight: 900, fontSize: 84, color: '#fff', transform: `scale(${press ? 0.9 : 0.5 + 0.5 * r(t, a - 8, 6, 'backOut')})`, opacity: clamp((t - a + 8) / 3), boxShadow: on ? 'none' : '0 20px 60px rgba(255,59,71,0.5)' }}>{on ? 'ABONE OLUNDU' : 'ABONE OL'}</div>
          {on && <svg width="120" height="120" viewBox="0 0 24 24" style={{ transform: `rotate(${Math.sin((t - a) / 2) * 18 * Math.max(0, 1 - (t - a) / 30)}deg)` }}><path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15z" fill={C.gold} /><circle cx="12" cy="20.5" r="2" fill={C.gold} /></svg>}
        </div>
        <Sfx at={a} name="click" volume={0.4} /><Sfx at={a + 4} name="success" volume={0.25} />
      </AbsoluteFill>
    );
  };
  return { at, C: Comp, uses: [o.at], sfx: 'swish', cta: 'final', host: [{ g: 'wave', e: 'mutlu', place: 'stage', flip: false }, { at: o.at, g: 'celebrate', e: 'mutlu', place: 'stage', flip: false }] };
}

/* ── KONTROL KARTI: maddeler söylendikçe işaretlenir; isteğe bağlı ekran görüntüsü flaşı ── */
export function checklist(at: string, o: { title: string; items: Array<{ text: string; sub?: string; at: string }>; shotAt?: string; next?: string }): Shot {
  const Comp: React.FC = () => {
    const { t, T } = useShot(); const ia = o.items.map((x) => T(x.at)); const sa = o.shotAt ? T(o.shotAt) : 1e9;
    return (
      <AbsoluteFill>
        <div style={{ position: 'absolute', left: 420, top: 90, width: 1080, borderRadius: 32, background: C.white, padding: '44px 56px', transform: `rotate(${-1.5 + r(t, 0, 12) * 1.5}deg) scale(${0.8 + 0.2 * r(t, 0, 10)})`, opacity: r(t, 0, 6), boxShadow: SHADOW }}>
          <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 24, letterSpacing: '0.12em', color: C.hi, marginBottom: 6 }}>HUKUK NOTU</div>
          <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 56, letterSpacing: '-0.02em', color: C.ink }}>{o.title}</div>
          <div style={{ height: 8, width: 180, background: C.red, margin: '16px 0 20px' }} />
          {o.items.map((x, i) => { const on = t >= ia[i]; const p = r(t, ia[i], 8, 'backOut'); return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 26, height: 104, opacity: on ? 1 : 0.3 }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: on ? C.teal : '#E3E6EE', display: 'grid', placeItems: 'center', fontSize: 44, fontWeight: 900, color: C.ink, transform: `scale(${on ? 1.3 - 0.3 * p : 1})` }}>{on ? '✓' : ''}</div>
              <div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 40, color: C.ink }}>{x.text}{x.sub && <span style={{ fontWeight: 500, fontSize: 28, color: '#8A92A8', marginLeft: 16 }}>{x.sub}</span>}</div>
            </div>); })}
        </div>
        {t >= sa && t < sa + 6 && <AbsoluteFill style={{ background: '#fff', opacity: 1 - (t - sa) / 6 }} />}
        {t >= sa && <div style={{ position: 'absolute', inset: 40, border: `8px solid ${C.gold}`, borderRadius: 30, opacity: Math.max(0, 1 - (t - sa) / 30) }} />}
        {o.next && t >= ia[0] && <NextTag text={o.next} t={t - ia[0]} />}
        {ia.map((a, i) => <Sfx key={i} at={a} name="pop" volume={0.2} />)}{o.shotAt && <Sfx at={sa} name="click" volume={0.4} />}
      </AbsoluteFill>
    );
  };
  return { at, C: Comp, uses: [...o.items.map((x) => x.at), ...(o.shotAt ? [o.shotAt] : [])], host: [{ g: 'explain', place: 'cornerL', flip: false }, ...(o.shotAt ? [{ at: o.shotAt, g: 'thumbs' as const, e: 'goz-kirp' as const, place: 'cornerL' as const, flip: false }] : [])] };
}

/** köşede nabız atan "SIRADA" etiketi: içerik bitmedi sinyali */
export const NextTag: React.FC<{ text: string; t: number; style?: React.CSSProperties }> = ({ text, t, style }) => (
  <div style={{ position: 'absolute', right: 60, top: 60, display: 'flex', alignItems: 'center', gap: 16, padding: '14px 26px', borderRadius: 999, background: C.ink, border: `3px solid ${C.gold}`, transform: `scale(${Math.min(1, 0.6 + 0.4 * r(t, 0, 10)) * (1 - Math.max(0, Math.sin(t / 6)) * 0.03)})`, transformOrigin: '100% 50%', opacity: r(t, 0, 6), ...style }}>
    <div style={{ width: 18, height: 18, borderRadius: 99, background: C.red, opacity: Math.floor(t / 8) % 2 ? 0.35 : 1 }} />
    <span style={{ fontFamily: F.u, fontWeight: 700, fontSize: 26, letterSpacing: '0.08em', color: C.dim }}>SIRADA</span>
    <span style={{ fontFamily: F.d, fontWeight: 900, fontSize: 34, color: C.gold }}>{text}</span>
  </div>
);

/** ARA ABONE ÇAĞRISI: büyük ekran sıradaki içeriğin ön gösterimi (Teaser) — abone butonu köşede küçük; "abone olundu"/başarı sesi YOK (kapanış hissi vermez). */
export function midCta(at: string, o: { at: string; next: string; Teaser: React.FC; uses?: string[] }): Shot {
  const Comp: React.FC = () => {
    const { t, T } = useShot(); const a = T(o.at); const press = t >= a && t < a + 6;
    return (
      <AbsoluteFill>
        <o.Teaser />
        <NextTag text={o.next} t={t} />
        <div style={{ position: 'absolute', right: 300, bottom: 60, display: 'flex', alignItems: 'center', gap: 18, padding: '16px 30px', borderRadius: 18, background: C.red, boxShadow: '0 16px 40px rgba(255,59,71,0.45)', transform: `scale(${press ? 0.9 : 0.6 + 0.4 * r(t, a - 12, 10)})`, opacity: r(t, a - 12, 6) }}>
          <svg width="44" height="44" viewBox="0 0 24 24" style={{ transform: `rotate(${t >= a ? Math.sin((t - a) / 2) * 16 * Math.max(0, 1 - (t - a) / 24) : 0}deg)` }}><path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15z" fill="#fff" /><circle cx="12" cy="20.5" r="2" fill="#fff" /></svg>
          <span style={{ fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>ABONE OL</span>
        </div>
        <Sfx at={a} name="click" volume={0.3} />
      </AbsoluteFill>
    );
  };
  return { at, C: Comp, uses: [o.at, ...(o.uses ?? [])], cta: 'mid', sfx: 'whoosh', host: [{ g: 'explain', place: 'corner' }, { at: o.at, g: 'pointDown', e: 'mutlu', place: 'corner' }] };
}
