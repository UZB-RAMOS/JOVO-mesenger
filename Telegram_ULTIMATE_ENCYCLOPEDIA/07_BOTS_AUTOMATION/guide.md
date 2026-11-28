# M07 — Botlar va avtomatlashtirish (Bots & Automation) `[TEST-ACCT]`

> Hujjatlar: **2026‑11‑25** · imlo: prompt section 10 (oʻ/gʻ). Status: **IN PROGRESS** (Stage 2 · B2).
> Dalil: `core.telegram.org/bots` [SRC-008] (verbatim) + `/bots/features` [SRC-009]. Kod: `examples/`.
> **Token hech qachon koʻrsatilmaydi/saqlanmaydi** — faqat `.env` (H1).

## Bu modul nima haqida?
Bot — telefon raqamisiz maxsus akkaunt; sizning serveringizga ulanadi va foydalanuvchi soʻrovlarini qayta ishlaydi. [E2|SRC-008] Bu yerda asoslar; scale/arxitektura → **M42**; toʻlov → M27; Mini App → M08.

## Asosiy tushunchalar
- **BotFather** — bot yaratish va token olish joyi. [E2|SRC-008]
- **Token** — "xavfsiz joyda saqlang; tokenga ega har kim botni toʻliq boshqaradi". [E2|SRC-008 verbatim] → faqat env.
- **Bot API** — HTTPS interfeys. [E2|SRC-008] Yangilanish: long polling yoki webhook.
- **Buyruq** `/keyword` (≤32 belgi, LIM-004), **inline** `@username`, **klaviaturalar** (reply/inline). [E2|SRC-009]
- **Privacy mode** — guruhda default faqat tegishli xabarlar. [E2|SRC-008]

## Darslik — Boshlangʻich: bot yaratish (siz)
1. `@BotFather` ga yozing → `/newbot` → nom va username bering.
2. **Tokenni oling va `.env`ga joylang** (menga bermang — H1).
3. `examples/grammy-echo.ts` yoki `aiogram_echo.py` ni ishga tushiring.
**Kutilgan natija:** bot matnni qaytaradi. **Tekshirish:** botga xabar yozsangiz, echo keladi.
> Botni **siz** yaratasiz; men token bilan ishlamayman.

## Darslik — Oʻrta: buyruqlar va klaviaturalar
1. `/start` kabi buyruq qoʻshing; buyruqlar roʻyxatini BotFather yoki `setMyCommands` bilan bering. [E2|SRC-009]
2. **Inline klaviatura** qoʻshing — tugma bosish chatga xabar yubormaydi, `callback_query` keladi. [E2|SRC-009]
3. `answerCallbackQuery` bilan javob bering. [E2|SRC-009 xulosa]
**Kutilgan natija:** interaktiv bot. **Tekshirish:** tugma bosilganda javob keladi.

## Darslik — Ilgʻor: xatolik, rate‑limit, webhook
1. **Xatoliklarni markaziy** ishlang (grammY `bot.catch`, aiogram try/except). [examples]
2. Flood boʻlsa, **`retry_after`** soniyasini kuting. [examples]
3. Scale uchun **webhook** (HTTPS + sekret token) — M42.
**Kutilgan natija:** barqaror bot. **Tekshirish:** mock test (`pytest test_echo.py`) oʻtadi.

## Keng tarqalgan xatolar va maslahatlar
- **Xato (xavfli):** tokenni kodga/git’ga yozib qoʻyish. **Toʻgʻri:** env + `.env.example`.
- **Xato:** privacy mode yoqilganda bot guruh xabarlarini olmasligi — kerak boʻlsa `/setprivacy`. [E2|SRC-009 xulosa]
- **Maslahat:** rate‑limit uchun navbat/back‑off (M42).

## Bogʻliq modullar
Rivojlangan bot muhandisligi → M42 · Toʻlov/Stars → M27 · Business bot → M11 · Mini App → M08 · Developer platforma → M21.

## Rasmiy manbalar
`references.md`: CORE/bots [SRC-008], CORE/bots/features [SRC-009], (keyin: CORE/bots/api, tutorial, inline).
