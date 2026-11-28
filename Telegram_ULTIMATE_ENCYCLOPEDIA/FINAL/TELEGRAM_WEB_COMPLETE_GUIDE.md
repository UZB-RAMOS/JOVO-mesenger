# Telegram Web qollanmasi

> **GENERATSIYA QILINGAN FAYL — qolda tahrirlamang.**
> Manba: modullar: M20
> Yigilgan: 2026-11-28 20:14 · Loyiha: Telegram ULTIMATE ENCYCLOPEDIA (MASTER PROMPT v2.0, section 16)
> Toldirilmagan (PENDING) modullar bu yerda "skelet" deb belgilanadi va mazmun hisoblanmaydi.
## 20_TELEGRAM_WEB — M20 — TELEGRAM WEB

### [guide.md]

## M20 — TELEGRAM WEB

**Tekshirilgan:** rasmiy manbalar 2026-11-26 · **brauzerda kirilmadi**
**Manbalar:** SRC-045 … SRC-048 · **Kartalar:** `features.md` (M20-001 … M20-014)

> Bu modulda **E1 yoʻq va skrinshot yoʻq**: Telegram Webga kirish yangi seans yaratadi (T2),
> kirish sahifasida esa **QR kod** boʻladi — u kirish kaliti, suratga olinmaydi (H1).

---

### Boshlangʻich: qaysi «Telegram Web» ekanini aniqlang

Telegramning **ikkita** rasmiy veb-mijozi bor va ular **bir xil emas**: [E2|SRC-045, SRC-046]

| | Web A | Web K |
|---|---|---|
| Manzil | `web.telegram.org/a` | `web.telegram.org/k` |
| Repozitoriya | `Ajaxy/telegram-tt` | `morethanwords/tweb` |
| Kelib chiqishi | Telegram tanlovida **1-oʻrin** [E3\|SRC-047] | **Webogram** asosida [E3\|SRC-048] |
| Litsenziya | GPL v3 | GPL v3 |

Muammo yoki savol boʻlganda **qaysi birini** ishlatayotganingizni ayting — javob boshqacha
boʻlishi mumkin.

### Oʻrta: xavfsizlik — bu modulning asosiy mavzusi

1. **Veb seansi = yangi seans.** Brauzerda kirsangiz, akkauntingizga yana bitta faol seans
   qoʻshiladi. Uni istalgan vaqtda boshqa qurilmadan tugatish mumkin (M02).
2. **QR kodga ehtiyot boʻling.** U — kirish kaliti. Hech kimning QR kodini skanerlamang va
   oʻzingiznikini hech kimga koʻrsatmang (M45).
3. **Yorliqni yopish — chiqish emas.** Umumiy kompyuterda ishni tugatgach, ilovadan
   **chiqing**, soʻng boshqa qurilmadan seanslar roʻyxatini tekshiring.
4. **Maxfiy oyna** ishlatish yaxshi odat: brauzer yopilganda ma’lumot qolmaydi.
5. **Brauzer keshi.** Web A koʻp bosqichli keshlash va PWA ishlatadi — ya’ni ma’lumotning
   bir qismi brauzeringizda qoladi; umumiy kompyuterda uni tozalang. [E3|SRC-047]

### Ilgʻor: texnik asos va self-hosting

1. **Web A** oʻzining **Teact** freymvorkida yozilgan va MTProto uchun **GramJS** ning
   maxsus versiyasidan foydalanadi; WebSockets, Web Workers, **WebAssembly**, PWA, ovoz
   yozish va media oqimi ishlatiladi. Ya’ni brauzerda **toʻliq mijoz** ishlaydi. [E3|SRC-047]
2. **Web K** `pnpm` bilan quriladi va **Docker** konteynerlari bilan ishga tushirilishi
   mumkin. [E3|SRC-048]
3. **Self-hosting sharti:** Web A ni ishga tushirish uchun `my.telegram.org` dan
   **`API ID` va `API hash`** olinadi va `.env` ga yoziladi. Bu qiymatlar — **shaxsiy
   sirlar**: repozitoriyaga yuklanmaydi, skrinshotga tushmaydi (H1). API shartlari — **M21**. [E3|SRC-047]
