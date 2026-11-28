# M31 — Amaliy mashqlar

> **H13 / H14.** Bu mashqlarning **hech biri** men tomonidan bajarilmadi.
> Boost berish, giveaway ochish va gift code ishlatish — **pul** va **boshqa
> odamlar** bilan bogʻliq amallar. Shuning uchun:
> - **pul sarflaydigan mashq yoʻq** — barchasi **oʻqish** va **hisob-kitob**;
> - oʻz kanalingizda yoki test kanalida bajariladi;
> - boshqa odamlarning ismlari yozib olinmaydi (H7).

---

## 1-mashq (boshlangʻich) · «Qancha qoldi» ni **manbadan** oʻqish

**Maqsad:** daraja chegarasi haqidagi da’volarni tekshirishni oʻrganish.

**Qadamlar**
1. Oʻzingiz **admin** boʻlgan kanalni oching (yoki yangi test kanali yarating).
2. Kanal nomini bosib ma’lumot sahifasiga oʻting va **boost** boʻlimini toping.
3. Yozib oling: joriy **daraja**, jami **boost**, «keyingi darajaga qancha
   qoldi» soni.
4. Endi internetdan «Telegram boost levels table» qidiring va topilgan sonni
   oʻz kanalingiz koʻrsatgan son bilan solishtiring.

**Kutilgan natija:** 3-qadamdagi son — `next_level_boosts` (M31-005).
4-qadamdagi jadval unga **mos kelishi shart emas**: rasmiy hujjat daraja
chegarasini **bermaydi** (M31-006).

**Tekshirish usuli:** `features.md` M31-006 kartasini oʻqing. Agar topgan
jadvalingiz rasmiy manbaga havola bermasa — u **E4/E5**, ya’ni dalil emas.

**Nega muhim:** bu loyihaning asosiy koʻnikmasi — **son bor** va **son
tasdiqlangan** ikki boshqa narsa.

---

## 2-mashq (oʻrta) · Giveaway **rejasini** hisoblash (pul sarflamasdan)

**Maqsad:** M31-021 dagi xatoga tushmaslik.

**Qadamlar**
1. Kanalingizning **hozirgi** obunachilar sonini yozib oling — buni `N` deysiz.
2. Quyidagi jadvalni toʻldiring (faqat qogʻozda yoki Saqlangan xabarlarda):

   | Savol | Sizning javobingiz |
   |---|---|
   | Nechta gʻolib boʻladi? (`users`) | |
   | `users` < `N` mi? | |
   | Qaysi davlatlar? (max **10**) | |
   | Qoʻshimcha kanal shart boʻladimi? (max **10**) | |
   | Muddat necha kun? (max **31**) | |
   | Faqat yangi obunachilar uchunmi? | |

3. Kanal **nechta boost** olishini hisoblang:
   `gʻoliblar soni × 4` (Premium giveaway standarti, M31-018).
4. Hisoblangan boost sonini 1-mashqdagi «qancha qoldi» soni bilan solishtiring:
   giveaway kanalni **qaysi darajaga** chiqaradi?

**Kutilgan natija:** 2-qadamdagi «`users` < `N` mi?» javobi **ha** boʻlishi
kerak. Yoʻq boʻlsa, Stars giveawayda qolgan Stars qaytariladi (M31-021), Premium
giveawayda esa `unclaimed_count` oʻsadi.

**Tekshirish usuli:** M31-015, M31-016, M31-018, M31-021 kartalari.

> **Toʻlov qilmang.** Bu mashq **faqat reja**. Toʻlov oynasi chiqsa — **bekor
> qiling** (H13).

---

## 3-mashq (ilgʻor) · Imkoniyatlarni **standart** chegaralar bilan xaritalash

**Maqsad:** «standart qiymat» va «jonli qiymat» farqini amalda koʻrish.

**Qadamlar**
1. `features.md` ning **M31-007** jadvalidan oʻzingizga kerakli **uchta**
   imkoniyatni tanlang (masalan: emoji status, oʻz foni, avtotarjima).
2. Har biri uchun **standart** darajani yozib oling (8, 10, 3).
3. Kanalingizdagi **joriy** darajani yozing va farqni hisoblang.
4. Endi kanal interfeysida shu uchta imkoniyatni izlang: Telegram
   **qulf** yonida qaysi darajani koʻrsatadi?
5. Interfeysdagi son **standart** bilan mos keldimi?

**Kutilgan natija:** mos kelishi **ehtimol**, lekin kafolat emas — darajalar
server konfiguratsiyasidan keladi (M31-007, VR-046).

**Tekshirish usuli:** agar farq topsangiz, bu qimmatli **E1 kuzatuv**:
`ASSETS/limits.csv` dagi tegishli `LIM-###` qatorining izohiga «jonli qiymat
YYYY-MM-DD da X edi» deb yozib qoʻying — **`value` ustunini
oʻzgartirmasdan** (standart ≠ jonli).

**Qoʻshimcha (ixtiyoriy):** superguruhda `boosts_unrestrict` sozlamasini
**oʻqing** (qiymatini **oʻzgartirmasdan**) — 1–8 diapazonida qaysi son
qoʻyilgan? (M31-009)

---

## Nima qilinmaydi (va nega)

| Amal | Nega mashq emas |
|---|---|
| Boost berish | Premium talab qiladi va slot **sovitish muddatiga** tushadi (M31-004) |
| Giveaway ochish | **pul** sarflaydi (H13) |
| Gift code ishlatish | kod — **sir** (H1), va obunani faollashtiradi |
| Boost berganlar roʻyxatini ochish | boshqa odamlarning **ismlari** (H7) |
| Reklamani oʻchirish | **50-daraja** talab qiladi va faqat ega bajaradi (M31-010) |
