# Efekt kataloğu (kullanıcı talimatı, 2026-12)

VID_021'den itibaren her videoda bu efektler **görsel estetik ve doğru anlatım için mutlaka** kullanılır. Kural: her efekt anlatılan şeyi daha net göstermek için seçilir, süs için değil. Bir videoda her kategoriden en az birkaç efekt bulunur ve aynı efekt arka arkaya tekrarlanmaz.

Mevcut kurallarla uyum (değişmez):
- Açık tema korunur.
- Hiçbir şey ekran dışına taşmaz. Zoom efektleri kadrajı büyütmez; içerik kadraj içinde ölçeklenir, e-Devlet paneli istisnadır.
- Telifli logo kullanılmaz.

## Profesyonellik ilkeleri (kullanıcı: "anlamlı, mantıklı, efektif; ben çıktıları bilirim")
- **Anlam önce:** her efekt seslendirmedeki ifadeyi görselleştirir; efekt adı değil anlatım seçilir. Anlamı yoksa kullanılmaz.
- **Ölçülülük:** bir çekimde en fazla 1 ana efekt + 1 destek efekti. Aynı efekt arka arkaya gelmez.
- **Easing:** doğrusal hareket yok. Girişler ease-out, çıkışlar ease-in, yaylanma yalnızca vurguda. Süreler tutarlı: mikro 6–10 tik, giriş 10–16, geçiş 12–20.
- **Örtüşen hareket:** öğeler kademeli (stagger 2–4 tik) gelir, hepsi aynı anda değil. Ana nesne önce, destek sonra.
- **Derinlik:** gölge yönü ve büyüklüğü tutarlı. Ön plan hızlı, arka plan yavaş hareket eder (parallax).
- **Okunabilirlik:** yazı hareket hâlindeyken okunmaz. Metin oturduktan sonra en az 1 sn sabit kalır.
- **Sesle uyum:** her olay hareketi kelime vurgusuna ve ses efektine kare kare denk gelir.
- **Kalite kontrolü:** her taslakta kareler incelenir. Ucuz görünen, gereksiz ya da üst üste binen her şey düzeltilir.

Uygulama: `src/tempo/fx.tsx` (+ yeni efektler eklendikçe aynı dosya); çekimde kod adıyla yorum: `// CAM-04`.

