# M08 — Amaliy mashqlar (Mini Apps) `[TEST-ACCT]`

> Mashqlar test bot/akkaunt bilan, oʻzingiz. Token faqat env — menga bermang (H1). Kod: `examples/`. Imlo: prompt section 10 (oʻ/gʻ).

## Boshlangʻich — Birinchi Mini App
**Maqsad:** Telegram ichida veb‑sahifa ochish.
1. Test bot yarating (M07) va BotFather’da menu button URL’ini sozlang.
2. Oddiy HTML + `telegram-web-app.js`; `Telegram.WebApp.ready()`.
3. Botda menu tugmasini bosib, sahifani oching.
**Kutilgan natija:** sahifa Telegram ichida ochiladi.
**Tekshirish:** mavzu ranglari (`--tg-theme-bg_color`) qoʻllanadi.

## Oʻrta — Tugma va haptika
**Maqsad:** interaktivlik.
1. `BottomButton.setText("Yuborish").show()` va `onClick` qoʻshing.
2. `HapticFeedback.impactOccurred("light")` ni sinang.
3. `expand()` bilan toʻliq balandlikka oching.
**Kutilgan natija:** quyi tugmali, mavzuga mos ilova.
**Tekshirish:** tugma bosilganda amal bajariladi.

## Ilgʻor — Server validatsiyasi (eng muhim)
**Maqsad:** ishonchli foydalanuvchi.
1. Frontend `Telegram.WebApp.initData` ni backendga yuboradi.
2. Backend `examples/validate_initdata.(js|py)` bilan tekshiradi.
3. **Soxta** `initData` yuborib, **rad** etilishini koʻring.
**Kutilgan natija:** faqat haqiqiy foydalanuvchi qabul qilinadi.
**Tekshirish:** notoʻgʻri `hash` → 401.
> `initDataUnsafe` ga serverda hech qachon ishonmang. Sirlar faqat backendda.
