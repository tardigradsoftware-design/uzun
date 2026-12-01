# Hukuki eğitim ve dijital rehber videoları — Claude notları

Tek bağlayıcı yaratıcı kaynak: kullanıcının üretim belgesi (docs/URETIM_BELGESI.md). Önceki tasarım katmanı kaldırıldı; yalnızca teknik altyapı korunur.

## Görev sınırı (kullanıcı talimatı)
- Mevcut TTS metni ve seslendirmeler değiştirilmez, yeniden üretilmez. Kısa metinlere dokunulmaz. Kaynak veri: Drive `tts metinleri/uzun_tts1.xlsx` + `uzun sesler/VID_xxx_uzun.mp3` (2026-12-01 temiz başlangıç: tüm türetilmiş çıktılar silindi, üretim VID_001'den sırayla).
- Görseller seslendirmede söyleneni birebir gösterir (ekranda seslendirmeyle çelişen "doğrulama" uyarısı yok).
- Render yalnızca GitHub Actions'ta. Kullanıcı taslağı onaylayana kadar render **en düşük kalitede** (`preset=draft`, dosya adı `TASLAK-…`); onaydan sonra 1080p30.
- Hizalama: `.github/workflows/align.yml` (ids=stale|VID_x,..) paralel Whisper; sonuçları depoya işler.
- Render yalnızca GitHub Actions'ta. Bu ortamda render / still alınmaz. Kullanıcıya sadece GitHub linki verilir.
- Kullanıcıya her zaman kısa özet halinde yaz (madde madde, sadece önemli olanlar).

## Stil: "Vaka Dosyası" (kullanıcı seçimi, 2026-12-01; önceki tasarım kuralları geçersiz)
- Krem kâğıt zemin, siyah editoryal yazı (Archivo / Instrument Serif / IBM Plex), tek kırmızı vurgu, fosforlu kalem, mühür, dosya sekmesi. Kod: `src/dosya/` (theme, kit, scenes, screens, board, video, Thumbnail).
- Sahne tipleri: Kapak (giriş kancası), Bolum (anlatıdaki geçiş cümlesi kicker olur: "İlk hamle", "Hemen ardından"…), Not, Madde, Cevap, Yanilgi, Rakam, Akis, Liste, Soru, Abone, Sonraki, Ekran (arama | tablo | form).
- YOK: "ADIM n/5" numaralandırma, ilerleme çubuğu, rozet/konfeti, kilitli sır kartı, Montage, müzik, sahte yorum/video kartı, "tamamladın" mesajı.
- Her senaryo farklıdır: storyboard metnin kendi yapısından kurulur; şablon kalıbı dayatılmaz.
- Seslendirme hızı: giriş **1.3x** (META.speed.hookEnd'e kadar), sonrası **1.1x** (`cli prepare`; orijinal değişmez).
- Altyazı altta mürekkep şerit (Kapak/Bolum/Cevap/Madde'de kapalı). Üstte dosya künyesi: Dosya № · § bölüm · kategori.
- Bitiş ekranı yalnızca son 10 sn: boş YouTube alanları (video 922×518 @170,300; abone dairesi 441 @1290,338).
- Sahte kazanç vaadi yok (temsilî tutar etiketli); telifli öğe yok.
- Çıktılar: `storyboards/<ID>.chapters.txt` (Bolum sahnelerinden), `previews/<ID>/thumbnail.png` (META.thumb). Dosya adı Excel'deki uzun video başlığıdır.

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
