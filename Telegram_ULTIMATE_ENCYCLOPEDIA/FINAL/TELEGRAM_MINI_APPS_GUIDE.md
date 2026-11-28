# Mini Apps qollanmasi

> **GENERATSIYA QILINGAN FAYL — qolda tahrirlamang.**
> Manba: modullar: M08, M43
> Yigilgan: 2026-11-28 20:14 · Loyiha: Telegram ULTIMATE ENCYCLOPEDIA (MASTER PROMPT v2.0, section 16)
> Toldirilmagan (PENDING) modullar bu yerda "skelet" deb belgilanadi va mazmun hisoblanmaydi.
> **Qoshilmagan (hali skelet):** 43_ADVANCED_MINI_APPS

## 08_MINI_APPS — M08 — Mini Apps (Telegram Mini Apps) `[TEST-ACCT]`

### [guide.md]

## M08 — Mini Apps (Telegram Mini Apps) `[TEST-ACCT]`

> Hujjatlar: **2026‑11‑25** · imlo: prompt section 10 (oʻ/gʻ). Status: **IN PROGRESS** (Stage 2 · B2).
> Dalil: `core.telegram.org/bots/webapps` [SRC-010] (koʻpi verbatim). Kod: `examples/`.

### Bu modul nima haqida?
Mini App — Telegram ichida ishga tushadigan veb‑ilova (bot orqali). [E2|SRC-010] Asoslar: ishga tushirish, `initData` tekshiruvi, mavzu, tugmalar, bulut xotira. Rivojlangan (replay, CSP, TON) → **M43**; toʻlov → M27.

### Eng muhim: initData’ni serverda tekshirish
Mini App frontendidan kelgan ma’lumot (`initDataUnsafe`) **ishonchli emas**. [E2|SRC-010 verbatim] Server `initData` ni **HMAC** bilan tasdiqlaydi:
`secret = HMAC_SHA256(bot_token, "WebAppData")`, soʻng `HMAC_SHA256(data_check_string, secret) == hash`. [E2|SRC-010 xulosa] Kod: `examples/validate_initdata.*`.

### Darslik — Boshlangʻich: Mini App’ni ishga tushirish
1. BotFather’da (test bot) Mini App URL’ini **menu button** yoki **direct link** sifatida sozlang. [E2|SRC-010]
2. Oddiy HTML sahifada `telegram-web-app.js` ni ulang.
3. `Telegram.WebApp.ready()` va `expand()` ni chaqiring.
**Kutilgan natija:** sahifa Telegram ichida ochiladi. **Tekshirish:** mavzu ranglari mos keladi.

### Darslik — Oʻrta: mavzu, tugmalar, haptika
1. CSS’da `var(--tg-theme-bg_color)` kabi oʻzgaruvchilarni ishlating. [E2|SRC-010]
2. `BottomButton` (eski MainButton) ni koʻrsatib, `onClick` bilan amal bajaring. [E2|SRC-010]
3. `HapticFeedback.impactOccurred("light")` bilan taktil javob bering (kafolatlanmagan). [E2|SRC-010]
**Kutilgan natija:** interaktiv, mavzuga mos ilova. **Tekshirish:** quyi tugma koʻrinadi.

### Darslik — Ilgʻor: validatsiya va bulut xotira
1. Frontend `initData` ni backendga yuboradi; backend `validate_initdata` bilan **tasdiqlaydi**. [examples]
2. `auth_date` yangiligini tekshiring (eski ma’lumotdan himoya). [E2|SRC-010]
3. **CloudStorage** (1024 element/foydalanuvchi) bilan kichik holatni saqlang. [E2|SRC-010] (LIM-005)
**Kutilgan natija:** xavfsiz, holatli Mini App. **Tekshirish:** soxta `initData` **rad** etiladi.

### Keng tarqalgan xatolar va maslahatlar
- **Xato (xavfli):** `initDataUnsafe.user` ga serverda ishonish. **Toʻgʻri:** `initData` ni HMAC bilan tekshirish.
- **Xato:** funksiyani versiya tekshirmay ishlatish. **Toʻgʻri:** `isVersionAtLeast(...)`. [E2|SRC-010]
- **Maslahat:** sirlar faqat backendda; frontend minimal ma’lumot koʻradi.

