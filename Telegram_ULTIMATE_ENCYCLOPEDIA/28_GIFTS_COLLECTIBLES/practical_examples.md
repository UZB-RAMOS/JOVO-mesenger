# M28 — amaliy mashqlar

> **H13.** Bu modulda **pul sarflaydigan mashq yoʻq**. Sovgʻa sotib olish,
> aylantirish, crafting, auksion, sotish, oʻtkazish va TON ga chiqarish —
> **men bajarmaydigan** amallar (T3). Mashqlar **T0** (qarash) yoki hujjat bilan
> ishlash darajasida.
>
> Agar sizda sovgʻa **allaqachon** bor boʻlsa, uni **oʻzingiz** boshqarasiz — men
> faqat qoidalarni koʻrsataman.

---

## Boshlangʻich — «Sovgʻa sozlamalarini topish» (faqat qarash)

**Maqsad:** M28-002 dagi ikki sozlamani oʻz hisobingizda koʻrish.

1. Maxfiylik sozlamalarida **sovgʻalar** bilan bogʻliq boʻlimni izlang. · **T0**
2. Ikki narsani tekshiring: sovgʻa **tugmasi** koʻrinishi va **qaysi sovgʻa
   turlarini** qabul qilish. [E2|SRC-079]
3. Hech narsani **oʻzgartirmang** — bu faqat inventarizatsiya.

**Kutilgan natija:** sovgʻalar **maxfiylik** sozlamasi ekanini bilib olasiz —
koʻpchilik buni faqat «bezak» deb oʻylaydi.

---

## Boshlangʻich — «Aylantirish zararini hisoblash»

**Maqsad:** M28-004 ni raqamlar bilan tushunish.

1. Sovgʻalar roʻyxatidagi istalgan sovgʻaning **narxini** (Stars) yozib qoʻying. · **T0**
2. Shu sovgʻa uchun **`convert_stars`** qiymatini interfeysda izlang (odatda
   «Starsga aylantirish» tugmasida koʻrsatiladi).
3. Farqni hisoblang: `stars − convert_stars = ?`
4. Savol: bu farq **qayerga** ketadi va aylantirish qaytariladimi?

**Javob:** sovgʻa **butunlay yoʻq qilinadi** va `convert_stars` har doim sotib olish
narxidan **kam** boʻladi. [E2|SRC-079] Aylantirish **qaytarilmaydi**.
**Qoʻshimcha:** bu amal **Star rating** ni **tushiradi** (M27-006). [E2|SRC-071]

---

## Oʻrta — «Vaqt eshiklarini topish» (date gates)

**Maqsad:** M28-009, M28-008 va M28-013 dagi uchta sanani tushunish.

1. Kolleksiya sovgʻasi boʻlsa, uning tafsilotlarini oching. · **T0**
2. Uchta holatni tekshiring: **sotish** mumkinmi? **crafting** mumkinmi?
   **TON ga chiqarish** mumkinmi?
3. Agar birortasi **hozir** mumkin boʻlmasa, interfeys **sanani** koʻrsatishi kerak
   (`can_resell_at`, `can_craft_at`, `can_export_at`). [E2|SRC-079]

**Kutilgan natija:** yangi kolleksiya sovgʻasi bilan **darhol hamma narsa**
qilinmasligini oʻz koʻzingiz bilan koʻrasiz.
**Nega muhim:** «sotib boʻlmaydi, buzilgan» degan xulosa koʻp hollarda **xato**
boʻladi (M24).

---

## Oʻrta — «Crafting ehtimolini oʻqish»

**Maqsad:** crafting kafolatlangan **emasligini** tushunish (M28-008).

1. Bir xil turdagi ikki yoki uch kolleksiya sovgʻangiz boʻlsa, crafting
   interfeysini **ochib koʻring** — lekin **boshlamang**. · **T0**
