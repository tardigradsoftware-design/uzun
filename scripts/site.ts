/** Hukuk Notu web sitesi (statik): her video = yazılı rehber + YouTube gömme. Kaynak: scripts.json + videos/<ID>/storyboard.json. Çıktı: site/ */
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const S = JSON.parse(readFileSync('storyboards/scripts.json', 'utf8')) as any[];
const YT: Record<string, string> = existsSync('site-data/youtube.json') ? JSON.parse(readFileSync('site-data/youtube.json', 'utf8')) : {};
const N = Number(process.argv[2] ?? 30);
const OUT = 'site';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (s: string) => s.toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 9).join('-');
const mmss = (x: number) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
const DROP = /abone ol|aşağıya yaz|Aşağıya yaz|ekran görüntüsünü alabilirsin|Ekrandaki videoda|tek kartta topladım|adımına geçiyoruz|geçiyoruz\.$|^Senin |^Sana da |^Peki /;
const SITE = 'Hukuk Notu';

const page = (title: string, desc: string, body: string, depth: number) => `<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="icon" href="${'../'.repeat(depth)}logo.png"><link rel="stylesheet" href="${'../'.repeat(depth)}style.css"></head>
<body><header class="top"><a class="brand" href="${'../'.repeat(depth) || './'}"><img src="${'../'.repeat(depth)}logo.png" alt=""><span>HUKUK NOTU</span></a><nav><a href="${'../'.repeat(depth) || './'}">Rehberler</a></nav></header>
<main>${body}</main>
<footer><p><b>${SITE}</b> · Haklarını sade dille öğren.</p><p class="small">Bu sitedeki içerikler genel bilgilendirme amaçlıdır, hukuki danışmanlık değildir. Ekranlar temsilî eğitim ekranıdır; kişisel veriler maskelenmiş, tutarlar temsilîdir. Somut durumun için bir avukata ya da ilgili kuruma danış.</p></footer>
</body></html>`;

type G = { id: string; title: string; slug: string; lead: string; tags: string };
const guides: G[] = [];
for (let i = 1; i <= N; i++) {
  const id = `VID_${String(i).padStart(3, '0')}`; const x = S.find((s) => s.id === id);
  if (!existsSync(`videos/${id}/storyboard.json`) || !YT[id]) continue; // yalnızca YouTube'da yayınlanan videoların rehberi
  guides.push({ id, title: x.longTitle, slug: slug(x.longTitle), lead: x.longTts.split(/(?<=[.!?])\s+/).slice(0, 2).join(' '), tags: x.longHashtags });
}
mkdirSync(`${OUT}/rehber`, { recursive: true });
copyFileSync('assets/mascot/reference.png', `${OUT}/logo.png`);
copyFileSync('scripts/site.css', `${OUT}/style.css`);

