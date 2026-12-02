/**
 * VID_001_K · Ders Notu kart stili, bu videoya özel kurgu (şablon yok):
 * S1 CAM-01 Orbit (bakiye kartı 3B döner) · S2 CAM-12 Kart çevirme (arka yüz: haberin yok) · S3 DAT-39 Rota (devlet → sen, kesik çizgi akışı)
 * S4 CAM-09 İzometrik eğim + CMP-64 deste karıştırma (3 kaynak) · S5 DAT-43 Takvim yaprağı + DAT-33 halka geri sayım
 * S6 TIM-79 tam ekran kırmızı flaş + CMP-69 yırtılan kart · S7 CAM-15 Pivot yapışkan not (el yazısı PARA) · S8 CMP-65 İris açılış + UI-30 sohbet
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Burst } from '../../tempo/fx';
import { BORDER, Card, Coin, Dots, HARD, Hl, INK, Ico, InstBadge, NDrop, NStamp, RED, SfxV, TypeTitle, YEL, dropShake } from '../../tempo/note';

export const META: TempoMeta = {
  id: 'VID_001_K', format: 'short', shortLayout: 'note',
  title: "e-Devlet'te Unuttuğun Paran Olabilir! 1 Dakikada Kontrol Et",
  category: 'Kısa · e-Devlet', speed: { hookEnd: 'olabilir', hook: 1.3, body: 1.3 },
  thumb: { kicker: 'E-DEVLET', lines: [{ text: 'UNUTULAN' }, { text: 'PARAN VAR MI?', tone: 'gold' }], badge: 'KISA' },
};

const persp: React.CSSProperties = { position: 'absolute', inset: 0, perspective: '1800px', perspectiveOrigin: '50% 35%' };
const face: React.CSSProperties = { position: 'absolute', inset: 0, backfaceVisibility: 'hidden', boxSizing: 'border-box', background: '#fff', border: BORDER, borderRadius: 30, boxShadow: HARD, padding: 46 };

/** S1 · KANCA (ilk 3 sn): ilk karede hareket — e-Devlet rozeti dönerek gelir (CAM-01), bakiye kartı hızlı orbit, sayaç çılgınca döner,
 *  0.2 sn'de ekrana jeton patlaması (VFX-97, tam ekran), "birikmiş"te sarı flaş + düşen etiket */
const S1: React.FC = () => { const { t, T } = useShot(); const b = T('birikmiş'); const p = r(t, -2, 12, 'cubicOut');
  const rotY = (1 - p) * -160 + Math.sin(t / 18) * 6; const v = Math.round(Math.min(1, (t + 4) / Math.max(1, b + 6)) * 8450 + (t < b ? (t * 977) % 1000 : 0));
  return <AbsoluteFill style={{ transform: dropShake(t, [6, b]) }}><Dots />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 120, display: 'flex', justifyContent: 'center' }}><InstBadge t={t} at={-6} k="edevlet" size={1.15} /></div>
    <div style={persp}><div style={{ position: 'absolute', left: 110, top: 330, width: 860, height: 560, transformStyle: 'preserve-3d', transform: `rotateY(${rotY}deg) rotateX(${(1 - p) * 16}deg) scale(${0.82 + 0.18 * p})` }}>
      <div style={face}>
        <div style={{ display: 'flex', alignItems: 'center' }}><Hl t={t} at={0} size={46}>adına bekleyen</Hl><div style={{ marginLeft: 'auto', fontFamily: F.m, fontSize: 26, color: C.dim }}>temsilî</div></div>
        <div style={{ marginTop: 40, fontFamily: F.d, fontWeight: 900, fontSize: 150, letterSpacing: '-0.03em', color: INK, fontVariantNumeric: 'tabular-nums' }}>{v.toLocaleString('tr-TR')}<span style={{ fontSize: 70 }}> TL</span></div>
        <div style={{ position: 'absolute', right: 40, bottom: 40, transform: `rotate(${t * 6}deg)` }}><Coin s={1.6} t={t} /></div>
      </div>
    </div></div>
    {Array.from({ length: 14 }, (_, i) => { const q = Math.min(1, (t - 4 - (i % 4)) / 18); if (q <= 0 || q >= 1) return null; const ang = (i / 14) * Math.PI * 2; return <div key={i} data-free style={{ position: 'absolute', left: 540 + Math.cos(ang) * q * 640 - 40, top: 600 + Math.sin(ang) * q * 820 - 40, transform: `scale(${0.6 + q * 1.8}) rotate(${q * 400}deg)`, opacity: 1 - q * 0.6 }}><Coin s={1.1} t={t + i} /></div>; })}
    {t >= b && t < b + 4 && <AbsoluteFill style={{ background: YEL, opacity: 0.55 * (1 - (t - b) / 4) }} />}
    <div style={{ position: 'absolute', left: 520, top: 900 }}><NDrop t={t} at={b} text="SENİN ADINA" size={52} rot={-5} /></div>
    <SfxV at={0} name="whoosh" volume={0.4} /><SfxV at={4} name="coins" volume={0.4} /><SfxV at={b} name="cash" volume={0.4} /><SfxV at={b + 6} name="thud" volume={0.35} />
  </AbsoluteFill>; };
