# M07 — Amaliy mashqlar (Botlar) `[TEST-ACCT]`

> Botni **siz** yaratasiz (token menga berilmaydi — H1). Kod: `examples/`. Imlo: prompt section 10 (oʻ/gʻ).

## Boshlangʻich — Echo bot ishga tushirish
**Maqsad:** birinchi ishlaydigan bot.
1. `@BotFather` → `/newbot` → tokenni `.env`ga joylang.
2. `examples/.env.example` ni `.env` ga nusxalang, `BOT_TOKEN` ni toʻldiring.
3. `grammy-echo.ts` yoki `aiogram_echo.py` ni ishga tushiring.
**Kutilgan natija:** bot matnni qaytaradi.
**Tekshirish:** botga "salom" yozsangiz, "salom" qaytadi.

## Oʻrta — Buyruq va inline tugma
**Maqsad:** interaktivlik.
1. `/help` buyrugʻini qoʻshing (javob matni bilan).
2. Bitta **inline tugma** qoʻshing va `callback_query` ni ishlang.
3. `answerCallbackQuery` bilan javob bering.
**Kutilgan natija:** tugma bosilganda javob keladi.
**Tekshirish:** tugma chatga xabar yubormaydi (faqat callback).

## Ilgʻor — Xatolik, test va deploy
**Maqsad:** barqarorlik.
1. Markaziy xatolik ishlovini qoʻshing (`bot.catch` / try‑except).
2. Flood holatda `retry_after` ni kuting.
3. `pytest test_echo.py` bilan mock testni yuriting.
**Kutilgan natija:** test oʻtadi; bot xatolarga chidamli.
**Tekshirish:** `test_echo.py` ikkala holatda (matn/matnsiz) toʻgʻri ishlaydi.
> Haqiqiy tokenni hech kimga (jumladan menga) bermang. Tokenni bekor qilish (revoke) = T3; men bajarmayman.