4. **Brauzer mosligi** uchun rasmiy roʻyxat topilmadi; texnik talablardan (WebAssembly,
   Web Workers) zamonaviy brauzer kerakligi **xulosa** sifatida chiqadi — bu dalil emas
   (`NOT VERIFIED`). [E3|SRC-047]

---

### Keng tarqalgan xatolar va professional maslahatlar

- **Xato:** «Telegram Web» deb bitta narsani tushunish. Ikkitasi bor va ular farq qiladi.
- **Xato:** begona kompyuterda yorliqni yopib ketish — seans ochiq qoladi (M20-007).
- **Xato:** kimdir yuborgan QR kodni skanerlash. Bu — akkauntni berish (M20-005, M45).
- **Xato:** veb-mijozni «cheklangan sayt» deb hisoblash. U MTProto ni brauzerda bajaradi,
  ovoz yozadi va media uzatadi (M20-009).
- **Maslahat:** umumiy kompyuterda **maxfiy oyna** + ishdan keyin **chiqish** + boshqa
  qurilmadan **seanslarni tekshirish** — uchta qadam, bir daqiqa vaqt.
- **Maslahat:** veb-mijozni PWA sifatida oʻrnatsangiz, u alohida oynada ochiladi — lekin
  bu baribir **brauzer seansi**.

### Bogʻliq modullar

- Seanslar va 2SV → **M02** · Autentifikatsiya oqimi va QR login → **M34**
- Tahdid modeli (QR firibgarligi) → **M45** · Bildirishnomalar → **M17**
- Desktop mijozi → **M19** · Ochiq kod va mijozlar ekotizimi → **M48**
- API shartlari va `api_hash` → **M21** · Saqlash va kesh → **M09**


### [features.md]

## M20 — TELEGRAM WEB · funksiya kartalari

**Tekshirilgan:** rasmiy manbalar 2026-11-26 · **brauzerda kirilmadi (login yoʻq)**
**Asosiy manbalar:** SRC-045 (`web.telegram.org/a`), SRC-046 (`web.telegram.org/k`),
SRC-047 (`github.com/Ajaxy/telegram-tt`, E3), SRC-048 (`github.com/morethanwords/tweb`, E3)

> **Nega E1 yoʻq?** Telegram Webga kirish **yangi seans yaratadi** — bu T2 harakat va
> Stage-0 da «standart: faqat hujjat» deb kelishilgan (section 6.4). Kirish sahifasida
> **QR kod** koʻrsatiladi; QR kod — kirish kaliti, shuning uchun u hech qachon
> suratga olinmaydi va ulashilmaydi (H1, section 9.4). Shu sababli bu modulda ekran
> tasvirlari ham yoʻq.

---

#### M20-001 · Ikkita rasmiy veb-mijoz: A va K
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

#### M20-002 · Web A: kelib chiqishi va texnologiyasi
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

#### M20-003 · Web K: Webogram merosi
**Xavf:** T0 · **Holat:** DRAFT

Web K repozitoriyasi oʻzini **Webogram asosida**, tuzatilgan va yaxshilangan mijoz deb
ta’riflaydi; u `web.telegram.org/k` da hamma uchun ochiq. [E3|SRC-048]

**Qurish usullari (ishlab chiquvchilar uchun):** `pnpm` bilan oʻrnatish, lokal veb-server,
ishlab chiqarish uchun build va **Docker** konteynerlari (develop va production). [E3|SRC-048]

**Rasmiy manbalar:** SRC-048 · **Bogʻliq:** M48, M49

---

#### M20-004 · Litsenziya →M48
Ikkala rasmiy veb-mijoz ham **GPL v3** litsenziyasi ostida (repozitoriya sarlavhalarida
ochiq koʻrsatilgan). [E3|SRC-047, SRC-048]
Telegram Desktop ham GPL v3 (M19-003). Toʻliq tahlil va uchinchi tomon mijozlari masalasi —
**M48**.

---

#### M20-005 · Brauzerda kirish va QR kod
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

#### M20-006 · Veb seansi — bu alohida seans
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

#### M20-007 · Umumiy yoki begona kompyuterda ishlash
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

#### M20-008 · Brauzerdagi saqlash (Web Storage) va PWA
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

#### M20-009 · Media, ovoz va animatsiya imkoniyatlari
**Xavf:** T0 · **Holat:** DRAFT