/** S2 · CAM-12 kart çevirme: ön yüz bakiye → arka yüz "haberin yok" */
const S2: React.FC = () => { const { t } = useShot(); const f = r(t, 2, 14, 'cubicInOut');
  return <AbsoluteFill><Dots />
    <div style={persp}><div style={{ position: 'absolute', left: 110, top: 260, width: 860, height: 600, transformStyle: 'preserve-3d', transform: `rotateY(${f * 180}deg)` }}>
      <div style={face}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 150, color: INK, marginTop: 160 }}>8.450<span style={{ fontSize: 70 }}> TL</span></div></div>
      <div style={{ ...face, transform: 'rotateY(180deg)', display: 'flex', alignItems: 'center', gap: 40 }}>
        <div style={{ transform: `rotate(${Math.sin(t / 4) * 8}deg)` }}>{Ico.bellOff(2.2, t)}</div>
        <div><TypeTitle t={t} at={12} text="HABERİN" size={92} /><TypeTitle t={t} at={20} text="YOK" size={120} color={RED} /></div>
      </div>
    </div></div>
    <SfxV at={2} name="flip" volume={0.45} /><SfxV at={12} name="type" volume={0.25} />
  </AbsoluteFill>; };
/** S3 · DAT-39 rota: DEVLET kartından SEN kartına kesik çizgi para yolu */
const S3: React.FC = () => { const { t, T } = useShot(); const o = T('ödemeyi'); const d = r(t, 4, 14);
  const node = (label: string, sub: string, color: string, x: number, y: number, at: number) => <div style={{ position: 'absolute', left: x, top: y, transform: `scale(${Math.min(1, r(t, at, 10, 'backOut'))}) translateY(${Math.sin((t + x) / 16) * 5}px)` }}><div style={{ boxSizing: 'border-box', width: 360, padding: '26px 30px', background: '#fff', border: BORDER, borderRadius: 30, boxShadow: HARD }}><div style={{ fontFamily: F.m, fontSize: 26, color: C.dim }}>{sub}</div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 64, color }}>{label}</div></div></div>;
  return <AbsoluteFill style={{ transform: dropShake(t, [o]) }}><Dots />
    {node('DEVLET', 'ödeme bekliyor', C.edv, 80, 240, 0)}
    {node('SEN', 'hak sahibi', INK, 640, 680, 4)}
    <svg data-free width="1080" height="1100" style={{ position: 'absolute', inset: 0 }}><path d="M300 420 C 300 620, 760 520, 800 680" fill="none" stroke={INK} strokeWidth="10" strokeDasharray="26 18" strokeDashoffset={-t * 4} opacity={d} /></svg>
    {[0, 1, 2].map((i) => { const u = (((t / 30) + i / 3) % 1); const x = 300 + (800 - 300) * u, y = 420 + Math.sin(u * Math.PI) * 120 + u * 260; return d >= 1 ? <div key={i} data-free style={{ position: 'absolute', left: x - 35, top: y - 35 }}><Coin s={1} t={t + i * 6} /></div> : null; })}
    <div style={{ position: 'absolute', left: 120, top: 760 }}><NDrop t={t} at={o} text="SANA AİT" bg={YEL} fg={INK} rot={-5} size={58} /></div>
    <SfxV at={4} name="swish" volume={0.25} />{[12, 22, 32].map((a) => <SfxV key={a} at={a} name="coin" volume={0.18} />)}<SfxV at={o - 3} name="rise" volume={0.25} /><SfxV at={o + 6} name="thud" volume={0.4} />
  </AbsoluteFill>; };
