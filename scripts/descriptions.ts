/** YouTube açıklamaları = tam yazılı rehber. Kaynak: Excel başlık/etiket/hashtag + seslendirme (bölümlere ayrılmış) + gerçek (hızlandırılmış) zaman damgaları.
 *  YouTube kuralları: ≤5000 karakter, '<' '>' yok, ilk bölüm 0:00, her bölüm ≥10 sn. */
import { readFileSync, writeFileSync } from 'node:fs';
const S = JSON.parse(readFileSync('storyboards/scripts.json', 'utf8')) as any[];
const N = Number(process.argv[2] ?? 30);
const mmss = (x: number) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
const DROP = /abone ol|aşağıya yaz|Aşağıya yaz|ekran görüntüsünü alabilirsin|Ekrandaki videoda|tek kartta topladım|adımına geçiyoruz|geçiyoruz\.$|^Senin |^Sana da |^Peki /;
const clean = (s: string) => s.replace(/[<>]/g, '');
const out: string[] = [`# Hukuk Notu — YouTube açıklamaları (VID_001–${String(N).padStart(3, '0')})`, '', 'Her video: başlık · açıklama (tam yazılı rehber, kopyala-yapıştır) · etiketler. Zaman damgaları videodaki gerçek sürelerdir.', ''];
const report: string[] = [];
for (let i = 1; i <= N; i++) {
  const id = `VID_${String(i).padStart(3, '0')}`; const x = S.find((s) => s.id === id);
  const sb = JSON.parse(readFileSync(`videos/${id}/storyboard.json`, 'utf8'));
  const secs: { h: string | null; at: number; text: string }[] = [{ h: null, at: 0, text: '' }];
  for (const s of sb.shots) { if (s.chapter) secs.push({ h: s.chapter, at: s.startSec, text: '' }); secs[secs.length - 1].text += ' ' + s.narration; }
  let ch = secs.filter((s) => s.h);
  ch = ch.filter((c, k) => (k === 0 ? c.at >= 10 : c.at - ch[k - 1].at >= 10));
  const body = (t: string, skip: number) => {
    const sent = t.trim().replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/).slice(skip).filter((s) => !DROP.test(s));
    const lines: string[] = []; let buf: string[] = [];
    const flush = () => { if (buf.length) lines.push(buf.join(' ')); buf = []; };
    for (const s of sent) {
      const m = s.match(/^(.*?)(?:vereceğin|söyleyeceğin) net cevap şu:\s*(.*)$/);
      if (m) { flush(); lines.push(m[1].trim().replace(/[,;]?$/, ':')); lines.push(`✅ NET CEVABIN: ${m[2]}`); continue; }
      buf.push(s); if (buf.length >= 3) flush();
    }
    flush(); return lines.join('\n\n');
  };
  const sent = x.longTts.split(/(?<=[.!?])\s+/);
  const lead = sent.slice(0, 2).join(' ');
  const build = (withIntro: boolean) => clean([
    lead, '',
    '⏱ BÖLÜMLER', '0:00 Giriş', ...ch.map((c) => `${mmss(c.at)} ${c.h}`), '',
    '📘 YAZILI REHBER', '',
    ...(withIntro ? [body(secs[0].text, 2), ''] : []),
    ...secs.filter((s) => s.h).flatMap((c) => [`■ ${c.h!.toLocaleUpperCase('tr')}`, body(c.text, 1), '']),
    '📋 KONTROL KARTI', ...secs.filter((s) => s.h).map((c) => `☑️ ${c.h}`), '',
    '⚖️ Genel bilgilendirmedir, hukuki danışmanlık değildir. Ekranlar temsilî eğitim ekranıdır; kişisel veriler maskeli, tutarlar temsilîdir. Somut durumun için avukata ya da ilgili kuruma danış.', '',
    '🔔 Haklarını bilmek için Hukuk Notu’na abone ol.', '',
    x.longHashtags,
  ].join('\n').replace(/\n{3,}/g, '\n\n'));
  let d = build(true); if (d.length > 5000) d = build(false);
  report.push(`${id} ${d.length}`);
  out.push(`## ${id}`, '', `**Başlık:** ${x.longTitle}`, '', `**Açıklama** (${d.length}/5000 karakter):`, '', '```', d, '```', '', `**Etiketler:** ${x.longTags}`, '', '---', '');
}
writeFileSync('docs/YOUTUBE_ACIKLAMALAR.md', out.join('\n'));
console.log(report.join(' · '));
