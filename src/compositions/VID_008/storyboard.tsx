/** VID_008 · Yetkili servis "kullanıcı hatası" itirazı — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, search } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_008',
  title: 'Yetkili Servis Kullanıcı Hatası İtirazı Nasıl Yapılır? Ücretsiz Değişim ve Para İadesi Rehberi',
  category: 'Tüketici · Garanti',
  speed: { hookEnd: 'yolu burada', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'GARANTİ', lines: [{ text: '"KULLANICI HATASI"' }, { text: 'DEDİLERSE', tone: 'red' }, { text: 'SIFIRI AL', tone: 'gold' }], badge: '6 AY KURALI' },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('Garantili cihazın', [
    { k: 'obj', o: 'phone', head: 'Arıza', text: 'Ekran açılmıyor', x: 760, y: 160, s: 0.85 },
    { k: 'slam', text: 'GARANTİLİ CİHAZ', x: 170, y: 100, size: 120 },
  ], { sfx: 'impact', host: [{ g: 'point', e: 'normal' }] }),
  beat('yetkili servis', [
    { k: 'obj', o: 'stamp', text: 'KULLANICI HATASI', at: 'kullanıcı', x: 220, y: 320, rot: -6, sfx: 'stamp' },
    { k: 'obj', o: 'doc', title: 'TAMİR FATURASI', tint: '#FDE2E4', at: 'tamir', x: 1100, y: 280 },
  ], { shake: true, sfx: 'impact', host: [{ g: 'facepalm', e: 'uzgun' }] }),
  beat('6502 sayılı', [
    { k: 'obj', o: 'doc', title: '6502 · İLK ALTI AY', x: 260, y: 300 },
    { k: 'slam', text: 'İSPAT YÜKÜ SATICIDA', at: 'ispat', x: 760, y: 360, size: 100, color: C.green },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }] }),
  beat('Tek kuruş', [
    { k: 'chips', x: 200, y: 380, items: [{ text: 'SIFIRIYLA DEĞİŞİM', color: C.green, at: 'sıfırıyla' }, { text: 'PARA İADESİ', color: C.blue, at: 'paranı' }] },
    { k: 'slam', text: 'TAMİR PARASI YOK', x: 200, y: 160, size: 120, color: C.hi },
  ], { sfx: 'riser', host: [{ g: 'celebrate', e: 'mutlu' }] }),
  // ── 6 ay ──
  chapter('Öncelikle', { kicker: 'Öncelikle', title: 'İlk altı ay ispat yükü kuralını bil', titleAt: 'ispat' }),
  beat('Ürünü teslim', [
    { k: 'obj', o: 'calendar', month: 'İLK', day: '6 AY', x: 200, y: 260 },
    { k: 'card', title: 'Kusur satış anında vardı kabul edilir', at: 'kusurun', x: 700, y: 300, w: 900, accent: C.blue },
    { k: 'card', title: 'Cihazı senin bozduğunu satıcı kanıtlamalı', at: 'satıcı', x: 700, y: 520, w: 900, accent: C.green },
  ], { host: [{ g: 'explain' }, { at: 'satıcı', g: 'point', e: 'ciddi' }] }),
  // ── servis belgesi ──
  chapter('Bunun yanında', { kicker: 'Bunun yanında', title: 'Ücret onayı vermeden servis belgesini teslim al', titleAt: 'ücret' }),
  beat('Servis senden', [
    { k: 'card', title: 'Ücretli tamir onayı', lines: ['“Onaylıyor musunuz?”'], x: 200, y: 300, w: 640, accent: C.red },
    { k: 'obj', o: 'mark', at: 'kesinlikle', x: 620, y: 520 },
    { k: 'obj', o: 'doc', title: 'TEKNİK SERVİS FORMU', at: 'teslim', x: 1000, y: 250 },
    { k: 'chips', x: 1000, y: 720, items: [{ text: 'SERİ NO', color: C.blue, at: 'seri' }, { text: 'TARİH', color: C.purple, at: 'başvuru tarihi' }, { text: '"KULLANICI HATASI"', color: C.edv, at: 'Kullanıcı' }] },
  ], { host: [{ g: 'stop', e: 'ciddi' }, { at: 'teslim', g: 'point' }] }),
  beat('Yetkili servis sana', [
    { k: 'obj', o: 'person', color: '#5E6A94', x: 120, y: 90, s: 0.9 },
    { k: 'obj', o: 'bubble', text: '“Bu arıza kullanıcı hatası, ücreti ödemeden cihazı yapmayız.”', w: 900, x: 330, y: 90, at: 2 },
    { k: 'card', title: 'SENİN NET CEVABIN', lines: ['İlk altı ayda ispat yükü sizdedir, ücret onayı vermiyorum, kaşeli servis raporunuzu teslim edin.'], at: 'net cevap', x: 260, y: 460, w: 1240, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'NET CEVAP', color: C.green, at: 'teslim edin', x: 1180, y: 400, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] }),
  beat('Şimdi kanunun', [
    { k: 'big', text: '4 SEÇİMLİK HAK', x: 170, y: 380, size: 170, color: C.hi, at: 2 },
  ], { sfx: 'swish', host: [{ g: 'celebrate', e: 'mutlu' }] }),
  // ── 4 hak ──
  chapter('Gelelim asıl', { kicker: 'Gelelim asıl kısma', title: 'Dört seçimlik hakkından en avantajlısını seç', titleAt: 'dört' }),
  beat('Kanuna göre', [
    { k: 'card', title: 'ÜCRETSİZ ONARIM', at: 'onarımı', x: 170, y: 280, w: 760, accent: '#8A93AD' },
    { k: 'card', title: 'SIFIR MİSLİ İLE DEĞİŞİM', at: 'değişimini', x: 990, y: 280, w: 760, accent: C.green },
    { k: 'card', title: 'FATURA BEDELİ İADESİ', at: 'iadesini', x: 170, y: 560, w: 760, accent: C.blue },
    { k: 'slam', text: 'DOĞRUDAN SEÇ', at: 'doğrudan', x: 990, y: 600, size: 110, color: C.hi },
  ], { host: [{ g: 'explain' }, { at: 'doğrudan', g: 'thumbs', e: 'mutlu' }] }),
  ask('Sana da garantili', { question: 'Garantili cihazın için sana da "kullanıcı hatası" denip tamir faturası çıkarıldı mı?', hintAt: 'aşağıya' }),
  // ── hakem heyeti ──
  chapter('Bir diğer önemli', { kicker: 'Bir diğer önemli nokta', title: 'e-Devlet Tüketici Hakem Heyeti başvurusu', titleAt: 'Tüketici' }),
  search('e-Devlet’te Tüketici', { query: 'Tüketici Hakem Heyetlerine Başvuru', type: 'Tüketici', typeEnd: 'uygulamaya', result: { title: 'Tüketici Hakem Heyetlerine Başvuru', org: 'Ticaret Bakanlığı' }, click: 'Yeni' }),
  form('Faturandaki satıcı', {
    title: 'Yeni Başvuru',
    fields: [
      { label: 'Satıcı vergi no', value: '•••••••••• (faturadan)', at: 'vergi' },
      { label: 'Tutar', value: 'Fatura bedeli (temsilî)', at: 'tutarı' },
      { label: 'Talep türü', value: 'Ayıpsız Misli ile Değişim / Bedel İadesi', at: 'Ayıpsız' },
    ],
    save: { label: 'Devam', at: 'seç.' }, success: 'Talep seçildi',
  }),
  beat('Açıklama kutusuna', [
    { k: 'card', title: 'Açıklama', lines: ['İlk altı ayda arızalandı', '6502 madde 10: ispat yükü satıcıda'], x: 170, y: 260, w: 980, accent: C.blue, at: 0 },
    { k: 'chips', x: 170, y: 640, items: [{ text: 'FATURA (PDF)', color: C.edv, at: 'fatura' }, { text: 'SERVİS FORMU (PDF)', color: C.purple, at: 'servis formunu' }] },
    { k: 'obj', o: 'stamp', text: 'YÜKLE', color: C.green, at: 'yükle', x: 1240, y: 600, rot: -6, sfx: 'stamp' },
  ], { host: [{ g: 'explain' }, { at: 'yükle', g: 'thumbs', e: 'mutlu' }] }),
  guides('Çoğu rehber', ['6 ay kuralı', 'Ücret onayı yok', 'Hakem heyeti talebi']),
  checklist('Başvuru belgelerini', {
    title: 'GARANTİ HAKLARI KARTI',
    items: [
      { text: 'İlk 6 ay: ispat yükü satıcıda', at: 'Başvuru' },
      { text: 'Ücret onayı verme', at: 'belgelerini' },
      { text: 'İmzalı servis formu + fatura', at: '6 ay' },
      { text: 'Değişim ya da bedel iadesi seç', at: 'garanti' },
      { text: 'e-Devlet hakem heyeti başvurusu', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'BİLİRKİŞİ',
  }),
  midCta('Tek bir hak', { at: 'abone', next: 'BİLİRKİŞİ', Teaser: teaser('SATICI DİRENİRSE?', 'Bilirkişi ücretini kim öder?', 'SON ADIM') }),
  beat('Peki hakem heyeti', [
    { k: 'card', title: 'Bilirkişi ücretini kim öder?', at: 'bilirkişi', x: 200, y: 300, w: 900, accent: C.purple },
    { k: 'card', title: 'Satıcı direnirse?', at: 'direnirse', x: 200, y: 560, w: 900, accent: C.red },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Son olarak', { kicker: 'Son olarak', title: 'Ücretsiz bilirkişi incelemesi ve icra', titleAt: 'ücretsiz' }),
  beat('Heyet cihazı', [
    { k: 'obj', o: 'building', label: 'BİLİRKİŞİ', color: '#6B3FD1', x: 200, y: 300 },
    { k: 'slam', text: 'ÜCRETSİZ', at: 'ücretsiz', x: 760, y: 260, size: 130, color: C.green },
    { k: 'card', title: 'Satıcı uymazsa: kararla icra takibi', at: 'icra', x: 760, y: 520, w: 960, accent: C.edv },
  ], { host: [{ g: 'explain' }, { at: 'icra', g: 'slam', e: 'ciddi' }] }),
  beat('Süreç takvimi', [
    { k: 'slam', text: 'SÜREÇ TAKVİMİ', x: 170, y: 100, size: 120, color: C.hi },
    { k: 'card', title: 'ÜCRETSİZ BİLİRKİŞİ', lines: ['e-Devlet TÜBİS başvurusundan sonra'], at: 'bilirkişi', x: 170, y: 330, w: 760, accent: C.purple },
    { k: 'card', title: '2–4 AY', lines: ['Sıfır ürün değişimi ya da tam para iadesi kararı (ortalama)'], at: '2', x: 990, y: 330, w: 760, accent: C.green },
  ], { host: [{ g: 'explain' }] }),
  beat('Yetkili servisin', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'obj', o: 'bankcard', at: 'kredi kartı', x: 700, y: 340, s: 0.7 },
    { k: 'slam', text: '10 YILA KADAR GERİYE', at: '10', x: 640, y: 640, size: 90, color: C.hi },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'kredi kartı', g: 'point', e: 'saskin' }] }),
];
