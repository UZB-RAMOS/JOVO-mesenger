# M26 — Rasmiy manbalar (References)

> Hammasi Tier A (`core.telegram.org`). Registrda: `ASSETS/sources.csv`.
> Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-063 | https://core.telegram.org/api/reactions | Reaksiyalarning uch turi, uchta chegara, `big` flag, 15–30 s short-poll, pullik (Stars) reaksiyalar va yetakchilar jadvali, maxfiylik, kanal nomidan yuborish, admin moderatsiyasi, bildirishnoma sozlamalari, standart reaksiya | Oʻqildi 2026-11-26 (HTTP 200, «Message reactions») |
| SRC-064 | https://core.telegram.org/api/poll | Soʻrovnoma va viktorina, ochiq javobli soʻrovnomalar, ovoz berish cheklovlari (yopilgan / obunachi / davlat), **24 soat** a’zolik sharti, `phone_country_iso2`, oʻqilmagan ovozlar, variantga javob, qidiruv filtri | Oʻqildi 2026-11-26 (HTTP 200, «Polls and quizzes») |
| SRC-065 | https://core.telegram.org/api/effects | Animatsion effektlar: **faqat 1:1 chatlar**, roʻyxat soatda bir marta yangilanadi, animatsiya bir marta oʻynaydi | Oʻqildi 2026-11-26 (HTTP 200, «Animated message effects») |
| SRC-066 | https://core.telegram.org/api/todo | Cheklistlar: **Premium** yaratadi, `others_can_append` / `others_can_complete`, bandlarni oʻchirishda bajarilgan holatning saqlanishi, anonim adminlar, aniq bandga javob | Oʻqildi 2026-11-26 (HTTP 200, «Checklists and to-do lists») |
| SRC-067 | https://core.telegram.org/api/dice | Dice: natija **serverda** hosil qilinadi, `emojies_send_dice`, «yutuq» qiymati va fishang kadri | Oʻqildi 2026-11-26 (HTTP 200, «Animated dice») |
| SRC-068 | https://core.telegram.org/bots/games | HTML5 oʻyin platformasi: `/newgame`, `Play` tugmasi, birinchi tugma qoidasi, yuqori natijalar, Web App varianti | Oʻqildi 2026-11-26 (HTTP 200, «Gaming Platform») |

## Manfiy natija — soft-404 (DO NOT CITE)

| ID | URL | Nega |
|---|---|---|
| SRC-069 | https://core.telegram.org/api/polls | HTTP **200**, lekin sarlavha «Page not found». Haqiqiy sahifa — `api/poll` (SRC-064) |
| SRC-070 | https://core.telegram.org/api/games | HTTP **200**, lekin sarlavha «Page not found». Oʻyin hujjati `bots/games` da (SRC-068) |

**Metodologiya eslatmasi:** `core.telegram.org` mavjud boʻlmagan sahifada ham **200**
qaytaradi, shuning uchun manba **sarlavha** boʻyicha tekshiriladi (bu loyihada
uchinchi marta ishlatildi — M05/M06 va M14 da ham shunday holat boʻlgan).

## Tasdiqlangan (E2)
Reaksiyaning uch turi va uchta chegarasi · `chosen_order` tartibi · `big` flag ·
15–30 soniyalik short-poll · pullik reaksiyaning kanal balansiga oʻtishi va
`paid_enabled` sharti · yetakchilar jadvali va maxfiylik opsiyasi (shu bilan birga
yuborilgan reaksiya maxfiyligini oʻzgartirish) · kanal nomidan reaksiya ·
admin tomonidan ruxsat etilgan toʻplam va `reactions_limit` · bitta a’zoning
reaksiyalarini bitta xabarda yoki butun chatda oʻchirish · reaksiya bildirishnomasining
uch holati va `REACT_HIDDEN` · standart reaksiyaning sinxronlanishi · xizmat
xabarlariga reaksiya · reaksiyani shikoyat qilish · soʻrovnoma/viktorina asoslari va
yopish · aniq javobga deep link · ochiq javobli soʻrovnomalar va oʻchirish qoidasi ·
uchta ovoz berish cheklovi · **24 soat** a’zolik sharti · davlatning telefon raqamidan
aniqlanishi · oʻqilmagan ovozlar mexanizmi · botlarning faqat oʻz soʻrovnomalaridan
ovoz olishi · variantga javob va soʻrovnoma filtri · cheklistlarning Premium sharti va
ikki ruxsat kaliti · bajarilgan holatning saqlanishi · anonim adminlarning guruh
nomidan belgilashi · effektlarning 1:1 doirasi va soatlik yangilanishi · dice
natijasining serverda hosil qilinishi · oʻyin platformasining tugma qoidasi va
yuqori natijalari.

## NOT VERIFIED (ataylab)
- **Toʻqqizta server sozlamasi:** `reactions_user_max_default` / `_premium`,
  `reactions_uniq_max`, `reactions_in_chat_max`, `stars_paid_reaction_amount_max`,
  `poll_countries_max`, `poll_answer_delete_period`, `todo_items_max`,
  `todo_title_length_max`, `todo_item_length_max` (LIM-066 … LIM-074).
- **E1 yoʻq:** bu modulda ilovada kuzatish oʻtkazilmadi. Sabab: reaksiya va soʻrovnoma
  mashqlari **boshqa odamlarning** chatlarida oʻtkazilmaydi (H7), pullik reaksiya esa
  **H13** boʻyicha taqiqlangan. Interfeys tekshiruvi test guruhi bilan keyingi
  bosqichga qoldirildi.
- Dice emojilarining **toʻliq roʻyxati** va har birining maksimal qiymati: hujjat
  misol sifatida ikkitasini beradi (nishon — 6, basketbol — 5), qolgani
  `emojies_send_dice_success` konfiguratsiyasida.
