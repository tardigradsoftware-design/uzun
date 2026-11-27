# Hukuki eğitim ve dijital rehber videoları — Claude notları

Tek bağlayıcı yaratıcı kaynak: kullanıcının üretim belgesi (docs/URETIM_BELGESI.md). Önceki tasarım katmanı kaldırıldı; yalnızca teknik altyapı korunur.

## Öncelik sırası
Bilgi doğruluğu → Anlaşılabilirlik → Görsel kalite → Profesyonel animasyon → Ses-görüntü uyumu → İzleyici dikkati → Üretim verimliliği.

## Kurallar
- **Render yalnızca GitHub Actions'ta.** Bu ortamda render / still alınmaz.
- Excel (`input/uzun_tts.xlsx`) salt okunur. Seslendirme değiştirilmez, yeniden üretilmez.
- Her video: `videos/<ID>/` (analysis.json, legal.json, storyboard.json), ayrı composition.
- Hukuki iddialar `sources/legal-claims.json` kayıtlarıyla doğrulanır; kritik iddiası doğrulanmamış/sorunlu video `outputs/dogrulama-bekleyen/` altına gider, `outputs/uzun/` altına gitmez.
- Giriş gerektiren / doğrulanamayan ekranlar "Temsili eğitim ekranı" etiketiyle gösterilir. Gerçek kişisel veri yok (maskeli).
- Örnek tutarlar "temsilî" etiketlenir; yasal oran/süre/sınır uydurulmaz.

## Komutlar
- `npx tsx pipeline/analysis/runAll.ts` — FAZ 1: 200 video analizi → videos/<ID>/analysis.json, reports/analysis-index.md
- `npx tsx pipeline/legal/runAll.ts [ID]` — FAZ 2: hukuki iddia raporları → reports/legal/
