/** VID_018 · Adıma kayıtlı hatları sorgulama ve izinsiz hattı kapatma — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, search, table } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_018',
  title: "e-Devlet'ten Adıma Kayıtlı Telefon Hatları Nasıl Sorgulanır ve İzinsiz Hat Nasıl Kapatılır?",
  category: 'e-Devlet · Hat güvenliği',
  speed: { hookEnd: 'yapman şart', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'e-DEVLET', lines: [{ text: 'ADINA HAT' }, { text: 'AÇILMIŞ OLABİLİR', tone: 'red' }, { text: 'HEMEN SORGULA', tone: 'gold' }], badge: 'BTK' },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('Sızdırılan kimlik', [
    { k: 'obj', o: 'idcard', x: 200, y: 340 },
    { k: 'obj', o: 'phone', head: 'Yeni hat', text: '0 5•• ••• •• ••', at: 'telefon', x: 1000, y: 160, s: 0.85 },
    { k: 'slam', text: 'ADINA HAT', at: 'adına', x: 200, y: 110, size: 140, color: C.red },
  ], { sfx: 'impact', host: [{ g: 'point', e: 'saskin' }] }),
  beat('seni bir sabah', [
    { k: 'obj', o: 'doc', title: 'SORUŞTURMA DOSYASI', tint: '#FDE2E4', x: 300, y: 280, rot: -4 },
    { k: 'obj', o: 'stamp', text: 'ŞÜPHELİ', at: 'şüpheli', x: 900, y: 420, rot: -8, sfx: 'stamp' },
  ], { shake: true, sfx: 'impact', host: [{ g: 'facepalm', e: 'uzgun' }] }),
  beat('Üstelik tanımadığın', [
    { k: 'card', title: 'Bayiden kapattırmak', x: 200, y: 300, w: 620, accent: '#8A93AD' },
    { k: 'obj', o: 'stamp', text: 'YETMEZ', at: 'yetmez', x: 300, y: 500, rot: -8, sfx: 'stamp' },
    { k: 'slam', text: 'KENDİNİ AKLA', at: 'aklayacak', x: 900, y: 400, size: 130, color: C.green },
  ], { sfx: 'riser', host: [{ g: 'stop', e: 'ciddi' }] }),
  // ── mobil hat ──
  chapter('İlk aşamada', { kicker: 'İlk aşamada', title: 'e-Devlet’ten tüm mobil hatlarını listele', titleAt: 'mobil' }),
  search('e-Devlet’e giriş', { query: 'Mobil Hat Sorgulama', type: 'Mobil', typeEnd: 'yaz', result: { title: 'Mobil Hat Sorgulama', org: 'Bilgi Teknolojileri ve İletişim Kurumu (BTK)', at: 'Bilgi' }, click: 'tıkla' }),
  table('Türkiye’deki tüm', {
    title: 'Adıma Kayıtlı Mobil Hatlar', columns: ['Operatör', 'Numara', 'Tür'], widths: [34, 36, 30],
    rows: [
      { cells: ['Örnek Operatör', '0 5•• ••• •• 12', 'Faturalı'], at: 'faturalı' },
      { cells: ['Temsilî GSM', '0 5•• ••• •• 47', { pill: 'Tanımıyorum?', tone: 'danger' }], at: 'faturasız' },
    ],
    focus: { row: 1, at: 'tek ekranda' }, slam: { text: 'TEK EKRANDA', at: 'tek ekranda' },
  }),
  // ── sabit hat ──
  chapter('Ardından', { kicker: 'Ardından', title: 'Sabit hat ve internet aboneliklerini kontrol et', titleAt: 'sabit' }),
  search('Arama çubuğuna Sabit', { query: 'Sabit Hat Sorgulama', type: 'Sabit', typeEnd: 'yazarak', result: { title: 'Sabit Hat Sorgulama', org: 'BTK', at: 'ev telefonu' } }),
  beat('Bayi görevlisi sana', [
    { k: 'obj', o: 'person', color: '#5E6A94', x: 120, y: 90, s: 0.9 },
    { k: 'obj', o: 'bubble', text: '“Bu hat yıllar önce açılmış, borcu ödenmeden kapatamayız.”', w: 900, x: 330, y: 90, at: 2 },
    { k: 'card', title: 'SENİN NET CEVABIN', lines: ['İmza bana ait değil, ıslak imzalı sözleşme örneğini çıkarın ve kapatma talebimi yazılı kayda alın.'], at: 'net cevap', x: 260, y: 460, w: 1240, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'NET CEVAP', color: C.green, at: 'alın', x: 1180, y: 400, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] }),
  // ── bayi ──
  chapter('Hemen peşinden', { kicker: 'Hemen peşinden', title: 'Tanımadığın hat varsa aynı gün kapattır', titleAt: 'tanımadığın' }),
  beat('Listede kullanmadığın', [
    { k: 'slam', text: 'EKRAN GÖRÜNTÜSÜ', at: 'ekran', x: 170, y: 100, size: 110, color: C.hi },
    { k: 'obj', o: 'idcard', at: 'nüfus', x: 170, y: 320, s: 0.7 },
    { k: 'obj', o: 'building', label: 'ANA BAYİ', at: 'ana bayisine', x: 620, y: 280, s: 0.85 },
    { k: 'obj', o: 'doc', title: 'İPTAL BELGESİ', at: 'iptal belgesini', x: 1140, y: 280 },
    { k: 'chips', x: 1140, y: 740, at: 'tarih', items: [{ text: 'TARİH', color: C.blue }, { text: 'SAAT', color: C.purple, at: 'saat' }, { text: 'İMZA', color: C.edv, at: 'imza' }] },
  ], { host: [{ g: 'explain' }, { at: 'iptal belgesini', g: 'point', e: 'ciddi' }] }),
  ask('Sen e-Devlet mobil', { question: 'Mobil hat sorgulamada adını bilmediğin eski bir numarayla karşılaştın mı?', hintAt: 'aşağıya' }),
  // ── BTK ──
  chapter('Kritik kontrol', { kicker: 'Kritik kontrol', title: 'BTK resmi şikayet kaydı aç', titleAt: 'BTK', tone: 'red' }),
  form('e-Devlet’te BTK', {
    title: 'BTK Tüketici Şikayet Bildirimi',
    fields: [
      { label: 'Konu', value: 'İzinsiz hat açılışı · operatör ve bayi', at: 'izinsiz' },
      { label: 'Ekler', value: 'Ekran görüntüsü + iptal belgesi', at: 'ekran' },
    ],
    save: { label: 'Şikayet Oluştur', at: 'oluştur' }, success: 'Şikayet kaydedildi',
  }),
  guides('Çoğu rehber', ['Mobil + sabit hat sorgusu', 'Aynı gün bayi iptali', 'BTK şikayeti']),
  checklist('Kontrol ve iptal', {
    title: 'BTK HAT GÜVENLİĞİ KARTI',
    items: [
      { text: 'Mobil Hat Sorgulama', at: 'Kontrol' },
      { text: 'Sabit Hat Sorgulama', at: 'iptal' },
      { text: 'Aynı gün bayide iptal + belge', at: 'sırasını' },
      { text: 'BTK şikayeti', at: 'BTK' },
      { text: 'Savcılığa bildirim', at: 'hat güvenliği' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'KENDİNİ AKLA',
  }),
  midCta('Tek bir hak', { at: 'abone', next: 'KENDİNİ AKLA', Teaser: teaser('HAT SUÇTA KULLANILDIYSA?', 'Soruşturmadan kendini nasıl aklayacaksın?', 'SON ADIM') }),
  beat('Peki o hat', [
    { k: 'obj', o: 'doc', title: 'SORUŞTURMA', tint: '#FDE2E4', x: 260, y: 300 },
    { k: 'slam', text: 'NASIL AKLANIRSIN?', at: 'aklayacaksın', x: 760, y: 420, size: 110, color: C.hi },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Ve son olarak', { kicker: 'Ve son olarak', title: 'Savcılık bildirimi ile kendini akla', titleAt: 'savcılık' }),
  beat('O hat kapatılmadan', [
    { k: 'obj', o: 'building', label: 'BAŞSAVCILIK', x: 200, y: 280 },
    { k: 'card', title: 'SUÇ DUYURUSU', lines: ['Hat senin imzan olmadan açıldı'], at: 'suç duyurusunda', x: 760, y: 300, w: 900, accent: C.edv },
    { k: 'card', title: 'Dosya numaranı sakla', at: 'dosya numaranı', x: 760, y: 560, w: 900, accent: C.green },
  ], { host: [{ g: 'explain' }, { at: 'dosya numaranı', g: 'thumbs', e: 'mutlu' }] }),
  beat('Süreç takvimi', [
    { k: 'slam', text: 'SÜREÇ TAKVİMİ', x: 170, y: 100, size: 120, color: C.hi },
    { k: 'card', title: 'BİRKAÇ GÜN', lines: ['Bayi itirazı + BTK şikayetiyle hat kapanır'], at: 'birkaç', x: 170, y: 330, w: 760, accent: C.blue },
    { k: 'card', title: 'ÖMÜR BOYU', lines: ['Savcılık tutanağı seni o hattın işlemlerinden aklar'], at: 'ömür', x: 990, y: 330, w: 760, accent: C.green },
  ], { host: [{ g: 'explain' }] }),
  beat('Adına kayıtlı gizli', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'obj', o: 'doc', title: 'TAPU', at: 'tapulu', x: 760, y: 300 },
    { k: 'obj', o: 'lock', at: 'kilitlemektir', x: 1140, y: 380 },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'tapulu', g: 'point', e: 'saskin' }] }),
];
