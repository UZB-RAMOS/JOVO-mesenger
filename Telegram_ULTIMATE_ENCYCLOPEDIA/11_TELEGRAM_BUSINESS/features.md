# M11 — TELEGRAM BUSINESS · funksiya kartalari

**Tekshirilgan:** rasmiy hujjatlar 2026-11-25 · Telegram Desktop 7.4.6 (ilovada **tekshirilmagan** —
computer-use ruxsati berilmadi, shuning uchun bu modulda **E1 dalil yoʻq**).
**Asosiy manbalar:** SRC-019 (`core.telegram.org/api/business`), SRC-021 (`telegram.org/tos/business`).

> **Platforma jadvallari haqida.** SRC-019 — protokol (MTProto) darajasidagi hujjat: u funksiya
> *mavjudligini* tasdiqlaydi, lekin har bir ilovadagi menyu yoʻlini emas. Shuning uchun quyidagi
> kartalarda «Protokol» qatori E2, platforma qatorlari esa `NOT VERIFIED·E5` — ularni faqat
> ilovada koʻrish (E1) yoki platforma hujjati hal qiladi.

---

### M11-001 · Biznes akkaunt (Telegram Business account)
**Modul:** M11 · **Egasi (home):** M11 · **Xavf darajasi:** T2 (yoqish — sozlama oʻzgarishi) · **Holat:** DRAFT

**Nima bu?** Oddiy Telegram akkauntini biznes akkauntga aylantirish imkoniyati: ish vaqti, manzil,
tez javoblar, avtomatik xabarlar, maxsus boshlanish sahifasi va chatbot qoʻllab-quvvatlashi
kabi funksiyalar ochiladi. [E2|SRC-019]

**Nima uchun foydali?** Mijoz bilan yozishma bitta shaxsiy akkauntda qoladi, lekin javob berish
tezligi va kutilmalar boshqariladi: odam yozganda nima boʻlishini oldindan belgilab qoʻyasiz.

**Qayerda?** SRC-019 mijoz ilovalariga sozlamalarda **Telegram Business** tugmasi koʻrsatishni
tavsiya qiladi; tugma bosilganda Business modali ochiladi. Aniq menyu yoʻli ilovaga bogʻliq —
`NOT VERIFIED·E5`. [E2|SRC-019]

**Funksiyalar roʻyxati (hujjatda keltirilgan identifikatorlar):** `business_location`,
`business_hours`, `quick_replies`, `greeting_message`, `away_message`, `business_links`,
`business_intro`, `business_bots`, `emoji_status`, `folder_tags`, `stories` — jami **11 ta**.
Modal ichidagi tartib serverdan (`business_promo_order`) keladi. [E2|SRC-019]

**Platformalar**

| | Protokol | Windows | macOS/Linux | Android | iOS | Web |
|---|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-019 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| Yoʻl | — | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| Premium/Business | Premium obunachilar uchun bepul; ulangan botlar Premiumsiz ham | — | — | — | — | — |

**Tekshiruv usuli:** rasmiy hujjat oʻqildi (HTTP 200, sarlavha «Telegram Business»), ilovada
tekshirilmadi. **Skrinshot mavjud emas:** computer-use ruxsati berilmadi (2026-11-25).

**Rasmiy manbalar:** SRC-019, SRC-021 · **Bogʻliq:** M10 (Premium), M07 (botlar), M01 (profil)

---

### M11-002 · Ish vaqti (Business hours / Opening hours)
**Xavf darajasi:** T2 · **Holat:** DRAFT

**Nima bu?** Biznes oʻz ish soatlarini profilida koʻrsatadi; server joriy vaqtga qarab «hozir
ochiq» holatini ham hisoblaydi (`open_now` maydonini faqat server toʻldiradi). [E2|SRC-019]

**Qanday ishlaydi?**
1. Hafta davomidagi vaqt oraliqlari roʻyxati beriladi — **koʻpi bilan 28 ta oraliq**. [E2|SRC-019·LIM-015]
2. Oraliqlar hafta daqiqalarida belgilanadi: `61` — dushanba 01:01. Yakshanbadan dushanbaga oʻtuvchi
   oraliq uchun tugash daqiqasi 7 kundan oshishi mumkin (shuning uchun yuqori chegara 8*24*60). [E2|SRC-019]
3. Vaqt mintaqasi serverdagi roʻyxatdan tanlanadi; roʻyxatda mintaqa nomi va UTC siljishi boʻladi. [E2|SRC-019]
4. Mijoz ilovasi yuborishdan oldin oraliqlarni saralaydi, kesishganlarini birlashtiradi va
   notoʻgʻrilarini olib tashlaydi. [E2|SRC-019]

