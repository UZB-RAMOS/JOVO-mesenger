# Bot ishlab chiqish qollanmasi

> **GENERATSIYA QILINGAN FAYL — qolda tahrirlamang.**
> Manba: modullar: M07, M42
> Yigilgan: 2026-11-28 20:14 · Loyiha: Telegram ULTIMATE ENCYCLOPEDIA (MASTER PROMPT v2.0, section 16)
> Toldirilmagan (PENDING) modullar bu yerda "skelet" deb belgilanadi va mazmun hisoblanmaydi.
> **Qoshilmagan (hali skelet):** 42_ADVANCED_BOT_ENGINEERING

## 07_BOTS_AUTOMATION — M07 — Botlar va avtomatlashtirish (Bots & Automation) `[TEST-ACCT]`

### [guide.md]

## M07 — Botlar va avtomatlashtirish (Bots & Automation) `[TEST-ACCT]`

> Hujjatlar: **2026‑11‑25** · imlo: prompt section 10 (oʻ/gʻ). Status: **IN PROGRESS** (Stage 2 · B2).
> Dalil: `core.telegram.org/bots` [SRC-008] (verbatim) + `/bots/features` [SRC-009]. Kod: `examples/`.
> **Token hech qachon koʻrsatilmaydi/saqlanmaydi** — faqat `.env` (H1).

### Bu modul nima haqida?
Bot — telefon raqamisiz maxsus akkaunt; sizning serveringizga ulanadi va foydalanuvchi soʻrovlarini qayta ishlaydi. [E2|SRC-008] Bu yerda asoslar; scale/arxitektura → **M42**; toʻlov → M27; Mini App → M08.

### Asosiy tushunchalar
- **BotFather** — bot yaratish va token olish joyi. [E2|SRC-008]
- **Token** — "xavfsiz joyda saqlang; tokenga ega har kim botni toʻliq boshqaradi". [E2|SRC-008 verbatim] → faqat env.
- **Bot API** — HTTPS interfeys. [E2|SRC-008] Yangilanish: long polling yoki webhook.
- **Buyruq** `/keyword` (≤32 belgi, LIM-004), **inline** `@username`, **klaviaturalar** (reply/inline). [E2|SRC-009]
- **Privacy mode** — guruhda default faqat tegishli xabarlar. [E2|SRC-008]

### Darslik — Boshlangʻich: bot yaratish (siz)
1. `@BotFather` ga yozing → `/newbot` → nom va username bering.
2. **Tokenni oling va `.env`ga joylang** (menga bermang — H1).
3. `examples/grammy-echo.ts` yoki `aiogram_echo.py` ni ishga tushiring.
**Kutilgan natija:** bot matnni qaytaradi. **Tekshirish:** botga xabar yozsangiz, echo keladi.
> Botni **siz** yaratasiz; men token bilan ishlamayman.

### Darslik — Oʻrta: buyruqlar va klaviaturalar
1. `/start` kabi buyruq qoʻshing; buyruqlar roʻyxatini BotFather yoki `setMyCommands` bilan bering. [E2|SRC-009]
2. **Inline klaviatura** qoʻshing — tugma bosish chatga xabar yubormaydi, `callback_query` keladi. [E2|SRC-009]
3. `answerCallbackQuery` bilan javob bering. [E2|SRC-009 xulosa]
**Kutilgan natija:** interaktiv bot. **Tekshirish:** tugma bosilganda javob keladi.

### Darslik — Ilgʻor: xatolik, rate‑limit, webhook
1. **Xatoliklarni markaziy** ishlang (grammY `bot.catch`, aiogram try/except). [examples]
2. Flood boʻlsa, **`retry_after`** soniyasini kuting. [examples]
3. Scale uchun **webhook** (HTTPS + sekret token) — M42.
**Kutilgan natija:** barqaror bot. **Tekshirish:** mock test (`pytest test_echo.py`) oʻtadi.

