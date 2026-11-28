# M30 — TELEGRAM ADVERTISING · funksiya kartalari

**Sana:** 2026-11-26 · **Dalil:** E2 (rasmiy hujjatlar, Ad platformasi va ikki ToS)
**Yangi manbalar:** SRC-088, SRC-089, SRC-090 · **Qayta ishlatilgan:** SRC-071, SRC-081, SRC-087
**Manfiy natija:** SRC-091 (soft-404), SRC-092 (yoʻnaltirish tuzogʻi)
**Limitlar:** LIM-103 … LIM-110

> **H13.** Bu modulda **reklama sotib olinmadi**, Ad platformasiga **kirilmadi**,
> hech qanday toʻlov qilinmadi. Hammasi **hujjat** asosida.
>
> **Doira:** homiylik xabarlarining **texnik** qoidalari, Ad platformasining
> **rasmiy qoidalari** va **daromad ulashish**. Boost →**M31** · Stars va
> balans →**M27** · TON →**M29** · statistika →**M46**.

---

### M30-001 · Homiylik xabari nima va **qayerda** chiqadi
Reklama Telegramda **homiylik xabari** (sponsored message) shaklida koʻrsatiladi.
Mijoz har safar kanal yoki bot chatini ochganda `messages.getSponsoredMessages`
chaqiradi va natijani **5 daqiqa** keshlaydi. [E2|SRC-088 · LIM-105]

**Koʻrsatish joyi qat’iy belgilangan:** [E2|SRC-088]
- **kanalda** — barcha postlardan **pastda**, foydalanuvchi **oxirgi xabardan ham
  pastga** aylantirgandan keyin;
- **botda** — chat **ustida**, amal paneli (action bar) koʻrinishida.

Ya’ni homiylik xabari **xabarlar oqimiga aralashmaydi** va **shaxsiy chatlarda
yoʻq** — faqat kanal va bot kontekstida.

**Limitlar:** LIM-105 · **Rasmiy manbalar:** SRC-088 · **Bogʻliq:** M06, M07

---

### M30-002 · Homiylik xabarining tuzilishi
Kanal reklamasi quyidagilardan iborat: [E2|SRC-088]

| Qism | Tafsilot |
|---|---|
| sarlavha | `title` |
| matn | `message` + `entities` |
| media | ixtiyoriy; bosilganda havola ochiladi, videoni kattalashtirish **alohida** tugma bilan |
| tugma | `button_text`, bosilganda `url` ochiladi |
| profil rasmi | `photo` flagi boʻlsa, guruh xabarlari kabi «pufak» koʻrsatiladi |

**«Sponsored» emas, «Recommended»:** `recommended` flagi oʻrnatilgan boʻlsa, xabar
**«Tavsiya etilgan»** deb belgilanadi. [E2|SRC-088]

**«Sponsor info»:** `sponsor_info` yoki `additional_info` flaglari boʻlsa, kontekst
menyusida **homiy haqida** ma’lumot koʻrsatadigan band boʻlishi **shart**. [E2|SRC-088]

**Rasmiy manbalar:** SRC-088 · **Bogʻliq:** M02 (shaffoflik)

---

### M30-003 · Havola ochishdan oldin **tasdiq soʻroqi** — va istisnolar
Homiylik xabaridagi havolani ochishdan oldin mijoz **tasdiq soʻrashi kerak**.
Istisno — host Telegramning **oʻz** domenlariga mos kelsa, tasdiq soʻralmaydi va
deep link **ilova ichida** ochiladi. [E2|SRC-088]

Hujjatdagi istisno roʻyxati: `telegram.org`, `telegram.me`, `telegram.dog`,
`t.me`, `telegra.ph` / `te.legra.ph`, `graph.org`, `fragment.com`,
`telesco.pe`. [E2|SRC-088]

**Xavfsizlik ma’nosi:** tashqi havola har doim **ogohlantirish bilan** ochiladi —
ya’ni «bosdim va darhol saytga tushdim» holati reklama uchun **normal emas** (M45).

**Rasmiy manbalar:** SRC-088 · **Bogʻliq:** M45, M24

---

