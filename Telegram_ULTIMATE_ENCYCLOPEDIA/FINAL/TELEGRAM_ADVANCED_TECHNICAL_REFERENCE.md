# Ilgor texnik malumotnoma

> **GENERATSIYA QILINGAN FAYL — qolda tahrirlamang.**
> Manba: modullar: M21, M41, M42, M43, M44, M48
> Yigilgan: 2026-11-28 20:14 · Loyiha: Telegram ULTIMATE ENCYCLOPEDIA (MASTER PROMPT v2.0, section 16)
> Toldirilmagan (PENDING) modullar bu yerda "skelet" deb belgilanadi va mazmun hisoblanmaydi.
> **Qoshilmagan (hali skelet):** 41_INTERNAL_ARCHITECTURE, 42_ADVANCED_BOT_ENGINEERING, 43_ADVANCED_MINI_APPS, 44_NETWORK_INFRASTRUCTURE, 48_OPEN_SOURCE_CLIENTS

## 21_DEVELOPER_PLATFORM — M21 — DEVELOPER PLATFORM

### [guide.md]

## M21 — DEVELOPER PLATFORM

**Tekshirilgan:** rasmiy hujjatlar 2026-11-26
**Manbalar:** SRC-049 … SRC-055 · **Kartalar:** `features.md` (M21-001 … M21-016)

Telegramda **uchta** ishlab chiqish yoʻli bor va ular bir-birini almashtirmaydi. Toʻgʻri
yoʻlni tanlash — bu modulning asosiy maqsadi. [E2|SRC-049]

---

### Boshlangʻich: qaysi API sizga kerak?

| Maqsadingiz | Toʻgʻri yoʻl | Nega |
|---|---|---|
| Xabarlarga javob beradigan dastur, avtomatlashtirish | **Bot API** | eng oson: MTProto ni bilish shart emas, oraliq server hammasini qiladi [E2\|SRC-049] |
| Oʻz messenjeringiz (mijoz) | **TDLib** | tarmoq, shifrlash va lokal saqlash tayyor [E2\|SRC-053] |
| Protokol darajasida toʻliq nazorat | **Telegram API (MTProto)** | eng koʻp mehnat va mas’uliyat [E2\|SRC-049] |
| SMS oʻrniga tasdiqlash kodlari | **Gateway API** | kod Telegram ichida yetkaziladi [E2\|SRC-054] |

**Qoida:** avtomatlashtirish kerak boʻlsa — **har doim Bot API**. Foydalanuvchi akkauntini
avtomatlashtirish (userbot) **tavsiya qilinmaydi** va buning rasmiy sababi bor (quyida).

### Oʻrta: `api_id` va xavfsizlik

1. **`api_id` va `api_hash`** `my.telegram.org` dagi «API development tools» boʻlimidan
   olinadi. [E2|SRC-051]
2. **`api_hash` — parol darajasidagi sir.** U sizning hisobingizga bogʻlangan: git ga
   qoʻshilmaydi, skrinshotga tushmaydi, chatga yozilmaydi. Faqat **muhit oʻzgaruvchisi**
   orqali ishlatiladi. [H1]
3. ToS 2.1: **har bir ilova oʻz `api_id` sini oladi** — birovnikini ishlatish taqiqlangan. [E2|SRC-050]
4. **Xatolarni toʻgʻri qayta ishlang:** har bir xatoda kod va tur boʻladi; toʻliq roʻyxat
   `/api/errors.json` da; foydalanuvchiga **lokalizatsiya qilingan** matn koʻrsatiladi. [E2|SRC-052]
5. **`FLOOD_WAIT_%d`** kelganda — aynan shuncha soniya kuting. `420 FLOOD` esa urinishlar
   soni oshib ketganini bildiradi. [E2|SRC-052]

### Ilgʻor: qoidalar — texnikadan muhimroq

Rasmiy **API Terms of Service** uch narsani aniq taqiqlaydi: [E2|SRC-050]

1. **Asosiy funksiyalarga aralashish.** Jumladan: foydalanuvchi **bilmasdan** uning nomidan
   amal bajarish, oʻz-oʻzini yoʻq qiluvchi kontentni saqlab qolish, «oxirgi faollik» ni
   buzish, **«ghost mode»** (oʻqilgan holatini yashirish), «yozmoqda» holatini toʻsish.
2. **AI uchun ma’lumot yigʻish.** Telegramdan olingan ma’lumot bilan sun’iy intellekt
   modellarini oʻqitish, sozlash yoki ishlab chiqish **taqiqlangan**.
3. **Brend va chalkashlik.** Ilova nomida «Telegram» boʻlmasligi kerak (faqat «Unofficial»
   bilan birga mumkin), rasmiy logotip ishlatilmaydi, va foydalanuvchi ilovangiz Telegram
   API dan foydalanishini **koʻrinarli** joyda bilishi shart.

Va eng muhimi — **oqibatlar**: [E2|SRC-051]
- barcha API mijoz kutubxonalari **nazorat ostida**;
- flood, spam yoki soxta obunachi/koʻrish sonlari uchun — **abadiy ban**;
- **rasmiy boʻlmagan mijoz orqali kirgan har qanday akkaunt avtomatik kuzatuvga olinadi**.

