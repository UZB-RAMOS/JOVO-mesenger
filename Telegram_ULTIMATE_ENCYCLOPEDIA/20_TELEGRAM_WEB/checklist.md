# M20 — modul checklisti

**Holat:** DONE (core, **E2 + E3**) · **Sana:** 2026-11-26 · **E1 yoʻq (ataylab)**

- [x] Har bir seed uchun karta yoki qayd bor (12/12 + 4 ta qoʻshimcha topilma):
      Web A → M20-001 + M20-002 · Web K → M20-001 + M20-003 · Browser Login → M20-005 ·
      QR Authentication → M20-005 · Browser Notifications → M20-010 (`NOT VERIFIED`) ·
      Multiple Accounts → M20-011 (`NOT VERIFIED`) · Media Handling → M20-009 ·
      Chat Management → M20-011 (`NOT VERIFIED`) · Web Storage → M20-008 ·
      Browser Compatibility → M20-012 (`NOT VERIFIED`) · Web Limitations → M20-013 (`NOT VERIFIED`) ·
      Privacy and Security → M20-006 + M20-007.
      **Qoʻshimcha:** litsenziya, Web A ning tanlov tarixi va texnik asosi, Web K ning
      Webogram merosi, self-hosting va `API hash` sharti.
- [x] Platforma matritsasi: Web A va Web K uchun alohida ustunlar
- [x] Dalil teglari bor; brauzer mosligi boʻyicha **xulosa** ochiq ravishda
      `NOT VERIFIED·E5` deb belgilandi (M20-012)
- [x] **Skrinshot yoʻq va bu ataylab:** kirish sahifasida QR kod boʻladi (H1, section 9.4);
      sabab `features.md` boshida va `references.md` da yozilgan
- [x] **T2 hurmat qilindi:** brauzerda **kirilmadi** — kirish yangi seans yaratadi (section 6.4)
- [x] **H1:** QR kod va `API hash` boʻyicha qat’iy qoidalar yozildi
- [x] Limitlar: bu modulda foydalanuvchi uchun son chegarasi topilmadi
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar (3 daraja); kirish **foydalanuvchi** tomonidan, ogohlantirish bilan
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-045…SRC-048 tekshirildi (HTTP 200)
- [x] Egalik xaritasi: seanslar →M02, QR login oqimi →M34, firibgarlik →M45,
      bildirishnomalar →M17, Desktop →M19, ochiq kod →M48, API shartlari →M21
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi
- [ ] **B4 checkpoint hisoboti** va **red-team oʻtishi** (section 11.2, 13.2)

## Ochiq ishlar
1. Kirish va chiqish qadamlari (foydalanuvchi redaksiyalangan skrinshot bersa — Guided Mode).
2. Brauzer bildirishnomalari, koʻp akkaunt va media interfeysi.
3. Brauzer mosligi va veb cheklovlarining rasmiy roʻyxati.
