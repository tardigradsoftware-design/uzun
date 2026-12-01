/** Vaka Dosyası sahneleri. Her zaman ifadesi (`at`, `until`) seslendirmedeki kelimelerdir; sahne yalnızca anlatılanı gösterir. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useTick } from '../animations/motion';
import { clamp } from '../core/timing';
import { FONT, P } from './theme';
import { Count, Enter, Highlighted, Icon, type IconKey, Label, Marker, Sfx, Stamp, Typed, rise, useClock } from './kit';
import { Ekran } from './screens';

type Mark = { text: string; at: string };
const useMarks = (marks: Mark[] = []) => { const c = useClock(); return marks.map((m) => ({ text: m.text, at: c.at(m.at) })); };
const L = 210; // içerik sol kenarı (kırmızı marj çizgisinin sağı)

/* ── KAPAK: giriş kancası. Satırlar söylendikçe büyük puntoyla basılır. ───────────── */
export type KapakProps = { kicker?: string; lines: Array<{ text: string; at: string; style?: 'ink' | 'red' | 'block' | 'strike' }>; stamp?: { text: string; at: string } };
export const Kapak: React.FC<KapakProps> = ({ kicker, lines, stamp }) => {
  const c = useClock(); const t = c.t;
  const timed = lines.map((l) => ({ ...l, t0: c.at(l.at) }));
  const shown = timed.filter((l) => t >= l.t0 - 2).slice(-3);
  return (
    <AbsoluteFill>
      {kicker && <Label style={{ position: 'absolute', left: L, top: 190 }}>{kicker}</Label>}
      <div style={{ position: 'absolute', left: L, right: 160, top: 260, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {shown.map((l, i) => {
          const p = rise(t, l.t0, 6, 'expoOut'); const old = i < shown.length - 1;
          const strike = l.style === 'strike' ? rise(t, l.t0 + 10, 8) : 0;
          const block = l.style === 'block';
          return (
            <div key={l.at} style={{ position: 'relative', alignSelf: 'flex-start', transform: `scale(${1.12 - 0.12 * p})`, transformOrigin: 'left center', opacity: p * (old ? 0.32 : 1), fontFamily: FONT.display, fontWeight: 850, fontStretch: '112%', fontSize: old ? 84 : 124, lineHeight: 1.02, letterSpacing: '-0.025em', textTransform: 'uppercase', color: block ? P.paper : l.style === 'red' ? P.red : P.ink, background: block ? P.ink : 'transparent', padding: block ? '6px 22px 12px' : 0 }}>
              {l.text}
              {strike > 0 && <div style={{ position: 'absolute', left: -8, top: '52%', height: 12, width: `${strike * 104}%`, background: P.red }} />}
            </div>
          );
        })}
      </div>
      {timed.map((l) => <Sfx key={l.at} at={l.t0} name="impact" volume={0.12} />)}
      {stamp && <Stamp at={c.at(stamp.at)} text={stamp.text} size={64} style={{ right: 170, bottom: 190 }} />}
    </AbsoluteFill>
  );
};

/* ── BÖLÜM: anlatıdaki geçiş cümlesi ("İlk hamle", "Hemen ardından") ile yeni sayfa. Numara/toplam yok. ── */
export type BolumProps = { kicker: string; title: string };
export const Bolum: React.FC<BolumProps> = ({ kicker, title }) => {
  const t = useTick(); const p = rise(t, 0, 16, 'quartOut'); const line = rise(t, 6, 18, 'cubicInOut');
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: L, top: 330, transform: `translateX(${(1 - p) * 60}px)`, opacity: p }}>
        <div style={{ display: 'inline-block', background: P.ink, color: P.paper, fontFamily: FONT.mono, fontSize: 26, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '12px 26px 12px 22px', borderRadius: '10px 10px 0 0' }}>{kicker}</div>
        <div style={{ width: 1480, height: 6, background: P.ink }} />
        <div style={{ marginTop: 40, fontFamily: FONT.serif, fontSize: 124, lineHeight: 1.02, color: P.ink, maxWidth: 1450 }}>{title}</div>
        <div style={{ marginTop: 34, height: 8, width: 420 * line, background: P.red }} />
      </div>
      <Sfx at={0} name="paper" volume={0.25} />
    </AbsoluteFill>
  );
};