Shuning uchun bu ensiklopediya userbot yozishni oʻrgatmaydi (M21-016, H6).

---

### Gateway API haqida qisqacha

SMS oʻrniga Telegram orqali tasdiqlash kodlari; rasmiy sahifaga koʻra yetkazilgan kod
**$0,01** turadi va SMS **50 barobargacha** qimmat boʻlishi mumkin; **bepul sinov muhiti**
bor. [E2|SRC-054·LIM-051·LIM-052] Narxlar marketing sahifasidan — ular oʻzgarishi mumkin,
shuning uchun har safar qayta tekshiriladi (section 5.5). Toʻlov bilan bogʻliq hech bir
amalni men bajarmayman (H13).

### Keng tarqalgan xatolar va professional maslahatlar

- **Xato:** userbot yozib «qoʻlda qilgandan tez» deb oʻylash — bu kuzatuv va ban xavfi
  (M21-006).
- **Xato:** birovning `api_id` sini ishlatish — ToS 2.1 ni buzadi (M21-009).
- **Xato:** `api_hash` ni repozitoriyaga tushirib yuborish. Uni **muhit oʻzgaruvchisiga**
  chiqaring va `.env` ni `.gitignore` ga qoʻshing.
- **Xato:** `FLOOD_WAIT` ni e’tiborsiz qoldirib qayta urinish — bu holat yomonlashadi.
- **Xato:** ilovani «Telegram Pro» deb nomlash — brend qoidasini buzadi (M21-009).
- **Maslahat:** mijoz qurmoqchi boʻlsangiz **TDLib** dan boshlang: shifrlash va lokal
  saqlash tayyor, lokal ma’lumot esa sizning kalitingiz bilan shifrlanadi (M21-004).
- **Maslahat:** har bir xato turini `/api/errors.json` dan tekshirib, foydalanuvchiga
  tushunarli matn koʻrsating (M21-010).

### Bogʻliq modullar

- Bot asoslari → **M07** · Ilgʻor bot muhandisligi → **M42** · Mini Apps → **M08**, **M43**
- MTProto va protokol → **M41** · Tarmoq va DC lar → **M18**, **M44**
- Toʻlovlar va Stars → **M27** · Passport → **M35** · Statistika → **M46**
- Autentifikatsiya va Login Widget → **M34** · Ochiq kod va mijozlar → **M48**
- Sinov va diagnostika → **M49** · Limitlar → **M25** · Xavfsizlik → **M45**


### [features.md]

## M21 — DEVELOPER PLATFORM · funksiya kartalari

**Tekshirilgan:** rasmiy hujjatlar 2026-11-26
**Asosiy manbalar:** SRC-049 (`core.telegram.org`), SRC-050 (`api/terms`),
SRC-051 (`api/obtaining_api_id`), SRC-052 (`api/errors`), SRC-053 (`tdlib`),
SRC-054 (`gateway`), SRC-055 (`telegram.org/tos/gateway`)

> **H1 qoidasi:** `api_id`, `api_hash`, bot tokeni va sessiya satrlari bu loyihada
> **hech qachon koʻrsatilmaydi**. Kod misollarida faqat muhit oʻzgaruvchisi va
> placeholder ishlatiladi (section 14.2).
> **H6 qoidasi:** foydalanuvchi akkauntini avtomatlashtiruvchi «userbot» lar yaratilmaydi
> va tavsiya qilinmaydi — bu modulda nega ekani **rasmiy manba bilan** koʻrsatiladi (M21-006).

---

#### M21-001 · Telegramning uchta API si (+ Gateway)
**Modul:** M21 · **Egasi (home):** M21 · **Xavf:** T0 · **Holat:** DRAFT

Rasmiy sahifa **uch xil** API ni ajratadi va ularning vazifasini aniq belgilaydi: [E2|SRC-049]

| API | Nima uchun | Uy moduli |
|---|---|---|
| **Bot API** | Telegram xabarlarini interfeys sifatida ishlatadigan dasturlar | **M07**, **M42** |
| **Telegram API (MTProto)** | oʻzingizning Telegram mijozingizni qurish | **M41** |
| **TDLib** | tayyor kutubxona asosida mijoz qurish | M21-004 |
| **Gateway API** | SMS oʻrniga Telegram orqali tasdiqlash kodlarini yuborish | M21-012 |

Hujjat shuni ham aytadi: **ikkala API ham bepul**; saytga **Telegram Widget** larini
qoʻshish va dizaynerlar uchun stiker/mavzu yaratish yoʻllari ham bor. [E2|SRC-049]

**Platformalar:** API lar platformaga bogʻliq emas — ular server tomonidagi interfeys.

**Rasmiy manbalar:** SRC-049 · **Bogʻliq:** M07, M08, M41, M42

---

#### M21-002 · Bot API — eng oson yoʻl →M07
**Xavf:** T0 · **Holat:** DRAFT

