/** VID_002 · MERSİS güvenlik kilidi — kurgu verisi (zamanlar seslendirmedeki ifadelerdir). */
import type { BoardEntry, Meta } from '../../library/board';

const MERSIS = { name: 'MERSİS · Kısıtlama İşlemleri', brand: '#B91C1C', url: 'www.turkiye.gov.tr' };
const RED = '#F87171';

export const META: Meta = {
  id: 'VID_002', title: 'e-Devlet MERSİS Güvenlik Kilidi Nasıl Açılır? Adına Şirket Açılmasını Önleme Rehberi', category: 'Dijital güvenlik / Ticaret sicili',
  steps: ['Güvenli giriş', 'MERSİS hizmeti', 'İki kutucuk', 'Onay ve kilit', 'Kaldırma / B planı'],
  speed: { hookEnd: 'bırakıyor', hook: 1.3, body: 1.1 },
  accent: { a: '#DC2626', b: '#2563EB' },
  teaser: { text: 'Adına şirket açılmışsa ne yapacaksın?', from: 'bu işlem bir dakika', unlock: 'beşinci adım' },
  keywords: { MERSİS: '#FCA5A5', Ortak: '#FCD34D', Yetkili: '#FCD34D', kilit: '#86EFAC' },
  thumb: { kicker: 'e-DEVLET', lines: [{ text: 'ADINA' }, { text: 'ŞİRKET', color: '#F87171' }, { text: 'AÇILMASIN!' }], big: '🔒', badge: '1 DAKİKA' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Kimlik bilgilerin', title: 'Alarm', type: 'Hook', props: { mode: 'alarm',
    beats: [{ text: 'Kimliğin başkasının elinde mi?', at: 'kimlik' }, { text: 'Haberin bile olmadan…', at: 'haberin' }, { text: 'borçlu şirkete ORTAK', at: 'borçlu', color: RED }],
    reveal: { text: 'ADINA ŞİRKET', at: 'adına şirket', color: RED, sub: 'kurulabilir' },
    items: [{ icon: 'id', label: 'Kimlik', sub: 'veri sızıntısı', at: 'veri sızıntısında', color: RED }, { icon: 'doc', label: 'Fotokopi', sub: 'başkasının elinde', at: 'fotokopi', color: '#FBBF24' }] } },
  { id: 'S02', from: 'Bu ağır riski', title: '1 dakikada kilit', type: 'Hook', props: { mode: 'countdown', riser: false,
    beats: [{ text: 'Bu riski tamamen kilitle', at: 'bu ağır' }, { text: 'sadece 1 dakikada', at: 'sadece', color: '#FDE68A' }],
    count: { from: 60, to: 0, at: 'bir dakikada', until: 'beş net', suffix: ' sn' }, reveal: { text: '5 NET ADIM', at: 'beş net', color: '#FDE68A' } } },
  { id: 'S03', from: 'Bu işlem bir dakika', title: 'Kritik hata', type: 'Hook', props: { mode: 'split', riser: false,
    beats: [{ text: 'Üçüncü adımda DİKKAT', at: 'üçüncü adımda', color: '#FDE68A' }, { text: 'Tek kutu = açık kapı', at: 'farkında' }],
    items: [{ icon: 'x', label: 'Tek kutucuk', sub: 'Müdür atanma riski açık', at: 'tek bir kutucuğu', color: RED }, { icon: 'shield', label: 'İki kutucuk', sub: 'Tam kalkan', at: 'şirket müdürü', color: '#4ADE80' }] } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'e-Devlet’e güvenli giriş yap', icon: 'lock', org: 'turkiye.gov.tr · mobil uygulama' } },
  { id: 'S05', from: 'T.C. kimlik', title: 'Giriş', type: 'Form', props: { portal: 'edevlet', title: 'Giriş · e-Devlet şifresi',
    fields: [{ label: 'T.C. Kimlik No', value: '•••••••••••', at: 'kimlik numaran', mono: true }, { label: 'e-Devlet Şifresi', value: '••••••••', at: 'şifrenle', mono: true }],
    submit: { label: 'Giriş Yap', at: 'giriş yap' }, success: { title: 'Giriş yapıldı', sub: 'Kişisel bilgiler maskelenmiştir' } } },
  { id: 'S06', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'MERSİS kısıtlama hizmetini aç', icon: 'search', org: 'Ticaret Bakanlığı', variant: 'giant' } },
  { id: 'S07', from: 'Ana sayfadaki', title: 'Arama', type: 'Search', props: { portal: 'edevlet', query: 'Ortak Yetkili Kısıtlama', type: 'ortak yetkili', typeEnd: 'yaz', resultsAt: 'çıkan sonuçlardan', click: 'tıkla',
    results: [{ title: 'Ortak veya Yetkili Olunmasına Yönelik Kısıtlama İşlemleri (MERSİS)', org: 'Ticaret Bakanlığı' }] } },
  { id: 'S08', from: 'Ekranda daha önce', title: 'Boş liste', type: 'Table', props: { portal: MERSIS, breadcrumb: 'Ticaret Bakanlığı  ›  Kısıtlama İşlemleri', title: 'Kısıtlama kayıtlarınız',
    columns: ['Kısıtlama türü', 'Başvuru tarihi', 'Durum'], rows: [{ cells: ['—', '—', { pill: 'Kayıt bulunmuyor', tone: 'info', at: 'boş liste' }], at: 'daha önce' }], note: 'Temsili eğitim ekranı' } },
  { id: 'S09', from: 'Birçok kişi', title: 'Yanılgı', type: 'Compare', props: {
    wrong: { title: 'Yanılgı', items: ['“Kimliğim bende duruyor”', '“Haberim olmadan kimse şirket açamaz”'], at: 'birçok kişi' },
    right: { title: 'Gerçek', items: ['Sızdırılan tek bir kimlik görüntüsü yeter', 'Adına milyonluk vergi borcu çıkabilir'], at: 'oysa' } } },
  { id: 'S10', from: 'Şimdi asıl kritik', title: 'Kritik an', type: 'Statement', props: { kicker: 'Sıradaki adım', lines: [{ text: 'Asıl kritik olan:', at: 'asıl kritik' }, { text: 'doğru işaretleme', at: 'doğru işaretleme', mark: ['işaretleme'] }], big: { text: '2 KUTU', at: 'iki kutucuğu', color: '#DC2626', sub: 'İkisi birden' }, icon: 'check' } },

  { id: 'S11', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'İki kutucuğu birden işaretle', icon: 'check' } },
  { id: 'S12', from: 'Sağ üst köşedeki', title: 'İki kutu', type: 'Cards', props: { title: 'Kısıtlama Türü: iki ayrı kutu',
    cards: [{ icon: 'user', title: 'Ortak', sub: 'Şirkete ortak yapılmanı engeller', at: 'ortak ve' }, { icon: 'id', title: 'Yetkili', sub: 'Müdür / yetkili atanmanı engeller', at: 'yetkili şeklinde' }], hits: ['iki ayrı'] } },
  { id: 'S13', from: 'Burada en sık', title: 'En sık hata', type: 'Warn', props: { big: 'EN SIK HATA', title: 'Sadece “Ortak” seçersen seni şirket müdürü yapabilirler', body: 'Tek kutucuk, kilidin yarısını açık bırakır.', at: 'en sık' } },
  { id: 'S14', from: 'Tam kalkan', title: 'Doğru işaretleme', type: 'Form', props: { portal: MERSIS, breadcrumb: 'Kısıtlama İşlemleri  ›  Yeni Başvuru', title: 'Yeni Başvuru · Kısıtlama Türü',
    fields: [{ label: 'Başvuru', value: 'Ortak veya Yetkili Olunmasına Yönelik Kısıtlama', at: 'tam kalkan' }],
    checks: [{ label: 'Ortak', at: 'hem ortak' }, { label: 'Yetkili', at: 'yetkili kutularının' }], submit: { label: 'Devam Et', at: 'devam et' }, success: { title: 'İki kutu işaretlendi', sub: 'Tam kalkan' } } },
  { id: 'S15', from: 'Sen de daha önce', title: 'Yorum', type: 'Question', props: { question: 'Kimlik fotokopini üzerine not düşmeden verdin mi?', comment: 'Otelde verdim, hemen kilitledim!', at: 'sen de', commentAt: 'aşağıya' } },

  { id: 'S16', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'Onayla ve kilidi aktif et', icon: 'lock', variant: 'giant', org: 'Bilgilendirme · Başvuruyu Tamamla' } },
  { id: 'S17', from: 'Açılan son ekranda', title: 'Onay', type: 'Form', props: { portal: MERSIS, breadcrumb: 'Yeni Başvuru  ›  Onay', title: 'Bilgilendirme ve onay',
    fields: [], checks: [{ label: 'Bilgilendirme metnini okudum, onaylıyorum', at: 'okudum' }], submit: { label: 'Başvuruyu Tamamla', at: 'başvuruyu tamamla' }, success: { title: 'Başvuru tamamlandı' } } },
  { id: 'S18', from: 'Ekranda yeşil', title: 'Kısıtlama aktif', type: 'Statement', props: { lines: [{ text: 'Koruma saniyesinde devrede', at: 'koruma', mark: ['devrede'] }, { text: 'Hiçbir sicil müdürlüğünde işlem yapılamaz', at: 'hiçbir ticaret', size: 54 }], big: { text: 'AKTİF', at: 'kısıtlama aktif', color: '#16A34A', sub: 'İşlem no: ••••••••' }, icon: 'shield' } },
  { id: 'S19', from: 'Çoğu rehber', title: 'Kontrol kartı', type: 'Checklist', props: { title: 'MERSİS güvenlik kontrol kartı', at: 'tek kartta',
    items: [{ text: 'e-Devlet’e güvenli giriş', at: 'kritik noktaları' }, { text: 'Ortak Yetkili Kısıtlama hizmeti', sub: 'Ticaret Bakanlığı · MERSİS', at: 'senin için' }, { text: 'Ortak + Yetkili: iki kutu birden', at: 'işlem adımlarını' }, { text: 'Onayla → Kısıtlama Aktif', at: 'ekran görüntüsünü' }] } },
  { id: 'S20', from: 'Yarın karşına', title: 'Abone', type: 'Cta', props: { text: 'Hukuki tuzaklarda hazırlıksız yakalanma', at: 'abone ol' } },
  { id: 'S21', from: 'Peki ileride', title: 'İki soru', type: 'Statement', props: { kicker: 'Peki ya…', lines: [{ text: 'Kendi şirketini kuracaksan?', at: 'kendi şirketini' }, { text: 'Adına zaten şirket açılmışsa?', at: 'zaten habersiz', mark: ['açılmışsa?'] }], icon: 'question', hits: ['zaten habersiz'] } },

  { id: 'S22', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'Kilidi kaldır ya da suç duyurusu yap', icon: 'gavel' } },
  { id: 'S23', from: 'Kendi işini', title: 'Kilidi kaldır', type: 'Form', props: { portal: MERSIS, breadcrumb: 'Kısıtlama İşlemleri', title: 'Aktif kısıtlamanız', fields: [{ label: 'Kısıtlama', value: 'Ortak + Yetkili · Aktif', at: 'aynı mersis' }], submit: { label: 'Kısıtlamayı Kaldır', at: 'kısıtlamayı kaldır' }, success: { title: 'Kilit açıldı', sub: 'Şirket kuruluşu yapılabilir' } } },
  { id: 'S24', from: 'Eğer şu an', title: 'Suç duyurusu', type: 'Flow', props: { title: 'Adına habersiz şirket varsa',
    nodes: [{ icon: 'search', title: 'MERSİS Şirket Bilgileri', sub: 'e-Devlet’ten indir', at: 'mersis şirket' }, { icon: 'clock', title: 'Aynı gün', sub: 'beklemeden', at: 'aynı gün' }, { icon: 'gavel', title: 'Cumhuriyet Başsavcılığı', sub: 'sahtecilik suç duyurusu', at: 'cumhuriyet başsavcılığı' }] } },
  { id: 'S25', from: 'İşlem takvimi', title: 'Takvim', type: 'Timeline', props: { title: 'İşlem takvimi: anlık',
    points: [{ label: 'Onay', sub: 'Başvuruyu tamamla', at: 'onay verdiğin' }, { label: 'Kilit devrede', sub: 'Aynı saniye', at: 'mersis kilidi' }, { label: 'Sen kaldırana kadar', sub: 'Hiçbir kayıt açılamaz', tone: 'ok', at: 'kendi şifrenle' }] } },
  { id: 'S26', from: 'Kimlik bilgilerini şirket', title: 'Sıradaki', type: 'Statement', props: { kicker: 'Tamamlandı', lines: [{ text: 'Kimliğin artık kilitli', at: 'kimlik bilgilerini', mark: ['kilitli'] }, { text: 'Sırada: unutulmuş devlet ve BES paraların', at: 'unutulmuş', size: 54 }], big: { text: '₺?', at: 'zamanaşımına', color: '#16A34A', sub: 'Unutulmuş paralar' }, icon: 'piggy' } },
];