**Nega bu muhim (amaliy ma’no):** ish vaqti **yoʻqlik xabari** bilan bogʻlanadi — ish vaqtidan
tashqarida avtomatik javob yuborish mumkin (M11-006). [E2|SRC-019]

**Limitlar:** LIM-015 (28 oraliq)

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-019 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-019

---

### M11-003 · Manzil (Business Location)
**Xavf darajasi:** T2 (**maxfiylik ta’siri bor**) · **Holat:** DRAFT

**Nima bu?** Biznes oʻz manzilini profilida koʻrsatishi mumkin: majburiy **matnli manzil**
(koʻpi bilan 96 UTF-8 belgi) va ixtiyoriy **geografik nuqta**. [E2|SRC-019·LIM-016]

**Maxfiylik va xavfsizlik:**
- Geografik nuqta berilsa, biznes joylashuvi «yaqin atrofdagi foydalanuvchilar» funksiyasi orqali
  ham koʻrsatiladi — ya’ni manzil **ommaviy** boʻladi. [E2|SRC-019]
- Biznes manzili yoqilgan boʻlsa, foydalanuvchining joriy geolokatsiyasi oddiy yoʻl bilan
  oʻzgartirilmaydi: server `BUSINESS_ADDRESS_ACTIVE` xatosini qaytaradi; manzil faqat biznes
  sozlamasi orqali oʻzgartiriladi yoki olib tashlanadi. [E2|SRC-019]
- **Tavsiya:** uy manzilini kiritmang. Biznes manzili — ommaviy ma’lumot.

**Limitlar:** LIM-016 (96 UTF-8 belgi)

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-019 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-019 · **Bogʻliq:** M36 (joylashuv), M02 (maxfiylik)

---

### M11-004 · Tez javoblar (Quick Replies)
**Xavf darajasi:** T2 · **Holat:** DRAFT

**Nima bu?** Oldindan tayyorlangan xabarlar toʻplami uchun yorliq (shortcut). Har bir yorliqning
nomi, raqamli ID si va bir nechta xabari boʻladi; xabarlar matn formatlash, havolalar, stikerlar,
media va fayllarni qoʻllab-quvvatlaydi. [E2|SRC-019]

**Qanday ishlatiladi?** Yorliq nomi bot buyruqlariga oʻxshab tanlanadi; tanlangach, yorliqdagi
xabarlar yuboriladi (hammasi yoki bir qismi). **Tez javoblar faqat foydalanuvchilar tomonidan va
faqat shaxsiy chatlarda yuboriladi.** [E2|SRC-019]

**Limitlar:** yorliqlar soni va bitta yorliqdagi xabarlar soni **serverdan** keladi
(`quick_replies_limit`, `quick_reply_messages_limit`); chegaradan oshsa xato qaytariladi.
Aniq sonlar hujjatda yozilmagan → `NOT VERIFIED·E5`. [E2|SRC-019·LIM-017·LIM-018]

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-019 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-019 · **Bogʻliq:** M26 (interaktiv xabarlar), M50 (shablonlar)

---

### M11-005 · Salomlashuv xabari (Greeting Message)
**Xavf darajasi:** T2 · **Holat:** DRAFT

**Nima bu?** Sizga **birinchi marta** shaxsiy yozgan foydalanuvchilarga — yoki ma’lum bir
faolsizlik davridan keyin yozganlarga — avtomatik yuboriladigan xabarlar toʻplami. [E2|SRC-019]

**Qanday oʻchiriladi?** Xabar maydonini boʻsh qoldirib sozlama yangilanadi. [E2|SRC-019]

**Professional maslahat:** salomlashuv xabari — birinchi taassurot. Unda javob vaqti va keyingi
qadamni yozing («1 soat ichida javob beramiz; buyurtma uchun /buyurtma»).

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-019 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-019

---

### M11-006 · Yoʻqlik xabari (Away Message)
**Xavf darajasi:** T2 · **Holat:** DRAFT

**Nima bu?** Siz oflayn boʻlganingizda, ish vaqti tugaganda, ta’tilda yoki oʻzingiz belgilagan
boshqa davrda yozgan foydalanuvchilarga avtomatik yuboriladigan xabarlar. [E2|SRC-019]

**Bogʻliqlik:** davr sifatida **ish vaqti** (M11-002) ishlatilishi mumkin — ish soatlari toʻgʻri
kiritilmasa, yoʻqlik xabari notoʻgʻri vaqtda ketadi.

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-019 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-019

---

### M11-007 · Biznes tanishtiruvi (Business Intro / boshlanish sahifasi)
**Xavf darajasi:** T2 · **Holat:** DRAFT

