/** VID_016 · e-Devlet'ten gizli dava, icra ve borç sorgulama (aylık rutin) — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
  id: 'VID_016', title: 'e-Devlet\'ten Gizli Borç, Dava ve İcra Nasıl Sorgulanır? Aylık Güvenlik Rutini', category: 'Hukuk / e-Devlet',
  steps: ['Dava dosyaları', 'İcra dosyaları', 'Vergi · radar · KYK', 'Adres kontrolü', 'UETS uyarısı'],
  speed: { hookEnd: 'göstereceğim', hook: 1.3, body: 1.1 },
  accent: { a: '#B91C1C', b: '#2563EB' },
  teaser: { text: 'Evrak açıldığı saniye SMS', from: 'çünkü tebligat', unlock: 'beşinci adım' },
  keywords: { icra: '#FCA5A5', dava: '#FCA5A5', tebligat: '#FCD34D', UETS: '#86EFAC' },
  thumb: { kicker: 'AYDA 1 KEZ', lines: [{ text: 'GİZLİ' }, { text: 'İCRA, DAVA', color: '#F87171' }, { text: 'VAR MI?' }], big: '⚖️', badge: '3 DAKİKA' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Haberin olmadan', title: 'Bloke', type: 'Hook', props: { mode: 'phone',
    beats: [{ text: 'Haberin olmadan açılan dava…', at: 'haberin olmadan' }, { text: 'MAAŞINA BLOKE gelmeden öğren', at: 'maaş hesabına', color: '#F87171' }, { text: 'Ayda bir: 5 kontrol', at: 'ayda bir', color: '#86EFAC' }],
    items: [{ icon: 'gavel', label: 'Hakkınızda dava açıldı', sub: 'UYAP', at: 'açılmış bir dava', color: '#F87171' }, { icon: 'doc', label: 'İcra dosyası kesinleşti', sub: 'İcra Dairesi', at: 'icra dosyası', color: '#F87171' }, { icon: 'lock', label: 'Maaş hesabına bloke', sub: 'Örnek Bank', at: 'bloke gelince', color: '#F87171' }] } },
  { id: 'S02', from: 'Çünkü tebligat', title: 'Muhtar', type: 'Hook', props: { mode: 'alarm', riser: false,
    beats: [{ text: 'Tebligat eski adreste muhtara bırakıldı', at: 'eski adresinde', color: '#FDE68A' }, { text: 'Sen görmesen bile', at: 'sen görmesen' }],
    reveal: { text: 'SÜRE BAŞLAR', at: 'itiraz süren', color: '#F87171', sub: '5. adımda kökten çözüm: ücretsiz SMS' } } },

  { id: 'S03', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'UYAP dava dosyalarını tara', icon: 'gavel', org: 'Adalet Bakanlığı' } },
  { id: 'S04', from: 'e-Devlet’e gir', title: 'Dava', type: 'Search', props: { portal: 'edevlet', query: 'Dava Dosyası Sorgulama', type: 'dava dosyası', typeEnd: 'yaz', resultsAt: 'adalet bakanlığı', click: 'hizmetini aç', results: [{ title: 'Dava Dosyası Sorgulama', org: 'Adalet Bakanlığı' }] } },
  { id: 'S05', from: 'Tarafı olduğun', title: 'Dosyalar', type: 'Table', props: { portal: 'edevlet', breadcrumb: 'Adalet Bakanlığı  ›  Dava Dosyası Sorgulama', title: 'Dava dosyalarınız',
    columns: ['Dosya no', 'Mahkeme', 'Tür', 'Durum'], widths: [1, 1.6, 1, 1],
    rows: [{ cells: ['2026/•••', 'Örnek Sulh Hukuk Mah.', 'Hukuk', { pill: 'Açık', tone: 'warn' }], at: 'açık veya' }],
    cols: [{ col: 0, at: 'dosya numarasını' }, { col: 1, at: 'mahkemesini' }] } },
  { id: 'S06', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'İcra dosyalarını kontrol et', icon: 'doc', variant: 'giant' } },
  { id: 'S07', from: 'Arama çubuğuna İcra', title: 'İcra', type: 'Search', props: { portal: 'edevlet', query: 'İcra Dosyası Sorgulama', type: 'icra dosyası', typeEnd: 'yaz', zoom: false } },
  { id: 'S08', from: 'Adına yeni açılmış', title: '7 gün', type: 'Statement', props: { lines: [{ text: 'Tebligatı bekleme', at: 'beklemeden', mark: ['bekleme'] }, { text: 'dosyaya hemen bak', at: 'dosya içeriğine', size: 56 }], big: { text: '7 GÜN', at: '7 günlük', color: '#DC2626', sub: 'itiraz süresi' }, icon: 'clock' } },
  { id: 'S09', from: 'Birçok kişi', title: 'Yanılgı', type: 'Compare', props: {
    wrong: { title: 'Yanılgı', items: ['“Bana kağıt gelmedi”', '“Demek ki tertemizim”'], at: 'birçok kişi' },
    right: { title: 'Gerçek', items: ['Muhtara bırakılan tek zarf yeter', '7 günlük itiraz süren yanar'], at: 'oysa' } } },
  { id: 'S10', from: 'Şimdi en çok gözden', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'En çok gözden kaçan ekran', at: 'en çok', mark: ['ekran'] }], icon: 'search', hits: ['kyk'] } },

  { id: 'S11', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'Gizli vergi, radar ve KYK borçlarına bak', icon: 'receipt' } },
  { id: 'S12', from: 'Arama çubuğuna Vergi', title: 'Vergi', type: 'Search', props: { portal: 'edevlet', query: 'Vergi Borcu Sorgulama', type: 'vergi borcu', typeEnd: 'yazıp', resultsAt: 'gelir idaresi', click: 'ekranını aç', results: [{ title: 'Vergi Borcu Sorgulama', org: 'Gelir İdaresi Başkanlığı' }] } },
  { id: 'S13', from: 'Ödemeyi unuttuğun', title: 'Borçlar', type: 'Table', props: { portal: 'edevlet', breadcrumb: 'Gelir İdaresi Başkanlığı  ›  Vergi Borcu Sorgulama', title: 'Borç dökümü',
    columns: ['Tür', 'Dönem', 'Tutar', 'Durum'], widths: [1.4, 1, 1, 1.2],
    rows: [{ cells: ['MTV', '2026/2', '•.••• TL', { pill: 'Gecikmede', tone: 'danger' }], at: 'mtv' }, { cells: ['Trafik cezası', '2026', '•.••• TL', { pill: 'Ödenmedi', tone: 'warn' }], at: 'trafik cezası' }, { cells: ['Köprü geçişi', '2026', '••• TL', { pill: 'Ödenmedi', tone: 'warn' }], at: 'köprü geçişi' }],
    note: 'Temsilî kayıtlar · e-haciz gelmeden gör' } },
  { id: 'S14', from: 'Sen e-Devlet’ten', title: 'Yorum', type: 'Question', props: { question: 'Bu üç ekranı en son ne zaman kontrol ettin?', comment: 'Unuttuğum radar cezası çıktı!', at: 'sen e-devlet’ten', commentAt: 'aşağıya' } },

  { id: 'S15', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'Yerleşim yeri adresini doğrula', icon: 'home', variant: 'giant' } },
  { id: 'S16', from: 'Yerleşim Yeri Bilgileri', title: 'Adres', type: 'Warn', props: { big: 'ADRESİN GÜNCEL Mİ?', title: 'Eski adresine bırakılan tebligat eline ulaşmış sayılır', body: 'Yerleşim Yeri Bilgileri Sorgulama ekranından kontrol et; yoksa itiraz hakkın yanar.', at: 'ikametgahının', tone: 'warn' } },
  { id: 'S17', from: 'Çoğu rehber', title: 'Kontrol listesi', type: 'Checklist', props: { title: 'Aylık güvenlik rutini', at: 'tek kartta',
    items: [{ text: 'Dava Dosyası Sorgulama', at: 'kritik noktaları' }, { text: 'İcra Dosyası Sorgulama', at: 'senin için' }, { text: 'Vergi Borcu Sorgulama', sub: 'MTV · trafik · köprü', at: 'aylık güvenlik' }, { text: 'Yerleşim yeri adresi güncel', at: 'ekran görüntüsünü' }] } },
  { id: 'S18', from: 'Hak kaybı', title: 'Abone', type: 'Cta', props: { text: 'Bu rehberi tekrar aramak zorunda kalma', at: 'abone ol' } },
  { id: 'S19', from: 'Peki her ay', title: 'Otomatik', type: 'Statement', props: { kicker: 'Peki ya…', lines: [{ text: 'Her ay ekran gezmek yerine', at: 'her ay' }, { text: 'evrak açıldığı saniye SMS?', at: 'ücretsiz sms', mark: ['SMS?'] }], icon: 'bell', hits: ['ücretsiz sms'] } },

  { id: 'S20', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'UETS ile otomatik uyarı kur', icon: 'bell' } },
  { id: 'S21', from: 'e-Devlet’te PTT', title: 'UETS', type: 'Form', props: { portal: { name: 'PTT · Ulusal Elektronik Tebligat Sistemi', brand: '#CA8A04', url: 'www.turkiye.gov.tr' }, title: 'UETS kaydı',
    fields: [{ label: 'Bildirim telefonu', value: '05•• ••• •• 21', at: 'sms bildirimini', mono: true }], checks: [{ label: 'SMS bildirimi açık', at: 'sms bildirimini' }], submit: { label: 'Kaydet', at: 'cebine mesaj' }, success: { title: 'UETS aktif', sub: 'Her tebligat anında SMS' } } },
  { id: 'S22', from: 'Bu üç kontrol', title: '3 dakika', type: 'Sms', props: { title: 'Toplam 3 dakika',
    messages: [{ from: 'UETS', text: 'Adınıza yeni elektronik tebligat ulaştırılmıştır.', at: 'uets’yi açtığın' }],
    verdict: { text: 'Her resmi evrak aynı saniye cebinde', at: 'aynı saniye', tone: 'ok' } } },
  { id: 'S23', from: 'Adına açılmış gizli', title: 'Sıradaki', type: 'Statement', props: { kicker: 'Tamamlandı', lines: [{ text: 'Gizli borçları taradın', at: 'adına açılmış', mark: ['taradın'] }, { text: 'Sırada: paravan şirket kilidi', at: 'paravan', size: 54 }], big: { text: 'MERSİS', at: 'mersis', color: '#DC2626', sub: '1 dakikada kilit' }, icon: 'shield' } },
];
