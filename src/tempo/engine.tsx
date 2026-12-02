/**
 * Tempo motoru: video = seslendirmedeki ifadelere bağlı çekimler listesi. Her çekim kendi bileşenini çizer;
 * motor kesme, vuruş yakınlaşması, kayma, sarsıntı, flaş, kesme sesi, altyazı, ses ve 10 sn bitiş ekranını ekler.
 */
import React, { createContext, useContext, useLayoutEffect, useMemo, useRef } from 'react';
import { Brand, CHANNEL } from './brand';
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadBrandFonts } from '../themes/fonts';
import { TICK, useTick } from '../animations/motion';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';
import { applySpeed, type SpeedPlan } from '../sync/speed';
import { buildCues } from '../sync/captions';
import { type Alignment, type Word, OUTRO_SEC, TAIL_SEC, findPhrase } from '../sync/timeline';
import { C, Coin, F, Sfx, type SfxName } from './art';
import { Host, type HostCue, KalemPose, PLACES_V, PLACES_VHOST, PLACES_VNOTE, type TimedCue } from './host/actor';

loadBrandFonts();

export type Shot = {
  /** e-Devlet/uygulama paneli (orta tempo); diğer çekimler VID_021+ çok yüksek tempo */
  panel?: boolean;
  at: string; C: React.FC;
  /** çekim içinde T('…') ile kullanılan ifadeler (statik kontrol) */
  uses?: string[];
  bg?: string; sfx?: SfxName | null; shake?: boolean; flash?: boolean;
  /** YouTube bölümü başlığı */
  chapter?: string;
  caption?: boolean;
  /** abone çağrısı: 'final' büyük buton (yalnızca son çekimlerde), 'mid' köşede küçük + sıradakinin ön gösterimi */
  cta?: 'final' | 'mid';
  /** sunucu (maskot) işaretleri; yoksa varsayılan: köşede anlatır */
  host?: HostCue[];
};
export type ThumbSpec = { kicker: string; lines: Array<{ text: string; tone?: 'white' | 'gold' | 'red' }>; badge?: string; /** konu parayla ilgiliyse süs paraları */ coins?: boolean;
  /** fotoğraflı küçük resim: public/ altındaki görsel + temsilî kanıt kartı + ok (SVG path, 1920×1080) */
  photo?: { src: string; card?: { x: number; y: number; label: string; amount: string; status: string }; arrow?: string } };
export type TempoMeta = { id: string; title: string; category: string; speed: SpeedPlan; thumb: ThumbSpec;
  /** seslendirme sonraki videoyu gösterdiği cümle ("Ekrandaki videoda…"): bitiş ekranı bu ifadede başlar */
  endAt?: string;
  /** 'high' (VID_021+ varsayılanı): panel dışı çekimlerde iç kamera vuruşu ~1.5 sn, panellerde ~2.5 sn; 'normal': 3.5 sn */
  tempo?: 'high' | 'normal';
  /** maskot altındaki kanal imzası: 'flat' (VID_001–010) | 'arc' (U kıvrımlı, varsayılan; VID_011+) */
  brand?: 'flat' | 'arc';
  /** 'short' = dikey kısa video (1080×1920): bitiş ekranı yok, video seslendirme bitince ~0.8 sn sonra biter */
  format?: 'long' | 'short';
  /** kısa: 'host' = maskot ortada büyük anlatıcı, altyazı üstte */
  shortLayout?: 'default' | 'host' | 'note' };