**Nima bu?** Siz bilan hali shaxsiy chati boʻlmagan foydalanuvchilarga koʻrinadigan profil
tanishtiruvi: sarlavha, matn va stiker. Maxsus tanishtiruv oʻchirilsa, tasodifiy tanlangan
standart tanishtiruv va stiker koʻrsatiladi. [E2|SRC-019]

**Uzunlik chegaralari:** sarlavha va tavsif uchun chegaralar bor, lekin aniq sonlar asosiy
sahifada keltirilmagan (konstruktor sahifasiga havola qilingan) → `NOT VERIFIED·E5`. [E2|SRC-019]

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-019 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-019 · **Bogʻliq:** M01 (profil), M14 (stikerlar)

---

### M11-008 · Biznes chat havolalari (Business Chat Links)
**Xavf darajasi:** T2 · **Holat:** DRAFT

**Nima bu?** Biznes akkauntga olib boradigan maxsus chuqur havola (deep link). Havola ochilganda
xabar maydoni **oldindan tayyorlangan matn** bilan toʻldiriladi (formatlangan matn ham mumkin). [E2|SRC-019]

**Muhim tafsilotlar:**
- Tayyor matn **havola ichida emas**, server tomonida saqlanadi va havola ochilganda olinadi —
  shuning uchun odatdagi xabar uzunligidan boshqa qoʻshimcha chegara yoʻq. [E2|SRC-019]
- Har bir havolada **koʻrishlar hisoblagichi** bor (havola necha marta ochilgani). [E2|SRC-019]
- Havola QR kod sifatida ham ulashilishi mumkin; havolalarni nomlash, tahrirlash va oʻchirish bor. [E2|SRC-019]

**Amaliy qoʻllanish:** Instagram bio, vizitka QR kodi, sayt tugmasi — har biri uchun alohida havola
yarating, keyin koʻrishlar hisoblagichi orqali qaysi kanal ishlayotganini koʻring.

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-019 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-019 · **Bogʻliq:** M46 (statistika), M47 (integratsiyalar)

---

### M11-009 · Ulangan botlar (Connected bots / Business bots)
**Xavf darajasi:** **T2 — yuqori ta’sir** · **Holat:** DRAFT

**Nima bu?** Foydalanuvchi oʻz akkauntiga bot ulashi mumkin; bot **uning nomidan** xabarlarni
qayta ishlaydi va javob beradi. Hujjat buni mavjud ish oqimlarini integratsiya qilish yoki
chatlarni boshqaradigan AI yordamchilar qoʻshish usuli sifatida tasvirlaydi. [E2|SRC-019]

**Muhim:** ulangan botlar **Premiumsiz foydalanuvchilarga ham** mavjud — bu Business
funksiyalari orasida istisno. [E2|SRC-019]

**Xavfsizlik (muhim — oʻqing):**
- Bot sizning shaxsiy yozishmalaringizga kirish oladi va sizning nomingizdan javob yozadi.
  Bu — eng katta ishonch darajasi. Faqat oʻzingiz yozgan yoki toʻliq ishonadigan botni ulang.
- Bot tokeni hech qachon hujjatlarda, loglarda yoki skrinshotlarda koʻrinmasligi kerak (H1);
  u faqat muhit oʻzgaruvchisida saqlanadi (M07, M42).
- Qaysi chatlarga ruxsat berilishini cheklang (ruxsatlar roʻyxati). Aniq ruxsat turlari bot
  hujjatida ochiladi → `NOT VERIFIED·E5` (M42 da tekshiriladi). [E2|SRC-019]

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-019 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| Premium | **kerak emas** (E2\|SRC-019) | — | — | — | — |

**Rasmiy manbalar:** SRC-019, SRC-009 · **Bogʻliq:** M07 (bot asoslari), M42 (ilgʻor bot muhandisligi)

---

### M11-010 · Reklamani qayta yoqish (Re-enable ads)
**Xavf darajasi:** T2 · **Holat:** DRAFT

**Nima bu?** Premium obunachilar kanallardagi homiylik xabarlarini koʻrmaydi. Biznes egasi oʻz
reklamasini koʻrishni xohlashi mumkin, shuning uchun Business sozlamalari sahifasida reklamani
qayta yoqadigan tugma boʻlishi kerak. [E2|SRC-019]

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-019 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-019 · **Bogʻliq:** M30 (reklama), M10 (Premium)

---

### M11-011 · Papka teglari (Folder tags) →M04
Biznes foydalanuvchilari papka teglaridan foydalanishi mumkin. [E2|SRC-019]
Toʻliq tavsif — **M04 CHAT_ORGANIZATION** (papkalar uy moduli). Bu yerda faqat shuni bilish kerak:
teglar Business funksiyalari roʻyxatiga kiradi (`folder_tags`).

