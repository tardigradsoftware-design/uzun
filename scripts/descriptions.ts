/** YouTube açıklamaları: Excel başlık/etiket/hashtag + seslendirme girişi + bölüm zaman damgaları (hızlandırılmış ses üzerinden). */
import { readFileSync, writeFileSync } from 'node:fs';
const S = JSON.parse(readFileSync('storyboards/scripts.json', 'utf8')) as any[];
const n = Number(process.argv[2] ?? 30);
const out: string[] = ['# Hukuk Notu — YouTube açıklamaları (VID_001–' + String(n).padStart(3, '0') + ')', '', 'Her video: başlık · açıklama (kopyala-yapıştır) · etiketler. Zaman damgaları videodaki gerçek (hızlandırılmış) sürelerdir.', ''];
const toSec = (m: string) => { const [a, b] = m.split(':').map(Number); return a * 60 + b; };
for (let i = 1; i <= n; i++) {
  const id = `VID_${String(i).padStart(3, '0')}`; const x = S.find((s) => s.id === id);
  let ch = readFileSync(`storyboards/${id}.chapters.txt`, 'utf8').trim().split('\n').filter((l) => !/ Kapanış$/.test(l));
  // YouTube: her bölüm ≥10 sn
  ch = ch.filter((l, k) => k === ch.length - 1 || toSec(ch[k + 1].split(' ')[0]) - toSec(l.split(' ')[0]) >= 10);
  const sent = x.longTts.split(/(?<=[.!?])\s+/);
  const hook = sent.slice(0, 2).join(' ');
  const learn = ch.slice(1).map((l) => '✅ ' + l.replace(/^\S+\s/, ''));
  const desc = [
    hook, '',
    'Bu videoda adım adım:', ...learn, '',
    '⏱ Bölümler', ...ch, '',
    '⚖️ Bu video genel bilgilendirme amaçlıdır, hukuki danışmanlık değildir. Ekranlar temsilî eğitim ekranıdır; kişisel veriler maskelenmiş, tutarlar temsilîdir. Somut durumun için bir avukata ya da ilgili kuruma danış.', '',
    '🔔 Haklarını bilmek için Hukuk Notu’na abone ol, bildirimleri aç.', '',
    x.longHashtags,
  ].join('\n');
  out.push(`## ${id}`, '', `**Başlık:** ${x.longTitle}`, '', '**Açıklama:**', '', '```', desc, '```', '', `**Etiketler:** ${x.longTags}`, '', '---', '');
}
writeFileSync('docs/YOUTUBE_ACIKLAMALAR.md', out.join('\n'));
console.log('ok');
