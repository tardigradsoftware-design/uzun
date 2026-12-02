/** Kısa videolar (Shorts) için başlık · açıklama · hashtag · etiket listesi → docs/KISA_ACIKLAMALAR.md. Kullanım: npx tsx scripts/kisa-aciklama.ts 10 */
import { readFileSync, writeFileSync } from 'node:fs';
const S = JSON.parse(readFileSync('storyboards/scripts.json', 'utf8')) as any[];
const N = Number(process.argv[2] ?? 10);
const out = [`# Hukuk Notu — Kısa video (Shorts) metinleri (VID_001–${String(N).padStart(3, '0')})`, '', 'Her video: başlık · açıklama (kopyala-yapıştır) · etiketler.', ''];
for (let i = 1; i <= N; i++) {
  const id = `VID_${String(i).padStart(3, '0')}`; const x = S.find((s) => s.id === id); if (!x?.shortTts) continue;
  const kw = (x.shortTts.match(/Yorumlara\s+([^\s,]+)/) ?? [])[1] ?? 'REHBER';
  const first = x.shortTts.split(/(?<=[.!?])\s+/)[0];
  const desc = [
    first, '',
    `👇 Yorumlara "${kw}" yaz, adım adım rehberi (video + PDF) göndereyim.`, '',
    '📌 Detaylı anlatım kanaldaki uzun videoda.', '',
    '⚖️ Genel bilgilendirmedir, hukuki danışmanlık değildir. Tutarlar temsilîdir.', '',
    `${x.shortHashtags}`,
  ].join('\n').replace(/[<>]/g, '');
  out.push(`## ${id}`, '', `**Başlık:** ${x.shortTitle} #shorts`.replace(/ #shorts #shorts$/, ' #shorts'), '', `**Açıklama** (${desc.length} karakter):`, '', '```', desc, '```', '', `**Etiketler:** ${x.shortTags}`, '', '---', '');
}
writeFileSync('docs/KISA_ACIKLAMALAR.md', out.join('\n'));
console.log('ok');
