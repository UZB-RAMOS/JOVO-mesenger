# M11 — test (10 savol)

Har bir savolga javob berib boʻlgach, pastdagi kalit bilan solishtiring.

1. Telegram Business funksiyalari qaysi obuna bilan bogʻliq deb koʻrsatilgan va bu yerda qanday ziddiyat bor?
2. Ish vaqti uchun koʻpi bilan nechta vaqt oraligʻi berilishi mumkin?
3. «Hozir ochiq» holatini kim hisoblaydi — ilovami yoki server?
4. Biznes manzilining matnli qismi uchun uzunlik chegarasi qancha va u majburiymi?
5. Agar manzilga xarita nuqtasi qoʻshilsa, maxfiylik nuqtai nazaridan nima oʻzgaradi?
6. Tez javoblar qayerda ishlaydi: shaxsiy chatdami, guruhdami, ikkalasidami?
7. Salomlashuv xabari kimga yuboriladi?
8. Yoʻqlik xabari qaysi funksiya bilan bevosita bogʻlanadi va nega uni avval sozlash kerak?
9. Biznes chat havolasidagi tayyor matn qayerda saqlanadi va bundan qanday amaliy foyda bor?
10. Ulangan botlar uchun Premium shartmi? Bu funksiyaning asosiy xavfi nima?

---

## Javoblar kaliti

1. **Ziddiyat bor.** `core.telegram.org/api/business` Business funksiyalari Premium obunachilarga
   bepul va Business Premium ichida deydi; `telegram.org/tos/business` esa Business ni **alohida
   obuna** (oylik/yillik takroriy toʻlov) deb tasvirlaydi. Shuning uchun biz qat’iy da’vo
   qilmaymiz va `NOT VERIFIED` deb belgilaymiz. [M11-014]
2. **28 ta** oraliq (LIM-015). [M11-002]
3. **Server.** `open_now` maydonini faqat server toʻldiradi; mijoz uni yubormaydi. [M11-002]
4. **96 UTF-8 belgi**, va manzilni oʻrnatishda matnli qism **majburiy** (xarita nuqtasi ixtiyoriy)
   (LIM-016). [M11-003]
5. Joylashuv «yaqin atrofdagi foydalanuvchilar» funksiyasi orqali ham koʻrsatiladi — ya’ni manzil
   ommaviy boʻladi. Shu sababli uy manzili kiritilmaydi. [M11-003]
6. **Faqat shaxsiy chatlarda**, va ularni faqat foydalanuvchilar yuboradi. [M11-004]
7. Sizga **birinchi marta** shaxsiy yozgan foydalanuvchilarga yoki ma’lum faolsizlik davridan
   keyin yozganlarga. [M11-005]
8. **Ish vaqti** bilan: davr sifatida ish soatlaridan tashqari vaqt ishlatiladi, shuning uchun
   ish vaqti notoʻgʻri boʻlsa, yoʻqlik xabari notoʻgʻri vaqtda ketadi. [M11-006, M11-002]
9. Matn **serverda** saqlanadi, havola manzilining ichida emas. Shuning uchun odatdagi xabar
   uzunligidan boshqa qoʻshimcha chegara yoʻq va uzun tayyor matn ishlatish mumkin. [M11-008]
10. **Premium shart emas** — ulangan botlar Premiumsiz foydalanuvchilarga ham mavjud. Asosiy xavf:
    bot shaxsiy yozishmalarni koʻradi va **sizning nomingizdan** javob yozadi, shuning uchun faqat
    ishonchli bot ulanadi; bot tokeni hech qayerda koʻrsatilmaydi. [M11-009]

**Baholash:** 9–10 — ilgʻor · 6–8 — oʻrta · 0–5 — `guide.md` ni qaytadan oʻqing.