### Keng tarqalgan xatolar va maslahatlar
- **Xato (xavfli):** tokenni kodga/git’ga yozib qoʻyish. **Toʻgʻri:** env + `.env.example`.
- **Xato:** privacy mode yoqilganda bot guruh xabarlarini olmasligi — kerak boʻlsa `/setprivacy`. [E2|SRC-009 xulosa]
- **Maslahat:** rate‑limit uchun navbat/back‑off (M42).

### Bogʻliq modullar
Rivojlangan bot muhandisligi → M42 · Toʻlov/Stars → M27 · Business bot → M11 · Mini App → M08 · Developer platforma → M21.

### Rasmiy manbalar
`references.md`: CORE/bots [SRC-008], CORE/bots/features [SRC-009], (keyin: CORE/bots/api, tutorial, inline).


### [features.md]

## M07 — Feature cards (Botlar va avtomatlashtirish) `[TEST-ACCT]`

> Hujjatlar: **2026‑11‑25** · imlo: prompt section 10 (oʻ/gʻ).
> Dalil: `core.telegram.org/bots` [SRC-008] (verbatim) + `/bots/features` [SRC-009] (qisman xulosa). Kod: `examples/`.
> **Xavfsizlik:** bot tokeni hech qachon koʻrsatilmaydi/saqlanmaydi — placeholder `<BOT_TOKEN>` yoki `process.env.BOT_TOKEN` (H1). Token oʻchirish/bekor qilish = T3 (men bajarmayman).

#### M07-001 · Bot nima (What is a Bot)
Bot — **telefon raqamisiz** maxsus akkaunt; egasining serveriga ulanadi va soʻrovlarni qayta ishlaydi. [E2|SRC-008 verbatim] "Last seen"/onlayn holati yoʻq, "bot" yorligʻi bor. [E2|SRC-008 verbatim] Bot — Telegram ichida ishlaydigan kichik ilova. [E2|SRC-008 verbatim]

#### M07-002 · BotFather
Botni roʻyxatdan oʻtkazish va **autentifikatsiya tokeni** olish uchun `@BotFather` ga yoziladi. [E2|SRC-008 verbatim] Buyruqlar, inline rejim, privacy, menyu — BotFather orqali sozlanadi. [E2|SRC-009] `[TEST-ACCT]`: botni **siz** yaratasiz.

#### M07-003 · Bot tokeni va xavfsizlik (Bot Token Security) **muhim**
Token — botning noyob identifikatori; "**xavfsiz joyda saqlang**". [E2|SRC-008 verbatim] "**Tokenga ega har kim botni toʻliq boshqaradi.**" [E2|SRC-008 verbatim] Shuning uchun: faqat `.env` (environment), hech qachon kodga/logga yozilmaydi; tokenni bekor qilish (revoke) = **T3**.

#### M07-004 · Bot API
Bot API — Telegram API’ning soddalashtirilgan **HTTPS interfeysi**. [E2|SRC-008 verbatim] Soʻrov shakli: `api.telegram.org/bot<TOKEN>/METHOD` (canonical; `core.telegram.org/bots/api` da — bu yerda verbatim olinmadi, NOT VERIFIED aniq iqtibos). JSON javob qaytaradi.

#### M07-005 · Yangilanishlarni olish: Long Polling vs Webhook
Ikki usul: **long polling** (`getUpdates` — bot serverdan soʻrab turadi) va **webhook** (`setWebhook` — Telegram sizning HTTPS endpointingizga yuboradi). `core.telegram.org/bots/api` da; bu yerda verbatim olinmadi → NOT VERIFIED (keyin E2). Scale uchun: webhook (M42).

#### M07-006 · Buyruqlar (Commands)
Buyruq — `/keyword`, botga nima qilishni aytadi. [E2|SRC-009 verbatim] Buyruq **32 belgigacha**. [E2|SRC-009 verbatim] (LIM-004) `/` kiritilganda qoʻllab‑quvvatlanadigan buyruqlar roʻyxati taklif qilinadi (BotFather/API `setMyCommands`). [E2|SRC-009 verbatim]

