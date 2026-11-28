# M20 — TELEGRAM WEB · funksiya kartalari

**Tekshirilgan:** rasmiy manbalar 2026-11-26 · **brauzerda kirilmadi (login yoʻq)**
**Asosiy manbalar:** SRC-045 (`web.telegram.org/a`), SRC-046 (`web.telegram.org/k`),
SRC-047 (`github.com/Ajaxy/telegram-tt`, E3), SRC-048 (`github.com/morethanwords/tweb`, E3)

> **Nega E1 yoʻq?** Telegram Webga kirish **yangi seans yaratadi** — bu T2 harakat va
> Stage-0 da «standart: faqat hujjat» deb kelishilgan (section 6.4). Kirish sahifasida
> **QR kod** koʻrsatiladi; QR kod — kirish kaliti, shuning uchun u hech qachon
> suratga olinmaydi va ulashilmaydi (H1, section 9.4). Shu sababli bu modulda ekran
> tasvirlari ham yoʻq.

---

### M20-001 · Ikkita rasmiy veb-mijoz: A va K
**Modul:** M20 · **Egasi (home):** M20 · **Xavf:** T0 · **Holat:** DRAFT

Telegramning **ikkita** rasmiy brauzer mijozi bor va ular **alohida loyihalar**: [E2|SRC-045, SRC-046]

| Mijoz | Manzil | Rasmiy repozitoriya |
|---|---|---|
| **Telegram Web A** | `web.telegram.org/a` | `Ajaxy/telegram-tt` [E3\|SRC-047] |
| **Telegram Web K** | `web.telegram.org/k` | `morethanwords/tweb` [E3\|SRC-048] |

`telegram.org/dl/weba` va `telegram.org/dl/webk` havolalari aynan shu ikki manzilga olib
boradi (tekshirildi: ikkalasi ham HTTP 200). [E2|SRC-045, SRC-046]

**Nega ikkita?** Ular turli jamoalar tomonidan, turli texnologiyalarda yozilgan va ikkalasi
ham rasmiy deb e’lon qilingan. Interfeys va funksiyalar toʻplami bir xil **emas** —
shuning uchun «Telegram Web» deganda qaysi biri ekanini aniqlash kerak.

**Platformalar**

| | Web A | Web K | Desktop | Mobil |
|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-045 | AVAILABLE·E2\|SRC-046 | →M19 | — |

**Skrinshot mavjud emas:** kirish sahifasida QR kod koʻrinadi (H1).

**Rasmiy manbalar:** SRC-045, SRC-046 · **Bogʻliq:** M19, **M48**

---

### M20-002 · Web A: kelib chiqishi va texnologiyasi
**Xavf:** T0 · **Holat:** DRAFT

**Kelib chiqishi:** loyiha Telegramning **yengil mijoz tanlovida birinchi oʻrinni** egallagan
va shundan keyin **rasmiy mijoz** sifatida `web.telegram.org/a` da taqdim etilgan. [E3|SRC-047]

**Texnik asos:** [E3|SRC-047]
- tanlov qoidalariga koʻra **deyarli nol tashqi bogʻliqlik**;
- oʻzining **Teact** freymvorki (React paradigmasini qayta amalga oshiradi);
- MTProto uchun **GramJS** ning maxsus versiyasi;
- ishlatilgan texnologiyalar: **WebSockets**, **Web Workers**, **WebAssembly**, koʻp
  bosqichli keshlash va **PWA**, ovoz yozish va media oqimi, kriptografiya va ikkilik
  ma’lumot bilan ishlash, murakkab CSS/Canvas/SVG animatsiyalari.

**Amaliy ma’no:** Web A — toʻliq huquqli mijoz, nafaqat «sayt». U brauzerda
**MTProto protokolini oʻzi** bajaradi.

**Rasmiy manbalar:** SRC-047 · **Bogʻliq:** M41 (MTProto), M48

---

### M20-003 · Web K: Webogram merosi
**Xavf:** T0 · **Holat:** DRAFT

Web K repozitoriyasi oʻzini **Webogram asosida**, tuzatilgan va yaxshilangan mijoz deb
ta’riflaydi; u `web.telegram.org/k` da hamma uchun ochiq. [E3|SRC-048]

**Qurish usullari (ishlab chiquvchilar uchun):** `pnpm` bilan oʻrnatish, lokal veb-server,
ishlab chiqarish uchun build va **Docker** konteynerlari (develop va production). [E3|SRC-048]

**Rasmiy manbalar:** SRC-048 · **Bogʻliq:** M48, M49

---

### M20-004 · Litsenziya →M48
Ikkala rasmiy veb-mijoz ham **GPL v3** litsenziyasi ostida (repozitoriya sarlavhalarida
ochiq koʻrsatilgan). [E3|SRC-047, SRC-048]
Telegram Desktop ham GPL v3 (M19-003). Toʻliq tahlil va uchinchi tomon mijozlari masalasi —
**M48**.

