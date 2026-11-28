# M16 — SETTINGS & PERSONALIZATION · funksiya kartalari

**Tekshirilgan:** **Telegram Desktop 7.4.6 x64 (Windows), 2026-11-25 — faqat-oʻqish inspeksiya (E1)**
· rasmiy hujjatlar 2026-11-25
**Asosiy manbalar:** E1 (ilova) · SRC-034 (`api/themes`), SRC-035 (`api/colors`),
SRC-036 (`api/wallpapers`)

> **Bu modulda E1 bor.** Loyihada birinchi marta sozlamalar sahifalari ilovada ochib koʻrildi:
> `Settings`, `Chat Settings`, `Battery and Animations`, `Advanced`. Hech bir sozlama
> **oʻzgartirilmadi**; tahrir oynasi (Power Saving) `Cancel` bilan yopildi (section 4.4).
> Foydalanuvchining **joriy qiymatlari** bu faylga yozilmaydi — faqat **qanday variantlar borligi**
> yoziladi (section 8.4).

---

### M16-001 · Sozlamalar tuzilmasi (Desktop)
**Modul:** M16 · **Egasi (home):** M16 · **Xavf:** T0 · **Holat:** DRAFT

**Windows ilovasida sozlamalar quyidagi boʻlimlardan iborat** (yuqoridan pastga): [E1]

| Boʻlim | Uy moduli |
|---|---|
| My Account | M01 |
| Notifications and Sounds | M17 |
| Privacy and Security | M02 |
| **Chat Settings** | **M16** |
| Chat Folders | M04 |
| **Advanced** | **M16** (+ M09, M18) |
| Speakers and Camera | M13 |
| **Battery and Animations** | **M16** |
| **Language** | **M16** (+ M33) |
| **Default interface scale** | **M16** |

**Yoʻl:** `☰ (menyu) › Settings` [E1]

**Platformalar**

| | Windows | macOS/Linux | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | **AVAILABLE·E1** | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Tekshiruv usuli:** menyu va sozlamalar oynasi ochildi, boʻlimlar roʻyxati oʻqildi, hech narsa
bosilmadi va oʻzgartirilmadi (T0).

**Rasmiy manbalar:** — · **Skrinshotlar:** IMG-0001 (Advanced boʻlimi)

---

### M16-002 · Mavzular: Classic, Day, Tinted, Night
**Xavf:** T1 (faqat koʻrinish) · **Holat:** DRAFT

**Yoʻl:** `Settings › Chat Settings › Themes` [E1]

Desktopda **toʻrtta** asosiy mavzu bor: **Classic**, **Day**, **Tinted**, **Night**. Har biri
kichik koʻrinish (preview) bilan koʻrsatiladi va bittasi tanlangan boʻladi. [E1]

**Qoʻshimcha sozlamalar** (xuddi shu sahifada, «Theme settings» boʻlimi): [E1]
- **Your name color** — oʻz ismingiz qanday rangda koʻrinishi;
- **Auto-night mode** — tungi rejimga avtomatik oʻtish (yoqib/oʻchirib qoʻyish mumkin);
- **Font family** — shrift oilasi (standart yoki boshqa).

**Platformalar**

| | Windows | macOS/Linux | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | **AVAILABLE·E1** | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| Variantlar soni | **4 ta mavzu** (E1) | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** M22/M40 (qulaylik), M19 (Desktop)

---

### M16-003 · Urgʻu rangi (accent color) va palitralar
**Xavf:** T1 · **Holat:** DRAFT

**Ilovada (E1):** mavzular ostida **9 ta tayyor rang** doirachasi va oʻng tomonda **koʻp rangli
(maxsus rang)** tugmasi turadi; ularning ostida **«System accent color»** belgisi bor — ya’ni
Telegram Windows tizimining urgʻu rangini olishi mumkin. [E1]

**Protokol tomonida (E2):** ranglar ikki xil palitraga boʻlinadi:
- **xabar urgʻusi** palitralari va **profil sahifasi** palitralari — ikkalasi alohida
  roʻyxat sifatida olinadi; [E2|SRC-035]
- palitra **RGB rang emas, raqamli ID** bilan belgilanadi; [E2|SRC-035]
- ba’zi palitralar **yashirin** deb belgilanadi: ularni tanlash uchun koʻrsatmaslik kerak,
  lekin xabar yoki profilda uchrasa — toʻgʻri chizish kerak. [E2|SRC-035]

**Fon naqshi (background pattern):** palitra bilan birga **maxsus emoji** tanlanadi; u palitra
ranglariga boʻyalib, profil yoki xabar fonida naqsh hosil qiladi. [E2|SRC-035] → M14 (maxsus emoji)