/** kısa video kapanış bildirimi anı: son "göndereyim" kelimesi (yoksa son kelimeden 0.5 sn önce) */
export const outroAt = (al: Alignment) => { let i = -1; al.words.forEach((w, k) => { if (/g[öo]ndereyim/i.test(w.text)) i = k; }); return i >= 0 ? al.words[i].start : al.words[al.words.length - 1].end - 0.5; };
/** bitiş ekranı penceresi: başlangıç (sn) ve video toplam süresi. Bitiş ekranı her zaman son OUTRO_SEC saniyedir. */
export function endWindow(meta: TempoMeta, al: Alignment) {
  const narEnd = al.durationSec + TAIL_SEC;
  if (meta.format === 'short') { const at = outroAt(al); const total = Math.max(al.words[al.words.length - 1].end + 1.5, at + 3.4); return { start: total, total }; }
  if (!meta.endAt) return { start: narEnd, total: narEnd + OUTRO_SEC };
  const i = findPhrase(al.words, meta.endAt); if (i < 0) throw new Error(`endAt ifadesi yok: ${meta.endAt}`);
  const start = al.words[i].start - 0.05;
  return { start, total: Math.max(start + OUTRO_SEC, narEnd) };
}
export type TimedShot = Shot & { id: string; w0: number; w1: number; startSec: number; endSec: number; text: string };

/** çekim başlangıcı = ifadenin ilk kelimesi (40 ms önce); son çekim seslendirme sonuna + kuyruğa kadar */
export function timeShots(al: Alignment, shots: Shot[]): TimedShot[] {
  let cur = 0;
  const idx = shots.map((s) => { const i = findPhrase(al.words, s.at, cur); if (i < 0) throw new Error(`çekim ifadesi bulunamadı (kelime ${cur} sonrası): "${s.at}"`); cur = i + 1; return i; });
  if (idx[0] !== 0) throw new Error('İlk çekim ilk kelimeye bağlanmalı');
  const st = (i: number) => (i === 0 ? 0 : Math.max(0, al.words[i].start - 0.04));
  return shots.map((s, k) => {
    const w1 = (idx[k + 1] ?? al.words.length) - 1;
    return { ...s, id: `S${String(k + 1).padStart(2, '0')}`, w0: idx[k], w1, startSec: st(idx[k]), endSec: k + 1 < idx.length ? st(idx[k + 1]) : al.durationSec + TAIL_SEC, text: al.words.slice(idx[k], w1 + 1).map((w) => w.text).join(' ') };
  });
}
export function checkShots(al: Alignment, timed: TimedShot[]): string[] {
  const errs: string[] = [];
  for (const s of timed) for (const p of s.uses ?? []) if (findPhrase(al.words, p, s.w0, s.w1 + 1) < 0) errs.push(`${s.id} "${s.at}": "${p}" çekim metninde yok → "${s.text.slice(0, 90)}…"`);
  for (const s of timed) for (const c of s.host ?? []) if (c.at && findPhrase(al.words, c.at, s.w0, s.w1 + 1) < 0) errs.push(`${s.id} "${s.at}": sunucu ifadesi "${c.at}" çekim metninde yok`);
  // izleyici tutma: büyük abone kapanışı yalnızca videonun sonunda (ortada "video bitti" sanılmasın)
  timed.forEach((s, k) => { if (s.cta === 'final' && k < timed.length - 2) errs.push(`${s.id} "${s.at}": büyük abone çekimi ortada — ara çağrı için midCta kullan`); });
  return errs;
}

/** sunucu işaretlerini saniyeye çevir (ifade yoksa çekim başı); işaretsiz çekimde köşede anlatım */
export function hostCues(al: Alignment, timed: TimedShot[]): TimedCue[] {
  const out: TimedCue[] = [];
  timed.forEach((s, k) => {
    const cues: HostCue[] = s.host ?? [{ g: k % 3 === 0 ? 'point' : 'explain', e: 'normal', place: 'corner', flip: true }];
    for (const c of cues) {
      let sec = s.startSec;
      if (c.at) { const i = findPhrase(al.words, c.at, s.w0, s.w1 + 1); if (i < 0) throw new Error(`[${s.id} "${s.at}"] sunucu ifadesi yok: ${c.at}`); sec = al.words[i].start; }
      out.push({ sec, g: c.g, e: c.e ?? 'normal', place: c.place ?? 'corner', flip: c.flip ?? true });
    }
  });
  return out.sort((a, b) => a.sec - b.sec);
}

