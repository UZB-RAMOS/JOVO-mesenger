# M24 — Rasmiy manbalar (References)

> Tier A manbalar + bitta **ataylab B deb belgilangan** havola. Hammasi
> `ASSETS/sources.csv` da. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-004 | https://telegram.org/faq | **Troubleshooting** boʻlimi (kirish va SMS, qoʻngʻiroq bilan kod, Telegram orqali kod, bildirishnomalar, kontaktlar, Secret Chat, notanishlarga xabar, Star Message), «Frozen Account», «My phone was stolen», xizmat chatlari (`42777`, `4240005`), qoʻllab-quvvatlash kanallari | Qayta oʻqildi 2026-11-26 (HTTP 200, «Telegram FAQ») |
| SRC-052 | https://core.telegram.org/api/errors | Xato kodlari taksonomiyasi (303/400/401/403/404/406/420/500), `FLOOD_WAIT`, `SLOWMODE_WAIT`, `2FA_CONFIRM_WAIT`, `AUTH_KEY_DUPLICATED`, `USER_DEACTIVATED` | Qayta oʻqildi 2026-11-26 (HTTP 200, «Error handling») |
| SRC-058 | https://telegram.org/faq_spam | **Spam FAQ** — cheklangan akkaunt nima qila oladi, muddatlar, @SpamBot, yangi/VOIP raqamlar | Oʻqildi 2026-11-26 (HTTP 200, «Spam FAQ») |
| SRC-059 | https://core.telegram.org/api/auth | Kod yetkazishning oʻn turi, Firebase cheklovi, `timeout`/`resendCode`, **kodni bekor qilish** (`777000`, 5–7 raqam), **kunlik urinish chegarasi**, `future_auth_token`, yangi seans tasdigʻi, **muzlatilgan akkauntlar** (`FROZEN_METHOD_INVALID`, `freeze_until_date`), pullik kirish | Oʻqildi 2026-11-26 (HTTP 200, «User Authorization») |
| SRC-060 | https://telegram.org/support | Kirish muammolari uchun rasmiy web forma; **toʻliq ism, e’pochta, telefon** soʻraydi | Oʻqildi 2026-11-26 (HTTP 200, «Telegram support»). Forma **toʻldirilmadi** (H7, T2) |
| SRC-061 | https://tsf.telegram.org/ | **Telegram Support Force** — qoʻllab-quvvatlash koʻngillilarga tayanadi, kuniga oʻn minglab savol | Oʻqildi 2026-11-26. **Qayd:** `core.telegram.org/tsi` shu manzilga **yoʻnaltiradi** |
| SRC-062 | https://telegra.ph/Notifications-FIX | Bildirishnomalar boʻyicha batafsil qoʻllanma (rasmiy FAQ havola qiladi) | Oʻqildi 2026-11-26 (HTTP 200). **Tier B va E4 deb belgilandi:** sana **2017-02-11**, Android 5–9 va GCM davri |
| SRC-005 | https://telegram.org/deactivate | Akkauntni oʻchirish sahifasi (M24-022 da faqat **chalkashlikni** oldini olish uchun) | Avval M01 da oʻqilgan |

## Nega SRC-062 tier B
U **rasmiy FAQ dan havola qilingan** va muallifi «Telegram Support», lekin:
- Telegraph da joylashgan (rasmiy domen emas),
- **2017-yil** sanali va Android 5–9 hamda **GCM** (hozirgi FCM dan oldingi) davriga
  tegishli.

Shuning uchun uning **platforma qadamlari** tarixiy deb belgilandi va M24 da faqat
**umumiy** maslahatlari (internet, oq roʻyxat, xotira, yangilanish) ishlatildi.
Zamonaviy, **E1 bilan tekshirilgan** bildirishnoma qatlami — **M17** da.

## Tasdiqlangan (E2)
Xato kodlari va ularning ma’nosi · kod yetkazishning oʻn turi va Firebase cheklovi ·
kodning avtomatik bekor qilinishi va `777000` xizmat foydalanuvchisi · har bir raqam
uchun kunlik urinish chegarasi · pullik kirish oqimi · `future_auth_token` va 20 token
chegarasi · yangi seans tasdigʻi va avtomatik tasdiqlash · cheklangan akkauntning
imkoniyatlari va muddatlari · @SpamBot orqali apellatsiya · yangi/VOIP raqamlar holati ·
muzlatilgan akkauntning faqat-oʻqish rejimi va **oʻchirish muddati** · Star Message ·
slowmode va FLOOD xatolari · 2SV bilan oʻchirishning 1 haftalik kechikishi ·
Huawei/Xiaomi uchun aniq yoʻllar · kontaktlar sinxronizatsiyasi hiylasi · Secret Chat
larning qayta kirishda yoʻqolishi · telefon yoʻqolganda ikki yoʻl · qoʻllab-quvvatlash
kanallari va koʻngillilik asosi · xizmat chatlari va «hech qachon soʻramaydi» qoidasi.

## NOT VERIFIED (ataylab)
- Cheklov muddatining **aniq** qiymati («bir necha kun» — raqam berilmagan). [SRC-058]
- `freeze_until_date` gacha boʻlgan **aniq** muddat (server qiymati). [SRC-059]
- Kunlik kirish urinishining **joriy** qiymati («masalan, 5, oʻzgarishi mumkin»). [SRC-059 · LIM-059]
- `authorization_autoconfirm_period` qiymati (mijoz konfiguratsiyasi). [SRC-059]
- Faol boʻlmagan akkauntning **oʻz-oʻzidan oʻchish** muddati (sozlamada tanlanadi). [SRC-004]
- **E1 yoʻq:** bu modulda nosozlik holatlari **ataylab** yuzaga keltirilmadi (akkauntni
  cheklanishiga olib keladigan harakatlar H6/ToS boʻyicha taqiqlangan).
