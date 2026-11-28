# M08 — Test (Mini Apps)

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

## Javob kaliti
1‑b [E2|SRC-010 verbatim] · 2‑b (7) [E2|SRC-010 verbatim] · 3‑b (verbatim "should not be trusted") [E2|SRC-010] · 4‑b [E2|SRC-010] · 5‑a [E2|SRC-010 xulosa] · 6‑b (standart algoritm) · 7‑b (1024) [E2|SRC-010 verbatim] (LIM-005) · 8‑a [E2|SRC-010] · 9‑a [E2|SRC-010 verbatim] · 10‑b

**Izoh (5/6):** validatsiya boʻlimi FAQ xulosasidan; verbatim bilan tasdiqlansin (kodda standart algoritm).
