/** VID_014 · Kredi kartı izinsiz çekim ve ters ibraz (chargeback) — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, table } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_014',
  title: 'Kredi Kartı İzinsiz Çekim ve Chargeback (Ters İbraz) Nasıl Yapılır? Adım Adım İade',
  category: 'Bankacılık · Ters ibraz',
  speed: { hookEnd: 'hızlı geri alıyor', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'KREDİ KARTI', lines: [{ text: 'İZİNSİZ ÇEKİM?' }, { text: 'PARANI GERİ AL', tone: 'gold' }, { text: '3D SECURE KURALI', tone: 'red' }], badge: 'TERS İBRAZ', coins: true },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('Telefonuna bir bildirim', [
    { k: 'obj', o: 'phone', head: 'Bildirim', text: 'Kartınızdan harcama yapıldı', x: 1150, y: 160, s: 0.85 },
    { k: 'slam', text: 'BİLDİRİM!', x: 170, y: 120, size: 150, color: C.red },
  ], { sfx: 'notify', host: [{ g: 'stop', e: 'saskin' }] }),
  beat('Hiç girmediğin', [
    { k: 'obj', o: 'bankcard', x: 260, y: 360, s: 0.8 },
    { k: 'flow', at: 4, from: [560, 520], to: [1500, 300], n: 10 },
    { k: 'slam', text: 'BİNLERCE LİRA ÇEKİLDİ', at: 'binlerce', x: 170, y: 100, size: 100, color: C.red },
  ], { shake: true, sfx: 'impact', host: [{ g: 'facepalm', e: 'uzgun' }] }),
  beat('Panikle sadece', [
    { k: 'obj', o: 'phone', head: 'Banka', text: 'Bekleyiniz…', x: 260, y: 160, s: 0.85 },
    { k: 'obj', o: 'stamp', text: 'YETMEZ', at: 'yetmez', x: 300, y: 440, rot: -8, sfx: 'stamp' },
    { k: 'slam', text: 'TERS İBRAZ', at: 'ters', x: 760, y: 300, size: 140, color: C.hi },
    { k: 'slam', text: 'AYLARCA SÜRÜNÜR', at: 'aylarca', x: 760, y: 540, size: 90, color: C.red },
  ], { host: [{ g: 'shrug', e: 'suphe' }] }),
  beat('Özellikle 3D Secure', [
    { k: 'obj', o: 'shield', x: 260, y: 300 },
    { k: 'slam', text: '3D SECURE KURALI', x: 680, y: 300, size: 120, color: C.hi },
    { k: 'slam', text: 'ÇOK DAHA HIZLI', at: 'hızlı', x: 680, y: 520, size: 110, color: C.green },
  ], { sfx: 'riser', host: [{ g: 'thumbs', e: 'goz-kirp' }] }),
  // ── kartı kapat ──
  chapter('Öncelikle', { kicker: 'Öncelikle', title: 'Kartı saniyeler içinde kalıcı kapat', titleAt: 'kartı' }),
  table('Bilgin dışında', {
    brand: 'Mobil Şube', title: 'Kartlarım · Kart Ayarları', columns: ['Seçenek', 'Durum'], widths: [60, 40],
    rows: [
      { cells: ['İnternet alışverişine kapat', { pill: 'Yetmez', tone: 'warn' }], at: 'internete' },
      { cells: ['Kayıp / Çalıntı (kalıcı iptal)', { pill: 'Seç', tone: 'danger' }], at: 'Kayıp' },
      { cells: ['Yeni kart talebi', { pill: 'Talep et', tone: 'ok' }], at: 'yeni kart' },
    ],
    focus: { row: 1, at: 'kalıcı' }, slam: { text: 'ART ARDA ÇEKİM KESİLİR', at: 'art arda' },
  }),
  // ── itiraz formu ──
  chapter('Bunun yanında', { kicker: 'Bunun yanında', title: 'İşlem dönem içine düşünce itiraz formu aç', titleAt: 'dönem' }),
  form('Harcama provizyondan', {
    brand: 'Mobil Şube', title: 'Harcama İtirazı',
    fields: [
      { label: 'İşlem', value: 'Dönem İçi Hareketler · ••.••.2025 (temsilî)', at: 'Dönem' },
      { label: 'Kanal', value: 'Uygulama ya da imzalı dilekçe → destek e-postası', at: 'dilekçesini' },
      { label: 'Gerekçe', value: 'Kart bilgim dışında harcama yapıldı', at: 'Kart bilgim' },
    ],
    save: { label: 'Gönder', at: 'işaretle' }, success: 'İtiraz kaydedildi',
  }),
  beat('Banka temsilcisi', [
    { k: 'obj', o: 'person', color: '#5E6A94', x: 120, y: 90, s: 0.9 },
    { k: 'obj', o: 'bubble', text: '“Kart şifrenizle işlem yapılmış, iade çıkmaz.”', w: 860, x: 330, y: 90, at: 2 },
    { k: 'card', title: 'SENİN NET CEVABIN', lines: ['İşlem 3D Secure SMS onayım olmadan gerçekleşmiştir, harcama itirazımı yazılı olarak kayıt altına alın.'], at: 'net cevap', x: 260, y: 460, w: 1240, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'NET CEVAP', color: C.green, at: 'alın', x: 1180, y: 400, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] }),
  // ── 3D secure ──
  chapter('Gelelim asıl', { kicker: 'Gelelim asıl kısma', title: '3D Secure kuralını dilekçeye mutlaka yaz', titleAt: '3D', tone: 'red' }),
  beat('Telefonuna 3D Secure', [
    { k: 'obj', o: 'phone', head: 'SMS', text: '3D Secure şifresi: — gelmedi', x: 240, y: 160, s: 0.85 },
    { k: 'obj', o: 'doc', title: 'YARGITAY KARARLARI', at: 'Yargıtay', x: 760, y: 260 },
    { k: 'card', title: 'Güvenlik zaafı bankaya ait', at: 'bankaya', x: 1100, y: 300, w: 680, accent: C.green },
    { k: 'slam', text: 'AÇIKÇA VURGULA', at: 'vurgula', x: 1100, y: 620, size: 90, color: C.hi },
  ], { host: [{ g: 'explain' }, { at: 'vurgula', g: 'point', e: 'ciddi' }] }),
  ask('Senin veya bir', { question: 'Senin ya da bir yakınının kartından habersiz çekim yapıldı mı? Banka ne kadar sürede iade etti?', hintAt: 'aşağıya' }),
  // ── süre ──
  chapter('Bir diğer önemli', { kicker: 'Bir diğer önemli nokta', title: 'Süreyi kaçırma', titleAt: 'süreyi' }),
  beat('Ters ibraz başvurusu', [
    { k: 'big', text: '120 GÜN', at: '120', x: 170, y: 260, size: 220, color: C.hi },
    { k: 'card', title: 'Uluslararası kart kurallarına göre genellikle', at: 'uluslararası', x: 170, y: 540, w: 900, accent: C.blue },
    { k: 'card', title: 'İLK 30 GÜN', lines: ['Süreci çok hızlandırır'], at: '30', x: 1140, y: 300, w: 620, accent: C.green },
  ], { host: [{ g: 'explain' }, { at: '30', g: 'thumbs', e: 'mutlu' }] }),
  guides('Çoğu rehber', ['Kalıcı iptal', 'Doğru gerekçe', '3D Secure vurgusu']),
  checklist('Acil müdahale', {
    title: 'TERS İBRAZ KONTROL KARTI',
    items: [
      { text: 'Kayıp/Çalıntı ile kalıcı iptal', at: 'Acil' },
      { text: 'Dönem içine düşünce itiraz', at: 'müdahale' },
      { text: 'Doğru gerekçeyi seç', at: 'sırasını' },
      { text: '3D Secure yok → yaz', at: 'ters ibraz' },
      { text: 'İlk 30 gün içinde başvur', at: 'kontrol' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'B PLANI',
  }),
  midCta('Bu tür acil', { at: 'abone', next: 'B PLANI', Teaser: teaser('BANKA REDDEDERSE?', 'Hangi ücretsiz hakem heyetine gideceksin?', 'B PLANI') }),
  beat('Peki banka harcama', [
    { k: 'obj', o: 'stamp', text: 'RET', x: 260, y: 320, rot: -8, sfx: 'stamp' },
    { k: 'slam', text: 'ÜCRETSİZ ÜST HAKEM?', at: 'ücretsiz', x: 700, y: 420, size: 100, color: C.hi },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Son olarak', { kicker: 'Son olarak', title: 'Banka reddederse B planı', titleAt: 'banka' }),
  beat('Banka itirazına', [
    { k: 'chips', x: 200, y: 300, items: [{ text: 'İTİRAZ FORMU', color: C.blue, at: 'itiraz formu' }, { text: 'EKSTRE', color: C.purple, at: 'ekstre' }, { text: 'SAVCILIK TUTANAĞI', color: C.edv, at: 'savcılık' }] },
    { k: 'obj', o: 'building', label: 'TBB HAKEM HEYETİ', color: '#6B3FD1', at: 'Türkiye', x: 1180, y: 280 },
    { k: 'slam', text: 'ÜCRETSİZ · PARAN GERİ', at: 'paranı', x: 200, y: 560, size: 100, color: C.green },
  ], { host: [{ g: 'explain' }, { at: 'paranı', g: 'celebrate', e: 'mutlu' }] }),
  beat('Süreç takvimi', [
    { k: 'slam', text: 'SÜREÇ TAKVİMİ', x: 170, y: 100, size: 120, color: C.hi },
    { k: 'card', title: '30–45 GÜN', lines: ['Bankalar ters ibraz incelemesini genellikle tamamlar'], at: '30', x: 170, y: 330, w: 760, accent: C.blue },
    { k: 'card', title: '60–90 GÜN', lines: ['Haksız ret: TBB Hakem Heyeti bağlayıcı karar (ortalama)'], at: '60', x: 990, y: 330, w: 760, accent: C.green },
  ], { host: [{ g: 'explain' }] }),
  beat('Kredi kartındaki izinsiz', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'obj', o: 'bankcard', at: 'ekstreni', x: 700, y: 320, s: 0.7 },
    { k: 'slam', text: 'AİDAT · 10 YIL GERİYE', at: 'aidatlarını', x: 640, y: 620, size: 90, color: C.hi },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'aidatlarını', g: 'point', e: 'saskin' }] }),
];
