# M15 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-25 · **E1:** faqat ilova versiyasi

- [x] Har bir seed uchun karta yoki qayd bor (14/14 + 3 ta qoʻshimcha topilma):
      Global Search → M15-001 · Chat Search → M15-009 · Message Search → M15-002 + M15-007 ·
      Username Search → M15-014 (qisman) · Public Groups/Channels → M15-003 + M15-010 ·
      Bots Search → M15-004 · Media Search → M15-006 + M15-007 · Hashtag Search → M15-009 ·
      Search Filters → M15-007 · Search Operators → M15-014 (`NOT VERIFIED`) · Search History →
      M15-014 (`NOT VERIFIED`) · Similar Channels → M15-003 · Contact Discovery → M15-012 + M15-013 ·
      † public-posts search → M15-005 + M15-010.
      **Qoʻshimcha:** qidiruv hisoblagichlari, Downloads tabining lokalligi, homiylik natijalari.
- [x] Platforma matritsasi kartalarda; holatlar koʻchirilmagan
- [x] Dalil teglari bor; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [x] **Manfiy natijalar qayd etildi:** `api/hashtags`, `api/similar`, `api/usernames`,
      `api/public-posts` — hammasi soft-404 (VR-020)
- [ ] Skrinshotlar — **yoʻq**: qidiruv natijalarida shaxsiy chatlar koʻrinadi (H7)
- [x] Limitlar `limits.csv` da: LIM-038, LIM-039, LIM-040
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar (3 daraja); pullik qadam **ixtiyoriy** va ogohlantirish bilan (H13)
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-031, SRC-032 tekshirildi (HTTP 200)
- [x] Egalik xaritasi: maxfiylik →M02, kontaktlar →M01, Stars →M27, reklama →M30,
      storylar →M12, kanallar →M06 (takror tushuntirish yoʻq)
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi
- [ ] **B3 checkpoint hisoboti** (section 13.2) va **red-team oʻtishi** (section 11.2)

## Ochiq ishlar
1. Qidiruv tarixi va operatorlari uchun manba (TG/faq yoki E1).
2. Pullik post qidiruvining narxi va bepul slotlar soni (LIM-039).
3. Desktopda qaysi tablar mavjudligi (E1).