---

### M20-005 · Brauzerda kirish va QR kod
**Xavf:** **T2 — yangi seans yaratiladi** · **Holat:** DRAFT

Telegram Webga kirish **akkauntga yangi seans qoʻshadi** — xuddi yangi qurilma kabi.
Kirish odatda ikki yoʻl bilan boʻladi: telefon raqami + kod, yoki **QR kodni** mobil
ilovadan skanerlash.

**Qat’iy qoidalar (H1):**
- **QR kod — kirish kaliti.** U suratga olinmaydi, ulashilmaydi, skrinshotga tushmaydi.
- Begona yuborgan QR kodni **hech qachon skanerlamang** — bu akkauntingizni oʻsha odamning
  brauzeriga ulab berish demakdir (M45 dagi klassik firibgarlik).
- Men kirish kodlarini soʻramayman, koʻrmayman va kiritmayman; bu modulda **kirilmadi**.

**Dalil holati:** kirish ekranining aniq koʻrinishi va qadamlari `NOT VERIFIED·E5` —
ular faqat kirish orqali koʻrinadi. Autentifikatsiya oqimining texnik tavsifi — **M34**.

**Rasmiy manbalar:** — · **Bogʻliq:** **M34**, **M02**, **M45**

---

### M20-006 · Veb seansi — bu alohida seans
**Xavf:** T2 · **Holat:** DRAFT

Har bir brauzerda ochilgan Telegram Web **alohida faol seans** sifatida roʻyxatga tushadi.
Demak:
- uni istalgan vaqtda **boshqa qurilmadan tugatish** mumkin (`Active sessions`, M02);
- seanslar roʻyxatida brauzer va joylashuv koʻrinadi — bu **shaxsiy ma’lumot**, skrinshotga
  tushmaydi (section 9.4);
- seans tugatilsa, qurilma buni **darhol** biladi (`SESSION_REVOKE` xizmat bildirishnomasi,
  M17-015). [E2|SRC-038]

**Rasmiy manbalar:** SRC-038 · **Bogʻliq:** **M02**, M17

---

### M20-007 · Umumiy yoki begona kompyuterda ishlash
**Xavf:** **T2 — xavfsizlik** · **Holat:** DRAFT

Telegram Web ning asosiy foydasi — ilova oʻrnatmasdan ishlash. Asosiy xavfi ham shunda.

**Minimal xavfsizlik tartibi:**
1. Ishni tugatgach **ilovadan chiqing** (oddiygina yorliqni yopish **yetarli emas** —
   seans ochiq qoladi).
2. Imkoni boʻlsa brauzerning **maxfiy (incognito)** oynasidan foydalaning.
3. Keyin **boshqa qurilmadan** `Active sessions` ni oching va oʻsha seans yoʻqolganini
   tekshiring (M02).
4. Begona kompyuterda **QR kod** orqali kirishdan ehtiyot boʻling — ekranni kuzatayotgan
   odam boʻlishi mumkin.
5. Brauzer **parol saqlashni** taklif qilsa, rad eting.

**Dalil holati:** chiqish tugmasining aniq joyi va brauzer ma’lumotlarini tozalash
qadamlari `NOT VERIFIED·E5` (kirilmagani uchun).

**Rasmiy manbalar:** — (loyiha qoidasi) · **Bogʻliq:** **M45**, **M02**

---

### M20-008 · Brauzerdagi saqlash (Web Storage) va PWA
**Xavf:** T0 · **Holat:** DRAFT

Web A hujjati **koʻp bosqichli keshlash** va **PWA** ishlatilishini ochiq aytadi. [E3|SRC-047]

**Nimani anglatadi?**
- ilova ma’lumotlarning bir qismini **brauzeringizda** saqlaydi (tezlik uchun);
- PWA sifatida uni **ish stoliga oʻrnatish** mumkin (brauzer qoʻllasa);
- shuning uchun **brauzer ma’lumotlarini tozalash** veb-mijoz holatini ham tozalaydi.

**Muhim:** bu kesh — maxfiy ma’lumot. Umumiy kompyuterda ishlagandan keyin brauzer
ma’lumotlarini tozalash tavsiya etiladi (M20-007).

**Rasmiy manbalar:** SRC-047 · **Bogʻliq:** M09 (saqlash), M45

---

### M20-009 · Media, ovoz va animatsiya imkoniyatlari
**Xavf:** T0 · **Holat:** DRAFT

Web A hujjatida sanab oʻtilgan imkoniyatlar: **ovoz yozish**, **media oqimi (streaming)**,
WebAssembly va Web Workers yordamida ogʻir hisob-kitoblar, murakkab animatsiyalar. [E3|SRC-047]

Web K da ham ovoz yozish va animatsiya kutubxonalari bogʻliqliklar roʻyxatida koʻrinadi
(`opus-recorder`, `tlottie`). [E3|SRC-048]

