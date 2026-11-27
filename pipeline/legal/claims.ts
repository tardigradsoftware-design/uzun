/**
 * FAZ 2 — Hukuki bilgi doğrulama sistemi.
 * 1) Her metinden doğrulanması gereken iddiaları çıkarır (kanun, süre, tutar/oran, hizmet adı, kurum-hizmet eşleşmesi, mutlak vaat).
 * 2) sources/legal-claims.json içindeki doğrulama kayıtlarıyla eşleştirir (resmî kaynak + durum).
 * 3) reports/legal/<ID>.md raporu ve videos/<ID>/status.json yayın durumunu yazar.
 * Doğrulanmamış veya sorunlu KRİTİK iddiası olan video "yayınlanabilir" işaretlenmez.
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../lib/paths';
import { splitSentences } from '../text/segment';
import { ABSOLUTE_CLAIMS } from '../analysis/lexicon';

export type ClaimType = 'kanun' | 'süre' | 'tutar-oran' | 'hizmet-adı' | 'kurum-hizmet' | 'mutlak-vaat' | 'prosedür';
export type Claim = { key: string; type: ClaimType; text: string; sentence: string; critical: boolean };
export type Verification = { key: string; status: 'doğrulandı' | 'kısmen' | 'doğrulanamadı' | 'sorunlu'; source?: string[]; note?: string; problem?: string; suggestion?: string; checkedAt?: string; onScreen?: string };

const lc = (s: string) => s.toLocaleLowerCase('tr-TR');
export const claimKey = (id: string, type: string, text: string) => `${id}:${type}:${lc(text).replace(/[^\p{L}\p{N}]+/gu, '-').slice(0, 80)}`;

export function extractClaims(id: string, text: string): Claim[] {
  const out: Claim[] = [];
  const push = (type: ClaimType, t: string, sentence: string, critical = true) => { const key = claimKey(id, type, t); if (!out.some((c) => c.key === key)) out.push({ key, type, text: t.trim(), sentence, critical }); };
  for (const s of splitSentences(text)) {
    const l = lc(s);
    for (const m of s.matchAll(/\b\d{3,5} sayılı [\p{L} ]{0,40}?(kanun|yönetmelik|kararname)\w*|\b(türk borçlar kanunu|iş kanunu|sağlık uygulama tebliği)[^.,;]*/giu)) push('kanun', m[0], s);
    for (const m of s.matchAll(/(?:son\s+)?(\d+|\p{L}+)\s*(?:ila|-)?\s*(\d+)?\s*(iş günü|gün|ay|yıl)\s*(?:içinde|içerisinde|sonra|önce|boyunca|dır|dir|tır|tir)?/giu)) if (/\d|on\b|otuz|altmış|doksan|bir\b|iki|üç|dört|beş|altı/i.test(m[0])) push('süre', m[0], s);
    for (const m of s.matchAll(/(?:yüzde\s+\p{L}+(?:\s+\p{L}+)?|%\s?\d+(?:[.,]\d+)?|\d[\d.]*(?:,\d+)?\s*(?:tl|lira|bin|milyon))/giu)) push('tutar-oran', m[0], s);
    for (const m of s.matchAll(/(?:arama (?:çubuğuna|kutusuna))\s+(?:dön,\s+)?(.+?)\s+yaz/giu)) push('hizmet-adı', m[1], s);
    for (const m of s.matchAll(/(ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık) ay(ından|ına|ı)\s*(önce|sonra|kadar|içinde)?/giu)) push('süre', m[0], s);
    if (/(ekranını aç|hizmetine tıkla|hizmetini aç|ait hizmet)/.test(l)) push('kurum-hizmet', s.replace(/^.*?(?:yaz,?\s*(?:ve)?\s*)/i, ''), s);
    if (ABSOLUTE_CLAIMS.test(l)) push('mutlak-vaat', s, s, /iade|alırsın|kurtar|tazminat|geri al/.test(l));
    if (/zorunlu değil|hakkın(ız)? (var|vardır)|yasal olarak|kanuna göre|ücretsiz/.test(l)) push('prosedür', s, s);
  }
  return out;
}

const REG = join(ROOT, 'sources', 'legal-claims.json');
export const loadVerifications = (): Record<string, Verification> => (existsSync(REG) ? JSON.parse(readFileSync(REG, 'utf8')) : {});

export function legalReport(id: string, text: string, title?: string) {
  const claims = extractClaims(id, text);
  const ver = loadVerifications();
  const rows = claims.map((c) => ({ c, v: ver[c.key] ?? ({ key: c.key, status: 'doğrulanamadı', note: 'Henüz resmî kaynakla doğrulanmadı.' } as Verification) }));
  const blocking = rows.filter((r) => r.c.critical && r.v.status !== 'doğrulandı' && r.v.status !== 'kısmen');
  const problems = rows.filter((r) => r.v.status === 'sorunlu');
  const status = { id, publishable: blocking.length === 0 && problems.length === 0, verifiedAt: new Date().toISOString().slice(0, 10), counts: Object.fromEntries(['doğrulandı', 'kısmen', 'doğrulanamadı', 'sorunlu'].map((k) => [k, rows.filter((r) => r.v.status === k).length])), blocking: blocking.map((r) => r.c.key), problems: problems.map((r) => r.c.key) };
  mkdirSync(join(ROOT, 'videos', id), { recursive: true });
  writeFileSync(join(ROOT, 'videos', id, 'legal.json'), JSON.stringify({ status, claims: rows.map((r) => ({ ...r.c, ...r.v })) }, null, 2));
  const icon = (s: string) => ({ 'doğrulandı': '✅', 'kısmen': '🟡', 'doğrulanamadı': '⚪', 'sorunlu': '❌' } as Record<string, string>)[s];
  const md = [`# Hukuki doğrulama raporu — ${id}`, title ? `**${title}**` : '', '',
    `**Yayın durumu:** ${status.publishable ? '✅ Yayınlanabilir' : '⛔ Yayınlanamaz — doğrulama / düzeltme gerekiyor'}`, '',
    `| durum | tür | iddia | kaynak / not |`, '|---|---|---|---|',
    ...rows.map((r) => `| ${icon(r.v.status)} ${r.v.status} | ${r.c.type}${r.c.critical ? ' (kritik)' : ''} | ${r.c.text.replace(/\|/g, '/').slice(0, 140)} | ${(r.v.source ?? []).map((u) => `[kaynak](${u})`).join(' ')} ${r.v.note ?? ''} |`),
    '', '## Düzeltme gereken kısımlar', ...(problems.length ? problems.map((r) => `- **Orijinal:** “${r.c.sentence}”\n  - **Sorun:** ${r.v.problem}\n  - **Resmî kaynak:** ${(r.v.source ?? []).join(', ')}\n  - **Önerilen düzeltme:** ${r.v.suggestion}`) : ['- Yok']),
    '', '> Orijinal Excel değiştirilmez. Onaylanan düzeltmeler seslendirme, altyazı ve animasyonlara birlikte uygulanır.', ''].join('\n');
  writeFileSync(join(ROOT, 'reports', 'legal', `${id}.md`), md);
  return status;
}
