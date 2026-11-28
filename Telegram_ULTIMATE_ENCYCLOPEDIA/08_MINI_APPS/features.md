# M08 — Feature cards (Mini Apps) `[TEST-ACCT]`

> Hujjatlar: **2026‑11‑25** · imlo: prompt section 10 (oʻ/gʻ).
> Dalil: `core.telegram.org/bots/webapps` [SRC-010] (koʻpi verbatim; validatsiya boʻlimi xulosa). Kod: `examples/`.
> **Xavfsizlik:** `initData` serverda tekshirilmasa, hech narsaga ishonish mumkin emas (H1/M43).

### M08-001 · Mini App nima (What is a Mini App)
Mini App — Telegram **ichida ishga tushadigan** veb‑sahifa (bot orqali). [E2|SRC-010 verbatim] JavaScript bilan "istalgan veb‑saytni toʻliq almashtira oladi". [E2|SRC-010]

### M08-002 · Ishga tushirish usullari (Launch Methods)
Telegram **yetti** xil ishga tushirish usulini qoʻllaydi [E2|SRC-010 verbatim]: profil tugmasi (main Mini App), **keyboard button**, **inline button**, **menu button**, **inline mode**, **direct link**, **attachment menu**.
- Keyboard button → `Telegram.WebApp.sendData` (xizmat xabari sifatida botga qaytadi; faqat shu usul). [E2|SRC-010]
- Inline button → `query_id`, bot `answerWebAppQuery` bilan javob beradi. [E2|SRC-010]
- Menu button → BotFather yoki `setChatMenuButton`. [E2|SRC-010]
- Main Mini App → `https://t.me/botusername?startapp` (`start_param`). [E2|SRC-010]
- Direct link → `https://t.me/botusername/appname` (+`startapp`). [E2|SRC-010]
- Inline mode → chatga kirishsiz. Attachment menu → `/setattach`. [E2|SRC-010]

### M08-003 · initData (xom ma’lumot)
`initData` — "Mini App’ga uzatilgan **xom ma’lumot** satri, ma’lumotni **tekshirish** uchun qulay". [E2|SRC-010 verbatim] Ichida: `user`, `auth_date`, `hash`, `query_id`. [E2|SRC-010 xulosa]
`initDataUnsafe` — "**bu maydonga ishonmaslik kerak**". [E2|SRC-010 verbatim]

### M08-004 · initData validatsiyasi (SECURITY) **eng muhim**
Mini App’dan kelgan foydalanuvchi ma’lumotiga faqat **server tomonida tasdiqlagandan keyin** ishoniladi. Algoritm [E2|SRC-010 xulosa — verbatim bilan tekshirilsin]:
1. `data_check_string` = `hash`dan boshqa barcha maydonlar, **alfavit boʻyicha saralangan**, `key=value` koʻrinishida `\n` bilan birlashtirilgan.
2. `secret_key = HMAC_SHA256(bot_token, "WebAppData")` (token — xabar, "WebAppData" — kalit).
3. Agar `hex(HMAC_SHA256(data_check_string, secret_key)) == hash` boʻlsa — haqiqiy.
4. Qoʻshimcha: `auth_date` **yangiligini** tekshiring (eski ma’lumotdan himoya). [E2|SRC-010 xulosa]
Kod: `examples/validate_initdata.(js|py)`. Replay himoyasi → M43.

### M08-005 · Theme parametrlari (ThemeParams)
Mini App interfeys koʻrinishini Telegram mavzusiga **real vaqtda moslaydi**. [E2|SRC-010 verbatim] Ranglar `#RRGGBB`, CSS: `var(--tg-theme-bg_color)` va h.k.; `colorScheme` = "light"/"dark". [E2|SRC-010]

### M08-006 · Pastki tugma (BottomButton, eski MainButton) va BackButton
`BottomButton` — pastda koʻrsatiladigan tugma (default "Continue"); `MainButton` **Bot API 7.10’da BottomButton deb qayta nomlandi**. [E2|SRC-010] `BackButton` — sarlavhadagi orqaga tugmasi (`show/hide/onClick`). [E2|SRC-010]

### M08-007 · Haptik javob (HapticFeedback)
Bot API 6.1+: `impactOccurred(style)`, `notificationOccurred(type)`, `selectionChanged()`. [E2|SRC-010] "Telegram mos haptikani **ijro etishi mumkin**" (kafolat emas). [E2|SRC-010 verbatim]

### M08-008 · Bulut xotira (CloudStorage)
"Har bot foydalanuvchi uchun **1024 tagacha element** saqlay oladi." [E2|SRC-010 verbatim] (LIM-005) Kalit 1–128 belgi (`A‑Za‑z0‑9_-`) (LIM-006), qiymat 0–4096 belgi (LIM-007). Bot API 6.9+; `setItem/getItem/getItems/removeItem/getKeys`. [E2|SRC-010]

### M08-009 · Viewport (koʻrinadigan soha)
`viewportHeight` (`var(--tg-viewport-height)`), pastga biriktirish uchun `viewportStableHeight`; `isExpanded`, `expand()`. [E2|SRC-010]

### M08-010 · Versiya gating (isVersionAtLeast)
`isVersionAtLeast(version)` — foydalanuvchi ilovasi oʻsha Bot API versiyasini qoʻllasa `true`. [E2|SRC-010 verbatim] Har funksiya "Bot API X.Y+" bilan belgilangan. Funksiyani ishlatishdan oldin mavjudligini tekshiring.

## Stub kartalar
- **M08-011 Toʻlov integratsiyasi / Invoice → M27**
- **M08-012 Rivojlangan Mini App muhandisligi (replay himoya, sessiya, CSP, TON Connect) → M43**
- **M08-013 Qurilma funksiyalari † (QR skan, joylashuv, sensorlar, share to story, emoji status)** — webapps, NOT VERIFIED

---
**Seed qamrovi:** M08 asosiy seedlari kartalangan. Tasdiqlangan: 7 usul, initData, ThemeParams, BottomButton, Haptics, CloudStorage (LIM-005/006/007), viewport, versiya gating. **initData validatsiya** — xulosadan; verbatim bilan tasdiqlansin → `REPORTS/missing_features.md`.
