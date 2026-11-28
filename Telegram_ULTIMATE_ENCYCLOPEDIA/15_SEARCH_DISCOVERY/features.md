# M15 — SEARCH & DISCOVERY · funksiya kartalari

**Tekshirilgan:** rasmiy hujjatlar 2026-11-25 · Telegram Desktop 7.4.6 x64 (versiya E1;
qidiruv paneli ochilmadi — natijalarda shaxsiy chatlar koʻrinadi, H7)
**Asosiy manbalar:** SRC-031 (`api/search`), SRC-032 (`api/contacts`)

> **Platforma jadvallari.** Manbalar protokol darajasida; menyu yoʻllari `NOT VERIFIED·E5`.

---

### M15-001 · Global qidiruv va uning tablari
**Modul:** M15 · **Egasi (home):** M15 · **Xavf:** T0 · **Holat:** DRAFT

**Nima bu?** Telegramdagi asosiy qidiruv oynasi. Hujjat uni **tablarga boʻlinishi kerak** deb
belgilaydi va har bir tab uchun alohida xulq-atvorni tavsiflaydi: [E2|SRC-031]

| Tab | Nimani qidiradi |
|---|---|
| **Chats** | barcha chatlar: shaxsiy, yashirin, guruh va kanallar (odam + xabar) |
| **Channels** | faqat kanallar + **oʻxshash kanallar** tavsiyasi |
| **Apps** | asosiy Mini App ga ega botlar |
| **Posts** | **ommaviy kanallardagi postlar — pullik qidiruv** |
| **Media / Links / Files / Music / Voice** | tur boʻyicha filtrlangan xabarlar |
| **Downloads** | yuklab olinganlar (lokal roʻyxat) |

**Platformalar**

| | Protokol | Windows | macOS/Linux | Android | iOS | Web |
|---|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-031 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Skrinshot mavjud emas:** qidiruv natijalarida foydalanuvchining shaxsiy chatlari koʻrinadi (H7).

**Rasmiy manbalar:** SRC-031 · **Bogʻliq:** M03 (xabarlar), M04 (papkalar), M06 (kanallar)

---

### M15-002 · «Chats» tabi — odamlar va xabarlar
**Xavf:** T0 · **Holat:** DRAFT

**Qidiruv boshlanmasdan oldin** tab ikki boʻlimni koʻrsatadi: **tez-tez yoziladigan
kontaktlar** va **yaqinda ishlatilgan** chatlar (odam + guruh + kanal). [E2|SRC-031]

**Qidiruv boshlangach** bu boʻlimlar natijalar bilan almashtiriladi: topilgan chatlar roʻyxati
va xabarlar — lekin **har bir chatdan koʻpi bilan bitta xabar** koʻrsatiladi. [E2|SRC-031·LIM-040]

**Limitlar:** LIM-040 · **Rasmiy manbalar:** SRC-031

---

### M15-003 · «Channels» tabi va oʻxshash kanallar (Similar Channels)
**Xavf:** T0 · **Holat:** DRAFT

Tab ikki boʻlimdan iborat: **siz qoʻshilgan kanallar** (eng koʻp ishlatilganlari birinchi) va
**oʻxshash kanallar** — siz allaqachon obuna boʻlgan kanallarga oʻxshash **tavsiya etilgan
ommaviy kanallar**. [E2|SRC-031]

**Qidiruv** faqat kanallar ichida ishlaydi (maxsus belgi bilan) va har bir kanaldan bitta
qator qaytaradi. [E2|SRC-031]

**Eslatma:** «oʻxshash kanallar» — Telegramning **tavsiya tizimi**, ya’ni u sizning obunalaringiz
asosida ishlaydi. Bu kanal egalari uchun ham muhim: ularning kanali boshqalarga tavsiya
sifatida koʻrinishi mumkin (M46 statistikasi bilan bogʻliq).

**Rasmiy manbalar:** SRC-031 · **Bogʻliq:** M06 (kanallar), M46 (statistika)

---

### M15-004 · «Apps» tabi — Mini App botlari
**Xavf:** T0 · **Holat:** DRAFT

Bu tabda **faqat asosiy Mini App ga ega botlar** koʻrsatiladi. Ikki boʻlim bor:
**siz ishlatadigan ilovalar** va **ommabop ilovalar**. Har bir ilova yonida **oylik faol
foydalanuvchilar (MAU) hisoblagichi** koʻrsatiladi. [E2|SRC-031]

**Rasmiy manbalar:** SRC-031 · **Bogʻliq:** **M08** (Mini Apps), M07 (botlar)

---

### M15-005 · «Posts» tabi — **pullik** global post qidiruvi `PREMIUM / STARS`
**Xavf:** **T3 — toʻlov** (men bajarmayman, H13) · **Holat:** DRAFT

**Bu modulning eng muhim kartasi.** Ommaviy kanallardagi postlar boʻyicha global qidiruv
**bepul emas**: [E2|SRC-031]

