# M14 — STICKERS, GIFs & EMOJI · funksiya kartalari

**Tekshirilgan:** rasmiy hujjatlar 2026-11-25 · Telegram Desktop 7.4.6 x64 (versiya E1;
stiker paneli ochilmadi — shaxsiy toʻplamlar koʻrinadi, H7)
**Asosiy manbalar:** SRC-027 (`api/stickers`), SRC-028 (`core.telegram.org/stickers`),
SRC-029 (`api/custom-emoji`)

> **Platforma jadvallari.** Manbalar protokol va ishlab chiquvchi darajasida: funksiya borligini
> va texnik talablarni tasdiqlaydi, menyu yoʻlini emas. Platforma qatorlari `NOT VERIFIED·E5`.

---

### M14-001 · Stiker toʻplami: «set» va «pack» atamasi
**Modul:** M14 · **Egasi (home):** M14 · **Xavf:** T0 · **Holat:** DRAFT

**Nima bu?** Stikerlar toʻplamlarga guruhlanadi. Foydalanuvchi tilida bu «stiker pack», lekin
**API da ular «sticker set» deb ataladi** — «sticker pack» atamasi esa boshqa narsa uchun
band. Hujjatlarni oʻqiyotganda shu farqni yodda tuting. [E2|SRC-027]

**Uch xil texnik format bor** (keyingi kartalar): statik (WebP), animatsion (.TGS),
video (.WEBM). Maxsus emojilar ham **xuddi shu texnologiyada** ishlaydi — faqat oʻlchami
boshqacha. [E2|SRC-027, SRC-028]

**Platformalar**

| | Protokol | Windows | macOS/Linux | Android | iOS | Web |
|---|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-027 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Skrinshot mavjud emas:** stiker panelida foydalanuvchining shaxsiy toʻplamlari va yaqinda
ishlatganlari koʻrinadi (H7 — maxfiylik).

**Rasmiy manbalar:** SRC-027, SRC-028 · **Bogʻliq:** M03 (xabarlar), M26 (reaksiyalar)

---

### M14-002 · Statik stikerlar (WebP)
**Xavf:** T0 · **Holat:** DRAFT

| Talab | Qiymat |
|---|---|
| Format | **WebP** (yuklashda `.PNG` yoki `.WEBP` ham qabul qilinadi) [E2\|SRC-027, SRC-028] |
| Oʻlcham (stiker) | **bir tomoni aniq 512 piksel**, ikkinchisi 512 yoki undan kichik [E2\|SRC-028·LIM-029] |
| Oʻlcham (maxsus emoji) | **aniq 100×100** [E2\|SRC-027·LIM-030] |
| MIME turi | `image/webp` [E2\|SRC-027] |

**Professional maslahat (hujjatdan):** shaffof fon, oq kontur va qora soya stikerni ajralib
turishini ta’minlaydi. [E2|SRC-028]

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-027 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Limitlar:** LIM-029, LIM-030 · **Rasmiy manbalar:** SRC-027, SRC-028

---

### M14-003 · Animatsion stikerlar (.TGS)
**Xavf:** T0 · **Holat:** DRAFT

**Nima bu?** Vektor animatsiya. Telegram buning uchun **oʻzining `.tgs` formatini** ishlatadi:
bu — gzip bilan siqilgan bodymovin (Lottie) JSON fayli; ilovalar uni `rlottie` kutubxonasi
bilan chiqaradi. MIME turi: `application/x-tgsticker`. [E2|SRC-027]

| Talab | Qiymat |
|---|---|
| Kanvas | **512×512 piksel** [E2\|SRC-028·LIM-031] |
| Davomiyligi | **3 soniyadan oshmasligi kerak** [E2\|SRC-028·LIM-032] |
| Kadrlar chastotasi | **60 FPS** gacha silliq animatsiya [E2\|SRC-028·LIM-033] |
| Fayl hajmi | hujjat `.TGS` ni **30 KB dan kichik** deb ta’riflaydi — bu qat’iy chegara emas, tavsif [E2\|SRC-028·LIM-034] |
| Vositalar | vektor muharrir → Adobe After Effects → **Bodymovin-TG** plagini [E2\|SRC-028] |

