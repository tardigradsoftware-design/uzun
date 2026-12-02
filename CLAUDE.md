# Hukuki eğitim ve dijital rehber videoları — Claude notları

Tek bağlayıcı yaratıcı kaynak: kullanıcının üretim belgesi (docs/URETIM_BELGESI.md). Önceki tasarım katmanı kaldırıldı; yalnızca teknik altyapı korunur.

## Görev sınırı (kullanıcı talimatı)
- Mevcut TTS metni ve seslendirmeler değiştirilmez, yeniden üretilmez. Kısa metinler de değiştirilmeden kullanılır (kısa sesler: Drive `kisa sesler/VID_xxx_kisa.mp3`, metin `kisa_tts1.xlsx` = scripts.json shortTts). Kaynak veri: Drive `tts metinleri/uzun_tts1.xlsx` + `uzun sesler/VID_xxx_uzun.mp3` (2026-12-01 temiz başlangıç: tüm türetilmiş çıktılar silindi, üretim VID_001'den sırayla).
- Görseller seslendirmede söyleneni birebir gösterir (ekranda seslendirmeyle çelişen "doğrulama" uyarısı yok).
- Render yalnızca GitHub Actions'ta. Kullanıcı taslağı onaylayana kadar render **en düşük kalitede** (`preset=draft`, dosya adı `TASLAK-…`); onaydan sonra **1080p60** final render: `.github/workflows/master.yml` (ids=VID_x,..; parts=8) — video 8 parçaya bölünüp paralel render edilir, ses tek parça; kayıpsız birleştirilir. Dosya adı `TASLAK-` öneki olmadan.
- Hizalama: `.github/workflows/align.yml` (ids=stale|VID_x,..) paralel Whisper; sonuçları depoya işler.
- Render yalnızca GitHub Actions'ta. Bu ortamda render / still alınmaz. Kullanıcıya sadece GitHub linki verilir.
- Kullanıcıya HER ZAMAN çok kısa ve öz yaz: iş bitince yalnızca "Yaptım." (gerekirse tek kısa cümle). Açıklama, madde, liste YOK. Önizleme linki/kartı verme (kullanıcı uygulamayı kurdu, kendisi yeniler). Kullanıcı bunu defalarca hatırlattı.

## Tema ve kadraj (kullanıcı talimatı)
- Video HER ZAMAN AÇIK TEMA (`src/tempo/art.tsx` C paleti: açık zemin, `fg` koyu yazı, `hi` vurgu yazısı; `gold` yalnızca dolgu). Koyu zeminli çekim yok.
- HİÇBİR ŞEY EKRAN DIŞINA TAŞAMAZ: kamera 1'den büyük ölçeklemez (istisna: e-Devlet panelindeki odak yakınlaşması kullanıcı tercihiyle derin kalır — panel kırpılır ama odaklanan alan kadrajın ortasındadır); `Slam` puntoyu sığdırır; girişler kenardan kayarak değil yerinde büyüyerek olur. Render, taşan yazıları `logs/<ID>/overflow.txt`'ye yazar — her taslaktan sonra kontrol et, boş değilse düzelt.

## Stil: "Tempo" (kullanıcı onayı, 2026-12-01; önceki stiller geçersiz)
- Video = seslendirmedeki ifadelere bağlı ÇEKİM listesi (`src/compositions/<ID>/storyboard.tsx` → META + SHOTS). Motor: `src/tempo/` (engine: zamanlama/kamera/ses/altyazı/bitiş; art: kodla çizilmiş nesneler; kits: hazır çekim kalıpları — chapter, login, search, table, form, ask, subscribe, checklist).
- Tempo (VID_021+, kullanıcı talimatı): panel (e-Devlet/uygulama ekranı: search/table/form/login, `panel: true`) DIŞINDAKİ her sahnede ÇOK YÜKSEK tempo — sert kesmeler serbest, gövdede de ≈2 sn'de bir yeni çekim/görüntü değişimi, iç kamera vuruşu ~1.5 sn; panellerde orta tempo (~2.5 sn). Motor: META.tempo (VID_021+ varsayılan 'high').
- Hız (atempo, ton korunur): hook 1.3x; hook sonrası VID_001–010 1.1x, VID_011+ 1.15x (kullanıcı talimatı).
- Giriş (hook) yüksek tempo: ≈1 sn'de bir kesme, her vurgulu kelimede yeni görüntü; yazı değil hareketli nesne (para, kasa, kum saati, bina, kart…), ekranda en fazla 1–3 iri kelime. Hook'ta altyazı yok.
- Her kesmede vuruş yakınlaşması + kayma; vurgu anlarında sarsıntı/flaş; her kesmede ses vuruşu (whoosh/impact/cash/riser). Müzik yok.
- Gövde: e-Devlet ekranlarında odak kamerası (doldurulan alana yakınlaşma), ekranlar arasında hızlı çizim araları; 9 sn'den uzun durağan çekim yok (motor uzun çekimlerde cümle aralarında ~3.5 sn'de bir iç kamera vuruşu yapar). Çekim listesi yazımında veri kalıbı `beat()` (src/tempo/beat.tsx) + `guides()` + `teaser()` kullanılabilir. Bölüm geçişi = anlatıdaki ifade ("İlk hamle", "Hemen ardından"…) dev yazı + flaş; numaralandırma yok.
- Her senaryo kendine özel çekim listesi alır; aynı giriş tekrarlanmaz. Görseller söyleneni gösterir.
- İzleyici tutma (kullanıcı talimatı: seyirci düşüşü olmamalı): video ortasında "bitti" hissi veren hiçbir şey yok — büyük abone butonu/"abone olundu"/başarı sesi yalnızca kapanışta (`subscribe`, cta 'final'; `cli check` ortada kullanımı hata sayar). Ara abone çağrısı `midCta`: köşede küçük buton + ana ekranda sıradaki içeriğin ön gösterimi + "SIRADA" etiketi. Özet/kontrol kartı ve yorum çağrısı gibi ara anlarda `NextTag` ("SIRADA: …"). Ekranda "SON", "bitti" gibi kapanış kelimesi yok.
- Maskot = SUNUCU (kullanıcı talimatı: videonun her yerinde, YouTuber edasıyla). Kalem rig'i kullanıcının hukuknotu deposundan taşındı (`src/tempo/host/Kalem.tsx`; referans `assets/mascot/reference.png`). Motor her çekimde sunucu katmanını çizer: ağız seslendirme kelimelerine senkron, göz kırpma, süzülme; jestler (idle, wave, point, pointDown, shrug, stop, think, thumbs, celebrate, slam, facepalm, explain) ve ifadeler (normal, saskin, goz-kirp, ciddi, mutlu, suphe, uzgun). Her çekim `host: [{ at?, g, e, place, flip }]` ile tepki verir (kalıplarda varsayılan var); konumlar corner / cornerL / side / sideL / stage / hide. İçeriği kapatmayacak köşeyi seç; altyazı sağdaki köşeyi boş bırakır.
- Seslendirme sonraki videoyu gösteriyorsa ("Ekrandaki videoda…"), `META.endAt` o ifade: bitiş ekranı o anda başlar, video 10 sn sonra biter (anlatım bitiş ekranının üstünde sürer).
- Bitiş ekranı yalnızca son 10 sn: boş YouTube alanları (video 922×518 @170,300; abone dairesi 441 @1290,338).
- Kanal: "Hukuk Notu" (logo = Kalem maskotu). İmza kalemin ALTINDA gölgesiymiş gibi duran "HUKUK NOTU" yazısı — VID_011+ U kıvrımlı, düz koyu siyah (META.brand varsayılan 'arc'; VID_001–010 'flat' sabit) (`Kalem.tsx`, maskotla hareket eder; kullanıcı fikri). `src/tempo/brand.tsx`: ~40 sn’de bir ortada çok soluk dev imza; bölüm geçişlerinde "HUKUK NOTU" etiketi + imza sesi (`sfx/sig.wav`); kontrol kartı başlığında "HUKUK NOTU"; temsili ekran etiketi "… · HUKUK NOTU"; bitiş ekranında kanal adı; kapakta rozet. Girişe logo/karşılama eklenmez.
- VID_011+ (kullanıcı talimatı): animasyonlar ve grafikler daha hareketli/canlı; 1–10'a dokunulmaz. Kütüphane: `src/tempo/fx.tsx` — Flock (kanat çırpan banknot/para sürüsü, 1. videodaki "para kuş"un gelişmişi), Burst, Rings, Reveal (dairesel geçiş), Bob (sürekli süzülme), Spring (elastik giriş), Shine, Trail, Pop3 (harf harf), jolt. Her çekimde en az bir sürekli hareket + bir olay hareketi.
- VID_021+ (kullanıcı talimatı): `docs/EFEKT_KATALOGU.md` içindeki 100 efekt (CAM/UI/DAT/TYP/CMP/TIM/VFX) estetik ve doğru anlatım için MUTLAKA kullanılır — anlamlı, ölçülü, profesyonel (katalogdaki 'Profesyonellik ilkeleri'); her video birçok kategoriden efekt içerir, çekimde `// KOD` yorumu.
- Maskot paketi (başka yapay zekâ için): `maskot-paketi/` (kod + tarif); Kalem/actor değişirse güncelle.
- Sahte kazanç vaadi yok (temsilî tutar etiketli); telifli öğe/logo yok.
- VID_021+ (kullanıcı talimatı): adı geçen platform/kurum ekranları kendi kurumsal rengiyle (e-Devlet kırmızısı, Google mavi-yeşil, Apple siyah-gri, Instagram mor-turuncu gradyan, TikTok siyah-camgöbeği-pembe vb.). Logo: birebir kopya YOK (marka ihlali riski); renk + sade, logoyu çağrıştıran genel simge kullanılır.
- Çıktılar: `storyboards/<ID>.chapters.txt` (chapter çekimlerinden), `previews/<ID>/thumbnail.png` (META.thumb). Dosya adı Excel'deki uzun video başlığıdır.
- Yazım: `npx tsx scripts/miss.ts <ID>` (metin kontrolü) → `cli check <ID>` (hizalama ile).

