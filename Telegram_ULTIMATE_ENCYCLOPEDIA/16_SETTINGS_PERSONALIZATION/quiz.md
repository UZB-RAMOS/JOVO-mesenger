# M16 — test (10 savol)

1. Telegram Desktop 7.4.6 da sozlamalarning asosiy boʻlimlari qaysilar?
2. Desktopda nechta asosiy mavzu bor va ular qanday nomlanadi?
3. «System accent color» nima qiladi?
4. Mavzu havolasi (deep link) nima beradi va uning cheklovi nima?
5. Kolleksion sovgʻaga asoslangan chat mavzusining asosiy cheklovi nima?
6. Fon (wallpaper) ning uchta turi qanday va blur qanday qoʻllanadi?
7. Naqsh (pattern) intensivligi qaysi oraliqda boʻladi?
8. Desktopda shrift kattaligi (font size) qanday boshqariladi?
9. «Save Power on Low Battery» nima qiladi?
10. Ekran ulashishdan oldin qaysi sozlamani oʻchirish ma’qul va nega?

---

## Javoblar kaliti

1. My Account · Notifications and Sounds · Privacy and Security · **Chat Settings** ·
   Chat Folders · **Advanced** · Speakers and Camera · **Battery and Animations** ·
   **Language** · **Default interface scale**. [M16-001, E1]
2. **Toʻrtta**: **Classic, Day, Tinted, Night**. [M16-002, E1]
3. Telegram urgʻu rangini **Windows tizimining** urgʻu rangidan oladi — qoʻlda tanlangan rang
   oʻrniga. [M16-003, E1]
4. Mavzuni boshqalarga ulashish imkonini beradi va muallif mavzuni yangilasa, uni oʻrnatgan
   hamma yangilanishni oladi. **Cheklov:** mavzu fayli formati ilovaning mavzu dvigateliga
   bogʻliq — Desktop mavzusi boshqa platformada ishlamasligi mumkin. [M16-004]
5. U **bir vaqtda faqat bitta chatda** ishlatiladi: yangi chatga qoʻyilsa, eskisidan avtomatik
   olib tashlanadi. [M16-005]
6. **Rasm**, **naqsh** va **toʻldirish** (faqat rang). Blur uchun rasm **450×450** kvadratga
   kichraytirilib, **radiusi 12** boʻlgan box-blur qoʻllanadi. [M16-006, LIM-041]
7. **−100 dan +100 gacha.** [M16-006, LIM-042]
8. Desktopda alohida «font size» sozlamasi **topilmadi** (`NOT VERIFIED`); oʻrniga
   **Default interface scale** (interfeys masshtabi) ishlatiladi. Shrift **oilasi** esa
   `Chat Settings › Font family` da. [M16-008, M16-002]
9. Noutbuk quvvat tejash rejimiga oʻtganda **barcha animatsiyalarni avtomatik oʻchiradi**
   (ilovaning oʻz izohi). [M16-011, E1]
10. `Advanced › Window title bar › **Show chat name**` — aks holda suhbatdosh nomi oyna
    sarlavhasida va ekran yozuvida koʻrinib qoladi. [M16-013, M13-008]

**Baholash:** 9–10 — ilgʻor · 6–8 — oʻrta · 0–5 — `guide.md` ni qaytadan oʻqing.