**Qoʻshimcha:** ba’zi animatsion stikerlarga **alohida animatsion effekt** biriktirilgan boʻladi;
u stiker ekranga kirganda bir marta oʻynatiladi. [E2|SRC-027]

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-027 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Limitlar:** LIM-031, LIM-032, LIM-033, LIM-034 · **Rasmiy manbalar:** SRC-027, SRC-028

---

### M14-004 · Video stikerlar (.WEBM / VP9)
**Xavf:** T0 · **Holat:** DRAFT

| Talab | Qiymat |
|---|---|
| Format | **VP9 kodeki, WebM konteynerida** [E2\|SRC-027] |
| Oʻlcham (stiker) | bir tomoni aniq **512 piksel**, ikkinchisi ≤512 [E2\|SRC-028·LIM-029] |
| Oʻlcham (emoji) | aniq **100×100** [E2\|SRC-028·LIM-030] |
| Davomiyligi | **3 soniyadan oshmasligi kerak** [E2\|SRC-028·LIM-032] |
| Tavsiya | video **takrorlanadigan (looped)** boʻlishi kerak [E2\|SRC-027, SRC-028] |
| Versiya | **Telegram 8.5 yoki undan yuqori** talab qilinadi [E2\|SRC-028] |

**Nima uchun muhim?** Bu format oddiy video muharrirlar bilan ishlaydi — After Effects shart emas.
Shuningdek, boshqa ilovalardan stiker import qilish ham shu format orqali boradi. [E2|SRC-028]

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-027 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Limitlar:** LIM-029, LIM-030, LIM-032 · **Rasmiy manbalar:** SRC-027, SRC-028

---

### M14-005 · Maxsus emoji (Custom Emoji) `PREMIUM ONLY` (ishlatish uchun)
**Xavf:** T2 · **Holat:** DRAFT

**Nima bu?** Xabar matni ichiga qoʻyiladigan maxsus emoji. **Stikerlar bilan bir xil
texnologiya**, shuning uchun bir asarni ikkala formatga oʻtkazish oson. Telegramning
**8.9 versiyasidan** (2022-yil avgust) beri mavjud. [E2|SRC-028]

**Eng muhim qoida:** maxsus emoji **yaratishni hamma qila oladi**, lekin maxsus toʻplamlarni
**qoʻshish va ishlatish — Telegram Premium imkoniyati**. [E2|SRC-028]
Ayrim emojilar `free` belgisi bilan kelsa, ularni Premiumsiz foydalanuvchilar ham ishlatishi
mumkin. [E2|SRC-029]

**Texnik qoida (ishlab chiquvchilar uchun):** xabarga maxsus emoji qoʻyilganda, belgi **aniq
bitta oddiy emojini** oʻrab turishi kerak (emojining `alt` qiymatini) — aks holda server uni
e’tiborsiz qoldiradi. [E2|SRC-029]

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-029 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| Ishlatish | **Premium kerak** (E2\|SRC-028) | — | — | — | — |

**Limitlar:** LIM-030 · **Rasmiy manbalar:** SRC-028, SRC-029 · **Bogʻliq:** M10 (Premium), M01 (emoji status)

---

### M14-006 · Adaptiv emoji (rangi muhitga moslashadigan)
**Xavf:** T0 · **Holat:** DRAFT

**Nima bu?** Oddiy, bir rangli belgilar toʻplami yaratilayotganda `/adaptive` buyrugʻi
yuborilsa, emoji **ishlatilgan joyiga qarab rangini oʻzgartiradi**: [E2|SRC-028]
- emoji status va mavzu (topic) belgisi sifatida — foydalanuvchi mavzusining **urgʻu rangiga**;
- xabar ichida — **matn rangiga**.

Protokol tomonida bu `text_color` belgisi bilan ifodalanadi; profil rasmlari ustida esa
oq rangga oʻtadi. [E2|SRC-029]

**Rasmiy manbalar:** SRC-028, SRC-029 · **Bogʻliq:** M01 (emoji status), M16 (mavzular)