**Asosiy farq:** botlar uchun **qoʻshimcha telefon raqami kerak emas**; ular serveringizdagi
kod uchun interfeys vazifasini oʻtaydi. [E2|SRC-049]

**Eng muhim texnik fakt:** Bot API dan foydalanish uchun **MTProto shifrlashni bilish shart
emas** — **oraliq server** barcha shifrlash va Telegram API bilan aloqani oʻz zimmasiga
oladi; siz esa sodda **HTTPS** interfeysi bilan ishlaysiz. [E2|SRC-049]

Toʻlovlarni qabul qilish uchun **Payments API** ham shu yerda. [E2|SRC-049] → **M27**

Toʻliq tavsif — **M07** (asoslar) va **M42** (ilgʻor muhandislik).

**Rasmiy manbalar:** SRC-049 · **Bogʻliq:** **M07**, **M42**, M27

---

#### M21-003 · Telegram API (MTProto) — oʻz mijozingiz →M41
**Xavf:** T0 · **Holat:** DRAFT

Bu API bilan **oʻzingizning Telegram mijozingizni** qurish mumkin; hujjat uni «barcha
ishlab chiquvchilar uchun 100% ochiq» deb ta’riflaydi. [E2|SRC-049]

Lekin bu — **eng koʻp mas’uliyat** talab qiladigan yoʻl: shifrlash, seanslar, xatolar va
ToS talablari sizning zimmangizda (M21-006, M21-007). Protokolning oʻzi — **M41**.

**Rasmiy manbalar:** SRC-049 · **Bogʻliq:** **M41**, **M48**

---

#### M21-004 · TDLib — tayyor kutubxona
**Xavf:** T0 · **Holat:** DRAFT

**Nima qiladi?** Tarmoq tafsilotlari, **shifrlash** va **lokal ma’lumot saqlash** —
hammasi kutubxona ichida. [E2|SRC-049, SRC-053]

**Hujjatda keltirilgan afzalliklar:** [E2|SRC-053]
- **Krossplatforma:** Android, iOS, Windows, macOS, Linux, **WebAssembly**, FreeBSD,
  Windows Phone, watchOS, tvOS, Tizen, Cygwin;
- **Koʻp tilli:** C funksiyalarini chaqira oladigan **istalgan til**; Java (JNI) va
  C# (C++/CLI) uchun tayyor bogʻlamalar bor;
- **Yuqori unumdorlik:** hujjatga koʻra, Bot API da **bitta TDLib nusxasi 24 000 dan ortiq
  faol botni** bir vaqtda boshqaradi; [E2|SRC-053·LIM-053]
- **Izchillik:** yangilanishlar **toʻgʻri tartibda** yetkazilishi kafolatlanadi;
- **Xavfsizlik:** barcha **lokal ma’lumot foydalanuvchi bergan kalit** bilan shifrlanadi;
- **Toʻliq asinxron** va sekin tarmoqda barqaror.

**Amaliy ma’no:** mijoz qurmoqchi boʻlsangiz, MTProto ni noldan yozishdan koʻra TDLib
afzal — xavfsizlik xatolari ehtimoli keskin kamayadi.

**Limitlar:** LIM-053 · **Rasmiy manbalar:** SRC-049, SRC-053 · **Bogʻliq:** M41, M48

---

#### M21-005 · `api_id` va `api_hash` olish
**Xavf:** **T3 doirasidagi material — faqat hujjat** · **Holat:** DRAFT

**Hujjatdagi qadamlar:** [E2|SRC-051]
1. Rasmiy ilova orqali Telegramda roʻyxatdan oʻtish;
2. `my.telegram.org` ga kirish;
3. **«API development tools»** boʻlimiga oʻtish va shaklni toʻldirish;
4. Natijada **`api_id`** va **`api_hash`** parametrlari beriladi.

**Qat’iy qoidalar (H1):**
- `api_hash` — **parol darajasidagi sir**. U sizning hisobingizga bogʻlangan.
- U **git ga qoʻshilmaydi**, skrinshotga tushmaydi, chatga yozilmaydi, logda chiqmaydi.
- Kodda faqat **muhit oʻzgaruvchisi** orqali ishlatiladi (`process.env.API_HASH`).
- **Men `my.telegram.org` ga kirmayman** va bu qiymatlarni soʻramayman/koʻrmayman.
- ToS 2.1: **har bir ilova oʻz `api_id` sini olishi shart** — birovnikini ishlatish taqiqlangan. [E2|SRC-050]

**Rasmiy manbalar:** SRC-051, SRC-050 · **Bogʻliq:** **M45**, M20-014, M48

---

#### M21-006 · Kuzatuv va ban: API ni suiiste’mol qilish oqibatlari
**Xavf:** T0 (ogohlantirish) · **Holat:** DRAFT · **Bu modulning eng muhim kartasi**

Rasmiy sahifa toʻgʻridan-toʻgʻri ogohlantiradi: [E2|SRC-051]

1. **Barcha API mijoz kutubxonalari suiiste’molning oldini olish uchun qat’iy
   nazorat ostida.**
