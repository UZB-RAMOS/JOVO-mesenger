# M22 — test (10 savol)

1. Telegramda qulaylik (accessibility) boʻyicha rasmiy markazlashgan hujjat bormi?
2. Ovozli xabar transkripsiyasi qanday bosqichlardan iborat?
3. Transkripsiya natijasini baholash mumkinmi va nega bu kerak?
4. Transkripsiya faqat Premium foydalanuvchilar uchunmi?
5. Premiumsiz hisobda qanday ikki chegara bor?
6. Video xabarlar transkripsiyasi haqida nima ma’lum?
7. Transkripsiya kvotasini yana qanday yoʻl bilan kengaytirish mumkin?
8. Telegram Desktopda matn oʻlchamini qanday boshqarasiz?
9. Desktopda nechta klaviatura qisqartmasi roʻyxatga olingan va ular qayerda saqlanadi?
10. Real vaqtda chat tarjimasi kimga ochiq?

---

## Javoblar kaliti

1. **Yoʻq.** `telegram.org/accessibility` alohida sahifa emas — umumiy sahifaga
   yoʻnaltiradi. Shuning uchun bu modulning bir qismi `NOT VERIFIED`. [M22-001]
2. Soʻrov yuboriladi → javob **«tayyorlanmoqda»** holatida kelishi mumkin → matn
   **yangilanishlar** bilan toʻldiriladi (bir xil `transcription_id` bilan). [M22-002]
3. **Ha** — natijani «yaxshi» yoki «yomon» deb baholash mumkin; bu tizim sifatini
   yaxshilashga xizmat qiladi. [M22-002]
4. **Yoʻq.** Premiumsiz foydalanuvchilarda ham bor, lekin **haftalik kvota** bilan.
   Premiumda cheksiz. [M22-003]
5. (a) **haftasiga** oʻgirish mumkin boʻlgan xabarlar **soni**;
   (b) har bir xabarning **maksimal davomiyligi**. Ikkalasi ham server sozlamasida. [M22-003, LIM-054, LIM-055]
6. `faq_premium` roʻyxatida **«Voice-to-Text for Video Messages»** alohida qator sifatida
   bor; tafsilotlari hujjatda ochilmagan (`NOT VERIFIED`). [M22-004]
7. **Guruh boostlari** orqali: yuqori darajalarda **«Unlimited Voice-to-Text Conversion»**
   koʻrsatilgan. [M22-005] →M31
8. Alohida «font size» sozlamasi **yoʻq**; oʻrniga **`Default interface scale`**
   (butun interfeys) va **`Font family`** (shrift oilasi) bor. [M22-006]
9. **59 ta** — ular `ASSETS/shortcuts.csv` registrida saqlanadi (M19-006). [M22-007]
10. **Premium** foydalanuvchilarga. Tarjima qilingan matndagi uslub belgilari (qalin,
    kursiv, havola) ham faqat Premium uchun toʻgʻri joylashtiriladi. [M22-012] →M33

**Baholash:** 9–10 — ilgʻor · 6–8 — oʻrta · 0–5 — `guide.md` ni qaytadan oʻqing.