### M30-004 · **Video reklamalar**: vaqt hisobi qanday ishlaydi
Foydalanuvchi kanal videosini **toʻliq ekranda** koʻrsa, pleyer ichida kichik
boksda reklama koʻrsatiladi. Qoidalar juda aniq: [E2|SRC-088]

- reklamalar **faqat matnli** boʻladi;
- birinchi reklama video **`start_delay`** soniya oʻynagandan keyin chiqadi;
- har bir reklama **`max_display_duration`** soniya koʻrsatiladi, soʻng **avtomatik**
  yashiriladi;
- foydalanuvchi uni **`min_display_duration`** soniyadan keyin **qoʻlda** yashira
  oladi;
- keyingi reklama oldingisi yashirilgandan **`between_delay`** soniya keyin chiqadi;
- **video pauza qilinsa, barcha taymerlar ham pauza qiladi**;
- chapga/oʻngga surib **boshqa videoga** oʻtish **yangi soʻrov yubormaydi** va
  taymerlarni **buzmaydi** — reklama **videoga emas, pleyerga** bogʻlangan.

**Amaliy xulosa:** «videoni oʻtkazib yuborib reklamadan qutulish» ishlamaydi, chunki
hisob pleyer bilan ketadi.

**Rasmiy manbalar:** SRC-088 · **Bogʻliq:** M06, M32 (translyatsiya)

---

### M30-005 · **Qidiruvdagi** homiylik natijalari
Global qidiruvda **homiylik peerlari** ham koʻrsatiladi: ular `my_results` dan
**keyin**, oddiy natijalardan **oldin** joylanadi. [E2|SRC-088]

Ular oddiy homiylik xabarlari kabi muomala qiladi: «Sponsor info» yorligʻi,
koʻrish va bosish hisobi, shikoyat qilish — hammasi **bir xil** metodlar bilan
(`random_id` orqali). [E2|SRC-088]

Bu M15-013 dagi «qidiruvda homiylik natijalari boʻlishi mumkin» degan qaydning
**texnik** tushuntirishi.

**Rasmiy manbalar:** SRC-088 · **Bogʻliq:** **M15**, M06

---

### M30-006 · Koʻrish va bosish qanday hisoblanadi
- **Koʻrish:** reklamaning **butun matni** ekranda koʻringanda
  `messages.viewSponsoredMessage` chaqiriladi (kanal reklamalarida **tugma
  hisobga olinmaydi**). [E2|SRC-088]
- **Bosish:** `messages.clickSponsoredMessage` bilan qayd etiladi. [E2|SRC-088]

**Nega muhim:** daromad **«haqiqiy koʻrishlar»** (valid impressions) soniga
bogʻlangan (M30-009) — ya’ni ekranda **toʻliq** koʻrinmagan reklama hisoblanmaydi. [E2|SRC-081]

**Rasmiy manbalar:** SRC-088, SRC-081 · **Bogʻliq:** M46

---

### M30-007 · Homiylik xabarini **shikoyat qilish** va yashirish
Faqat `can_report` flagi boʻlgan reklamalar shikoyat qilinadi. Oqim: [E2|SRC-088]

1. `messages.reportSponsoredMessage` boʻsh `option` bilan chaqiriladi;
2. server **variantlar** roʻyxatini qaytaradi va foydalanuvchi tanlaydi;
3. natija uch xil boʻlishi mumkin: **shikoyat qabul qilindi** ·
   **reklamalar yashirildi** (barcha chatlarda) · **variant tanlash** kerak.

Ikki xato: [E2|SRC-088]
- **`AD_EXPIRED`** — reklama eskirgan yoki topilmadi;
- **`PREMIUM_ACCOUNT_REQUIRED`** — foydalanuvchi reklamalarni **yashirishni**
  soʻradi, lekin buning uchun **Premium** kerak.

**Amaliy xulosa:** reklamalarni butunlay oʻchirish — **Premium** imkoniyati
(M10); shikoyat qilish esa hammaga ochiq.

**Rasmiy manbalar:** SRC-088 · **Bogʻliq:** M10, M45

---

### M30-008 · Reklama matnining **qat’iy** formati
Ad platformasining rasmiy qoidalari aniq: [E2|SRC-090]