2. **Flood, spam, kanal obunachilari va koʻrishlar sonini soxtalashtirish uchun API dan
   foydalansangiz — abadiy banlanasiz.**
3. **Rasmiy boʻlmagan API mijozlari orqali kirgan barcha akkauntlar avtomatik ravishda
   kuzatuv ostiga olinadi** (ToS buzilishining oldini olish uchun).
4. Agar ToS ni buzmagan boʻlsangiz-u akkauntingiz banlansa, `recover@telegram.org` ga
   maqsadingizni tushuntirib yozish mumkin; xatlarni **odam oʻqiydi** (avtomatik xat
   yubormang).

**Loyihaning xulosasi (H6):** shuning uchun bu ensiklopediyada **userbot** (foydalanuvchi
akkauntini avtomatlashtiruvchi dastur) yaratilmaydi va tavsiya qilinmaydi. Bu shunchaki
ehtiyotkorlik emas — rasmiy hujjatda yozilgan **ban xavfi**.

**Rasmiy manbalar:** SRC-051 · **Bogʻliq:** **M45**, **M48**, M42

---

#### M21-007 · API ToS: Telegramning asosiy ishlashiga aralashish taqiqlangan
**Xavf:** T0 · **Holat:** DRAFT

API ToS ning 1-boʻlimi mijoz ishlab chiquvchilariga aniq talablar qoʻyadi: [E2|SRC-050]

- **1.1** Telegram — maxfiylikka yoʻnaltirilgan platforma; mijozlar foydalanuvchi
  maxfiyligini eng yuqori darajada himoya qilishi va **Security Guidelines** ga rioya
  qilishi shart.
- **1.3** Asosiy Telegram ilovalarining **barcha asosiy funksiyalari** sizning ilovangizda
  ham **toʻgʻri ishlashi** kerak. **Boshqa mijoz foydalanuvchilarini** kontentni koʻrish
  uchun sizning ilovangizni yuklab olishga **majburlash taqiqlanadi**.
- **1.4** Asosiy funksiyalarga **aralashish taqiqlanadi**. Hujjat misollarni sanaydi:
  - foydalanuvchi **xabarisiz va roziligisiz** uning nomidan amal bajarish;
  - **oʻz-oʻzini yoʻq qiluvchi** kontentning yoʻqolishiga toʻsqinlik qilish;
  - **oxirgi faollik va onlayn** holatining toʻgʻri koʻrsatilishiga toʻsqinlik qilish;
  - xabarlarning **«oʻqildi»** holatini buzish (hujjatda aynan **«ghost mode»** deb
    atalgan);
  - **«yozmoqda»** holatining yuborilishi yoki koʻrsatilishiga toʻsqinlik qilish.

**Nega bu muhim?** Koʻpchilik «Telegram modifikatsiyalari» aynan shu bandlarni buzadi —
ya’ni ular **rasmiy shartlarga zid** (M48).

**Rasmiy manbalar:** SRC-050 · **Bogʻliq:** **M48**, **M45**, M02

---

#### M21-008 · API ToS 1.5: AI uchun ma’lumot yigʻish taqiqlangan
**Xavf:** T0 · **Holat:** DRAFT

ToS ning 1.5-bandi alohida turadi: Telegram API dan foydalanish **Content Licensing and AI
Scraping** shartlariga ham boʻysunadi. Shunga koʻra, Telegram platformasidan olingan
ma’lumotlardan **sun’iy intellekt va mashinani oʻrgatish modellarini oʻqitish, sozlash,
ishlab chiqish yoki joylashtirish** uchun foydalanish, ularga kirish yoki ularni
**agregatsiya qilish taqiqlanadi**. [E2|SRC-050]

**Amaliy ma’no:** «Telegram kanallaridan ma’lumot yigʻib model oʻqitaman» degan loyiha
rasmiy shartlarga zid. Bu — texnik emas, **huquqiy** chegara.

**Rasmiy manbalar:** SRC-050 · **Bogʻliq:** M47 (integratsiyalar), M48

---

#### M21-009 · API ToS: shaffoflik va brend qoidalari
**Xavf:** T0 · **Holat:** DRAFT

ToS ning 2-boʻlimi: [E2|SRC-050]
- **2.1** Har bir ilova **oʻz `api_id`** sini olishi shart.
- **2.2** API bepul, lekin foydalanuvchilar ilovangiz **Telegram API dan foydalanishini va
  Telegram ekotizimining qismi ekanini** bilishi kerak — bu doʻkon tavsifida va ilova
  ichidagi tanishtiruvda **koʻrinarli** boʻlishi shart.
- **2.3** Chalkashlikning oldini olish uchun ilova **nomida «Telegram» soʻzi boʻlmasligi**
  kerak; istisno — «Telegram» soʻzidan oldin **«Unofficial»** tursa.
- **2.4** Rasmiy **Telegram logotipidan foydalanish mumkin emas** — brend ham, logotip ham
  **roʻyxatdan oʻtgan savdo belgisi**.

**Amaliy ma’no (mustaqil mijoz quruvchilar uchun):** oʻz nomingiz, oʻz logotipingiz va
ochiq-oydin «rasmiy emas» deb koʻrsatish — majburiy talab, xohish emas.

