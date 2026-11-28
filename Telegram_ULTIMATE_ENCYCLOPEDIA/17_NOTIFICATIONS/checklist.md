# M17 — modul checklisti

**Holat:** DONE (core, **E1 + E2**) · **Sana:** 2026-11-26 · **Skrinshot:** IMG-0002

- [x] Har bir seed uchun karta yoki qayd bor (10/10 + 7 ta qoʻshimcha topilma):
      Private/Group/Channel Notifications → M17-003 · Muted Chats → M17-011 →M04 ·
      Custom Notification Sounds → M17-010 · Notification Exceptions → M17-003 ·
      Desktop Notifications → M17-001 + M17-008 · Mobile Notifications → M17-016 (`NOT VERIFIED`) ·
      Notification Previews / Message Preview → M17-002 · Badge Counter → M17-007 ·
      Notification Scheduling → M17-016 (`NOT VERIFIED`) · **† Windows focus rejimi → M17-008 (E1 bilan tasdiqlandi)**.
      **Qoʻshimcha:** reaksiya bildirishnomalari, hodisalar, qoʻngʻiroq marshrutlash, ekrandagi
      joy va son, push shifrlash, bildirishnoma tuzilmasi, xizmat bildirishnomalari.
- [x] Platforma matritsasi: Windows **AVAILABLE·E1**, qolganlari halol `NOT VERIFIED·E5`
- [x] Dalil teglari bor; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [x] **Skrinshot:** IMG-0002 — kesildi (faqat sozlamalar paneli), annotatsiyalandi,
      indekslandi; xom nusxa oʻchirildi (section 9.3)
- [x] **H7 hurmat qilindi:** istisnolar roʻyxati (chat nomlari koʻrinadigan ekran) ochilmadi
- [x] Limitlar `limits.csv` da: LIM-043 … LIM-047
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar (3 daraja), qaytarish usullari bilan
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-037, SRC-038 tekshirildi (HTTP 200)
- [x] Egalik xaritasi: ovozsiz chatlar filtri →M04, reaksiyalar →M26, qoʻngʻiroqlar →M13,
      seanslar →M02, tahdid modeli →M45, push texnikasi →M41/M44
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi

## Ochiq ishlar
1. Mobil bildirishnomalar UI si va rejalashtirish (user-provided E1).
2. Desktopda maxsus tovush tanlash yoʻli.
3. «Use Windows notifications» yoqilganda joy/son sozlamalarining ta’siri (mashq 3.4 natijasi).
4. Tovush chegaralarining aniq sonlari (appConfig).