**Platformalar**

| | Windows | macOS/Linux | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | **AVAILABLE·E1** | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| Protokol | AVAILABLE·E2\|SRC-035 | — | — | — | — |

**Rasmiy manbalar:** SRC-035 · **Bogʻliq:** M01 (profil), M14 (maxsus emoji)

---

### M16-004 · Maxsus mavzular va mavzu havolasi
**Xavf:** T2 (mavzu yaratish — ommaviy ulashish) · **Holat:** DRAFT

**Ilovada (E1):** `Chat Settings › Custom themes` boʻlimi bor va unda saqlangan maxsus
mavzular koʻrinadi. [E1]

**Protokol tomonida (E2):** [E2|SRC-034]
- mavzu fayli serverga yuklanadi (ixtiyoriy JPEG koʻrinish bilan);
- mavzu yaratilgach, u **chuqur havola (deep link)** orqali ulashiladi — havolaning qisqa nomi
  (`slug`) foydalanuvchi tomonidan tanlanadi yoki avtomatik beriladi;
- muallif mavzuni **yangilasa**, uni oʻrnatgan barcha foydalanuvchilar yangilanishni oladi;
- mavzu havolasi orqali kelgan mavzu foydalanuvchining mavzular roʻyxatiga **saqlanadi**.

**Muhim:** mavzu fayli ichidagi format **ilovaning mavzu dvigateliga** bogʻliq — ya’ni Desktop
mavzusi mobil ilovada ishlamasligi mumkin. [E2|SRC-034]

**Rasmiy manbalar:** SRC-034 · **Bogʻliq:** M19 (Desktop), M48 (ochiq kod)

---

### M16-005 · Chat mavzulari (bitta suhbat uchun)
**Xavf:** T2 · **Holat:** DRAFT

**Nima bu?** Alohida bir suhbat uchun mavzu/fon belgilash. [E2|SRC-034]

Ikki manba bor:
1. **Bepul chat mavzulari** — tayyor roʻyxat; ular **emoji** bilan belgilanadi. [E2|SRC-034]
2. **Kolleksion sovgʻaga asoslangan mavzular** — foydalanuvchiga tegishli yoki u saqlayotgan
   kolleksion sovgʻa asosida. [E2|SRC-034] → M28

**Muhim cheklov:** kolleksion sovgʻaga asoslangan mavzu **bir vaqtda faqat bitta chatda**
ishlatiladi — uni yangi chatga qoʻysangiz, eskisidan avtomatik olib tashlanadi. [E2|SRC-034]

**Rasmiy manbalar:** SRC-034 · **Bogʻliq:** M28 (sovgʻalar), M03 (chatlar)

---

### M16-006 · Chat foni (wallpaper)
**Xavf:** T1/T2 · **Holat:** DRAFT

**Ilovada (E1):** `Chat Settings › Chat wallpaper` — **«Choose from gallery»** va
**«Choose from file»** variantlari, hamda **«Adaptive layout for wide screens»** belgisi. [E1]

**Protokol tomonida uch xil fon bor:** [E2|SRC-036]

| Turi | Nimadan iborat |
|---|---|
| **Rasm foni** | JPEG rasm + transformatsiyalar |
| **Naqsh foni** | rang toʻldirish + PNG yoki **TGV** (gzip qilingan SVG qismi) naqsh tasviri |
| **Toʻldirish foni** | faqat rang (fayl yoʻq) |

**Aniq texnik qoidalar:**
- **Blur:** rasm **450×450** kvadratga kichraytiriladi va **radiusi 12** boʻlgan box-blur
  qoʻllanadi. [E2|SRC-036·LIM-041]
- **Motion (parallaks):** qurilma qiyshaytirilganda rasm biroz suriladi. [E2|SRC-036]
- **Naqsh tasviri** toʻliq shaffof boʻlishi va faqat naqshning oʻzi qora tusda boʻlishi kerak. [E2|SRC-036]
- **Intensivlik:** **−100 dan +100 gacha**. [E2|SRC-036·LIM-042]
- **Toʻldirish turlari:** bir rangli, gradient (ikki rang + burilish burchagi) va koʻp rangli. [E2|SRC-036]

**Rasmiy manbalar:** SRC-036 · **Limitlar:** LIM-041, LIM-042 · **Bogʻliq:** M37 (media)

---