#### M07-007 · Menyu tugmasi (Menu Button)
Botning ba’zi yoki barcha buyruqlarini (tavsif bilan) ushlab turadigan menyu. [E2|SRC-009 verbatim] BotFather orqali sozlanadi.

#### M07-008 · Inline rejim (Inline Mode)
Istalgan chatda `@username` + kalit soʻz bilan ishlaydi. [E2|SRC-009 verbatim] **BotFather orqali yoqilishi shart**, aks holda bot inline update olmaydi. [E2|SRC-009 verbatim]

#### M07-009 · Klaviaturalar (Reply vs Inline Keyboards)
**Reply klaviatura:** oddiy matn tugmalari darhol matnni yuboradi. [E2|SRC-009 verbatim] **Inline klaviatura:** xabar ostida koʻrsatiladi; tugma bosish **chatga xabar yubormaydi**. [E2|SRC-009 verbatim] Callback tugmalari → `answerCallbackQuery`. [E2|SRC-009 xulosa]

#### M07-010 · Privacy rejim (Privacy Mode)
Default: guruhga qoʻshilgan bot **faqat tegishli xabarlarni** koʻradi. [E2|SRC-008 verbatim] Admin bot hammasini koʻradi; `/setprivacy` bilan oʻzgartiriladi va bot qayta qoʻshilishi kerak. [E2|SRC-009 xulosa — tasdiqlanmagan]

#### M07-011 · Rate limitlar (Rate Limits) `NOT VERIFIED`
Mashhur botlar uchun ~300 soʻrov/daqiqa va loop oldini olish uchun "bir botga bir necha soniyada bitta javob" — [SRC-009 xulosa, **tasdiqlanmagan**]. Aniq sonlar `bots/api` dan tekshiriladi → M42. Rate‑limit `retry_after` ni qayta ishlash kerak (kod: examples).

#### M07-012 · Webhooks / Long Polling / Updates / Handlerlar (kod)
`examples/` da minimal grammY (TS) va aiogram (Python) echo‑bot: token `.env`dan, xatolik va rate‑limit ishlovi, mock test, deploy eslatmasi (§14.2).

### Stub kartalar
- **M07-013 Toʻlov integratsiyasi → M27** · **Business ulanishlar → M11** · **Mini Apps → M08**
- **M07-014 Rivojlangan bot muhandisligi (scale, DB, queue) → M42**
- **M07-015 Yangi bot funksiyalari † (guest bots, AI agents, streaming, bot‑to‑bot)** — `bots/features`, NOT VERIFIED

---
**Seed qamrovi:** M07 asosiy seedlari kartalangan. Tasdiqlangan (verbatim): bot asoslari, token xavfsizligi, buyruq 32 (LIM-004), inline, klaviaturalar, privacy default. NOT VERIFIED (api detallari, rate limit) → `REPORTS/missing_features.md`.


### [practical_examples.md]

## M07 — Amaliy mashqlar (Botlar) `[TEST-ACCT]`

> Botni **siz** yaratasiz (token menga berilmaydi — H1). Kod: `examples/`. Imlo: prompt section 10 (oʻ/gʻ).

### Boshlangʻich — Echo bot ishga tushirish
**Maqsad:** birinchi ishlaydigan bot.
1. `@BotFather` → `/newbot` → tokenni `.env`ga joylang.
2. `examples/.env.example` ni `.env` ga nusxalang, `BOT_TOKEN` ni toʻldiring.
3. `grammy-echo.ts` yoki `aiogram_echo.py` ni ishga tushiring.
**Kutilgan natija:** bot matnni qaytaradi.
**Tekshirish:** botga "salom" yozsangiz, "salom" qaytadi.

### Oʻrta — Buyruq va inline tugma
**Maqsad:** interaktivlik.
1. `/help` buyrugʻini qoʻshing (javob matni bilan).
2. Bitta **inline tugma** qoʻshing va `callback_query` ni ishlang.
3. `answerCallbackQuery` bilan javob bering.
**Kutilgan natija:** tugma bosilganda javob keladi.
**Tekshirish:** tugma chatga xabar yubormaydi (faqat callback).

