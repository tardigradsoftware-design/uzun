/** VID_019 · Trafik cezasına UYAP'tan itiraz — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
  id: 'VID_019', title: 'Trafik Cezasına İtiraz Nasıl Yapılır? UYAP Üzerinden Radar ve Park Cezası İptal Rehberi', category: 'Trafik / İdari para cezası',
  steps: ['15 gün + indirim', 'İptal gerekçeleri', 'Tek PDF', 'UYAP başvurusu', 'e-imzasız + iade'],
  speed: { hookEnd: 'geri alırsın', hook: 1.3, body: 1.1 },
  accent: { a: '#EA580C', b: '#16A34A' },
  teaser: { text: 'Kazanırsan parayı nereden çekeceksin?', from: 'üstelik', unlock: 'beşinci adım' },
  keywords: { radar: '#FDBA74', itiraz: '#FCA5A5', UYAP: '#93C5FD', '15 gün': '#FCD34D' },
  thumb: { kicker: 'TRAFİK CEZASI', lines: [{ text: 'ÖDEMEDEN' }, { text: 'İTİRAZ ET', color: '#FB923C' }], big: '15', bigColor: '#FACC15', badge: 'GÜN · UYAP' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Uyarı levhası', title: 'Haksız ceza', type: 'Hook', props: { mode: 'alarm',
    beats: [{ text: 'Levhasız radar, fotoğrafsız tutanak…', at: 'uyarı levhası' }, { text: 'hatalı plaka okuması', at: 'hatalı plaka', color: '#FDBA74' }],
    reveal: { text: 'ÖDEME!', at: 'ödemek zorunda', color: '#FDE68A', sub: 'önce itiraz hakkını bil' },
    items: [{ icon: 'car', label: 'Radar cezası', sub: '•.••• TL', at: 'radardan', color: '#F87171' }, { icon: 'receipt', label: 'Tutanak', sub: 'fotoğraf yok', at: 'tutanaktan', color: '#FBBF24' }] } },
  { id: 'S02', from: 'Adliyeye bile', title: 'UYAP', type: 'Hook', props: { mode: 'reveal', riser: false,
    beats: [{ text: 'Adliyeye gitmeden', at: 'adliyeye' }, { text: 'UYAP’tan ÜCRETSİZ itiraz', at: 'ücretsiz itiraz', color: '#4ADE80' }],
    reveal: { text: '0 ₺ HARÇ', at: 'beş net', color: '#4ADE80', sub: '5 net adım' } } },
  { id: 'S03', from: 'Üstelik', title: 'İndirim taktiği', type: 'Hook', props: { mode: 'split', riser: false,
    beats: [{ text: 'İndirim taktiği', at: 'indirim taktiğini', color: '#FDE68A' }],
    items: [{ icon: 'x', label: 'Kaybetsen', sub: 'Faiz ödemezsin', at: 'kaybetsen bile', color: '#FBBF24' }, { icon: 'refund', label: 'Kazansan', sub: 'Paran geri gelir', at: 'kazanırsan', color: '#4ADE80' }] } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: '15 gün süresini ve indirim taktiğini bil', icon: 'calendar' } },
  { id: 'S05', from: 'Trafik cezası sana', title: '15 gün', type: 'Timeline', props: { title: 'Tebliğden itibaren',
    points: [{ label: 'Tebliğ', at: 'tebliğ edildiği' }, { label: '%25 indirimle öde', sub: 'erken ödeme', tone: 'ok', at: 'yüzde 25' }, { label: '15 gün içinde itiraz', sub: 'yine yapabilirsin', tone: 'warn', at: 'yine 15' }] } },
  { id: 'S06', from: 'İtirazı kazanırsan', title: 'Kazan-kazan', type: 'Compare', props: {
    wrong: { title: 'Kaybedersen', items: ['Faiz ödememiş olursun', 'İndirimli ödemiştin'], at: 'kaybedersen' },
    right: { title: 'Kazanırsan', items: ['Ödediğin para hesabına döner'], at: 'itirazı kazanırsan' } } },
  { id: 'S07', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Güçlü iptal gerekçelerini kontrol et', icon: 'search', variant: 'giant' } },
  { id: 'S08', from: 'Cezanın yanında', title: 'Gerekçeler', type: 'Cards', props: { title: 'İptal şansını yükselten 4 gerekçe',
    cards: [{ icon: 'camera', title: 'Fotoğraf / radar kaydı yok', at: 'fotoğraf veya' }, { icon: 'alert', title: 'Uyarı levhası yok', at: 'radar levhası' }, { icon: 'car', title: 'Plaka başka araca ait', at: 'plaka başka' }, { icon: 'clock', title: '10 iş gününde tebligat yok', at: '10 iş', tone: 'warn' }], hits: ['iptal şansın'] } },
  { id: 'S09', from: 'Çoğu sürücü', title: 'Yanılgı', type: 'Compare', props: {
    wrong: { title: 'Yanılgı', items: ['“Nasıl olsa iptal olmaz”', '“Uğraşmaya değmez”'], at: 'çoğu sürücü' },
    right: { title: 'Gerçek', items: ['Uyarısız radar cezaları iptal ediliyor', 'Fotoğrafsız cezalar her gün iptal'], at: 'oysa' } } },
  { id: 'S10', from: 'Şimdi evraklarını', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'Tüm evrak tek PDF’te', at: 'tek pdf’te', mark: ['PDF’te'] }], icon: 'doc', hits: ['tek pdf’te'] } },

  { id: 'S11', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'Evraklarını tek PDF’te birleştir', icon: 'doc' } },
  { id: 'S12', from: 'İtiraz dilekçeni', title: 'PDF', type: 'Cards', props: { title: 'Tek PDF dosyası',
    cards: [{ icon: 'doc', title: 'İtiraz dilekçesi', at: 'itiraz dilekçeni' }, { icon: 'receipt', title: 'Tutanak ön-arka', at: 'ön-arka' }, { icon: 'car', title: 'Ruhsat + kimlik', at: 'ruhsat' }, { icon: 'camera', title: 'Makbuz + levhasız yol fotoğrafı', at: 'ödeme makbuzun' }] } },
  { id: 'S13', from: 'Sana da hiç', title: 'Yorum', type: 'Question', props: { question: 'Hiç bulunmadığın yerden ceza geldi mi?', comment: 'Plakam yanlış okunmuş, iptal ettirdim', at: 'sana da', commentAt: 'aşağıya' } },

  { id: 'S14', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'UYAP Vatandaş’tan ücretsiz başvur', icon: 'gavel', variant: 'giant', org: 'vatandas.uyap.gov.tr' } },
  { id: 'S15', from: 'E-imzan veya', title: 'UYAP', type: 'Form', props: { portal: 'uyap', breadcrumb: 'Dava Açılış İşlemleri  ›  Sulh Ceza Hakimliği  ›  İdari Para Cezasına İtiraz', title: 'İdari para cezasına itiraz',
    fields: [{ label: 'Yargı birimi', value: 'Örnek İl Sulh Ceza Hakimliği', at: 'cezanın kesildiği' }, { label: 'Ek', value: 'itiraz_evraklari.pdf', at: 'pdf dosyanı' }], checks: [{ label: 'e-imza / mobil imza ile imzala', at: 'imzala' }],
    submit: { label: 'Gönder', at: 've gönder' }, success: { title: 'Başvuru iletildi', sub: 'Harç alınmaz' } } },
  { id: 'S16', from: 'Çoğu rehber', title: 'İtiraz kartı', type: 'Checklist', props: { title: 'Trafik cezası itiraz kartı', at: 'tek kartta',
    items: [{ text: '15 gün · %25 indirimle öde + itiraz', at: 'kritik noktaları' }, { text: 'Fotoğraf, levha, plaka, tebligat kontrolü', at: 'senin için' }, { text: 'Tüm evrak tek PDF', at: '15 gün kuralını' }, { text: 'UYAP → Sulh Ceza → İtiraz', at: 'ekran görüntüsünü' }] } },
  { id: 'S17', from: 'Bu tür acil', title: 'Abone', type: 'Cta', props: { text: 'Acil anlar için rehber arşivin hazır olsun', at: 'abone ol' } },
  { id: 'S18', from: 'Peki e-imzan yoksa', title: 'Sorular', type: 'Statement', props: { kicker: 'Peki…', lines: [{ text: 'e-İmzan yoksa?', at: 'e-imzan yoksa' }, { text: 'Kazanınca parayı nereden çekeceksin?', at: 'iptal kararı', size: 54 }], icon: 'question', hits: ['iptal kararı'] } },

  { id: 'S19', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'e-İmzasız başvuru ve iade', icon: 'refund' } },
  { id: 'S20', from: 'E-imzan yoksa aynı', title: 'İade', type: 'Flow', props: { nodes: [{ icon: 'building', title: 'Sulh Ceza ön bürosu', sub: 'ücretsiz teslim', at: 'ön bürosuna' }, { icon: 'doc', title: 'İptal kararı', at: 'iptal kararı' }, { icon: 'search', title: 'Dijital Vergi Dairesi', sub: 'kararı yükle', at: 'dijital vergi' }, { icon: 'money', title: 'IBAN’ına iade', at: 'iban’ına', color: '#16A34A' }] } },
  { id: 'S21', from: 'Süreç takvimi', title: 'Takvim', type: 'Bank', props: { title: 'UYAP’tan 15 gün içinde başvur', label: 'Ceza iadesi · Dijital Vergi Dairesi (temsilî)', amount: 1491, at: 'doğrudan iban’ına',
    side: [{ icon: 'clock', title: '1–3 ay içinde karar', at: '1 ila' }, { icon: 'check', title: 'İptal kararı çıkınca', sub: 'ödediğin tutar iade', at: 'iptal kararı çıktığında', color: '#16A34A' }] } },
  { id: 'S22', from: 'Haksız trafik cezasını', title: 'Sıradaki', type: 'Statement', props: { kicker: 'Tamamlandı', lines: [{ text: 'Haksız cezayı iptal ettirmeyi öğrendin', at: 'haksız trafik', mark: ['öğrendin'], size: 60 }, { text: 'Sırada: gizli vergi, dava ve icra kontrolü', at: 'tebligat ulaşmadan', size: 52 }], big: { text: '3 EKRAN', at: 'aylık yapman', color: '#DC2626', sub: 'aylık borç kontrolü' }, icon: 'search' } },
];
