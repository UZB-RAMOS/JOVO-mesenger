# M39 — Amaliy mashqlar

> **`[DOC-ONLY]` · T2/T3.** Eksport — **T2** (katta fayl yaratadi va
> seansga taʼsir qiladi); akkaunt oʻchirish, egalikni oʻtkazish va
> migratsiya — **T3/T2**, **qaytarilmas**. `tdata` — **H1**: hech qachon
> ochilmaydi.
>
> Men bu mashqlarning hech birini bajarmadim.

---

## 1-mashq (boshlangʻich) · Eksport oynasini **ochib oʻqing** (yubormasdan)

**Maqsad:** M39-001 ni amalda koʻrish — menyu yoʻli hujjatdagidek
turibdimi.

**Qadamlar**
1. Telegram Desktop da: `Sozlamalar > Kengaytirilgan sozlamalar` ni
   oching (**faqat oʻqish**).
2. «Telegram maʼlumotlarini eksport qilish» bandini **toping**, lekin
   **bosmang** — yoki bossangiz, ochilgan oynani **oʻqing va bekor
   qiling** (§4.2: «Export» — amal fe’li).
3. Oynada qanday **belgilash katakchalari** borligini yozib oling:
   kontaktlar? shaxsiy chatlar? guruhlar? kanallar? fayllar? fayl
   hajmi chegarasi? sana oraligʻi? format (HTML/JSON)?
4. Ularni `features.md` M39-002 dagi **API bayroqlari** bilan
   solishtiring: `contacts`, `message_users`, `message_chats`,
   `message_megagroups`, `message_channels`, `files`, `file_max_size`.
5. **Eksportni boshlamang.**

**Kutilgan natija:** interfeys katakchalari API bayroqlariga **juda
yaqin** boʻladi, chunki hujjat «bayroqlar foydalanuvchi tanlaganini
**aynan** yoqishi kerak» deydi. **Farq topsangiz** — bu qimmatli E1
kuzatuv (masalan, sana oraligʻi yoki format tanlovi API da **yoʻq**).

**Tekshirish usuli:** M39-001, M39-002 · natijani ilova versiyasi va
sana bilan `REPORTS/verification_report.md` ga yozing.

---

## 2-mashq (oʻrta) · «18 oy» va «12 oy» ni **ajratib** tushunish

**Maqsad:** M39-016 va M39-017 ni aralashtirmaslik.

**Qadamlar (hech narsa oʻzgartirmasdan)**
1. Jadvalni hujjat asosida toʻldiring:

   | Savol | Javobingiz |
   |---|---|
   | **18 oy** nimaga tegishli? | |
   | Uni oʻzgartirish mumkinmi, qayerdan? | |
   | **12 oy** nimaga tegishli? | |
   | 12 oylik maʼlumotga nimalar kiradi? | |
   | Ikkisi bir-biriga bogʻliqmi? | |

2. Endi ilovada `Sozlamalar > Maxfiylik va xavfsizlik` boʻlimini
   **oching va oʻqing** (T0): faolsizlik muddati sozlamasi bormi,
   qanday variantlar koʻrsatilgan?
3. Variantlarni yozib oling — **tanlamang**.

**Kutilgan natija:** **18 oy** — akkauntning **faolsizlik** muddati
(standart, oʻzgartiriladi); **12 oy** — **metamaʼlumotning** (IP,
qurilmalar, username tarixi) maksimal saqlash muddati. Ikkisi **boshqa
mexanizm**. Hujjat faqat **standart** 18 oyni beradi — ilovadagi
**variantlar roʻyxati** yangi E1 dalil boʻladi.

**Tekshirish usuli:** M39-016, M39-017 (LIM-212, LIM-213).

---

## 3-mashq (ilgʻor) · **Til qatlamini** oʻzingiz sinab koʻring

**Maqsad:** M39-022 va M39-023 — bu modulning metodologik yangiligini
oʻz koʻzingiz bilan koʻrish.

