# M32 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-27 · **Partiya:** B7 (2/5)

- [x] Har seed uchun karta yoki qayd — **9/9 seed qoplandi**
  - [x] Kanal/guruhdagi live streamlar → M32-001, M32-016
  - [x] Rejalashtirilgan streamlar → M32-002, M32-003, M32-004
  - [x] **Yozib olish** → M32-005, M32-006 (uy kartasi)
  - [x] Ekran ulashish → **M13-008** (stub, takrorlanmadi)
  - [x] RTMP † → M32-019 (kalit va `revoke`); mexanika **M13-013**
  - [x] **Modaratsiya va Q&A** → M32-010, M32-011, M32-012, M32-013
  - [x] Ishtirokchi/koʻruvchi limitlari → M32-016, M32-017
  - [x] **Tadbir ish oqimlari** → M32-020 (10 qadam)
  - [x] Live storylar † → M32-023 (stub, uy moduli **M12**)
- [x] **Takrorlanish tekshiruvi (§10):** modul sarlavhasida M13 bilan chegara
      **jadval** bilan yozildi; M13 ning 6 kartasiga stub berildi, mazmuni
      koʻchirilmadi
- [x] Platforma matritsasi: **krossplatforma da’vo yoʻq** — modul API
      darajasida; UI yoʻllari berilmadi, shuning uchun ustunlar koʻchirilmadi
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat `NOT VERIFIED`**
      ichida (9 ta joy, `references.md` da jadval bilan sanalgan)
- [ ] Skrinshotlar — **yoʻq**, sababi `references.md` da (T2/H7/H1/H13).
      **Alohida ogohlantirish:** RTMP oynasini skrinshotga olish **taqiqlanadi**
      (kalit oshkor boʻladi — §9.4)
- [x] Limitlar registrda: **LIM-132 … LIM-149** (18 yozuv)
- [x] Mavjud limitlar **boyitildi**: LIM-023 (128), LIM-024 (10),
      LIM-025 (35 000) — `value` oʻzgartirilmadi (O-10 naqshi)
- [x] Manbalar: **yangi SRC yoʻq**; SRC-026 **toʻliq qayta oʻqildi** (VR-053)
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar: **4 ta** (3 bosqich + ixtiyoriy RTMP xavfsizligi mashqi),
      har birida kutilgan natija va tekshirish usuli; **yolgʻiz** bajariladi
- [x] Quiz: **10 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: qayta oʻqish sababi, boyitilgan registr,
      tasdiqlangan roʻyxat, **9 bandli NOT VERIFIED jadvali**, oʻqilmagan havolalar
- [ ] QA Q1–Q12 — modul oxirida yuritiladi
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

## Bu modulning xususiyati

**Yangi manba yoʻq, lekin eng koʻp yangi fakt.** M32 ning deyarli butun
mazmuni **bitta** sahifadan (SRC-026) chiqdi — lekin uning **oldin
oʻqilmagan** qismidan. Birinchi oʻqishda vosita sahifaning yarmini
**qisqartma** sifatida bergan va qisqartma «yozib olish hujjatlanmagan»
degan **yolgʻon manfiy** natija bergan edi (VR-053).

**Metodologiya oqibati:** katta sahifalar `offset` bilan **qismlab** oʻqiladi
va «hujjatlanmagan» xulosasi **faqat** soʻzma-soʻz matndan chiqariladi.

**Eng muhim amaliy topilma:** taklif havolasining `can_self_unmute` flagi —
mehmonni **admin qilmasdan** notiq qilish imkoni (M32-008).

**Eng muhim ogohlantirish:** **Q&A kerak boʻlsa RTMP ishlatilmaydi** —
RTMP qoʻl koʻtarishni butunlay oʻchiradi (M32-010).

## Krossmodul ulanishlar
M13 (qoʻngʻiroq mexanikasi — 6 stub) · M12 (live story) · M03 (Saqlangan
xabarlar, pin) · M05 (admin huquqlari, taklif havolalari) · M06 (kanal) ·
M09 (yozuv hajmi) · M17 (xizmat bildirishnomasi) · M23 (ish oqimlari) ·
M24 (qayta ulanish xatolari) · M27 (pullik izohlar) · M41/M44 (`tgcalls`
manba kodi — E3 nomzodi) · M45 (kalit oshkor boʻlishi) · M46 (statistika).
