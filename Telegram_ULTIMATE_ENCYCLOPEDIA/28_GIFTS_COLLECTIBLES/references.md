# M28 — Rasmiy manbalar (References)

> Tier A. Registrda: `ASSETS/sources.csv`. Imlo: prompt section 10 (oʻ/gʻ).
> **H13 qaydi:** barcha ma’lumot **hujjatdan**; hech qanday sovgʻa amali
> bajarilmagan.

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-079 | https://core.telegram.org/api/gifts | Sovgʻa yuborish va chegaralar, `hide_name` nuansi, **aylantirish sovgʻani yoʻq qiladi** va narxdan kam Stars beradi, koʻtarishda atributlarning **tasodifiyligi**, **crafting** (1–4, ehtimollik), **auksionlar**, bozor va komissiyalar, **himoyalangan takliflar**, oʻtkazish, **TON ga NFT sifatida chiqarish** (2SV), **hosted** sovgʻalar, toʻplamlar, mahkamlash, kanal bildirishnomalari | Oʻqildi 2026-11-26 (HTTP 200, «Telegram Gifts») |
| SRC-080 | https://core.telegram.org/api/fragment | Kolleksiya username lari (egalik **TON** bilan), `usernames` massivi va `editable` farqi, faol/faolsiz holat, kolleksiya **telefon raqamlari**, sotib olish sanasi va narxini olish | Oʻqildi 2026-11-26 (HTTP 200, «Fragment collectibles») |
| SRC-081 | https://telegram.org/tos/content-creator-rewards | **Gram 2 kun / Stars 21 kun** kutish, balans **sizning pulingiz emas** va Telegram **saqlovchi emas**, yechilmagan mukofotlarning **tugash sanasi**, koʻrsatilgan USD qiymatining **taxminiyligi**, Starsga beriladigan qiymat **Telegram xohishiga koʻra** belgilanishi | Oʻqildi 2026-11-26 (HTTP 200, «Terms of Service for Content Creators») |
| SRC-071 | https://core.telegram.org/api/stars | Sovgʻa boʻlimi va **Star rating** ning aylantirishdan tushishi (M27 da oʻqilgan) | Qayta ishlatildi |
| SRC-076 | https://telegram.org/tos/stars | Sovgʻalardan tushgan Starsning ijodkor shartlariga tobeligi (4-boʻlim havolasi) | Qayta ishlatildi |

## Manfiy natija — soft-404 (DO NOT CITE)

| ID | URL | Nega |
|---|---|---|
| SRC-082 | https://core.telegram.org/api/collectibles | HTTP 200, sarlavha «Page not found» |
| SRC-083 | https://core.telegram.org/api/premium-gifts | HTTP 200, sarlavha «Page not found» |
| SRC-084 | https://core.telegram.org/api/nft | HTTP 200, sarlavha «Page not found» |
| SRC-085 | https://core.telegram.org/api/unique-gifts | HTTP 200, sarlavha «Page not found» |

Toʻrttasining mazmuni **`api/gifts`** (SRC-079) va **`api/fragment`** (SRC-080)
ichidagi boʻlimlarda.

## Manfiy natija — **yoʻnaltirish tuzogʻi** (yangi tur)

| ID | URL | Nega |
|---|---|---|
| SRC-086 | https://telegram.org/tos/content-creators | HTTP **200** va sarlavha **«Page not found» emas** — lekin sahifa butunlay **boshqa hujjatni** (mahalliylashtirilgan umumiy ToS ni, masalan `tos/uz`) koʻrsatadi |

**Nega bu muhim:** loyihada shu paytgacha manba **sarlavha** boʻyicha tekshirilardi
(soft-404 ni aniqlash uchun). Bu holat sarlavha tekshiruvining ham **yetarli
emasligini** koʻrsatdi.

**Qanday hal qilindi:** haqiqiy manzil **taxmin qilinmadi** — u `tos/stars`
sahifasidagi **havoladan** olindi (`tos/content-creator-rewards`). Yangi qoida:
**manba sahifadagi havolani olish, manzilni taxmin qilmaslik** (VR-044).

## Ikki manbadan tasdiqlangan fakt
**Kursning kafolatlanmasligi.** `api/stars` da ikki alohida parametr bor (sotib olish
va yechib olish kurslari, M27-013); ijodkor ToS si esa soʻz bilan tasdiqlaydi:
Telegram Starsga beradigan qiymatni **oʻz xohishiga koʻra** belgilaydi va u sotib
olish narxiga **bogʻliq emas**. [SRC-071, SRC-081] → VR-043

## NOT VERIFIED (ataylab)
- **Yettita server sozlamasi:** `stargifts_convert_period_max`,
  `stargifts_message_length_max`, `stargifts_pinned_to_top_limit`,
  `stars_stargift_resale_amount_min/max`, `stars_stargift_resale_commission_permille`,
  `ton_stargift_resale_commission_permille` (LIM-091 … LIM-097).
- **Aylantirishdagi zarar ulushi:** hujjat `convert_stars < stars` deb aytadi, lekin
  **nisbatni** bermaydi.
- **Crafting ehtimoli:** `craft_chance_permille` har bir sovgʻada boshqacha; umumiy
  son yoʻq.
- **Auksion bosqichlari soni va qoidalari:** `api/gifts` «bir necha bosqich» deydi va
  tafsilotni **alohida sahifaga** havola qiladi — u bu modulda **oʻqilmadi**.
- **E1 yoʻq:** har qanday kuzatuv sovgʻa sotib olishni yoki mavjud sovgʻani talab
  qiladi (H13). Interfeys mashqlari foydalanuvchiga qoldirildi.
