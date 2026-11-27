/** Kurumlar, platformlar, belge türleri ve kategoriler — içerik çıkarımı için bilgi tabanı. */
export const INSTITUTIONS: Array<{ name: string; match: RegExp; kind: 'portal' | 'kurum' | 'uygulama' | 'mahkeme' | 'şirket'; site?: string }> = [
  { name: 'e-Devlet', match: /e-devlet|edevlet|türkiye\.gov\.tr|turkiye\.gov\.tr/i, kind: 'portal', site: 'turkiye.gov.tr' },
  { name: 'SGK', match: /\bsgk\b|sosyal güvenlik kurumu/i, kind: 'kurum', site: 'sgk.gov.tr' },
  { name: 'UYAP Vatandaş Portalı', match: /uyap/i, kind: 'portal', site: 'vatandas.uyap.gov.tr' },
  { name: 'Web Tapu', match: /web tapu|webtapu/i, kind: 'portal', site: 'webtapu.tkgm.gov.tr' },
  { name: 'Tapu ve Kadastro (TKGM)', match: /tapu müdürlüğü|tkgm|kadastro/i, kind: 'kurum', site: 'tkgm.gov.tr' },
  { name: 'MERSİS', match: /mersis/i, kind: 'portal', site: 'mersis.ticaret.gov.tr' },
  { name: 'İŞKUR', match: /işkur/i, kind: 'kurum', site: 'iskur.gov.tr' },
  { name: 'Dijital Vergi Dairesi', match: /dijital vergi|hazır beyan|gelir idaresi|\bgib\b|interaktif vergi/i, kind: 'portal', site: 'dijital.gib.gov.tr' },
  { name: 'Tüketici Hakem Heyeti', match: /hakem heyet/i, kind: 'kurum' },
  { name: 'Tüketici Mahkemesi', match: /tüketici mahkeme/i, kind: 'mahkeme' },
  { name: 'MHRS', match: /\bmhrs\b/i, kind: 'uygulama', site: 'mhrs.gov.tr' },
  { name: 'e-Nabız', match: /e-?nabız/i, kind: 'uygulama', site: 'enabiz.gov.tr' },
  { name: 'İleti Yönetim Sistemi (İYS)', match: /ileti yönetim|\biys\b/i, kind: 'portal', site: 'iys.org.tr' },
  { name: 'Takasbank', match: /takasbank/i, kind: 'kurum', site: 'takasbank.com.tr' },
  { name: 'BDDK', match: /\bbddk\b/i, kind: 'kurum', site: 'bddk.org.tr' },
  { name: 'Sigorta Bilgi ve Gözetim Merkezi', match: /sigorta bilgi ve gözetim|\bsbm\b/i, kind: 'kurum', site: 'sbm.org.tr' },
  { name: 'Sigorta Tahkim Komisyonu', match: /sigorta tahkim|sigortatahkim/i, kind: 'kurum', site: 'sigortatahkim.org.tr' },
  { name: 'Emeklilik Gözetim Merkezi / BES', match: /\bbes\b|bireysel emeklilik|emeklilik gözetim|\begm\b/i, kind: 'kurum', site: 'egm.org.tr' },
  { name: 'CİMER', match: /cimer/i, kind: 'portal', site: 'cimer.gov.tr' },
  { name: 'BTK', match: /\bbtk\b|bilgi teknolojileri ve iletişim/i, kind: 'kurum', site: 'btk.gov.tr' },
  { name: 'KVKK', match: /kvkk|kişisel verileri koruma/i, kind: 'kurum', site: 'kvkk.gov.tr' },
  { name: 'Ticaret Bakanlığı', match: /ticaret bakanlığı/i, kind: 'kurum', site: 'ticaret.gov.tr' },
  { name: 'Noter', match: /noter/i, kind: 'kurum' },
  { name: 'İcra Dairesi', match: /icra/i, kind: 'kurum' },
  { name: 'Belediye', match: /belediye/i, kind: 'kurum' },
  { name: 'Banka', match: /banka|mobil bankacılık|internet bankacılığı/i, kind: 'şirket' },
  { name: 'Sigorta şirketi', match: /sigorta şirket/i, kind: 'şirket' },
  { name: 'Operatör', match: /operatör|internet aboneliği|turkcell|vodafone|türk telekom/i, kind: 'şirket' },
  { name: 'Havayolu şirketi', match: /havayolu|uçuş|rötar/i, kind: 'şirket' },
  { name: 'Hastane', match: /hastane/i, kind: 'kurum' },
  { name: 'Findeks / KKB', match: /findeks|kredi kayıt bürosu|\bkkb\b/i, kind: 'uygulama', site: 'findeks.com' },
];