2. Interfeysda **muvaffaqiyat foizini** toping.
3. Savol: foiz 100% dan kam boʻlsa, muvaffaqiyatsizlikda sovgʻalar nima boʻladi?

**Hujjat nima deydi:** har bir sovgʻaning `craft_chance_permille` ulushi bor va ular
**yigʻiladi**; ya’ni natija **ehtimollik** bilan hal boʻladi. [E2|SRC-079]
**Xulosa:** crafting — **tavakkal**; uni «yangilash» deb tushunmang.

---

## Oʻrta — «Himoyalangan taklif va himoyasiz savdo»

**Maqsad:** firibgarlikdan saqlanish yoʻlini bilish (M28-011).

1. `features.md` dagi M28-011 ni oʻqing.
2. Ikki yoʻlni solishtiring: **rasmiy taklif** (`sendStarGiftOffer`) va **chatda
   qoʻlda** savdo qilish.
3. Savol: qaysi biri hujjatda **himoyalangan** deb aytilgan?

**Javob:** rasmiy taklif tizimi — «Telegram tomonidan himoyalangan» va u ikki tomonni
**firibgarlikdan** saqlaydi. [E2|SRC-079]
**Qoida:** sovgʻani chatda **oldindan toʻlov** bilan savdo qilish taklifi —
firibgarlik belgisi (M45).

---

## Ilgʻor — «Kutish muddatlarini rejaga qoʻshish»

**Maqsad:** M28-017 dagi ikki sonni amalda hisobga olish.

1. Kanalingiz boʻlsa, **Monetization** boʻlimini **koʻrib** chiqing. · **T0**
2. Ikki sonni yozib qoʻying: **Gram → 2 kun**, **Stars → 21 kun**. [E2|SRC-081]
3. Oʻzingizga savol: 21 kun kechikish sizning rejangizga qanday ta’sir qiladi?

**Kutilgan natija:** «bugun tushdi — ertaga yechaman» degan taxmin yoʻqoladi.
**Qoʻshimcha:** ToS yechilmagan mukofotlarga **tugash sanasi** qoʻyilishi mumkinligini
yozadi — ya’ni **kechiktirish ham xavf**. [E2|SRC-081]

---

## Ilgʻor — «Manbani taxmin qilmaslik» (metodologiya mashqi)

**Maqsad:** M28-020 dagi saboqni oʻzingiz takrorlash.

1. `telegram.org/tos/stars` sahifasini oching.
2. **4-boʻlimda** «Terms of Service for Content Creators» havolasini toping.
3. Havolaning **haqiqiy manzilini** koʻring (ustiga bosmasdan ham koʻrinadi).
4. Endi taxmin qilingan manzilni sinab koʻring: `telegram.org/tos/content-creators`.

**Kutilgan natija:** taxmin qilingan manzil **boshqa hujjatni** (mahalliylashtirilgan
umumiy ToS ni) koʻrsatadi, haqiqiy manzil esa `tos/content-creator-rewards`. [E2|SRC-086, SRC-081]
**Saboq:** manzilni **taxmin qilmang** — manba sahifadagi **havolani** oling.

---

## Ilgʻor — «Kolleksiya username ini tekshirish»

**Maqsad:** M28-016 dagi texnik farqni koʻrish.

1. Oʻzingizning yoki tanishingizning profilida **bir nechta** username bormi?
2. Agar boʻlsa, qaysi biri **oddiy** (tahrirlanadigan), qaysi biri **kolleksiya**?
3. Hujjat nima deydi: kolleksiya username bogʻlangan boʻlsa, `username` maydoni
   **boʻsh** boʻladi va uning oʻrniga **`usernames` massivi** keladi; **birinchisi**
   asosiy sifatida koʻrsatiladi. [E2|SRC-080]
4. Eslatma: **oddiy** username ni **faolsizlashtirib boʻlmaydi**. [E2|SRC-080]

**Kutilgan natija:** «nega bu odamda ikkita @ bor?» degan savolga javob topasiz.
