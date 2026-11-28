# M33 — Amaliy mashqlar

> **Qaydlar.** Bu mashqlarning hech biri men tomonidan bajarilmadi.
> Tarjima platformasiga **kirilmadi** (T2 — yangi seans; H1 — kodlar
> koʻrilmaydi), interfeys tili **oʻzgartirilmadi** (T1/T2 — CR kerak),
> bot yaratilmadi. Mashqlar **siz uchun** yozilgan.

---

## 1-mashq (boshlangʻich) · Ikki «til» ni amalda ajratish

**Maqsad:** interfeys tili va xabar tarjimasini chalkashtirmaslik (M33-001).

**Qadamlar**
1. `Settings › Language` roʻyxatini **oching va oʻqing** — hech narsa
   **tanlamang**, Esc bilan chiqing (T0).
2. Roʻyxatda nechta til borligini va ularning nomlari **qaysi tilda**
   yozilganini yozib oling (inglizchami yoki tilning **oʻzida**?).
3. Endi chet tilidagi biror **ommaviy kanalni** oching (oʻz kanalingiz yoki
   biror rasmiy kanal).
4. Xabar ustida **tarjima** taklifi yoki menyusi bor-yoʻqligini tekshiring.
5. Ikki savolga javob yozing: 1-qadamdagi roʻyxat **nimani** oʻzgartiradi?
   4-qadamdagi tarjima **nimani** oʻzgartiradi?

**Kutilgan natija:** 2-qadamda tillar **oʻz nomida** koʻrinishi ehtimol —
bu `langPackLanguage.native_name` maydoni (M33-003). 5-qadam javobi:
1-qadam **ilovaning oʻz matnlarini**, 4-qadam **boshqalarning
xabarlarini** oʻzgartiradi.

**Tekshirish usuli:** `features.md` M33-001, M33-003.

> **Tilni almashtirmang.** Interfeys tilini oʻzgartirish — **CR** talab
> qiladigan oʻzgarish (M16-015, H3). Roʻyxatni **oʻqish** yetarli.

---

## 2-mashq (oʻrta) · Oʻzbek tilining holatini **aniqlash**

**Maqsad:** M33-023 dagi `NOT VERIFIED` ni yopish — bu loyihaga **yangi
dalil** qoʻshadi.

**A yoʻli — ilovada kuzatish (T0, eng oson)**
1. `Settings › Language` ni oching.
2. Roʻyxatda **oʻzbek tili** bormi? Qanday yozilgan («Oʻzbek», «Uzbek»,
   «Oʻzbekcha»)?
3. Yonida biror **belgi** bormi (masalan «beta»)?
4. Roʻyxatda **foiz** yoki «tarjima qilingan» koʻrsatkichi bormi?
5. Natijani yozib oling va Esc bilan chiqing — **tanlamang**.

**B yoʻli — API orqali (toʻliq javob, ilgʻor)**
6. `langpack.getLanguages` metodini chaqiradigan mijoz yoki kutubxona bilan
   tillar roʻyxatini oling.
7. `lang_code = uz` qatorini toping.
8. Undan toʻrt qiymatni yozib oling: `official`, `beta`, **`strings_count`**,
   **`translated_count`**.
9. Foizni hisoblang: `translated_count / strings_count × 100`.

**Kutilgan natija:** A yoʻli tilning **borligini** aytadi; B yoʻli
**qanchalik toʻliq** ekanini aytadi (M33-003).

**Tekshirish usuli:** topilgan sonlarni `REPORTS/verification_report.md` ga
yozing va `ASSETS/limits.csv` ga **yangi qator** qoʻshing (masalan
«Uzbek language pack completeness»), manba sifatida kuzatuv sanasini
koʻrsatib. **Son oʻzgaruvchan** — shuning uchun sanasiz yozilmaydi.

> **Platformaga kirmang** faqat shu mashq uchun. Kirish **yangi seans**
> yaratadi (T2) va kodlarni talab qiladi (H1). A yoʻli xuddi shu savolga
> javob beradi.

---

