# M27 — amaliy mashqlar

> **H13 — bu boʻlimning asosiy qoidasi.** Bu modulda **pul sarflaydigan mashq
> yoʻq**. Barcha mashqlar **T0** (faqat qarash) yoki hujjat bilan ishlash.
> Toʻlov oynasi ochilsa — **bekor qilinadi**.
>
> **Men bajarmaydigan amallar (T3):** Stars sotib olish, toʻldirish, sovgʻa qilish,
> obuna ochish, pul yechish, hamyon ulash, reklama toʻlovi. Siz ularni xohlasangiz
> **oʻzingiz** qilasiz — men faqat hujjatni koʻrsataman.

---

## Boshlangʻich — «Menda Stars bormi?» (faqat qarash)

**Maqsad:** mintaqaviy cheklov sizga tegadimi yoki yoʻqligini bilish (M27-002).

1. Telegram sozlamalarini oching va **Stars** (yoki «My Stars») boʻlimini **izlang**. · **T0**
2. Boʻlim **koʻrinmasa** — bu nosozlik **emas**: hujjatga koʻra mijoz
   `stars_purchase_blocked` boʻlsa Stars qoʻllab-quvvatlashini **oʻchiradi**. [E2|SRC-071]
3. Desktopda koʻrinmasa, rasmiy mobil ilovada tekshirib koʻring — ToS Stars
   integratsiyasi **asosiy** mijozlarda borligini yozadi. [E2|SRC-076]

**Kutilgan natija:** «yoʻq» ham **javob** — va u hujjat bilan tushuntiriladi.
**Qaytarish:** hech narsa oʻzgarmaydi.

---

## Boshlangʻich — «Yakuniylik qoidasini oʻqib chiqish»

**Maqsad:** eng qimmat xatoni oldini olish.

1. `features.md` dagi **M27-019** va **M27-020** kartalarini oʻqing.
2. Uchta jumlani oʻzingiz uchun yozib qoʻying: xaridlar **yakuniy** · hisob oʻchirilsa
   balans **yoʻqoladi** · Telegram Starsni **ushlab qolishi** mumkin. [E2|SRC-076]
3. Oʻzingizga qoida belgilang: **bir martada qancha** Stars sotib olaman?

**Kutilgan natija:** «ehtimol kerak boʻladi» degan xarid odati yoʻqoladi.

---

## Oʻrta — «Pullik xabar: kim toʻlamaydi?» (jadval mashqi)

**Maqsad:** M27-016 dagi istisnolarni yoddan bilish — bu sozlamani **yoqishdan
oldin** kerak.

1. Qogʻozga ikki ustun chizing: **toʻlaydi** / **toʻlamaydi**.
2. Quyidagilarni joylashtiring: kontaktim · men birinchi yozgan odam · butunlay
   notanish odam · superguruh admini · maxfiylik roʻyxatiga qoʻshgan odam.
3. Javobni M27-016 bilan solishtiring. [E2|SRC-074]
4. Keyin savolga javob bering: pullik xabarni yoqish uchun **nima** kerak?
   (javob: `stars_paid_messages_available` **va Premium**) [E2|SRC-074]

**Kutilgan natija:** sozlamani yoqqanda **kim yoza olmay qolishini** oldindan
bilasiz — bu eng koʻp uchraydigan afsuslanish sababi.

---

## Oʻrta — «85% ni ikki manbadan tekshirish» (dalil mashqi)

**Maqsad:** loyihaning asosiy usulini (ikki manbani solishtirish) oʻzingiz bajarish.

1. `api/paid-messages` sahifasini oching va **formulani** toping:
   `stars_paid_message_commission_permille / 1000`. [E2|SRC-074]
2. `telegram.org/tos/stars` ning **6.5** boʻlimini oching va **aniq sonni** toping. [E2|SRC-076]
3. Ikkisini solishtiring: API **formulani**, ToS **sonni** beradi — natija **85%**.
4. Savol: komissiya necha foiz? (javob: **15%**)

**Kutilgan natija:** bitta fakt **ikki** manbada tasdiqlanadi — bu loyihadagi
eng ishonchli dalil shakli (LIM-076).

---

## Oʻrta — «Kurs farqini topish» (hujjat mashqi)

**Maqsad:** M27-013 ni oʻzingiz tasdiqlash.

1. `api/stars` sahifasida **`stars_usd_sell_rate_x1000`** ni toping.
2. Xuddi shu sahifada **`stars_usd_withdraw_rate_x1000`** ni toping.
3. Savol: nega **ikki** alohida parametr bor?

**Javob:** sotib olish narxi va yechib olish qiymati **bir xil emas**. [E2|SRC-071]
**Xulosa:** «Stars sotib olib, keyin yechib olaman» — teng ayirboshlash emas.
**Diqqat:** aniq sonlar serverda va `NOT VERIFIED` (LIM-086, LIM-087).

---

## Ilgʻor — «Obuna davrini tekshirish»

**Maqsad:** LIM-075 ni hujjatdan tasdiqlash.

1. `api/subscriptions` sahifasini oching.
2. `period` uchun **ruxsat etilgan** qiymatni toping.
3. Hisoblab koʻring: `30*24*60*60` = ?

**Javob:** **2 592 000** soniya, ya’ni **30 kun** — va hujjatga koʻra bu **yagona**
ruxsat etilgan davr. [E2|SRC-075]
**Amaliy ma’nosi:** «haftalik» yoki «yillik» kanal obunasi — hozircha **yoʻq**.

---

## Ilgʻor — «Pul yechish shartlari roʻyxati» (tayyorgarlik mashqi)

**Maqsad:** kanal yoki bot egasi boʻlsangiz, shartlarni **oldindan** bilish.

1. M27-012 dagi toʻrt shartni roʻyxat qilib yozing: **egasi** boʻlish ·
   balans **minimumdan** katta · `withdrawal_enabled` flagi · **2SV** yoqilgan. [E2|SRC-071]
2. Oxirgi shartni **bugun** bajaring: 2SV ni yoqing (M02). · **T2**, **siz** qilasiz
3. Eslatma: yechish **Fragment** sahifasida **TON hamyon manzilini** kiritishni
   talab qiladi. [E2|SRC-071]

> **Men bu amalni bajarmayman** (T3, H13). 2SV parolini ham **soʻramayman** (H1).

**Kutilgan natija:** daromad paydo boʻlganda **kutish** emas, tayyor boʻlish.

---

## Ilgʻor — «Toʻlov xatolarini tanib olish»

**Maqsad:** M27-008 va M27-011 dagi xatolarni **kelib chiqishi** bilan bilish.

Jadvalni toʻldiring (javoblar `guide.md` da):

| Belgi | Sabab | Nima qilinadi |
|---|---|---|
| «Forma eskirdi» | ? | ? |
| «Balans yetarli emas» | ? | ? |
| Bot javob bermadi, toʻlov bekor boʻldi | ? | ? |
| Tugmani ikki marta bosdim | ? | ? |

**Oxirgi qatorning javobi muhim:** bir xil `form_id` bilan ikkinchi marta
yuborilganda tranzaksiya **takrorlanmaydi**. [E2|SRC-072]
