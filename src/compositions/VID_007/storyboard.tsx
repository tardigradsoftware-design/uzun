/** VID_007 · İstifa eden işçinin kıdem tazminatı (haklı fesih) — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, midCta } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_007',
  title: 'İstifa Eden İşçi Kıdem Tazminatı Nasıl Alır? Haklı Fesih ve Noter İhtarname Rehberi',
  category: 'İş hukuku · Kıdem tazminatı',
  speed: { hookEnd: 'saniyeler içinde yanar', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'İŞ KANUNU 24', lines: [{ text: 'İSTİFA ETTİN' }, { text: 'TAZMİNAT AL', tone: 'gold' }, { text: 'BUNU İMZALAMA', tone: 'red' }], badge: 'HAKLI FESİH' },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('İstifa eden', [
    { k: 'obj', o: 'bubble', text: '“İstifa eden işçi kıdem tazminatı alamaz.”', w: 900, x: 200, y: 160 },
    { k: 'obj', o: 'stamp', text: 'YARIM GERÇEK', at: 'yarım', x: 900, y: 520, rot: -8, sfx: 'stamp' },
  ], { sfx: 'impact', shake: true, host: [{ g: 'stop', e: 'saskin' }] }),
  beat('İş Kanunu madde', [
    { k: 'obj', o: 'doc', title: 'İŞ KANUNU MADDE 24', x: 260, y: 300 },
    { k: 'slam', text: 'HAKLI FESİH', at: 'haklı', x: 760, y: 260, size: 140, color: C.green },
    { k: 'slam', text: 'TAZMİNATINI AL', at: 'tazminatını', x: 760, y: 480, size: 110, color: C.hi },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }] }),
  beat('ancak önüne', [
    { k: 'obj', o: 'doc', title: 'TEK BİR KAĞIT', tint: '#FDE2E4', x: 700, y: 280, rot: -4 },
    { k: 'obj', o: 'stamp', text: 'İMZALAMA', at: 'imzalarsan', x: 760, y: 560, rot: -8, sfx: 'stamp' },
    { k: 'slam', text: 'YILLARIN EMEĞİ YANAR', at: 'yılların', x: 170, y: 110, size: 100, color: C.red },
  ], { sfx: 'riser', host: [{ g: 'facepalm', e: 'uzgun' }] }),
  // ── şartlar ──
  chapter('İlk hamle', { kicker: 'İlk hamle', title: 'Haklı fesih şartlarını doğrula', titleAt: 'haklı' }),
  beat('Maaşın sözleşmedeki', [
    { k: 'slam', text: 'HAKLI FESİH ŞARTLARI', x: 170, y: 90, size: 100, color: C.hi },
    { k: 'card', title: 'MAAŞ GECİKMESİ', lines: ['20 gün ya da düzenli geç'], at: '20', x: 170, y: 290, w: 520, accent: C.red },
    { k: 'card', title: 'ELDEN ÖDEME', lines: ['Sigorta düşük gösteriliyor'], at: 'elden', x: 720, y: 290, w: 520, accent: C.purple },
    { k: 'card', title: 'MESAİ / TATİL', lines: ['Ücretler ödenmiyor'], at: 'fazla', x: 1270, y: 290, w: 520, accent: C.blue },
    { k: 'card', title: 'İZİN KULLANDIRILMIYOR', at: 'yıllık', x: 170, y: 620, w: 760, accent: C.edv },
    { k: 'card', title: 'SİSTEMATİK MOBBİNG', at: 'mobbing', x: 990, y: 620, w: 760, accent: C.red },
  ], { host: [{ g: 'explain' }, { at: 'hakkın', g: 'thumbs', e: 'mutlu' }] }),
  // ── delil ──
  chapter('Hemen ardından', { kicker: 'Hemen ardından', title: 'İşten ayrılmadan önce eksiksiz delil topla', titleAt: 'delil' }),
  beat('e-Devlet’ten barkodlu', [
    { k: 'obj', o: 'doc', title: 'SGK TESCİL VE HİZMET DÖKÜMÜ', x: 200, y: 280 },
    { k: 'chips', x: 640, y: 300, items: [{ text: 'MAAŞ DEKONTLARI', color: C.blue, at: 'dekontlarını' }, { text: 'BORDROLAR', color: C.purple, at: 'bordrolarını' }, { text: 'VARDİYA ÇİZELGESİ', color: C.edv, at: 'vardiya' }, { text: 'İŞ E-POSTALARI', color: C.green, at: 'e-postalarını' }] },
    { k: 'card', title: 'Kendi telefonuna / diskine yedekle', at: 'yedekle', x: 640, y: 600, w: 900, accent: C.green },
  ], { host: [{ g: 'explain' }, { at: 'yedekle', g: 'thumbs', e: 'mutlu' }] }),
  beat('İnsan kaynakları sana', [
    { k: 'obj', o: 'person', color: '#5E6A94', x: 120, y: 90, s: 0.9 },
    { k: 'obj', o: 'bubble', text: '“İstifa dilekçeni ver, tazminatını sonra aramızda hallederiz.”', w: 900, x: 330, y: 90, at: 2 },
    { k: 'card', title: 'SENİN NET CEVABIN', lines: ['Haklı fesih gerekçelerim mevcut, noter ihtarnamem dışında hiçbir standart istifa belgesi imzalamıyorum.'], at: 'net cevap', x: 260, y: 460, w: 1240, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'NET CEVAP', color: C.green, at: 'imzalamıyorum', x: 1180, y: 400, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] }),
  beat('Şimdi tüm tazminatı', [
    { k: 'slam', text: 'EN BÜYÜK TUZAK', x: 170, y: 400, size: 150, color: C.red, at: 2 },
  ], { sfx: 'riser', host: [{ g: 'stop', e: 'ciddi' }] }),
  // ── tuzak ──
  chapter('Sıradaki hamle', { kicker: 'Sıradaki hamle', title: 'En büyük tuzağa sakın düşme', titleAt: 'en büyük', tone: 'red' }),
  beat('İnsan kaynaklarının önüne', [
    { k: 'obj', o: 'doc', title: '“KENDİ İSTEĞİMLE İSTİFA EDİYORUM, HİÇBİR ALACAĞIM YOKTUR”', tint: '#FDE2E4', x: 260, y: 220, s: 1.2 },
    { k: 'obj', o: 'stamp', text: 'İMZALAMA', at: 'kesinlikle', x: 860, y: 360, rot: -8, sfx: 'stamp' },
    { k: 'slam', text: 'TÜM HAKKIN YANAR', at: 'yakarsın', x: 860, y: 620, size: 100, color: C.red },
  ], { host: [{ g: 'stop', e: 'ciddi' }, { at: 'yakarsın', g: 'facepalm', e: 'uzgun' }] }),
  ask('Senin işyerinde', { question: 'Senin işyerinde maaş gecikmesi, eksik sigorta ya da mesai yüzünden ayrılmak zorunda kalan oldu mu?', hintAt: 'aşağıya' }),
  // ── noter ──
  chapter('Atlamaman gereken', { kicker: 'Atlamaman gereken detay', title: 'Noterden haklı fesih ihtarnamesi gönder', titleAt: 'noterden' }),
  beat('İşe gitmeyi bırakmadan', [
    { k: 'obj', o: 'building', label: 'NOTER', x: 200, y: 300 },
    { k: 'card', title: 'İHTARNAME', lines: ['İş Kanunu 24/2 gereği haklı nedenle fesih', 'Somut gerekçeler tek tek', 'Kıdem + mesai + izin alacakları', '3 iş günü içinde IBAN’a ödeme talebi'], at: 'İhtarnamede', x: 760, y: 220, w: 1000, accent: C.blue },
  ], { host: [{ g: 'explain' }, { at: '3', g: 'point', e: 'ciddi' }] }),
  guides('Çoğu rehber', ['Haklı fesih şartları', 'Delil yedeği', 'Noter ihtarnamesi']),
  checklist('Haklı fesih sırasını', {
    title: 'HAKLI FESİH SIRASI',
    items: [
      { text: 'Şartı doğrula (madde 24)', at: 'Haklı' },
      { text: 'Delilleri yedekle', at: 'sırasını' },
      { text: 'Standart istifa imzalama', at: 'eksiksiz' },
      { text: 'Noter ihtarnamesi gönder', at: 'adım' },
      { text: 'Gerekirse arabuluculuk', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'ÖDEMEZSE?',
  }),
  midCta('Yarın karşına', { at: 'abone', next: 'ÖDEMEZSE?', Teaser: teaser('İŞVEREN ÖDEMEZSE?', 'Paranı faiziyle nasıl tahsil edeceksin?', 'SON AŞAMA') }),
  beat('Peki noter', [
    { k: 'obj', o: 'doc', title: 'İHTARNAME', x: 260, y: 300 },
    { k: 'obj', o: 'stamp', text: 'ÖDEME YOK', at: 'ödemeyi', x: 300, y: 520, rot: -8, sfx: 'stamp' },
    { k: 'slam', text: 'EN YÜKSEK MEVDUAT FAİZİYLE', at: 'en yüksek', x: 760, y: 420, size: 80, color: C.hi },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Son aşamada', { kicker: 'Son aşamada', title: 'Arabuluculuk ve iş mahkemesi', titleAt: 'arabuluculuk' }),
  beat('İşveren ödeme', [
    { k: 'obj', o: 'building', label: 'ARABULUCULUK', color: '#6B3FD1', x: 200, y: 300 },
    { k: 'chips', x: 760, y: 320, items: [{ text: 'KİMLİK', color: C.blue, at: 'kimliğin' }, { text: 'İHTARNAME', color: C.edv, at: 'ihtarnamenle' }, { text: 'ÜCRETSİZ', color: C.green, at: 'ücretsiz' }] },
    { k: 'card', title: 'Anlaşma yoksa: anlaşmama tutanağıyla iş mahkemesi', at: 'Anlaşma', x: 760, y: 500, w: 980, accent: C.edv },
    { k: 'flow', at: 'tahsil', from: [900, 860], to: [1500, 760], n: 8 },
  ], { host: [{ g: 'explain' }, { at: 'tahsil', g: 'thumbs', e: 'mutlu' }] }),
  beat('Süreç takvimi', [
    { k: 'slam', text: 'SÜREÇ TAKVİMİ', x: 170, y: 100, size: 120, color: C.hi },
    { k: 'card', title: '3–4 HAFTA', lines: ['Zorunlu arabuluculuk en fazla'], at: '3', x: 170, y: 330, w: 760, accent: C.purple },
    { k: 'card', title: 'İŞ MAHKEMESİ', lines: ['Kıdem tazminatına en yüksek mevduat faizi'], at: 'iş mahkemesi', x: 990, y: 330, w: 760, accent: C.green },
  ], { host: [{ g: 'explain' }] }),
  beat('Haklı fesihle', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'chips', x: 640, y: 340, items: [{ text: 'OTOMATİK BES', color: C.purple, at: 'otomatik' }, { text: 'SGK ŞAHIS ÖDEMELERİ', color: C.edv, at: 'SGK' }] },
    { k: 'slam', text: 'MUTLAKA TARA', at: 'taramalısın', x: 640, y: 560, size: 110, color: C.hi },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'otomatik', g: 'point', e: 'saskin' }] }),
];