**Qadamlar**
1. Brauzerda `telegram.org/privacy` ni oching. **Qaysi tilda** chiqdi?
2. Sahifadagi til almashtirgichni (yoki `?setln=en` ni) qoʻllang.
   **Matn oʻzgardimi?**
3. Sahifada quyidagi soʻzlarni qidiring: `GDPR` · `DSA` ·
   `Data Protection Officer`. Nechtasi topildi?
4. Endi `telegram.org/faq` ni oching va **xuddi shu** soʻzlarni
   qidiring. Natija boshqachami?
5. Jadvalga yozing:

   | Soʻz | privacy (sizdagi til) | FAQ (ingliz) |
   |---|---|---|
   | GDPR | | |
   | DSA | | |

6. Xulosa yozing: «hujjatda yoʻq» degan gap **qaysi sahifaning qaysi
   tiliga** tegishli?

**Kutilgan natija:** oʻzbekcha Maxfiylik siyosatida **GDPR ham, DSA ham
yoʻq**; inglizcha FAQ da esa **«What about GDPR?»** degan **alohida
sarlavha** bor. Agar sizda til almashtirish **ishlasa** — bu **yangi
dalil**, chunki men tekshirganda `?setln=en` **bir xil oʻzbekcha** matn
qaytargan (M39-023).

**Nega muhim:** bu — loyihadagi **uchinchi** turdagi qatlam. Avval
**manba turi** (FAQ ↔ API ↔ sxema), keyin **maydon ↔ tavsif** (VR-062),
endi esa **til va hudud** (VR-066).

**Tekshirish usuli:** M39-022, M39-023 · natijani `REPORTS/` ga yozing.

---

## 4-mashq (ixtiyoriy) · Eksport **nimani qamramasligini** hisoblang

**Maqsad:** M39-004 — eng oson eʼtibordan qoladigan tuzoqni koʻrish.

**Qadamlar (faqat qogʻozda)**
1. Tasavvur qiling: sizda **3 ta oddiy guruh**, **2 ta supergruppa**
   (biri **ilgari oddiy guruh** edi) va **1 ta kanal** bor.
2. Eksportda faqat «guruhlar» ni belgiladingiz (`message_chats`), lekin
   `message_megagroups` ni **belgilamadingiz**.
3. Savol: **nechta** chat eksportga tushadi va **qaysi biri
   tushmaydi**?
4. Javobingizni M39-004 bilan solishtiring.

**Kutilgan natija:** **ilgari oddiy guruh boʻlgan** supergruppa
**tushmaydi** — hujjat aynan shuning uchun ikki bayroqni **birga**
qoʻyishni talab qiladi. Ya’ni «men guruhlarimni eksport qildim» degan
odam **oʻzining eng eski guruhini** yoʻqotgan boʻlishi mumkin.

**Tekshirish usuli:** M39-004, M39-009.

---

## Nima qilinmaydi (va nega)

| Amal | Nega mashq emas |
|---|---|
| Eksportni **boshlash** | **T2** — katta fayl, uzoq jarayon, seansga taʼsiri hujjatlanmagan |
| Import qilish | **T2** — boshqa odamlarning xabarlari (H7) va qaytarilmas |
| Guruhni supergruppaga oʻtkazish | **T2** va **bir tomonlama** |
| Gigagroupga aylantirish | **bir tomonlama**, qaytarib boʻlmaydi |
| Egalikni oʻtkazish | **T3** + **2SV paroli** talab qilinadi (H1) |
| Akkauntni oʻchirish yoki deaktivatsiya | **T3**, **qaytarilmas** |
| Faolsizlik muddatini oʻzgartirish | **T2** — CR kerak (H3) |
| **`tdata` ni ochish/nusxalash** | **H1** — jonli seans kalitlari; **hech qachon** |
| Eksport faylini ochib, ichidagini koʻchirish | **H7** — boshqa odamlarning xabarlari |
