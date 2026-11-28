# M25 — modul checklisti

**Holat:** DONE (generatsiya moduli) · **Sana:** 2026-11-26
**Doira:** section 15 — chegaralar registri; `features.md` **generatsiya qilinadi**

- [x] **Generator yozildi:** `_SYSTEM/tools/generate_limits_module.ps1` (UTF-8 BOM bilan)
- [x] `features.md` **toʻliq generatsiya qilindi**: 62 limit → **26 karta**
      (M25-001 … M25-026), 20 kategoriya + statistika + server sozlamalari +
      rejaga bogʻliq + E1 + E6 + yangilash tartibi
- [x] Qoʻlda fakt **yozilmadi**; faylda «qoʻlda tahrirlamang» ogohlantirishi bor
- [x] H9: generator eski `features.md` ni `_ARCHIVE/m25_features_*.md` ga nusxalaydi
- [x] Registr yaxlitligi: barcha 62 yozuvda 12 maydon toʻliq; `src_id` lar
      `sources.csv` da (QA **Q4** tasdiqlaydi)
- [x] **Uch qiymat turi** ajratildi: aniq son (45), server sozlamasi (17),
      diapazon/tavsif
- [x] **Chalkashlik ushlandi:** LIM-003 — kanal **obunachilari** chegarasi emas, egasi
      **qoʻlda taklif** qiladigan son (quiz 5-savol)
- [x] E6 yozuvi (LIM-026) alohida kartada va «joriy xatti-harakat uchun asos emas»
      izohi bilan
- [x] E1 yozuvlari (LIM-046, 049, 050) alohida kartada; **faqat Windows** ekani qayd etildi
- [x] Darslik: uch qiymat turi, eng koʻp soʻraladigan chegaralar jadvali, server
      sozlamalari bilan ishlash, sigʻim ↔ tezlik farqi
- [x] Mashqlar: 6 ta, ulardan **toʻrttasi** registrdagi `NOT VERIFIED` sonlarni
      toʻldirishga qaratilgan (LIM-012, LIM-017, LIM-018, LIM-054, LIM-055)
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md`: 26 manba → limit xaritasi, «nega limitlar sahifasi yoʻq»,
      `NOT VERIFIED` roʻyxati
- [x] H6: chegaralarni chetlab oʻtish koʻrsatmasi **yoʻq**
- [ ] Skrinshot — **yoʻq**: bu modulda yangi ekran koʻrilmadi
- [x] QA Q1–Q12: **FAIL=0 WARN=0 MANUAL=1 PASS=11** (`REPORTS/qa_2026-11-26_B5.csv`)
- [x] **Q3 generatorda tuzatildi (VR-036):** jadvalning «Dalil» ustuni endi haqiqiy
      teg beradi — `[E2 · SRC-031]` koʻrinishida (markdown jadvalda `|` ishlatilmaydi,
      shuning uchun `·` ajratgichi); 66 teg
- [x] **B5 red-team:** 14 PASS / 0 FAIL + metodologiya tuzatishi (VR-035)
- [x] **B5 checkpoint:** `REPORTS/checkpoint_B5.md`
- [x] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilandi; FINAL/ qayta
      generatsiya qilindi (25 hujjat; yigʻma ensiklopediya 519 KB)
