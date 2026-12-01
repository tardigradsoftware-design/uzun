/** VID_013 · İnternet alışverişi iade reddine itiraz (14 gün cayma) — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, search, table } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_013',
  title: 'İnternet Alışverişinde İade Reddine İtiraz Nasıl Yapılır? 14 Gün Cayma Hakkı Rehberi',
  category: 'Tüketici · Cayma hakkı',
  speed: { hookEnd: 'baştan bozalım', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'İNTERNET ALIŞVERİŞİ', lines: [{ text: 'KUTU AÇILDI?' }, { text: 'YİNE İADE', tone: 'gold' }, { text: '14 GÜN', tone: 'red' }], badge: 'KOŞULSUZ' },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('İnternetten aldığın', [
    { k: 'card', title: 'KUTU AÇILDI', lines: ['Jelatin söküldü'], x: 200, y: 300, w: 640, accent: '#8A93AD' },
    { k: 'obj', o: 'stamp', text: 'İADE YOK', at: 'iade', x: 900, y: 380, rot: -8, sfx: 'stamp' },
  ], { sfx: 'impact', host: [{ g: 'shrug', e: 'suphe' }] }),
  beat('diyen satıcı', [
    { k: 'slam', text: 'KANUNU ÇİĞNİYOR', at: 'kanunu', x: 200, y: 380, size: 140, color: C.red },
  ], { shake: true, sfx: 'impact', host: [{ g: 'stop', e: 'ciddi' }] }),
  beat('Mesafeli Satışlar', [
    { k: 'obj', o: 'doc', title: 'MESAFELİ SATIŞLAR YÖNETMELİĞİ', x: 260, y: 300 },
    { k: 'big', text: '14 GÜN', at: '14', x: 760, y: 280, size: 240, color: C.hi },
    { k: 'slam', text: 'KOŞULSUZ', at: 'koşulsuz', x: 760, y: 560, size: 120, color: C.green },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }] }),
  beat('satıcıların en sık', [
    { k: 'card', title: '"HİJYEN İSTİSNASI"', lines: ['Satıcıların bahanesi'], x: 200, y: 320, w: 760, accent: C.red },
    { k: 'slam', text: 'TUZAĞI BOZALIM', at: 'tuzağını', x: 1000, y: 400, size: 110, color: C.green },
  ], { sfx: 'riser', host: [{ g: 'slam', e: 'ciddi' }] }),
  // ── istisnalar ──
  chapter('İlk hamle', { kicker: 'İlk hamle', title: 'Cayma hakkının istisnalarını kontrol et', titleAt: 'istisnalarını' }),
  beat('Ürünü teslim aldığın', [
    { k: 'big', text: '14 GÜN · SEBEPSİZ', x: 170, y: 120, size: 120, color: C.hi },
    { k: 'card', title: 'İSTİSNA', lines: ['İç giyim · küpe · kulak içi kulaklık', 'Tek kullanımlık kozmetik · kişiye özel'], at: 'İç giyim', x: 170, y: 320, w: 820, accent: C.red },
    { k: 'card', title: 'KUTUSUNU AÇMAK HAKKI BİTİRMEZ', lines: ['Elektronik · giyim · ev eşyası'], at: 'elektronik', x: 1030, y: 320, w: 740, accent: C.green },
  ], { host: [{ g: 'explain' }, { at: 'asla', g: 'thumbs', e: 'mutlu' }] }),
  // ── talep ──
  chapter('Hemen ardından', { kicker: 'Hemen ardından', title: '14 gün dolmadan platformdan resmi talep aç', titleAt: '14' }),
  table('Süreyi kaçırmamak', {
    brand: 'E-ticaret sitesi', title: 'Siparişlerim', columns: ['Ürün', 'Teslim', 'İşlem'], widths: [44, 24, 32],
    rows: [{ cells: ['Örnek ürün', '••.••.2025', { pill: 'İade Talebi Oluştur', tone: 'info' }], at: 'Siparişlerim' }],
    focus: { row: 0, at: 'İade' }, slam: { text: 'KARGO İADE KODU', at: 'kargo' },
  }),
  beat('Ürünü kargoya', [
    { k: 'obj', o: 'phone', head: 'Kamera', text: 'Hasarsız ürün fotoğrafı', x: 260, y: 160, s: 0.85 },
    { k: 'obj', o: 'doc', title: 'KARGO TESLİM FİŞİ', at: 'teslim fişini', x: 900, y: 300, sfx: 'pop' },
  ], { host: [{ g: 'point' }] }),
  beat('Satıcı sana', [
    { k: 'obj', o: 'person', color: '#5E6A94', x: 120, y: 90, s: 0.9 },
    { k: 'obj', o: 'bubble', text: '“Kutusunu açmışsınız, hijyen gerekçesiyle iade alamayız.”', w: 900, x: 330, y: 90, at: 2 },
    { k: 'card', title: 'SENİN NET CEVABIN', lines: ['Yasal inceleme hakkımı kullandım, 14 gün içinde koşulsuz cayma hakkım vardır, ret kararınızı yazılı iletin.'], at: 'net cevap', x: 260, y: 460, w: 1240, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'NET CEVAP', color: C.green, at: 'iletin', x: 1180, y: 400, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] }),
  // ── kanıt ──
  chapter('Sıradaki hamle', { kicker: 'Sıradaki hamle', title: 'Satıcı reddederse kanıtları topla', titleAt: 'kanıtları' }),
  beat('Satıcı ambalaj', [
    { k: 'chips', x: 200, y: 320, items: [{ text: 'RET MESAJI', color: C.red, at: 'ret' }, { text: 'SİPARİŞ DETAYI', color: C.blue, at: 'sipariş' }, { text: 'E-FATURA', color: C.purple, at: 'e-faturanın' }] },
    { k: 'obj', o: 'doc', title: 'KANIT DOSYASI (PDF)', at: 'PDF', x: 1100, y: 280, sfx: 'pop' },
  ], { host: [{ g: 'explain' }, { at: 'PDF', g: 'thumbs', e: 'mutlu' }] }),
  ask('Senin de kutusunu', { question: 'Kutusunu açtığın için iadesi reddedilen bir internet alışverişin oldu mu?', hintAt: 'aşağıya' }),
  // ── hakem heyeti ──
  chapter('Atlamaman gereken', { kicker: 'Atlamaman gereken detay', title: 'e-Devlet Tüketici Hakem Heyeti başvurusu', titleAt: 'Tüketici', tone: 'red' }),
  search('e-Devlet arama', { query: 'Tüketici Hakem Heyetlerine Başvuru', type: 'Tüketici', typeEnd: 'yaz', result: { title: 'Tüketici Hakem Heyetlerine Başvuru', org: 'Ticaret Bakanlığı', at: 'Uygulamaya' }, click: 'Yeni' }),
  form('Faturandaki satıcı', {
    title: 'Yeni Başvuru',
    fields: [
      { label: 'Satıcı vergi no', value: '•••••••••• (faturadan)', at: 'vergi' },
      { label: 'Uyuşmazlık tutarı', value: 'Ürün bedeli (temsilî)', at: 'tutarını' },
      { label: 'Talep türü', value: 'Bedel İadesi', at: 'Bedel' },
    ],
    save: { label: 'Devam', at: 'seç.' }, success: 'Kaydedildi',
  }),
  beat('Açıklamaya teslim', [
    { k: 'card', title: 'Açıklama', lines: ['Teslimden itibaren 14 gün içinde cayma (6502)', 'Kutu açılımı inceleme amaçlı'], x: 170, y: 280, w: 1060, accent: C.blue, at: 0 },
    { k: 'obj', o: 'stamp', text: 'BELGELERİ YÜKLE', color: C.green, at: 'belgeleri', x: 1000, y: 640, rot: -6, sfx: 'stamp' },
  ], { host: [{ g: 'explain' }, { at: 'belgeleri', g: 'thumbs', e: 'mutlu' }] }),
  guides('Çoğu rehber', ['14 gün + istisnalar', 'Platformdan iade talebi', 'Hakem heyeti açıklaması']),
  checklist('14 gün cayma', {
    title: '14 GÜN CAYMA KARTI',
    items: [
      { text: '14 gün, sebepsiz iade', at: '14' },
      { text: 'İstisnaları kontrol et', at: 'cayma' },
      { text: 'Siparişlerim → İade Talebi', at: 'adımlarını' },
      { text: 'Fotoğraf + kargo fişi', at: 'istisnaları' },
      { text: 'Ret → hakem heyeti', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'PARAYI YATIRMAZSA',
  }),
  midCta('Tek bir hak', { at: 'abone', next: 'PARAYI YATIRMAZSA', Teaser: teaser('KARAR ÇIKTI AMA…', 'Satıcı yine de ödemezse?', 'SON AŞAMA') }),
  beat('Peki hakem heyeti', [
    { k: 'obj', o: 'doc', title: 'LEHİNE KARAR', x: 260, y: 300 },
    { k: 'obj', o: 'stamp', text: 'ÖDEME YOK', at: 'yatırmazsa', x: 300, y: 520, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Son aşamada', { kicker: 'Son aşamada', title: 'Karar sonrası süreç', titleAt: 'karar' }),
  beat('Başvuru tamamen', [
    { k: 'slam', text: 'ÜCRETSİZ', x: 170, y: 120, size: 150, color: C.green },
    { k: 'card', title: '15 gün içinde ödemezse', lines: ['Kararla doğrudan icra takibi'], at: '15', x: 170, y: 380, w: 900, accent: C.edv },
    { k: 'flow', at: 'faiziyle', from: [700, 800], to: [1400, 620], n: 8 },
    { k: 'obj', o: 'bankcard', at: 'faiziyle', x: 1240, y: 500, s: 0.55 },
  ], { host: [{ g: 'explain' }, { at: 'faiziyle', g: 'celebrate', e: 'mutlu' }] }),
  beat('Süreç takvimi', [
    { k: 'slam', text: 'SÜREÇ TAKVİMİ', x: 170, y: 100, size: 120, color: C.hi },
    { k: 'card', title: '14 GÜN', lines: ['Satıcı cayma bildiriminden itibaren iade etmek zorunda'], at: '14', x: 170, y: 330, w: 760, accent: C.blue },
    { k: 'card', title: '2–4 AY', lines: ['Direnirse hakem heyeti kesin iade aldırır (ortalama)'], at: '2', x: 990, y: 330, w: 760, accent: C.green },
  ], { host: [{ g: 'explain' }] }),
  beat('İnternet alışverişinde', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'obj', o: 'stamp', text: 'KULLANICI HATASI?', at: 'kullanıcı', x: 700, y: 360, rot: -6, sfx: 'stamp' },
    { k: 'slam', text: '6 AY KURALI', at: '6', x: 700, y: 600, size: 110, color: C.hi },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'kullanıcı', g: 'point', e: 'saskin' }] }),
];