### M11-012 · Stories mahsulot koʻrgazmasi sifatida →M12
Biznes foydalanuvchilari mahsulotni koʻrsatish uchun stories dan foydalanishi mumkin; bu alohida
texnik funksiya emas — stories ning yana bir ishlatilish usuli. [E2|SRC-019]
Toʻliq tavsif — **M12 STORIES_SOCIAL**.

### M11-013 · Emoji status →M01
`emoji_status` Business funksiyalari roʻyxatida bor. [E2|SRC-019]
Toʻliq tavsif — **M01 ACCOUNT_PROFILE**.

---

### M11-014 · Obuna, mavjudlik va Premium talabi
**Xavf darajasi:** T3 (**sotib olish — men bajarmayman, H13**) · **Holat:** DRAFT

**Ikki rasmiy manba, ikki xil ta’rif — ziddiyat qayd etildi (section 5.7):**

| Manba | Nima deydi |
|---|---|
| SRC-019 (`core.telegram.org/api/business`) | Business funksiyalari **Premium obunachilarga bepul**; Business ayni paytda Premium obunasiga kiritilgan [E2] |
| SRC-021 (`telegram.org/tos/business`) | Telegram Business — **alohida obuna** («subscription membership»), ba’zi mamlakatlarda sotib olish uchun mavjud; oylik yoki yillik takroriy toʻlov [E2] |

**Xulosa:** mintaqaga va vaqtga qarab model farq qilishi mumkin. Shuning uchun «Business = Premium»
degan qat’iy da’vo **qilinmaydi**; ikkala manba ham keltiriladi va holat `NOT VERIFIED·E5` deb
belgilanadi, toki ilovada (E1) yoki yangilangan rasmiy sahifada tasdiqlanmaguncha.
→ `REPORTS/verification_report.md`, `REPORTS/missing_features.md`.

**ToS dan tasdiqlangan amaliy faktlar [E2|SRC-021]:**
- Obuna **takroriy toʻlov** (oylik yoki yillik) bilan ishlaydi va foydalanuvchi yoki Telegram bekor
  qilmaguncha davom etadi.
- Toʻlovlar uchinchi tomon toʻlov protsessorlari orqali amalga oshiriladi.
- Obuna Telegram sozlamalaridagi Telegram Business boʻlimidan boshqariladi; Apple ID yoki Google Play
  orqali sotib olingan boʻlsa — tegishli doʻkon obunalaridan bekor qilinadi.
- Toʻlov usuli rad etilsa, yangi usul kiritilmasa obuna bekor qilinadi; yangi usul muvaffaqiyatli
  boʻlsa, davr **asl yangilanish sanasidan** hisoblanadi.
- Ba’zi mintaqalarda mahalliy soliqlar qoʻshiladi; toʻlov provayderlari oʻz komissiyasi va valyuta
  kursini qoʻllashi mumkin — bu Telegram nazoratidan tashqarida.

**H13:** men obuna sotib olmayman, bekor qilmayman va toʻlov ma’lumotini kiritmayman.

**Rasmiy manbalar:** SRC-019, SRC-021 · **Bogʻliq:** M10 (Premium), M27 (toʻlovlar)

---

### M11-015 · Mijozlarni qoʻllab-quvvatlash ish oqimi (Customer Support)
**Xavf darajasi:** T0 (bu — tavsiya, funksiya emas) · **Holat:** DRAFT

Bu karta yangi funksiya emas: yuqoridagi funksiyalarni **bitta ish oqimiga** bogʻlaydi.

| Qadam | Funksiya | Karta |
|---|---|---|
| 1. Mijoz havolani bosadi, xabar maydoni toʻldirilgan holda ochiladi | Biznes chat havolasi | M11-008 |
| 2. Birinchi marta yozsa — avtomatik salomlashuv | Salomlashuv xabari | M11-005 |
| 3. Ish vaqti tugagan boʻlsa — avtomatik yoʻqlik xabari | Ish vaqti + yoʻqlik xabari | M11-002, M11-006 |
| 4. Tez-tez beriladigan savollarga bir bosishda javob | Tez javoblar | M11-004 |
| 5. Takrorlanadigan ishlarni bot bajaradi | Ulangan bot | M11-009 |
| 6. Yangi mijoz profilni koʻrganda nima koʻradi | Biznes tanishtiruvi | M11-007 |
| 7. Qaysi kanal mijoz keltirganini oʻlchash | Havola koʻrishlari | M11-008 |

**Seed qoplamasi (section 15):** *Automated Responses* → MERGED (M11-005 + M11-006) ·
*Business Profile* → M11-001 + M01 · *Business Settings / Features Availability / Premium
Requirements* → M11-014 · *Business Permissions* → M11-009 (qisman, `NOT VERIFIED`) ·
*Customer Support* → shu karta.
