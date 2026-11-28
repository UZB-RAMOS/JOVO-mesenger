# M20 — test (10 savol)

1. Telegramning nechta rasmiy veb-mijozi bor va ular qayerda joylashgan?
2. Web A qanday paydo boʻlgan?
3. Web A qaysi freymvork va qaysi MTProto kutubxonasidan foydalanadi?
4. Web K nimaga asoslangan?
5. Ikkala veb-mijozning litsenziyasi qanday?
6. Brauzerda Telegramga kirish akkauntga qanday ta’sir qiladi?
7. Nega QR kodni hech kimga koʻrsatmaslik kerak?
8. Umumiy kompyuterda ishni tugatganda yorliqni yopish yetarlimi?
9. Web A ni oʻzingizda ishga tushirish uchun nima kerak va u nega sir?
10. Brauzer mosligi boʻyicha rasmiy roʻyxat bormi?

---

## Javoblar kaliti

1. **Ikkita**: **Web A** — `web.telegram.org/a`, **Web K** — `web.telegram.org/k`.
   Ular alohida loyihalar va funksiyalari bir xil emas. [M20-001]
2. U Telegramning **yengil mijoz tanlovida birinchi oʻrinni** egallagan va shundan keyin
   rasmiy mijoz sifatida taqdim etilgan. [M20-002]
3. Oʻzining **Teact** freymvorki (React paradigmasini qayta amalga oshiradi) va MTProto
   uchun **GramJS** ning maxsus versiyasi. [M20-002]
4. **Webogram** asosida — tuzatilgan va yaxshilangan. [M20-003]
5. Ikkalasi ham **GPL v3**. [M20-004]
6. Akkauntga **yangi faol seans** qoʻshiladi — xuddi yangi qurilma kabi; uni boshqa
   qurilmadan tugatish mumkin. [M20-006]
7. Chunki QR kod — **kirish kaliti**. Uni skanerlagan odam sizning akkauntingizga
   oʻz brauzeridan kiradi. [M20-005]
8. **Yoʻq.** Yorliqni yopish seansni tugatmaydi — ilovadan **chiqish** kerak, soʻng boshqa
   qurilmadan seanslar roʻyxatini tekshirish lozim. [M20-007]
9. `my.telegram.org` dan olingan **`API ID` va `API hash`**. Ular sizning hisobingizga
   bogʻlangan shaxsiy sirlar: `.env` da saqlanadi, git ga qoʻshilmaydi, koʻrsatilmaydi. [M20-014]
10. **Yoʻq** — bu manbalarda rasmiy roʻyxat topilmadi. Texnik talablardan (WebAssembly,
    Web Workers) zamonaviy brauzer kerakligi **xulosa** qilinadi, lekin bu dalil emas. [M20-012]

**Baholash:** 9–10 — ilgʻor · 6–8 — oʻrta · 0–5 — `guide.md` ni qaytadan oʻqing.
