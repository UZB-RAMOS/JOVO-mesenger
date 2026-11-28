# M16 — SETTINGS & PERSONALIZATION

**Tekshirilgan:** **Telegram Desktop 7.4.6 x64 (Windows), 2026-11-25 — ilovada koʻrildi (E1)**
**Manbalar:** E1 · SRC-034, SRC-035, SRC-036 · **Kartalar:** `features.md` (M16-001 … M16-016)

Bu modulda loyihadagi **birinchi E1 dalillar** bor: sozlamalar sahifalari ilovada ochib koʻrildi.
Hech bir sozlama oʻzgartirilmadi.

---

## Boshlangʻich: koʻrinishni oʻzingizga moslash

1. **Mavzu tanlang.** `Settings › Chat Settings › Themes` — toʻrtta variant: **Classic, Day,
   Tinted, Night**. [E1]
2. **Urgʻu rangini tanlang.** Mavzular ostida 9 ta tayyor rang va maxsus rang tugmasi bor;
   xohlasangiz **«System accent color»** ni yoqib, Windows rangini olasiz. [E1]
3. **Tungi rejimni avtomatlashtiring.** `Auto-night mode` — kechqurun mavzu oʻzi almashadi. [E1]
4. **Fon qoʻying.** `Chat wallpaper` da galereyadan yoki oʻz faylingizdan tanlash mumkin. [E1]

**Maslahat:** katta monitorda **«Adaptive layout for wide screens»** belgisini sinab koʻring —
maket keng ekranga moslashadi. [E1]

## Oʻrta: ish qulayligi

1. **Yuborish usuli.** `Chat Settings › Messages` da **Send with Enter** yoki **Ctrl+Enter**.
   Uzun xabar yozadiganlar uchun `Ctrl+Enter` xavfsizroq. [E1]
2. **Ikki marta bosish** nima qilsin: javob yozsinmi yoki reaksiya yuborsinmi — oʻzingiz
   tanlaysiz. [E1]
3. **Stiker va emoji xulqi.** Katta emoji, avtomatik almashtirish, emoji boʻyicha stiker
   taklifi, animatsiyani takrorlash — hammasi shu yerda yoqiladi/oʻchiriladi. [E1]
4. **Chat list quick action** — chat roʻyxatida oʻrta tugma bosilganda yoki chapga surilganda
   nima boʻlishini belgilaydi. [E1]

## Ilgʻor: tizim, unumdorlik va quvvat

1. **Tray va avtoishga tushirish.** `Advanced › System integration`: tray ikonkasi, vazifalar
   paneli ikonkasi, bir rangli ikonka, **tizim bilan ishga tushirish**, oxirgi oynalarni
   tiklash va «Send to» menyusiga qoʻshish. [E1 · IMG-0001]
2. **Quvvat tejash.** `Battery and Animations` oynasida besh guruh animatsiya alohida
   boshqariladi, hamda **batareya kam boʻlganda animatsiyalarni avtomatik oʻchirish** bor. [E1]
3. **Unumdorlik muammolari.** Video sekin yoki interfeys notoʻgʻri chizilsa, **apparat
   dekodlash** va **ANGLE grafika backendi** birinchi tekshiriladigan ikki sozlama. [E1]
4. **Yangilanishlar.** `Advanced › Version and updates` da avtomatik yangilanish, joriy versiya
   va beta versiyalarni oʻrnatish kaliti bor. [E1]

---

## Mavzular va fonlar qanday ishlaydi (texnik qism)

**Mavzu havolasi.** Maxsus mavzu serverga yuklanadi va **chuqur havola** bilan ulashiladi;
muallif mavzuni yangilasa, uni oʻrnatganlarning hammasi yangilanishni oladi. Mavzu fayli
formati **ilovaning mavzu dvigateliga** bogʻliq — Desktop mavzusi mobil ilovada ishlamasligi
mumkin. [E2|SRC-034]

**Chat mavzusi** — bitta suhbat uchun. Kolleksion sovgʻaga asoslangan mavzu **bir vaqtda faqat
bitta chatda** boʻladi: yangi chatga qoʻysangiz, eskisidan olib tashlanadi. [E2|SRC-034]

**Fon turlari uchta:** rasm, naqsh va toʻldirish. Aniq qoidalar: blur uchun rasm **450×450**
ga kichraytirilib **radius 12** bilan xiralashtiriladi; naqsh intensivligi **−100…+100**;
naqsh tasviri shaffof boʻlib, faqat naqshning oʻzi qora tusda boʻladi. [E2|SRC-036·LIM-041·LIM-042]

**Ranglar** palitra **ID** si bilan ishlaydi (RGB emas) va ikki xil boʻladi: xabar urgʻusi
hamda profil sahifasi uchun. Palitra bilan birga **maxsus emoji** tanlanib, u fon naqshiga
aylanadi. [E2|SRC-035]

## Keng tarqalgan xatolar va professional maslahatlar

- **Xato:** Desktopda «font size» sozlamasini qidirish. Topilmadi — oʻrniga **interfeys
  masshtabi** ishlatiladi (M16-008). Agar sizda boshqacha boʻlsa, bu `NOT VERIFIED` elementni
  tasdiqlashga yordam beradi.
- **Xato:** ekran ulashish yoki prezentatsiyadan oldin **«Show chat name»** yoqiq qoldirish —
  chat nomi oyna sarlavhasida va yozuvda koʻrinadi (M16-013, M13-008).
- **Xato:** umumiy kompyuterda **avtoishga tushirish**ni yoqib qoʻyish — Telegram tizim bilan
  birga ochiladi va bildirishnomalar darhol chiqadi (M16-012, M45).
- **Maslahat:** noutbukda **«Save Power on Low Battery»** ni yoqiq qoldiring — batareya kam
  boʻlganda animatsiyalar oʻzi oʻchadi (M16-011).
- **Maslahat:** mavzuni oʻzingiz yasasangiz, havolasini saqlab qoʻying — uni yangilasangiz,
  oʻrnatganlar avtomatik yangilanishni oladi (M16-004).

## Bogʻliq modullar

- Bildirishnomalar va tovush → **M17** · Maxfiylik → **M02** · Papkalar va arxiv → **M04**
- Klaviatura qisqartmalari va Desktop xususiyatlari → **M19** · Proksi va ulanish → **M18**
- Saqlash va avtomatik yuklash → **M09** · Til va tarjima → **M33** · Stikerlar → **M14**
- Qulaylik → **M22**, **M40** · Eksport → **M39** · Eksperimental sozlamalar → **M49**
- Kanal fonlari va boostlar → **M31** · Kolleksion sovgʻa mavzulari → **M28**