/* ── NOT: anlatılan bilginin özeti; fosforlu kalemle işaretlenen kelimeler. ── */
export type NotProps = { kicker?: string; lines: Array<{ text: string; at: string; marks?: Mark[] }>; big?: { text: string; at: string; tone?: 'red' | 'ink' }; icon?: IconKey };
export const Not: React.FC<NotProps> = ({ kicker, lines, big, icon }) => {
  const c = useClock();
  return (
    <AbsoluteFill>
      {kicker && <Enter at={0}><Label style={{ position: 'absolute', left: L, top: 210 }}>{kicker}</Label></Enter>}
      {big && <Enter at={c.at(big.at)} dy={40}><div style={{ position: 'absolute', left: L - 6, top: 260, fontFamily: FONT.display, fontWeight: 850, fontStretch: '112%', fontSize: 150, lineHeight: 1, letterSpacing: '-0.03em', color: big.tone === 'ink' ? P.ink : P.red, textTransform: 'uppercase' }}>{big.text}</div></Enter>}
      <div style={{ position: 'absolute', left: L, top: big ? 470 : 300, width: icon ? 1180 : 1460 }}>
        {lines.map((l, i) => <NotLine key={i} {...l} />)}
      </div>
      {icon && <Enter at={8} dy={20}><div style={{ position: 'absolute', right: 190, top: 320, width: 250, height: 250, borderRadius: 999, border: `3px solid ${P.ink}`, display: 'grid', placeItems: 'center' }}><Icon name={icon} size={120} stroke={1.6} /></div></Enter>}
    </AbsoluteFill>
  );
};
const NotLine: React.FC<{ text: string; at: string; marks?: Mark[] }> = ({ text, at, marks }) => {
  const c = useClock(); const m = useMarks(marks);
  return <Enter at={c.at(at)}><div style={{ fontFamily: FONT.serif, fontSize: 82, lineHeight: 1.12, color: P.ink, marginBottom: 22 }}><Highlighted text={text} marks={m} /></div></Enter>;
};

/* ── MADDE: kanun / yönetmelik alıntısı. ── */
export type MaddeProps = { madde: string; source?: string; at: string; text: string; marks?: Mark[] };
export const Madde: React.FC<MaddeProps> = ({ madde, source, at, text, marks }) => {
  const c = useClock(); const m = useMarks(marks); const ta = c.at(at);
  return (
    <AbsoluteFill>
      <Enter at={ta - 4} dy={34} style={{ position: 'absolute', left: L, top: 200, width: 1440 }}>
        <div style={{ background: P.card, border: `1px solid ${P.rule}`, borderRadius: 6, boxShadow: P.shadow, padding: '56px 72px 64px', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 26 }}>
            <span style={{ fontFamily: FONT.serif, fontSize: 120, lineHeight: 0.8, color: P.red }}>§</span>
            <span style={{ fontFamily: FONT.display, fontWeight: 800, fontStretch: '110%', fontSize: 58, color: P.ink, letterSpacing: '-0.01em' }}>{madde}</span>
            {source && <Label style={{ marginLeft: 'auto' }}>{source}</Label>}
          </div>
          <div style={{ height: 2, background: P.rule, margin: '30px 0 34px' }} />
          <div style={{ fontFamily: FONT.serif, fontSize: 58, lineHeight: 1.26, color: P.ink }}><Highlighted text={text} marks={m} /></div>
        </div>
      </Enter>
    </AbsoluteFill>
  );
};

