# M33 — Nazorat savollari (quiz)

10 savol · javob kaliti va qisqa izoh oxirida.

---

**1.** Xabarni tarjima qilish Premium talab qiladimi?
a) ha, butunlay · b) **yoʻq — matn hammaga, uslub (entity) esa Premiumga** ·
c) faqat kanallarda bepul · d) faqat Premiumda uslub **ham** yoʻq

**2.** Kanal avtotarjimasi kimga ishlaydi?
a) faqat Premium obunachilarga · b) faqat adminlarga ·
c) **barcha foydalanuvchilarga, Premiumsizlarga ham** · d) faqat kanal egasiga

**3.** Tarjima taklifi chiqishi uchun kamida nechta xabar tahlil qilinishi kerak?
a) 3 · b) 5 · c) **8** · d) 20

**4.** Xabarning tili qayerda aniqlanadi?
a) Telegram serverida · b) **qurilmaning oʻzida (lokal model)** ·
c) uchinchi tomon xizmatida · d) foydalanuvchi qoʻlda tanlaydi

**5.** `langPackStringPluralized` da **majburiy** maydon qaysi?
a) `one_value` · b) `zero_value` · c) **`other_value`** · d) hammasi majburiy

**6.** Tarjima platformasida qabul qilingan ibora qachon ilovada paydo boʻladi?
a) keyingi ilova yangilanishida · b) **darhol — ilova yangilanishi kerak emas** ·
c) bir hafta ichida · d) faqat qayta oʻrnatgandan keyin

**7.** `User.language_code` va `setMyCommands` ning `language_code` parametri
bir xil formatdami?
a) ha, ikkisi ham ISO 639-1 · b) ha, ikkisi ham IETF tag ·
c) **yoʻq — User da IETF tag, metodda ikki harfli ISO 639-1** · d) hujjat aytmaydi

**8.** Guruhda bot buyruqlarini izlash zanjiri nechta qadamdan iborat?
a) 6 · b) 8 · c) **12** · d) 7

**9.** `translations_disabled` flagi nimaga ta’sir qiladi?
a) bitta tilga · b) **butun chatga** · c) butun akkauntga · d) faqat kanallarga

**10.** `langPackLanguage` ning qaysi ikki maydoni tilning **toʻliqligini**
koʻrsatadi?
a) `name` va `native_name` · b) `official` va `beta` ·
c) **`strings_count` va `translated_count`** · d) `lang_code` va `plural_code`

---

## Javob kaliti

| № | Javob | Izoh | Karta |
|---|---|---|---|
| 1 | **b** | «only for Telegram Premium users, the corresponding styled text entities» — matn esa hammaga | M33-011 |
| 2 | **c** | «for all users (including those without a Premium subscription)» — hujjatdagi yagona Premiumsiz avtomatik tarjima | M33-016 |
| 3 | **c** | Uch shart birga: 8 xabar, 35% aniqlangan, 65% chet tilida | M33-013 |
| 4 | **b** | «a local language recognition model» — matn aniqlash uchun serverga yuborilmaydi | M33-013 |
| 5 | **c** | `zero/one/two/few/many` ixtiyoriy (flags.0–4), `other_value` majburiy | M33-005 |
| 6 | **b** | «become immediately available in Telegram apps, no updates required» — mexanizm `updateLangPack` | M33-020, M33-006 |
| 7 | **c** | Hujjat ikki joyda ikki xil yozadi; `uz-UZ` dan `uz` ajratib olinadi | M33-017 |
| 8 | **c** | Shaxsiy chatda 6, guruhda 12; har bosqichda avval tilli, keyin tilsiz variant | M33-018 |
| 9 | **b** | Chat darajasida; serverda saqlanadi va barcha seanslarga tarqaladi. Til darajasidagi roʻyxatning API maydoni **hujjatlanmagan** | M33-015, M33-014 |
| 10 | **c** | Shu ikki son «bu til qanchalik tayyor?» savolining yagona rasmiy javobi | M33-003 |

**Eslatma:** 2-savoldagi boost darajasi (**3** — standart) `api/config` dan
keladi va **jonli qiymat emas** (LIM-117, VR-046). Oʻzbek til paketining
holati esa bu modulda **aniqlanmadi** — sababi M33-023 da yozilgan.