### M16-007 · Kanal va superguruh foni →M31
Kanal va superguruhlar uchun fon **boostga bogʻliq**: yetarli boost olingan kanal tayyor
fonlardan birini qoʻya oladi, yuqoriroq darajadan keyin esa **istalgan maxsus fonni**
qoʻyishi mumkin. [E2|SRC-036]
Boost mexanikasi — **M31**; kanal sozlamalari — **M06**.

---

### M16-008 · Interfeys masshtabi va keng ekran maketi
**Xavf:** T1 · **Holat:** DRAFT

**Ilovada (E1):**
- `Settings › Default interface scale` — belgilash va **slayder**; slayder yonida joriy foiz
  koʻrsatiladi. [E1]
- `Chat Settings › Adaptive layout for wide screens` — keng monitorlarda maketni moslashtirish. [E1]

**Nega muhim?** Masshtab butun ilova oʻlchamini oʻzgartiradi — shrift kattaligi uchun alohida
sozlama Desktopda **topilmadi** (mobil ilovalarda bor) → `NOT VERIFIED·E5`, M22/M40 bilan
tekshiriladi.

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** **M22**, **M40** (qulaylik)

---

### M16-009 · Stikerlar va emoji sozlamalari →M14
**Xavf:** T1 · **Holat:** DRAFT

`Settings › Chat Settings › Stickers and emoji` boʻlimida quyidagi boshqaruvlar bor: [E1]

| Boshqaruv | Nima qiladi |
|---|---|
| Large emoji | emojini kattaroq koʻrsatish |
| Replace emoji automatically | matnni emojiga avtomatik almashtirish |
| Suggest emoji replacements | emoji almashtirish takliflari |
| Suggest popular stickers by emoji | emoji boʻyicha stiker taklifi (→ M14-013) |
| Loop animated stickers | animatsion stikerni takrorlash |
| Manage sticker sets | toʻplamlarni boshqarish (→ M14-008) |
| Choose emoji set | emoji toʻplamini tanlash |

Toʻplamlar, formatlar va limitlar — **M14**.

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** **M14**

---

### M16-010 · Xabarlar: yuborish va bosish sozlamalari
**Xavf:** T1 · **Holat:** DRAFT

`Settings › Chat Settings › Messages` boʻlimidagi variantlar: [E1]
- **Send with Enter** yoki **Send with Ctrl+Enter** (ikkitadan bittasi);
- **Reply with double click** yoki **Send reaction with double click** (ikkinchisida qaysi
  reaksiya yuborilishi ham koʻrsatiladi);
- **Reply button on messages** — xabar ustida javob tugmasi;
- **Reaction button on messages** — xabar ustida reaksiya tugmasi;
- **Swipe to the next unread channel** — keyingi oʻqilmagan kanalga oʻtish.

Shu sahifaning oxirida **Keyboard shortcuts** (→ **M19**) va **Archive settings** (→ **M04**)
havolalari bor. [E1]

**Professional maslahat:** koʻp yozadiganlar uchun `Ctrl+Enter` xavfsizroq — tasodifan
tugallanmagan xabar yuborilmaydi.

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** M03, M26, **M19**

---

### M16-011 · Quvvat tejash va animatsiyalar †
**Xavf:** T1 · **Holat:** DRAFT

**Yoʻl:** `Settings › Battery and Animations` — ochilganda **Power Saving** oynasi chiqadi. [E1]

**Boshqariladigan guruhlar** (har birida alohida kalit, ba’zilarida ichki variantlar soni
koʻrsatiladi): [E1]
- Animated Stickers · Animated Emoji · Animations in Chats · Animations in Calls ·
  Interface animations.

**Alohida sozlama:** **Save Power on Low Battery** — ilovaning oʻz izohiga koʻra, noutbuk
quvvat tejash rejimiga oʻtganda **barcha animatsiyalarni avtomatik oʻchiradi**. [E1]

**Diqqat (section 4.4):** bu oyna **Cancel / Save** tugmalari bilan keladi — ya’ni tahrir
formasi. Inspeksiya paytida **Cancel** bosildi, hech narsa oʻzgartirilmadi.

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** M19, M40 (harakatni kamaytirish)

---

### M16-012 · Tizim integratsiyasi: tray, vazifalar paneli, avtoishga tushirish †
**Xavf:** T1/T2 · **Holat:** DRAFT

**Yoʻl:** `Settings › Advanced › System integration` [E1]

| Boshqaruv | Ma’nosi |
|---|---|
| **Show tray icon** | tray (soat yonidagi) ikonkasini koʻrsatish |
| **Show taskbar icon** | vazifalar panelidagi ikonka |
| **Use monochrome icon** | bir rangli ikonka |
| **Launch Telegram when system starts** | **tizim bilan birga ishga tushirish** |
| **Restore last opened windows** | oxirgi ochiq oynalarni tiklash |
| **Place Telegram in "Send to" menu** | Windows «Send to» menyusiga qoʻshish |