- **Premium foydalanuvchilar** ma’lum miqdordagi **bepul qidiruv** oladi; [E2|SRC-031]
- bepul limit tugagach, **har bir qidiruv ma’lum miqdorda Stars turadi**; [E2|SRC-031·LIM-039]
- shuning uchun bu qidiruv **real vaqtda emas**: foydalanuvchi soʻrovni yozib, **alohida tugmani
  bosishi** kerak (qolgan qidiruvlar esa yozilayotgan vaqtda ishlaydi). [E2|SRC-031]
- Qidiruvdan oldin ilova **kunlik bepul slotlar sonini**, qolganini va yangi slotlar qachon
  paydo boʻlishini serverdan soʻraydi. [E2|SRC-031]
- Ba’zi soʻrovlar **bepul** deb belgilanadi (masalan, server tomonida keshlangan boʻlsa) va
  bepul slotni sarflamaydi. [E2|SRC-031]

**Nega bu muhim?** Bu — Telegramda **qidiruvning oʻzi pullik** boʻlgan kam sonli joylardan biri.
Aniq narx va bepul slotlar soni hujjatda koʻrsatilmagan → `NOT VERIFIED`.

**Limitlar:** LIM-039 (kunlik bepul qidiruv slotlari — server qiymati, `NOT VERIFIED`)

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-031 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| Narx | Premium: bepul limit; keyin **Stars** | — | — | — | — |

**Rasmiy manbalar:** SRC-031 · **Bogʻliq:** **M27** (Stars), **M10** (Premium), M06

---

### M15-006 · Media, Links, Files, Music va Voice tablari
**Xavf:** T0 · **Holat:** DRAFT

Bu tablarning hammasi bitta mexanizmga asoslanadi: global qidiruv **tur filtri** bilan
chaqiriladi — rasm+video, havola, hujjat, musiqa yoki ovozli xabar. [E2|SRC-031]

**Foydali tafsilot:** har bir tab ochilganda **boʻsh soʻrov** bilan toʻldiriladi — ya’ni hech
narsa yozmasdan ham barcha chatlardagi media, havola yoki fayllarni koʻrish mumkin. [E2|SRC-031]

**Musiqa:** ilovalar qoʻshimcha ravishda **maxsus inline bot** orqali musiqa qidirishni taklif
qilishi mumkin; bu botning nomi server sozlamasida belgilangan. [E2|SRC-031]

**Rasmiy manbalar:** SRC-031 · **Bogʻliq:** M09 (fayllar), M37 (media)

---

### M15-007 · Qidiruv filtrlari (xabar turlari)
**Xavf:** T0 · **Holat:** DRAFT

Xabarlarni qidirishda **tur filtri** qoʻllanadi: faqat rasm, faqat video, rasm+video, havola,
hujjat, musiqa, ovozli xabar va h.k. [E2|SRC-031]

**Muhim ma’no:** bu filtrlar **faqat qidiruv uchun emas**. Hujjat ochiq aytadi: aynan shu
mexanizm bilan **chat galereyasi**, chat rasmlar toʻplami va rasmni oʻngga-chapga surib koʻrish
amalga oshiriladi. Ya’ni «galereya» — bu filtrli qidiruv natijasi. [E2|SRC-031]

**Rasmiy manbalar:** SRC-031 · **Bogʻliq:** M09, M03

---

### M15-008 · Qidiruv hisoblagichlari (counters)
**Xavf:** T0 · **Holat:** DRAFT

Xabarlarning oʻzini yuklamasdan, **faqat sonini** olish mumkin — masalan «bu chatda nechta
rasm bor?» degan savolga javob. Shuning uchun chat profilidagi «N ta rasm, M ta fayl» sonlari
tez chiqadi. [E2|SRC-031]

**Rasmiy manbalar:** SRC-031

---

### M15-009 · Chat ichida qidirish va hashtag / cashtag
**Xavf:** T0 · **Holat:** DRAFT

**Chat ichida qidiruv** — joriy suhbat ichida xabar qidirish.

**Hashtag va cashtag:** xabardagi `#hashtag` yoki `$cashtag` ustiga bosilganda qidiruv oynasi
ochiladi va **shu chat ichida** oʻsha teg boʻyicha barcha xabarlar topiladi. [E2|SRC-031]

**Rasmiy manbalar:** SRC-031 · **Bogʻliq:** M03 (matn formatlash), M38 (hashtaglar)

---

### M15-010 · Global hashtag qidiruvi — kanallar va storylar
**Xavf:** T0 · **Holat:** DRAFT

Hashtag boʻyicha **global** qidiruv alohida mexanizm: u **ommaviy kanallardagi postlarni**
(siz a’zo boʻlmagan kanallarni ham) **va ommaviy foydalanuvchi, kanal hamda guruhlarning
storylarini** (kontaktingiz boʻlmagan, umuman koʻrmagan odamlarniki ham) qidiradi. [E2|SRC-031]

**Diqqat (maxfiylik):** ommaviy kanalga yozgan postingiz yoki ommaviy storyingiz **hashtag
orqali butun dunyoga koʻrinadi** — bu «faqat obunachilarim koʻradi» degani emas (M12-006, M45).

