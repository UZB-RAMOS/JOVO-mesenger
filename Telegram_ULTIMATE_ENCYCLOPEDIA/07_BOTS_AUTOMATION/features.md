# M07 — Feature cards (Botlar va avtomatlashtirish) `[TEST-ACCT]`

> Hujjatlar: **2026‑11‑25** · imlo: prompt section 10 (oʻ/gʻ).
> Dalil: `core.telegram.org/bots` [SRC-008] (verbatim) + `/bots/features` [SRC-009] (qisman xulosa). Kod: `examples/`.
> **Xavfsizlik:** bot tokeni hech qachon koʻrsatilmaydi/saqlanmaydi — placeholder `<BOT_TOKEN>` yoki `process.env.BOT_TOKEN` (H1). Token oʻchirish/bekor qilish = T3 (men bajarmayman).

### M07-001 · Bot nima (What is a Bot)
Bot — **telefon raqamisiz** maxsus akkaunt; egasining serveriga ulanadi va soʻrovlarni qayta ishlaydi. [E2|SRC-008 verbatim] "Last seen"/onlayn holati yoʻq, "bot" yorligʻi bor. [E2|SRC-008 verbatim] Bot — Telegram ichida ishlaydigan kichik ilova. [E2|SRC-008 verbatim]

### M07-002 · BotFather
Botni roʻyxatdan oʻtkazish va **autentifikatsiya tokeni** olish uchun `@BotFather` ga yoziladi. [E2|SRC-008 verbatim] Buyruqlar, inline rejim, privacy, menyu — BotFather orqali sozlanadi. [E2|SRC-009] `[TEST-ACCT]`: botni **siz** yaratasiz.

### M07-003 · Bot tokeni va xavfsizlik (Bot Token Security) **muhim**
Token — botning noyob identifikatori; "**xavfsiz joyda saqlang**". [E2|SRC-008 verbatim] "**Tokenga ega har kim botni toʻliq boshqaradi.**" [E2|SRC-008 verbatim] Shuning uchun: faqat `.env` (environment), hech qachon kodga/logga yozilmaydi; tokenni bekor qilish (revoke) = **T3**.

### M07-004 · Bot API
Bot API — Telegram API’ning soddalashtirilgan **HTTPS interfeysi**. [E2|SRC-008 verbatim] Soʻrov shakli: `api.telegram.org/bot<TOKEN>/METHOD` (canonical; `core.telegram.org/bots/api` da — bu yerda verbatim olinmadi, NOT VERIFIED aniq iqtibos). JSON javob qaytaradi.

### M07-005 · Yangilanishlarni olish: Long Polling vs Webhook
Ikki usul: **long polling** (`getUpdates` — bot serverdan soʻrab turadi) va **webhook** (`setWebhook` — Telegram sizning HTTPS endpointingizga yuboradi). `core.telegram.org/bots/api` da; bu yerda verbatim olinmadi → NOT VERIFIED (keyin E2). Scale uchun: webhook (M42).

### M07-006 · Buyruqlar (Commands)
Buyruq — `/keyword`, botga nima qilishni aytadi. [E2|SRC-009 verbatim] Buyruq **32 belgigacha**. [E2|SRC-009 verbatim] (LIM-004) `/` kiritilganda qoʻllab‑quvvatlanadigan buyruqlar roʻyxati taklif qilinadi (BotFather/API `setMyCommands`). [E2|SRC-009 verbatim]

### M07-007 · Menyu tugmasi (Menu Button)
Botning ba’zi yoki barcha buyruqlarini (tavsif bilan) ushlab turadigan menyu. [E2|SRC-009 verbatim] BotFather orqali sozlanadi.

### M07-008 · Inline rejim (Inline Mode)
Istalgan chatda `@username` + kalit soʻz bilan ishlaydi. [E2|SRC-009 verbatim] **BotFather orqali yoqilishi shart**, aks holda bot inline update olmaydi. [E2|SRC-009 verbatim]

### M07-009 · Klaviaturalar (Reply vs Inline Keyboards)
**Reply klaviatura:** oddiy matn tugmalari darhol matnni yuboradi. [E2|SRC-009 verbatim] **Inline klaviatura:** xabar ostida koʻrsatiladi; tugma bosish **chatga xabar yubormaydi**. [E2|SRC-009 verbatim] Callback tugmalari → `answerCallbackQuery`. [E2|SRC-009 xulosa]

### M07-010 · Privacy rejim (Privacy Mode)
Default: guruhga qoʻshilgan bot **faqat tegishli xabarlarni** koʻradi. [E2|SRC-008 verbatim] Admin bot hammasini koʻradi; `/setprivacy` bilan oʻzgartiriladi va bot qayta qoʻshilishi kerak. [E2|SRC-009 xulosa — tasdiqlanmagan]

### M07-011 · Rate limitlar (Rate Limits) `NOT VERIFIED`
Mashhur botlar uchun ~300 soʻrov/daqiqa va loop oldini olish uchun "bir botga bir necha soniyada bitta javob" — [SRC-009 xulosa, **tasdiqlanmagan**]. Aniq sonlar `bots/api` dan tekshiriladi → M42. Rate‑limit `retry_after` ni qayta ishlash kerak (kod: examples).

### M07-012 · Webhooks / Long Polling / Updates / Handlerlar (kod)
`examples/` da minimal grammY (TS) va aiogram (Python) echo‑bot: token `.env`dan, xatolik va rate‑limit ishlovi, mock test, deploy eslatmasi (§14.2).

## Stub kartalar
- **M07-013 Toʻlov integratsiyasi → M27** · **Business ulanishlar → M11** · **Mini Apps → M08**
- **M07-014 Rivojlangan bot muhandisligi (scale, DB, queue) → M42**
- **M07-015 Yangi bot funksiyalari † (guest bots, AI agents, streaming, bot‑to‑bot)** — `bots/features`, NOT VERIFIED

---
**Seed qamrovi:** M07 asosiy seedlari kartalangan. Tasdiqlangan (verbatim): bot asoslari, token xavfsizligi, buyruq 32 (LIM-004), inline, klaviaturalar, privacy default. NOT VERIFIED (api detallari, rate limit) → `REPORTS/missing_features.md`.
