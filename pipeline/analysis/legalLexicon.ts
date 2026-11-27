/** Turkish legal / public-service knowledge base for content analysis and visual planning. */
export type Institution = { key: string; name: string; match: string[]; kind: 'portal' | 'institution' | 'app' | 'court' | 'regulator' | 'company'; ui?: 'portal' | 'mobile' | 'web' };

export const INSTITUTIONS: Institution[] = [
  { key: 'edevlet', name: 'e-Devlet', match: ['e-devlet', 'edevlet', 'türkiye.gov.tr', 'turkiye.gov.tr'], kind: 'portal', ui: 'portal' },
  { key: 'uyap', name: 'UYAP', match: ['uyap', 'vatandaş portal'], kind: 'portal', ui: 'portal' },
  { key: 'cimer', name: 'CİMER', match: ['cimer', 'cumhurbaşkanlığı iletişim'], kind: 'portal', ui: 'web' },
  { key: 'sgk', name: 'SGK', match: ['sgk', 'sosyal güvenlik kurumu'], kind: 'institution', ui: 'portal' },
  { key: 'bddk', name: 'BDDK', match: ['bddk', 'bankacılık düzenleme'], kind: 'regulator', ui: 'web' },
  { key: 'sbm', name: 'Sigorta Bilgi ve Gözetim Merkezi', match: ['sigorta bilgi ve gözetim', 'sbm'], kind: 'institution' },
  { key: 'tahkim', name: 'Sigorta Tahkim Komisyonu', match: ['sigorta tahkim', 'sigortatahkim'], kind: 'institution', ui: 'web' },
  { key: 'hakem', name: 'Tüketici Hakem Heyeti', match: ['tüketici hakem', 'hakem heyeti'], kind: 'institution', ui: 'portal' },
  { key: 'tuketicimahkemesi', name: 'Tüketici Mahkemesi', match: ['tüketici mahkemesi'], kind: 'court' },
  { key: 'btk', name: 'BTK', match: ['btk', 'bilgi teknolojileri ve iletişim'], kind: 'regulator', ui: 'web' },
  { key: 'enabiz', name: 'e-Nabız', match: ['e-nabız', 'enabız', 'e-nabiz'], kind: 'app', ui: 'mobile' },
  { key: 'mhrs', name: 'MHRS', match: ['mhrs'], kind: 'app', ui: 'mobile' },
  { key: 'gib', name: 'GİB', match: ['gib', 'gelir idaresi', 'hazır beyan', 'interaktif vergi'], kind: 'institution', ui: 'web' },
  { key: 'iskur', name: 'İŞKUR', match: ['işkur'], kind: 'institution', ui: 'web' },
  { key: 'kvkk', name: 'KVKK', match: ['kvkk', 'kişisel verileri koruma'], kind: 'regulator', ui: 'web' },
  { key: 'findeks', name: 'Findeks', match: ['findeks', 'kkb', 'kredi kayıt bürosu'], kind: 'company', ui: 'mobile' },
  { key: 'bes', name: 'BES', match: ['bes ', 'bireysel emeklilik', 'emeklilik gözetim', 'egm'], kind: 'institution' },
  { key: 'bank', name: 'Banka', match: ['banka', 'bankanın', 'bankadan', 'mobil bankacılık', 'internet bankacılığı'], kind: 'company', ui: 'mobile' },
  { key: 'insurer', name: 'Sigorta şirketi', match: ['sigorta şirket'], kind: 'company', ui: 'mobile' },
  { key: 'operator', name: 'Operatör', match: ['operatör', 'turkcell', 'vodafone', 'türk telekom', 'internet aboneliği', 'abonelik'], kind: 'company', ui: 'mobile' },
  { key: 'belediye', name: 'Belediye', match: ['belediye'], kind: 'institution', ui: 'web' },
  { key: 'noter', name: 'Noter', match: ['noter'], kind: 'institution' },
  { key: 'icra', name: 'İcra Dairesi', match: ['icra'], kind: 'institution' },
];

/** imperative procedural verbs (2nd person) → UI action hints */
export const ACTIONS: Array<{ stem: RegExp; action: 'login' | 'search' | 'type' | 'click' | 'open' | 'select' | 'note' | 'send' | 'apply' | 'check' | 'call' | 'download' | 'upload' | 'sign' | 'wait' | 'pay' }> = [
  { stem: /\bgir(iş yap)?\b|giriş yap/, action: 'login' }, { stem: /\bara(ma)?\b|arama çubuğu|sorgula/, action: 'search' }, { stem: /\byaz\b|yazıp|yazarak/, action: 'type' },
  { stem: /tıkla|bas\b|dokun/, action: 'click' }, { stem: /\baç\b|açıp|açın/, action: 'open' }, { stem: /seç|işaretle/, action: 'select' }, { stem: /not et|kaydet|ekran görüntüsü/, action: 'note' },
  { stem: /gönder|ilet/, action: 'send' }, { stem: /başvur|başvuru yap|talep et/, action: 'apply' }, { stem: /kontrol et|incele|bak\b/, action: 'check' }, { stem: /\bara\b.*telefon|arayıp|ara\b/, action: 'call' },
  { stem: /indir/, action: 'download' }, { stem: /yükle|ekle/, action: 'upload' }, { stem: /imzala|e-imza/, action: 'sign' }, { stem: /bekle/, action: 'wait' }, { stem: /öde\b|ödeme yap/, action: 'pay' },
];

export const WARNINGS = ['dikkat', 'asla', 'sakın', 'uyarı', 'blöf', 'tuzak', 'kaybedersin', 'hak kaybı', 'vazgeçme', 'yapma', 'çalışma', 'risk', 'ceza', 'gecikme', 'süreyi kaçır', 'zorunda değil'];
export const CTA = ['abone ol', 'yorum', 'aşağıya yaz', 'beğen', 'paylaş', 'ekrandaki videoda', 'kaydet', 'ekran görüntüsü'];
export const LEGAL_TERMS = ['cayma hakkı', 'tazminat', 'dain-i mürtehin', 'şerh', 'prim', 'poliçe', 'teminat', 'vade', 'faiz', 'sözleşme', 'dilekçe', 'ihtarname', 'tebligat', 'itiraz', 'zamanaşımı', 'hak düşürücü', 'tahkim', 'arabuluculuk', 'icra', 'haciz', 'kıdem', 'ihbar', 'kanun', 'yönetmelik', 'madde', 'mevzuat', 'tüketici', 'kusur', 'ayıplı', 'iade', 'fesih', 'cezai şart', 'kefil'];