| Qoida | Qiymat |
|---|---|
| Reklama tuzilishi | **matn + tugma** (havola bilan) |
| Matn uzunligi | **160 belgi**, boʻshliqlar bilan (LIM-103) |
| Matn ichidagi havola | **koʻpi bilan 1 ta**, ixtiyoriy (LIM-104) |
| Havola formatlari | `@link`, `t.me/link`, `t.me/link/123` |
| Ikki havola | **bir xil manzilga** olib borishi shart |

**Taqiqlangan** (tahririyat talablari): soʻkish va yopilgan soʻkish (`f—k`),
noaniq yoki juda umumiy ta’rif, soʻz takrori, **CaPiTaLiZaTiOn**, `s p a c i n g`,
`s,y,m,b,o,l,s`, Unicode/ASCII art, emojilarning **haddan ziyod** ishlatilishi,
**qatorga oʻtish, bullet va raqamli roʻyxatlar**. [E2|SRC-090]

**Havolada taqiqlangan:** bir nechta havola, **URL qisqartirgichlar**, havola
oʻrnida **IP manzil** — hatto ular haqiqiy manzilga olib borsa ham. [E2|SRC-090]

**Limitlar:** LIM-103, LIM-104 · **Rasmiy manbalar:** SRC-090

---

### M30-009 · Daromad ulashish: **50%** — lekin shartlar bilan
Uch manba bir xil sonni beradi: kanal va bot egalari ularning kanalida
koʻrsatilgan reklamalardan tushgan daromadning **50%** ini oladi. [E2|SRC-088, SRC-089, SRC-081 · LIM-106]

**Lekin ToS ni oʻqish shart** — u uch muhim shartni qoʻyadi: [E2|SRC-081]
1. ulush **«haqiqiy koʻrishlar»** (valid impressions) soniga va **mos (eligible)**
   kanallarga bogʻlangan;
2. **ulush miqdori istalgan vaqtda, ogohlantirmasdan oʻzgarishi mumkin**; miqdorni
   va yechish usulini **Telegram oʻz xohishiga koʻra** belgilaydi;
3. bu mukofotlar **xizmat uchun toʻlov emas** — ular Telegramning **ixtiyoriy**
   ragʻbatidir va **istalgan vaqtda toʻxtatilishi** mumkin.

**Amaliy xulosa:** 50% — **joriy** ragʻbat, **shartnomaviy kafolat emas**.

**Limitlar:** LIM-106 · **Rasmiy manbalar:** SRC-088, SRC-089, SRC-081 · **Bogʻliq:** M27, M29

---

### M30-010 · Ad platformasi: kim, nimani va qanday maqsadlaydi
Platformaning oʻz sahifasidagi faktlar: [E2|SRC-089]

- **har kim** reklama joylashi mumkin;
- maqsadlash **aniq kanallar** boʻyicha — reklamachi kanallarni oʻzi koʻrsatadi;
- **maxfiylik:** Telegram maqsadlash yoki boshqa tijorat maqsadlarida **shaxsiy
  chatlar mazmuni va kontaktlar roʻyxatini ishlatmaydi**;
- toʻlov **Gram** kriptovalyutasi bilan amalga oshiriladi;
- sahifa miqyosni ham koʻrsatadi: **1 mlrd** foydalanuvchi, ommaviy kanallarda
  oyiga **1 trln** koʻrish.

ToS buni tasdiqlaydi: reklamalar **reklamachi tanlagan mos kanallarda**
koʻrsatiladi. [E2|SRC-081]

**Rasmiy manbalar:** SRC-089, SRC-081 · **Bogʻliq:** M02 (maxfiylik), M29 (Gram)

---

### M30-011 · Reklama **taqiqlangan** mavzular (12 toifa)
Qoidalar hujjati taqiqlangan kontentni **12** toifaga boʻladi: [E2|SRC-090]