type Ctx = { T: (phrase: string) => number; dur: number };
const ShotCtx = createContext<Ctx | null>(null);
/** çekim içi zaman: t = çekim başından tik; T('ifade') = ifadenin söylendiği tik; dur = çekim süresi (tik) */
export function useShot() { const c = useContext(ShotCtx); if (!c) throw new Error('useShot çekim dışında'); return { ...c, t: useTick() }; }

/**
 * Çekim kabı. Kamera ASLA 1'den büyük ölçeklemez (yazı ekran dışına itilmez): giriş vuruşu 0.94→1, vurguda kısa sarsıntı, flaş.
 * Taşma denetimi: her karede yazı içeren öğeler ekran sınırına göre ölçülür; taşan olursa "[taşma]" günlüğü düşer
 * (render günlüğünden logs/<ID>/overflow.txt; CI raporu). Dekoratif öğeler `data-free` ile hariç.
 */
/** uzun çekimlerde iç vuruşlar: cümle/virgül sonrasında ~3.5 sn'de bir (çekim sonuna 1.5 sn kala durur) — tik, çekim başına göre */
export function innerBeats(al: Alignment, s: TimedShot, tempo: 'high' | 'normal' = 'normal'): number[] {
  const out: number[] = []; let last = s.startSec;
  const [soft, hard] = tempo === 'high' ? (s.panel ? [2.5, 3.5] : [1.4, 2.2]) : [3.5, 5.5];
  for (let i = s.w0 + 1; i <= s.w1; i++) {
    const w = al.words[i], prev = al.words[i - 1];
    const boundary = /[.,;:!?]$/.test(prev.text) || w.start - prev.end > 0.35;
    if ((boundary && w.start - last >= soft) || w.start - last >= hard) { if (s.endSec - w.start < (tempo === 'high' ? 0.8 : 1.5)) break; out.push((w.start - s.startSec) * TICK); last = w.start; }
  }
  return out;
}

const ShotCam: React.FC<{ shot: TimedShot; k: number; beats: number[]; children: React.ReactNode }> = ({ shot, beats, children }) => {
  const t = useTick(); const ref = useRef<HTMLDivElement>(null);
  const punch = 0.94 + 0.06 * EASE.expoOut(clamp(t / 9));
  // iç vuruş: son geçilen vuruşta 0.965→1 mini yakınlaşma + dönüşümlü küçük kayma (kamera asla 1'i aşmaz)
  let bi = -1; beats.forEach((b, i) => { if (t >= b) bi = i; });
  const ip = bi < 0 ? 1 : EASE.expoOut(clamp((t - beats[bi]) / 10));
  const inner = bi < 0 ? 1 : 0.965 + 0.035 * ip; const pan = bi < 0 ? 0 : (bi % 2 ? 1 : -1) * 10 * (1 - ip);
  const sh = shot.shake ? Math.max(0, 1 - t / 12) * 12 : 0; const dx = Math.sin(t * 2.7) * sh, dy = Math.cos(t * 3.1) * sh;
  useLayoutEffect(() => {
    const root = ref.current; if (!root) return;
    const fr = root.getBoundingClientRect(); if (fr.width < 100 || document.fonts.status !== 'loaded') return; // yerleşim/yazı tipi hazır değilse ölçme
    const k = fr.width / 1920; const tol = 2 * k;
    root.querySelectorAll<HTMLElement>('*').forEach((el) => {
      if (el.closest('[data-free]') || el.closest('[data-zoom]')) return;
      const own = Array.from(el.childNodes).some((n) => n.nodeType === 3 && (n.textContent ?? '').trim().length > 0); if (!own) return;
      const b = el.getBoundingClientRect(); if (b.width === 0 || b.height === 0) return;
      if (b.left < fr.left - tol || b.right > fr.right + tol || b.top < fr.top - tol || b.bottom > fr.bottom + tol)
        console.warn(`[taşma] ${shot.id} "${shot.at}" t=${Math.round(t)} → "${(el.textContent ?? '').trim().slice(0, 40)}"`);
    });
  });
  return (
    <AbsoluteFill ref={ref} style={{ background: shot.bg ?? `radial-gradient(ellipse at 50% 40%, ${C.bg2}, ${C.bg} 75%)`, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `translate(${dx + pan}px, ${dy}px) scale(${punch * inner})` }}>{children}</AbsoluteFill>
      {shot.flash && t < 4 && <AbsoluteFill style={{ background: '#fff', opacity: 1 - t / 4 }} />}
    </AbsoluteFill>
  );
};

