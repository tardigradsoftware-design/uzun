/** VID_017 · Gizli dijital abonelikler ve iade — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
  id: 'VID_017', title: 'Gizli Abonelikler Nasıl İptal Edilir ve Para İadesi Alınır? (iPhone, Android ve Kredi Kartı)', category: 'Dijital tüketici / Bankacılık',
  steps: ['Mağaza abonelikleri', 'Banka katmanı', 'Son ödeme iadesi', 'Banka itirazı', 'Sanal kart'],
  speed: { hookEnd: 'çekimler sürer', hook: 1.3, body: 1.1 },
  accent: { a: '#DB2777', b: '#2563EB' },
  teaser: { text: 'Bir daha sürpriz çekim yok: kalıcı kalkan', from: 'çoğu kişi', unlock: 'beşinci adım' },
  keywords: { abonelik: '#F9A8D4', iptal: '#FCA5A5', iade: '#86EFAC', 'sanal kart': '#93C5FD' },
  thumb: { kicker: 'HER AY ÇEKİLİYOR', lines: [{ text: 'GİZLİ' }, { text: 'ABONELİKLER', color: '#F472B6' }, { text: 'İPTAL!' }], big: '₺', badge: 'iPhone · Android' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Ücretsiz deneme', title: 'Gizli çekim', type: 'Hook', props: { mode: 'phone',
    beats: [{ text: '“Ücretsiz deneme” bitmedi…', at: 'ücretsiz deneme' }, { text: 'HER AY HABERSİZCE ÇEKİLİYOR', at: 'habersizce', color: '#F87171' }],
    items: [{ icon: 'card', label: '−249,99 TL · Fotoğraf Pro', sub: 'Kart çekimi', at: 'dijital uygulamalar', color: '#F87171' }, { icon: 'card', label: '−189,99 TL · Fitness+', sub: 'Kart çekimi', at: 'her ay', color: '#F87171' }, { icon: 'card', label: '−399,00 TL · AI Asistan', sub: 'Kart çekimi', at: 'yüzlerce lira', color: '#F87171' }] } },
  { id: 'S02', from: 'Tüm gizli abonelikleri', title: '5 adım', type: 'Hook', props: { mode: 'reveal', riser: false,
    beats: [{ text: 'Kökünden temizle', at: 'kökünden', color: '#F9A8D4' }, { text: 'son ödemeyi GERİ AL', at: 'son ödemeyi', color: '#4ADE80' }],
    reveal: { text: '₺ İADE', at: 'geri alma', color: '#4ADE80', sub: '5 net adım' } } },
  { id: 'S03', from: 'Çoğu kişi', title: 'Banka katmanı', type: 'Hook', props: { mode: 'split', riser: false,
    beats: [{ text: 'Uygulamayı silmek YETMEZ', at: 'telefondan silince', color: '#F87171' }, { text: 'Banka katmanını kapat', at: 'banka katmanını', color: '#FDE68A' }],
    items: [{ icon: 'x', label: 'Uygulamayı sil', sub: 'Abonelik sürer', at: 'uygulamayı telefondan', color: '#F87171' }, { icon: 'bank', label: 'Banka katmanı', sub: 'Çekim izni kapanır', at: 'ikinci adımda', color: '#4ADE80' }] } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'Uygulama mağazasından abonelikleri kapat', icon: 'phone' } },
  { id: 'S05', from: 'Sadece uygulamayı', title: 'Menü yolu', type: 'Compare', props: {
    wrong: { title: 'iPhone', items: ['Ayarlar', 'Apple Kimliği (en üstte)', 'Abonelikler'], at: 'iphone’da' },
    right: { title: 'Android', items: ['Google Play Store → profil', 'Ödemeler ve Abonelikler', 'Abonelikler sekmesi'], at: 'android’de' } } },
  { id: 'S06', from: 'Aktif listedeki', title: 'İptal et', type: 'Phone', props: { app: 'Abonelikler', appColor: '#DB2777',
    items: [{ title: 'Fotoğraf Pro', sub: 'Yenilenme: 03.12', right: '249,99 ₺', at: 'aktif listedeki' }, { title: 'Fitness+', sub: 'Yenilenme: 07.12', right: '189,99 ₺', at: 'kullanmadığın' }, { title: 'AI Asistan', sub: 'Yenilenme: 11.12', right: '399,00 ₺', at: 'her uygulamanın' }],
    tap: { item: 0, at: 'aboneliği iptal', action: 'Aboneliği İptal Et' }, side: [{ icon: 'x', title: 'Kullanmadığın her abonelik', sub: 'tek tek iptal', at: 'aboneliği iptal', color: '#DC2626' }, { icon: 'calendar', title: 'Bitiş tarihini gör', at: 'bitiş tarihini' }] } },
  { id: 'S07', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Web sitesi çekimlerini bankadan kes', icon: 'bank', variant: 'giant' } },
  { id: 'S08', from: 'Uygulama mağazası dışındaki', title: 'Tekrarlayan ödeme', type: 'Phone', props: { app: 'Örnek Bank · Tekrarlayan Ödemeler', appColor: '#1E40AF',
    items: [{ title: 'SPOR-SITE.COM', sub: 'Aylık çekim izni', right: 'Kapat', tone: 'danger', at: 'spor' }, { title: 'DESIGN-TOOL', sub: 'Aylık çekim izni', right: 'Kapat', tone: 'danger', at: 'tasarım' }, { title: 'AI-SITE.IO', sub: 'Aylık çekim izni', right: 'Kapat', tone: 'danger', at: 'yapay zeka' }],
    tap: { item: 0, at: 'çekim iznini kapat', action: 'Tüm izinler kapatıldı' }, side: [{ icon: 'card', title: 'Kartlarım → Kart Ayarları', at: 'kartlarım' }, { icon: 'refund', title: 'Abonelik / Tekrarlayan Ödeme', sub: 'Yönetimi', at: 'tekrarlayan ödeme' }] } },
  { id: 'S09', from: 'Dijital platform', title: 'Net cevap', type: 'Compare', props: {
    wrong: { title: 'Platform', items: ['“Otomatik yenilendi”', '“Politikamız gereği iade yok”'], at: 'dijital platform' },
    right: { title: 'Senin cevabın', items: ['“Açık onayım olmadan yenilendi”', '“Aksi halde ters ibraz başlatırım”'], at: 'vereceğin net' } } },
  { id: 'S10', from: 'Şimdi iade', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'İadeyi iste', at: 'iade isteme', mark: ['İadeyi'] }], icon: 'refund', hits: ['iade isteme'] } },

  { id: 'S11', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'Yeni yenilenen ödemeyi geri iste', icon: 'refund' } },
  { id: 'S12', from: 'Haberin olmadan son', title: '48 saat', type: 'Flow', props: { title: 'Son 48 saatte çekildiyse',
    nodes: [{ icon: 'clock', title: '48 saat içinde', at: '48 saat' }, { icon: 'phone', title: 'Apple: reportaproblem', sub: '“Yenilemek istemedim”', at: 'reportaproblem' }, { icon: 'phone', title: 'Google Play', sub: 'Sorun Bildir → İade Talep Et', at: 'google play’de', color: '#16A34A' }] } },
  { id: 'S13', from: 'Senin kart ekstrende', title: 'Yorum', type: 'Question', props: { question: 'Unuttuğun bir uygulama aylarca para çekti mi?', comment: '8 ay fark etmemişim, iptal ettim', at: 'senin kart', commentAt: 'aşağıya' } },

  { id: 'S14', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'Site iade etmezse banka itirazı', icon: 'gavel', variant: 'giant' } },
  { id: 'S15', from: 'Yabancı bir web', title: 'İtiraz', type: 'Form', props: { portal: 'banka', breadcrumb: 'Kartlar  ›  Harcama İtirazı', title: 'Harcama itirazı · ters ibraz',
    fields: [{ label: 'İşlem', value: 'AI-SITE.IO · 399,00 TL', at: 'yabancı bir' }, { label: 'Ek', value: 'İptal ekran görüntüsü.png', at: 'iptal ekran' }], submit: { label: 'Ters ibraz başlat', at: 'ters ibraz başlat' }, success: { title: 'İtiraz alındı' } } },
  { id: 'S16', from: 'Çoğu rehber', title: 'Temizlik kartı', type: 'Checklist', props: { title: 'Gizli abonelik temizleme kartı', at: 'tek kartta',
    items: [{ text: 'Mağaza: Abonelikler → İptal Et', at: 'kritik noktaları' }, { text: 'Banka: tekrarlayan ödeme izinleri', at: 'senin için' }, { text: '48 saat: iade iste', at: 'tüm iptal yollarını' }, { text: 'Site direnirse: ters ibraz', at: 'ekran görüntüsünü' }] } },
  { id: 'S17', from: 'Yarın karşına', title: 'Abone', type: 'Cta', props: { text: 'Hukuki tuzaklarda hazırlıksız yakalanma', at: 'abone ol' } },
  { id: 'S18', from: 'Bir daha hiçbir', title: 'Kalkan', type: 'Statement', props: { kicker: 'Son kalkan', lines: [{ text: 'Bir daha sürpriz çekim yok', at: 'sürpriz çekim', mark: ['yok'] }], icon: 'shield', hits: ['kalıcı kalkanı'] } },

  { id: 'S19', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'Kalıcı sanal kart kalkanı', icon: 'card' } },
  { id: 'S20', from: 'Bundan sonra', title: 'Sanal kart', type: 'Compare', props: {
    wrong: { title: 'Ana kart', items: ['Deneme üyeliğine girme', 'Sürpriz çekim riski'], at: 'ana kartını' },
    right: { title: 'Sanal kart', items: ['Limiti sadece kullanırken aç', 'Sürpriz çekim biter'], at: 'sanal kart' } } },
  { id: 'S21', from: 'Süreç takvimi', title: 'Takvim', type: 'Timeline', props: { title: 'Süreç takvimi',
    points: [{ label: 'Mağaza iadesi', sub: '3–7 iş günü', tone: 'ok', at: '3 ila' }, { label: 'Banka itirazı', sub: '30–45 gün', tone: 'warn', at: '30 ila' }, { label: 'Sonuç', sub: 'Para kartına döner', tone: 'ok', at: 'sonuçlanır' }] } },
  { id: 'S22', from: 'Unutulan dijital', title: 'Sıradaki', type: 'Statement', props: { kicker: 'Tamamlandı', lines: [{ text: 'Gizli abonelikler kapandı', at: 'unutulan dijital', mark: ['kapandı'] }, { text: 'Sırada: izinsiz çekime ters ibraz', at: 'izinsiz çekim', size: 54 }], big: { text: 'TERS İBRAZ', at: 'ters ibraz başlatman', color: '#2563EB', sub: 'kuruşuna kadar' }, icon: 'card' } },
];
