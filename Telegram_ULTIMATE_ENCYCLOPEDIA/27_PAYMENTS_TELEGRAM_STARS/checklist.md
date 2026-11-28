# M27 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-26 · **Partiya:** B6
**Doira:** Stars, toʻlov oqimi, pullik media va xabarlar, obunalar, qaytarimlar,
pul yechish; **hech qanday toʻlov bajarilmadi**

- [x] Kartalar M27-001 … M27-025 (25 ta); 20/20 seed qoplandi (`features.md` oxirida xarita)
- [x] **H13 qat’iy qoʻllandi:** Stars sotib olinmadi, toʻldirilmadi, sovgʻa qilinmadi,
      obuna ochilmadi, pul yechilmadi, hamyon ulanmadi, reklama toʻlovi qilinmadi
- [x] **H1:** 2SV paroli va vaqtinchalik toʻlov paroli soʻralmadi va koʻrsatilmadi;
      bu talab M27-009 va M27-012 kartalarida ochiq yozildi
- [x] Mashqlarda **pul sarflaydigan mashq yoʻq** — barchasi T0 yoki hujjat bilan ishlash
- [x] **Yangi manbalar:** SRC-071 … SRC-076 (6 ta) registrda
- [x] **Manfiy natija:** SRC-077 (`api/invoices`), SRC-078 (`api/stars-transactions`)
      soft-404 → **DO NOT CITE** (M27-025)
- [x] **Yangi limitlar:** LIM-075 … LIM-087 (13 ta: 6 aniq son + 7 server sozlamasi)
- [x] **Ikki manbadan tasdiqlangan fakt:** pullik xabarda **85%** (API formulasi +
      ToS soni) → LIM-076
- [x] **Eng muhim foydalanuvchi ogohlantirishlari karta sifatida yozildi:**
      xaridlar **yakuniy** (M27-019) · hisob oʻchirilsa balans **yoʻqoladi** (M27-019) ·
      Telegram Starsni **ushlab qolishi** mumkin (M27-020) · **mintaqaviy cheklov**
      (M27-002)
- [x] **Kam ma’lum topilmalar:** sotib olish kursi **≠** yechib olish kursi (M27-013) ·
      Star rating **tushishi** mumkin (M27-006) · obuna **faqat 30 kun** (M27-017) ·
      karta ma’lumoti Telegramda **saqlanmaydi** (M27-009) · forma **10 daqiqa** va
      takroriy bosish tranzaksiyani **takrorlamaydi** (M27-008)
- [x] Egalik xaritasi: sovgʻalar →M28, TON →M29, reklama →M30, giveaway →M31,
      pullik reaksiya →M26, Bot API toʻlovi →M07 (takror tushuntirish yoʻq)
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + pul kirish/chiqish jadvali +
      xato kodlari jadvali
- [x] Test: 12 savol + javoblar kaliti
- [x] `references.md`: 6 manba + 2 soft-404 + «bots/payments oʻqilmadi» qaydi +
      `NOT VERIFIED` roʻyxati
- [ ] Skrinshot — **yoʻq**: kuzatuv toʻlov oqimini ochishni talab qiladi (H13)
- [x] QA Q1–Q12: **FAIL=0 WARN=0 MANUAL=1 PASS=11** (`REPORTS/qa_2026-11-26_M27.csv`)
- [x] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilandi; FINAL/ qayta
      generatsiya qilindi
- [x] **VR-039 tuzatishi ishladi:** generator M27 ni roʻyxatda topmay **ogohlantirish**
      berdi va limitlarni umumiy nom bilan kartaga qoʻydi; keyin M27 kategoriya nomi
      qoʻshildi -> M25 da 28 karta