**Texnik farq:** global **hashtag** qidiruvi va M15-005 dagi **pullik matnli** post qidiruvi
bitta usulning ikki rejimi — ularni aralashtirmaslik kerak. [E2|SRC-031]

**Rasmiy manbalar:** SRC-031 · **Bogʻliq:** M12 (storylar), M06, M45

---

### M15-011 · «Downloads» tabi
**Xavf:** T0 · **Holat:** DRAFT

Yaqinda yuklab olingan medialar roʻyxati. Muhim nuans: bu roʻyxat **lokal ravishda** tuziladi —
ya’ni qurilmangizda saqlanadi, serverdan kelmaydi. [E2|SRC-031]

**Amaliy ma’no:** boshqa qurilmada bu roʻyxat boshqacha boʻladi.

**Rasmiy manbalar:** SRC-031 · **Bogʻliq:** M09 (yuklab olish menejeri)

---

### M15-012 · Telefon raqami boʻyicha topish va uning chegarasi
**Xavf:** T2 (**maxfiylik**) · **Holat:** DRAFT

Telefon raqamiga Telegram akkaunti bogʻlanganmi yoki yoʻqligini **kontaktga qoʻshmasdan**
tekshirish mumkin. [E2|SRC-032]

**Uch muhim tafsilot:**
1. Agar raqamga akkaunt bogʻlanmagan boʻlsa, server «band emas» xatosini qaytaradi. [E2|SRC-032]
2. **Xuddi shu xato** foydalanuvchining maxfiylik sozlamasi raqam boʻyicha qidirishni
   taqiqlagan boʻlsa ham qaytariladi — ya’ni «topilmadi» degani «akkaunt yoʻq» degani emas. [E2|SRC-032]
3. Ilovalar bu soʻrovni **3 soniyada bir martadan koʻp** yubormasligi kerak. [E2|SRC-032·LIM-038]

**Maxfiylik xulosasi:** «Kim meni raqamim orqali topa oladi» sozlamasi aynan shu mexanizmni
boshqaradi → uy moduli **M02**; kontaktlar bilan ishlash → **M01**.

**Limitlar:** LIM-038 · **Rasmiy manbalar:** SRC-032 · **Bogʻliq:** **M02**, **M01**, M45

---

### M15-013 · Kontaktlar ichida qidirish va homiylik natijalari
**Xavf:** T0 · **Holat:** DRAFT

Kontaktlar roʻyxati ichida qidirish mumkin. Hujjatdagi muhim qoida: global qidiruvda ilova
**homiylik qilingan natijalar**ni (sponsored peers) ham soʻrashi kerak va ularni oʻz
natijalaringizdan **keyin**, umumiy natijalardan **oldin** koʻrsatishi lozim. [E2|SRC-032]

**Ya’ni:** qidiruv natijalari orasida **reklama** boʻlishi mumkin — bu hujjatda ochiq yozilgan
xulq-atvor. Reklama tizimi → **M30**.

**Rasmiy manbalar:** SRC-032 · **Bogʻliq:** **M30** (reklama), M01 (kontaktlar)

---

### M15-014 · Qidiruv tarixi va qidiruv operatorlari
**Xavf:** T0 · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

| Seed | Holat | Izoh |
|---|---|---|
| Search History | `NOT VERIFIED·E5` | `api/search` va `api/contacts` da tasvirlanmagan; «yaqinda ishlatilganlar» (M15-002) bundan boshqa narsa |
| Search Operators | `NOT VERIFIED·E5` | hujjatlarda qidiruv operatorlari (masalan `from:`) uchramadi; promptda ham «where supported» deb yozilgan |
| Username Search | qisman | nomi boʻyicha qidiruv Chats tabi orqali ishlaydi (M15-002); alohida usul sifatida tasvirlanmagan |

**Keyingi qadam:** ilovada faqat-oʻqish koʻrish (E1) yoki TG/faq (E2).

**Rasmiy manbalar:** — · **Bogʻliq:** M24 (muammolar), M23 (power user)

---

## Seed qoplamasi (section 15)
Global Search → M15-001 · Chat Search → M15-009 · Message Search → M15-002 + M15-007 ·
Username Search → M15-014 (qisman) · Public Groups / Public Channels → M15-003 + M15-010 ·
Bots Search → M15-004 · Media Search → M15-006 + M15-007 · Hashtag Search → M15-009 ·
Search Filters → M15-007 · Search Operators → M15-014 (`NOT VERIFIED`) · Search History →
M15-014 (`NOT VERIFIED`) · Similar Channels → M15-003 · Contact Discovery → M15-012 + M15-013 ·
† public-posts search → M15-005 (**pullik**) va M15-010 (hashtag).
**Qoʻshimcha topilgan:** qidiruv hisoblagichlari (M15-008), Downloads tabining lokalligi
(M15-011), qidiruv natijalaridagi homiylik qilingan natijalar (M15-013).