const Caption: React.FC<{ words: Word[]; now: number }> = ({ words, now }) => (
  <div style={{ position: 'absolute', left: 0, right: 260, bottom: 40, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
    <div style={{ maxWidth: 1380, textAlign: 'center', background: 'rgba(15,23,42,0.88)', borderRadius: 12, padding: '10px 26px', fontFamily: F.u, fontWeight: 700, fontSize: 40, lineHeight: 1.25, color: C.white }}>
      {words.map((w, i) => <span key={i} style={{ color: now >= w.start && now < w.end + 0.05 ? C.gold : C.white }}>{w.text}{i < words.length - 1 ? ' ' : ''}</span>)}
    </div>
  </div>
);

/** son 10 sn: yalnızca YouTube bitiş ekranı alanları (boş; YouTube doldurur) */
const EndScreen: React.FC = () => {
  const t = useTick(); const p = r8(t);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at ${50 + Math.sin(t / 60) * 12}% ${45 + Math.cos(t / 70) * 8}%, ${C.bg2}, ${C.bg} 75%)` }}>
      {Array.from({ length: 10 }, (_, i) => { const y = ((i * 137 + t * (0.6 + (i % 3) * 0.25)) % 1300) - 120; return <Coin key={i} s={40 + (i % 3) * 16} style={{ left: 60 + i * 190, top: 1080 - y, opacity: 0.16, transform: `rotate(${t * 2 + i * 40}deg)` }} />; })}
      <div style={{ position: 'absolute', left: 170, top: 200, fontFamily: F.d, fontWeight: 900, fontSize: 64, letterSpacing: '-0.03em', color: C.hi, opacity: p }}>SIRADAKİ REHBER</div>
      <div style={{ position: 'absolute', left: 170, top: 300, width: 922, height: 518, borderRadius: 18, border: `4px dashed ${C.dim}`, opacity: p, transform: `scale(${0.94 + 0.06 * p})` }} />
      <div style={{ position: 'absolute', left: 1290, top: 338, width: 441, height: 441, borderRadius: 999, border: `4px dashed ${C.dim}`, opacity: p, transform: `scale(${0.9 + 0.1 * p})` }} />
      <div style={{ position: 'absolute', left: 1100, top: 520, opacity: p }}><KalemPose g="wave" e="mutlu" size={190} t={t} mouth={0} /></div>
      <div style={{ position: 'absolute', left: 1290, width: 441, top: 250, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 48, letterSpacing: '-0.02em', color: C.fg, opacity: p }}>{CHANNEL}</div>
      <div style={{ position: 'absolute', left: 1290, width: 441, top: 820, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.red, opacity: p }}>ABONE OL</div>
    </AbsoluteFill>
  );
};
const r8 = (t: number) => EASE.expoOut(clamp(t / 14));

export function makeTempo(meta: TempoMeta, shots: Shot[], raw: Alignment) {
  const al = applySpeed(raw, meta.speed);
  const timed = timeShots(al, shots);
  const cuesH = hostCues(al, timed);
  const tempo = meta.tempo ?? (Number(meta.id.slice(4)) >= 21 ? 'high' : 'normal');
  const beatsBy = timed.map((s) => innerBeats(al, s, tempo));
  const win = endWindow(meta, al);
  /** giriş (hook) altyazısız: ekrandaki iri kelimeler yeterli */
  const hi = findPhrase(al.words, meta.speed.hookEnd);
  const hookEnd = hi < 0 ? 0 : al.words[hi].end;
  const Component: React.FC = () => {
    const { fps } = useVideoConfig(); const now = useCurrentFrame() / fps;
    const cues = useMemo(() => buildCues(al.words), []);
    const narEnd = win.start;
    const cur = timed.find((s) => now >= s.startSec && now < s.endSec);
    const cue = cur && cur.caption !== false && now >= hookEnd ? cues.find((q) => now >= q.start && now < q.end) : undefined;
    return (
      <AbsoluteFill lang="tr" style={{ background: C.bg }}>
        {timed.map((s, k) => {
          const from = Math.round(s.startSec * fps); const to = Math.round(s.endSec * fps);
          const T = (p: string) => { const i = findPhrase(al.words, p, s.w0, s.w1 + 1); if (i < 0) throw new Error(`[${s.id} "${s.at}"] ifade yok: ${p}`); return (al.words[i].start - from / fps) * TICK; };
          return (
            <Sequence key={s.id} name={`${s.id} · ${s.at}`} from={from} durationInFrames={Math.max(1, to - from)}>
              <ShotCtx.Provider value={{ T, dur: ((to - from) / fps) * TICK }}>
                <ShotCam shot={s} k={k} beats={beatsBy[k]}><s.C /></ShotCam>
                {s.sfx !== null && <Sfx at={0} name={s.sfx ?? (k % 2 ? 'whoosh' : 'swish')} volume={s.sfx === 'impact' ? 0.4 : s.sfx === 'riser' ? 0.3 : 0.2} />}
              </ShotCtx.Provider>
            </Sequence>
          );
        })}
        {now < narEnd && <Brand t={now * TICK} now={now} />}
        {now < narEnd && <Host cues={cuesH} now={now} words={al.words} tick={now * TICK} brand={meta.brand ?? 'arc'} />}
        {cue && now < narEnd && <Caption words={al.words.slice(cue.i0, cue.i1 + 1)} now={now} />}
        <Sequence from={Math.round(win.start * fps)} durationInFrames={Math.round((win.total - win.start) * fps)}><EndScreen /></Sequence>
        <Audio src={staticFile(`voice/${meta.id}.mp3`)} />
      </AbsoluteFill>
    );
  };
  return { id: meta.id, Component, durationSec: win.total, thumb: meta.thumb };
}

/** dikey altyazı: ortada iri, aktif kelime sarı (Shorts: sesi kapalı izleyenler için girişte de açık) */
const CaptionV: React.FC<{ words: Word[]; now: number; top?: number }> = ({ words, now, top = 985 }) => (
  <div style={{ position: 'absolute', left: 50, right: 50, top, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
    <div style={{ maxWidth: 980, textAlign: 'center', background: 'rgba(15,23,42,0.9)', borderRadius: 18, padding: '12px 28px', fontFamily: F.d, fontWeight: 900, fontSize: 56, lineHeight: 1.18, color: C.white, letterSpacing: '-0.01em' }}>
      {words.map((w, i) => <span key={i} style={{ color: now >= w.start && now < w.end + 0.05 ? C.gold : C.white }}>{w.text}{i < words.length - 1 ? ' ' : ''}</span>)}
    </div>
  </div>
);

/** sahne geçişi "içe dalış": yeni sahne derinden büyüyerek (0.86→1, asla >1) ve bulanıklıktan netleşerek gelir — 7 kare */
const DiveIn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const p = EASE.expoOut(clamp(f / Math.round((7 * fps) / 30)));
  const br = Math.sin(f / 23) * 0.006, rot = Math.sin(f / 37) * 0.25; // sürekli nefes: sahne asla tamamen durmaz
  return <AbsoluteFill style={{ transform: `scale(${(0.86 + 0.14 * p) * (1 - 0.006 + br)}) rotate(${rot}deg)`, filter: p < 1 ? `blur(${(1 - p) * 16}px)` : undefined }}>{children}</AbsoluteFill>;
};
/** KAPANIŞ İMZASI (tüm kısa videolarda aynı; kullanıcı: resmi, sağlam, çizgi film değil):
 *  1) tepeden gerçek telefon bildirimi gibi iri, okunaklı "Hukuk Notu · Rehberin geldi" bildirimi (+ bildirim sesi)
 *  2) bildirimin olduğu yerden yumuşak kenarlı iris (CMP-65) açılır; alttaki sahne bulanıklaşıp söner
 *  3) kırık beyaz sade zeminde logo yumuşak gölgeyle oturur, üzerinden metalik parlama geçer (VFX-96), altında ince kırmızı çizgi çizilir;
 *     maskeli satır açılışıyla (TYP-49) "Yorumlara yaz" + iri anahtar kelime + "Hukuk Notu · Abone ol" */
const OutroNotify: React.FC<{ now: number; at: number; word: string }> = ({ now, at, word }) => {
  const d = now - at; if (d < 0) return null;
  const inP = EASE.expoOut(clamp(d / 0.42));
  const o = d - 0.95; const iris = o > 0 ? EASE.cubicInOut(clamp(o / 0.55)) : 0;
  const lg = clamp((o - 0.35) / 0.5); const lgE = EASE.expoOut(lg); const sheen = clamp((o - 0.75) / 0.6); const line = EASE.cubicInOut(clamp((o - 0.7) / 0.45));
  const m1 = EASE.expoOut(clamp((o - 0.85) / 0.4)), m2 = EASE.expoOut(clamp((o - 0.98) / 0.45)), m3 = EASE.expoOut(clamp((o - 1.15) / 0.4));
  const kw = Math.min(150, Math.floor(900 / (word.length * 0.7)));
  const mask = (p: number, children: React.ReactNode, h: number) => <div style={{ height: h, overflow: 'hidden' }}><div style={{ transform: `translateY(${(1 - p) * h}px)`, opacity: p }}>{children}</div></div>;
  return <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 50 }}>
    {o > 0 && <AbsoluteFill style={{ backdropFilter: `blur(${iris * 14}px)` }} />}
    {o > 0 && <AbsoluteFill style={{ background: '#FAF9F6', clipPath: `circle(${iris * 125}% at 50% 6%)` }}>
      <AbsoluteFill style={{ backgroundImage: 'linear-gradient(rgba(11,13,18,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(11,13,18,0.035) 1px, transparent 1px)', backgroundSize: '54px 54px' }} />
      <div style={{ position: 'absolute', left: 540 - 210, top: 360, width: 420, height: 420, borderRadius: 999, overflow: 'hidden', background: '#fff', boxShadow: `0 ${30 * lgE}px ${80 * lgE}px rgba(11,13,18,${0.18 * lgE})`, opacity: lgE, transform: `scale(${0.92 + 0.08 * lgE})` }}>
        <Img src={staticFile('brand/logo.png')} style={{ width: 420, height: 420, objectFit: 'contain' }} />
        {sheen > 0 && sheen < 1 && <div style={{ position: 'absolute', top: '-40%', bottom: '-40%', width: '28%', left: `${-40 + sheen * 160}%`, transform: 'rotate(18deg)', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.75), transparent)' }} />}
      </div>
      <div style={{ position: 'absolute', left: 540 - 160 * line, top: 820, width: 320 * line, height: 5, background: '#C8102E', borderRadius: 3 }} />
      <div style={{ position: 'absolute', left: 40, right: 40, top: 860, textAlign: 'center' }}>
        {mask(m1, <div style={{ fontFamily: F.u, fontWeight: 600, fontSize: 40, letterSpacing: '0.18em', color: '#5B6585' }}>YORUMLARA YAZ</div>, 56)}
        {mask(m2, <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: kw, letterSpacing: `${(1 - m2) * 0.2 - 0.01}em`, color: '#0B0D12', lineHeight: 1.05 }}>{word}</div>, Math.round(kw * 1.12))}
        {mask(m3, <div style={{ marginTop: 18, fontFamily: F.u, fontWeight: 600, fontSize: 36, letterSpacing: '0.12em', color: '#0B0D12' }}>HUKUK NOTU <span style={{ color: '#C8102E' }}>·</span> ABONE OL</div>, 70)}
      </div>
    </AbsoluteFill>}
    {iris < 0.6 && <div style={{ position: 'absolute', left: 18, right: 18, top: 18 + (inP - 1) * 320, padding: '30px 32px', borderRadius: 50, background: 'rgba(248,248,250,0.98)', boxShadow: '0 24px 64px rgba(0,0,0,0.30)', display: 'flex', gap: 28, alignItems: 'center', opacity: 1 - clamp(iris / 0.6), transform: `scale(${1 - iris * 0.08})` }}>
      <div style={{ width: 132, height: 132, flex: 'none', borderRadius: 30, overflow: 'hidden', background: '#fff', border: '2px solid #E2E2E6' }}><Img src={staticFile('brand/logo.png')} style={{ width: 132, height: 132, objectFit: 'cover' }} /></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: F.u, fontSize: 32, color: '#6E6E73' }}><span style={{ fontWeight: 700, letterSpacing: '0.06em' }}>HUKUK NOTU</span><span>şimdi</span></div>
        <div style={{ marginTop: 6, fontFamily: F.u, fontWeight: 700, fontSize: 50, color: '#111' }}>Rehberin geldi</div>
        <div style={{ marginTop: 4, fontFamily: F.u, fontSize: 38, color: '#3A3A3C' }}>Video ve PDF hazır · aç</div>
      </div>
    </div>}
  </AbsoluteFill>;
};
/** "Ders Notu" altyazısı: ikişer kelime; söylenen kelime kırmızı hap içinde beyaz, söylenmemiş gri; üstte önceki çift soluk */
const CaptionNote: React.FC<{ words: Word[]; now: number }> = ({ words, now }) => {
  let i = -1; for (let k = 0; k < words.length; k++) { if (words[k].start <= now) i = k; else break; }
  if (i < 0 || now > words[words.length - 1].end + 0.4) return null;
  const a = Math.floor(i / 2) * 2; const pair = words.slice(a, a + 2); const prev = a >= 2 ? words.slice(a - 2, a) : [];
  return (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 1210, textAlign: 'center', pointerEvents: 'none' }}>
      <div style={{ height: 46, fontFamily: F.d, fontWeight: 800, fontSize: 34, color: '#B3B9C6' }}>{prev.map((w) => w.text).join(' ')}</div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 8 }}>
        {pair.map((w, k) => { const on = now >= w.start; const p = clamp((now - w.start) / 0.12);
          return <span key={k} style={{ display: 'inline-block', padding: '6px 22px', borderRadius: 14, background: on ? '#E5302F' : 'transparent', border: on ? '5px solid #0B0D12' : '5px solid transparent', boxShadow: on ? '6px 6px 0 #0B0D12' : 'none', fontFamily: F.d, fontWeight: 900, fontSize: 66, lineHeight: 1.1, color: on ? '#fff' : '#9AA1B0', transform: `scale(${on ? 0.9 + 0.1 * p : 1})` }}>{w.text}</span>; })}
      </div>
    </div>
  );
};

/**
 * Kısa (dikey 1080×1920) motor. Aynı çekim listesi mantığı (ifadeye bağlı çekimler, kamera vuruşu, kesme sesi, flaş/sarsıntı);
 * yerleşim: içerik y 140–960, altyazı ~985–1130, sunucu altta (y 1060–1490). Alt ~420 px ve sağ ~130 px Shorts arayüzüne bırakılır.
 * Bitiş ekranı yok; üstte ince ilerleme çubuğu.
 */
export function makeShort(meta: TempoMeta, shots: Shot[], raw: Alignment) {
  const al = applySpeed(raw, meta.speed);
  const timed = timeShots(al, shots);
  const cuesH = hostCues(al, timed);
  const beatsBy = timed.map((s) => innerBeats(al, s, 'high'));
  const win = endWindow({ ...meta, format: 'short' }, al);
  const oAt = outroAt(al);
  const oWord = (() => { const i = al.words.findIndex((w) => /^yorumlara$/i.test(w.text.replace(/[^\p{L}]/gu, ''))); return i >= 0 && al.words[i + 1] ? al.words[i + 1].text.replace(/[^\p{L}]/gu, '').toLocaleUpperCase('tr') : 'REHBER'; })();
  const Component: React.FC = () => {
    const { fps } = useVideoConfig(); const now = useCurrentFrame() / fps;
    const cues = useMemo(() => buildCues(al.words), []);
    const cur = timed.find((s) => now >= s.startSec && now < s.endSec);
    const cue = cur && cur.caption !== false ? cues.find((q) => now >= q.start && now < q.end) : undefined;
    return (
      <AbsoluteFill lang="tr" style={{ background: C.bg }}>
        {timed.map((s, k) => {
          const from = Math.round(s.startSec * fps); const to = Math.round((k === timed.length - 1 ? win.total : s.endSec) * fps);
          const T = (p: string) => { const i = findPhrase(al.words, p, s.w0, s.w1 + 1); if (i < 0) throw new Error(`[${s.id} "${s.at}"] ifade yok: ${p}`); return (al.words[i].start - from / fps) * TICK; };
          return (
            <Sequence key={s.id} name={`${s.id} · ${s.at}`} from={from} durationInFrames={Math.max(1, to - from)}>
              <ShotCtx.Provider value={{ T, dur: ((to - from) / fps) * TICK }}>
                {meta.shortLayout === 'note' && k > 0 ? <DiveIn><ShotCam shot={s} k={k} beats={beatsBy[k]}><s.C /></ShotCam></DiveIn> : <ShotCam shot={s} k={k} beats={beatsBy[k]}><s.C /></ShotCam>}
                {s.sfx !== null && <Sfx at={0} name={s.sfx ?? (k % 2 ? 'whoosh' : 'swish')} volume={(s.sfx === 'impact' ? 0.4 : s.sfx === 'riser' ? 0.3 : 0.2) * 0.45} />}
              </ShotCtx.Provider>
            </Sequence>
          );
        })}
        {meta.shortLayout !== 'note' && <div style={{ position: 'absolute', left: 0, top: 0, height: 10, width: `${clamp(now / win.total) * 100}%`, background: C.gold }} />}
        <Host cues={cuesH} now={now} words={al.words} tick={now * TICK} brand={meta.brand ?? 'arc'} places={meta.shortLayout === 'host' ? PLACES_VHOST : meta.shortLayout === 'note' ? PLACES_VNOTE : PLACES_V} />
        {meta.shortLayout === 'note' ? (cur && cur.caption !== false && <CaptionNote words={al.words} now={now} />) : cue && <CaptionV words={al.words.slice(cue.i0, cue.i1 + 1)} now={now} top={meta.shortLayout === 'host' ? 150 : 985} />}
        {meta.shortLayout === 'note' && <OutroNotify now={now} at={oAt} word={oWord} />}
        {meta.shortLayout === 'note' && <Sequence from={Math.round((oAt + 0.95) * fps)} durationInFrames={Math.round(fps * 1.2)} layout="none"><Audio src={staticFile('sfx/whoosh.wav')} volume={0.22} /></Sequence>}
                {meta.shortLayout === 'note' && <Sequence from={Math.round((oAt + 1.35) * fps)} durationInFrames={Math.round(fps * 1.2)} layout="none"><Audio src={staticFile('sfx/sig.wav')} volume={0.3} /></Sequence>}
        {meta.shortLayout === 'note' && <Sequence from={Math.round(oAt * fps)} durationInFrames={Math.round(fps * 1.6)} layout="none"><Audio src={staticFile('sfx/bildirim.wav')} volume={0.55} /></Sequence>}
        <Audio src={staticFile(`voice/${meta.id}.mp3`)} />
      </AbsoluteFill>
    );
  };
  return { id: meta.id, Component, durationSec: win.total, thumb: meta.thumb, vertical: true };
}