---

### M14-007 · Stiker yaratish: ilova ichidagi muharrir va @Stickers
**Xavf:** T2 (**toʻplam yaratish — ommaviy harakat**) · **Holat:** DRAFT

**Ikki yoʻl bor:** [E2|SRC-028]
1. **Ilova ichidagi Sticker Editor** — istalgan chatdagi stiker panelini ochib **(+)** tugmasini
   bosish. Rasmga matn, chizma va emoji qoʻshib stiker yasaydi; toʻplam ham tuzish mumkin.
2. **@Stickers mini-ilovasi** — toʻplamlarni yaratish va boshqarish, **foydalanish
   statistikasi**ni koʻrish. Uning funksiyalariga matnli buyruqlar orqali ham kirish mumkin.

**Muhim oʻzgarish (E6 belgisi):** `api/stickers` hujjati **@stickers botining tahrirlash
rejimi endi eskirgan** deb yozadi va uning oʻrniga **ilova ichidagi muharrir** ishlatilishini
koʻrsatadi. [E2|SRC-027]

**Ishlab chiquvchilar uchun:** rasmiy boʻlmagan botlar yaratgan toʻplamning qisqa nomiga
`_by_<bot_username>` qoʻshimchasi qoʻshilishi shart. [E2|SRC-027]

**Boshqa ilovalardan import:** 7.8 versiyasidan beri import uchun sodda API bor; foydalanuvchi
`.PNG`, `.WEBP` yoki `.WEBM` fayllari bilan toʻplam chiqarishi mumkin. [E2|SRC-028]

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-028 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-027, SRC-028 · **Bogʻliq:** M07 (botlar), M08 (mini-ilovalar)

---

### M14-008 · Toʻplamni oʻrnatish va avtomatik arxivlash
**Xavf:** T2 · **Holat:** DRAFT

Toʻplam oʻrnatilganda ikki natija boʻlishi mumkin: oddiy muvaffaqiyat **yoki** muvaffaqiyat
bilan birga **eski, ishlatilmayotgan toʻplamlarning arxivga koʻchirilishi**. Ya’ni yangi
toʻplam qoʻshsangiz, eskilari jim turib arxivga tushishi mumkin — ular oʻchmaydi. [E2|SRC-027]

**Arxiv haqida:** arxivlangan toʻplamlar odatdagi roʻyxatda qaytarilmaydi, ular alohida
usul bilan olinadi; arxivlash va qaytarish boshqa seanslarga ham xabar qilinadi. [E2|SRC-027]

**Rasmiy manbalar:** SRC-027

---

### M14-009 · Sevimli stikerlar (Favorites) va limit
**Xavf:** T2 · **Holat:** DRAFT

Stikerni sevimlilarga qoʻshish va olib tashlash mumkin. Sevimlilar soni **server sozlamasi**
bilan cheklangan va **Premium foydalanuvchilar uchun alohida, kattaroq chegara** belgilangan. [E2|SRC-027·LIM-035]

**Limitlar:** LIM-035 (sevimlilar chegarasi — bepul va Premium uchun alohida sozlama;
aniq sonlar hujjatda yoʻq → `NOT VERIFIED`)

**Rasmiy manbalar:** SRC-027 · **Bogʻliq:** M10 (Premium), M25 (limitlar)

---

### M14-010 · Yaqinda ishlatilganlar (Recent) va tartib
**Xavf:** T2 · **Holat:** DRAFT

Stiker yuborilgandan keyin ilova uni **yaqinda ishlatilganlar** roʻyxatiga qoʻshadi; bitta
stikerni roʻyxatdan olib tashlash yoki butun roʻyxatni tozalash mumkin. Roʻyxat uzunligi
server sozlamasi bilan cheklangan. [E2|SRC-027·LIM-036]

**Toʻplamlar tartibi:** foydalanuvchi stikerni **panelidagi toʻplamdan qoʻlda tanlab**
yuborsa, oʻsha toʻplam roʻyxat **boshiga** koʻchadi; «yaqinda ishlatilganlar» yoki «takliflar»
boʻlimidan tanlansa — koʻchmaydi. [E2|SRC-027]