| Kod | Efekt | Ne zaman kullanılır (anlatım) |
|---|---|---|
| CAM-01 | Orbit | Tek nesneyi (kart, belge, bina) etrafında dönerek tanıtmak |
| CAM-02 | Digital Zoom | Ekranda bir alana dikkat çekmek (içerik ölçeklenir) |
| CAM-03 | Zoom-Through Cut | Bir nesnenin "içine" girip sonraki sahneye geçmek |
| CAM-04 | Pull-Back Reveal | Detaydan geniş resme: "aslında mesele büyük" |
| CAM-05 | Vertigo (Dolly Zoom) | Şok / panik anı (sahte rakam, ceza) — kısa |
| CAM-06 | Parallax Depth | Katmanlı sahnelerde derinlik (ön plan–arka plan) |
| CAM-07 | Whip Pan | İki sahne/konu arası hızlı geçiş |
| CAM-08 | Handheld Micro-Shake | Gerilim, belgesel hissi |
| CAM-09 | Isometric Tilt | Süreç/sistem şeması, akış |
| CAM-10 | Rack Focus | Odak değiştirme: bulanık → net (önemli olana geç) |
| CAM-11 | Dutch Angle Snap | "Bir şey ters gidiyor" vurgusu |
| CAM-12 | 3D Card Flip | Ön/arka bilgi, efsane ↔ gerçek |
| CAM-13 | Fly-Through Corridor | Adım adım ilerleyen süreç |
| CAM-14 | Crash Zoom + Shake | En sert vurgu (hook) |
| CAM-15 | Pivot Swing | Sahne geçişinde menteşe gibi dönüş |
| UI-16 | Screen Wall | Çok sayıda ekran/başvuru: "her yerde" |
| UI-17 | UI World | Arayüz öğelerinin uzayda süzüldüğü dünya |
| UI-18 | Phone Mockup | Mobil adımlar |
| UI-19 | Checklist | Kontrol kartları |
| UI-20 | Headline Wall | Haber başlığı duvarı (sorunun yaygınlığı) |
| UI-21 | Notification Cascade | Gelen SMS/bildirim yağmuru |
| UI-22 | Cursor Click & Ripple | Butona tıklama anı |
| UI-23 | Search Bar Autocomplete | e-Devlet arama |
| UI-24 | Web / App Scroll | Uzun liste/sayfa gezme |
| UI-25 | Toggle Switch Flip | Aç/kapat ayarları |
| UI-26 | Floating Glass Modal | Uyarı/sonuç penceresi |
| UI-27 | Redaction Bar | Kişisel veriyi maskeleme |
| UI-28 | Highlighter Sweep | Belgede kritik satır |
| UI-29 | Split-Screen Comparison | Doğru ↔ yanlış, önce ↔ sonra |
| UI-30 | Chat Bubble Typing | Temsilci/destek konuşması, net cevap |
| DAT-31 | Chart Grow | Artış/oran |
| DAT-32 | Odometer Counter | Para/tutar sayacı |
| DAT-33 | Radial Progress Ring | Süre/oran (24 saat, %25) |
| DAT-34 | Timeline Scrubber | Süreç takvimi |
| DAT-35 | Heatmap Pulse | Yoğunluk/yaygınlık |
| DAT-36 | Node Network Connect | Kurumlar arası bağlantı |
| DAT-37 | Gauge Needle Sweep | Hız/risk/şans göstergesi |
| DAT-38 | Stacked Bar Morph | Kalem kalem dağılım |
| DAT-39 | Map Pin & Route Draw | Adres/taşınma/rota |
| DAT-40 | Funnel Drop-off | Eleme/kayıp aşamaları |
| DAT-41 | Live Ticker Tape | Akan rakam/borç bandı |
| DAT-42 | Before / After Slider | Önce–sonra |
| DAT-43 | Calendar Page Flip | Gün/ay sayımı |
| DAT-44 | Receipt Print Scroll | Fatura/fiş |
| DAT-45 | Liquid Percentage Fill | Doluluk/oran |
| TYP-46 | Glass Type | Başlık (cam efektli yazı) |
| TYP-47 | Kinetic Captions | Vurgulu altyazı |
| TYP-48 | Cover Story | Dergi kapağı düzeni (bölüm açılışı) |
| TYP-49 | Masked Line Reveal | Satır satır açılan yazı |
| TYP-50 | Variable Font Pulse | Kelime vurgusu (kalınlık nabzı) |
| TYP-51 | Scramble / Matrix Decode | Gizli bilgi, şifre, sızıntı |
| TYP-52 | 3D Extruded Type | Büyük rakam (600 €, 10 YIL) |
| TYP-53 | Strikethrough & Replace | Efsane → gerçek |
| TYP-54 | Circular Text Spin | Rozet/damga |
| TYP-55 | Stretch & Squash Type | Hook kelimesi vuruşu |
| TYP-56 | Split-Flap Board | Pano (uçuş, sıra, tarih) |
| TYP-57 | Outline-to-Fill Sweep | Başlığın dolarak belirmesi |
| TYP-58 | Typewriter + Blinking Caret | Dilekçe/metin yazma |
| TYP-59 | Stamp Slam | RED/CEZA/ONAY damgası |
| TYP-60 | Word-by-Word Spotlight | Net cevap cümlesi |
| CMP-61 | Frame Break | Nesne çerçeveden taşıyormuş hissi (kadraj içinde) |
| CMP-62 | Green Screen / Chroma | Görüntü yerleştirme (çizim üstüne ekran) |
| CMP-63 | Paper Cut | Kâğıt katmanlı sahne |
| CMP-64 | Bento Grid Shuffle | Özet/kontrol kartı ızgarası |
| CMP-65 | Iris / Circle Wipe | Bölüm geçişi |
| CMP-66 | Venetian Blinds Wipe | Liste/bölüm geçişi |
| CMP-67 | Polaroid Scatter | Kanıt fotoğrafları |
| CMP-68 | Magnifying Loupe | Belgede detay |
| CMP-69 | Torn Paper Edge | Belge/dilekçe sahneleri |
| CMP-70 | Picture-in-Picture Pop | Ek bilgi penceresi |
| CMP-71 | Cinema Letterbox | Dramatik an (hook) |
| CMP-72 | Comic Panel Grid | Senaryo anlatımı (adım adım hikâye) |
| CMP-73 | Spotlight Vignette | Tek öğeye odak |
| CMP-74 | Mirror Split | Karşılaştırma/simetri |
| CMP-75 | Folder Tab Expand | Dosya/klasör açılışı |
| TIM-76 | Freeze Frame | "Dur!" anı |
| TIM-77 | Speed Ramp | Hızlanıp yavaşlayan vurgu |
| TIM-78 | Match Cut | Benzer biçimle sahne bağlama |
| TIM-79 | Flash Frame Cut | Sert kesme |
| TIM-80 | SVG Path Morph | Simge dönüşümü (kilit → kalkan) |
| TIM-81 | Liquid Blob Wipe | Yumuşak geçiş |
| TIM-82 | Slide Push + Blur | Ekranlar arası geçiş |
| TIM-83 | Ghost Trail / Echo | Hızlı hareket izi (para, bildirim) |
| TIM-84 | Rewind Tape | Geriye dönük (10 yıl, geçmiş kayıt) |
| TIM-85 | Stop-Motion Posterize | Elle yapılmış/eğlenceli an |
| VFX-86 | Doodle Boil | Çizim titreşimi (karakterli çizgi) |
| VFX-87 | Chromatic Aberration | Dolandırıcılık/hata vurgusu |
| VFX-88 | Halftone Print Dot | Gazete/belge dokusu |
| VFX-89 | VHS / CRT Scanline | Eski kayıt, geçmiş (kısa, açık temada hafif) |
| VFX-90 | Film Grain Overlay | Sinematik doku (çok hafif) |
| VFX-91 | Light Leak Sweep | Geçişlerde ışık sızıntısı |
| VFX-92 | Neon Glow & Flicker | Uyarı tabelası |
| VFX-93 | Glitch Slice | Sahte kayıt, sızıntı, hack |
| VFX-94 | Duotone Color Wash | Bölüm rengi |
| VFX-95 | Frosted Glassmorphism | Kart/panel arka planı |
| VFX-96 | Metallic Sheen Sweep | Kart, rozet parlaması |
| VFX-97 | Particle / Confetti Burst | Kazanım anı (orta yerde "bitti" hissi vermeden) |
| VFX-98 | Anamorphic Lens Flare | Sinematik vurgu |
| VFX-99 | Ink Bleed Mask | Mürekkeple açılan geçiş (hukuk/kalem teması) |
| VFX-100 | Holographic Iridescence | Resmi belge/kart güvenlik parlaması |

Mevcut karşılıklar (`fx.tsx`):
- Flock → TIM-83 benzeri hareket izi
- Burst → VFX-97
- Rings → DAT-35 / UI-22
- Reveal → CMP-65
- Spring → giriş
- Shine → VFX-96
- Trail → DAT-39
- Pop3 → TYP-55/49
- jolt → CAM-08/14
- Stamp → TYP-59
- typed → TYP-58
- Count → DAT-32

Eksik olanlar VID_021 yazılırken kütüphaneye eklenir.