## 3-mashq (ilgʻor) · Bot buyruqlarini **oʻzbek tilida** lokalizatsiya qilish

**Maqsad:** M33-017 va M33-018 ni amalda tekshirish, va format ziddiyatini
koʻrish.

**Qadamlar (kod yozmasdan, faqat reja)**
1. Quyidagi jadvalni toʻldiring:

   | Savol | Javobingiz |
   |---|---|
   | `setMyCommands` ga qanday `language_code` beriladi? | |
   | `User.language_code` dan kelgan `uz-UZ` ni **qanday** ishlatasiz? | |
   | Oʻzbek buyruqlari qoʻyilmagan foydalanuvchi **nimani** koʻradi? | |
   | Guruhdagi izlash zanjiri **nechta** qadam? | |

2. Endi fallback zanjirini **qogʻozda** chizing: botingizda faqat
   `botCommandScopeDefault` + `uz` qoʻyilgan boʻlsa, **guruhda** qaysi
   qadamda topiladi?
3. Botingiz nomi va tavsifini oʻzbek tilida qoʻyish uchun **qaysi uch**
   metod kerakligini yozing (M33-019).
4. Oʻzbekcha maxsus nomni **oʻchirish** uchun nima yuboriladi?

**Kutilgan natija**
- 1-qadam: **ikki harfli** `uz` (ISO 639-1); `uz-UZ` dan `uz` **ajratib
  olinadi** — bu M33-017 dagi ziddiyat.
- 2-qadam: guruhda zanjir **12** qadam, `Default` + til esa **11-qadam**.
- 3-qadam: `setMyName`, `setMyDescription`, `setMyShortDescription`.
- 4-qadam: **boʻsh satr** (`empty string`).

**Tekshirish usuli:** M33-017, M33-018, M33-019.

> **Haqiqiy token bilan chaqirmang.** §14.2 boʻyicha bu loyihada haqiqiy
> token bilan metod chaqirilmaydi; token faqat muhit oʻzgaruvchisida
> (`<BOT_TOKEN>`) boʻladi (H1).

---

## 4-mashq (ixtiyoriy) · Tarjima taklifini **sinab koʻrish**

**Maqsad:** M33-013 dagi uch shartni kuzatish.

**Qadamlar**
1. Chet tilidagi biror **ommaviy** kanalni oching (oʻz test kanalingizga
   chet tilida **8 dan koʻp** xabar yozsangiz ham boʻladi).
2. Kamida **8** xabarni koʻrib chiqing.
3. Tarjima taklifi chiqdimi?
4. Agar chiqsa — ikki variant bormi: «tarjima qilish» va «bu tilni
   tarjima qilmaslik»?
5. **«Tarjima qilmaslik»** ni tanlamang — avval boshqa qurilmada shu
   chatni oching va taklif u yerda ham chiqadimi, tekshiring.

**Kutilgan natija:** 3-qadam Premium akkauntda chiqadi (M33-013);
Premiumsiz akkauntda **chiqmaydi**. 5-qadam `translations_disabled` ning
**barcha seanslarga** tarqalishini koʻrsatadi (M33-015) — ya’ni rad
etilganda boshqa qurilmada ham chiqmaydi.

**Tekshirish usuli:** M33-013, M33-015.

**Agar Premiumsiz boʻlsangiz:** 3-qadamda taklif **chiqmasligi** ham
qimmatli kuzatuv — u M33-013 ning «faqat Premium» shartini tasdiqlaydi.

---

## Nima qilinmaydi (va nega)

| Amal | Nega mashq emas |
|---|---|
| Tarjima platformasiga kirish | **yangi seans** (T2) + kodlar (H1) |
| Interfeys tilini almashtirish | oʻzgarish — **CR** kerak (H3) |
| Tarjima **taklif qilish** / ovoz berish | boshqalar koʻradigan hissa (T2) |
| Haqiqiy token bilan Bot API chaqirish | §14.2 — mock yoki rasmiy test muhiti |
| Birovning chatini tarjima qilib yozib olish | boshqalarning xabarlari (H7) |
