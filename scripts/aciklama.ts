/** Detaylı YouTube açıklamaları: docs/aciklamalar/<ID>.txt (elle yazılmış rehber: giriş, '---', gövde)
 *  + otomatik bölüm zaman damgaları + uyarı + abone + Excel hashtag'leri → docs/YOUTUBE_ACIKLAMALAR.md
 *  YouTube kuralları: ≤5000 karakter, '<' '>' yok, ilk bölüm 0:00, her bölüm ≥10 sn. */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const S = JSON.parse(readFileSync('storyboards/scripts.json', 'utf8')) as any[];
const N = Number(process.argv[2] ?? 30);
const toSec = (m: string) => { const [a, b] = m.split(':').map(Number); return a * 60 + b; };
const LINE = '━━━━━━━━━━━━━━━━━━';
const out = [`# Hukuk Notu — YouTube açıklamaları (VID_001–${String(N).padStart(3, '0')})`, '', 'Her video: başlık · açıklama (detaylı yazılı rehber, kopyala-yapıştır) · etiketler. Zaman damgaları videodaki gerçek sürelerdir.', ''];
const rep: string[] = [];
for (let i = 1; i <= N; i++) {
  const id = `VID_${String(i).padStart(3, '0')}`; const f = `docs/aciklamalar/${id}.txt`;
  if (!existsSync(f)) { rep.push(`${id} YOK`); continue; }
  const x = S.find((s) => s.id === id);
  const [lead, guide] = readFileSync(f, 'utf8').trim().split(/\n---\n/);
  let ch = readFileSync(`storyboards/${id}.chapters.txt`, 'utf8').trim().split('\n').filter((l) => !/ Kapanış$/.test(l));
  ch = ch.filter((l, k) => k === ch.length - 1 || toSec(ch[k + 1].split(' ')[0]) - toSec(l.split(' ')[0]) >= 10);
  const d = [lead.trim(), '', '⏱ BÖLÜMLER', ...ch, '', LINE, '📘 ADIM ADIM YAZILI REHBER', LINE, '', guide.trim(), '',
    '⚖️ Genel bilgilendirmedir, hukuki danışmanlık değildir. Ekranlar temsilî eğitim ekranıdır; kişisel veriler maskeli, tutarlar temsilîdir. Somut durumun için avukata ya da ilgili kuruma danış.', '',
    '🔔 Haklarını bilmek için Hukuk Notu’na abone ol.', '', x.longHashtags].join('\n').replace(/[<>]/g, '');
  if (d.length > 5000) rep.push(`${id} UZUN ${d.length}`); else rep.push(`${id} ${d.length}`);
  out.push(`## ${id}`, '', `**Başlık:** ${x.longTitle}`, '', `**Açıklama** (${d.length}/5000 karakter):`, '', '```', d, '```', '', `**Etiketler:** ${x.longTags}`, '', '---', '');
}
writeFileSync('docs/YOUTUBE_ACIKLAMALAR.md', out.join('\n'));
console.log(rep.join(' · '));