/* ── CEVAP: "… derse vereceğin net cevap şu" kalıbı. Karşı tarafın sözü → senin cevabın (seslendirmeyle eş zamanlı yazılır). ── */
export type CevapProps = { karsi: { who: string; text: string; at: string }; cevap: { text: string; at: string; until?: string } };
export const Cevap: React.FC<CevapProps> = ({ karsi, cevap }) => {
  const c = useClock(); const t = c.t; const k0 = c.at(karsi.at); const a0 = c.at(cevap.at); const a1 = cevap.until ? c.at(cevap.until) : c.last - 6;
  const dim = rise(t, a0, 12);
  return (
    <AbsoluteFill>
      <Enter at={k0} style={{ position: 'absolute', left: L, top: 170, width: 1200, opacity: 1 - dim * 0.5 }}>
        <Label>{karsi.who} derse</Label>
        <div style={{ marginTop: 14, fontFamily: FONT.serif, fontStyle: 'italic', fontSize: 58, lineHeight: 1.18, color: P.ink2 }}>“{karsi.text}”</div>
      </Enter>
      {t >= a0 - 4 && (
        <Enter at={a0 - 4} dy={40} style={{ position: 'absolute', left: L, top: 470, width: 1500 }}>
          <div style={{ background: P.card, borderLeft: `12px solid ${P.red}`, boxShadow: P.shadow, padding: '40px 56px 46px', position: 'relative' }}>
            <Label color={P.red}>Senin net cevabın</Label>
            <div style={{ marginTop: 16, fontFamily: FONT.ui, fontWeight: 560, fontSize: 46, lineHeight: 1.3, color: P.ink }}><Typed text={cevap.text} start={a0} end={a1} /></div>
          </div>
          <Stamp at={a1} text="Net cevap" size={44} rotate={-9} style={{ right: 40, top: -46 }} />
        </Enter>
      )}
    </AbsoluteFill>
  );
};

/* ── YANILGI: yaygın yanlış (üstü çizilir) → gerçek. ── */
export type YanilgiProps = { yanlis: { text: string; at: string; label?: string }; dogru: { text: string; at: string; marks?: Mark[] } };
export const Yanilgi: React.FC<YanilgiProps> = ({ yanlis, dogru }) => {
  const c = useClock(); const t = c.t; const y0 = c.at(yanlis.at); const d0 = c.at(dogru.at); const m = useMarks(dogru.marks);
  const strike = rise(t, d0 - 6, 10, 'cubicInOut');
  return (
    <AbsoluteFill>
      <Enter at={y0} style={{ position: 'absolute', left: L, top: 200, width: 1460 }}>
        <Label>{yanlis.label ?? 'Yaygın yanılgı'}</Label>
        <div style={{ position: 'relative', marginTop: 16, fontFamily: FONT.serif, fontStyle: 'italic', fontSize: 64, lineHeight: 1.15, color: strike > 0 ? P.muted : P.ink2, display: 'inline-block' }}>
          “{yanlis.text}”
          <svg style={{ position: 'absolute', inset: 0, overflow: 'visible' }} width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100"><path d="M-1 58 C 30 50, 70 62, 101 52" stroke={P.red} strokeWidth="5" vectorEffect="non-scaling-stroke" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - strike} /></svg>
        </div>
      </Enter>
      <Enter at={d0} dy={34} style={{ position: 'absolute', left: L, top: 560, width: 1460 }}>
        <Label color={P.green}>Gerçek</Label>
        <div style={{ marginTop: 16, fontFamily: FONT.serif, fontSize: 76, lineHeight: 1.14, color: P.ink }}><Highlighted text={dogru.text} marks={m} /></div>
      </Enter>
    </AbsoluteFill>
  );
};