### Bogʻliq modullar
Rivojlangan Mini App (replay, sessiya, CSP, TON Connect) → M43 · Toʻlov/Stars → M27 · Botlar → M07 · Developer platforma → M21.

### Rasmiy manbalar
`references.md`: CORE/bots/webapps [SRC-010], (keyin: TG/tos/mini-apps, CORE/bots/api).


### [features.md]

## M08 — Feature cards (Mini Apps) `[TEST-ACCT]`

> Hujjatlar: **2026‑11‑25** · imlo: prompt section 10 (oʻ/gʻ).
> Dalil: `core.telegram.org/bots/webapps` [SRC-010] (koʻpi verbatim; validatsiya boʻlimi xulosa). Kod: `examples/`.
> **Xavfsizlik:** `initData` serverda tekshirilmasa, hech narsaga ishonish mumkin emas (H1/M43).

#### M08-001 · Mini App nima (What is a Mini App)
Mini App — Telegram **ichida ishga tushadigan** veb‑sahifa (bot orqali). [E2|SRC-010 verbatim] JavaScript bilan "istalgan veb‑saytni toʻliq almashtira oladi". [E2|SRC-010]

#### M08-002 · Ishga tushirish usullari (Launch Methods)
Telegram **yetti** xil ishga tushirish usulini qoʻllaydi [E2|SRC-010 verbatim]: profil tugmasi (main Mini App), **keyboard button**, **inline button**, **menu button**, **inline mode**, **direct link**, **attachment menu**.
- Keyboard button → `Telegram.WebApp.sendData` (xizmat xabari sifatida botga qaytadi; faqat shu usul). [E2|SRC-010]
- Inline button → `query_id`, bot `answerWebAppQuery` bilan javob beradi. [E2|SRC-010]
- Menu button → BotFather yoki `setChatMenuButton`. [E2|SRC-010]
- Main Mini App → `https://t.me/botusername?startapp` (`start_param`). [E2|SRC-010]
- Direct link → `https://t.me/botusername/appname` (+`startapp`). [E2|SRC-010]
- Inline mode → chatga kirishsiz. Attachment menu → `/setattach`. [E2|SRC-010]

#### M08-003 · initData (xom ma’lumot)
`initData` — "Mini App’ga uzatilgan **xom ma’lumot** satri, ma’lumotni **tekshirish** uchun qulay". [E2|SRC-010 verbatim] Ichida: `user`, `auth_date`, `hash`, `query_id`. [E2|SRC-010 xulosa]
`initDataUnsafe` — "**bu maydonga ishonmaslik kerak**". [E2|SRC-010 verbatim]

#### M08-004 · initData validatsiyasi (SECURITY) **eng muhim**
Mini App’dan kelgan foydalanuvchi ma’lumotiga faqat **server tomonida tasdiqlagandan keyin** ishoniladi. Algoritm [E2|SRC-010 xulosa — verbatim bilan tekshirilsin]:
1. `data_check_string` = `hash`dan boshqa barcha maydonlar, **alfavit boʻyicha saralangan**, `key=value` koʻrinishida `\n` bilan birlashtirilgan.
2. `secret_key = HMAC_SHA256(bot_token, "WebAppData")` (token — xabar, "WebAppData" — kalit).
3. Agar `hex(HMAC_SHA256(data_check_string, secret_key)) == hash` boʻlsa — haqiqiy.
4. Qoʻshimcha: `auth_date` **yangiligini** tekshiring (eski ma’lumotdan himoya). [E2|SRC-010 xulosa]
Kod: `examples/validate_initdata.(js|py)`. Replay himoyasi → M43.

#### M08-005 · Theme parametrlari (ThemeParams)
Mini App interfeys koʻrinishini Telegram mavzusiga **real vaqtda moslaydi**. [E2|SRC-010 verbatim] Ranglar `#RRGGBB`, CSS: `var(--tg-theme-bg_color)` va h.k.; `colorScheme` = "light"/"dark". [E2|SRC-010]