**Rasmiy manbalar:** SRC-050 · **Bogʻliq:** **M48**

---

#### M21-010 · Xatoliklar bilan ishlash
**Xavf:** T0 · **Holat:** DRAFT

Har bir xato ikki qismdan iborat: [E2|SRC-052]
- **Xato kodi** — HTTP statusiga oʻxshash son (majburiy);
- **Xato turi** — katta harfli satr, masalan `AUTH_KEY_UNREGISTERED` (ixtiyoriy).

**Toʻliq baza:** barcha metodlar qaytara oladigan RPC xatolarining **JSON roʻyxati**
`/api/errors.json` manzilida turadi — unda har bir xato kodi, matni va uni qaytarishi
mumkin boʻlgan metodlar roʻyxati bor. [E2|SRC-052]

**Mijozlarga talab:** [E2|SRC-052]
- lokal keshdagi ma’lumot asosida foydalanuvchini **taqiqlangan amaldan oldindan**
  qaytarish (xatoni kutib oʻtirmasdan);
- lekin server baribir har doim tekshiradi — shuning uchun **ikkala qatlam** ham kerak;
- xatolarning **lokalizatsiya qilingan** matnini koʻrsatish shart.

**Rasmiy manbalar:** SRC-052 · **Bogʻliq:** M24, M42, M49

---

#### M21-011 · Rate limit: FLOOD va kutish
**Xavf:** T0 · **Holat:** DRAFT

| Xato | Ma’nosi |
|---|---|
| **420 FLOOD** | metodni oʻsha parametrlar bilan chaqirishga ruxsat etilgan **maksimal urinishlar soni oshib ketdi** (masalan bitta raqamga koʻp SMS soʻrash) [E2\|SRC-052] |
| **`FLOOD_WAIT_%d`** | «Amalni takrorlashdan oldin %d soniya kuting» [E2\|SRC-052] |
| Slowmode xatosi | chatda sekin rejim yoqilgan: keyingi xabargacha kutish kerak [E2\|SRC-052] |

**Toʻgʻri xulq:** `FLOOD_WAIT_%d` kelganda **aynan shuncha soniya kutish** va keyin qayta
urinish; qayta urinishlarni ortib boruvchi kechikish bilan qilish. Bu — M42 dagi har bir
kod namunasining majburiy qismi (section 14.2).

**Rasmiy manbalar:** SRC-052 · **Bogʻliq:** **M42**, M25 (limitlar), M24

---

#### M21-012 · Gateway API †
**Xavf:** **T3 — toʻlov** (men hech narsa sotib olmayman, H13) · **Holat:** DRAFT

**Nima bu?** Biznes, ilova yoki sayt foydalanuvchining telefon raqamini **SMS oʻrniga
Telegram orqali** tasdiqlashi mumkin; kod foydalanuvchiga Telegram ichidagi **maxsus
chatda** yetkaziladi. [E2|SRC-049, SRC-054]

**Rasmiy da’volar:** [E2|SRC-054]
- yetkazilgan har bir kod uchun **$0,01**; [LIM-051]
- SMS orqali tasdiqlash hujjatga koʻra **50 barobargacha qimmatroq** turishi mumkin; [LIM-052]
- **bepul sinov muhiti** bor — majburiyatsiz sinab koʻrish mumkin;
- batafsil statistika va «auditoriya qurish» imkoniyatlari ham reklama qilinadi.

**Loyiha qoidasi:** narxlar **marketing sahifasidan** olingan — ular oʻzgarishi mumkin;
har safar qayta tekshiriladi (section 5.5). Shartlar — SRC-055. Men hech qanday xizmatni
**ulamayman va toʻlamayman** (H13).

**Limitlar:** LIM-051, LIM-052 · **Rasmiy manbalar:** SRC-054, SRC-055 · **Bogʻliq:** **M34**, M27

---

#### M21-013 · Telegram Login va Widgetlar →M34
Saytga Telegram orqali kirish tugmasi va boshqa **Telegram Widget** lari mavjud. [E2|SRC-049]
Texnik oqim va URL avtorizatsiyasi — **M34**; integratsiya namunalari — **M47**.

---

#### M21-014 · Boshqa API yoʻnalishlari (stublar)
| Yoʻnalish | Uy moduli |
|---|---|
| Mini Apps API / Web Apps | **M08**, **M43** |
| Payments API va Stars | **M27** |
| Telegram Passport | **M35** |
| Statistika API | **M46** |
| Stikerlar va mavzular API si | **M14**, **M16** |

Bu modul **kirish nuqtasi** vazifasini bajaradi — tafsilotlar tegishli modullarda (section 15.0).

---

#### M21-015 · SDK lar, kutubxonalar va sinov
**Xavf:** T0 · **Holat:** DRAFT · **Dalil darajasi: qisman `NOT VERIFIED·E5`**

**Tasdiqlangan:** TDLib — rasmiy kutubxona va u **istalgan tilda** ishlatilishi mumkin
(M21-004). [E2|SRC-053]

