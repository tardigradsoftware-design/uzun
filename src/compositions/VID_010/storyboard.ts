/** VID_010 · Web Tapu işlem yapılmaz beyanı — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
  id: 'VID_010', title: 'Web Tapu İşlem Yapılmaz Beyanı Nasıl Konulur? Tapu Dolandırıcılığına Karşı Kilit Rehberi', category: 'Tapu / Dijital güvenlik',
  steps: ['Web Tapu girişi', 'Beyan işlemleri', 'Taşınmaz seç', 'SMS mühür', 'Kaldırma'],
  speed: { hookEnd: 'çok kişi var', hook: 1.3, body: 1.1 },
  accent: { a: '#1D4ED8', b: '#D97706' },
  teaser: { text: 'Kendin satarken kilidi nasıl kaldıracaksın?', from: 'üstelik', unlock: 'beşinci adım' },
  keywords: { tapu: '#93C5FD', vekalet: '#FCA5A5', kilit: '#86EFAC', beyan: '#FCD34D' },
  thumb: { kicker: 'TAPU SAHİPLERİ', lines: [{ text: 'EVİNİ' }, { text: 'KİLİTLE', color: '#4ADE80' }, { text: '1 DAKİKADA' }], big: '🔒', badge: 'ÜCRETSİZ' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Adına kayıtlı', title: 'Sahte vekalet', type: 'Hook', props: { mode: 'alarm',
    beats: [{ text: 'Ev, arsa, tarla…', at: 'adına kayıtlı' }, { text: 'SAHTE VEKALETLE SATILABİLİR', at: 'sahte vekaletname', color: '#F87171' }, { text: '1 dakikada tamamen engelle', at: 'bir dakikada', color: '#4ADE80' }],
    items: [{ icon: 'home', label: 'Ev', at: 'bir ev' }, { icon: 'key', label: 'Arsa', at: 'arsa' }, { icon: 'chart', label: 'Tarla', at: 'tarla' }] } },
  { id: 'S02', from: 'Hiçbir menüyü', title: 'Kilit', type: 'Hook', props: { mode: 'reveal', riser: false,
    beats: [{ text: 'Hiçbir menüyü atlamadan', at: 'hiçbir menüyü' }, { text: '5 net adım', at: 'beş net', color: '#FDE68A' }],
    reveal: { text: 'TAPU KİLİDİ', at: 'tapu güvenlik', color: '#4ADE80' } } },
  { id: 'S03', from: 'Üstelik', title: 'Hisseli tuzak', type: 'Hook', props: { mode: 'stack', riser: false,
    beats: [{ text: 'Ücretsiz · 1 dakika', at: 'tamamen ücretsiz', color: '#4ADE80' }, { text: 'Ama çoğu kişi tek mülkü seçiyor', at: 'sadece bir', color: '#F87171' }],
    items: [{ icon: 'home', label: 'Ev', sub: 'kilitli', at: 'sadece bir', color: '#4ADE80' }, { icon: 'key', label: 'Hisseli arsa', sub: 'AÇIK', at: 'diğer hisseli', color: '#F87171' }, { icon: 'building', label: 'Dükkan', sub: 'AÇIK', at: 'açık bırakan', color: '#F87171' }] } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'Web Tapu portalına giriş yap', icon: 'lock', org: 'webtapu.tkgm.gov.tr' } },
  { id: 'S05', from: 'Tarayıcından', title: 'Giriş', type: 'Form', props: { portal: 'tapu', breadcrumb: 'Web Tapu  ›  Bireysel Giriş', title: 'Bireysel Giriş · e-Devlet ile Giriş',
    fields: [{ label: 'T.C. Kimlik No', value: '•••••••••••', at: 'kimlik numaran', mono: true }, { label: 'e-Devlet Şifresi', value: '••••••••', at: 'e-devlet şifrenle', mono: true }],
    submit: { label: 'Oturum Aç', at: 'oturum aç' }, success: { title: 'Oturum açıldı' } } },
  { id: 'S06', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Beyan İşlemleri menüsünü bul', icon: 'search', variant: 'giant' } },
  { id: 'S07', from: 'Açılan panelin', title: 'Menü', type: 'Phone', props: { app: 'Web Tapu · Menü', appColor: '#1E3A8A',
    items: [{ title: 'Taşınmazlarım', at: 'sol tarafındaki' }, { title: 'Başvuru İşlemleri', at: 'aşağı in' }, { title: 'Beyan İşlemleri', sub: 'menü başlığı', at: 'beyan işlemleri' }, { title: 'İşlem Yapılmaz Beyan Tesisi', sub: 'alt seçenek', tone: 'ok', right: '›', at: 'işlem yapılmaz' }],
    tap: { item: 3, at: 'sekmesine bas' }, side: [{ icon: 'arrow', title: 'Sol menü → Beyan İşlemleri', at: 'beyan işlemleri' }, { icon: 'lock', title: 'İşlem Yapılmaz Beyan Tesisi', at: 'işlem yapılmaz', color: '#16A34A' }] } },
  { id: 'S08', from: 'Çoğu mülk sahibi', title: 'Yanılgı', type: 'Compare', props: {
    wrong: { title: 'Yanılgı', items: ['“Tapu senedim kasamda”', '“Habersiz kimse satamaz”'], at: 'çoğu mülk' },
    right: { title: 'Gerçek', items: ['Sahte vekaletle satış yapılabilir', 'Senedin elinde olması korumaz'], at: 'oysa' } } },
  { id: 'S09', from: 'Şimdi koruma altına', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'Tüm taşınmazlarını seç', at: 'tüm taşınmazları', mark: ['Tüm'] }], icon: 'home', hits: ['tüm taşınmazları'] } },

  { id: 'S10', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'Koruma altına alacağın taşınmazları seç', icon: 'home' } },
  { id: 'S11', from: 'Karşına Türkiye genelinde', title: 'Liste', type: 'Table', props: { portal: 'tapu', breadcrumb: 'Beyan İşlemleri  ›  İşlem Yapılmaz Beyan Tesisi', title: 'Adınıza kayıtlı taşınmazlar',
    columns: ['Seç', 'Nitelik', 'İl / İlçe', 'Hisse', 'İşlem'], widths: [0.5, 1.2, 1.3, 0.8, 1],
    rows: [{ cells: [{ pill: '✓', tone: 'ok', at: 'kutucuğu işaretle' }, 'Mesken', 'Örnek / Merkez', 'Tam', { pill: 'Beyan Koy', tone: 'info', at: 'beyan koy' }], at: 'adına kayıtlı tüm' }, { cells: [{ pill: '✓', tone: 'ok', at: 'her biri' }, 'Arsa', 'Örnek / Köy', '1/4', { pill: 'Beyan Koy', tone: 'info', at: 'beyan koy' }], at: 'arsa ve' }, { cells: [{ pill: '✓', tone: 'ok', at: 'ayrı ayrı' }, 'Dükkan', 'Örnek / Çarşı', '1/2', { pill: 'Beyan Koy', tone: 'info', at: 'beyan koy' }], at: 'hisseli tapuların' }],
    note: 'Temsili eğitim ekranı' } },
  { id: 'S12', from: 'Senin veya ailende', title: 'Yorum', type: 'Question', props: { question: 'Ailende tapu kilidini daha önce açan var mı?', comment: 'İlk kez duydum, hemen kilitledim!', at: 'senin veya', commentAt: 'aşağıya' } },

  { id: 'S13', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'SMS doğrulamasıyla kilidi mühürle', icon: 'msg', variant: 'giant' } },
  { id: 'S14', from: 'e-Devlet sisteminde kayıtlı', title: 'SMS', type: 'Form', props: { portal: 'tapu', breadcrumb: 'İşlem Yapılmaz Beyan Tesisi  ›  Doğrulama', title: 'SMS doğrulama',
    fields: [{ label: 'Doğrulama kodu', value: '• • • • • •', at: 'kutuya yazıp', mono: true }], submit: { label: 'Onayla', at: 'onayla' }, success: { title: 'Beyan işlendi', sub: 'Ücretsiz · anında' } } },
  { id: 'S15', from: 'Tapu kütüğüne', title: 'İşlendi', type: 'Statement', props: { lines: [{ text: 'Tapu kütüğüne işlendi', at: 'tapu kütüğüne', mark: ['işlendi'] }, { text: 'Anında ve tamamen ücretsiz', at: 'anında', size: 56 }], big: { text: 'KİLİTLİ', at: 'işlem yapılmaz beyanı', color: '#16A34A', sub: 'İşlem Yapılmaz Beyanı' }, icon: 'lock' } },
  { id: 'S16', from: 'Çoğu rehber', title: 'Özet kart', type: 'Checklist', props: { title: 'Web Tapu güvenlik kilidi kartı', at: 'tek kartta',
    items: [{ text: 'webtapu.tkgm.gov.tr → e-Devlet ile Giriş', at: 'kritik noktaları' }, { text: 'Beyan İşlemleri → İşlem Yapılmaz Beyan Tesisi', at: 'senin için' }, { text: 'Tüm taşınmazları tek tek seç', at: 'menü yolunu' }, { text: 'SMS kodu → Onayla', at: 'ekran görüntüsünü' }] } },
  { id: 'S17', from: 'Haklarını tek tek', title: 'Abone', type: 'Cta', props: { text: 'Haklarını koruyan rehberlerin devamı için', at: 'abone ol' } },
  { id: 'S18', from: 'Peki bu kilit', title: 'Kendin satarsan', type: 'Statement', props: { kicker: 'Peki ya…', lines: [{ text: 'Kendin satmak istersen?', at: 'kendin satmak', mark: ['satmak'] }, { text: 'Kilidi nasıl kaldıracaksın?', at: 'kilidi nasıl' }], icon: 'key', hits: ['kilidi nasıl'] } },

  { id: 'S19', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'Kilidin çalışmasını ve kaldırmayı bil', icon: 'key' } },
  { id: 'S20', from: 'Kilit aktifken', title: 'Nasıl çalışır', type: 'Compare', props: {
    wrong: { title: 'Kilit aktifken', items: ['Noter vekaletiyle bile satış yok', 'Devir ve ipotek başlatılamaz'], at: 'kilit aktifken' },
    right: { title: 'Kendin satarken', items: ['Tapu müdürlüğüne kimliğinle git', 'veya Web Tapu → Beyan Kaldırma'], at: 'ileride mülkünü' } } },
  { id: 'S21', from: 'İşlem takvimi', title: 'Takvim', type: 'Timeline', props: { title: 'İşlem takvimi: anlık',
    points: [{ label: 'SMS onayı', at: 'sms onayını' }, { label: 'Resmi şerh', sub: 'Aynı saniye', tone: 'ok', at: 'resmi şerh' }, { label: 'Sen kaldırana kadar', sub: 'Vekaletle satış yok', tone: 'ok', at: 'bizzat kaldırmadığın' }] } },
  { id: 'S22', from: 'Tapulu mülkünü', title: 'Sıradaki', type: 'Statement', props: { kicker: 'Tamamlandı', lines: [{ text: 'Tapun artık kilitli', at: 'tapulu mülkünü', mark: ['kilitli'] }, { text: 'Sırada: adına şirket kurulmasını engelle', at: 'şirket kurup', size: 54 }], big: { text: 'MERSİS', at: 'mersis', color: '#DC2626', sub: 'şirket kilidi · 1 dakika' }, icon: 'shield' } },
];