1. ochiq-oydin, shokga soluvchi yoki **jinsiy** kontent;
2. **nafrat**, zoʻravonlik, ta’qib;
3. **uchinchi tomon huquqlari** (mualliflik va brend);
4. **yolgʻon**, chalgʻituvchi yoki talonchi reklama;
5. **siyosiy** reklama, nozik mavzular, **din**;
6. **qimor**;
7. yolgʻon yoki zararli **moliyaviy** mahsulot va xizmatlar;
8. **sertifikatlanmagan tibbiy** xizmatlar, dori va qoʻshimchalar;
9. **giyohvand moddalar, alkogol, tamaki**;
10. **qurol**, oʻqotar qurol, portlovchi moddalar, oʻq-dori;
11. **spam dasturlari, malware, hacking**;
12. **qonuniyligi shubhali** mahsulotlar.

Shuningdek reklamachi **javobgar** ekani va toʻrt hujjatga **bir vaqtda** rioya
qilishi kerakligi yozilgan: bu qoidalar, Ad platformasi ToS si, Telegram ToS si va
Maxfiylik siyosati. [E2|SRC-090]

**Rasmiy manbalar:** SRC-090 · **Bogʻliq:** M21 (ToS), M45

---

### M30-012 · Manzil (destination) talablari
Reklama **qayerga** olib borishi ham tekshiriladi: [E2|SRC-090]

- reklama qilinayotgan kanal, bot yoki akkauntda **profil rasmi** **va** toʻliq
  **«about»/tavsif** boʻlishi shart;
- manzil **ishlaydigan**, texnik jihatdan **toʻliq** va **faol** boʻlishi kerak;
  **bot buyruqlarga toʻgʻri javob berishi** shart;
- qoidalar alohida band bilan **nomuvofiq manzillar**, **kontent manipulyatsiyasi**,
  **boʻsh manzillar**, **manzil uslubi**, **til nomuvofiqligi** va **kalit soʻz
  talablarini** ham belgilaydi.

**Amaliy xulosa:** «reklama yoqmadi» emas, «manzil talabga mos emas» — rad etishning
eng koʻp uchraydigan sababi shu boʻlishi mumkin.

**Rasmiy manbalar:** SRC-090 · **Bogʻliq:** M06, M07

---

### M30-013 · Stars bilan reklama: **1 Star = 0.02 USD** krediti
Kanal oʻz Stars balansi bilan **oʻsha** kanal uchun reklama joylashi mumkin
(M27-014 da **30% chegirma** deb berilgan maxsus kurs). [E2|SRC-071]

ToS esa aniq sonni beradi: reklama uchun ishlatilganda balansdagi **har bir Star
0.02 USD** reklama kreditiga teng; bu qiymat **vaqtinchalik aksiyalar yoki bozor
sharoitlariga** qarab **oʻzgarishi mumkin**. [E2|SRC-081 · LIM-107]

Shart: kanalning kontenti, nomi va brendi **Ad qoidalariga mos** boʻlishi kerak va
reklama joylash bilan siz **Ad platformasi ToS siga** ham boʻysunasiz. [E2|SRC-081]

**Limitlar:** LIM-107 · **Rasmiy manbalar:** SRC-081, SRC-071 · **Bogʻliq:** M27-014

---

### M30-014 · Ijodkor Starsining **3 yillik** amal muddati
Kontent uchun olingan Stars **olingan sanadan 3 yil** amal qiladi. Shu muddat
ichida mukofot sifatida ishlatilmasa, ular **yoʻqolgan** hisoblanadi va balansdan
**yechib olinadi**. [E2|SRC-081 · LIM-108]

Bu M28-018 dagi «yechilmagan mukofotlarga tugash sanasi qoʻyilishi mumkin» degan
umumiy qaydning **aniq soni**.

**Limitlar:** LIM-108 · **Rasmiy manbalar:** SRC-081 · **Bogʻliq:** M28-018, M27

---

### M30-015 · Oʻz kanalida reklamani **cheklash**: boost darajasi **50**
`api/config` standart obyektida **`channel_restrict_sponsored_level_min`** kaliti
bor va uning standart qiymati **50**. [E2|SRC-087 · LIM-109]

Ya’ni kanal egasi oʻz kanalida homiylik xabarlarini cheklash imkoniyatini
**boost darajasi 50** ga yetganda oladi. **Diqqat:** bu **standart** qiymat —
jonli server qiymati boshqa boʻlishi mumkin (VR-046).

