/** VID_003 · Kredi hayat sigortası iptali ve iade — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

const SIG = { name: 'Örnek Sigorta · Poliçe İşlemleri', brand: '#0F766E', url: 'online.orneksigorta.com.tr' };
const G = '#4ADE80';

export const META: Meta = {
  id: 'VID_003', title: 'Kredi Hayat Sigortası İptali ve Para İadesi Nasıl Alınır? (Şubeye Gitmeden Adım Adım)', category: 'Bankacılık / Sigorta',
  steps: ['30 gün cayma', 'Poliçeyi bul', 'Yazılı iptal', 'Faiz blöfü', 'B planı'],
  speed: { hookEnd: 'çalışıyor', hook: 1.3, body: 1.1 },
  accent: { a: '#0D9488', b: '#2563EB' },
  teaser: { text: 'Banka ret verirse parayı nasıl alacaksın?', from: 'şubeye gitmeden paranı', unlock: 'beşinci adım' },
  keywords: { sigorta: '#5EEAD4', iptal: '#FCA5A5', iade: '#86EFAC', poliçe: '#93C5FD' },
  thumb: { kicker: 'KREDİ ÇEKTİYSEN', lines: [{ text: 'SİGORTA' }, { text: 'PARANI', color: '#4ADE80' }, { text: 'GERİ AL' }], big: '₺', badge: 'ŞUBESİZ' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Bankadan ihtiyaç', title: 'Para bankada', type: 'Hook', props: { mode: 'reveal',
    beats: [{ text: 'Kredi çektin mi?', at: 'bankadan' }, { text: 'O hayat sigortası parası', at: 'hayat sigortası' }, { text: 'bankada KALMAK ZORUNDA DEĞİL', at: 'bırakmak', color: G }],
    reveal: { text: '₺ İADE', at: 'zorunda değilsin', color: G },
    items: [{ icon: 'money', label: 'İhtiyaç', sub: 'kredisi', at: 'ihtiyaç' }, { icon: 'car', label: 'Taşıt', sub: 'kredisi', at: 'taşıt' }, { icon: 'home', label: 'Konut', sub: 'kredisi', at: 'konut' }] } },
  { id: 'S02', from: 'Sigortacılık mevzuatına', title: 'Zorunlu değil', type: 'Hook', props: { mode: 'stack', riser: false,
    beats: [{ text: 'Yasal olarak ZORUNLU DEĞİL', at: 'yasal olarak', color: '#FDE68A' }, { text: 'Şubeye gitmeden iptal et', at: 'şubeye gitmeden' }, { text: '5 net adım', at: 'beş net', color: G }],
    items: [{ icon: 'clock', label: '30 gün', at: 'iptal edip' }, { icon: 'search', label: 'Poliçe', at: 'paranı geri' }, { icon: 'doc', label: 'Yazılı talep', at: 'hiçbir detayı' }, { icon: 'scale', label: 'Faiz blöfü', at: 'beş net' }, { icon: 'gavel', label: 'B planı', at: 'süreci anlatıyorum' }] } },
  { id: 'S03', from: 'Şubeye gitmeden paranı', title: 'Blöf', type: 'Hook', props: { mode: 'alarm', riser: false,
    beats: [{ text: 'Bankaların neredeyse tamamı…', at: 'bankaların' }, { text: 'FAİZ ARTAR blöfü', at: 'faiz artışı', color: '#F87171' }],
    reveal: { text: '4. ADIM', at: 'dördüncü adımda', color: '#FDE68A', sub: 'blöfe karşı hazırlık' } } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: '30 gün cayma hakkını kontrol et', icon: 'calendar' } },
  { id: 'S05', from: 'Krediyi çektiğin', title: '30 gün', type: 'Timeline', props: { title: 'Cayma hakkı: ilk 30 gün',
    points: [{ label: 'Poliçe kesildi', sub: 'Kredi günü', at: 'krediyi çektiğin' }, { label: '30 gün içinde iptal', sub: 'Başvuru yap', tone: 'warn', at: 'ilk 30 gün' }, { label: '%100 iade', sub: 'Kesintisiz', tone: 'ok', at: 'yüzde yüzü' }] } },
  { id: 'S06', from: 'Otuz günü geçtiysen', title: 'Gün bazlı', type: 'Calc', props: { title: '30 günü geçtiysen de vazgeçme', side: 'Kalan vade günlerine denk gelen tutar gün bazlı hesaplanıp iade edilir.', at: 'kalan vade',
    items: [{ label: 'Ödenen prim', value: 7200 }, { label: 'Kullanılan süre payı', value: -1800 }], totalLabel: 'İade', note: 'Temsilî örnek hesap' } },

  { id: 'S07', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Poliçe numaranı ve şirketi tespit et', icon: 'search', variant: 'giant', org: 'Sigorta Bilgi ve Gözetim Merkezi' } },
  { id: 'S08', from: 'e-Devlet’e gir', title: 'Arama', type: 'Search', props: { portal: 'edevlet', query: 'Hayat Sigortası Poliçe Sorgulama', type: 'hayat sigortası', typeEnd: 'yaz', resultsAt: 'sigorta bilgi', click: 'hizmetini aç',
    results: [{ title: 'Hayat Sigortası Poliçe ve Tazminat Bilgileri Sorgulama', org: 'Sigorta Bilgi ve Gözetim Merkezi' }] } },
  { id: 'S09', from: 'Aktif poliçenin', title: 'Poliçe', type: 'Table', props: { portal: 'edevlet', breadcrumb: 'Sigorta Bilgi ve Gözetim Merkezi  ›  Hayat Sigortası Poliçe Sorgulama', title: 'Aktif poliçeleriniz',
    columns: ['Poliçe no', 'Başlangıç', 'Sigorta şirketi', 'Durum'], widths: [1.2, 1, 1.6, 1],
    rows: [{ cells: ['HS-••••••42', '12.06.2026', 'Örnek Hayat Sigorta A.Ş.', { pill: 'Aktif', tone: 'ok' }], at: 'aktif poliçenin' }],
    cols: [{ col: 0, at: 'poliçe numarasını' }, { col: 1, at: 'başlangıç tarihini' }, { col: 2, at: 'tam adını' }] } },
  { id: 'S10', from: 'Banka temsilcisi', title: 'Net cevap', type: 'Compare', props: {
    wrong: { title: 'Banka: “Kredi şartı”', items: ['“Bu sigorta zorunlu”', '“İptal edemeyiz”'], at: 'banka temsilcisi' },
    right: { title: 'Senin cevabın', items: ['6502 sayılı kanuna göre zorunlu değil', '“Yazılı iptal talebimi kayda alın”'], at: 'vereceğin net' } } },
  { id: 'S11', from: 'Şimdi şubeye gitmeden', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'Şubeye gitmeden', at: 'şubeye gitmeden' }, { text: 'yazılı talebi gönder', at: 'yazılı talebi', mark: ['yazılı'] }], icon: 'msg', hits: ['yazılı talebi'] } },

  { id: 'S12', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'Yazılı iptal ve iade talebi gönder', icon: 'doc' } },
  { id: 'S13', from: 'Bankayı arayıp', title: 'Telefon değil', type: 'Phone', props: { app: 'Örnek Sigorta', appColor: '#0F766E',
    items: [{ title: 'Poliçelerim', sub: 'Kredi hayat sigortası', at: 'doğrudan' }, { title: 'Poliçe İşlemleri', sub: 'İptal / iade talebi', at: 'poliçe işlemleri' }, { title: 'Müşteri hizmetleri e-posta', sub: 'Resmi adres', at: 'e-posta' }],
    tap: { item: 1, at: 'yazılı başvuru', action: 'Yazılı talep oluştur' },
    side: [{ icon: 'x', title: 'Bankayı arayıp ikna olma', sub: 'Telefonda vazgeçirilmeye çalışılırsın', at: 'bankayı arayıp', color: '#DC2626' }, { icon: 'check', title: 'Doğrudan sigorta şirketi', sub: 'Uygulama veya resmi e-posta', at: 'doğrudan', color: '#16A34A' }] } },
  { id: 'S14', from: 'Metne T.C.', title: 'Talep metni', type: 'Doc', props: { title: 'POLİÇE İPTAL VE PRİM İADE TALEBİ', subtitle: 'Örnek Hayat Sigorta A.Ş. Müşteri Hizmetleri’ne', at: 'metne',
    body: 'T.C. Kimlik No: ••••••••••• · Poliçe No: HS-••••••42\n\n**30 gün cayma hakkım veya erken iptal hakkım kapsamında** poliçemin iptalini ve prim bedelinin **kendi adıma kayıtlı IBAN numarama iadesini** talep ederim.',
    highlight: 'cayma hakkın', stamp: { text: 'GÖNDERİLDİ', at: 'gönder' }, signature: true } },
  { id: 'S15', from: 'Senin bankan da', title: 'Yorum', type: 'Question', props: { question: 'Senin bankan da “faiz artar” blöfü yaptı mı?', comment: 'Bankam faiz artar dedi, iptal ettim!', at: 'senin bankan', commentAt: 'aşağıya' } },

  { id: 'S16', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'Faiz artışı blöfüne karşı önlem al', icon: 'scale', variant: 'giant', org: 'Kredi sözleşmesi' } },
  { id: 'S17', from: 'Banka iptal edersen', title: 'Sözleşme', type: 'Doc', props: { title: 'KREDİ SÖZLEŞMESİ', subtitle: 'Faiz ve masraflar · md. 7', at: 'banka iptal',
    body: 'Kredi faiz oranı yıllık %••,•• olarak belirlenmiştir.\n\n**Sigortalı ve sigortasız faiz farkı** bu sözleşmede ayrıca belirtilmemişse, sigorta iptali faiz oranını değiştirmez.',
    highlight: 'sigortalı-sigortasız', side: [{ icon: 'search', title: 'Faiz farkı yazıyor mu?', sub: 'Sözleşmeni kontrol et', at: 'kredi sözleşmeni' }, { icon: 'check', title: 'Yazmıyorsa', sub: 'Faizi değiştiremezler', at: 'faizi değiştiremezler', color: '#16A34A' }] } },
  { id: 'S18', from: 'Açıkça yazıyorsa', title: 'Ucuz poliçe', type: 'Flow', props: { title: 'Yazıyorsa bile: ucuzunu kendin bul',
    nodes: [{ icon: 'x', title: 'Pahalı poliçeyi iptal et', sub: 'Bankanın sigortası', at: 'pahalı poliçesini', color: '#DC2626' }, { icon: 'shield', title: 'Başka acente', sub: 'aynı teminat, daha ucuz', at: 'başka bir sigorta' }, { icon: 'doc', title: 'Dain-i mürtehin şerhi', sub: 'bankaya sun', at: 'dain-i', color: '#16A34A' }] } },
  { id: 'S19', from: 'Çoğu rehber', title: 'Özet kart', type: 'Checklist', props: { title: 'Kredi sigortası iade özet kartı', at: 'tek kartta',
    items: [{ text: '30 gün içinde: %100 iade', sub: 'Sonrasında gün bazlı', at: 'kritik noktaları' }, { text: 'SBM’den poliçe no ve şirket', at: 'senin için' }, { text: 'Sigorta şirketine yazılı talep', sub: 'Uygulama veya resmi e-posta', at: 'süreleri' }, { text: 'Faiz farkı sözleşmede yoksa değişmez', at: 'ekran görüntüsünü' }] } },
  { id: 'S20', from: 'Tek bir hak kaybında', title: 'Abone', type: 'Cta', props: { text: 'Binlerce liralık hak kaybına izin verme', at: 'abone ol' } },
  { id: 'S21', from: 'Peki sigorta şirketi', title: 'Ret gelirse', type: 'Statement', props: { kicker: 'Peki ya…', lines: [{ text: '15 iş günü içinde reddederse?', at: '15 iş', mark: ['reddederse?'] }, { text: 'Paranı zorla nasıl alacaksın?', at: 'zorla' }], icon: 'alert', hits: ['zorla'] } },

  { id: 'S22', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'B planı: BDDK ve Sigorta Tahkim', icon: 'gavel' } },
  { id: 'S23', from: 'Sigorta şirketi veya banka 15', title: 'B planı', type: 'Flow', props: { title: '15 iş günü içinde iade yoksa',
    nodes: [{ icon: 'doc', title: 'Yazılı talep + poliçe', sub: 'elindeki belgeler', at: 'yazılı iptal talebin' }, { icon: 'alert', title: 'BDDK e-Şikayet', sub: 'e-Devlet üzerinden', at: 'bddk' }, { icon: 'scale', title: 'Sigorta Tahkim Komisyonu', sub: 'sigortatahkim.org', at: 'sigorta tahkim' }, { icon: 'money', title: 'Kuruşu kuruşuna', sub: 'paranı al', at: 'kuruşu', color: '#16A34A' }] } },
  { id: 'S24', from: 'Süreç takvimi', title: 'Takvim', type: 'Timeline', props: { title: 'Süreç takvimi',
    points: [{ label: 'Yazılı başvuru', sub: 'Talep gönderildi', at: 'yazılı başvurudan' }, { label: 'En geç 15 iş günü', sub: 'Prim iadesi hesabına', tone: 'ok', at: 'en geç' }, { label: 'Ret: Tahkim', sub: 'Ortalama 2–4 ay', tone: 'warn', at: 'ret gelirse' }] } },
  { id: 'S25', from: 'Kredi hayat sigortası paranı', title: 'Sıradaki', type: 'Bank', props: { title: 'Sigorta paran bankada kalmadı', label: 'Prim iadesi (temsilî)', amount: 5400, at: 'bankada bırakmadın',
    side: [{ icon: 'piggy', title: 'Eski işyeri BES kesintileri', sub: 'Haberin olmadan bekliyor olabilir', at: 'eski işyerlerinden' }, { icon: 'shield', title: 'SGK şahıs ödemeleri', sub: 'e-Devlet’ten kontrol et', at: 'sgk şahıs' }] } },
];