Web A hujjatida sanab oʻtilgan imkoniyatlar: **ovoz yozish**, **media oqimi (streaming)**,
WebAssembly va Web Workers yordamida ogʻir hisob-kitoblar, murakkab animatsiyalar. [E3|SRC-047]

Web K da ham ovoz yozish va animatsiya kutubxonalari bogʻliqliklar roʻyxatida koʻrinadi
(`opus-recorder`, `tlottie`). [E3|SRC-048]

**Amaliy ma’no:** brauzer mijozi ovozli xabar yuborish va media koʻrishni qoʻllaydi —
ular «faqat ilovada» degan tasavvur notoʻgʻri.

**Rasmiy manbalar:** SRC-047, SRC-048 · **Bogʻliq:** M37, M14

---

#### M20-010 · Brauzer bildirishnomalari
**Xavf:** T2 · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

Brauzer bildirishnomalari odatda saytning **alohida ruxsat** soʻrashini talab qiladi va
ular operatsion tizim darajasida koʻrsatiladi. Telegram Web buni qanday soʻrashi va
qanday sozlanishi **tekshirilmadi** (kirilmagani uchun).

**Eslatma:** push bildirishnomalarning umumiy texnikasi — **M17-012**; veb push uchun
shifrlash **P-256 ECDH** bilan boʻlishi hujjatda yozilgan (M17-013). [E2|SRC-038]

**Rasmiy manbalar:** SRC-038 · **Bogʻliq:** **M17**

---

#### M20-011 · Koʻp akkaunt va chatlarni boshqarish
**Xavf:** — · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

Promptdagi seedlar (**Multiple Accounts**, **Chat Management**, **Media Handling**)
veb-mijozda **tekshirilmadi**. Ular interfeysga bogʻliq va A hamda K da **har xil**
boʻlishi mumkin.

**Keyingi qadam:** foydalanuvchi oʻzi kirib, redaksiyalangan skrinshot bersa (section 6.3,
Guided Mode) yoki repozitoriyalarning funksiya roʻyxati oʻrganilsa (E3).

**Bogʻliq:** M01, M03, M04

---

#### M20-012 · Brauzer mosligi
**Xavf:** — · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

Rasmiy qoʻllab-quvvatlanadigan brauzerlar roʻyxati bu manbalarda **topilmadi**.

**Lekin texnik talablardan xulosa chiqarish mumkin** [`NOT VERIFIED·E5`]: Web A
**WebAssembly**, **Web Workers** va **WebSockets** ishlatadi — demak zamonaviy brauzer
talab qilinadi. Bu — xulosa, rasmiy roʻyxat emas. [E3|SRC-047]

**Bogʻliq:** M24, M48

---

#### M20-013 · Veb versiyaning cheklovlari
**Xavf:** — · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

Qaysi funksiyalar Webda yoʻqligi (masalan yashirin chatlar, ba’zi media imkoniyatlari,
qoʻngʻiroqlar) **rasmiy roʻyxat** sifatida topilmadi.

**Loyihaning pozitsiyasi:** taxmin qilinmaydi. Har bir funksiya kartasidagi **Web** ustuni
alohida tekshiriladi va hozircha koʻpchiligi `NOT VERIFIED`.

**Bogʻliq:** barcha modullarning platforma matritsalari

---

#### M20-014 · Veb-mijozni oʻzingiz joylashtirish (self-hosting)
**Xavf:** T0 (hujjat) · **Holat:** DRAFT

Ikkala repozitoriya ham qurish yoʻriqnomasini beradi: Web K uchun `pnpm` va **Docker**
(develop/production), Web A uchun esa `npm` va dev-server. [E3|SRC-047, SRC-048]

**Muhim shart (H1 + M21):** Web A ni ishga tushirish uchun **`API ID` va `API hash`**
kerak — ular `my.telegram.org` dan olinadi va `.env` fayliga yoziladi. [E3|SRC-047]
Bu qiymatlar **shaxsiy sirlar**: ular hech qachon koʻrsatilmaydi, repozitoriyaga
yuklanmaydi va skrinshotga tushmaydi. API shartlari — **M21**.

**Rasmiy manbalar:** SRC-047, SRC-048 · **Bogʻliq:** **M21**, **M48**, M49

---

