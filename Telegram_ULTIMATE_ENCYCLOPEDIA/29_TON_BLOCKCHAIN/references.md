# M29 — Rasmiy manbalar (References)

> Hammasi Tier A (Telegramning oʻz hujjatlari). Registrda: `ASSETS/sources.csv`.
> **H13 qaydi:** barcha ma’lumot **hujjatdan**; hamyon ulanmadi, TON amali
> bajarilmadi.

## Yangi manba

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-087 | https://core.telegram.org/api/config | **Client configuration**: `help.getAppConfig` / `help.getConfig` tavsifi **va standart (default) qiymatlar obyekti**. TON kalitlari: `ton_usd_rate`, `ton_stargift_resale_*`, `ton_suggested_post_*`, `ton_blockchain_explorer_url`, `ton_topup_url`, `ton_proxy_address`; shuningdek `stars_usd_sell_rate_x1000` va `stars_usd_withdraw_rate_x1000` standartlari | Oʻqildi 2026-11-26 (HTTP 200, «Client configuration») |

## Qayta ishlatilgan manbalar

| ID | URL | M29 da nima uchun |
|---|---|---|
| SRC-071 | `core.telegram.org/api/stars` | nanogram va **Gram** boʻlimi, daromadni yechish (2SV → Fragment → hamyon), `messageActionGiftTon` |
| SRC-079 | `core.telegram.org/api/gifts` | NFT ga chiqarish (`can_export_at`), **hosted** sovgʻalar va egalikning ajralishi |
| SRC-080 | `core.telegram.org/api/fragment` | kolleksiya username va telefon raqamlari, egalikning TON bilan ta’minlanishi |
| SRC-041 | `core.telegram.org/api/links` | `tg://ton` (TON balansi sahifasi) va Stars toʻldirish havolasining chegarasi |
| SRC-004 | `telegram.org/faq` | «Telegram 2SV parolini hech qachon soʻramaydi» (xavfsizlik kartasi) |

## Metodologiya topilmasi: **standart qiymatlar** qatlami

`api/config` loyihadagi koʻp `NOT VERIFIED` yozuvga ta’sir qiladi. Hujjat ochiq
yozadi: konfiguratsiya kaliti ishlash vaqtida **mavjud boʻlmasa**, **standart
obyektdagi** qiymat ishlatilishi kerak — va shu obyekt sahifada **toʻliq** berilgan.

**Shuning uchun uch daraja ajratiladi:**

| Daraja | Ma’nosi | Registrda qanday yoziladi |
|---|---|---|
| **Aniq son** | hujjatda soʻzma-soʻz chegara | `value` da son |
| **Standart qiymat** | `api/config` dagi default obyekt | `value` da kalit, `notes` da «hujjatdagi standart: N» |
| **Jonli qiymat** | serverdan keladi | faqat **E1** (kuzatuv) bilan |

M29 da shu qoida qoʻllanildi: LIM-098 … LIM-101 **standart qiymat** sifatida
yozildi, LIM-086, LIM-087 va LIM-097 ning izohlariga standartlar **qoʻshildi**
(qiymat **almashtirilmadi**).

## Tasdiqlangan (E2)
Nanogramning ta’rifi va reklama daromadining nanogramda hisoblanishi ·
`tg://ton` sahifasining mazmuni va `tg://settings/ton` bilan tengligi · Stars
toʻldirish havolasining 1…10¹² chegarasi · daromadni yechishning rasmiy oqimi
(2SV → Fragment → hamyon manzili) va `ton` flagi · NFT ga chiqarishning 2SV sharti
va `can_export_at` eshigi · hosted sovgʻalarda `host_id` va `owner_address` ning
ajralishi hamda huquqlarning boʻlinishi · Fragment username va telefon
kolleksiyalarining TON bilan ta’minlanishi · standart konfiguratsiya qoidasi va
TON kalitlarining standart qiymatlari · `messageActionGiftTon` va stiker
chegaralari (10 va 50 Gram).

## NOT VERIFIED (ataylab)
- **NFT ni Telegramga qaytarish oqimi:** hujjatda **topilmadi**. Faqat chiqarish
  (export) va hosted holati hujjatlangan.
- **`ton_stargift_resale_amount_min` ning amaliy ma’nosi:** standart qiymat **700**,
  lekin bu nanogramda oʻqilsa juda kichik chiqadi — **birlikning talqini**
  tasdiqlanmadi, shuning uchun karta raw qiymatni beradi.
- **Jonli server qiymatlari:** barcha standartlar faqat **default**; joriy qiymatni
  faqat kuzatuv (E1) beradi.
- **Hamyon ilovalari, TON protokoli, birjalar va narx shakllanishi:** Telegramning
  rasmiy hujjatlaridan **tashqarida**; loyiha ularni yozmaydi (M29-012).
- **`ton_proxy_address` (`magic.org`) ning vazifasi:** kalit nomidan tushunarli
  emas va `api/config` da tavsif **topilmadi** → tahlil qilinmadi.
- **E1 yoʻq:** har qanday kuzatuv hamyon yoki TON balansini talab qiladi (H13).