**Tekshirilishi kerak:** rasmiy SDK lar roʻyxati, sinov muhiti (test DC) tartibi va
joylashtirish boʻyicha rasmiy tavsiyalar bu sahifalarda **toʻliq topilmadi** →
`NOT VERIFIED·E5`; ular **M49** (sinov va diagnostika) va **M42** bilan birga ochiladi.

**Qoida (section 14.2):** bu loyihada kod namunalari **haqiqiy token bilan** Telegram
metodlariga murojaat qilmaydi — mock yoki rasmiy sinov muhiti ishlatiladi.

**Bogʻliq:** **M42**, **M49**, M07

---

#### M21-016 · Uchinchi tomon kutubxonalari va userbotlar
**Xavf:** T0 (ogohlantirish) · **Holat:** DRAFT

MTProto uchun uchinchi tomon kutubxonalari mavjud (ular **M48** da sanab oʻtiladi).
Lekin ularni **foydalanuvchi akkauntini avtomatlashtirish** uchun ishlatish:

- rasmiy hujjatga koʻra **kuzatuv ostiga olinishga** olib keladi; [E2|SRC-051]
- suiiste’mol boʻlsa — **abadiy ban**; [E2|SRC-051]
- ToS 1.4 ni buzishi mumkin (roziliksiz amallar, «ghost mode» va b.). [E2|SRC-050]

**Shuning uchun (H6):** bu ensiklopediya userbot yozishni oʻrgatmaydi. Avtomatlashtirish
kerak boʻlsa — **Bot API** ishlatiladi (M07, M42): u xavfsiz, rasmiy va qoidalarga mos.

**Rasmiy manbalar:** SRC-050, SRC-051 · **Bogʻliq:** **M48**, **M42**, M45

---

### Seed qoplamasi (section 15)
Telegram APIs → M21-001 · Bot API → M21-002 →M07 · MTProto → M21-003 →M41 · TDLib →
M21-004 · Telegram Login → M21-013 →M34 · Mini Apps API → M21-014 →M08 · Telegram Passport →
→M35 · Payment APIs → →M27 · API Authentication → M21-005 (+ oqim →M34) · API Methods /
API Objects → M21-010 + →M41 · API Errors → M21-010 · Rate Limits → M21-011 ·
Developer Documentation → M21-001 · SDKs → M21-015 · Testing / Deployment → M21-015
(`NOT VERIFIED`) →M49 · API terms → M21-007, M21-008, M21-009 · `api_id`/`api_hash` →
M21-005 · † Gateway API → M21-012.
**Qoʻshimcha topilgan:** API suiiste’moli uchun **ban va kuzatuv** qoidalari (M21-006),
**AI uchun ma’lumot yigʻish taqiqi** (M21-008), brend va nom qoidalari (M21-009),
userbotlar boʻyicha rasmiy asos (M21-016).


### [practical_examples.md]

## M21 — amaliy mashqlar

**Qoida (H1, H6, H14):** bu mashqlarda **`api_hash` yoki bot tokeni koʻrsatilmaydi** va
**userbot yozilmaydi**. Men `my.telegram.org` ga kirmayman va sizning kalitlaringizni
soʻramayman. Kod namunalari sirlarni faqat **muhit oʻzgaruvchisidan** oladi.

---

### Boshlangʻich — «Qaysi API kerakligini hal qilish»

**Maqsad:** loyihangiz uchun toʻgʻri yoʻlni tanlash va buni asoslash.

1. Oʻzingizning (yoki xayoliy) loyihangizni bir jumlada yozing. Masalan: «guruhga
   kelgan savollarga avtomatik javob beradigan yordamchi».
2. `features.md` dagi M21-001 jadvalidan foydalanib, toʻgʻri API ni tanlang.
3. Tanlovingizni **uch sabab** bilan asoslang (masalan: telefon raqami kerak emas,
   MTProto bilish shart emas, Payments API bor).
4. Agar «foydalanuvchi akkaunti kerak» degan xulosaga kelsangiz — **toʻxtang** va
   M21-006 ni qayta oʻqing: nega bu yoʻl xavfli?

**Kutilgan natija:** yozma qaror va uch sabab.

**Qanday tekshiriladi:** savolga javob bering — «agar ertaga 10 000 foydalanuvchi
qoʻshilsa, bu yoʻl ishlaydimi?»

---

### Oʻrta — «Sirlarni toʻgʻri saqlash»

**Maqsad:** `api_hash` va tokenni xavfsiz saqlash odatini shakllantirish.
**Diqqat:** bu mashqda hech qanday haqiqiy kalit **chatga yoki hujjatga** yozilmaydi.

1. Loyiha papkangizda `.env.example` fayl yarating va unga **faqat placeholder** yozing:
   ```
   API_ID=<API_ID>
   API_HASH=<API_HASH>
   BOT_TOKEN=<BOT_TOKEN>
   ```
2. `.gitignore` ga `.env` ni qoʻshing va buni `git status` bilan tasdiqlang.
3. Kodda qiymatlarni **faqat** muhit oʻzgaruvchisidan oqizing (hech qachon toʻgʻridan-toʻgʻri
   matn sifatida emas).
