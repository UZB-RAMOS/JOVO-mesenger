# M21 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-26 · **B5 ning birinchi moduli**

- [x] Har bir seed uchun karta yoki qayd bor (18/18 + 4 ta qoʻshimcha topilma):
      Telegram APIs → M21-001 · Bot API → M21-002 →M07 · MTProto → M21-003 →M41 ·
      TDLib → M21-004 · Telegram Login → M21-013 →M34 · Mini Apps API → M21-014 →M08 ·
      Passport → →M35 · Payment APIs → →M27 · API Authentication → M21-005 ·
      API Methods/Objects → M21-010 →M41 · API Errors → M21-010 · Rate Limits → M21-011 ·
      Developer Documentation → M21-001 · SDKs → M21-015 · Testing/Deployment → M21-015
      (`NOT VERIFIED`) · API terms → M21-007…M21-009 · `api_id`/`api_hash` → M21-005 ·
      † Gateway API → M21-012.
      **Qoʻshimcha:** ban va kuzatuv qoidalari, AI scraping taqiqi, brend qoidalari,
      userbotlar boʻyicha rasmiy asos.
- [x] Dalil teglari bor; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [x] **H1 bajarildi:** `api_id`, `api_hash` va token hech qayerda koʻrsatilmadi;
      `my.telegram.org` ga **kirilmadi**; mashqlarda faqat placeholder ishlatiladi
- [x] **H6 bajarildi:** userbot yozish oʻrgatilmaydi — sababi **rasmiy manba bilan**
      asoslandi (M21-006, M21-016)
- [x] **H13:** Gateway bilan bogʻliq hech qanday xizmat ulanmadi va toʻlanmadi
- [x] Limitlar `limits.csv` da: LIM-051, LIM-052, LIM-053
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + «qaysi API kerak» jadvali
- [x] Mashqlar (3 daraja); sirlarni saqlash mashqi **haqiqiy kalitsiz**
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-049…SRC-055 tekshirildi (HTTP 200)
- [x] Egalik xaritasi: botlar →M07/M42, Mini Apps →M08/M43, MTProto →M41, toʻlovlar →M27,
      Passport →M35, autentifikatsiya →M34, ochiq kod →M48, sinov →M49, limitlar →M25
- [x] **QA qoidasi yangilandi:** rasmiy `@telegram.org` manzili endi PII sifatida
      belgilanmaydi (allowlist; `recover@telegram.org` M21-006 da keltirilgan)
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi

## Ochiq ishlar
1. Rasmiy SDK lar roʻyxati va sinov muhiti tartibi (M42, M49).
2. Bot API ning lokal (self-hosted) serveri (M42, M44).
3. `telegram.org/tos/gateway` ning toʻliq mazmuni (M27/M34 bilan).
4. Gateway narxini keyingi partiyada qayta tekshirish (section 5.5).
