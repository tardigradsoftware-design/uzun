/**
 * VID_001 storyboard (veri): sahne çapaları seslendirmedeki ifadelerdir. React içermez —
 * pipeline bunu okuyup videos/VID_001/storyboard.json + storyboards/VID_001.md üretir.
 */
import type { Anchor } from '../../sync/timeline';
export type Board = Anchor & { visual: string; purpose: string; components: string[] };

export const META = {
  id: 'VID_001', title: "e-Devlet'te Adına Biriken Unutulmuş Paralar Nasıl Sorgulanır ve Hesaba Çekilir? (Adım Adım)", category: 'Dijital hizmetler / Sosyal güvenlik',
  steps: ['SGK ödemeleri', 'BES birikimleri', 'Zamanaşımı', 'IBAN tanımlama', 'B planı'],
  /** giriş hook'u 1.3x, sonrası 1.1x */
  speed: { hookEnd: 'göstereceğim', hook: 1.3, body: 1.1 },
  /** kilitli sır kartı: hook'ta görünür, 5. adımda açılır */
  teaser: { text: 'B planı: Ödeme PTT’ye gittiyse?', from: 'birazdan', unlock: 'beşinci adım' },
  nextTitle: 'e-Devlet MERSİS Güvenlik Kilidi Nasıl Açılır?',
  darkScenes: ['S01', 'S02', 'S03', 'S04', 'S05'],
  thumb: { kicker: 'e-DEVLET', lines: [{ text: 'ADINA' }, { text: 'BEKLEYEN', color: '#FACC15' }, { text: 'PARA VAR MI?' }], big: '₺?', badge: '5 ADIM' },
};

