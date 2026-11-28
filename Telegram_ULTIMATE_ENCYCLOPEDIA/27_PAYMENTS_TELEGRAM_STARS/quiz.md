# M27 — test (12 savol)

1. Shaxsiy balansdagi Starsni yechib olish mumkinmi? Kanal balansidan-chi?
2. `stars_purchase_blocked` nima qiladi va u foydalanuvchi uchun nimani bildiradi?
3. ToS ga koʻra Stars xaridlari qaytariladimi?
4. Hisobni oʻchirsangiz Stars balansi nima boʻladi?
5. Pullik xabar yuborganda qabul qiluvchi necha foiz oladi?
6. Pullik xabar sozlamasini yoqish uchun nima kerak?
7. Pullik xabar uchun **kim** toʻlamaydi? Kamida toʻrttasini aytib bering.
8. Kanal obunasi uchun qanday davrlar ruxsat etilgan?
9. Stars toʻlov formasi qancha vaqt amal qiladi va muddati oʻtsa qanday xato chiqadi?
10. Bot pre-checkout soʻroviga qancha vaqt ichida javob berishi kerak?
11. Toʻliq karta ma’lumoti qayerda saqlanadi?
12. Star rating ni nima **tushiradi**?

---

## Javoblar kaliti

1. **Shaxsiy** balansdan — **yoʻq**: ToS Starsni sotish, yechib olish yoki
   oʻtkazishni **taqiqlaydi**. **Kanal/bot** balansidan — **ha**, lekin faqat
   **egasi**, 2SV paroli bilan, Fragment orqali **TON hamyoniga**.
   [M27-001, M27-012 · SRC-076, SRC-071]
2. Bu konfiguratsiya qiymati `true` boʻlsa, mijoz Stars qoʻllab-quvvatlashini
   **oʻchirishi kerak** — **mintaqaviy cheklov**. Foydalanuvchi uchun bu «Stars
   boʻlimi yoʻq» degani va bu **nosozlik emas**. [M27-002 · SRC-071]
3. **Yoʻq.** Barcha sotuvlar **yakuniy**; Telegram keraksiz yoki **tasodifiy**
   xaridlar uchun qaytarim bermaydi. Faqat bot/mini ilova **oʻzi** yetkazmagan
   xaridni qaytarishi mumkin. [M27-019, M27-018 · SRC-076]
4. Balans **yoʻqolgan** (forfeit) hisoblanadi. [M27-019 · SRC-076]
5. **85%**. ToS 6.5 aniq sonni beradi; API esa shu qiymatni
   `stars_paid_message_commission_permille / 1000` formulasi bilan ifodalaydi.
   Ya’ni komissiya **15%**. [M27-016 · LIM-076]
6. Shaxsiy chatlar uchun: `stars_paid_messages_available` `true` boʻlishi **va**
   foydalanuvchida **Premium** obunasi boʻlishi. [M27-016 · SRC-074]
7. Kontaktlar · siz **birinchi yozgan** odamlar · maxfiylik roʻyxatida **istisno**
   qilinganlar · chatdagi xabaringiz orqali bogʻlanganlar · superguruhda
   **adminlar**. [M27-016 · SRC-074]
8. **Faqat bittasi:** `30*24*60*60` = **2 592 000 soniya** (30 kun). Boshqa davr
   hozircha ruxsat etilmagan. [M27-017 · LIM-075]
9. **10 daqiqa**; keyin **`400 FORM_EXPIRED`** qaytadi va forma **qaytadan**
   yasalishi kerak. [M27-008 · LIM-077]
10. **10 soniya** ichida; aks holda tranzaksiya **bekor qilinadi**.
    [M27-011 · LIM-078]
11. **Telegram serverlarida saqlanmaydi.** Faqat provayder bergan `id` va
    senzuralangan sarlavha boʻladi; foydalanuvchi toʻliq ma’lumotni **olib ham
    boʻlmaydi**. Saqlangan usuldan foydalanish **2SV** talab qiladi.
    [M27-009 · SRC-072]
12. Xaridlarni **qaytarib olish** (refund) va **sovgʻalarni Starsga aylantirish**.
    `level` va `rating` **manfiy** ham boʻlishi mumkin. [M27-006 · SRC-071]
