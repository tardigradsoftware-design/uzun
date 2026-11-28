# Yeni uzun TTS iskeleti (v2) — 200 video

Dosya: docs/tts/yeni/VID_xxx.txt
- 1. satır: `SONRAKI: VID_yyy` (bitişte yönlendirilen video)
- Sonrası: yalnızca seslendirme metni (paragraflar)
CSV: `python3 docs/tts/build_csv.py` → docs/tts/uzun_tts_yeni.csv
Sütunlar: video id, uzun video başlık, uzun video tts, kelime, sonraki video id, sonraki video başlık

## Sıra (cümleler her videoda farklı)
1. Kanca 35–50 kelime: alıntı / yanlış inanç / sahne / geri sayım / soru (sırayla değişir) + "en sona sakladım" sır vaadi.
2. Örnek karakter: farklı isim, gerçekten hata yapar.
3. Temel hak + mit çürüten pratik bilgi.
4. Hazır cevap cümlesi (madde no'lu, "ekrandan kopyalayabilirsin").
5. Ara kanca 1 → istisna/tuzak.
6. Adımlar (emir kipi + yarım cümle neden).
7. Ara kanca 2 → resmi yol / e-Devlet "birlikte yapalım".
8. Yorum sorusu (2 soru).
9. Sır (şaşırtıcı + faydalı, kaynakta olan).
10. Karakter kapanışı (tek cümle).
11. "Bu video genel bilgilendirmedir." + konuya özel abone cümlesi.
12. Güçlü köprü: sonraki videonun en çarpıcı bilgisi/sorusu + neden şimdi izlemeli + "şimdi ekranda".

Kurallar: 480–560 kelime; bilgi yalnızca kaynak uzun metinden; yıllık tutarlar "ekranda";
yasak kalıplar: "beş net adım", "çoğu rehber burada bitirir", "tek kartta topladım", "net cevap şu",
"süreç takvimi", "merhaba", "bu videoda anlatacağım". Kısa TTS'lere dokunulmaz.