**Limitlar:** LIM-036 · **Rasmiy manbalar:** SRC-027

---

### M14-011 · Qidiruv: stiker va toʻplam topish
**Xavf:** T0 · **Holat:** DRAFT

**Toʻplam qidirish:** oddiy stiker toʻplamlari va maxsus emoji toʻplamlari **nomi boʻyicha**
qidiriladi; natija sifatida toʻplamning qisqa koʻrinishi qaytadi. [E2|SRC-027]

**Stiker qidirish:** kalit soʻzlar (koʻp tilda) va/yoki emoji boʻyicha qidiriladi.
Hujjat alohida ta’kidlaydi: **server tomonidagi maxsus sun’iy intellekt modeli** tufayli
bu qidiruv bir nechta kalit soʻzli murakkab soʻrovlarni qoʻllab-quvvatlaydi. [E2|SRC-027]

**Rasmiy manbalar:** SRC-027 · **Bogʻliq:** M15 (qidiruv uy moduli)

---

### M14-012 · Emoji kalit soʻzlari va kategoriyalar
**Xavf:** T0 · **Holat:** DRAFT

Ilova avval **qaysi tillarda** kalit soʻz roʻyxati olinishi kerakligini soʻraydi (odatda
foydalanuvchi tili + ingliz tili + yaqin tillar), soʻng har bir til uchun kalit soʻzlarni
yuklaydi va ularni muntazam yangilab turadi. Kalit soʻzlar **ham oddiy, ham maxsus** emojilarni
qidirish uchun ishlatiladi. [E2|SRC-029]

**Tarjima platformasi:** yangi emoji kalit soʻzlarini taklif qilish uchun maxsus havola
olinadi; u **30 soniya** amal qiladi. [E2|SRC-029·LIM-037]

**Kategoriyalar:** stiker va emoji tanlash interfeysi natijalarni tez filtrlash uchun
kategoriyalar roʻyxatini koʻrsatishi kerak. [E2|SRC-027, SRC-029]

**Limitlar:** LIM-037 · **Rasmiy manbalar:** SRC-029 · **Bogʻliq:** M33 (til va tarjima), M15

---

### M14-013 · Stiker takliflari (emoji yozganda)
**Xavf:** T0 · **Holat:** DRAFT

Foydalanuvchi matn maydoniga emoji kiritganda, ilova **mos stikerlar va maxsus emojilar**
roʻyxatini koʻrsatishi kerak. Ilova avval yaqinda ishlatilganlar orasidan mos keladiganlarni
tuzadi; server sozlamasiga qarab, takliflar faqat serverdan ham olinishi mumkin, va bu
natijalar ma’lum vaqt davomida keshlanadi. [E2|SRC-027]

**Rasmiy manbalar:** SRC-027

---

### M14-014 · Maxsus roʻyxatlar: tavsiya etilgan, Premium namunalari, salomlashuv stikerlari
**Xavf:** T0 · **Holat:** DRAFT

| Roʻyxat | Nima uchun |
|---|---|
| **Featured (tavsiya etilgan)** | Telegram tanlagan toʻplamlar; **oʻqilmagan** holati bor va uni «oʻqilgan» deb belgilash mumkin; ilova ishga tushganda oldindan yuklanadi [E2\|SRC-027] |
| **Premium namunalari** | Premium sotib olinsa qanday stikerlar ishlatilishini koʻrsatuvchi maxsus roʻyxat [E2\|SRC-027] |
| **Salomlashuv stikerlari** | Tarixi boʻlmagan yangi shaxsiy chat ochilganda tasodifiy tanlangan stiker + «xabar yozing» taklifi koʻrsatiladi [E2\|SRC-027] |

**Muhim bogʻlanish:** agar foydalanuvchida **Telegram Business tanishtiruvi** sozlangan boʻlsa,
salomlashuv stikeri oʻrniga **oʻsha tanishtiruv** koʻrsatilishi kerak. [E2|SRC-027] → **M11-007**

