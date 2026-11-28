# M08 — Mini Apps (Telegram Mini Apps) `[TEST-ACCT]`

> Hujjatlar: **2026‑11‑25** · imlo: prompt section 10 (oʻ/gʻ). Status: **IN PROGRESS** (Stage 2 · B2).
> Dalil: `core.telegram.org/bots/webapps` [SRC-010] (koʻpi verbatim). Kod: `examples/`.

## Bu modul nima haqida?
Mini App — Telegram ichida ishga tushadigan veb‑ilova (bot orqali). [E2|SRC-010] Asoslar: ishga tushirish, `initData` tekshiruvi, mavzu, tugmalar, bulut xotira. Rivojlangan (replay, CSP, TON) → **M43**; toʻlov → M27.

## Eng muhim: initData’ni serverda tekshirish
Mini App frontendidan kelgan ma’lumot (`initDataUnsafe`) **ishonchli emas**. [E2|SRC-010 verbatim] Server `initData` ni **HMAC** bilan tasdiqlaydi:
`secret = HMAC_SHA256(bot_token, "WebAppData")`, soʻng `HMAC_SHA256(data_check_string, secret) == hash`. [E2|SRC-010 xulosa] Kod: `examples/validate_initdata.*`.

## Darslik — Boshlangʻich: Mini App’ni ishga tushirish
1. BotFather’da (test bot) Mini App URL’ini **menu button** yoki **direct link** sifatida sozlang. [E2|SRC-010]
2. Oddiy HTML sahifada `telegram-web-app.js` ni ulang.
3. `Telegram.WebApp.ready()` va `expand()` ni chaqiring.
**Kutilgan natija:** sahifa Telegram ichida ochiladi. **Tekshirish:** mavzu ranglari mos keladi.

## Darslik — Oʻrta: mavzu, tugmalar, haptika
1. CSS’da `var(--tg-theme-bg_color)` kabi oʻzgaruvchilarni ishlating. [E2|SRC-010]
2. `BottomButton` (eski MainButton) ni koʻrsatib, `onClick` bilan amal bajaring. [E2|SRC-010]
3. `HapticFeedback.impactOccurred("light")` bilan taktil javob bering (kafolatlanmagan). [E2|SRC-010]
**Kutilgan natija:** interaktiv, mavzuga mos ilova. **Tekshirish:** quyi tugma koʻrinadi.

## Darslik — Ilgʻor: validatsiya va bulut xotira
1. Frontend `initData` ni backendga yuboradi; backend `validate_initdata` bilan **tasdiqlaydi**. [examples]
2. `auth_date` yangiligini tekshiring (eski ma’lumotdan himoya). [E2|SRC-010]
3. **CloudStorage** (1024 element/foydalanuvchi) bilan kichik holatni saqlang. [E2|SRC-010] (LIM-005)
**Kutilgan natija:** xavfsiz, holatli Mini App. **Tekshirish:** soxta `initData` **rad** etiladi.

## Keng tarqalgan xatolar va maslahatlar
- **Xato (xavfli):** `initDataUnsafe.user` ga serverda ishonish. **Toʻgʻri:** `initData` ni HMAC bilan tekshirish.
- **Xato:** funksiyani versiya tekshirmay ishlatish. **Toʻgʻri:** `isVersionAtLeast(...)`. [E2|SRC-010]
- **Maslahat:** sirlar faqat backendda; frontend minimal ma’lumot koʻradi.

## Bogʻliq modullar
Rivojlangan Mini App (replay, sessiya, CSP, TON Connect) → M43 · Toʻlov/Stars → M27 · Botlar → M07 · Developer platforma → M21.

## Rasmiy manbalar
`references.md`: CORE/bots/webapps [SRC-010], (keyin: TG/tos/mini-apps, CORE/bots/api).