export const BOARD: Board[] = [
  { id: 'S01', from: 'e-Devlet üzerinde', title: 'Kanca', purpose: 'Merak: adına bekleyen ödeme olabilir', visual: 'Kinetik başlık + 3 kaynak kartı (SGK/BES/Banka) "? TL"', components: ['Headline', 'InfoCard'] },
  { id: 'S02', from: 'Zamanında', title: 'Neden kontrol?', transition: 'flash', purpose: 'Risk: zamanaşımı → devir', visual: 'Zaman çizelgesi 4 durak + "Yılda en az 1 kez" kartı', components: ['AnimatedTimeline'] },
  { id: 'S03', from: 'Şimdi hiçbir', title: 'Yol haritası', transition: 'zoomThrough', purpose: '5 adımı önceden göster', visual: 'Büyük "5" + 5 adım listesi', components: ['StepList'] },
  { id: 'S04', from: 'Üstelik', title: 'Sık hata', transition: 'whip', purpose: 'Yalnızca ilk ekrana bakma hatası', visual: '3 kart: SGK kontrol edildi, BES/Banka kırmızı çerçeve', components: ['InfoCard', 'StatusPill'] },
  { id: 'S05', from: 'birazdan', title: '3 kaynak → IBAN', transition: 'flash', purpose: 'Vaat: tek tarama, doğrudan IBAN', visual: 'Üç kaynak çizgilerle merkeze, oradan IBAN kartına', components: ['FlowMerge'] },
  { id: 'S06', from: 'Birinci adım', title: 'ADIM 1/5', transition: 'zoomThrough', step: 0, purpose: 'Adım girişi', visual: 'StepIntro + SGK ikon', components: ['StepIntro'] },
  { id: 'S07', from: 'Tarayıcıdan', title: 'Giriş', transition: 'whip', step: 0, purpose: 'Tarayıcı veya mobil ile giriş', visual: 'Tarayıcı + telefon, maskeli T.C./şifre yazımı, imleç tıklaması', components: ['BrowserSimulation', 'MobilePhoneSimulation', 'AnimatedCursor'] },
  { id: 'S08', from: 'Üstteki arama', title: 'Arama', transition: 'slide', step: 0, purpose: 'Doğru hizmeti bul', visual: 'Kamera arama çubuğuna yakınlaşır; "Şahıs Ödemeleri Sorgulama" yazılır, SGK sonucu seçilir', components: ['GovernmentPortalSimulation', 'SearchInteraction', 'DynamicCamera'] },
  { id: 'S09', from: 'Açılan tabloda', title: 'Sonuç tablosu', transition: 'fade', step: 0, purpose: 'Ödeme türleri, tutar/tarih/durum', visual: 'Temsilî tablo; satırlar söylendikçe gelir, sütunlar vurgulanır', components: ['DataTable', 'StatusPill', 'VerificationTag'] },
  { id: 'S10', from: 'İkinci adım', title: 'ADIM 2/5', transition: 'flash', step: 1, purpose: 'Adım girişi', visual: 'StepIntro + BES ikon', components: ['StepIntro'] },
  { id: 'S11', from: 'Tekrar arama', title: 'Takasbank araması', transition: 'whip', step: 1, purpose: 'Seslendirmedeki sorguyu yaz, Takasbank ekranını aç', visual: 'Kamera arama çubuğuna yakınlaşır; sorgu yazılır; Takasbank sonucu tıklanır', components: ['SearchInteraction', 'DynamicCamera'] },
  { id: 'S12', from: 'Geçmişte', title: 'OKS kayıtları', transition: 'fade', step: 1, purpose: 'Eski işyeri birikimleri + çekme yolu', visual: 'Temsilî Takasbank tablosu küçülür; akış: uygulama → talimat → IBAN', components: ['DataTable', 'Flow'] },
  { id: 'S13', from: 'Çoğu kişi', title: 'Birikim etkisi', transition: 'whip', step: 1, purpose: 'Küçük kesintiler birikir', visual: 'Düşünce balonu üstü çizilir; temsilî birikim grafiği', components: ['AnimatedChart'] },
  { id: 'S14', from: 'Şimdi üçüncü', title: 'Geçiş', transition: 'zoomThrough', step: 1, purpose: 'Sıradaki ekran', visual: 'Banka ikonu + başlık', components: ['Headline'] },
  { id: 'S15', from: 'Üçüncü adım', title: 'ADIM 3/5', transition: 'flash', step: 2, purpose: 'Adım girişi', visual: 'StepIntro + banka ikon', components: ['StepIntro'] },
  { id: 'S16', from: 'Arama çubuğuna Mevduat', title: 'Mevduat araması', transition: 'whip', step: 2, purpose: 'Doğru sorguyu yaz', visual: 'Arama çubuğuna sorgu yazılır', components: ['SearchInteraction'] },
  { id: 'S17', from: 'Son on yıldır', title: '10 yıl kuralı', transition: 'fade', step: 2, purpose: 'Zamanaşımı + şubeye başvuru', visual: 'Zaman çizelgesi, temsilî hesap tablosu, şube kartı, haziran kartı', components: ['AnimatedTimeline', 'DataTable', 'InfoCard'] },
  { id: 'S18', from: 'Senin e-Devlet', title: 'Etkileşim', transition: 'whip', step: 2, purpose: 'Yorum çağrısı', visual: 'Soru başlığı + yorum kutusuna örnek yazım', components: ['Headline'] },
  { id: 'S19', from: 'Dördüncü adım', title: 'ADIM 4/5', transition: 'flash', step: 3, purpose: 'Adım girişi', visual: 'StepIntro + kart ikon', components: ['StepIntro'] },
  { id: 'S20', from: 'Arama çubuğuna Şahıs', title: 'IBAN tanımlama', transition: 'whip', step: 3, purpose: 'Formu adım adım doldur', visual: 'Arama → Yeni Hesap Ekle → form (kendi adına, vadesiz TL, maskeli IBAN) → Kaydet', components: ['SearchInteraction', 'AnimatedCursor', 'Form'] },
  { id: 'S21', from: 'Böylece', title: 'PTT yerine hesap', transition: 'whip', step: 3, purpose: 'Fayda: sıra yok', visual: 'PTT kuyruğu çizilir; telefonda gelen temsilî havale', components: ['BankAccountSimulation', 'MobilePhoneSimulation'] },
  { id: 'S22', from: 'Çoğu rehber', title: 'Özet kart', transition: 'zoomThrough', step: 3, purpose: 'Kaydedilebilir kontrol listesi', visual: 'Yıllık kontrol kartı; ekran görüntüsü çerçevesi', components: ['SummaryChecklist'] },
  { id: 'S23', from: 'Hak kaybı', title: 'Abone', transition: 'flash', step: 3, purpose: 'CTA', visual: 'Abone ol butonu, imleç tıklar', components: ['AnimatedCursor'] },
  { id: 'S24', from: 'Peki ekranda', title: 'Sorun durumu', transition: 'whip', step: 3, purpose: 'PTT’ye aktarıldı / iade edildi', visual: 'Temsilî tabloda durum etiketleri + soru', components: ['DataTable', 'StatusPill'] },
  { id: 'S25', from: 'Beşinci adım', title: 'ADIM 5/5', transition: 'flash', step: 4, purpose: 'Adım girişi', visual: 'StepIntro + PTT ikon', components: ['StepIntro'] },
  { id: 'S26', from: 'Ekranda ödemen', title: 'B planı', transition: 'whip', step: 4, purpose: 'İki çözüm yolu', visual: 'PTT yolu akışı; SGK merkezine temsilî dilekçe (vurgu + mühür)', components: ['Flow', 'LegalDocument', 'DocumentHighlight'] },
  { id: 'S27', from: 'Süreç net', title: 'Süreç', transition: 'whip', step: 4, purpose: 'Sonrası ne olur', visual: 'Zaman çizelgesi + 5–15 iş günü kartı', components: ['AnimatedTimeline', 'InfoCard'] },
  { id: 'S28', from: 'Haklarını koruyan', title: 'Kapanış', transition: 'zoomThrough', purpose: 'Kaynaklar + CTA', visual: 'Resmî kaynaklar paneli + abone', components: ['OfficialSourcePanel'] },
];
