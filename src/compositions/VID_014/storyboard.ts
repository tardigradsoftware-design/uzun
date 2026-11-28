/** VID_014 · Kredi kartı izinsiz çekim ve ters ibraz (chargeback) — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
  id: 'VID_014', title: 'Kredi Kartı İzinsiz Çekim ve Chargeback (Ters İbraz) Nasıl Yapılır? Adım Adım İade Rehberi', category: 'Bankacılık / Dolandırıcılık',
  steps: ['Kartı kapat', 'İtiraz formu', '3D Secure kuralı', 'Süre', 'B planı'],
  speed: { hookEnd: 'alıyor', hook: 1.3, body: 1.1 },
  accent: { a: '#2563EB', b: '#DC2626' },
  teaser: { text: 'Banka reddederse gideceğin yer', from: 'burada en kritik', unlock: 'beşinci adım' },
  keywords: { '3D Secure': '#FCD34D', 'ters ibraz': '#93C5FD', itiraz: '#FCA5A5', iade: '#86EFAC' },
  thumb: { kicker: 'KARTINDAN', lines: [{ text: 'İZİNSİZ' }, { text: 'ÇEKİM Mİ?', color: '#F87171' }, { text: 'GERİ AL' }], big: '₺', badge: 'CHARGEBACK' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Kredi kartından', title: 'İzinsiz çekim', type: 'Hook', props: { mode: 'phone',
    beats: [{ text: 'Haberin olmadan çekim mi?', at: 'haberin olmadan' }, { text: 'PARANI GERİ AL', at: 'geri alabilirsin', color: '#4ADE80' }],
    items: [{ icon: 'card', label: '−4.890,00 TL · ONLINE MAĞAZA', sub: 'Kart harcaması', at: 'internet harcaması', color: '#F87171' }, { icon: 'cart', label: 'Ürün gelmedi', sub: 'sahte e-ticaret', at: 'sahte e-ticaret', color: '#FBBF24' }, { icon: 'refund', label: 'Ters ibraz', sub: 'chargeback', at: 'ters ibraz', color: '#4ADE80' }] } },
  { id: 'S02', from: 'İlk dakikadan', title: '5 adım', type: 'Hook', props: { mode: 'stack', riser: false,
    beats: [{ text: 'İlk dakikadan son sonuca', at: 'ilk dakikadan' }, { text: '5 net adım', at: 'beş net', color: '#93C5FD' }],
    items: [{ icon: 'lock', label: 'Kartı kapat', at: 'ilk dakikadan' }, { icon: 'doc', label: 'İtiraz', at: 'son sonuca' }, { icon: 'shield', label: '3D Secure', at: 'kadar' }, { icon: 'clock', label: 'Süre', at: 'beş net' }, { icon: 'gavel', label: 'Hakem', at: 'anlatıyorum' }] } },
  { id: 'S03', from: 'Burada en kritik', title: '3D Secure', type: 'Hook', props: { mode: 'reveal', riser: false,
    beats: [{ text: 'En kritik fark', at: 'en kritik' }, { text: 'tek cümle = hızlı iade', at: 'tek cümleyi', color: '#4ADE80' }],
    reveal: { text: '3D SECURE', at: '3d secure', color: '#FDE68A', sub: '3. adımda' } } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'Kartı saniyeler içinde kalıcı kapat', icon: 'lock', color: '#DC2626' } },
  { id: 'S05', from: 'Bilgin dışında', title: 'Kayıp/çalıntı', type: 'Phone', props: { app: 'Örnek Bank · Kart Ayarları', appColor: '#1E40AF',
    items: [{ title: 'Kartlarım ve Kart Ayarları', at: 'kartlarım' }, { title: 'İnternet alışverişi: Kapat', sub: 'yetmez', tone: 'warn', at: 'internete kapatmakla' }, { title: 'Kayıp / Çalıntı', sub: 'kalıcı iptal', tone: 'danger', right: '›', at: 'kayıp veya' }, { title: 'Yeni kart talep et', tone: 'ok', at: 'yeni kart' }],
    tap: { item: 2, at: 'kalıcı iptal', action: 'Kart kalıcı kapatıldı' }, side: [{ icon: 'msg', title: 'Harcama SMS’i geldiği an', at: 'harcama sms' }, { icon: 'x', title: 'Art arda çekimleri kes', at: 'art arda', color: '#DC2626' }] } },
  { id: 'S06', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Dönem içine düşünce itiraz formu aç', icon: 'doc', variant: 'giant' } },
  { id: 'S07', from: 'Harcama provizyondan', title: 'İtiraz', type: 'Form', props: { portal: 'banka', breadcrumb: 'Kartlar  ›  Dönem İçi Hareketler  ›  Harcama İtirazı', title: 'Harcama itirazı',
    fields: [{ label: 'İşlem', value: 'ONLINE MAĞAZA · 4.890,00 TL', at: 'dönem içi' }], checks: [{ label: 'Kart bilgim dışında harcama yapıldı', at: 'kart bilgim' }, { label: 'Mal veya hizmet teslim edilmedi', at: 'mal veya' }],
    submit: { label: 'İtirazı gönder', at: 'seçeneğini işaretle' }, success: { title: 'İtiraz alındı' } } },
  { id: 'S08', from: 'Banka temsilcisi', title: 'Net cevap', type: 'Compare', props: {
    wrong: { title: 'Temsilci', items: ['“Şifrenizle işlem yapılmış”', '“İade çıkmaz”'], at: 'banka temsilcisi' },
    right: { title: 'Senin cevabın', items: ['“3D Secure SMS onayım yok”', '“İtirazımı yazılı kayda alın”'], at: 'vereceğin net' } } },
  { id: 'S09', from: 'Şimdi dilekçeye', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'Dilekçeye yazılacak', at: 'dilekçeye' }, { text: 'o kritik kural', at: 'kritik kurala', mark: ['kural'] }], icon: 'shield', hits: ['kritik kurala'] } },

  { id: 'S10', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: '3D Secure kuralını dilekçeye yaz', icon: 'shield' } },
  { id: 'S11', from: 'Telefonuna 3D', title: 'Dilekçe', type: 'Doc', props: { title: 'HARCAMA İTİRAZ DİLEKÇESİ', subtitle: 'Örnek Bank A.Ş. Kart Hizmetleri’ne', at: 'telefonuna',
    body: '••.••.2026 tarihli 4.890,00 TL tutarlı işlem bilgim dışında yapılmıştır.\n\nİşlem **3D Secure onayı olmadan** gerçekleştirilmiştir; güvenlik zaafı bankaya aittir. Tutarın iadesini talep ederim.',
    highlight: '3d secure onayı', stamp: { text: 'KAYDA ALINDI', at: 'açıkça vurgula' }, side: [{ icon: 'gavel', title: 'Yargıtay kararları', sub: 'güvenlik zaafı bankaya ait', at: 'yargıtay' }] } },
  { id: 'S12', from: 'Senin veya bir yakınının', title: 'Yorum', type: 'Question', props: { question: 'Senin kartından da haberin olmadan çekim oldu mu?', comment: 'Ters ibrazla 40 günde geri aldım', at: 'senin veya', commentAt: 'aşağıya' } },

  { id: 'S13', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'Süreyi kaçırma', icon: 'clock', variant: 'giant' } },
  { id: 'S14', from: 'Ters ibraz başvurusu', title: 'Süre', type: 'Timeline', props: { title: 'İşlem tarihinden itibaren',
    points: [{ label: 'İşlem günü', at: 'işlem tarihinden' }, { label: 'İlk 30 gün', sub: 'Süreç çok hızlanır', tone: 'ok', at: 'ilk 30' }, { label: '120 güne kadar', sub: 'Genellikle son sınır', tone: 'warn', at: '120 güne' }] } },
  { id: 'S15', from: 'Çoğu rehber', title: 'Kontrol kartı', type: 'Checklist', props: { title: 'Ters ibraz kontrol kartı', at: 'tek kartta',
    items: [{ text: 'Kayıp/Çalıntı ile kalıcı kapat', at: 'kritik noktaları' }, { text: 'Dönem içine düşünce itiraz formu', at: 'senin için' }, { text: '“3D Secure onayı olmadan” yaz', at: 'acil müdahale' }, { text: 'İlk 30 gün içinde başvur', at: 'ekran görüntüsünü' }] } },
  { id: 'S16', from: 'Bu tür acil', title: 'Abone', type: 'Cta', props: { text: 'Acil anlar için rehber arşivin hazır olsun', at: 'abone ol' } },
  { id: 'S17', from: 'Peki banka harcama', title: 'Ret', type: 'Statement', props: { kicker: 'Peki ya…', lines: [{ text: 'Banka itirazı reddederse?', at: 'reddederse', mark: ['reddederse?'] }, { text: 'Ücretsiz üst hakem heyeti', at: 'ücretsiz üst' }], icon: 'gavel', hits: ['ücretsiz üst'] } },

  { id: 'S18', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'Banka reddederse B planı', icon: 'gavel' } },
  { id: 'S19', from: 'Banka itirazına', title: 'TBB', type: 'Flow', props: { title: 'TBB Bireysel Müşteri Hakem Heyeti',
    nodes: [{ icon: 'doc', title: 'İtiraz formu + ekstre', at: 'itiraz formu' }, { icon: 'gavel', title: 'Savcılık tutanağı', sub: 'varsa', at: 'savcılık' }, { icon: 'search', title: 'e-Devlet başvurusu', sub: 'ücretsiz', at: 'türkiye bankalar' }, { icon: 'money', title: 'Paranı geri al', at: 'geri alırsın', color: '#16A34A' }] } },
  { id: 'S20', from: 'Süreç takvimi', title: 'Takvim', type: 'Timeline', props: { title: 'Süreç takvimi',
    points: [{ label: 'Ters ibraz', sub: '30–45 gün', at: '30 ila' }, { label: 'Haksız ret', tone: 'danger', at: 'haksız ret' }, { label: 'TBB Hakem Heyeti', sub: '60–90 günde bağlayıcı karar', tone: 'ok', at: '60 ila' }] } },
  { id: 'S21', from: 'Kredi kartındaki', title: 'Sıradaki', type: 'Bank', props: { title: 'İzinsiz çekimi geri almayı biliyorsun', label: 'Ters ibraz iadesi (temsilî)', amount: 4890, at: 'ters ibrazla',
    side: [{ icon: 'card', title: 'Yıllık kart aidatları', sub: '10 yıl geriye nakit iade', at: 'yıllık üyelik' }] } },
];
