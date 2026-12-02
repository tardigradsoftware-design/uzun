/** Kısa (dikey) video ortak parçaları: yorum çağrısı (anahtar kelime), gönderim uçağı, dikey telefon. Koordinatlar 1080×1920; içerik y 140–960. */
import React from 'react';
import { C, F, Sfx, r } from './art';
import { Bob, Burst, Flock, Rings, Spring } from './fx';
import { Caret } from './fx2';

/** "Yorumlara X yaz": iri yorum balonu + yazılan anahtar kelime + sağdaki yorum düğmesine ok (logo yok, genel simge) */
export const CommentCta: React.FC<{ t: number; word: string; at?: number }> = ({ t, word, at = 0 }) => {
  const p = r(t, at + 14, 10);
  return (
    <>
      <Rings t={t} x={540} y={520} color={C.hi} max={420} />
      <Spring at={at} style={{ left: 90, top: 240 }}>
        <div style={{ position: 'relative', width: 900, padding: '40px 44px', borderRadius: 40, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ width: 70, height: 70, borderRadius: 99, background: C.panel2 }} />
            <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 34, color: C.dim }}>Yorum ekle…</div>
          </div>
          <div style={{ marginTop: 26, padding: '22px 30px', borderRadius: 22, background: '#F2F4F8', fontFamily: F.d, fontWeight: 900, fontSize: 130, color: C.ink, letterSpacing: '-0.02em' }}>
            <Caret t={t} at={at + 4} end={at + 14} text={word} />
          </div>
          <div style={{ position: 'absolute', right: 40, bottom: -34, width: 0, height: 0, borderLeft: '34px solid transparent', borderRight: '34px solid transparent', borderTop: '40px solid #fff' }} />
        </div>
      </Spring>
      {t >= at + 14 && <Burst t={t} at={at + 14} x={540} y={560} n={14} colors={[C.gold, C.hi, C.teal]} />}
      <svg data-free width="300" height="240" viewBox="0 0 300 240" style={{ position: 'absolute', left: 700, top: 720, opacity: p }}>
        <path d="M20 20 Q220 30 250 200" fill="none" stroke={C.hi} strokeWidth="14" strokeLinecap="round" strokeDasharray="420" strokeDashoffset={420 * (1 - p)} />
        <polygon points="225,190 280,190 252,235" fill={C.hi} opacity={p} />
      </svg>
      <Sfx at={at + 4} name="key" volume={0.3} /><Sfx at={at + 14} name="pop" volume={0.4} />
    </>
  );
};

/** rehberin gönderildiğini anlatan kağıt uçak: soldan sağ üste */
export const SendPlane: React.FC<{ t: number; at: number; label?: string }> = ({ t, at, label = 'REHBER' }) => (
  <>
    <Flock t={t} at={at} from={[120, 820]} to={[980, 160]} n={1} kind="note" dur={18} arc={220}
      node={<div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><svg width="110" height="90" viewBox="0 0 110 90"><polygon points="0,40 110,0 70,90 50,55" fill={C.blue} /><polygon points="50,55 110,0 60,90" fill="#1F4FD0" /></svg><div style={{ padding: '10px 18px', borderRadius: 12, background: C.blue, fontFamily: F.d, fontWeight: 900, fontSize: 34, color: '#fff' }}>{label}</div></div>} />
    <Sfx at={at} name="whoosh" volume={0.35} />
  </>
);

/** dikey sahne için telefon çerçevesi (içerik çocuk olarak) */
export const VPhone: React.FC<{ head: string; color: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ head, color, style, children }) => (
  <div style={{ position: 'absolute', width: 600, height: 820, borderRadius: 60, background: '#111827', padding: 18, boxShadow: '0 40px 90px rgba(15,23,42,0.28)', ...style }}>
    <div style={{ width: '100%', height: '100%', borderRadius: 44, background: '#fff', overflow: 'hidden' }}>
      <div style={{ height: 110, background: color, display: 'flex', alignItems: 'flex-end', padding: '0 30px 20px', fontFamily: F.u, fontWeight: 800, fontSize: 34, color: '#fff' }}>{head}</div>
      {children}
    </div>
  </div>
);
export { Bob };