**Amaliy ma’no:** brauzer mijozi ovozli xabar yuborish va media koʻrishni qoʻllaydi —
ular «faqat ilovada» degan tasavvur notoʻgʻri.

**Rasmiy manbalar:** SRC-047, SRC-048 · **Bogʻliq:** M37, M14

---

### M20-010 · Brauzer bildirishnomalari
**Xavf:** T2 · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

Brauzer bildirishnomalari odatda saytning **alohida ruxsat** soʻrashini talab qiladi va
ular operatsion tizim darajasida koʻrsatiladi. Telegram Web buni qanday soʻrashi va
qanday sozlanishi **tekshirilmadi** (kirilmagani uchun).

**Eslatma:** push bildirishnomalarning umumiy texnikasi — **M17-012**; veb push uchun
shifrlash **P-256 ECDH** bilan boʻlishi hujjatda yozilgan (M17-013). [E2|SRC-038]

**Rasmiy manbalar:** SRC-038 · **Bogʻliq:** **M17**

---

### M20-011 · Koʻp akkaunt va chatlarni boshqarish
**Xavf:** — · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

Promptdagi seedlar (**Multiple Accounts**, **Chat Management**, **Media Handling**)
veb-mijozda **tekshirilmadi**. Ular interfeysga bogʻliq va A hamda K da **har xil**
boʻlishi mumkin.

**Keyingi qadam:** foydalanuvchi oʻzi kirib, redaksiyalangan skrinshot bersa (section 6.3,
Guided Mode) yoki repozitoriyalarning funksiya roʻyxati oʻrganilsa (E3).

**Bogʻliq:** M01, M03, M04

---

### M20-012 · Brauzer mosligi
**Xavf:** — · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

Rasmiy qoʻllab-quvvatlanadigan brauzerlar roʻyxati bu manbalarda **topilmadi**.

**Lekin texnik talablardan xulosa chiqarish mumkin** [`NOT VERIFIED·E5`]: Web A
**WebAssembly**, **Web Workers** va **WebSockets** ishlatadi — demak zamonaviy brauzer
talab qilinadi. Bu — xulosa, rasmiy roʻyxat emas. [E3|SRC-047]

**Bogʻliq:** M24, M48

---

### M20-013 · Veb versiyaning cheklovlari
**Xavf:** — · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

Qaysi funksiyalar Webda yoʻqligi (masalan yashirin chatlar, ba’zi media imkoniyatlari,
qoʻngʻiroqlar) **rasmiy roʻyxat** sifatida topilmadi.

**Loyihaning pozitsiyasi:** taxmin qilinmaydi. Har bir funksiya kartasidagi **Web** ustuni
alohida tekshiriladi va hozircha koʻpchiligi `NOT VERIFIED`.

**Bogʻliq:** barcha modullarning platforma matritsalari

---

### M20-014 · Veb-mijozni oʻzingiz joylashtirish (self-hosting)
**Xavf:** T0 (hujjat) · **Holat:** DRAFT

Ikkala repozitoriya ham qurish yoʻriqnomasini beradi: Web K uchun `pnpm` va **Docker**
(develop/production), Web A uchun esa `npm` va dev-server. [E3|SRC-047, SRC-048]

**Muhim shart (H1 + M21):** Web A ni ishga tushirish uchun **`API ID` va `API hash`**
kerak — ular `my.telegram.org` dan olinadi va `.env` fayliga yoziladi. [E3|SRC-047]
Bu qiymatlar **shaxsiy sirlar**: ular hech qachon koʻrsatilmaydi, repozitoriyaga
yuklanmaydi va skrinshotga tushmaydi. API shartlari — **M21**.

**Rasmiy manbalar:** SRC-047, SRC-048 · **Bogʻliq:** **M21**, **M48**, M49

---

## Seed qoplamasi (section 15)
Telegram Web A → M20-001 + M20-002 · Web K → M20-001 + M20-003 · Browser Login →
M20-005 · QR Authentication → M20-005 (**H1 qoidasi bilan**) · Browser Notifications →
M20-010 (`NOT VERIFIED`) · Multiple Accounts → M20-011 (`NOT VERIFIED`) · Media Handling →
M20-009 + M20-011 · Chat Management → M20-011 (`NOT VERIFIED`) · Web Storage → M20-008 ·
Browser Compatibility → M20-012 (`NOT VERIFIED`) · Web Limitations → M20-013 (`NOT VERIFIED`) ·
Privacy and Security (umumiy kompyuter, seanslarni tugatish) → M20-006 + M20-007.
**Qoʻshimcha topilgan:** ikkala mijozning litsenziyasi (M20-004), Web A ning tanlov
tarixi va Teact/GramJS asosi (M20-002), Web K ning Webogram merosi (M20-003),
self-hosting va `API hash` sharti (M20-014).
