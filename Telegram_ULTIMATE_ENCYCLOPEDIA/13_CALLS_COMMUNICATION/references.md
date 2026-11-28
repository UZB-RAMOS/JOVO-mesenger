# M13 — Rasmiy manbalar (References)

> Tier A. `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-024 | https://core.telegram.org/api/end-to-end/video-calls | **Amaldagi** hujjat: 7.0 va undan yuqori versiyalardagi ovozli **va** video qoʻngʻiroqlar E2E shifrlashi, DH kalit almashinuvi, kalitni 4 emoji bilan tasdiqlash | Oʻqildi 2026-11-25 (HTTP 200, «End-to-End Encrypted Voice and Video Calls») |
| SRC-025 | https://core.telegram.org/api/end-to-end/voice-calls | **Eskirgan** hujjat: 2020-yil 14-avgustdan oldingi (7.0 dan past) ilovalardagi faqat ovozli qoʻngʻiroqlar. Paket tuzilmasi va 1 KB boʻlak tafsiloti shu yerda | Oʻqildi 2026-11-25 (HTTP 200). Sahifa oʻzi yangi hujjatga yoʻnaltiradi → **E6** (eskirgan deb belgilandi) |
| SRC-026 | https://core.telegram.org/api/group-calls | Guruh qoʻngʻiroqlarining uch turi, admin huquqlari, mute mantigʻi, ekran ulashish, qoʻngʻiroq ichidagi xabar va reaksiyalar, pullik izoh/xayriya, RTMP, stream mode, qayta ulanish | Oʻqildi 2026-11-25 (HTTP 200, «Group calls»). 18 boʻlim |
| SRC-012 | https://core.telegram.org/api/end-to-end | Secret Chat bilan umumiy asos (DH, xavfsizlik tekshiruvlari) | Avval tekshirilgan (M02) |

## Tasdiqlangan (E2)
1:1 qoʻngʻiroqlar E2E · 2048 bitli DH va `g_a` xeshi bilan uch xabarli almashinuv · qoʻngʻiroq
faqat **bitta** qurilmada qabul qilinishi · kalit tasdigʻi: SHA256 → toʻrtta 64 bitli son → 333
emojidan 4 tasi · himoya ehtimoli 0,9999999999 · P2P yoki relay (reflectors) · guruh
qoʻngʻiroqlarining uch turi va ularning cheklovlari · `manage_call` admin huquqi · bitta
guruh/kanalda bitta faol video chat · rejalashtirish · ekran ulashish alohida ulanish sifatida
va qayerda ishlamasligi · mute / «oʻzini yoqa olish» mantigʻi va adminlar istisnosi · qoʻngʻiroq
ichidagi xabarlar (alohida oqim, overlay UI, yoqish/oʻchirish) · emoji reaksiyalar · live storyda
pullik izoh va xayriya (Stars) · RTMP URL va **maxfiy stream key**, bekor qilish · bitta
nashriyotchi qoidasi · stream mode · uzilishda har 4 soniyada tekshirish mantigʻi.

## Tekshirilishi kerak (NOT VERIFIED)
- **Ilova interfeysi:** kamera/mikrofon tanlash, shovqin bosish, qoʻngʻiroqlar tarixi (M13-016) — E1 kerak.
- Qoʻngʻiroq ichidagi xabar **uzunligi** va overlay **vaqti** (server sozlamasi, LIM-023/LIM-024).
- Bitta izoh uchun maksimal **Stars** miqdori (LIM-025).
- Konferensiya blokcheyn E2E protokolining tafsilotlari → **M41/M45** bilan birga.
- Guruh qoʻngʻirogʻidagi **ishtirokchilar soni** chegarasi — bu hujjatda uchramadi.
- Desktopda qaysi funksiyalar qoʻllab-quvvatlanishi (ekran ulashish, RTMP) — E1.

Hammasi `REPORTS/missing_features.md` da qayd etilgan.
