# M21 — DEVELOPER PLATFORM · funksiya kartalari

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

### M21-001 · Telegramning uchta API si (+ Gateway)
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

### M21-002 · Bot API — eng oson yoʻl →M07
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

### M21-003 · Telegram API (MTProto) — oʻz mijozingiz →M41
**Xavf:** T0 · **Holat:** DRAFT

Bu API bilan **oʻzingizning Telegram mijozingizni** qurish mumkin; hujjat uni «barcha
ishlab chiquvchilar uchun 100% ochiq» deb ta’riflaydi. [E2|SRC-049]

Lekin bu — **eng koʻp mas’uliyat** talab qiladigan yoʻl: shifrlash, seanslar, xatolar va
ToS talablari sizning zimmangizda (M21-006, M21-007). Protokolning oʻzi — **M41**.

**Rasmiy manbalar:** SRC-049 · **Bogʻliq:** **M41**, **M48**

---

### M21-004 · TDLib — tayyor kutubxona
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

### M21-005 · `api_id` va `api_hash` olish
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

### M21-006 · Kuzatuv va ban: API ni suiiste’mol qilish oqibatlari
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

### M21-007 · API ToS: Telegramning asosiy ishlashiga aralashish taqiqlangan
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

### M21-008 · API ToS 1.5: AI uchun ma’lumot yigʻish taqiqlangan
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

### M21-009 · API ToS: shaffoflik va brend qoidalari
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

### M21-010 · Xatoliklar bilan ishlash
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

### M21-011 · Rate limit: FLOOD va kutish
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

### M21-012 · Gateway API †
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

### M21-013 · Telegram Login va Widgetlar →M34
Saytga Telegram orqali kirish tugmasi va boshqa **Telegram Widget** lari mavjud. [E2|SRC-049]
Texnik oqim va URL avtorizatsiyasi — **M34**; integratsiya namunalari — **M47**.

---

### M21-014 · Boshqa API yoʻnalishlari (stublar)
| Yoʻnalish | Uy moduli |
|---|---|
| Mini Apps API / Web Apps | **M08**, **M43** |
| Payments API va Stars | **M27** |
| Telegram Passport | **M35** |
| Statistika API | **M46** |
| Stikerlar va mavzular API si | **M14**, **M16** |

Bu modul **kirish nuqtasi** vazifasini bajaradi — tafsilotlar tegishli modullarda (section 15.0).

---

### M21-015 · SDK lar, kutubxonalar va sinov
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

### M21-016 · Uchinchi tomon kutubxonalari va userbotlar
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

## Seed qoplamasi (section 15)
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