#### M08-006 · Pastki tugma (BottomButton, eski MainButton) va BackButton
`BottomButton` — pastda koʻrsatiladigan tugma (default "Continue"); `MainButton` **Bot API 7.10’da BottomButton deb qayta nomlandi**. [E2|SRC-010] `BackButton` — sarlavhadagi orqaga tugmasi (`show/hide/onClick`). [E2|SRC-010]

#### M08-007 · Haptik javob (HapticFeedback)
Bot API 6.1+: `impactOccurred(style)`, `notificationOccurred(type)`, `selectionChanged()`. [E2|SRC-010] "Telegram mos haptikani **ijro etishi mumkin**" (kafolat emas). [E2|SRC-010 verbatim]

#### M08-008 · Bulut xotira (CloudStorage)
"Har bot foydalanuvchi uchun **1024 tagacha element** saqlay oladi." [E2|SRC-010 verbatim] (LIM-005) Kalit 1–128 belgi (`A‑Za‑z0‑9_-`) (LIM-006), qiymat 0–4096 belgi (LIM-007). Bot API 6.9+; `setItem/getItem/getItems/removeItem/getKeys`. [E2|SRC-010]

#### M08-009 · Viewport (koʻrinadigan soha)
`viewportHeight` (`var(--tg-viewport-height)`), pastga biriktirish uchun `viewportStableHeight`; `isExpanded`, `expand()`. [E2|SRC-010]

#### M08-010 · Versiya gating (isVersionAtLeast)
`isVersionAtLeast(version)` — foydalanuvchi ilovasi oʻsha Bot API versiyasini qoʻllasa `true`. [E2|SRC-010 verbatim] Har funksiya "Bot API X.Y+" bilan belgilangan. Funksiyani ishlatishdan oldin mavjudligini tekshiring.

### Stub kartalar
- **M08-011 Toʻlov integratsiyasi / Invoice → M27**
- **M08-012 Rivojlangan Mini App muhandisligi (replay himoya, sessiya, CSP, TON Connect) → M43**
- **M08-013 Qurilma funksiyalari † (QR skan, joylashuv, sensorlar, share to story, emoji status)** — webapps, NOT VERIFIED

---
**Seed qamrovi:** M08 asosiy seedlari kartalangan. Tasdiqlangan: 7 usul, initData, ThemeParams, BottomButton, Haptics, CloudStorage (LIM-005/006/007), viewport, versiya gating. **initData validatsiya** — xulosadan; verbatim bilan tasdiqlansin → `REPORTS/missing_features.md`.


### [practical_examples.md]

## M08 — Amaliy mashqlar (Mini Apps) `[TEST-ACCT]`

> Mashqlar test bot/akkaunt bilan, oʻzingiz. Token faqat env — menga bermang (H1). Kod: `examples/`. Imlo: prompt section 10 (oʻ/gʻ).

### Boshlangʻich — Birinchi Mini App
**Maqsad:** Telegram ichida veb‑sahifa ochish.
1. Test bot yarating (M07) va BotFather’da menu button URL’ini sozlang.
2. Oddiy HTML + `telegram-web-app.js`; `Telegram.WebApp.ready()`.
3. Botda menu tugmasini bosib, sahifani oching.
**Kutilgan natija:** sahifa Telegram ichida ochiladi.
**Tekshirish:** mavzu ranglari (`--tg-theme-bg_color`) qoʻllanadi.

### Oʻrta — Tugma va haptika
**Maqsad:** interaktivlik.
1. `BottomButton.setText("Yuborish").show()` va `onClick` qoʻshing.
2. `HapticFeedback.impactOccurred("light")` ni sinang.
3. `expand()` bilan toʻliq balandlikka oching.
**Kutilgan natija:** quyi tugmali, mavzuga mos ilova.
**Tekshirish:** tugma bosilganda amal bajariladi.