4. Loglaringizni tekshiring: token yoki hash **hech qachon** logga chiqmasligi kerak.
5. Agar kalit tasodifan git ga tushgan boʻlsa: uni **bekor qiling** (bot uchun — BotFather
   orqali, bu T3 va faqat siz bajarasiz) va yangisini oling. Faylni oʻchirish **yetarli
   emas** — u tarixda qoladi.

**Kutilgan natija:** `.env` git da koʻrinmaydi; `.env.example` da faqat placeholderlar.

**Qanday tekshiriladi:** `git status` da `.env` boʻlmasligi va `git log -p` da kalit
chiqmasligi.

---

### Ilgʻor — «Xatolar va rate limitni toʻgʻri qayta ishlash»

**Maqsad:** `FLOOD_WAIT` va boshqa xatolarga chidamli kod yozish mantigʻini tushunish.

1. `/api/errors.json` ni oching va **beshta** xatoni tanlang (masalan `AUTH_KEY_UNREGISTERED`,
   `FLOOD_WAIT_%d`, slowmode xatosi).
2. Har biri uchun **uch savol**ga javob yozing: qachon chiqadi? foydalanuvchiga nima deb
   koʻrsatiladi? dastur nima qilishi kerak (kutish, qayta urinish, toʻxtash)?
3. `FLOOD_WAIT_%d` uchun **kutish mantigʻini** loyihalang: aynan koʻrsatilgan soniya kutish
   + keyingi urinishlarda ortib boruvchi kechikish.
4. `420 FLOOD` holatini alohida ajrating: bu — urinishlar soni oshib ketgani (M21-011).
5. **Lokalizatsiya:** har bir xato uchun oʻzbekcha matn yozing (hujjat buni talab qiladi).
6. Kodni **mock** bilan sinang — haqiqiy token bilan Telegram metodlariga murojaat
   qilmang (section 14.2).

**Kutilgan natija:** beshta xato uchun qayta ishlash jadvali va oʻzbekcha matnlar.

**Qanday tekshiriladi:** mock testda `FLOOD_WAIT_5` qaytganda dastur **5 soniya** kutishi
kerak, darhol qayta urinmasligi.

**Eslatma (H6):** bu mashqlarning hech birida foydalanuvchi akkaunti avtomatlashtirilmaydi.
Avtomatlashtirish kerak boʻlsa — Bot API (M07, M42).


### [quiz.md]

## M21 — test (10 savol)

1. Telegram ishlab chiquvchilarga qanday uch xil API ni taklif qiladi (+ toʻrtinchisi)?
2. Bot API ning asosiy texnik qulayligi nimada?
3. TDLib qanday vazifalarni oʻz zimmasiga oladi va lokal ma’lumot qanday himoyalanadi?
4. `api_id` va `api_hash` qayerdan olinadi va ular bilan qanday muomala qilinadi?
5. API ni suiiste’mol qilganda nima boʻladi?
6. Rasmiy boʻlmagan mijoz orqali kirgan akkauntlarga nima qilinadi?
7. API ToS «ghost mode» haqida nima deydi?
8. Telegram ma’lumotlaridan AI model oʻqitish mumkinmi?
9. Ilova nomi va logotipi boʻyicha qanday qoidalar bor?
10. `FLOOD_WAIT_%d` va `420 FLOOD` farqi nimada?

---

### Javoblar kaliti

1. **Bot API**, **Telegram API (MTProto)** va **TDLib**; qoʻshimcha ravishda **Gateway API**
   (SMS oʻrniga tasdiqlash kodlari). [M21-001]
2. **MTProto shifrlashni bilish shart emas** — **oraliq server** barcha shifrlash va aloqani
   bajaradi, siz sodda **HTTPS** interfeysi bilan ishlaysiz. Bundan tashqari botga
   qoʻshimcha telefon raqami kerak emas. [M21-002]
3. Tarmoq tafsilotlari, **shifrlash** va **lokal ma’lumot saqlash**. Lokal ma’lumot
   **foydalanuvchi bergan kalit** bilan shifrlanadi. [M21-004]
4. `my.telegram.org` → «API development tools». Ular **parol darajasidagi sir**: git ga
   qoʻshilmaydi, skrinshotga tushmaydi, faqat muhit oʻzgaruvchisida saqlanadi. ToS 2.1 ga
   koʻra **har bir ilova oʻzinikini** olishi shart. [M21-005, M21-009]
5. Flood, spam yoki **soxta obunachi/koʻrish sonlari** uchun — **abadiy ban**. Barcha API
   mijoz kutubxonalari nazorat ostida. [M21-006]
6. Ular **avtomatik ravishda kuzatuv ostiga** olinadi (ToS buzilishining oldini olish
   uchun). [M21-006]
7. Bu **taqiqlangan**: xabarlarning «oʻqildi» holatini buzish aniq misol sifatida
   keltirilgan. Shuningdek roziliksiz amallar, oʻz-oʻzini yoʻq qiluvchi kontentni saqlab
   qolish, «oxirgi faollik» va «yozmoqda» holatlariga aralashish ham taqiqlangan. [M21-007]