guides.forEach((g, k) => {
  const sb = JSON.parse(readFileSync(`videos/${g.id}/storyboard.json`, 'utf8'));
  const x = S.find((s) => s.id === g.id);
  // bölümler: chapter'lı çekimden bir sonrakine kadar; giriş = ilk chapter'a kadar
  const secs: { h: string | null; at: number; text: string }[] = [{ h: null, at: 0, text: '' }];
  for (const s of sb.shots) { if (s.chapter) secs.push({ h: s.chapter, at: s.startSec, text: '' }); secs[secs.length - 1].text += ' ' + s.narration; }
  const para = (t: string, first: boolean) => {
    let sent = t.trim().replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/).filter((s) => !DROP.test(s));
    sent = sent.slice(first ? 2 : 1); // girişte lead (ilk 2 cümle) / bölümde başlığı tekrar eden cümle atlanır
    const html: string[] = []; let buf: string[] = [];
    const flush = () => { if (buf.length) html.push(`<p>${esc(buf.join(' '))}</p>`); buf = []; };
    for (const s of sent) {
      const m = s.match(/^(.*?)(?:vereceğin|söyleyeceğin) net cevap şu:\s*(.*)$/);
      if (m) { flush(); html.push(`<p>${esc(m[1].trim().replace(/[,;]?$/, ':'))}</p><div class="answer"><span>NET CEVABIN</span><p>${esc(m[2])}</p></div>`); continue; }
      buf.push(s); if (buf.length >= 3) flush();
    }
    flush(); return html.join('\n');
  };
  const chapters = secs.filter((s) => s.h);
  const yt = YT[g.id];
  const video = yt ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${esc(yt)}" title="${esc(g.title)}" allowfullscreen loading="lazy"></iframe></div>`
    : `<div class="video soon"><img src="../../logo.png" alt=""><p>Video çok yakında bu alanda.</p></div>`;
  const next = guides[k + 1] ?? guides[0];
  const body = `<article>
<p class="kicker">${esc(x.longHashtags.split(' ')[0].replace('#', '').toLocaleUpperCase('tr'))} · REHBER</p>
<h1>${esc(g.title)}</h1>
<p class="lead">${esc(g.lead)}</p>
${video}
<nav class="toc"><b>Bu rehberde</b><ol>${chapters.map((c, j) => `<li><a href="#b${j + 1}">${esc(c.h!)}</a><span>${mmss(c.at)}</span></li>`).join('')}</ol></nav>
${para(secs[0].text, true)}
${chapters.map((c, j) => `<h2 id="b${j + 1}">${esc(c.h!)}</h2>\n${para(c.text, false)}`).join('\n')}
<div class="card"><b>HUKUK NOTU · KONTROL KARTI</b><ul>${chapters.map((c) => `<li>${esc(c.h!)}</li>`).join('')}</ul></div>
<a class="next" href="../${next.slug}/"><span>SIRADAKİ REHBER</span>${esc(next.title)}</a>
<p class="tags">${esc(g.tags)}</p>
</article>`;
  mkdirSync(`${OUT}/rehber/${g.slug}`, { recursive: true });
  writeFileSync(`${OUT}/rehber/${g.slug}/index.html`, page(`${g.title} | ${SITE}`, g.lead, body, 2));
});
const empty = guides.length ? '' : '<p class="lead">İlk rehberler çok yakında burada.</p>';
const index = `<section class="hero"><img src="logo.png" alt=""><div><h1>Haklarını sade dille öğren.</h1><p>e-Devlet, icra, kira, tüketici ve iş hukuku için adım adım rehberler — her rehberin videosu da yanında.</p></div></section>
${empty}<ul class="grid">${guides.map((g) => `<li><a href="rehber/${g.slug}/"><b>${esc(g.title)}</b><span>${esc(g.lead.slice(0, 140))}…</span></a></li>`).join('')}</ul>`;
writeFileSync(`${OUT}/index.html`, page(`${SITE} — Hukuki haklar rehberi`, 'e-Devlet, icra, kira, tüketici ve iş hukuku için adım adım rehberler.', index, 0));
const link = `<section class="hero"><img src="../logo.png" alt=""><div><h1>Rehberini bul</h1><p>Videoda söylenen rehber numarasını yaz ya da listeden seç.</p></div></section>
<input id="q" class="search" type="search" inputmode="search" placeholder="Rehber no ya da konu (ör. 026, icra, kira)" aria-label="Rehber ara">
${empty}<ul class="grid" id="list">${[...guides].reverse().map((g) => `<li data-k="${esc((g.id.slice(4) + ' ' + g.title).toLocaleLowerCase('tr'))}"><a href="../rehber/${g.slug}/"><b><span class="no">${g.id.slice(4)}</span> ${esc(g.title)}</b></a></li>`).join('')}</ul>
<script>{const q=document.getElementById('q'),li=[...document.querySelectorAll('#list li')];q.addEventListener('input',()=>{const v=q.value.toLocaleLowerCase('tr').trim();for(const l of li)l.hidden=!!v&&!l.dataset.k.includes(v)})}</script>`;
mkdirSync(`${OUT}/link`, { recursive: true });
writeFileSync(`${OUT}/link/index.html`, page(`Rehberini bul | ${SITE}`, 'Hukuk Notu videolarındaki tüm yazılı rehberler.', link, 1));
console.log(`${guides.length} rehber → ${OUT}/`);