**Rasmiy manbalar:** SRC-027 · **Bogʻliq:** **M11** (biznes tanishtiruvi), M10 (Premium)

---

### M14-015 · Mediaga biriktirilgan stikerlar va niqob (mask) stikerlari
**Xavf:** T2 · **Holat:** DRAFT

**Biriktirilgan stikerlar:** istalgan turdagi stikerni rasm yoki videoga **ustiga qoʻyib**
yuborish mumkin. Texnik jihatdan stiker media ichiga **«pishirib» yuboriladi** (ya’ni rasmning
oʻziga kiritiladi), lekin xabar bilan birga qaysi toʻplamlar ishlatilgani ham uzatiladi —
shuning uchun qabul qiluvchi **«bu stiker qaysi toʻplamdan?»** degan savolga javob ola oladi. [E2|SRC-027]

**Mask (niqob) stikerlari:** rasm ustiga, aniqrogʻi **yuzga** qoʻyish uchun moʻljallangan
maxsus statik stikerlar. Ularda ixtiyoriy koordinatalar boʻladi: qaysi yuz qismiga (masalan
peshona, koʻz, ogʻiz, iyak) va qanday siljish hamda masshtab bilan qoʻyilishi. [E2|SRC-027]

**Muhim nuans:** bu koordinatalar faqat **boshlangʻich joylashuv** uchun: ilova yuzni
**lokal ravishda** aniqlaydi, stikerni joyiga qoʻyadi, keyin foydalanuvchi uni oʻzi
siljitishi mumkin. [E2|SRC-027]

**Maxfiylik eslatmasi:** yuzni aniqlash qurilmaning oʻzida bajariladi; shunga qaramay,
yuzli rasmni stiker bilan tarqatishdan oldin kadrdagi boshqa odamlarni oʻylab koʻring (M45).

**Rasmiy manbalar:** SRC-027 · **Bogʻliq:** M37 (media muharriri), M45

---

### M14-016 · GIF va qoʻshni funksiyalar
**Xavf:** T0/T2 · **Holat:** DRAFT · **Dalil darajasi: qisman `NOT VERIFIED`**

| Seed | Holat | Uy moduli / manba |
|---|---|---|
| GIF qidirish | `NOT VERIFIED·E5` — yuqoridagi hujjatlar GIF qidiruvini tasvirlamaydi | ilovada koʻrish (E1) yoki TG/faq (E2) |
| Saqlangan GIF | **Premium tugaganda 200 tadan ortigi yashiriladi** (LIM-010, uy qaydi M09). **Bepul limitning oz soni manbada YOQ** - RT-B2 tuzatishi (VR-060) | SRC-011 (Premium FAQ) |
| Emoji reaksiyalar | →**M26** (reaksiyalar uy moduli) | — |
| Emoji status | →**M01** (profil uy moduli) | — |
| `core.telegram.org/api/animated-stickers` | **MAVJUD EMAS** — HTTP 200, lekin sahifa «Page not found» (soft-404) | SRC-030, iqtibos keltirilmaydi |

**Rasmiy manbalar:** SRC-030 (manfiy natija) · **Bogʻliq:** M09, M26, M01

---

## Seed qoplamasi (section 15)
Static Stickers → M14-002 · Animated Stickers → M14-003 · Video Stickers → M14-004 ·
Custom Sticker Packs → M14-001 + M14-007 · Emoji Packs → M14-005 · Custom Emoji → M14-005 ·
Premium Emoji → M14-005 (`PREMIUM ONLY`) · GIF Search → M14-016 (`NOT VERIFIED`) ·
Sticker Search → M14-011 · Sticker Management → M14-008 + M14-010 · Sticker Favorites → M14-009 ·
Sticker Creation → M14-007 · Emoji Reactions → →M26 · Emoji Status → →M01.
**Qoʻshimcha topilgan:** adaptiv emoji (M14-006), emoji kalit soʻzlari (M14-012), stiker
takliflari (M14-013), tavsiya etilgan/Premium/salomlashuv roʻyxatlari (M14-014), mediaga
biriktirilgan va mask stikerlar (M14-015).