/** S4 · CAM-09 izometrik eğim + CMP-64 deste: 3 kaynak kartı eğik destede, söylendikçe öne çıkar */
const S4: React.FC = () => { const { t, T } = useShot(); const at = [0, T('eski sigorta'), T('otomatik emeklilik')];
  const items = [['SAĞLIK İADESİ', 'rapor · yol · emzirme', RED], ['SİGORTA ALACAĞI', 'fazla prim iadesi', C.blue], ['OTOMATİK BES', 'eski işyeri kesintisi', C.green]] as const;
  const active = at.filter((a) => t >= a).length - 1;
  return <AbsoluteFill><Dots />
    <div style={{ ...persp, perspective: '2200px' }}><div style={{ position: 'absolute', left: 140, top: 300, width: 800, height: 560, transformStyle: 'preserve-3d', transform: `rotateX(${48 - r(t, 0, 16) * 8}deg) rotateZ(${-18 + Math.sin(t / 30) * 2}deg)` }}>
      {items.map(([l, s, c], i) => { const on = i <= active; const lift = i === active ? r(t, at[i], 10, 'backOut') : on ? 1 : 0; const z = (2 - i) * 40 + lift * 120 * (i === active ? 1 : 0.35);
        return <div key={l} style={{ position: 'absolute', inset: 0, transform: `translate3d(${i * 26}px, ${i * -40}px, ${z}px)`, opacity: on ? 1 : 0.35 }}>
          <div style={{ boxSizing: 'border-box', width: 800, height: 300, padding: '40px 46px', background: '#fff', border: BORDER, borderRadius: 30, boxShadow: HARD }}>
            <div style={{ display: 'inline-block', padding: '6px 18px', background: c, border: `5px solid ${INK}`, borderRadius: 14, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>{i + 1}</div>
            <div style={{ marginTop: 18, fontFamily: F.d, fontWeight: 900, fontSize: 64, color: INK }}>{l}</div>
            <div style={{ fontFamily: F.m, fontSize: 30, color: C.dim }}>{s}</div>
          </div></div>; })}
    </div></div>
    {at.map((a, i) => <SfxV key={i} at={a} name={i === 0 ? 'thud' : 'flip'} volume={0.38} />)}
  </AbsoluteFill>; };
/** S5 · DAT-43 takvim yaprakları kopar + DAT-33 halka geri sayım */
const S5: React.FC = () => { const { t, dur } = useShot(); const k = Math.min(1, t / Math.max(1, dur)); const day = 10 - Math.min(9, Math.floor(t / 3));
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 90, top: 250 }}><Card w={500} h={560} pad={0}>
      <div style={{ height: 120, background: RED, borderBottom: BORDER, borderRadius: '24px 24px 0 0', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 50, color: '#fff' }}>YIL</div>
      <div style={{ display: 'grid', placeItems: 'center', height: 400, fontFamily: F.d, fontWeight: 900, fontSize: 230, color: INK }}>{day}</div>
      {t % 3 < 2 && <div data-free style={{ position: 'absolute', left: 0, top: 120, width: 500, height: 420, background: '#fff', borderTop: `4px dashed ${C.dim}`, transformOrigin: '0 0', transform: `rotate(${(t % 3) * 30}deg) translateY(${(t % 3) * 60}px)`, opacity: 1 - (t % 3) / 2 }} />}
    </Card></div>
    <svg width="380" height="380" viewBox="0 0 380 380" style={{ position: 'absolute', left: 620, top: 330 }}><circle cx="190" cy="190" r="150" fill="none" stroke="#EEF1F6" strokeWidth="36" /><circle cx="190" cy="190" r="150" fill="none" stroke={RED} strokeWidth="36" strokeDasharray={942} strokeDashoffset={942 * k} transform="rotate(-90 190 190)" strokeLinecap="round" /><circle cx="190" cy="190" r="150" fill="none" stroke={INK} strokeWidth="6" /><text x="190" y="215" textAnchor="middle" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize="70" fill={INK}>SÜRE</text></svg>
    <SfxV at={0} name="riser" volume={0.22} />{Array.from({ length: 10 }, (_, i) => <SfxV key={i} at={i * 3} name={i % 2 ? 'tick' : 'tear'} volume={i % 2 ? 0.3 : 0.12} />)}
  </AbsoluteFill>; };
