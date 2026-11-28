/** VID_011 · İzinsiz reklam SMS/aramaları (İYS) — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

const IYS = { name: 'İYS · Vatandaş Paneli', brand: '#0F766E', url: 'vatandas.iys.org.tr' };
export const META: Meta = {
  id: 'VID_011', title: 'İzinsiz Reklam SMS ve Aramaları Nasıl Engellenir? e-Devlet İYS ve Şikayet Rehberi', category: 'Dijital haklar / Tüketici',
  steps: ['İYS’ye gir', 'İzinleri gör', 'RED’e çek', 'Şikayet et', 'Spam B planı'],
  speed: { hookEnd: 'göstereceğim', hook: 1.3, body: 1.1 },
  accent: { a: '#0D9488', b: '#DC2626' },
  teaser: { text: 'Yasa dışı bahis SMS’i nasıl durur?', from: 'ancak izinleri', unlock: 'beşinci adım' },
  keywords: { İYS: '#5EEAD4', RED: '#FCA5A5', reklam: '#FCD34D', ceza: '#FCA5A5' },
  thumb: { kicker: 'REKLAM SMS’İ', lines: [{ text: 'TEK' }, { text: 'TIKLA', color: '#5EEAD4' }, { text: 'SUSTUR' }], big: '🔕', badge: 'e-DEVLET İYS' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Gün içinde', title: 'Spam yağmuru', type: 'Hook', props: { mode: 'phone',
    beats: [{ text: 'Bitmeyen reklam SMS’leri', at: 'gün içinde' }, { text: 'TEK SEFERDE KAPAT', at: 'tek seferde', color: '#5EEAD4' }, { text: 'Yasağı delene CEZA', at: 'yasağı delen', color: '#F87171' }],
    items: [{ icon: 'phone', label: 'Kampanya! %70 indirim…', sub: '0850 ••• •• ••', at: 'reklam aramalarını', color: '#FBBF24' }, { icon: 'msg', label: 'Size özel kredi fırsatı', sub: 'SMS', at: 'kampanya sms', color: '#FBBF24' }, { icon: 'msg', label: 'Son gün! Hemen tıkla', sub: 'e-posta', at: 'pazarlama e-postalarını', color: '#FBBF24' }] } },
  { id: 'S02', from: 'Beş net', title: '5 adım', type: 'Hook', props: { mode: 'stack', riser: false,
    beats: [{ text: '5 net adım', at: 'beş net', color: '#5EEAD4' }],
    items: [{ icon: 'search', label: 'İYS', at: 'beş net' }, { icon: 'phone', label: 'İzinler', at: 'adımda' }, { icon: 'x', label: 'RED', at: 'süreci' }, { icon: 'gavel', label: 'Şikayet', at: 'eksiksiz' }, { icon: 'shield', label: 'Spam', at: 'anlatıyorum' }] } },
  { id: 'S03', from: 'Ancak izinleri', title: 'Ceza', type: 'Hook', props: { mode: 'alarm', riser: false,
    beats: [{ text: 'Kapatmak bazen yetmez', at: 'bazen yetmiyor' }, { text: 'Reddettin ama hâlâ arıyorlar?', at: 'reddettiğin halde', color: '#FDE68A' }],
    reveal: { text: 'AĞIR CEZA', at: 'ağır ceza', color: '#F87171', sub: '4. adımda' } } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'İYS sistemine e-Devlet’ten gir', icon: 'search' } },
  { id: 'S05', from: 'turkiye.gov.tr adresine', title: 'Arama', type: 'Search', props: { portal: 'edevlet', query: 'Ticari Elektronik İleti Yönetim Sistemi', type: 'ticari elektronik', typeEnd: 'yaz', resultsAt: 'ticaret bakanlığı', click: 'hizmete tıkla', results: [{ title: 'Ticari Elektronik İleti Yönetim Sistemi (İYS)', org: 'Ticaret Bakanlığı' }] } },
  { id: 'S06', from: 'Açılan sayfada', title: 'Panel', type: 'Statement', props: { lines: [{ text: 'Uygulamaya Git', at: 'uygulamaya git', mark: ['Git'] }, { text: 'İYS vatandaş paneline geç', at: 'vatandaş paneline', size: 56 }], icon: 'arrow', hits: ['vatandaş paneline'] } },
  { id: 'S07', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Numaranı seç, tüm izinleri gör', icon: 'phone', variant: 'giant' } },
  { id: 'S08', from: 'Üst menüden', title: 'İzinler', type: 'Table', props: { portal: IYS, breadcrumb: 'İletişim Adreslerim  ›  İzinleri Yönet', title: '05•• ••• •• 21 · izinler',
    columns: ['Marka', 'Arama', 'Mesaj', 'E-posta'], widths: [1.6, 1, 1, 1],
    rows: [{ cells: ['Örnek Market', { pill: 'ONAY', tone: 'warn' }, { pill: 'ONAY', tone: 'warn' }, { pill: 'ONAY', tone: 'warn' }], at: 'izinleri yönet' }, { cells: ['Örnek Giyim', { pill: 'ONAY', tone: 'warn' }, { pill: 'ONAY', tone: 'warn' }, '—'], at: 'bugüne kadar' }, { cells: ['Örnek Banka', { pill: 'ONAY', tone: 'warn' }, { pill: 'ONAY', tone: 'warn' }, { pill: 'ONAY', tone: 'warn' }], at: 'tüm markalar' }],
    note: 'Temsili eğitim ekranı' } },
  { id: 'S09', from: 'Çağrı merkezi sana', title: 'Söze güvenme', type: 'Compare', props: {
    wrong: { title: 'Çağrı merkezi', items: ['“Numaranızı sildik”', '“Bir daha aranmazsınız”'], at: 'çağrı merkezi' },
    right: { title: 'Gerçek', items: ['İYS’de izin açıksa arama sürer', 'Resmî ekrana güven'], at: 'sözlü söze' } } },
  { id: 'S10', from: 'Şimdi tüm onayları', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'Tüm onaylar tek seferde', at: 'tüm onayları' }], big: { text: 'RED', at: 'red konumuna', color: '#DC2626' }, icon: 'x' } },

  { id: 'S11', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'Onayları RED konumuna çek', icon: 'x', color: '#DC2626' } },
  { id: 'S12', from: 'İstemediğin her markanın', title: 'RED', type: 'Form', props: { portal: IYS, breadcrumb: 'İzinleri Yönet  ›  Örnek Market', title: 'Örnek Market · izin durumu',
    fields: [], checks: [{ label: 'Arama: ONAY → RED', at: 'arama' }, { label: 'Mesaj: ONAY → RED', at: 'mesaj' }, { label: 'E-posta: ONAY → RED', at: 'e-posta kutucuklarının' }], submit: { label: 'Kaydet', at: 'kaydet' }, success: { title: 'İzinler RED', sub: 'Kaydedildi' } } },
  { id: 'S13', from: 'Yasal olarak', title: '3 iş günü', type: 'Statement', props: { lines: [{ text: 'Şirketler uygulamak zorunda', at: 'yasal olarak', mark: ['zorunda'] }], big: { text: '3 İŞ GÜNÜ', at: 'üç iş', color: '#0D9488', sub: 'en geç' }, icon: 'clock' } },
  { id: 'S14', from: 'Seni en çok', title: 'Yorum', type: 'Question', props: { question: 'Seni en çok hangi sektörün reklamları bunaltıyor?', comment: 'Kredi kartı teklifleri bitmiyordu!', at: 'seni en çok', commentAt: 'aşağıya' } },

  { id: 'S15', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'Hâlâ mesaj atan firmayı şikayet et', icon: 'gavel', variant: 'giant' } },
  { id: 'S16', from: 'Üç iş günü geçtikten', title: 'Kanıt', type: 'Sms', props: { title: 'RED’den sonra yine gelirse',
    messages: [{ from: 'ORNEKMARKET · 14:32', text: 'Hafta sonu mega indirim! Hemen tıkla…', at: 'tekrar reklam', scam: true }],
    verdict: { text: 'Tarih · saat · başlık: ekran görüntüsü al', at: 'ekran görüntüsü al', tone: 'warn' } } },
  { id: 'S17', from: 'e-Devlet arama çubuğuna', title: 'Şikayet', type: 'Search', props: { portal: 'edevlet', query: 'Ticari Elektronik İleti Şikayet Sistemi', type: 'ticari elektronik', typeEnd: 'yaz', resultsAt: 'yeni şikayet', click: 'yükleyip', results: [{ title: 'Ticari Elektronik İleti Şikayet Sistemi', org: 'Ticaret Bakanlığı' }] } },
  { id: 'S18', from: 'Çoğu rehber', title: 'Kontrol kartı', type: 'Checklist', props: { title: 'İYS kontrol kartı', at: 'tek kartta',
    items: [{ text: 'e-Devlet → İYS → Uygulamaya Git', at: 'kritik noktaları' }, { text: 'İletişim Adreslerim → İzinleri Yönet', at: 'senin için' }, { text: 'Arama · Mesaj · E-posta: RED', sub: '3 iş günü kuralı', at: 'şikayet sırasını' }, { text: 'İhlalde: İleti Şikayet Sistemi', at: 'ekran görüntüsünü' }] } },
  { id: 'S19', from: 'Hak kaybı', title: 'Abone', type: 'Cta', props: { text: 'Bu rehberi tekrar aramak zorunda kalma', at: 'abone ol' } },
  { id: 'S20', from: 'İYS ekranında hiç', title: 'Bahis spam', type: 'Statement', props: { kicker: 'Peki ya…', lines: [{ text: 'İYS’de görünmeyen bahis SMS’leri?', at: 'yasa dışı', mark: ['bahis'] }], icon: 'alert', hits: ['yabancı spam'] } },

  { id: 'S21', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'Yasa dışı bahis ve yabancı spam için B planı', icon: 'shield' } },
  { id: 'S22', from: 'İYS’de çıkmayan', title: 'BTK', type: 'Flow', props: { nodes: [{ icon: 'phone', title: 'Telefonda spam bildir', sub: 'engelle', at: 'spam bildirimiyle' }, { icon: 'doc', title: 'Ekran görüntüsü', at: 'ekran görüntüsüyle' }, { icon: 'shield', title: 'BTK Tüketici Şikayet', sub: 'hatların kapatılması', at: 'btk tüketici', color: '#16A34A' }] } },
  { id: 'S23', from: 'Süreç takvimi', title: 'Takvim', type: 'Timeline', props: { title: 'Süreç takvimi',
    points: [{ label: 'İYS’de RED', at: 'iys üzerinden' }, { label: '3 iş günü', sub: 'Hukuken bağlayıcı', tone: 'ok', at: '3 iş' }, { label: 'İhlal = idari ceza', sub: 'Ticaret Bakanlığı', tone: 'danger', at: 'idari ceza' }] } },
  { id: 'S24', from: 'Telefon numaranı', title: 'Sıradaki', type: 'Statement', props: { kicker: 'Tamamlandı', lines: [{ text: 'Numaran temizlendi', at: 'telefon numaranı', mark: ['temizlendi'] }, { text: 'Sırada: adına şirket kurulmasını engelle', at: 'adına şirket', size: 54 }], big: { text: 'MERSİS', at: 'mersis', color: '#DC2626', sub: '1 dakikada kilit' }, icon: 'shield' } },
];
