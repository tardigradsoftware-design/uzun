/**
 * Otomatik storyboard üretici: seslendirme metnindeki kalıplardan (adım bağlaçları, "arama çubuğuna X yaz",
 * "derse vereceğin net cevap şu:", "aşağıya yaz", "abone ol", "Süreç takvimi", kapanış köprüsü) sahne tiplerini çıkarır.
 * Görseller yalnızca metinde söyleneni gösterir. Tüm çapalar metindeki kelimelerden seçilir ve doğrulanır.
 *   npx tsx scripts/auto-board.ts VID_021 VID_022 ...
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { findPhrase, normTok, type Word } from '../src/sync/timeline';
import { rng } from '../src/core/random';

const ROOT = join(__dirname, '..');
const recs = JSON.parse(readFileSync(join(ROOT, 'storyboards', 'scripts.json'), 'utf8')) as any[];
type W = Word & { i: number };
type Sent = { w0: number; w1: number; text: string };
type Scene = { id: string; from: string; title: string; type: string; props: any; w0: number };

const clean = (s: string) => s.replace(/^[“"'(]+|[”"'),.;:!?…]+$/g, '');
const cap = (s: string) => (/^e-/.test(s) ? s : s.charAt(0).toLocaleUpperCase('tr-TR') + s.slice(1));
const trunc = (s: string, n: number) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n) > 10 ? s.lastIndexOf(' ', n) : n) + '…');

const STEP_RE = /^(İlk hamle|İlk kural|İlk adım|İlk iş|Öncelikle|Önce|Bunun yanında|Hemen ardından|Ardından|Sıradaki hamle|Sıradaki adım|Gelelim asıl kısma|Atlamaman gereken detay|Bir diğer önemli nokta|Bir diğer kritik nokta|Son olarak|Son aşamada|Son hamle|Son adım|Son kural|İkinci[^,]{0,25}|Üçüncü[^,]{0,25}|Dördüncü[^,]{0,25}|Beşinci[^,]{0,25}|Kritik[^,]{0,25}|Can alıcı[^,]{0,25}|En önemli[^,]{0,25}|Diğer[^,]{0,25}|Bir sonraki[^,]{0,25}|Devamında|Sonrasında|Daha sonra|Sonra),\s+/;
const ICONS: Array<[RegExp, string]> = [[/e-devlet|giriş|şifre/i, 'lock'], [/sorgula|tara|kontrol|bul|ara/i, 'search'], [/banka|kart|kredi|iban|hesab/i, 'card'], [/mahkeme|dava|savcı|arabulucu|icra|itiraz|şikayet|hakem/i, 'gavel'], [/süre|gün|takvim|zamanaşımı/i, 'clock'], [/noter|dilekçe|ihtar|belge|tutanak|yazılı|sözleşme/i, 'doc'], [/sağlık|hastane|e-nabız|ilaç|tedavi/i, 'hospital'], [/kira|ev|konut|tapu|apartman|site/i, 'home'], [/araç|trafik|kaza|otopark/i, 'car'], [/telefon|sms|hat|whatsapp/i, 'phone'], [/para|ücret|bedel|iade|tazminat|maaş/i, 'refund'], [/kilit|güvenlik|koru/i, 'shield']];
const iconFor = (s: string, d = 'check') => (ICONS.find(([r]) => r.test(s))?.[1] ?? d);
const INST = ['Cumhuriyet Başsavcılığı', 'Arabuluculuk Bürosu', 'Tüketici Hakem Heyeti', 'iş mahkemesi', 'İş Mahkemesi', 'Sulh Hukuk Mahkemesi', 'Sigorta Tahkim Komisyonu', 'BDDK', 'KVKK', 'CİMER', 'SGK', 'İŞKUR', 'EPDK', 'BTK', 'Baro', 'noter', 'Noter', 'icra', 'SABİM', 'ALO 170', 'Kamu Denetçiliği', 'TÜBİS', 'savcılığa', 'Savcılığa', 'UYAP', 'Hakem Heyeti', 'e-Devlet'];
const PALETTE: Array<[string, string]> = [['#DC2626', '#2563EB'], ['#7C3AED', '#F59E0B'], ['#0EA5E9', '#F43F5E'], ['#16A34A', '#2563EB'], ['#EA580C', '#0891B2'], ['#DB2777', '#4F46E5'], ['#0D9488', '#E11D48'], ['#CA8A04', '#7C3AED']];
const COMMENTS = ['Bunu hiç bilmiyordum, hemen kontrol ediyorum.', 'Geçen yıl yaşadım, keşke önce izleseydim.', 'Aileme de gönderdim, çok işe yaradı.', 'Ben de başvurdum, sonucu buraya yazacağım.', 'Kaydettim, lazım olacak.'];
const EMOJI: Array<[RegExp, string]> = [[/kira|ev sahib|depozito|aidat|tahliye/i, '🏠'], [/kart|banka|kredi|iban/i, '💳'], [/sgk|işçi|tazminat|maaş|işveren|izin|mesai/i, '💼'], [/araç|trafik|kaza|hgs|otopark|araba/i, '🚗'], [/hastane|sağlık|e-nabız|ilaç/i, '🏥'], [/uçak|uçuş|bagaj/i, '✈️'], [/telefon|whatsapp|instagram|sms/i, '📱'], [/kargo|sipariş|alışveriş|iade/i, '📦'], [/e-devlet|kilit|güvenlik/i, '🔒']];

function build(id: string) {
  const rec = recs.find((r) => r.id === id); if (!rec) throw new Error('kayıt yok ' + id);
  const text: string = rec.longTts; const R = rng(id + 'auto');
  const words: W[] = text.split(/\s+/).filter(Boolean).map((t, i) => ({ text: t, start: 0, end: 0, i }));
  const N = words.length;
  // ── cümleler
  const sents: Sent[] = []; let s0 = 0;
  words.forEach((w, i) => { const nx = words[i + 1]; if (/[.?!]$/.test(w.text) && (!nx || /^[A-ZÇĞİÖŞÜ“"]/.test(nx.text))) { sents.push({ w0: s0, w1: i, text: words.slice(s0, i + 1).map((x) => x.text).join(' ') }); s0 = i + 1; } });
  if (s0 < N) sents.push({ w0: s0, w1: N - 1, text: words.slice(s0).map((x) => x.text).join(' ') });
  const wt = (a: number, b: number) => words.slice(a, b + 1).map((x) => clean(x.text)).join(' ');
  // ── çapa yardımcıları
  const anchorAt = (i: number, from: number, to: number, min = 2) => { for (let n = min; n <= 7; n++) { const p = wt(i, Math.min(i + n - 1, N - 1)); if (findPhrase(words, p, from, to + 1) === i) return p; } return wt(i, Math.min(i + 6, N - 1)); };
  const findIn = (re: RegExp, a: number, b: number) => { for (let i = a; i <= b; i++) if (re.test(normTok(words[i].text))) return i; return -1; };
  // ── adım cümleleri
  const stepIdx: number[] = []; sents.forEach((s, k) => { const ws = s.text.split(' '); const c = ws.findIndex((x) => /,$/.test(x)); if (k >= 1 && ((STEP_RE.test(s.text) && ws.length <= 26) || (c >= 0 && c <= 3 && ws.length <= 16 && /(m[ae]k|planı|dava|sırası|hakkı|kuralı)[.?!]$/i.test(s.text)))) stepIdx.push(k); });
  const steps = stepIdx.map((k) => { const raw = sents[k].text; const ws = raw.split(' '); const c = ws.findIndex((x) => /,$/.test(x)); const t = (STEP_RE.test(raw) ? raw.replace(STEP_RE, '') : c >= 0 && c <= 3 ? ws.slice(c + 1).join(' ') : raw).replace(/[.?!…]+$/, ''); return cap(t); });
  const hookSents = sents.slice(0, stepIdx[0] ?? 2);
  const hookLast = hookSents[hookSents.length - 1].w1;
  const scenes: Scene[] = []; let sid = 0;
  const lastW0 = () => (scenes.length ? scenes[scenes.length - 1].w0 : -1);
  const add = (w0: number, title: string, type: string, props: any) => { if (w0 <= lastW0()) return false; scenes.push({ id: `S${String(++sid).padStart(2, '0')}`, from: '', title, type, props, w0 }); return true; };
  const accent = PALETTE[Math.floor(R() * PALETTE.length)];
  // ── HOOK: 1. cümle Montage, sonrakiler Hook
  const h0 = hookSents[0];
  const hot = (a: number, b: number) => { const ix: number[] = []; for (let i = a; i <= b; i++) if (/\d/.test(words[i].text) || /^(tek|hiç|asla|binlerce|milyon|kaybed|yak|ceza|borç|suç|kesil|bedava|ücretsiz|zorunda)/i.test(normTok(words[i].text))) ix.push(i); return ix; };
  const rv = (() => { const ix = hot(h0.w0 + 3, h0.w1); const i = ix.length ? ix[ix.length - 1] : Math.max(h0.w0 + 3, h0.w1 - 2); return Math.min(i, h0.w1 - 1); })();
  add(h0.w0, 'Cold open', 'Montage', { mode: 'alarm', beats: hot(h0.w0, rv - 1).filter((i, j, a) => a.findIndex((x) => normTok(words[x].text) === normTok(words[i].text)) === j).slice(0, 3).map((i) => ({ text: clean(words[i].text), at: anchorAt(i, h0.w0, h0.w1, 1), color: '#F87171' })),
    reveal: { text: wt(rv, Math.min(rv + 1, h0.w1)).toLocaleUpperCase('tr-TR'), at: anchorAt(rv, h0.w0, h0.w1), color: '#FDE68A' }, items: [] });
  const hookModes = ['split', 'countdown', 'stack', 'reveal'];
  hookSents.slice(1).forEach((s, k) => {
    const mode = hookModes[Math.floor(R() * hookModes.length)];
    const ix = hot(s.w0, s.w1); const half = Math.floor((s.w0 + s.w1) / 2);
    const beats = [{ text: trunc(wt(s.w0, Math.min(s.w0 + 5, s.w1)), 34), at: anchorAt(s.w0, s.w0, s.w1) }, { text: trunc(wt(half, Math.min(half + 5, s.w1)), 34), at: anchorAt(half, s.w0, s.w1), color: '#FDE68A' }];
    const ri = ix.length ? ix[0] : s.w1 - 2;
    const props: any = { mode: mode === 'countdown' && !ix.some((i) => /^\d+$/.test(clean(words[i].text))) ? 'stack' : mode, riser: false, beats, reveal: { text: trunc(wt(ri, Math.min(ri + 2, s.w1)), 22).toLocaleUpperCase('tr-TR'), at: anchorAt(ri, s.w0, s.w1), color: '#FDE68A' } };
    if (props.mode === 'countdown') { const ni = ix.find((i) => /^\d+$/.test(clean(words[i].text)))!; const v = Number(clean(words[ni].text)); props.count = { from: 0, to: v, at: anchorAt(ni, s.w0, s.w1, 1), until: anchorAt(Math.min(ni + 1, s.w1), s.w0, s.w1, 1), suffix: ' ' + clean(words[ni + 1]?.text ?? '') }; props.reveal = { text: `${v} ${clean(words[ni + 1]?.text ?? '')}`.toLocaleUpperCase('tr-TR'), at: anchorAt(Math.min(ni + 1, s.w1), s.w0, s.w1), color: '#FDE68A' }; }
    if (props.mode === 'split') { const c = s.text.indexOf(';') > 0 ? s.text.slice(0, s.text.indexOf(';')).split(' ').length : Math.floor((s.w1 - s.w0) / 2); const m = Math.min(s.w0 + c, s.w1 - 1);
      props.items = [{ icon: 'alert', label: trunc(wt(s.w0, Math.min(s.w0 + 3, s.w1)), 26), sub: trunc(wt(s.w0 + 4, Math.min(s.w0 + 9, m)), 40), at: anchorAt(s.w0, s.w0, s.w1), color: '#F87171' }, { icon: 'shield', label: trunc(wt(m, Math.min(m + 3, s.w1)), 26), sub: trunc(wt(m + 4, Math.min(m + 9, s.w1)), 40), at: anchorAt(m, s.w0, s.w1), color: '#4ADE80' }]; }
    if (props.mode === 'stack') props.items = [s.w0 + 2, half, Math.max(half + 1, s.w1 - 4)].filter((i, j, a) => i <= s.w1 && a.indexOf(i) === j).map((i, j) => ({ icon: ['alert', 'clock', 'x'][j], label: trunc(wt(i, Math.min(i + 3, s.w1)), 28), at: anchorAt(i, s.w0, s.w1), color: j === 2 ? '#F87171' : undefined }));
    add(s.w0, k ? 'Hook 3' : 'Kanca', 'Hook', props);
  });
  // ── GÖVDE
  let stepN = 0; const variants = ['orb', 'giant', 'poster'];
  let qDone = false; const bodyFrom = hookSents.length;
  for (let k = bodyFrom; k < sents.length; k++) {
    const s = sents[k]; const T = s.text; const lc = T.toLocaleLowerCase('tr-TR'); const A = (i: number, min = 2) => anchorAt(i, s.w0, s.w1, min);
    const nxt = sents[k + 1];
    if (stepIdx.includes(k)) { const n = ++stepN; add(s.w0, `ADIM ${n}`, 'Step', { n, total: steps.length, title: trunc(steps[n - 1], 52), icon: iconFor(steps[n - 1]), variant: variants[Math.floor(R() * 3)] }); continue; }
    // kapanış köprüsü: son iki cümle
    if (k >= sents.length - 2 && /(öğrendin|artık biliyorsun|kurtuldun|bıraktın|kilitledin|bitirdin|korudun|ekrandaki videoda|bu videoda)/i.test(T)) {
      add(s.w0, 'Sıradaki video', 'NextVideo', { id: rec.endScreenId || undefined, at: anchorAt(findIn(/^ekrandaki|^videoda/, s.w0, N - 1) >= 0 ? findIn(/^ekrandaki|^videoda/, s.w0, N - 1) : s.w1 - 2, s.w0, N - 1), recap: trunc(cap(wt(s.w0, Math.min(s.w0 + 5, s.w1))), 40) }); break; }
    let m: RegExpMatchArray | null;
    if ((m = T.match(/arama (?:çubuğuna|kutusuna|alanına) (.+?) (?:yaz|yazıp|yazarak)\b/i))) {
      const q = clean(m[1]); const qi = findIn(new RegExp('^' + normTok(q.split(' ')[0])), s.w0, s.w1); const yi = findIn(/^yaz/, qi, s.w1);
      const tk = (nxt && /(tıkla|seç|aç)/i.test(nxt.text) && !stepIdx.includes(k + 1)) ? nxt : s; const ci = findIn(/^(tıkla|seç|aç|bas|gir)/, Math.max(yi + 1, tk.w0), tk.w1);
      const rm = (tk.text.match(/(?:sonuçlardan|listeden|ekranda)\s+(.+?)\s+(?:hizmetine|seçeneğine|ekranına|hizmetini|ekranını)/i));
      const portal = /e-nabız/i.test(T) ? 'enabiz' : /web tapu/i.test(T) ? 'tapu' : 'edevlet';
      add(s.w0, 'Arama', 'Search', { portal, query: trunc(q, 60), type: anchorAt(qi, s.w0, s.w1, 1), typeEnd: yi >= 0 ? anchorAt(yi, qi, s.w1, 1) : undefined, results: [{ title: trunc(rm ? clean(rm[1]) : q, 70), org: (T.match(/([A-ZÇĞİÖŞÜ][\wçğıöşü]+(?: [A-ZÇĞİÖŞÜ][\wçğıöşü]+)*) (?:Kurumu|Bakanlığı|Müdürlüğü|Başkanlığı)/) ?? [''])[0] || undefined }],
        resultsAt: yi >= 0 && yi < s.w1 ? anchorAt(Math.min(yi + 1, s.w1), s.w0, tk.w1) : undefined, click: ci >= 0 ? anchorAt(ci, s.w0, tk.w1, 1) : undefined });
      if (tk !== s) k++; continue;
    }
    if (/derse vereceğin (net )?cevap/i.test(T)) {
      const si = findIn(/^sana$/, s.w0, s.w1); const di = findIn(/^derse$/, s.w0, s.w1); const ci = findIn(/şu$/, di, s.w1) + 1;
      const who = cap(wt(s.w0, Math.max(s.w0, si - 1)).replace(/^(Eğer|Peki)\s+/i, ''));
      add(s.w0, 'Hazır cevap', 'Sms', { title: who.length < 30 ? who : 'Karşı taraf', messages: [{ from: trunc(who, 24), text: trunc(cap(wt(si + 1, di - 1)), 120), at: A(si + 1), scam: true }, { from: 'Sen', text: trunc(cap(wt(ci, s.w1)), 150), at: A(ci) }], verdict: { text: 'Bu cümleyi aynen kullan', at: A(Math.min(ci + 3, s.w1)), tone: 'ok' } });
      continue;
    }
    if (/aşağıya yaz|yorumlara yaz/i.test(T) || (/\?$/.test(T) && nxt && /aşağıya yaz|yorumlara yaz/i.test(nxt.text))) {
      if (qDone) continue; qDone = true; const qs = /\?$/.test(T) ? T : T.split('?')[0] + '?'; const ai = findIn(/^aşağıya|^yorumlara/, s.w0, (nxt ?? s).w1);
      add(s.w0, 'Yorum', 'Question', { question: trunc(qs.replace(/^(Sen|Senin)\s/, (x) => x), 110), comment: COMMENTS[Math.floor(R() * COMMENTS.length)], at: A(s.w0), commentAt: anchorAt(ai >= 0 ? ai : s.w1 - 1, s.w0, (nxt ?? s).w1, 1) });
      if (nxt && /aşağıya yaz|yorumlara yaz/i.test(nxt.text) && !/aşağıya yaz|yorumlara yaz/i.test(T)) k++; continue;
    }
    if (/tek kartta|özet kart|kontrol kart/i.test(T)) {
      const end = nxt && /ekran görüntüsünü/i.test(nxt.text) ? nxt.w1 : s.w1; const span = end - s.w0;
      add(s.w0, 'Özet kart', 'Checklist', { title: 'Özet kontrol kartı', at: anchorAt(s.w0, s.w0, end), items: steps.slice(0, 5).map((st, j) => ({ text: trunc(st, 48), at: anchorAt(s.w0 + Math.floor(((j + 1) * span) / (Math.min(5, steps.length) + 1)), s.w0, end) })) });
      if (end !== s.w1) k++; continue;
    }
    if (/abone ol/i.test(T)) { const ai = findIn(/^abone$/, s.w0, s.w1); add(s.w0, 'Abone', 'Cta', { text: trunc(cap(T.replace(/\s*(için )?(şimdi )?abone ol(mayı unutma)?\.?$/i, '').replace(/için$/, '')), 70), at: anchorAt(ai, s.w0, s.w1) }); continue; }
    if (/^(Süreç|İşlem) takvimi|^Takvim/i.test(T)) {
      const parts: number[] = []; for (let i = s.w0; i <= s.w1; i++) if (/^\d/.test(words[i].text) && /(gün|ay|yıl|saat|hafta|iş)/i.test(words[i + 1]?.text ?? '')) parts.push(i);
      const pts = (parts.length ? parts : [s.w0 + 3, Math.floor((s.w0 + s.w1) / 2), s.w1 - 3]).slice(0, 4).map((i, j) => ({ label: trunc(wt(i, Math.min(i + 2, s.w1)), 22), sub: trunc(wt(Math.min(i + 3, s.w1), Math.min(i + 7, s.w1)), 34), at: A(i, 1), tone: j === 2 ? 'ok' : undefined }));
      add(s.w0, 'Takvim', 'Timeline', { title: trunc(T.split(':')[0], 40), points: pts }); continue;
    }
    if (/^Peki\b/.test(T) && /\?$/.test(T)) { add(s.w0, 'Soru', 'Statement', { kicker: 'Peki ya…', lines: [{ text: trunc(T.replace(/^Peki\s+/, ''), 90), at: A(s.w0 + 1), size: 64 }], icon: 'question' }); continue; }
    if (/^Şimdi\b.*geçiyoruz/i.test(T)) { const mi = Math.floor((s.w0 + s.w1) / 2); add(s.w0, 'Geçiş', 'Poster', { kicker: 'Sıradaki', beats: [{ text: trunc(wt(s.w0 + 1, Math.min(s.w0 + 3, s.w1)), 18), at: A(s.w0 + 1) }, { text: trunc(wt(mi, Math.min(mi + 2, s.w1)), 18), at: A(mi), serif: trunc(wt(mi + 3, s.w1), 40) }] }); continue; }
    if (/(oysa|ama aslında|halbuki)/i.test(T) && /(çoğu kişi|birçok kişi|insanlar|sanıyor|düşünüyor|zannediyor)/i.test(T)) {
      const oi = findIn(/^(oysa|halbuki|aslında)$/, s.w0, s.w1); if (oi > s.w0) { add(s.w0, 'Yanılgı', 'Compare', { wrong: { title: 'Yanılgı', items: [trunc(wt(s.w0, oi - 1), 80)], at: A(s.w0) }, right: { title: 'Gerçek', items: [trunc(cap(wt(oi + 1, s.w1)), 90)], at: A(oi, 1) } }); continue; }
    }
    const inst = INST.filter((x) => T.includes(x));
    if (inst.length >= 2) { add(s.w0, 'Resmi yol', 'Flow', { title: trunc(steps[stepN - 1] ?? 'Resmi yol', 46), nodes: inst.slice(0, 4).map((x) => { const i = findIn(new RegExp('^' + normTok(x.split(' ')[0])), s.w0, s.w1); return { icon: iconFor(x, 'building'), title: x, at: A(i >= 0 ? i : s.w0, x.includes(' ') ? 2 : 1) }; }) }); continue; }
    if ((m = T.match(/(\d+(?:[.,]\d+)?)\s*(iş günü|gün|ay|yıl|saat|hafta|%|yüzde|lira|TL|kat)/i))) {
      const nums: number[] = []; for (let i = s.w0; i <= s.w1 && nums.length < 3; i++) if (/^\d+([.,]\d+)?%?[,.;:]?$/.test(words[i].text) && /^(iş|gün|ay|yıl|saat|hafta|lira|tl|kat|yüzde)/i.test(normTok(words[i + 1]?.text ?? '')) && !/^kod$/i.test(normTok(words[i - 1]?.text ?? ''))) nums.push(i);
      if (nums.length) { add(s.w0, 'Sayılar', 'Stats', { title: trunc(steps[stepN - 1] ?? T, 50), stats: nums.map((i) => { const v = Number(clean(words[i].text).replace(',', '.').replace('%', '')); const two = /^iş$/i.test(clean(words[i + 1]?.text ?? '')); return { value: v, decimals: v % 1 ? 1 : 0, suffix: ' ' + (two ? wt(i + 1, i + 2) : clean(words[i + 1]?.text ?? '')), label: trunc(wt(i + (two ? 3 : 2), Math.min(i + 7, s.w1)), 30), at: A(i, 1), icon: iconFor(wt(i, Math.min(i + 6, s.w1)), 'clock') }; }) }); continue; }
    }
    if ((m = T.match(/((?:[A-ZÇĞİÖŞÜ][^\s,]*\s){0,3}[A-ZÇĞİÖŞÜ][^\s,]*)\s+(butonuna|sekmesine|seçeneğine|menüsüne|menüsünden|kutusunu|bölümünden)/))) {
      const lab = clean(m[1]); const li = findIn(new RegExp('^' + normTok(lab.split(' ')[0])), s.w0, s.w1);
      const pi = /e-nabız/i.test(T) ? 'enabiz' : /web tapu/i.test(T) ? 'tapu' : /mobil bankacılık|internet şube|bankanın/i.test(T) ? 'banka' : 'edevlet';
      add(s.w0, 'Panel', 'Form', { portal: pi, title: trunc(steps[stepN - 1] ?? 'İşlem', 46), fields: [{ label: 'İşlem', value: trunc(cap(wt(s.w0, Math.min(s.w0 + 6, s.w1))), 54), at: A(s.w0) }], submit: { label: trunc(lab, 30), at: anchorAt(li >= 0 ? li : s.w1 - 1, s.w0, s.w1) }, success: { title: 'İşlem kaydedildi', sub: 'Temsili eğitim ekranı' } });
      continue;
    }
    if (/(noter|ihtarname|dilekçe|e-posta|yazılı)/i.test(T) && s.w1 - s.w0 > 10) { const hi = findIn(/^(noter|ihtarname|dilekçe|eposta|yazılı)/, s.w0, s.w1); add(s.w0, 'Belge', 'Doc', { title: /noter|ihtarname/i.test(T) ? 'İhtarname (temsili)' : /dilekçe/i.test(T) ? 'Dilekçe (temsili)' : 'Yazılı talep (temsili)', subtitle: trunc(steps[stepN - 1] ?? '', 50), body: trunc(T, 260), highlight: A(hi >= 0 ? hi : s.w0), stamp: { text: 'KAYIT ALTINDA', at: A(Math.max(s.w0, s.w1 - 2)) }, at: A(s.w0) }); continue; }
    if (/(asla|kesinlikle|dikkat|tuzak|en sık yapılan hata|hata|yakarsın|kaybedersin)/i.test(T)) { const hi = findIn(/^(asla|kesinlikle|dikkat|tuzak|hata|yakar|kaybed)/, s.w0, s.w1); add(s.w0, 'Uyarı', 'Warn', { big: R() < 0.5 ? 'DİKKAT' : 'TUZAK', title: trunc(T.split(/[;:]/)[0], 90), body: T.includes(';') ? trunc(T.split(';').slice(1).join(';').trim(), 110) : undefined, at: A(hi >= 0 ? hi : s.w0, 1) }); continue; }
    const commas = T.split(/,\s+|\s+veya\s+|\s+ve\s+/); if (commas.length >= 4 && s.w1 - s.w0 > 14) {
      const picks = [0.15, 0.45, 0.75].map((f) => s.w0 + Math.floor(f * (s.w1 - s.w0)));
      add(s.w0, 'Kartlar', 'Cards', { title: trunc(steps[stepN - 1] ?? '', 50), cards: picks.map((i) => ({ icon: iconFor(wt(i, i + 4)), title: trunc(cap(wt(i, Math.min(i + 2, s.w1))), 24), sub: trunc(wt(i + 3, Math.min(i + 7, s.w1)), 40), at: A(i) })) }); continue; }
    if (s.w1 - s.w0 < 6) continue; // kısa cümle önceki sahneye kalır
    const mi = Math.floor((s.w0 + s.w1) / 2); const hi = hot(s.w0, s.w1);
    add(s.w0, 'Vurgu', 'Statement', { kicker: trunc(steps[stepN - 1] ?? '', 40) || undefined, lines: [{ text: trunc(wt(s.w0, mi - 1), 70), at: A(s.w0), size: 58 }, { text: trunc(wt(mi, s.w1), 70), at: A(mi), size: 50, mark: hi.length ? [clean(words[hi[0]].text)] : undefined }], icon: iconFor(T, 'arrow') });
  }
  // ── from çapaları (sıralı benzersiz)
  let cur = 0; for (const sc of scenes) { let p = ''; for (let n = 2; n <= 8; n++) { p = wt(sc.w0, Math.min(sc.w0 + n - 1, N - 1)); if (findPhrase(words, p, cur) === sc.w0) break; } sc.from = p; cur = sc.w0 + 1; }
  // hookEnd
  let hookEnd = ''; for (let n = 1; n <= 8; n++) { hookEnd = wt(hookLast - n + 1, hookLast); if (findPhrase(words, hookEnd) === hookLast - n + 1) break; }
  const peki = sents.find((s) => /^Peki\b/.test(s.text) && /\?$/.test(s.text));
  const lastStep = stepIdx.length ? sents[stepIdx[stepIdx.length - 1]] : undefined;
  const h1 = hookSents[1] ?? hookSents[0];
  const short: string = rec.shortTitle || rec.longTitle; const tw = short.replace(/[!?.]/g, '').split(/\s+/);
  const lines = [{ text: tw.slice(0, 2).join(' ').toLocaleUpperCase('tr-TR') }, { text: tw.slice(2, 4).join(' ').toLocaleUpperCase('tr-TR'), color: '#F87171' }, { text: tw.slice(4, 6).join(' ').toLocaleUpperCase('tr-TR') }].filter((l) => l.text);
  const meta = { id, title: rec.longTitle, category: trunc(rec.longTitle.split('?')[0], 50), steps: steps.map((x) => trunc(x, 28)), speed: { hookEnd, hook: 1.3, body: 1.1 }, accent: { a: accent[0], b: accent[1] }, theme: R() < 0.3 ? 'light' : 'dark',
    teaser: peki && lastStep ? { text: trunc(peki.text, 60), from: anchorAt(h1.w0, 0, N - 1), unlock: anchorAt(lastStep.w0, 0, N - 1) } : undefined,
    thumb: { kicker: (rec.longTitle.match(/e-Devlet|SGK|BDDK|KVKK|UYAP|e-Nabız|İŞKUR|Tapu/i)?.[0] ?? 'HAKKIN').toLocaleUpperCase('tr-TR'), lines, big: EMOJI.find(([r]) => r.test(rec.longTitle))?.[1] ?? '⚖️', badge: (rec.longTitle.match(/\d+\s*(Gün|Yıl|Ay|Saat)/i)?.[0] ?? 'ADIM ADIM').toLocaleUpperCase('tr-TR') } };
  // teaser.from mutlaka teaser.unlock'tan önce olmalı
  const board = scenes.map(({ w0, ...b }) => b);
  const strip = (o: any): any => JSON.parse(JSON.stringify(o));
  const dir = join(ROOT, 'src', 'compositions', id); mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'storyboard.ts'), `/** ${id} · otomatik kurgu (scripts/auto-board.ts) — zamanlar seslendirmedeki ifadelerdir. */\nimport type { BoardEntry, Meta } from '../../library/board';\n\nexport const META: Meta = ${JSON.stringify(strip(meta), null, 1)};\n\nexport const BOARD: BoardEntry[] = [\n${board.map((b) => '  ' + JSON.stringify(strip(b))).join(',\n')},\n];\n`);
  const idx = join(dir, 'index.tsx');
  writeFileSync(idx, `import raw from '../../../videos/${id}/alignment.json';\nimport { makeVideo } from '../../library/video';\nimport { BOARD, META } from './storyboard';\n\nexport default makeVideo(META, BOARD, raw);\n`);
  return { id, scenes: board.length, steps: steps.length, types: [...new Set(board.map((b) => b.type))].length };
}
for (const id of process.argv.slice(2)) { try { console.log(JSON.stringify(build(id))); } catch (e: any) { console.log(id, 'HATA', e.message); } }
