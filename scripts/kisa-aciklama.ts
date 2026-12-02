/** Kısa videolar (Shorts) için başlık · açıklama · hashtag · etiket listesi → docs/KISA_ACIKLAMALAR.md. Kullanım: npx tsx scripts/kisa-aciklama.ts 10 */
import { readFileSync, writeFileSync } from 'node:fs';
const S = JSON.parse(readFileSync('storyboards/scripts.json', 'utf8')) as any[];
const N = Number(process.argv[2] ?? 10);
const out = [`# Hukuk Notu — Kısa video (Shorts) metinleri (VID_001–${String(N).padStart(3, '0')})`, '', 'Her video: başlık · açıklama (kopyala-yapıştır) · etiketler.', ''];
for (let i = 1; i <= N; i++) {
  const id = `VID_${String(i).padStart(3, '0')}`; const x = S.find((s) => s.id === id); if (!x?.shortTts) continue;
  const kw = (x.shortTts.match(/Yorumlara\s+([^\s,]+)/) ?? [])[1] ?? 'REHBER';
  const first = x.shortTts.split(/(?<=[.!?])\s+/)[0];
  // hashtag: YouTube 15'ten fazlasını yok sayar; konuya özel + kanal etiketleri, en fazla 12 (ilk 3'ü başlığın üstünde görünür)
  const hs = [...new Set([...String(x.shortHashtags).split(/\s+/), ...String(x.longHashtags).split(/\s+/), '#hukuk', '#hukuknotu', '#haklarınıbil', '#tüketicihakları', '#bilgi', '#shorts'].filter((h) => h.startsWith('#') && h.length > 2).map((h) => h.toLocaleLowerCase('tr')))].filter((h) => h !== '#rehber').slice(0, 12);
  const hashtags = (hs.includes('#shorts') ? hs : [...hs.slice(0, 11), '#shorts']).join(' ');
  // etiketler: kısa + uzun video etiketleri + kanal genel; YouTube sınırı 500 karakter
  const tagList: string[] = []; for (const tg of [...String(x.shortTags).split(','), ...String(x.longTags).split(','), 'hukuk notu', 'hukuki haklar', 'haklarını bil', 'hukuk rehberi', 'kısa hukuk bilgisi', 'shorts']) { const v = tg.trim(); if (v && !tagList.includes(v) && [...tagList, v].join(', ').length <= 480) tagList.push(v); }
  const desc = [
    first, '',
    `👇 Yorumlara "${kw}" yaz, adım adım rehberi (video + PDF) göndereyim.`, '',
    '📌 Detaylı anlatım kanaldaki uzun videoda.', '',
    '⚖️ Genel bilgilendirmedir, hukuki danışmanlık değildir. Tutarlar temsilîdir.', '',
    hashtags,
  ].join('\n').replace(/[<>]/g, '');
  out.push(`## ${id}`, '', `**Başlık:** ${x.shortTitle} #shorts`.replace(/ #shorts #shorts$/, ' #shorts'), '', `**Açıklama** (${desc.length} karakter):`, '', '```', desc, '```', '', `**Etiketler** (${tagList.join(', ').length}/500 karakter): ${tagList.join(', ')}`, '', '---', '');
}
writeFileSync('docs/KISA_ACIKLAMALAR.md', out.join('\n'));
console.log('ok');