/** S6 · TIM-79 tam ekran kırmızı flaş + sarsıntı, CMP-69 para kartı ikiye yırtılır, ZAMANAŞIMI damgası */
const S6: React.FC = () => { const { t, T } = useShot(); const d = T('devlete'); const tear = r(t, 6, 14, 'cubicIn');
  const half = (side: 1 | -1) => <div style={{ position: 'absolute', left: 140, top: 300, width: 800, height: 460, clipPath: side < 0 ? 'polygon(0 0, 52% 0, 47% 20%, 53% 42%, 46% 64%, 52% 82%, 48% 100%, 0 100%)' : 'polygon(52% 0, 100% 0, 100% 100%, 48% 100%, 52% 82%, 46% 64%, 53% 42%, 47% 20%)', transform: `translate(${side * tear * 70}px, ${tear * tear * 260}px) rotate(${side * tear * 9}deg)` }}>
    <div style={{ boxSizing: 'border-box', width: 800, height: 460, padding: 46, background: '#fff', border: BORDER, borderRadius: 30 }}><div style={{ fontFamily: F.m, fontSize: 28, color: C.dim }}>adına bekleyen</div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 150, color: INK }}>8.450<span style={{ fontSize: 70 }}> TL</span></div></div></div>;
  return <AbsoluteFill style={{ transform: t < 14 ? `translate(${Math.sin(t * 3.1) * (14 - t)}px, ${Math.cos(t * 2.7) * (14 - t)}px)` : dropShake(t, [d]) }}><Dots />
    {half(-1)}{half(1)}
    <div style={{ position: 'absolute', left: 170, top: 230 }}><NStamp t={t} at={2} text="ZAMANAŞIMI" size={100} /></div>
    <div style={{ position: 'absolute', left: 330, top: 860 }}><NDrop t={t} at={d} text="DEVLETE GEÇER" size={56} rot={4} /></div>
    {t < 6 && <AbsoluteFill style={{ background: RED, opacity: t < 2 ? 0.85 : 0.85 * (1 - (t - 2) / 4) }} />}
    <SfxV at={0} name="thunder" volume={0.5} rate={1} /><SfxV at={2} name="stamp" volume={0.45} /><SfxV at={6} name="tear" volume={0.5} /><SfxV at={d - 3} name="rise" volume={0.22} /><SfxV at={d + 6} name="thud" volume={0.4} />
  </AbsoluteFill>; };
/** S7 · CAM-15 pivot: köşesinden sallanarak gelen yapışkan not; PARA el yazısı gibi çizilir; yorum düğmesine ok */
const S7: React.FC = () => { const { t } = useShot(); const sw = r(t, 0, 18, 'backOut'); const write = r(t, 6, 16, 'linear');
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 170, top: 240, width: 740, height: 600, transformOrigin: '0 0', transform: `rotate(${(1 - sw) * -40 + Math.sin(t / 12) * 1.5 - 3}deg)` }}>
      <div style={{ boxSizing: 'border-box', width: 740, height: 600, padding: 50, background: YEL, border: BORDER, borderRadius: 18, boxShadow: HARD }}>
        <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 46, color: INK }}>yorumlara yaz:</div>
        <svg width="640" height="300" viewBox="0 0 640 300" style={{ marginTop: 20 }}><text x="10" y="230" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize="240" fill="none" stroke={INK} strokeWidth="8" strokeDasharray="1600" strokeDashoffset={1600 * (1 - write)}>PARA</text><text x="10" y="230" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize="240" fill={RED} opacity={r(t, 20, 6)}>PARA</text></svg>
      </div>
      <div style={{ position: 'absolute', left: 330, top: -30, width: 90, height: 60, background: 'rgba(255,255,255,0.7)', border: `4px solid ${INK}`, transform: 'rotate(-4deg)' }} />
    </div>
    <svg data-free width="400" height="320" viewBox="0 0 400 320" style={{ position: 'absolute', left: 640, top: 860, opacity: r(t, 22, 6) }}><path d="M30 20 Q260 30 330 250" fill="none" stroke={RED} strokeWidth="14" strokeLinecap="round" strokeDasharray="460" strokeDashoffset={460 * (1 - r(t, 22, 12))} /><polygon points="300,240 360,240 332,300" fill={RED} /></svg>
    <SfxV at={0} name="swish" volume={0.35} /><SfxV at={6} name="paper" volume={0.22} /><SfxV at={10} name="type" volume={0.2} /><SfxV at={20} name="pop" volume={0.4} />
  </AbsoluteFill>; };
