# M13 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-25 · **E1:** faqat ilova versiyasi va menyu bandlari

- [x] Har bir seed uchun karta yoki qayd bor (14/14 + 7 ta qoʻshimcha topilma):
      Voice/Video Calls → M13-001 · Group Calls → M13-004 · Voice/Video Chats → M13-005 ·
      Screen Sharing → M13-008 · Camera/Microphone/Noise Suppression → M13-016 (`NOT VERIFIED`) ·
      Call Privacy → →M02 · Peer-to-Peer → M13-003 · Call History → M13-016 (`NOT VERIFIED`) ·
      Call Notifications → M13-016 →M17 · Call Links → M13-006 · Group Call Management → M13-009 ·
      † call-encryption verification → M13-002.
      **Qoʻshimcha:** konferensiya va migratsiya, qoʻngʻiroq ichidagi xabarlar va reaksiyalar,
      pullik izoh/xayriya, RTMP, stream mode, qayta ulanish mantigʻi.
- [x] Platforma matritsasi har bir kartada; holatlar koʻchirilmagan
- [x] Dalil teglari bor; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [x] **E6 ishlatildi:** SRC-025 eskirgan hujjat sifatida belgilandi (2020-08-14 chegarasi)
- [ ] Skrinshotlar — **yoʻq**: qoʻngʻiroq interfeysi ochilmadi (qoʻngʻiroq — tashqi harakat, H14)
- [x] Limitlar `limits.csv` da: LIM-023 … LIM-028
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + texnik qoʻshimcha (nega 4 emoji yetarli)
- [x] Mashqlar (3 daraja), hammasi foydalanuvchi va test guruhi uchun yozilgan (H14)
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-024/025/026 2026-11-25 da tekshirildi (HTTP 200)
- [x] Egalik xaritasi: qoʻngʻiroq maxfiyligi →M02, bildirishnomalar →M17, translyatsiya →M32,
      reaksiyalar →M26, Stars →M27, live story →M12 (takror tushuntirish yoʻq)
- [x] **H1 qoidasi yozildi:** RTMP stream key — sir, hech qayerda koʻrsatilmaydi
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi

## Ochiq ishlar
1. Ilova interfeysi sozlamalari (kamera, mikrofon, shovqin bosish, qoʻngʻiroqlar tarixi) — E1.
2. Server sozlamalaridagi aniq sonlar (LIM-023, LIM-024, LIM-025).
3. Guruh qoʻngʻirogʻidagi ishtirokchilar soni chegarasi — manba topilmadi.
4. Konferensiya blokcheyn E2E tafsilotlari → M41/M45.
