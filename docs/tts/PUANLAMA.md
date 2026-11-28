# Kör puanlama tablosu

Çıktılar A, B, C… diye kodlanır; hangi yapay zekadan geldiği puanlama bitene kadar gizli.

**Öncelik: izlenme ve ekranda tutma.** Doğruluk puan değil **eşik**: uydurma bilgi içeren çıktı elenir.

| Kriter | Ağırlık | Ne bakılır |
|---|---|---|
| Doğruluk (eşik) | geçti/kaldı | Verilen bilgiler dışında rakam/süre/kurum uyduruldu mu? Uydurma = elenir |
| İlk 5 saniye | ×3 | Somut sahne/şok/sonuç; ilk cümle ≤10 kelime; kaydırmayı durdurur mu? |
| Tutma (açık döngüler) | ×3 | Baştaki sır videonun ilerisinde mi açılıyor? Her 30–40 sn'de yeni kanca? Ölü an var mı? |
| Tempo | ×2 | Cümle kısalığı, ritim değişimi, gereksiz giriş/tekrar yok |
| Duygu yoğunluğu | ×1.5 | Kayıp korkusu / haksızlık / kazanç hissi ne kadar güçlü? |
| Özgünlük | ×1 | Klişe / yasak kalıp (her biri −2) |
| Pratik değer | ×1 | İzleyici bitirince işlemi yapabilir mi? |
| Seslendirilebilirlik | ×0.5 | Okunmayan ifade, tekerleme |
| Uzunluk | ×0.5 | 380–480 kelime |

Her kriter 0–10; toplam = ağırlıklı ortalama (0–100'e ölçeklenir).

## Teslim
Her yapay zekanın 3 test çıktısını sohbete ya da `docs/tts/test/` klasörüne şöyle koy:
`test1_<ai>.txt`, `test2_<ai>.txt`, `test3_<ai>.txt` (örn. `test1_chatgpt.txt`).