### Seed qoplamasi (section 15)
Telegram Web A → M20-001 + M20-002 · Web K → M20-001 + M20-003 · Browser Login →
M20-005 · QR Authentication → M20-005 (**H1 qoidasi bilan**) · Browser Notifications →
M20-010 (`NOT VERIFIED`) · Multiple Accounts → M20-011 (`NOT VERIFIED`) · Media Handling →
M20-009 + M20-011 · Chat Management → M20-011 (`NOT VERIFIED`) · Web Storage → M20-008 ·
Browser Compatibility → M20-012 (`NOT VERIFIED`) · Web Limitations → M20-013 (`NOT VERIFIED`) ·
Privacy and Security (umumiy kompyuter, seanslarni tugatish) → M20-006 + M20-007.
**Qoʻshimcha topilgan:** ikkala mijozning litsenziyasi (M20-004), Web A ning tanlov
tarixi va Teact/GramJS asosi (M20-002), Web K ning Webogram merosi (M20-003),
self-hosting va `API hash` sharti (M20-014).


### [practical_examples.md]

## M20 — amaliy mashqlar

**Qoida (H1, H14):** men brauzerda Telegramga **kirmadim** va kirmayman. Quyidagi mashqlarda
kirish **siz** tomonidan bajariladi — bu yangi seans yaratadi (T2). QR kodni hech kimga
koʻrsatmang va skrinshotga olmang.

---

### Boshlangʻich — «Ikkala mijozni solishtirish (kirmasdan)»

**Maqsad:** A va K farqini kirish talab qilmasdan koʻrish.

1. Brauzerda `web.telegram.org/a` ni oching va **kirmasdan** kirish ekranining koʻrinishini
   kuzating (QR kodni **suratga olmang**).
2. Endi `web.telegram.org/k` ni oching va solishtiring.
3. Ikkala ekranning **farqlarini** yozing: tugmalar, matn, QR kodning joyi.
4. Har ikkisining repozitoriyasini oching va **litsenziyasini** tekshiring (ikkalasi GPL v3).
5. Xulosa yozing: qaysi biri sizga qulayroq koʻrinadi?

**Kutilgan natija:** ikkita mijozning farqli ekani amalda koʻrinadi.

**Qanday tekshiriladi:** manzil qatoridagi `/a` yoki `/k` — ayni shu farq.

**Ogohlantirish:** bu mashqda **kirish shart emas**. Ekranni koʻrish yetarli.

---

### Oʻrta — «Umumiy kompyuter uchun xavfsiz tartib»

**Maqsad:** veb seansini xavfsiz boshlash va **toʻgʻri** yakunlash.
**Shart:** oʻzingizning kompyuteringizda mashq qiling, keyin bu tartibni begona
kompyuterda qoʻllang.

1. Brauzerning **maxfiy (incognito)** oynasini oching.
2. Telegram Webga kiring (telefon + kod yoki QR — QR ni faqat **oʻz** telefoningizdan
   skanerlang).
3. Bir necha xabar oʻqing, soʻng **ilovadan chiqing** (yorliqni yopish emas!).
4. Telefoningizdan `Settings › Privacy and Security › Active sessions` ni oching va veb
   seansi **yoʻqolganini** tekshiring.
5. Agar seans qolgan boʻlsa — uni oʻsha yerdan tugating (M02).

**Kutilgan natija:** (4) seanslar roʻyxatida brauzer seansi boʻlmaydi; (5) qolgan boʻlsa,
tugatilgandan keyin brauzerdagi Telegram darhol chiqib ketadi (`SESSION_REVOKE`, M17-015).

**Qanday tekshiriladi:** seanslar roʻyxatidagi qurilmalar sonini oldin va keyin sanang.

**Maxfiylik:** seanslar roʻyxatida brauzer nomi va joylashuv koʻrinadi — skrinshot olmang.

---

### Ilgʻor — «Veb-mijozni oʻzingizda ishga tushirish» (ixtiyoriy, texnik)

**Maqsad:** ochiq kodli mijozni lokal muhitda qurish va API shartlarini tushunish.

1. `Ajaxy/telegram-tt` yoki `morethanwords/tweb` repozitoriyasini klonlang.
2. README dagi qadamlarni oʻqing: Web A uchun `npm`, Web K uchun `pnpm` (yoki Docker).
3. Web A uchun `my.telegram.org` dan **`API ID` va `API hash`** oling.
4. **Muhim:** bu qiymatlarni `.env` fayliga yozing va `.env` ni **hech qachon** git ga
   qoʻshmang. Ularni skrinshotga olmang, chatga tashlamang (H1).
