# M29 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-26 · **Partiya:** B6
**Doira:** Telegramning TON bilan integratsiyasi; TON blokcheynining oʻzi **emas**

- [x] Kartalar M29-001 … M29-013 (13 ta); 13/13 seed qoplandi (`features.md` oxirida xarita)
- [x] **H13 qat’iy qoʻllandi:** hamyon ulanmadi, TON yuborilmadi/qabul qilinmadi,
      NFT import qilinmadi, hech narsa sotib olinmadi; mashqlarda ham bunday
      topshiriq **yoʻq**
- [x] **H1:** TON ga chiqarish va daromadni yechish 2SV parolini talab qilishi qayd
      etildi; parol soʻralmadi (M29-004, M29-005)
- [x] **Moliyaviy maslahat berilmadi:** narx prognozi, hamyon tanlash, ayirboshlash
      va soliq maslahati ataylab **yoʻq** (M29-012 jadval bilan tushuntiradi)
- [x] **Doira ochiq belgilandi:** TON protokoli, hamyon ilovalari va birjalar
      Telegram hujjatlaridan tashqarida → yozilmadi
- [x] **Yangi manba:** SRC-087 (`api/config`) registrda
- [x] **Manba havoladan olindi (VR-044 qoidasi):** `api/config` manzili taxmin
      qilinmadi — u `api/stars` dagi havolalardan topildi
- [x] **Yangi limitlar:** LIM-098 … LIM-102 (5 ta, **standart qiymat** sifatida
      belgilangan)
- [x] **Mavjud limitlar yangilandi (qiymat almashtirilmadi, izoh qoʻshildi):**
      LIM-086 (sell 1410), LIM-087 (withdraw 1300), LIM-097 (900 promille)
- [x] **Metodologiya topilmasi (VR-046):** `api/config` **standart qiymatlar**
      obyektini beradi → loyihada uch daraja ajratildi (aniq son / standart qiymat /
      jonli qiymat); `references.md` da jadval bilan yozildi
- [x] **Uchinchi tasdiq:** kurs farqi endi uch manbadan — texnik (SRC-071), huquqiy
      (SRC-081), raqamli (SRC-087) → M29-009
- [x] **Eng muhim xavfsizlik fakti:** hosted sovgʻada egalik **TON hamyonida**
      qoladi — profil yoki skrinshot **egalikni isbotlamaydi** (M29-006, M29-013)
- [x] Egalik xaritasi: Stars va toʻlov →M27, sovgʻalar →M28, reklama →M30,
      username →M01, API tiplari →M41, tahdid modeli →M45 (takror tushuntirish yoʻq)
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + «Nima YOʻQ»
- [x] Mashqlar: 7 ta, barchasi **T0** yoki hujjat bilan ishlash (bittasi 2SV yoqish
      tavsiyasi — **T2**, foydalanuvchi oʻzi bajaradi)
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md`: yangi manba + 5 qayta ishlatilgan + **standart qiymatlar
      qatlami** jadvali + `NOT VERIFIED` roʻyxati (6 band)
- [ ] Skrinshot — **yoʻq**: kuzatuv hamyon yoki TON balansini talab qiladi (H13)
- [x] QA Q1–Q12: **FAIL=0 WARN=0 MANUAL=1 PASS=11** (`REPORTS/qa_2026-11-26_M29.csv`)
- [x] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilandi; FINAL/ qayta
      generatsiya qilindi; M25 ga **M29 kategoriyasi** qoʻshildi (30 karta, 102 limit)
- [x] **Yangi ochiq ish O-10** qayd etildi (`REPORTS/open_questions.md`): registrdagi
      barcha config kalitlarini `api/config` standartlari bilan toʻldirish