8. **Yoʻq.** ToS 1.5: Telegram platformasidan olingan ma’lumotlardan AI va mashinani
   oʻrgatish modellarini **oʻqitish, sozlash yoki ishlab chiqish taqiqlanadi**. [M21-008]
9. Nomda **«Telegram» boʻlmasligi** kerak (istisno: oldidan «Unofficial»); rasmiy
   **logotip ishlatilmaydi**; foydalanuvchi ilovangiz Telegram API dan foydalanishini
   **koʻrinarli** joyda bilishi shart. [M21-009]
10. **`FLOOD_WAIT_%d`** — «%d soniya kuting» degan koʻrsatma; **420 FLOOD** — metodni
    oʻsha parametrlar bilan chaqirishga ruxsat etilgan **maksimal urinishlar soni** oshib
    ketgani. [M21-011]

**Baholash:** 9–10 — ilgʻor · 6–8 — oʻrta · 0–5 — `guide.md` ni qaytadan oʻqing.


### [references.md]

## M21 — Rasmiy manbalar (References)

> Tier A. `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-049 | https://core.telegram.org/ | Uchta API ning taqsimoti, Bot API ning oraliq serveri, TDLib va Gateway tavsifi, Widgetlar | Oʻqildi 2026-11-26 (HTTP 200, «Telegram APIs») |
| SRC-050 | https://core.telegram.org/api/terms | API Terms of Service: maxfiylik, asosiy funksiyalarga aralashish taqiqi («ghost mode»), **AI uchun ma’lumot yigʻish taqiqi**, shaffoflik va brend qoidalari | Oʻqildi 2026-11-26 (HTTP 200, «Telegram API Terms of Service») |
| SRC-051 | https://core.telegram.org/api/obtaining_api_id | `api_id`/`api_hash` olish qadamlari; **nazorat, ban va kuzatuv** ogohlantirishlari | Oʻqildi 2026-11-26 (HTTP 200, «Creating your Telegram Application») |
| SRC-052 | https://core.telegram.org/api/errors | Xato kodi va turi, `errors.json` bazasi, lokal tekshiruv va lokalizatsiya talabi, `420 FLOOD` va `FLOOD_WAIT_%d` | Oʻqildi 2026-11-26 (HTTP 200, «Error handling») |
| SRC-053 | https://core.telegram.org/tdlib | TDLib afzalliklari: krossplatforma, koʻp tilli, 24 000+ bot, tartib kafolati, lokal shifrlash | Oʻqildi 2026-11-26 (HTTP 200, «Telegram Database Library») |
| SRC-054 | https://core.telegram.org/gateway | Gateway API: narx ($0,01), SMS bilan taqqoslash, bepul sinov muhiti | Oʻqildi 2026-11-26 (HTTP 200). **Marketing sahifasi** — narxlar oʻzgaruvchan |
| SRC-055 | https://telegram.org/tos/gateway | Gateway xizmatining shartlari | Tekshirildi 2026-11-26 (HTTP 200, «Terms of Service for Telegram Gateway»). Mazmuni **M27/M34** bilan birga ochiladi |

### Tasdiqlangan (E2)
Uchta API ning vazifasi va bepulligi · Bot API da oraliq server va HTTPS interfeysi, botga
telefon raqami kerak emasligi · TDLib ning krossplatformaligi, koʻp tilliligi, **24 000+
faol bot**, yangilanishlar tartibi kafolati va **foydalanuvchi kaliti bilan lokal shifrlash** ·
`api_id` olish qadamlari va `my.telegram.org` · **API kutubxonalarining nazorat ostida
ekani**, flood/spam/soxta sonlar uchun **abadiy ban**, rasmiy boʻlmagan mijozlar orqali
kirgan akkauntlarning **kuzatuvga olinishi** · ToS 1.3/1.4 (asosiy funksiyalarga aralashish
taqiqi, **«ghost mode»**), ToS 1.5 (**AI uchun ma’lumot yigʻish taqiqi**), ToS 2.1–2.4
(oʻz `api_id`, shaffoflik, nomda «Telegram» taqiqi, logotip taqiqi) · xato kodi va turi,
`errors.json`, lokalizatsiya talabi · `420 FLOOD` va `FLOOD_WAIT_%d` · Gateway narxi va
bepul sinov muhiti.

### Tekshirilishi kerak (NOT VERIFIED)
- Rasmiy **SDK lar** roʻyxati va sinov muhiti (test DC) tartibi → **M49**, **M42**.
- Joylashtirish (deployment) boʻyicha rasmiy tavsiyalar → **M42**.
- Gateway narxining joriy holati (marketing sahifasi — section 5.5 boʻyicha qayta tekshiriladi).
- `telegram.org/tos/gateway` ning toʻliq mazmuni (faqat sarlavha tasdiqlandi).
- Bot API ning **lokal serveri** (self-hosted Bot API) → **M42**, **M44**.

Hammasi `REPORTS/missing_features.md` da qayd etilgan.



---

