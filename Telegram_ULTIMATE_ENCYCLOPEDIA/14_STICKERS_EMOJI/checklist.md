# M14 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-25 · **E1:** faqat ilova versiyasi

- [x] Har bir seed uchun karta yoki qayd bor (14/14 + 5 ta qoʻshimcha topilma):
      Static → M14-002 · Animated → M14-003 · Video → M14-004 · Custom Sticker Packs → M14-001 + M14-007 ·
      Emoji Packs / Custom Emoji / Premium Emoji → M14-005 · GIF Search → M14-016 (`NOT VERIFIED`) ·
      Sticker Search → M14-011 · Sticker Management → M14-008 + M14-010 · Favorites → M14-009 ·
      Sticker Creation → M14-007 · Emoji Reactions → →M26 · Emoji Status → →M01.
      **Qoʻshimcha:** adaptiv emoji, emoji kalit soʻzlari, takliflar, maxsus roʻyxatlar,
      biriktirilgan va mask stikerlar.
- [x] Platforma matritsasi kartalarda; holatlar koʻchirilmagan
- [x] Dalil teglari bor; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [x] **Manfiy natija qayd etildi:** `api/animated-stickers` soft-404 (SRC-030, iqtibos qilinmaydi)
- [ ] Skrinshotlar — **yoʻq**: stiker panelida shaxsiy toʻplamlar koʻrinadi (H7)
- [x] Limitlar `limits.csv` da: LIM-029 … LIM-037
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar (3 daraja), hammasi foydalanuvchi uchun yozilgan (H14); toʻlov yoʻq (H13)
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-027/028/029 2026-11-25 da tekshirildi (HTTP 200)
- [x] Egalik xaritasi: reaksiyalar →M26, emoji status →M01, saqlangan GIF limiti →M09,
      biznes tanishtiruvi →M11, media muharriri →M37 (takror tushuntirish yoʻq)
- [x] Krossmodul bogʻlanish topildi: salomlashuv stikeri ↔ **M11-007** (biznes tanishtiruvi ustun)
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi

## Ochiq ishlar
1. GIF qidiruvi uchun manba topish (TG/faq yoki E1).
2. Sevimlilar/yaqinda ishlatilganlar aniq sonlari (LIM-035, LIM-036).
3. Bitta toʻplamdagi maksimal stiker soni — manba topilmadi.
4. Ilova ichidagi muharrir qaysi versiyadan boshlab mavjud.
