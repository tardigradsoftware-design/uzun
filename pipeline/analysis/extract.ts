/**
 * FAZ 1 — Per-video content extraction (all 18 fields of the production brief §3).
 * Deterministic rule-based extraction from the verbatim narration; the director refines it per video.
 */
import { INSTITUTIONS, DOCUMENTS, CATEGORIES, ABSOLUTE_CLAIMS, WARNING, NEGATIVE_ADVICE } from './lexicon';
import { splitSentences } from '../text/segment';
import { extractNumbers } from '../text/numbers';

const lc = (s: string) => s.toLocaleLowerCase('tr-TR');
const ORD: Record<string, number> = { birinci: 1, ilk: 1, ikinci: 2, üçüncü: 3, dördüncü: 4, beşinci: 5, altıncı: 6, yedinci: 7 };

export type VideoAnalysis = {
  id: string; title?: string; anaKonu: string; kategori: string; hedefKitle: string; problem: string;
  kurumlar: string[]; internetSiteleri: string[]; mobilUygulamalar: string[]; kanunlar: string[];
  basvuruAdimlari: Array<{ no: number; baslik: string; cumleler: string[] }>; tiklanacakMenuler: string[]; doldurulacakAlanlar: string[];
  gerekliBelgeler: string[]; onemliSureler: string[]; hesaplamalar: string[]; kritikUyarilar: string[];
  dogruUygulamalar: string[]; yanlisUygulamalar: string[]; olasiSonuclar: string[]; izleyiciYapacaklar: string[];
  mutlakIfadeler: string[]; cagriCumleleri: string[]; cumleler: string[];
};

export function extractVideo(id: string, text: string, title?: string): VideoAnalysis {
  const S = splitSentences(text);
  const L = S.map(lc);
  const all = lc(text);
  const kurumlar = INSTITUTIONS.filter((i) => i.match.test(text));
  const kategori = (CATEGORIES.map(([k, re]) => [k, (all.match(new RegExp(re.source, 'gi')) ?? []).length] as const).sort((a, b) => b[1] - a[1])[0] ?? ['Diğer', 0])[0];
  // steps: "Birinci adım, X." headers
  const steps: VideoAnalysis['basvuruAdimlari'] = [];
  S.forEach((s, i) => {
    const m = L[i].match(/^(birinci|ilk|ikinci|üçüncü|dördüncü|beşinci|altıncı|yedinci) adım[,:]?\s*(.*)$/);
    if (m) steps.push({ no: ORD[m[1]], baslik: s.slice(s.indexOf(m[2] ? s.split(/[,:]/)[1]?.trim().slice(0, 1) ?? '' : '') ).replace(/^[^,:]*[,:]\s*/, '').replace(/[.]$/, ''), cumleler: [] });
    else if (steps.length && !/^(peki|senin|hangi|çoğu rehber|tek bir hak)/.test(L[i])) steps[steps.length - 1].cumleler.push(s);
  });
  const quoted = [...text.matchAll(/(?:arama (?:çubuğuna|kutusuna)|aramaya)\s+(.+?)\s+yaz/gi)].map((m) => m[1]);
  const menus = [...text.matchAll(/([\p{Lu}][\p{L}\-’']+(?:\s+(?:ve\s+)?[\p{Lu}][\p{L}\-’']+){0,6})\s+(?:hizmetini|bölümünden|bölümüne|sekmesin(?:e|den)|menüsün(?:e|den)|butonuna|ekranına|seçeneğini|başlığına|bağlantısına)/gu)].map((m) => m[1]);
  const fields = [...text.matchAll(/([\p{L}\- ]{3,40}?)\s+(?:alanına|kutucuğunu|kutusunu|kısmına|bilgilerini)/giu)].map((m) => m[1].trim().split(' ').slice(-4).join(' '));
  const sites = [...new Set([...text.matchAll(/\b[\w-]+\.(?:gov\.tr|org\.tr|com\.tr|org|com|net)\b/gi)].map((m) => m[0]))];
  const laws = [...new Set([...text.matchAll(/\b\d{3,5} sayılı [\p{L} ]{0,40}?(?:kanun|yönetmelik|kararname)\w*|\b(?:türk borçlar kanunu|iş kanunu|tüketicinin korunması hakkında kanun|sağlık uygulama tebliği|tebliğ)[^.,;]*/giu)].map((m) => m[0].trim()))];
  const sureler = [...new Set(S.flatMap((s) => [...s.matchAll(/(\d+|\p{L}+)\s*(?:ila|ile|-)?\s*(\d+)?\s*(iş günü|gün|ay|yıl|hafta|saat)(?:\s*(?:içinde|içerisinde|sonra|önce|boyunca))?/giu)].map((m) => m[0].trim())).filter((x) => /\d|bir|iki|üç|dört|beş|on|otuz|altmış|doksan/i.test(x)))];
  const hesap = S.filter((s, i) => /hesapla|oran|tüfe|yüzde|%|faiz|tutar|katı|bedel|ücret|prim/.test(L[i]) && extractNumbers(s).length > 0);
  const uyarilar = S.filter((s, i) => WARNING.test(L[i]));
  const yanlis = S.filter((s, i) => NEGATIVE_ADVICE.test(L[i]) && /(ma|me)\b|imzalama|yapma/.test(L[i]));
  const dogru = S.filter((s, i) => /\b(gir|yaz|aç|tıkla|seç|işaretle|başvur|gönder|kontrol et|not et|indir|yükle|talep et|iste|sakla|ekle)\b/.test(L[i]) && !yanlis.includes(s));
  const sonuclar = S.filter((s, i) => /(iade edilir|yatar|alırsın|alabilirsin|sonuçlanır|kazanırsın|tamamlanır|engellenir|korunur|ödenir)/.test(L[i]));
  const cta = S.filter((s, i) => /abone ol|yorum|aşağıya yaz|ekran görüntüsü|ekrandaki videoda|beğen/.test(L[i]));
  const mutlak = S.filter((s, i) => ABSOLUTE_CLAIMS.test(L[i]));
  const docs = [...new Set(DOCUMENTS.filter(([re]) => re.test(text)).map(([, n]) => n))];
  const uygulama = [...new Set([...kurumlar.filter((k) => k.kind === 'uygulama').map((k) => k.name), ...S.filter((s, i) => /mobil uygulama|uygulamasın/.test(L[i])).map(() => 'Kurumun mobil uygulaması')])];
  return {
    id, title, anaKonu: title ?? S[0], kategori, hedefKitle: 'Hakkını arayan vatandaş ve tüketiciler; dijital başvuru yapmak isteyen genel izleyici',
    problem: S[0], kurumlar: kurumlar.map((k) => k.name), internetSiteleri: [...new Set([...sites, ...kurumlar.filter((k) => k.site && k.kind === 'portal').map((k) => k.site!)])],
    mobilUygulamalar: uygulama, kanunlar: laws, basvuruAdimlari: steps, tiklanacakMenuler: [...new Set([...quoted, ...menus])], doldurulacakAlanlar: [...new Set(fields)],
    gerekliBelgeler: docs, onemliSureler: sureler, hesaplamalar: hesap, kritikUyarilar: uyarilar, dogruUygulamalar: dogru, yanlisUygulamalar: yanlis, olasiSonuclar: sonuclar,
    izleyiciYapacaklar: steps.length ? steps.map((s) => `Adım ${s.no}: ${s.baslik}`) : dogru.slice(0, 6), mutlakIfadeler: mutlak, cagriCumleleri: cta, cumleler: S,
  };
}