/* ── RAKAM: anlatıdaki sayı / süre / oran; büyük punto sayaç. ── */
export type RakamProps = { title?: string; items: Array<{ value: number; prefix?: string; suffix?: string; decimals?: number; label: string; at: string; tone?: 'red' | 'ink' | 'green' }> };
export const Rakam: React.FC<RakamProps> = ({ title, items }) => {
  const c = useClock(); const w = items.length === 1 ? 1400 : 1460 / items.length;
  return (
    <AbsoluteFill>
      {title && <Enter at={0}><Label style={{ position: 'absolute', left: L, top: 210 }}>{title}</Label></Enter>}
      <div style={{ position: 'absolute', left: L, top: 330, display: 'flex' }}>
        {items.map((it, i) => {
          const a = c.at(it.at);
          return (
            <Enter key={i} at={a} style={{ width: w, paddingRight: 40, borderLeft: i ? `2px solid ${P.rule}` : 'none', paddingLeft: i ? 44 : 0 }}>
              <div style={{ fontFamily: FONT.display, fontWeight: 850, fontStretch: '112%', fontSize: items.length > 2 ? 150 : 210, lineHeight: 1, letterSpacing: '-0.04em', color: it.tone === 'ink' ? P.ink : it.tone === 'green' ? P.green : P.red, whiteSpace: 'nowrap' }}>
                {it.prefix}<Count to={it.value} at={a} decimals={it.decimals} />{it.suffix && <span style={{ fontSize: '0.42em', letterSpacing: 0, marginLeft: 12 }}>{it.suffix}</span>}
              </div>
              <div style={{ marginTop: 26, fontFamily: FONT.serif, fontSize: 54, lineHeight: 1.15, color: P.ink, maxWidth: w - 60 }}>{it.label}</div>
            </Enter>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ── AKIŞ: kurumlar / işlemler arası sıra; kırmızı iple bağlanan kartlar. ── */
export type AkisProps = { title?: string; nodes: Array<{ title: string; sub?: string; at: string; icon?: IconKey }> };
export const Akis: React.FC<AkisProps> = ({ title, nodes }) => {
  const c = useClock(); const t = c.t; const n = nodes.length; const gap = 70; const w = (1500 - gap * (n - 1)) / n;
  const ats = nodes.map((x) => c.at(x.at));
  return (
    <AbsoluteFill>
      {title && <Enter at={0}><div style={{ position: 'absolute', left: L, top: 190, fontFamily: FONT.serif, fontSize: 84, color: P.ink }}>{title}</div></Enter>}
      <div style={{ position: 'absolute', left: L, top: 430, display: 'flex', gap }}>
        {nodes.map((nd, i) => (
          <div key={i} style={{ position: 'relative', width: w }}>
            {i > 0 && <div style={{ position: 'absolute', left: -gap, top: 92, height: 5, width: gap * rise(t, ats[i] - 8, 8), background: P.red }} />}
            <Enter at={ats[i]}>
              <div style={{ background: P.card, border: `1px solid ${P.rule}`, boxShadow: P.shadow, borderTop: `8px solid ${i === n - 1 ? P.red : P.ink}`, padding: '34px 32px 36px', minHeight: 250 }}>
                {nd.icon && <Icon name={nd.icon} size={52} />}
                <div style={{ marginTop: nd.icon ? 18 : 0, fontFamily: FONT.ui, fontWeight: 650, fontSize: n > 3 ? 34 : 40, lineHeight: 1.15, color: P.ink }}>{nd.title}</div>
                {nd.sub && <div style={{ marginTop: 12, fontFamily: FONT.ui, fontSize: n > 3 ? 25 : 29, lineHeight: 1.3, color: P.muted }}>{nd.sub}</div>}
              </div>
            </Enter>
          </div>
        ))}
      </div>
      {ats.map((a, i) => <Sfx key={i} at={a} name="pop" volume={0.14} />)}
    </AbsoluteFill>
  );
};

/* ── LİSTE: "tek kartta topladım" özet kartı; her madde söylendikçe işaretlenir. ── */
export type ListeProps = { title: string; items: Array<{ text: string; sub?: string; at: string }> };
export const Liste: React.FC<ListeProps> = ({ title, items }) => {
  const c = useClock(); const t = c.t;
  return (
    <AbsoluteFill>
      <Enter at={0} dy={40} style={{ position: 'absolute', left: 380, top: 120, width: 1160 }}>
        <div style={{ background: P.card, boxShadow: P.shadow, border: `1px solid ${P.rule}`, padding: '46px 64px 40px', backgroundImage: `repeating-linear-gradient(transparent 0 95px, ${P.rule} 95px 97px)`, backgroundPosition: '0 104px' }}>
          <div style={{ fontFamily: FONT.display, fontWeight: 850, fontStretch: '112%', fontSize: 46, letterSpacing: '0.02em', textTransform: 'uppercase', color: P.ink }}>{title}</div>
          <div style={{ height: 4, background: P.red, width: 160, margin: '18px 0 8px' }} />
          {items.map((it, i) => {
            const a = c.at(it.at); const on = t >= a; const p = rise(t, a, 8, 'expoOut');
            return (
              <div key={i} style={{ height: 97, display: 'flex', alignItems: 'center', gap: 28, opacity: on ? 1 : 0.28 }}>
                <div style={{ width: 54, height: 54, border: `3px solid ${on ? P.red : P.muted}`, borderRadius: 6, display: 'grid', placeItems: 'center', transform: `rotate(-4deg) scale(${on ? 1.3 - 0.3 * p : 1})` }}>{on && <Icon name="check" size={44} color={P.red} stroke={3.2} />}</div>
                <div style={{ fontFamily: FONT.ui, fontWeight: 600, fontSize: 36, color: P.ink }}>{it.text}{it.sub && <span style={{ fontFamily: FONT.mono, fontWeight: 400, fontSize: 22, color: P.muted, marginLeft: 18 }}>{it.sub}</span>}</div>
              </div>
            );
          })}
        </div>
      </Enter>
      {items.map((it, i) => <Sfx key={i} at={c.at(it.at)} name="stamp" volume={0.12} />)}
    </AbsoluteFill>
  );
};

/* ── SORU: yorum çağrısı; gerçek yorum taklidi yok, yalnızca boş yorum alanı. ── */
export type SoruProps = { question: string; at: string; hintAt?: string };
export const Soru: React.FC<SoruProps> = ({ question, at, hintAt }) => {
  const c = useClock(); const t = c.t; const q = c.at(at); const h = hintAt ? c.at(hintAt) : q + 60;
  return (
    <AbsoluteFill>
      <Enter at={q} dy={30}><div style={{ position: 'absolute', left: L - 20, top: 120, fontFamily: FONT.serif, fontSize: 380, lineHeight: 1, color: P.red }}>?</div></Enter>
      <Enter at={q + 4} style={{ position: 'absolute', left: L + 230, top: 230, width: 1240 }}>
        <div style={{ fontFamily: FONT.serif, fontSize: 76, lineHeight: 1.14, color: P.ink }}>{question}</div>
      </Enter>
      <Enter at={h} style={{ position: 'absolute', left: L + 230, top: 700, width: 1240 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, borderBottom: `3px solid ${P.ink}`, paddingBottom: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 99, background: P.paper2, display: 'grid', placeItems: 'center' }}><Icon name="user" size={36} color={P.muted} /></div>
          <div style={{ fontFamily: FONT.ui, fontSize: 36, color: P.muted }}>Yorum ekle<span style={{ color: P.red, opacity: Math.floor(t / 8) % 2 ? 0 : 1 }}>▍</span></div>
        </div>
        <Label style={{ marginTop: 16 }}>Cevabını yorumlara yaz</Label>
      </Enter>
    </AbsoluteFill>
  );
};

/* ── ABONE ── */
export type AboneProps = { at: string; text?: string };
export const Abone: React.FC<AboneProps> = ({ at, text }) => {
  const c = useClock(); const a = c.at(at); const t = c.t;
  return (
    <AbsoluteFill>
      {text && <Enter at={0}><div style={{ position: 'absolute', left: L, top: 300, width: 1000, fontFamily: FONT.serif, fontSize: 88, lineHeight: 1.1, color: P.ink }}>{text}</div></Enter>}
      <Stamp at={a} text="Abone ol" size={110} rotate={-8} style={text ? { right: 220, top: 520 } : { left: 620, top: 420 }} />
      {t >= a + 8 && <div style={{ position: 'absolute', right: text ? 260 : 700, top: text ? 760 : 660, display: 'flex', alignItems: 'center', gap: 14, opacity: clamp((t - a - 8) / 8) }}><Icon name="bell" size={46} color={P.ink} /><Label color={P.ink}>Bildirimleri aç</Label></div>}
    </AbsoluteFill>
  );
};

/* ── SONRAKİ: sıradaki konu (anlatıda geçtiği haliyle); video kartı taklidi yok. ── */
export type SonrakiProps = { at: string; title: string };
export const Sonraki: React.FC<SonrakiProps> = ({ at, title }) => {
  const c = useClock(); const a = c.at(at);
  return (
    <AbsoluteFill>
      <Enter at={a} dy={60} style={{ position: 'absolute', left: L, top: 250, width: 1480 }}>
        <div style={{ display: 'inline-block', background: P.red, color: P.paper, fontFamily: FONT.mono, fontSize: 26, letterSpacing: '0.14em', padding: '12px 26px', borderRadius: '10px 10px 0 0' }}>SIRADAKİ DOSYA</div>
        <div style={{ background: P.card, border: `1px solid ${P.rule}`, boxShadow: P.shadow, padding: '54px 64px' }}>
          <div style={{ fontFamily: FONT.serif, fontSize: 96, lineHeight: 1.06, color: P.ink }}>{title}</div>
        </div>
      </Enter>
      <Sfx at={a} name="paper" volume={0.25} />
    </AbsoluteFill>
  );
};

export { Marker, Ekran };
export const SCENES = { Kapak, Bolum, Not, Madde, Cevap, Yanilgi, Rakam, Akis, Liste, Soru, Abone, Sonraki, Ekran } as const;