### Ilgʻor — Xatolik, test va deploy
**Maqsad:** barqarorlik.
1. Markaziy xatolik ishlovini qoʻshing (`bot.catch` / try‑except).
2. Flood holatda `retry_after` ni kuting.
3. `pytest test_echo.py` bilan mock testni yuriting.
**Kutilgan natija:** test oʻtadi; bot xatolarga chidamli.
**Tekshirish:** `test_echo.py` ikkala holatda (matn/matnsiz) toʻgʻri ishlaydi.
> Haqiqiy tokenni hech kimga (jumladan menga) bermang. Tokenni bekor qilish (revoke) = T3; men bajarmayman.


### [quiz.md]

## M07 — Test (Botlar)

> ≥8 savol + kalit. Dalil: CORE/bots [SRC-008] (verbatim) + /bots/features [SRC-009]. Imlo: prompt section 10 (oʻ/gʻ).

1. Bot akkaunti uchun telefon raqami kerakmi?
   a) ha · b) yoʻq
2. Botning onlayn/last seen holati bormi?
   a) yoʻq, "bot" yorligʻi bor · b) ha
3. Tokenga ega odam nima qila oladi?
   a) hichnima · b) botni **toʻliq boshqaradi**
4. Token qayerda saqlanadi?
   a) kodda · b) env (.env), xavfsiz joyda
5. Bot API nima?
   a) HTTPS interfeys · b) email xizmati
6. Buyruq maksimal necha belgi?
   a) 32 · b) 100 · c) cheksiz
7. Inline rejim qanday ishlaydi?
   a) `/start` · b) istalgan chatda `@username` + kalit soʻz
8. Inline klaviatura tugmasi bosilsa?
   a) chatga xabar yuboradi · b) xabar yubormaydi (callback_query)
9. Privacy mode default holatda guruhda bot nimani koʻradi?
   a) hamma xabarni · b) faqat tegishli xabarlarni
10. Botni kim yaratadi (bu loyihada)?
    a) assistent · b) foydalanuvchi (BotFather orqali)

### Javob kaliti
1‑b [E2|SRC-008] · 2‑a [E2|SRC-008] · 3‑b (verbatim) [E2|SRC-008] · 4‑b [E2|SRC-008] · 5‑a [E2|SRC-008] · 6‑a (32) [E2|SRC-009] (LIM-004) · 7‑b [E2|SRC-009] · 8‑b [E2|SRC-009] · 9‑b [E2|SRC-008] · 10‑b (H1/H14)

**Izoh (3):** verbatim: "Everyone who has your token will have full control over your bot."


### [references.md]

## M07 — Rasmiy manbalar (References)

> Tier A (CORE = core.telegram.org). `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-008 | https://core.telegram.org/bots | Bot nima, BotFather, token xavfsizligi, Bot API, privacy | Oʻqildi 2026‑11‑25 (HTTP 200). Verbatim. |
| SRC-009 | https://core.telegram.org/bots/features | Buyruqlar (32), inline, klaviaturalar, menyu, privacy detallari | Oʻqildi 2026‑11‑25 (HTTP 200). Qisman **xulosa** (truncated) — detallar tasdiqlanmagan. |
| — | https://core.telegram.org/bots/api | Bot API metodlari, base URL, getUpdates/setWebhook | Keyin (M42 bilan). |
| — | https://core.telegram.org/bots/tutorial · /bots/inline · /bots/samples | Tutorial, inline, namunalar | Keyin. |

**Tasdiqlangan (verbatim):** bot asoslari, token xavfsizligi, buyruq 32 belgi (LIM-004), inline/klaviatura, privacy default.
**Tekshirilishi kerak:** base URL iqtibosi, getUpdates/setWebhook, rate‑limit sonlari, privacy detallari (/setprivacy) → `REPORTS/missing_features.md`.
**Framework hujjatlari (Tier C):** grammY, Telegraf, aiogram — kod misollari uchun (`examples/README.md`).



---