### Ilgʻor — Server validatsiyasi (eng muhim)
**Maqsad:** ishonchli foydalanuvchi.
1. Frontend `Telegram.WebApp.initData` ni backendga yuboradi.
2. Backend `examples/validate_initdata.(js|py)` bilan tekshiradi.
3. **Soxta** `initData` yuborib, **rad** etilishini koʻring.
**Kutilgan natija:** faqat haqiqiy foydalanuvchi qabul qilinadi.
**Tekshirish:** notoʻgʻri `hash` → 401.
> `initDataUnsafe` ga serverda hech qachon ishonmang. Sirlar faqat backendda.


### [quiz.md]

## M08 — Test (Mini Apps)

> ≥8 savol + kalit. Dalil: CORE/bots/webapps [SRC-010] (koʻpi verbatim). Imlo: prompt section 10 (oʻ/gʻ).

1. Mini App nima?
   a) mustaqil ilova · b) Telegram ichida ishga tushadigan veb‑sahifa
2. Telegram necha xil ishga tushirish usulini qoʻllaydi?
   a) 3 · b) 7 · c) cheksiz
3. `initDataUnsafe` ga ishonish kerakmi?
   a) ha · b) yoʻq (ishonmaslik kerak)
4. `initData` qayerda tekshiriladi?
   a) frontendda · b) serverda (HMAC)
5. secret_key qanday hosil qilinadi?
   a) HMAC_SHA256(bot_token, "WebAppData") · b) token’ning oʻzi
6. `hash` data‑check‑string ichiga kiradimi?
   a) ha · b) yoʻq (chiqariladi)
7. CloudStorage bir foydalanuvchi uchun necha element?
   a) 100 · b) 1024
8. `BottomButton` avval qanday nomlangan?
   a) MainButton · b) TopButton
9. Funksiya mavjudligini qanday tekshiriladi?
   a) `isVersionAtLeast(...)` · b) tekshirilmaydi
10. Soxta `initData` serverda nima boʻladi?
    a) qabul qilinadi · b) rad etiladi (hash mos emas)

### Javob kaliti
1‑b [E2|SRC-010 verbatim] · 2‑b (7) [E2|SRC-010 verbatim] · 3‑b (verbatim "should not be trusted") [E2|SRC-010] · 4‑b [E2|SRC-010] · 5‑a [E2|SRC-010 xulosa] · 6‑b (standart algoritm) · 7‑b (1024) [E2|SRC-010 verbatim] (LIM-005) · 8‑a [E2|SRC-010] · 9‑a [E2|SRC-010 verbatim] · 10‑b

**Izoh (5/6):** validatsiya boʻlimi FAQ xulosasidan; verbatim bilan tasdiqlansin (kodda standart algoritm).


### [references.md]

## M08 — Rasmiy manbalar (References)

> Tier A (CORE = core.telegram.org). `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-010 | https://core.telegram.org/bots/webapps | Mini App asoslari, 7 usul, initData, ThemeParams, BottomButton, Haptics, CloudStorage, viewport, versiya | Oʻqildi 2026‑11‑25 (HTTP 200). Koʻpi **verbatim**; **validatsiya boʻlimi xulosa** (tasdiqlansin). |
| — | https://core.telegram.org/bots/api | WebApp obyektlari, answerWebAppQuery (E2) | Keyin. |
| SRC-018 | https://telegram.org/tos/mini-apps | Mini App shartlari | Tekshirildi 2026-11-25 (HTTP 200, "Terms of Service for Mini Apps"). Mazmuni M43 da. |

**Tasdiqlangan (verbatim):** 7 usul, `initData`/`initDataUnsafe`, ThemeParams, BottomButton (eski MainButton, 7.10), Haptics, CloudStorage 1024 (LIM-005), viewport, `isVersionAtLeast`.
**Tekshirilishi kerak:** initData validatsiya algoritmi **verbatim** (hozir xulosa), replay himoya → M43 → `REPORTS/missing_features.md`.
**Framework (Tier C):** rasmiy Web App SDK (`telegram-web-app.js`) — kod uchun.



---

