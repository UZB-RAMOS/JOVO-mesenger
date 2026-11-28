# M36 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-27 · **Partiya:** B8 (1/5)

- [x] Har seed uchun karta yoki qayd — **10/10 seed qoplandi**
  - [x] Joylashuv ulashish → M36-001, M36-003
  - [x] Jonli joylashuv (muddat, toʻxtatish, maxfiylik) → M36-001…M36-008
  - [x] Venue † → **M36-010** (sxemada bor, **maqolasi yoʻq**)
  - [x] «Yaqin atrofdagilar» † (**mavjudligi tekshirildi**) → **M36-011**
  - [x] Biznes joylashuvi → **M11** (stub, M36-023)
  - [x] Mini App joylashuvi → **M08/M43** (stub, M36-023)
  - [x] Kontakt ulashish → M36-013, M36-017 · xabar turi **M03-018**
  - [x] vCard † → **M36-021** (manfiy natija)
  - [x] Kontakt import/sync mexanikasi → M36-013…M36-020
  - [x] Kontakt maxfiyligi → **M02** (stub) · mexanikasi M36-015, M36-016
  - [x] Kontakt eslatmalari † → **M36-018** (API da bor, FAQ da yoʻq)
- [x] **VR-056 oldindan tekshiruvi:** `module=M36` → **0**,
      `used_in_modules` da M36 → **0**. **SRC-032 allaqachon registrda**
      edi (M15/M01/M02 uchun) → **qayta ishlatilgan** sifatida yozildi,
      takroriy SRC **yaratilmadi**
- [x] **VR-061 qoidasi — UCH QATLAM oʻqildi** va bu modulning asosiy
      hissasi: FAQ **muddatlarni** berdi, API **mexanikani**, sxema
      **maqolasiz obyektlarni**. Har qatlamning nima **bermaganini**
      `references.md` jadvali koʻrsatadi
- [x] **Takrorlanish tekshiruvi (§10):** sarlavhada chegara jadvali;
      **toʻqqiz** stub berildi (M02, M03, M07, M08, M11, M12, M15, M26,
      M39) — mazmun koʻchirilmadi
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat
      `NOT VERIFIED`** ichida (**10** band, M36-022 da jadval bilan)
- [x] **VR-059 qoidasi:** har «topilmadi» xulosasi **qidirilgan
      atamalar** bilan yozildi (jami **5** manfiy natija)
- [x] **VR-053 qoidasi:** har sahifa uchun hajm va oʻqilgan oraliq qayd
      etildi. **Qisqartma yana xato berdi** — sxemada `updatePeerLocated`
      ni «yoʻq» dedi, u **bor** edi (shu naqsh **toʻrtinchi marta**)
- [x] Limitlar registrda: **LIM-190 … LIM-198** (9 yozuv)
- [x] Manbalar: **SRC-112** (1 yangi, **havoladan** — VR-044);
      SRC-032, SRC-096, SRC-004 **qayta ishlatildi**
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar: **4 ta** — hammasi **Saqlangan xabarlarda** yoki
      **faqat oʻqish** rejimida; **3-mashq uch qatlamni solishtirishni**
      oʻrgatadi, **4-mashq** M36-011 ni **yopishi mumkin**
- [x] Quiz: **10 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: VR-056 tekshiruvi · **uch qatlam
      jadvali** · tasdiqlangan roʻyxat · 10 bandli NOT VERIFIED
      (**qidirilgan atamalar bilan**) · ikki uch-qatlamli xulosa ·
      oʻqilmagan havolalar
- [ ] Skrinshotlar — **yoʻq**: joylashuv ulashish **T2**, kontaktlar
      roʻyxatida **boshqa odamlarning ismlari** (H7). Mashqlar
      **skrinshotsiz** yozildi
- [ ] QA Q1–Q12 — modul oxirida
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

## Bu modulning xususiyati

**VR-061 qoidasining birinchi toʻliq qoʻllanishi — va u darhol natija
berdi.** Agar faqat API qatlami oʻqilganda edi, **jonli joylashuvning
muddatlari** (15 daqiqa / 1 soat / 8 soat) **butunlay yoʻqolardi** —
API `period` uchun **hech qanday son bermaydi**. Agar faqat FAQ
oʻqilganda edi, **venue** va **«yaqin atrofdagilar»** koʻrinmasdi.

**Eng muhim tuzatuvchi topilma:** «Telegramda jonli joylashuv maksimal
**8 soat**» degan keng tarqalgan da’vo **notoʻliq** — bu **interfeys**
varianti, **API chegarasi emas**, va toʻrtinchi variant
(«toʻxtatguncha») umuman chegara qoʻymaydi (M36-002).

**Eng muhim amaliy tuzoq:** Telegramda kontaktni oʻchirish **yetarli
emas** — telefon kitobidan ham oʻchirmasa, «Telegram **stays in sync**
and will **add the contact back**» (M36-020).

**Ikki uch-qatlamli xulosa:** venue **ishlaydi** lekin `provider`
qiymatlari **hech qayerda**; «yaqin atrofdagilar» **e’lon qilingan**
lekin **tushuntirilmagan** va **eslatilmagan** → amaldagi holat
`NOT VERIFIED`, va bu **halol** javob.

## Krossmodul ulanishlar
M03-018 (joylashuv/kontakt xabar turi) · M02 (raqam maxfiyligi,
`inputPrivacyKeyAddedByPhone`) · M01-E (kontaktlar boʻlimi) ·
M11 (biznes joylashuvi) · M08-013 / M43 (Mini App joylashuvi) ·
M12 (story joy tegi, `mediaAreaVenue`) · M07 / M26 (inline venue,
`keyboardButtonRequestGeoLocation`) · M15 (`inputMessagesFilterGeo`,
kontakt qidirish) · M17 (`GEO_LIVE_PENDING`) · M39 (takeout —
`contacts.getSaved`) · M45 (joylashuv oshkor boʻlishi) ·
M06 (geo-kanallar).