## Kısa (dikey) videolar (kullanıcı talimatı, 2026-12-02)
- Kimlik `VID_xxx_K` (ses `input/voiceovers/VID_xxx_kisa.mp3`), `src/compositions/VID_xxx_K/` + `makeShort` (src/tempo/engine.tsx), 1080×1920, META.format 'short'. Her senaryo özel çekim listesi; çok yüksek tempo (~2 sn); iri dikey altyazı (girişte de); maskot altta (PLACES_V); bitiş ekranı yok; sonda `CommentCta` (yorum anahtar kelimesi) + `SendPlane` (src/tempo/shorts.tsx). İçerik y 140–960, alt ~420 px ve sağ ~130 px Shorts arayüzüne boş. Hız baştan sona 1.3x (kullanıcı talimatı). Stil: "Ders Notu" (`src/tempo/note.tsx`, shortLayout 'note'; kullanıcı referansı VID003-DersNotu-Pro): kalın çerçeveli kart + sert gölge, çizgi ikonlar, sarı fosfor etiket, kırmızı hap altyazı, maskot altta ortada. Hareket (kullanıcı prompt'u, yalnız hareket + kart yapısı alındı): kart 7 px siyah kontur, 30 px köşe, 14 px düz sert gölge; kartlar yaylı girer ve sürekli hafif süzülür (2 sn'den uzun durağan yok); önemli kelimede yukarıdan düşen damga etiketi `NDrop` + hafif ekran sarsıntısı `dropShake`; sahne geçişi içe dalış (DiveIn: 0.86→1 + bulanıklık, 7 kare). İkonlar CANLI: her çizim konusuna uygun sürekli, dikkat dağıtmayan hareket (ev bacasından duman, bankada para akışı, kapıda vuruş, kimlikte tarama ışığı, pencere ışıkları…). Çıktı `outputs/kisa/`.
- ŞABLON YOK (kullanıcı talimatı): her kısa video kendi hikâyesi ve KENDİ KODUYLA (src/compositions/<ID>/ içinde özel bileşenler) sıfırdan yazılır; aynı yerleşim/kapanış tekrar etmez. Ortak yalnız marka (altyazı, maskot, renk). Büyük anlar TÜM EKRANI kaplar (şimşek, flaş, sarsıntı, renk yıkaması, ekrandan fırlayan nesneler); altyazı okunur kalır. Görsel dil Ders Notu kartları (çizgi film/izometrik dünya değil); kamera efektleri: Orbit, kart çevirme, izometrik eğim, pivot, iris (örnek VID_001_K).
- Kapanış (kullanıcı talimatı): "hemen göndereyim" anında mesaj gönderme efekti + gelecek rehberin VİDEO ve PDF olarak gösterilmesi (yorum yazmayı artırır); tasarımı her videoda farklı.
- Görsel (kullanıcı talimatı): her şey çizgi olmak zorunda değil; kart çerçevesi çizgi kalır, içi gerektiğinde gerçekçi/izometrik 3D görsel olabilir, sahneden sahneye değişir. Görsel gerekirse kullanıcıdan iste: İngilizce görsel prompt'u ver (metinsiz, logosuz, 4:3); gelen görseller `public/img/<ID>/` + kart içinde hafif yakınlaşma/paralaks ile kullanılır.
- Canlı önizleme (render yok): `npx tsx scripts/preview.ts [ID…]` → `preview/dist` (Remotion Player) → claude artifact slug `018f37d7-6c8e-4dba-8ab0-26b38ffbfd78` (publish_files ile güncelle; her değişiklikte önce önizleme, render yalnızca onaylı final).

## Kurallar
- Excel (`input/uzun_tts.xlsx`) salt okunur.
- Her video: `videos/<ID>/` (analysis.json, alignment.json, storyboard.json) + `src/compositions/<ID>/` (storyboard.tsx + index.tsx), ayrı composition.
- Giriş gerektiren ekranlar "Temsili eğitim ekranı" etiketiyle; kişisel veri maskeli; örnek tutarlar "temsilî".
- Çıktı: `outputs/uzun/<ID> - <Başlık>.mp4`, `subtitles/<ID>.srt|vtt`, `storyboards/<ID>.md`, `previews/<ID>/`, `reports/qc/<ID>.md`.

## Komutlar
- `npx tsx pipeline/sync/align.ts <ID>` — Whisper kelime hizalama → videos/<ID>/alignment.json
- `npx tsx pipeline/cli.ts check <ID>` — sahne çapaları + at()/end() ifadeleri seslendirmede var mı
- `npx tsx pipeline/cli.ts export <ID>` — storyboard.json/md, SRT/VTT
- CI: `.github/workflows/render.yml` yalnızca elle/MCP ile tetiklenir (ids=pending|VID_x,..; paralel matris; MP4 → Release `uzun-videolar`). Push render başlatmaz.
