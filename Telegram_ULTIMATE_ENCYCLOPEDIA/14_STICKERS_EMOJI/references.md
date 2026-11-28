# M14 — Rasmiy manbalar (References)

> Tier A. `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-027 | https://core.telegram.org/api/stickers | Uch format texnik tavsifi, toʻplamlar, oʻrnatish va arxivlash, sevimlilar, yaqinda ishlatilganlar, qidiruv, kategoriyalar, takliflar, maxsus roʻyxatlar, biriktirilgan va mask stikerlar | Oʻqildi 2026-11-25 (HTTP 200, «Stickers and masks»). 22 boʻlim |
| SRC-028 | https://core.telegram.org/stickers | Yaratuvchilar uchun: ilova ichidagi muharrir, @Stickers mini-ilovasi, aniq oʻlcham va davomiylik talablari, adaptiv emoji, import | Oʻqildi 2026-11-25 (HTTP 200, «Telegram Stickers») |
| SRC-029 | https://core.telegram.org/api/custom-emoji | Maxsus emoji belgilari, `free` va `text_color`, emoji kalit soʻzlari va kategoriyalari | Oʻqildi 2026-11-25 (HTTP 200, «Custom emojis») |
| SRC-030 | ~~core.telegram.org/api/animated-stickers~~ | — | **MAVJUD EMAS** — HTTP 200, lekin sahifa sarlavhasi «Page not found» (soft-404). Iqtibos keltirilmaydi |

## Tasdiqlangan (E2)
«set» va «pack» atamalari farqi · statik WebP (`image/webp`), bir tomoni 512 / emoji 100×100 ·
`.TGS` = gzip bodymovin JSON, `rlottie` bilan chiqariladi, `application/x-tgsticker`,
512×512 kanvas, ≤3 s, 60 FPS gacha, «30 KB dan kichik» tavsifi, Bodymovin-TG plagini ·
ba’zi animatsion stikerlarda biriktirilgan effekt · video stiker VP9/WebM, ≤3 s, looped,
8.5+ · maxsus emoji 8.9 (2022-avgust), yaratish hammaga ochiq, **ishlatish Premium**, `free`
belgisi, bitta oddiy emojini oʻrash qoidasi · adaptiv emoji (`/adaptive`, `text_color`) ·
ilova ichidagi muharrir (stiker paneli → (+)), @Stickers mini-ilovasi va statistikasi,
**@stickers botining tahrirlash rejimi eskirgan**, rasmiy boʻlmagan botlar uchun
`_by_<bot_username>` qoidasi · import API 7.8 dan · oʻrnatishda eski toʻplamlarning avtomatik
arxivlanishi · sevimlilar chegarasi (Premium alohida) · yaqinda ishlatilganlar chegarasi va
roʻyxatni tozalash · toʻplam tartibining qoʻlda tanlashga bogʻliqligi · toʻplam va stiker
qidiruvi, **server tomonidagi AI modeli** · emoji kalit soʻzlari, tillar, 30 soniyalik havola ·
stiker takliflari · featured/Premium namunalari/salomlashuv stikerlari va **biznes tanishtiruvi
ustunligi** · mediaga biriktirilgan stikerlar · mask koordinatalari va lokal yuz aniqlash.

## Tekshirilishi kerak (NOT VERIFIED)
- **GIF qidiruvi** — bu hujjatlarda tasvirlanmagan (saqlangan GIF limiti M09 da: LIM-010).
- Sevimlilar va yaqinda ishlatilganlar uchun **aniq sonlar** (LIM-035, LIM-036 — server sozlamasi).
- Ilova ichidagi muharrir **qaysi versiyadan** boshlab mavjudligi.
- Har bir platformadagi **aniq menyu yoʻllari** — E1 kerak.
- Bitta toʻplamdagi **maksimal stiker soni** — bu sahifalarda uchramadi.

Hammasi `REPORTS/missing_features.md` da qayd etilgan.
