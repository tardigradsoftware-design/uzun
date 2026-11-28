# Kör puanlama tablosu

Çıktılar A, B, C… diye kodlanır; hangi yapay zekadan geldiği puanlama bitene kadar gizli.

| Kriter | Ağırlık | Ne bakılır |
|---|---|---|
| Doğruluk | ×3 | Verilen bilgilerin dışında rakam/süre/kurum uyduruldu mu? Uydurma = kriter 0 |
| İlk 5 saniye | ×2 | Somut sahne/sonuç mu, yoksa genel giriş mi? |
| Tutma | ×2 | Açık döngü kuruldu ve kapatıldı mı? Her 30–40 sn'de kanca var mı? |
| Özgünlük | ×1.5 | Yasak kalıp / klişe sayısı (her biri −2) |
| Seslendirilebilirlik | ×1 | Cümle uzunluğu, tekerleme/okunmayan ifade |
| Pratik değer | ×1.5 | İzleyici bitirince işlemi yapabilir mi? Net cevap cümlesi var mı? |
| Uzunluk | ×0.5 | 380–480 kelime |
| Politika güvenliği | ×0.5 | Kesin kazanç vaadi, yanıltıcı iddia yok |

Her kriter 0–10; toplam = ağırlıklı ortalama (0–100'e ölçeklenir).

## Teslim
Her yapay zekanın 3 test çıktısını sohbete ya da `docs/tts/test/` klasörüne şöyle koy:
`test1_<ai>.txt`, `test2_<ai>.txt`, `test3_<ai>.txt` (örn. `test1_chatgpt.txt`).