export const DOCUMENTS: Array<[RegExp, string]> = [
  [/kira sözleşme/i, 'Kira sözleşmesi'], [/iş sözleşme/i, 'İş sözleşmesi'], [/istifa dilekçe/i, 'İstifa dilekçesi'], [/ibraname/i, 'İbraname'], [/fesih bildirim|haklı fesih/i, 'Fesih bildirimi'],
  [/ihtarname/i, 'İhtarname'], [/dilekçe/i, 'Dilekçe'], [/ödeme emri/i, 'İcra ödeme emri'], [/hizmet döküm/i, 'SGK hizmet dökümü'], [/bordro/i, 'Maaş bordrosu'], [/dekont/i, 'Banka dekontu'],
  [/poliçe/i, 'Sigorta poliçesi'], [/fatura/i, 'Fatura'], [/tapu/i, 'Tapu belgesi'], [/servis raporu|teknik servis/i, 'Teknik servis raporu'], [/ekstre/i, 'Kredi kartı ekstresi'],
  [/sözleşme/i, 'Sözleşme'], [/makbuz/i, 'Makbuz'], [/karar/i, 'Karar'], [/tutanak/i, 'Tutanak'], [/sağlık raporu|rapor/i, 'Rapor'], [/bilet|rezervasyon/i, 'Bilet / rezervasyon'],
];

export const CATEGORIES: Array<[string, RegExp]> = [
  ['Sigorta', /sigorta|poliçe|prim/i], ['Banka ve Finans', /banka|kredi kart|kredi|faiz|aidat|hesap|iban|eft|havale/i], ['SGK ve Emeklilik', /sgk|emekli|prim gün|hizmet döküm|bes\b|bireysel emeklilik/i],
  ['İş Hukuku', /işveren|işçi|kıdem|ihbar|fesih|maaş|mesai|bordro|istifa/i], ['Kira ve Konut', /kira|kiracı|ev sahibi|tahliye/i], ['Tapu ve Gayrimenkul', /tapu|taşınmaz|web tapu|ipotek/i],
  ['Vergi', /vergi|gib|beyanname|mtv/i], ['Sağlık', /hastane|sağlık|muayene|ilaç|mhrs|e-nabız/i], ['Telekom ve Abonelik', /internet|abonelik|operatör|taahhüt|hat\b/i],
  ['Şirket ve MERSİS', /mersis|şirket kur|ortak|yetkili/i], ['Kişisel Veri ve Güvenlik', /kvkk|kişisel veri|dolandır|kimlik bilgi|güvenlik kilidi/i], ['İcra ve Borç', /icra|haciz|borç|ödeme emri/i],
  ['Ulaşım ve Seyahat', /uçuş|havayolu|bilet|rötar/i], ['Tüketici Hakları', /tüketici|iade|ayıplı|garanti|servis|cayma/i],
];

export const ABSOLUTE_CLAIMS = /kesin(likle)?|yüzde yüz|%100|kuruşu kuruşuna|tek kuruş|garanti(li)?|mutlaka alırsın|asla kaybetmezsin|hiçbir koşulda|her zaman|tamamen ücretsiz|otomatik olarak iade/i;
export const WARNING = /dikkat|asla|sakın|uyarı|blöf|tuzak|kaybedersin|hak kaybı|vazgeçme|yapma\b|imzalama|ödeme(ye)?\b.*yapma|çalışma\b|risk|ceza|süreyi kaçır/i;
export const NEGATIVE_ADVICE = /\b(yapma|imzalama|ödeme|çalışma|kabul etme|vazgeçme|kaçırma|bırakma|onaylama)\b[.;,]?/i;
