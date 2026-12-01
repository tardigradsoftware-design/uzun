/** VID_001 · Vaka Dosyası — her `from`/`at` seslendirmedeki ifadedir; görseller anlatılanı birebir gösterir. */
import type { DosyaEntry, DosyaMeta } from '../../dosya/board';

export const META: DosyaMeta = {
  id: 'VID_001',
  title: "e-Devlet'te Adına Biriken Unutulmuş Paralar Nasıl Sorgulanır ve Hesaba Çekilir? (Adım Adım)",
  category: 'e-Devlet · Unutulmuş paralar',
  speed: { hookEnd: 'geçiyoruz', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'e-Devlet', lines: [{ text: 'Adına bekleyen' }, { text: 'unutulmuş para', tone: 'red' }, { text: '3 ekranda sorgula', tone: 'block' }], stamp: 'Zamanaşımı' },
};

const EDV = 'edevlet';

export const BOARD: DosyaEntry[] = [
  // ── Giriş (1.3x) ──
  { id: 'S01', from: 'Şu an', title: 'Kanca', type: 'Kapak', props: {
    kicker: 'e-Devlet · şu an',
    lines: [
      { text: 'Adına bekleyen para', at: 'adına bekleyen' },
      { text: 'Zamanaşımına uğrayıp', at: 'zamanaşımına' },
      { text: 'devlete devredilmek üzere', at: 'devlete', style: 'red' },
      { text: 'Paran olabilir', at: 'paran olabilir', style: 'block' },
    ],
  } },
  { id: 'S02', from: 'Üstelik çoğu', title: 'Yanılgı', type: 'Kapak', props: {
    kicker: 'Çoğu kişi',
    lines: [
      { text: 'Tek bir ekrana bakıp çıkıyor', at: 'tek bir', style: 'strike' },
      { text: 'Büyük birikimler', at: 'asıl büyük' },
      { text: 'Eski banka hesapları', at: 'eski banka' },
      { text: 'İçeride kalıyor', at: 'içeride', style: 'red' },
    ],
  } },
  { id: 'S03', from: 'Şimdi üç', title: 'Vaat', type: 'Kapak', props: {
    lines: [
      { text: 'Üç farklı kaynak', at: 'üç farklı' },
      { text: 'Tek seferde tara', at: 'tek seferde' },
      { text: 'Kendi IBAN’ına çek', at: 'kendi IBAN’ına', style: 'block' },
    ],
  } },

  // ── SGK şahıs ödemeleri ──
  { id: 'S04', from: 'İlk hamle', title: 'Bölüm', type: 'Bolum', props: { kicker: 'İlk hamle', title: 'SGK şahıs ödemelerini kontrol et' } },
  { id: 'S05', from: 'Tarayıcıdan veya', title: 'Giriş', type: 'Ekran', props: {
    kind: 'form', portal: EDV, title: 'e-Devlet Kapısı · Giriş',
    fields: [
      { label: 'T.C. Kimlik No', value: '•••••••••••', at: 'T.C. kimlik', mono: true },
      { label: 'e-Devlet Şifresi', value: '••••••••', at: 'şifrenle', mono: true },
    ],
    submit: { label: 'Giriş Yap', at: 'giriş yap' },
  } },
  { id: 'S06', from: 'Üstteki arama', title: 'Arama', type: 'Ekran', props: {
    kind: 'arama', portal: EDV, query: 'Şahıs Ödemeleri Sorgulama', type: 'Şahıs Ödemeleri', typeEnd: 'yaz',
    results: [{ title: 'Şahıs Ödemeleri Sorgulama', org: 'Sosyal Güvenlik Kurumu' }], resultsAt: 'Sosyal Güvenlik', click: 'hizmete tıkla',
  } },
  { id: 'S07', from: 'Açılan tabloda', title: 'Ödeme tablosu', type: 'Ekran', props: {
    kind: 'tablo', portal: EDV, breadcrumb: 'SGK · Şahıs Ödemeleri', title: 'Adınıza Kayıtlı Ödemeler',
    columns: ['Ödeme türü', 'Tutar', 'Tarih', 'Durum'], widths: [38, 20, 20, 22],
    rows: [
      { cells: ['Rapor parası', '1.250,40 TL', '12.03.2025', { pill: 'Bekliyor', tone: 'warn' }], at: 'rapor parası' },
      { cells: ['Emzirme ödeneği', '4.010,00 TL', '05.06.2025', { pill: 'Bekliyor', tone: 'warn' }], at: 'emzirme ödeneği' },
      { cells: ['Yol gideri', '186,00 TL', '21.08.2025', { pill: 'Bekliyor', tone: 'warn' }], at: 'yol gideri' },
      { cells: ['Cenaze yardımı', '—', '—', { pill: 'Kayıt yok', tone: 'info' }], at: 'cenaze yardımı' },
      { cells: ['Fazla prim iadesi', '742,15 TL', '30.09.2025', { pill: 'Bekliyor', tone: 'warn' }], at: 'fazla prim' },
    ],
    cols: [{ col: 1, at: 'tutarı' }, { col: 2, at: 'tarihi' }, { col: 3, at: 'durumu' }],
    highlight: { row: 1, at: 'kuruşu kuruşuna' },
  } },

  // ── Otomatik BES ──
  { id: 'S08', from: 'Hemen ardından', title: 'Bölüm', type: 'Bolum', props: { kicker: 'Hemen ardından', title: 'Eski işyerlerinden kalan otomatik BES birikimini tara' } },
  { id: 'S09', from: 'Tekrar arama', title: 'Arama', type: 'Ekran', props: {
    kind: 'arama', portal: EDV, query: 'Bireysel Emeklilik ve Otomatik Katılım Sistemlerinde Devlet Katkısı ve Birikim Sorgulama', type: 'Bireysel Emeklilik', typeEnd: 'yaz',
    results: [{ title: 'BES ve OKS Devlet Katkısı ve Birikim Sorgulama', org: 'Takasbank' }], resultsAt: 'Takasbank', click: 'ekranını aç',
  } },
  { id: 'S10', from: 'Geçmişte çalıştığın', title: 'BES tablosu', type: 'Ekran', props: {
    kind: 'tablo', portal: EDV, breadcrumb: 'Takasbank · Birikim Sorgulama', title: 'Otomatik Katılım Sözleşmeleri',
    columns: ['Emeklilik şirketi', 'Sözleşme', 'Birikim'], widths: [44, 28, 28],
    rows: [
      { cells: ['Örnek Emeklilik A.Ş.', 'OKS · 2019', '3.480,25 TL'], at: 'firmaların' },
      { cells: ['Temsilî Hayat ve Emeklilik', 'OKS · 2021', '1.915,60 TL'], at: 'otomatik BES' },
    ],
    cols: [{ col: 0, at: 'şirket adını' }],
    highlight: { row: 0, at: 'buradan gör' },
  } },
  { id: 'S11', from: 'şirket uygulamasından', title: 'Talimat', type: 'Akis', props: {
    title: 'Birikimini geri al',
    nodes: [
      { icon: 'phone', title: 'Şirket uygulaması', at: 'şirket uygulamasından' },
      { icon: 'phone', title: 'Çağrı merkezi', at: 'çağrı merkezinden' },
      { icon: 'doc', title: 'Çıkış ya da birleştirme talimatı', at: 'çıkış ya da' },
      { icon: 'bank', title: 'IBAN’ına aktarım', at: 'IBAN’ına çek' },
    ],
  } },
  { id: 'S12', from: 'Çoğu kişi benim', title: 'Yanılgı', type: 'Yanilgi', props: {
    yanlis: { text: 'Benim adıma ne para kalmış olabilir ki?', at: 'benim adıma' },
    dogru: { text: 'Yıllar önce değişen işyerlerinden kalan küçük kesintiler birikerek binlerce liraya ulaşabiliyor.', at: 'oysa', marks: [{ text: 'binlerce liraya', at: 'binlerce' }] },
  } },
  { id: 'S13', from: 'Şimdi üçüncü', title: 'Üçüncü kaynak', type: 'Not', props: {
    kicker: 'Üçüncü kaynak',
    big: { text: 'Banka ekranı', at: 'banka ekranına', tone: 'ink' },
    lines: [{ text: 'En çok unutulan ekran', at: 'en çok', marks: [{ text: 'En çok unutulan', at: 'unutulan' }] }],
  } },

  // ── Zamanaşımı banka hesapları ──
  { id: 'S14', from: 'Sıradaki hamle', title: 'Bölüm', type: 'Bolum', props: { kicker: 'Sıradaki hamle', title: 'Zamanaşımına uğrayan banka hesaplarını kontrol et' } },
  { id: 'S15', from: 'Arama çubuğuna Mevduat', title: 'Arama', type: 'Ekran', props: {
    kind: 'arama', portal: EDV, query: 'Mevduat ve Katılım Fonu Zamanaşımı Sorgulama', type: 'Mevduat', typeEnd: 'yaz',
    results: [{ title: 'Mevduat ve Katılım Fonu Zamanaşımı Sorgulama' }],
  } },
  { id: 'S16', from: 'Son on', title: 'Zamanaşımı listesi', type: 'Ekran', props: {
    kind: 'tablo', portal: EDV, breadcrumb: 'Zamanaşımı Sorgulama', title: 'Zamanaşımına Uğrayan Hesaplar',
    columns: ['Banka', 'Şube', 'Hesap', 'Durum'], widths: [28, 26, 24, 22],
    rows: [
      { cells: ['Örnek Bank', 'Kadıköy Şb.', 'Maaş hesabı', { pill: 'Zamanaşımı', tone: 'danger' }], at: 'maaş ya da' },
      { cells: ['Temsilî Katılım', 'Çankaya Şb.', 'Öğrenci hesabı', { pill: 'Zamanaşımı', tone: 'danger' }], at: 'öğrenci hesabında' },
    ],
    cols: [{ col: 1, at: 'banka şubesiyle' }],
  } },
  { id: 'S17', from: 'haziran ayından', title: 'Son tarih', type: 'Not', props: {
    big: { text: 'Haziran’dan önce', at: 'haziran ayından' },
    lines: [
      { text: 'Kimliğinle ilgili şubeye git', at: 'kimliğinle' },
      { text: 'Paranı geri al', at: 'geri alabilirsin', marks: [{ text: 'geri al', at: 'geri' }] },
    ],
    icon: 'building',
  } },
  { id: 'S18', from: 'Senin e-Devlet', title: 'Soru', type: 'Soru', props: { question: 'Taramanda hiç beklemediğin bir SGK veya BES bakiyesi çıktı mı?', at: 'Senin e-Devlet', hintAt: 'aşağıya yaz' } },

  // ── IBAN tanımlama ──
  { id: 'S19', from: 'Atlamaman gereken', title: 'Bölüm', type: 'Bolum', props: { kicker: 'Atlamaman gereken detay', title: 'SGK ödemelerini banka hesabına bağla' } },
  { id: 'S20', from: 'Arama çubuğuna Şahıs', title: 'Arama', type: 'Ekran', props: {
    kind: 'arama', portal: EDV, query: 'Şahıs Ödemeleri Banka Hesabı Tanımlama', type: 'Şahıs Ödemeleri', typeEnd: 'yaz',
    results: [{ title: 'Şahıs Ödemeleri Banka Hesabı Tanımlama', org: 'Sosyal Güvenlik Kurumu' }],
  } },
  { id: 'S21', from: 'Yeni Hesap', title: 'IBAN formu', type: 'Ekran', props: {
    kind: 'form', portal: EDV, breadcrumb: 'SGK · Banka Hesabı Tanımlama', title: 'Yeni Hesap Ekle',
    fields: [
      { label: 'Hesap sahibi', value: 'A**** Y****', at: 'kendi adına' },
      { label: 'Hesap türü', value: 'Vadesiz · TL', at: 'vadesiz TL' },
      { label: 'IBAN', value: 'TR00 0000 •••• •••• •••• 00', at: 'IBAN numaranı', mono: true },
    ],
    submit: { label: 'Kaydet', at: 'kaydet' },
    success: { title: 'Hesap tanımlandı', sub: 'Ödemeler bu hesaba aktarılır' },
  } },
  { id: 'S22', from: 'Böylece PTT', title: 'Sonuç', type: 'Not', props: {
    kicker: 'Böylece',
    lines: [
      { text: 'PTT şubesinde sıra beklemeden', at: 'PTT şubelerinde' },
      { text: 'biriken tüm ödemeler doğrudan hesabına', at: 'biriken tüm', marks: [{ text: 'doğrudan hesabına', at: 'doğrudan' }] },
    ],
    icon: 'bank',
  } },
  { id: 'S23', from: 'Çoğu rehber', title: 'Özet kart', type: 'Liste', props: {
    title: 'Özet kontrol kartı',
    items: [
      { text: 'Şahıs Ödemeleri Sorgulama', sub: 'SGK', at: 'Ekranda gördüğün' },
      { text: 'BES ve OKS Birikim Sorgulama', sub: 'Takasbank', at: 'üç sorgulama' },
      { text: 'Mevduat Zamanaşımı Sorgulama', sub: 'Bankalar', at: 'ekranı ve' },
      { text: 'Banka Hesabı (IBAN) Tanımlama', sub: 'SGK', at: 'IBAN tanımlama' },
      { text: 'Yılda bir kez kontrol et', at: 'yılda bir' },
    ],
  } },
  { id: 'S24', from: 'Hak kaybı', title: 'Abone', type: 'Abone', props: { text: 'Bu rehberi tekrar aramak zorunda kalma.', at: 'abone ol' } },

  // ── B planı ──
  { id: 'S25', from: 'Peki ekranda', title: 'Soru', type: 'Not', props: {
    kicker: 'Peki ya…',
    lines: [
      { text: 'Ödeme görünüyor ama', at: 'ekranda ödeme' },
      { text: '“PTT’ye aktarıldı” ya da “kuruma iade edildi” yazıyorsa', at: 'PTT’ye aktarıldı', marks: [{ text: 'PTT’ye aktarıldı', at: 'PTT’ye' }, { text: 'kuruma iade edildi', at: 'kuruma iade' }] },
      { text: 'Paranı nasıl kurtaracaksın?', at: 'nasıl kurtaracaksın' },
    ],
  } },
  { id: 'S26', from: 'Son hamle', title: 'Bölüm', type: 'Bolum', props: { kicker: 'Son hamle', title: 'B planı' } },
  { id: 'S27', from: 'Ekranda ödemen', title: 'B planı', type: 'Akis', props: {
    title: 'Ödeme nerede kaldıysa',
    nodes: [
      { icon: 'mail', title: 'PTT’ye aktarıldıysa', sub: 'Nüfus cüzdanınla PTT şubesine git', at: 'nüfus cüzdanınla' },
      { icon: 'doc', title: 'Kuruma döndüyse', sub: 'Bağlı olduğun SGK merkezine dilekçe ver', at: 'kuruma döndüyse' },
      { icon: 'bank', title: 'Yeniden hesabına', sub: 'Ödeme tekrar yatırılır', at: 'yeniden hesabına' },
    ],
  } },
  { id: 'S28', from: 'Süreç net', title: 'Süreç', type: 'Akis', props: {
    title: 'Süreç net işler',
    nodes: [
      { icon: 'check', title: 'IBAN tanımladığın gün', sub: 'Sistem güncellenir', at: 'IBAN tanımladığın' },
      { icon: 'clock', title: 'Genellikle 5–15 iş günü', sub: 'Mevcut şahıs ödemeleri doğrudan banka hesabına', at: '5 ila' },
    ],
  } },
  { id: 'S29', from: 'Haklarını koruyan', title: 'Abone', type: 'Abone', props: { text: 'Tek kuruşunu sistemde bırakma.', at: 'abone olmayı' } },
];