/** S8 · CMP-65 iris + UI-30 sohbet; ekran HİÇ boş kalmaz: "saniyeler"de kronometre, "sorgulama"/"hesabına"da adım çipleri, "rehberini"de VİDEO+PDF hazırlanır, "göndereyim"de gönderilir (ilerleme, ✓✓, uçak) */
const S8: React.FC = () => { const { t, T } = useShot(); const sn = T('saniyeler'), sq = T('sorgulama'), hs = T('hesabına'), rh = T('rehberini'), g = T('göndereyim'); const iris = r(t, 0, 12, 'cubicOut');
  const send = r(t, g + 2, 14, 'cubicInOut'); const sent = t >= g + 16;
  const att = (kind: 'VİDEO' | 'PDF', name: string, x: number, at: number) => t < at ? null : <div style={{ position: 'absolute', left: x, top: 120, width: 300, transform: `scale(${Math.min(1, r(t, at, 9, 'backOut'))}) rotate(${(kind === 'PDF' ? 3 : -3) + Math.sin((t + x) / 14) * 1.2}deg)` }}>
    <div style={{ boxSizing: 'border-box', width: 300, height: 220, padding: 16, background: '#fff', border: BORDER, borderRadius: 22, boxShadow: `8px 8px 0 ${INK}` }}>
      <div style={{ position: 'relative', height: 120, border: `5px solid ${INK}`, borderRadius: 12, background: kind === 'VİDEO' ? '#F4F6FB' : '#fff', display: 'grid', placeItems: 'center' }}>
        {kind === 'VİDEO' ? <div style={{ width: 0, height: 0, borderLeft: `44px solid ${RED}`, borderTop: '28px solid transparent', borderBottom: '28px solid transparent', marginLeft: 12, transform: `scale(${1 + Math.sin(t / 5) * 0.08})` }} /> : <div style={{ width: 70, height: 90, border: `5px solid ${INK}`, borderRadius: 6, padding: 8 }}>{[0, 1, 2].map((i) => <div key={i} style={{ marginTop: 8, height: 6, width: `${Math.min(100, Math.max(0, (t - at - i * 4) * 8))}%`, background: '#C9CEDA', borderRadius: 3 }} />)}</div>}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}><span style={{ fontFamily: F.m, fontSize: 22, color: C.dim }}>{name}</span><span style={{ padding: '2px 10px', background: YEL, border: `4px solid ${INK}`, borderRadius: 8, fontFamily: F.d, fontWeight: 900, fontSize: 22, color: INK }}>{kind}</span></div>
    </div></div>;
  const chip = (label: string, color: string, at: number, x: number) => t < at ? null : <div style={{ position: 'absolute', left: x, top: 0, padding: '14px 26px', background: color, border: BORDER, borderRadius: 18, boxShadow: `8px 8px 0 ${INK}`, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff', transform: `scale(${Math.min(1, r(t, at, 9, 'backOut'))}) translateY(${Math.sin((t + x) / 12) * 4}px)` }}>{label} ✓</div>;
  const sw = t >= sn ? (t - sn) / 30 : 0;
  return <AbsoluteFill style={{ clipPath: `circle(${iris * 120}% at 50% 40%)` }}><Dots />
    <div style={{ position: 'absolute', left: 90, top: 170 }}><InstBadge t={t} at={0} k="edevlet" size={0.8} /></div>
    <div style={{ position: 'absolute', right: 110, top: 170, padding: '22px 34px', background: INK, color: '#fff', border: BORDER, borderRadius: '30px 30px 8px 30px', boxShadow: `10px 10px 0 ${INK}`, fontFamily: F.d, fontWeight: 900, fontSize: 52, transform: `scale(${Math.min(1, r(t, 2, 9, 'backOut'))}) rotate(${Math.sin(t / 15) * 1.5}deg)`, transformOrigin: '100% 100%' }}>PARA</div>
    <div style={{ position: 'absolute', left: 90, top: 330, width: 900, height: 620, transform: `scale(${Math.min(1, r(t, 4, 10, 'backOut'))}) translateY(${Math.sin(t / 19) * 5}px)`, transformOrigin: '0 100%' }}>
      <div style={{ boxSizing: 'border-box', position: 'absolute', inset: 0, padding: '28px 32px', background: '#fff', border: BORDER, borderRadius: '30px 30px 30px 8px', boxShadow: HARD }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 42, color: INK }}>Hukuk Notu <span style={{ fontFamily: F.m, fontWeight: 400, fontSize: 26, color: C.dim }}>· {sent ? 'gönderildi' : t >= g ? 'gönderiliyor…' : 'hazırlanıyor…'}</span></div>
          <svg width="96" height="96" viewBox="0 0 96 96" style={{ marginLeft: 'auto' }}><circle cx="48" cy="52" r="38" fill="#fff" stroke={INK} strokeWidth="6" /><rect x="40" y="2" width="16" height="10" fill={INK} /><line x1="48" y1="52" x2={48 + Math.sin(sw * Math.PI * 2) * 28} y2={52 - Math.cos(sw * Math.PI * 2) * 28} stroke={RED} strokeWidth="6" strokeLinecap="round" /><circle cx="48" cy="52" r="5" fill={INK} /></svg>
        </div>
        <div style={{ position: 'relative', height: 90, marginTop: 14 }}>{chip('SORGULA', C.blue, sq, 0)}{chip('HESABINA ÇEK', C.green, hs, 300)}</div>
        <div style={{ position: 'relative' }}>{att('VİDEO', 'rehber.mp4', 0, rh)}{att('PDF', 'rehber.pdf', 340, rh + 3)}</div>
        {t < rh && <div style={{ position: 'absolute', left: 40, top: 300, display: 'flex', gap: 14 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 26, height: 26, borderRadius: 99, background: INK, opacity: 0.3 + 0.7 * Math.abs(Math.sin(t / 4 - i * 0.6)) }} />)}</div>}
        <div style={{ position: 'absolute', left: 40, right: 40, bottom: 40, height: 26, borderRadius: 13, border: `5px solid ${INK}`, overflow: 'hidden' }}><div style={{ width: `${(t < g ? Math.min(0.35, t / 120) : 0.35 + 0.65 * send) * 100}%`, height: '100%', background: sent ? C.green : RED }} /></div>
        {sent && <div style={{ position: 'absolute', right: 44, bottom: 82, fontFamily: F.d, fontWeight: 900, fontSize: 36, color: C.green, transform: `scale(${r(t, g + 16, 6, 'backOut')})` }}>GÖNDERİLDİ ✓✓</div>}
      </div>
    </div>
    {t >= g + 2 && t < g + 20 && (() => { const p = (t - g - 2) / 18; return <svg data-free width="180" height="140" viewBox="0 0 110 90" style={{ position: 'absolute', left: -120 + p * 1300, top: 980 - p * 820, transform: `rotate(-20deg) scale(${1 + p * 0.6})` }}><polygon points="0,40 110,0 70,90 50,55" fill={C.blue} stroke={INK} strokeWidth="4" /><polygon points="50,55 110,0 60,90" fill="#1F4FD0" stroke={INK} strokeWidth="4" /></svg>; })()}
    <Burst t={t} at={g + 16} x={540} y={800} n={16} colors={[YEL, RED, C.blue, C.green]} />
    <SfxV at={2} name="pop" volume={0.32} /><SfxV at={4} name="type" volume={0.2} />{[0, 1, 2, 3, 4].map((i) => <SfxV key={i} at={sn + i * 4} name="tick" volume={0.22} />)}
    <SfxV at={sq} name="click" volume={0.3} /><SfxV at={hs} name="coin" volume={0.25} /><SfxV at={rh} name="thud" volume={0.35} /><SfxV at={rh + 3} name="flip" volume={0.3} />
    <SfxV at={g + 2} name="whoosh" volume={0.35} /><SfxV at={g + 16} name="sent" volume={0.45} rate={1} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: "e-Devlet'te adına", C: S1, sfx: null, uses: ['birikmiş'], host: [{ g: 'point', e: 'saskin', place: 'stage' }] },
  { at: 'ama haberin', C: S2, host: [{ g: 'shrug', e: 'suphe', place: 'stage' }] },
  { at: 'devletin sana', C: S3, uses: ['ödemeyi'], host: [{ g: 'explain', e: 'mutlu', place: 'stage' }] },
  { at: 'Sağlık iadeleri', C: S4, uses: ['eski sigorta', 'otomatik emeklilik'], host: [{ g: 'point', place: 'stage' }] },
  { at: 'zamanında çekilmezse', C: S5, host: [{ g: 'stop', e: 'ciddi', place: 'stage' }] },
  { at: 'zamanaşımına', C: S6, sfx: null, uses: ['devlete'], host: [{ g: 'facepalm', e: 'uzgun', place: 'stage' }] },
  { at: 'Yorumlara PARA', C: S7, sfx: 'riser', host: [{ g: 'pointDown', e: 'mutlu', place: 'stage' }] },
  { at: "e-Devlet'ten unutulan", C: S8, uses: ['saniyeler', 'sorgulama', 'hesabına', 'rehberini', 'göndereyim'], host: [{ g: 'celebrate', e: 'mutlu', place: 'stage' }] },
];