5. Lokal serverni ishga tushiring va **kirmasdan** kirish ekranini koʻring.
6. API shartlarini oʻqing (**M21**) — oʻz mijozingizni tarqatish qoidalari bor.

**Kutilgan natija:** lokal muhitda rasmiy mijozning ishga tushishi va API hisobga olish
tartibini tushunish.

**Qanday tekshiriladi:** brauzerda lokal manzil (`localhost`) ochilsa va kirish ekrani
chiqsa — qurish muvaffaqiyatli.

**Qat’iy qoida:** `API hash` — parol darajasidagi sir. U sizning hisobingizga bogʻlangan;
boshqa odamga bersangiz, u sizning nomingizdan mijoz yarata oladi (M21, M45).


### [quiz.md]

## M20 — test (10 savol)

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

### Javoblar kaliti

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


### [references.md]

## M20 — Rasmiy manbalar (References)

> Tier A + E3. `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-045 | https://web.telegram.org/a/ | Telegram Web A ning rasmiy manzili | Tekshirildi 2026-11-26 (HTTP 200). `telegram.org/dl/weba` shu manzilga olib boradi. **Kirilmadi** |
| SRC-046 | https://web.telegram.org/k/ | Telegram Web K ning rasmiy manzili | Tekshirildi 2026-11-26 (HTTP 200, «Telegram Web»). `telegram.org/dl/webk` shu manzilga olib boradi. **Kirilmadi** |
| SRC-047 | https://github.com/Ajaxy/telegram-tt | Web A: tanlov tarixi, Teact, GramJS, WebAssembly/PWA, qurish qadamlari, `API ID`/`API hash` sharti, bogʻliqliklar | Oʻqildi 2026-11-26 (HTTP 200; README raw orqali). Dalil darajasi **E3** |
| SRC-048 | https://github.com/morethanwords/tweb | Web K: Webogram merosi, `pnpm` va Docker bilan qurish, bogʻliqliklar | Oʻqildi 2026-11-26 (HTTP 200; README raw orqali). Dalil darajasi **E3** |
| SRC-038 | https://core.telegram.org/api/push-updates | Veb push shifrlash (P-256 ECDH) va `SESSION_REVOKE` | M17 da qayd etilgan |

### Tasdiqlangan (E2 / E3)
Ikkita rasmiy veb-mijozning mavjudligi va manzillari · `dl/weba` hamda `dl/webk`
havolalarining ishlashi · ikkalasining **GPL v3** litsenziyasi · Web A ning tanlovda
birinchi oʻrin olgani va rasmiy mijozga aylangani · Teact freymvorki va GramJS ning maxsus
versiyasi · WebSockets, Web Workers, **WebAssembly**, koʻp bosqichli keshlash va **PWA**,
ovoz yozish, media oqimi · Web K ning **Webogram** asosida ekani · `pnpm`/Docker bilan
qurish · Web A uchun `my.telegram.org` dan **`API ID` va `API hash`** talab qilinishi ·
veb push uchun P-256 ECDH va `SESSION_REVOKE` (SRC-038).

### Nima uchun E1 yoʻq
Telegram Webga kirish **yangi seans yaratadi** (T2) va Stage-0 da «standart: faqat hujjat»
deb kelishilgan (section 6.4). Kirish sahifasida **QR kod** boʻladi — u kirish kaliti,
shuning uchun skrinshotga olinmaydi (H1, section 9.4). Shu sababli bu modulda ekran
tasviri ham yoʻq.

### Tekshirilishi kerak (NOT VERIFIED)
- Kirish ekranining qadamlari va chiqish tugmasining joyi (A va K da alohida).
- **Brauzer bildirishnomalari** sozlanishi.
- **Koʻp akkaunt**, chatlarni boshqarish va media imkoniyatlari interfeysi.
- **Brauzer mosligi** rasmiy roʻyxati (topilmadi).
- **Veb cheklovlari** rasmiy roʻyxati (topilmadi) — har bir modulning Web ustuni alohida
  tekshiriladi.

Hammasi `REPORTS/missing_features.md` da qayd etilgan.



---

