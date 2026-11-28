# M36 — Amaliy mashqlar

> **`[TEST-ACCT]` · H7 · T2/T3.** Joylashuv ulashish **boshqalar
> koʻradigan** amal (T2); kontakt import **boshqa odamlarning
> raqamlarini** serverga yuboradi (H7); kontakt oʻchirish
> **qaytarilmas** (T3). Shuning uchun mashqlar **oʻzingiz bilan** yoki
> **Saqlangan xabarlarda** bajariladi.
>
> Men bu mashqlarning hech birini bajarmadim.

---

## 1-mashq (boshlangʻich) · Muddatlarni **oʻz koʻzingiz bilan** tekshirish

**Maqsad:** M36-001 va M36-002 ni amalda koʻrish.

**Qadamlar**
1. **Saqlangan xabarlar** ni oching (oʻzingiz bilan chat — boshqa hech
   kim koʻrmaydi).
2. Biriktirish ikonkasi → **Location**.
3. **Hech narsa yubormasdan** oyna nimani taklif qilayotganini yozib
   oling: qanday variantlar bor? Qaysi muddatlar koʻrsatilgan?
4. Jonli joylashuv variantlarini sanab chiqing va M36-001 dagi FAQ
   roʻyxati bilan solishtiring (15 daqiqa / 1 soat / 8 soat /
   toʻxtatguncha).
5. Oynani **bekor qiling** — yubormang.

**Kutilgan natija:** 4-qadam FAQ roʻyxatiga mos keladi. Agar
**boshqa** variantlar koʻrsangiz (masalan boshqa muddat), bu **qimmatli
E1 kuzatuv** — FAQ eskirgan boʻlishi mumkin (u oʻzi shunday
ogohlantiradi).

**Tekshirish usuli:** M36-001, M36-002.

> **Saqlangan xabarlarda yuborsangiz ham** — bu T2 emas, chunki hech
> kim koʻrmaydi. Lekin **boshqa chatga** yubormang.

---

## 2-mashq (oʻrta) · Kontakt maxfiyligini **hisoblash**

**Maqsad:** M36-015 va M36-016 dagi mantiqni tushunish.

**Qadamlar (hech narsa oʻzgartirmasdan)**
1. `Settings › Privacy and Security › Phone Number` ni **oching va
   oʻqing** (T0) — joriy qiymatni yozib oling, **oʻzgartirmang**.
2. Quyidagi jadvalni toʻldiring:

   | Savol | Javobingiz |
   |---|---|
   | Raqamingizni **kim** koʻradi (joriy sozlama)? | |
   | Raqamingizni **allaqachon** bilgan odam koʻradimi? | |
   | Sizni raqam boʻyicha **topish** mumkinmi? | |
   | `PHONE_NOT_OCCUPIED` xatosi **nechta** holatni bildiradi? | |

3. Javoblarni M36-015 va M36-016 bilan solishtiring.

**Kutilgan natija**
- 2-savol: **ha** — «people will **always** see your number if they
  know it already and saved it». Sozlama **yangi** topishni toʻxtatadi,
  **mavjud** bilimni emas.
- 4-savol: **ikkita** — akkaunt yoʻq **yoki** akkaunt bor, lekin
  topilishni yopgan. Bu **ataylab** shunday.

**Tekshirish usuli:** M36-015, M36-016, M02.

> **Sozlamani oʻzgartirmang** — bu **T2** va CR talab qiladi (H3).

---

## 3-mashq (ilgʻor) · Uch qatlamni **oʻzingiz solishtiring**

**Maqsad:** VR-061 qoidasini amalda qoʻllash — bu loyihaning eng muhim
koʻnikmasi.

**Qadamlar**
1. Bitta savol tanlang: «**venue** (joy) obyektida qanday maydonlar
   bor?»
2. **Birinchi qatlam** — `telegram.org/faq` da «venue» qidiring. Natija?
3. **Ikkinchi qatlam** — `core.telegram.org/api` indeksida venue
   maqolasi bormi? Natija?
4. **Uchinchi qatlam** — `core.telegram.org/schema` da `inputMediaVenue`
   ni toping. Natija?
5. Uch natijani jadvalga yozing va xulosa chiqaring: savolga **qaysi**
   qatlam javob berdi?

**Kutilgan natija:** 2 va 3-qadam — **topilmaydi**; 4-qadam — **oltita
maydon** bilan topiladi (`geo_point`, `title`, `address`, `provider`,
`venue_id`, `venue_type`). Ya’ni javobni **faqat sxema** beradi.

**Keyin savol bering:** `provider` ga **qanday qiymatlar** ruxsat
etilgan? Uch qatlamda ham javob **yoʻq** (M36-010) — demak bu
`NOT VERIFIED`.

**Tekshirish usuli:** M36-010, M36-022.

**Nega muhim:** aynan shu mashq «hujjatlanmagan» degan xulosani
**qanday** chiqarish kerakligini koʻrsatadi — **bir** qatlamga qarab
emas, **uchtasiga** qarab.

---

## 4-mashq (ixtiyoriy) · «Yaqin atrofdagilar» ilovada bormi?

**Maqsad:** M36-011 ning `NOT VERIFIED` holatini yopish — bu loyihaga
**yangi dalil** qoʻshadi.

**Qadamlar**
1. Ilovada **Contacts** boʻlimini oching.
2. «Add People Nearby», «People Nearby», «Yaqin atrofdagilar» yoki
   shunga oʻxshash band bormi, qarab chiqing.
3. Guruhlar tomonida ham qarang: «Groups Nearby» kabi band bormi?
4. Natijani yozib oling: **bor** yoki **yoʻq**; bor boʻlsa — **qayerda**
   turadi.
5. Agar bor boʻlsa — **ochmang** (u joylashuvingizni ulashishi mumkin,
   T2). Faqat **borligini** qayd eting.

**Kutilgan natija:** ikkisi ham mumkin. Natija **qanday boʻlsa ham**
qimmatli:
- **bor** boʻlsa → funksiya tirik, M36-011 yopiladi;
- **yoʻq** boʻlsa → interfeysdan olib tashlangan, lekin API **hali ham
  e’lon qiladi** — bu ham qiziq topilma.

**Tekshirish usuli:** natijani `REPORTS/verification_report.md` ga
yozing: **sana**, **ilova versiyasi**, **platforma** va **qayerda
qaradingiz**. M36-011 ni shunga qarab yangilash kerak.

> **Ochmang va yoqmang.** «Yaqin atrofdagilar» joylashuvingizni
> **boshqalarga** koʻrsatishi mumkin — bu **T2** va bu loyihada
> bajarilmaydi.

---

## Nima qilinmaydi (va nega)

| Amal | Nega mashq emas |
|---|---|
| Boshqa chatga joylashuv yuborish | **T2** — boshqalar koʻradi |
| Jonli joylashuvni yoqish | **T2** + harakatingizni kuzatiladi |
| Kontakt import qilish | **H7** — boshqalarning raqamlari serverga boradi |
| Kontakt oʻchirish | **T3** — qaytarilmas |
| «Delete Synced Contacts» | **T3** — hammasini oʻchiradi |
| «Yaqin atrofdagilar» ni yoqish | **T2** — joylashuvni oshkor qiladi |
| Maxfiylik sozlamasini oʻzgartirish | **T2** — CR kerak (H3) |
| Birovning jonli joylashuvini kuzatib yozib olish | **H7** |
