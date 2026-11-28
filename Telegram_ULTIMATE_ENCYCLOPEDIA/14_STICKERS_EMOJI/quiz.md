# M14 — test (10 savol)

1. API hujjatlarida «sticker pack» va «sticker set» atamalari nima uchun farqlanadi?
2. Stiker va maxsus emoji oʻlchamlari qanday farq qiladi?
3. Animatsion stiker qaysi formatda boʻladi va u texnik jihatdan nima?
4. Animatsion va video stikerlar uchun maksimal davomiylik qancha?
5. Video stiker qaysi kodek va konteynerda boʻlishi kerak, va qaysi versiyadan beri qoʻllab-quvvatlanadi?
6. Maxsus emojini kim yarata oladi va kim ishlata oladi?
7. `/adaptive` buyrugʻi nima qiladi?
8. Yangi toʻplam oʻrnatganda eski toʻplamlarga nima boʻlishi mumkin?
9. Qaysi holatda stiker toʻplami roʻyxat boshiga koʻchadi, qaysi holatda koʻchmaydi?
10. Yangi shaxsiy chat ochilganda salomlashuv stikeri oʻrniga nima koʻrsatilishi mumkin?

---

## Javoblar kaliti

1. Chunki API da toʻplam **«sticker set»** deb ataladi; «sticker pack» atamasi boshqa narsa uchun
   band. Hujjatni oʻqiyotganda bu chalkashlik keltirib chiqaradi. [M14-001]
2. **Stiker:** bir tomoni **aniq 512 piksel**, ikkinchisi 512 yoki kichikroq.
   **Maxsus emoji:** **aniq 100×100** piksel. [M14-002, M14-005]
3. **`.TGS`** formatida. Texnik jihatdan bu — **gzip bilan siqilgan bodymovin (Lottie) JSON**
   fayli; ilovalar uni `rlottie` kutubxonasi bilan chiqaradi. [M14-003]
4. **3 soniya** — ikkalasi uchun ham. [M14-003, M14-004]
5. **VP9** kodeki, **WebM** konteynerida; **Telegram 8.5** yoki undan yuqori versiya kerak. [M14-004]
6. **Yaratishni hamma** qila oladi, lekin maxsus toʻplamlarni qoʻshib **ishlatish — Premium**
   imkoniyati. Ayrim emojilar «bepul» deb belgilangan boʻlishi mumkin. [M14-005]
7. Emoji toʻplami yaratilayotganda berilsa, emoji **rangi muhitga moslashadi**: emoji status va
   mavzu belgisi sifatida mavzuning urgʻu rangiga, xabar ichida matn rangiga. [M14-006]
8. Eski, **ishlatilmayotgan** toʻplamlar avtomatik ravishda **arxivga** koʻchirilishi mumkin —
   ular oʻchmaydi, alohida roʻyxatda qoladi. [M14-008]
9. Stiker **panelidagi toʻplamdan qoʻlda** tanlab yuborilsa — toʻplam boshiga koʻchadi;
   «yaqinda ishlatilganlar» yoki «takliflar» boʻlimidan yuborilsa — koʻchmaydi. [M14-010]
10. Agar foydalanuvchida **Telegram Business tanishtiruvi** sozlangan boʻlsa, salomlashuv
    stikeri oʻrniga **oʻsha tanishtiruv** koʻrsatilishi kerak. [M14-014, M11-007]

**Baholash:** 9–10 — ilgʻor · 6–8 — oʻrta · 0–5 — `guide.md` ni qaytadan oʻqing.
