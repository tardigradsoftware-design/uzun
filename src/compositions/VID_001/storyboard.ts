/** VID_001 · elle kurgu — her `at`/`from` seslendirmedeki ifadedir; görseller anlatılanı birebir gösterir. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
  id: 'VID_001',
  title: "e-Devlet'te Adına Biriken Unutulmuş Paralar Nasıl Sorgulanır ve Hesaba Çekilir? (Adım Adım)",
  category: 'e-Devlet · Unutulmuş paralar',
  steps: ['SGK şahıs ödemeleri', 'Unutulmuş BES birikimi', 'Zamanaşımı banka hesapları', 'IBAN tanımlama', 'B planı'],
  speed: { hookEnd: 'geçiyoruz', hook: 1.3, body: 1.1 },
  accent: { a: '#DC2626', b: '#2563EB' },
  theme: 'dark',
  teaser: { text: 'Ödeme “PTT’ye aktarıldı” yazıyorsa ne yapacaksın?', from: 'Üstelik çoğu', unlock: 'Son hamle' },
  thumb: {
    kicker: 'E-DEVLET',
    lines: [{ text: 'ADINA BEKLEYEN' }, { text: 'UNUTULMUŞ PARA', color: '#F87171' }, { text: '3 EKRANDA SORGULA' }],
    big: '🔒',
    badge: 'ADIM ADIM',
  },
};

const EDV = 'edevlet';

export const BOARD: BoardEntry[] = [
  // ── HOOK (1.3x) ─────────────────────────────────────────────
  { id: 'S01', from: 'Şu an', title: 'Cold open', type: 'Montage', props: {
    mode: 'alarm',
    beats: [{ text: 'zamanaşımına uğrayıp', at: 'zamanaşımına', color: '#FDE68A' }, { text: 'devlete devredilmek', at: 'devlete', color: '#F87171' }],
    items: [{ icon: 'clock', label: 'zamanaşımına', at: 'zamanaşımına' }, { icon: 'building', label: 'devlete', at: 'devlete' }],
    reveal: { text: 'PARAN OLABİLİR', at: 'paran olabilir', color: '#FDE68A' },
  } },
  { id: 'S02', from: 'Üstelik çoğu', title: 'Kanca · yanılgı', type: 'Hook', props: {
    mode: 'reveal', riser: false,
    beats: [{ text: 'Çoğu kişi', at: 'Üstelik çoğu' }, { text: 'tek bir ekrana bakıp çıkıyor', at: 'tek bir' }, { text: 'asıl büyük birikimler', at: 'asıl büyük', color: '#FDE68A' }],
    reveal: { text: 'İÇERİDE KALIYOR', at: 'içeride', color: '#F87171' },
  } },
  { id: 'S03', from: 'Şimdi üç', title: 'Kanca · vaat', type: 'Hook', props: {
    mode: 'stack', riser: false,
    beats: [{ text: '3 kaynak', at: 'üç farklı', color: '#FDE68A' }, { text: 'kendi IBAN’ına', at: 'kendi IBAN’ına', color: '#4ADE80' }],
    items: [
      { icon: 'search', label: '3 farklı kaynak', at: 'üç farklı' },
      { icon: 'clock', label: 'Tek seferde tara', at: 'tek seferde' },
      { icon: 'bank', label: 'IBAN’ına çek', at: 'kendi IBAN’ına', color: '#4ADE80' },
    ],
    reveal: { text: 'ADIM ADIM', at: 'nasıl çekeceğine', color: '#FDE68A' },
  } },

  // ── ADIM 1 · SGK şahıs ödemeleri ────────────────────────────
  { id: 'S04', from: 'İlk hamle', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'SGK şahıs ödemelerini kontrol et', icon: 'building', org: 'SGK', variant: 'poster' } },
  { id: 'S05', from: 'Tarayıcıdan veya', title: 'Giriş', type: 'Form', props: {
    portal: EDV, title: 'e-Devlet Kapısı · Giriş',
    fields: [
      { label: 'T.C. Kimlik No', value: '•••••••••••', at: 'T.C. kimlik', mono: true },
      { label: 'e-Devlet Şifresi', value: '••••••••', at: 'şifrenle', mono: true },
    ],
    submit: { label: 'Giriş Yap', at: 'giriş yap' },
  } },
  { id: 'S06', from: 'Üstteki arama', title: 'Arama', type: 'Search', props: {
    portal: EDV, query: 'Şahıs Ödemeleri Sorgulama', type: 'Şahıs Ödemeleri', typeEnd: 'yaz',
    results: [{ title: 'Şahıs Ödemeleri Sorgulama', org: 'Sosyal Güvenlik Kurumu' }],
    resultsAt: 'Sosyal Güvenlik', click: 'hizmete tıkla',
  } },
  { id: 'S07', from: 'Açılan tabloda', title: 'Ödeme tablosu', type: 'Table', props: {
    portal: EDV, breadcrumb: 'SGK · Şahıs Ödemeleri', title: 'Adınıza Kayıtlı Ödemeler',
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

  // ── ADIM 2 · Otomatik BES ───────────────────────────────────
  { id: 'S08', from: 'Hemen ardından', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Unutulmuş otomatik BES birikimini tara', icon: 'piggy', org: 'Takasbank', variant: 'orb' } },
  { id: 'S09', from: 'Tekrar arama', title: 'Arama', type: 'Search', props: {
    portal: EDV, query: 'Bireysel Emeklilik ve Otomatik Katılım Sistemlerinde Devlet Katkısı ve Birikim Sorgulama',
    type: 'Bireysel Emeklilik', typeEnd: 'yaz',
    results: [{ title: 'BES ve OKS Devlet Katkısı ve Birikim Sorgulama', org: 'Takasbank' }],
    resultsAt: 'Takasbank', click: 'ekranını aç',
  } },
  { id: 'S10', from: 'Geçmişte çalıştığın', title: 'BES tablosu', type: 'Table', props: {
    portal: EDV, breadcrumb: 'Takasbank · Birikim Sorgulama', title: 'Otomatik Katılım Sözleşmeleri',
    columns: ['Emeklilik şirketi', 'Sözleşme', 'Birikim'], widths: [44, 28, 28],
    rows: [
      { cells: ['Örnek Emeklilik A.Ş.', 'OKS · 2019', '3.480,25 TL'], at: 'firmaların' },
      { cells: ['Temsilî Hayat ve Emeklilik', 'OKS · 2021', '1.915,60 TL'], at: 'otomatik BES' },
    ],
    cols: [{ col: 0, at: 'şirket adını' }],
    highlight: { row: 0, at: 'buradan gör' },
  } },
  { id: 'S11', from: 'şirket uygulamasından', title: 'Talimat akışı', type: 'Flow', props: {
    title: 'Birikimini geri al',
    nodes: [
      { icon: 'phone', title: 'Şirket uygulaması', at: 'şirket uygulamasından' },
      { icon: 'msg', title: 'Çağrı merkezi', at: 'çağrı merkezinden' },
      { icon: 'doc', title: 'Çıkış / birleştirme talimatı', at: 'çıkış ya da' },
      { icon: 'bank', title: 'IBAN’ına aktarım', at: 'IBAN’ına çek', color: '#4ADE80' },
    ],
  } },
  { id: 'S12', from: 'Çoğu kişi benim', title: 'Yanılgı', type: 'Compare', props: {
    wrong: { title: 'Yanılgı', items: ['“Benim adıma ne para kalmış olabilir ki?”', 'İki ekranı açmadan kapatmak'], at: 'Çoğu kişi' },
    right: { title: 'Gerçek', items: ['Eski işyerlerinden kalan küçük kesintiler', 'Birikerek binlerce liraya ulaşabiliyor'], at: 'oysa' },
  } },
  { id: 'S13', from: 'Şimdi üçüncü', title: 'Geçiş', type: 'Poster', props: {
    kicker: 'Üçüncü kaynak',
    beats: [{ text: 'EN ÇOK UNUTULAN', at: 'en çok' }, { text: 'BANKA', at: 'banka ekranına', serif: 'ekranı' }],
  } },

  // ── ADIM 3 · Zamanaşımı banka hesapları ─────────────────────
  { id: 'S14', from: 'Sıradaki hamle', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'Zamanaşımına uğrayan banka hesaplarını kontrol et', icon: 'bank', variant: 'orb' } },
  { id: 'S15', from: 'Arama çubuğuna Mevduat', title: 'Arama', type: 'Search', props: {
    portal: EDV, query: 'Mevduat ve Katılım Fonu Zamanaşımı Sorgulama', type: 'Mevduat', typeEnd: 'yaz',
    results: [{ title: 'Mevduat ve Katılım Fonu Zamanaşımı Sorgulama' }],
  } },
  { id: 'S16', from: 'Son on', title: 'Zamanaşımı listesi', type: 'Table', props: {
    portal: EDV, breadcrumb: 'Zamanaşımı Sorgulama', title: 'Zamanaşımına Uğrayan Hesaplar',
    columns: ['Banka', 'Şube', 'Hesap', 'Durum'], widths: [28, 26, 24, 22],
    rows: [
      { cells: ['Örnek Bank', 'Kadıköy Şb.', 'Maaş hesabı', { pill: 'Zamanaşımı', tone: 'danger' }], at: 'maaş ya da' },
      { cells: ['Temsilî Katılım', 'Çankaya Şb.', 'Öğrenci hesabı', { pill: 'Zamanaşımı', tone: 'danger' }], at: 'öğrenci hesabında' },
    ],
    cols: [{ col: 1, at: 'banka şubesiyle' }],
  } },
  { id: 'S17', from: 'haziran ayından', title: 'Son tarih', type: 'Statement', props: {
    big: { text: 'HAZİRAN’DAN ÖNCE', at: 'haziran ayından', color: '#FDE68A' },
    lines: [{ text: 'Kimliğinle ilgili şubeye git', at: 'kimliğinle' }, { text: 'Paranı geri al', at: 'geri alabilirsin', mark: ['geri', 'al'] }],
    icon: 'calendar',
  } },
  { id: 'S18', from: 'Senin e-Devlet', title: 'Yorum', type: 'Question', props: {
    question: 'Taramanda beklemediğin bir SGK veya BES bakiyesi çıktı mı?',
    comment: 'Hemen kontrol ediyorum, sonucu buraya yazacağım 👇', at: 'Senin e-Devlet', commentAt: 'aşağıya yaz',
  } },

  // ── ADIM 4 · IBAN tanımlama ─────────────────────────────────
  { id: 'S19', from: 'Atlamaman gereken', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'SGK ödemelerini banka hesabına bağla', icon: 'card', org: 'SGK', variant: 'giant' } },
  { id: 'S20', from: 'Arama çubuğuna Şahıs', title: 'Arama', type: 'Search', props: {
    portal: EDV, query: 'Şahıs Ödemeleri Banka Hesabı Tanımlama', type: 'Şahıs Ödemeleri', typeEnd: 'yaz',
    results: [{ title: 'Şahıs Ödemeleri Banka Hesabı Tanımlama', org: 'Sosyal Güvenlik Kurumu' }],
  } },
  { id: 'S21', from: 'Yeni Hesap', title: 'IBAN formu', type: 'Form', props: {
    portal: EDV, breadcrumb: 'SGK · Banka Hesabı Tanımlama', title: 'Yeni Hesap Ekle',
    fields: [
      { label: 'Hesap sahibi', value: 'A**** Y****', at: 'kendi adına' },
      { label: 'Hesap türü', value: 'Vadesiz · TL', at: 'vadesiz TL' },
      { label: 'IBAN', value: 'TR00 0000 •••• •••• •••• 00', at: 'IBAN numaranı', mono: true },
    ],
    submit: { label: 'Kaydet', at: 'kaydet' },
    success: { title: 'Hesap tanımlandı', sub: 'Ödemeler bu hesaba aktarılır' },
  } },
  { id: 'S22', from: 'Böylece PTT', title: 'Sonuç', type: 'Statement', props: {
    kicker: 'Böylece',
    lines: [{ text: 'PTT’de sıra beklemek yok', at: 'PTT şubelerinde', mark: ['yok'] }, { text: 'Ödemeler doğrudan hesabına', at: 'doğrudan hesabına', mark: ['doğrudan'] }],
    icon: 'bank',
  } },
  { id: 'S23', from: 'Çoğu rehber', title: 'Özet kart', type: 'Checklist', props: {
    title: 'Özet kontrol kartı', at: 'tek kartta',
    items: [
      { text: 'Şahıs Ödemeleri Sorgulama', sub: 'SGK', at: 'Ekranda gördüğün' },
      { text: 'BES ve OKS Birikim Sorgulama', sub: 'Takasbank', at: 'üç sorgulama' },
      { text: 'Mevduat Zamanaşımı Sorgulama', sub: 'Bankalar', at: 'ekranı ve' },
      { text: 'Banka Hesabı (IBAN) Tanımlama', sub: 'SGK', at: 'IBAN tanımlama' },
      { text: 'Yılda bir kez kontrol et', at: 'yılda bir' },
    ],
  } },
  { id: 'S24', from: 'Hak kaybı', title: 'Abone', type: 'Cta', props: { text: 'Hak kaybı yaşamadan önce', at: 'abone ol' } },

  // ── ADIM 5 · B planı ────────────────────────────────────────
  { id: 'S25', from: 'Peki ekranda', title: 'Soru', type: 'Statement', props: {
    kicker: 'Peki ya…',
    lines: [
      { text: 'Ödeme görünüyor ama', at: 'ekranda ödeme' },
      { text: '“PTT’ye aktarıldı” · “Kuruma iade edildi”', at: 'PTT’ye aktarıldı', mark: ['PTT’ye', 'iade'] },
      { text: 'Paranı nasıl kurtaracaksın?', at: 'nasıl kurtaracaksın' },
    ],
    icon: 'question',
  } },
  { id: 'S26', from: 'Son hamle', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'B planı', icon: 'shield', variant: 'poster' } },
  { id: 'S27', from: 'Ekranda ödemen', title: 'B planı akışı', type: 'Flow', props: {
    title: 'Ödeme nerede kaldıysa',
    nodes: [
      { icon: 'post', title: 'PTT’ye aktarıldıysa', sub: 'Nüfus cüzdanınla şubeye git', at: 'nüfus cüzdanınla' },
      { icon: 'building', title: 'Kuruma döndüyse', sub: 'SGK merkezine dilekçe', at: 'kuruma döndüyse' },
      { icon: 'bank', title: 'Yeniden hesabına', sub: 'Ödeme tekrar yatırılır', at: 'yeniden hesabına', color: '#4ADE80' },
    ],
  } },
  { id: 'S28', from: 'Süreç net', title: 'Süreç', type: 'Timeline', props: {
    title: 'Süreç takvimi',
    points: [
      { label: 'IBAN tanımlandı', sub: 'Sistem aynı gün güncellenir', at: 'IBAN tanımladığın' },
      { label: '5–15 iş günü', sub: 'Ödemeler banka hesabına aktarılır', tone: 'ok', at: '5 ila' },
    ],
  } },
  { id: 'S29', from: 'Haklarını koruyan', title: 'Kapanış', type: 'Cta', props: { text: 'Tek kuruşunu sistemde bırakma', at: 'abone olmayı' } },
];
