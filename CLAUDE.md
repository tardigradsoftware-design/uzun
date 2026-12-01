# Hukuki eğitim ve dijital rehber videoları — Claude notları

Tek bağlayıcı yaratıcı kaynak: kullanıcının üretim belgesi (docs/URETIM_BELGESI.md). Önceki tasarım katmanı kaldırıldı; yalnızca teknik altyapı korunur.

## Görev sınırı (kullanıcı talimatı)
- Mevcut TTS metni ve seslendirmeler değiştirilmez, yeniden üretilmez. Kısa metinlere dokunulmaz. Kaynak veri: Drive `tts metinleri/uzun_tts1.xlsx` + `uzun sesler/VID_xxx_uzun.mp3` (2026-12-01 temiz başlangıç: tüm türetilmiş çıktılar silindi, üretim VID_001'den sırayla).
- Görseller seslendirmede söyleneni birebir gösterir (ekranda seslendirmeyle çelişen "doğrulama" uyarısı yok).
- Render yalnızca GitHub Actions'ta. Kullanıcı taslağı onaylayana kadar render **en düşük kalitede** (`preset=draft`, dosya adı `TASLAK-…`); onaydan sonra 1080p30.
- Hizalama: `.github/workflows/align.yml` (ids=stale|VID_x,..) paralel Whisper; sonuçları depoya işler.
- Render yalnızca GitHub Actions'ta. Bu ortamda render / still alınmaz. Kullanıcıya sadece GitHub linki verilir.
- Kullanıcıya her zaman kısa özet halinde yaz (madde madde, sadece önemli olanlar).

## Tempo ve görsel (kullanıcı talimatı)
- Seslendirme hızı: giriş hook'u **1.3x**, sonrası **1.1x** (META.speed; ton korunarak `cli prepare` ile; orijinal dosya değişmez).
- Hook'lar üst düzey görsel şölen: koyu sahne, kinetik tipografi, flaş, sarsıntı, parçacık, ışık süpürmesi (src/components/Fx.tsx).
- Panel (e-Devlet/portal) sahneleri okunaklı; panel dışı her şey yüksek tempo (Energy katmanı, whip/flash/zoomThrough geçişleri).
- Para kazanma: her videonun senaryosu kendine özel; kalıplar yalnızca yapı taşı; aynı giriş/akış tekrarlanmaz; telifli öğe yok.

## İzleyici tutma katmanı (şablonda otomatik)
- Kilitli sır kartı (META.teaser: hook'ta görünür, ilgili adımda açılır), adım başarı rozetleri + konfeti, üstte bölüm ilerleme çubuğu, 10 sn kapanış = yalnızca YouTube bitiş ekranı alanları ("tamamladın" mesajı YOK) (video 922×518 @170,300; abone dairesi 441 @1290,338; içleri boş — YouTube doldurur).
- Bitiş ekranı YALNIZCA son 10 sn (kapanış; dairesel açılışla). Son narasyon sahnesi `NextVideo` = sıradaki konunun kinetik tanıtımı (renk blokları), sahte video kartı yok. "Tamamlandı" sinyali yok.
- Hook S01 = `Montage` (cold open): seslendirme 1–3 kelimelik çekimlere bölünür, her kesmede farklı düzen/renk, ikon araları, sonra büyük reveal. Altyazı kapalı.
- `BeatCam`: panel dışı sahnelerde vurgulu kelimelerde sanal kamera çerçeve değiştirir; panellerde yavaş itme.
- Editoryal dil (referans prompt-motion showreel): `Poster` renk bloğu sahneleri, Archivo geniş/kalın vitrin tipi + Instrument Serif italik, HUD çerçeve, `smear` geçişi, adım girişlerinde poster varyantı.
- Tema: META.theme 'light' | 'dark' (hook + kapanış dahil). İnfografik tipleri: Stats, Donut, Bars, Pictogram, Gauge, Chart, Calc, Timeline.
- Müzik yok. Sahte kazanç vaadi yok (temsilî tutar etiketli).
- Çıktılar: `storyboards/<ID>.chapters.txt` (YouTube bölümleri), `previews/<ID>/thumbnail.png` (META.thumb).
- Dosya adı Excel'deki uzun video başlığıdır.

## Kurallar
- Excel (`input/uzun_tts.xlsx`) salt okunur.
- Her video: `videos/<ID>/` (analysis.json, alignment.json, storyboard.json) + `src/compositions/<ID>/` (storyboard.ts + sahneler), ayrı composition.
- Giriş gerektiren ekranlar "Temsili eğitim ekranı" etiketiyle; kişisel veri maskeli; örnek tutarlar "temsilî".
- Çıktı: `outputs/uzun/<ID> - <Başlık>.mp4`, `subtitles/<ID>.srt|vtt`, `storyboards/<ID>.md`, `previews/<ID>/`, `reports/qc/<ID>.md`.

## Komutlar
- `npx tsx pipeline/sync/align.ts <ID>` — Whisper kelime hizalama → videos/<ID>/alignment.json
- `npx tsx pipeline/cli.ts check <ID>` — sahne çapaları + at()/end() ifadeleri seslendirmede var mı
- `npx tsx pipeline/cli.ts export <ID>` — storyboard.json/md, SRT/VTT
- CI: `.github/workflows/render.yml` yalnızca elle/MCP ile tetiklenir (ids=pending|VID_x,..; paralel matris; MP4 → Release `uzun-videolar`). Push render başlatmaz.