[E1 · IMG-0001]

**Maxfiylik eslatmasi:** avtoishga tushirish yoqilsa, Telegram kompyuter yoqilishi bilan ishga
tushadi va bildirishnomalar darhol koʻrina boshlaydi — umumiy kompyuterda bu xavf (M45).

![Advanced › System integration: tray ikonkasi (1) va avtoishga tushirish (2)](screenshots/16_system_integration_win_v7.4.6_001.png)

**Rasmiy manbalar:** — (E1) · **Skrinshotlar:** IMG-0001 · **Bogʻliq:** **M19**, M17, M45

---

### M16-013 · Oyna sarlavhasi va ramkasi
**Xavf:** T1 · **Holat:** DRAFT

`Settings › Advanced › Window title bar`: [E1]
- **Show chat name** — oyna sarlavhasida chat nomi;
- **Total unread count** — umumiy oʻqilmaganlar soni;
- **Use system window frame** — Windows tizimining oʻz oyna ramkasi.

**Maxfiylik:** «Show chat name» yoqilsa, chat nomi **vazifalar panelida va ekran yozib olishda**
koʻrinadi — prezentatsiya yoki ekran ulashish paytida buni oʻchirish foydali (M13-008).

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** M19, M45

---

### M16-014 · Unumdorlik va imlo tekshiruvi
**Xavf:** T1 · **Holat:** DRAFT

`Settings › Advanced` sahifasining quyi qismi: [E1]
- **Performance:** `Battery and Animations` havolasi · **Hardware accelerated video decoding**
  (apparat tezlashtirish) · **ANGLE graphics backend** (grafika backendi, «Auto» kabi qiymat
  bilan).
- **Spell checker:** **Use system spell checker** — Windows imlo tekshiruvidan foydalanish.

**Amaliy ma’no:** video sekin ishlasa yoki interfeys notoʻgʻri chizilsa, aynan shu ikki sozlama
(apparat dekodlash va ANGLE) birinchi navbatda tekshiriladi → **M24**.

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** **M24** (nosozliklar), M19

---

### M16-015 · Til →M33
`Settings › Language` boʻlimi bor va joriy til oʻng tomonda koʻrsatiladi. [E1]
Tilni almashtirish — shu yerda; til paketlari texnologiyasi va tarjima platformasi — **M33**.

---

### M16-016 · Versiya, yangilanishlar va boshqa havolalar
**Xavf:** T1/T2 · **Holat:** DRAFT

`Settings › Advanced` oxirida: [E1]
- **Version and updates:** `Update automatically` kaliti, ilova **versiyasi** (shu yerda
  **7.4.6 x64** koʻrindi — VR-016), `Install beta versions` kaliti va `Check for updates`;
- **Export Telegram data** → **M39** (ma’lumotlarni eksport qilish);
- **Experimental settings** → **M49** (sinov sozlamalari — ehtiyot bilan).

**Data and storage** (shu sahifaning yuqorisida): `Connection type` → **M18**;
`Download path`, `Manage local storage`, `Downloads`, `Ask download path for each file` →
**M09**; `Automatic media download` (shaxsiy chat / guruh / kanal uchun alohida) → **M09**. [E1]

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** **M09**, **M18**, **M19**, **M39**, **M49**

---

## Seed qoplamasi (section 15)
Language → M16-015 →M33 · Theme → M16-002 · Light/Dark/System Theme → M16-002 (Classic/Day/
Tinted/Night + auto-night) · Accent Colors → M16-003 · Chat Background → M16-006 · Chat Themes →
M16-005 · Font Size → M16-008 (Desktopda alohida sozlama **topilmadi** → `NOT VERIFIED`) ·
Interface Scale → M16-008 · Animations → M16-011 · Stickers Settings / Emoji Settings → M16-009 →M14 ·
Sound Settings → →**M17** · Appearance → M16-002 + M16-013 · Advanced Settings → M16-014 + M16-016 ·
Data Settings → M16-016 →M09/M18 · † power-saving options → M16-011 · † Desktop tray/autostart →
M16-012. Notifications →M17 · Privacy →M02 · Accessibility →M22/M40 · Keyboard Shortcuts →M19 ·
Proxy →M18.
**Qoʻshimcha topilgan (E1):** «Your name color», «Font family», «Adaptive layout for wide screens»,
«Chat list quick action», «Use system spell checker», «ANGLE graphics backend».