**Limitlar:** LIM-109 · **Rasmiy manbalar:** SRC-087 · **Bogʻliq:** **M31** (boostlar), M06

---

### M30-016 · Uchinchi tomon ilovalari uchun **majburiyat**
Hujjat buni ochiq yozadi: Telegram API dan foydalanadigan va foydalanuvchiga
**kanal kontentini** koʻrsatadigan uchinchi tomon ilovalari **2022-yil 1-yanvardan**
rasmiy homiylik xabarlarini **qoʻllab-quvvatlashi va toʻgʻri koʻrsatishi shart**;
aks holda ular **uzib qoʻyiladi**. [E2|SRC-088 · LIM-110]

Shu bilan birga: [E2|SRC-088]
- **API bepul** boʻlib qoladi;
- ishlab chiquvchilar **oʻz** reklamasi yoki boshqa qonuniy yoʻllar bilan daromad
  olishi mumkin — lekin barcha monetizatsiya usullari ilova doʻkonidagi tavsifda
  **koʻrinadigan joyda** aytilishi shart.

**Nega bu muhim:** M20/M48 dagi «rasmiy boʻlmagan mijoz» masalasining **iqtisodiy**
asosi shu.

**Limitlar:** LIM-110 · **Rasmiy manbalar:** SRC-088 · **Bogʻliq:** **M48**, M20, M21

---

### M30-017 · Sinov kanali: reklamani **xavfsiz** koʻrish
Hujjat alohida sinov kanalini koʻrsatadi: **`t.me/SecretAdTestChannel`** —
tizim bu kanal uchun **har doim** homiylik xabari qaytaradi (kanal, kanaldagi
muayyan xabar yoki start parametri bilan bot reklamasi). [E2|SRC-088]

**Loyiha uchun ma’nosi:** homiylik xabarining koʻrinishini **reklama sotib olmasdan**
va boshqa odamlarning kanallariga kirmasdan kuzatish mumkin (mashqlarga kiritildi).

**Rasmiy manbalar:** SRC-088 · **Bogʻliq:** M49 (sinov)

---

### M30-018 · Manfiy natija: soft-404 va **yana bir** yoʻnaltirish tuzogʻi
| Sinab koʻrilgan | Natija |
|---|---|
| `core.telegram.org/api/ads` | **soft-404** → SRC-091 |
| `telegram.org/tos/ads` | **yoʻnaltirish tuzogʻi** → SRC-092 (yakuniy URL: `telegram.org/tos/<til>`) |
| `promote.telegram.org/` | **yoʻnaltirish**, lekin **haqiqiy**: `ads.telegram.org` (SRC-089) |

**Uch bosqichli tekshiruv** (VR-044) uchala holatni ham ajratdi: HTTP holati →
sarlavha → **yakuniy URL**. `promote.*` sahifasi yoʻnaltirilgan boʻlsa-da,
**maqsadli** hujjatga olib bordi, shuning uchun u **tuzoq emas** — registrda
asosiy manzil `ads.telegram.org` deb yozildi.

**Ad platformasi ToS si** (`ads.telegram.org/tos`) havoladan topildi, lekin bu
modulda **oʻqilmadi** — shuning uchun unga **havola berilmaydi**.

**Rasmiy manbalar:** SRC-091, SRC-092 · **Bogʻliq:** M49

---

## Qoplama (section 15)
Sponsored messages → M30-001 … M30-003 · Video ads → M30-004 ·
Search ads → M30-005 →M15 · Impressions & clicks → M30-006 →M46 ·
Reporting & hiding ads → M30-007 →M10 · Ad format rules → M30-008 ·
Revenue sharing → M30-009 →M27 · Ad Platform & targeting → M30-010 ·
Prohibited content → M30-011 · Destination rules → M30-012 ·
Ads paid with Stars → M30-013 →M27 · Star expiry → M30-014 →M28 ·
Restricting ads in own channel → M30-015 →M31 ·
Third-party app obligation → M30-016 →M48 · Test channel → M30-017 →M49 ·
Source verification → M30-018.
