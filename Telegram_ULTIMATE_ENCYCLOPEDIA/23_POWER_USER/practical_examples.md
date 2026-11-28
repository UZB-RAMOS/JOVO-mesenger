# M23 — amaliy mashqlar

**Qoida (H14):** mashqlarni **siz** bajarasiz. Bu moduldagi amallar **T1** (qaytariladigan,
lokal koʻrinish va tartib) yoki **T0** (faqat qarash) darajasida. Bitta istisno — seansni
tugatish (T2), u [`workflows/06`](workflows/06_maxfiylik_auditi.md) da alohida ogohlantirish
bilan berilgan.

---

## Boshlangʻich — «Oʻn qisqartma, bir kun»

**Maqsad:** klaviatura bilan ishlashni oʻlchanadigan qilib boshlash.
**Vaqt:** bir ish kuni.

1. [`workflows/01_klaviatura_kuni.md`](workflows/01_klaviatura_kuni.md) dagi oʻnta
   qisqartmani qogʻozga yozib, monitor yoniga qoʻying.
2. Kun boshida **sichqonchani** stolning narigi chetiga suring.
3. Har bir chatni **`Ctrl+F`** bilan qidiring, sichqoncha bilan emas.
4. Kun oxirida sanab chiqing: nechta marta sichqonchaga qoʻl choʻzdingiz?

**Kutilgan natija:** ikkinchi kuni bu son **ikki barobar** kamayadi.
**Qanday tekshiriladi:** sanoq — bir chiziqcha har bir sichqoncha ishlatilganida.
**Qaytarish:** hech narsa oʻzgarmaydi — bu faqat odat.

---

## Boshlangʻich — «Saqlangan xabarlarni ishga solish»

**Maqsad:** `Ctrl+0` ni refleksga aylantirish.

1. Bugundan boshlab har bir foydali havolani **Saqlangan xabarlar** ga tashlang.
2. Har biriga **teg** qoʻshing: `#ish`, `#oqish`, `#xarid` (M23-003).
3. Uch kundan keyin istalgan tegni bosing — yozuvlar toʻplami chiqishi kerak (M15-009).

**Muhim (H1):** u yerda **parol, kirish kodi yoki hujjat rasmi** saqlamang — Saqlangan
xabarlar bulutda va akkauntga kirgan har kim koʻradi (M45).

---

## Oʻrta — «Boʻsh soʻrov» hiylasini oʻz koʻzingiz bilan koʻrish

**Maqsad:** M15-006 dagi da’voni oʻzingizda tasdiqlash.

1. Global qidiruvni oching (`Ctrl+Shift+F` yoki qidiruv maydoni).
2. **Hech narsa yozmang.**
3. **Files** tabiga oʻting. Roʻyxat toʻlganini koʻryapsizmi?
4. Xuddi shuni **Links**, **Media**, **Voice** tablarida takrorlang.
5. **Posts** tabiga **tegmang** — u pullik (M15-005).

**Kutilgan natija:** toʻrt tab boʻsh soʻrov bilan ham toʻladi; **Chats** tabi esa
yoʻq — unga soʻrov kerak.
**Nega muhim:** bu natija keyingi barcha qidiruv retseptlarining asosi (M23-005).

---

## Oʻrta — «Bir hafta papka bilan»

**Maqsad:** chat roʻyxatini «kiruvchi qutisi» ga aylantirish.
**Vaqt:** 40 daqiqa sozlash + kuniga 5 daqiqa, bir hafta.

[`workflows/02_inbox_zero.md`](workflows/02_inbox_zero.md) ni toʻliq bajaring, keyin
har kun oxirida bitta sonni yozib boring: **belgidagi oʻqilmaganlar soni**.

**Kutilgan natija:** `Include muted chats in unread count` oʻchirilgandan keyin bu son
keskin tushadi va **ma’noli** boʻladi (M17-007).
**Qaytarish:** papkani oʻchirish chatlarga ta’sir qilmaydi.

---

## Ilgʻor — «30 daqiqalik maxfiylik auditi»

**Maqsad:** yarim yillik auditni birinchi marta oʻtkazish.

[`workflows/06_maxfiylik_auditi.md`](workflows/06_maxfiylik_auditi.md) boʻyicha yuring.
Faqat **qarash** (T0) qismi: seanslar roʻyxati, maxfiylik sozlamalari, bildirishnoma
oldindan koʻrinishi, avtoishga tushirish.

**Oʻzgartirish kerak boʻlsa:** uni **siz** qilasiz. Men bajaradigan oʻzgarishlar
`REPORTS/recommended_configuration.md` da CR shaklida turadi va `APPROVE CR-###` talab
qiladi.

**Eng muhim natija:** seanslar roʻyxatida **faqat siz taniydigan** qurilmalar qolishi.
**Ogohlantirish:** **barcha** seanslarni ommaviy tugatish — T3, men hech qachon
bajarmayman; zarurat boʻlsa uni oʻzingiz qilasiz.

---

## Ilgʻor — «Ikki akkaunt, ikki rejim»

**Shart:** sizda ikkinchi (masalan ish) akkaunti **allaqachon** bor boʻlsa.
**Yangi akkaunt yaratish bu mashqqa kirmaydi** — roʻyxatdan oʻtish T2/T3 hududi.

1. Akkauntlar oʻrtasida almashishni oʻrganing (M01, M19-014).
2. Har bir akkauntda **alohida papka toʻplami** yarating (M04).
3. Har biriga **alohida bildirishnoma dietasi** qoʻllang (M23-004) — ish akkauntida
   kechqurun jim, shaxsiyda kunduzi jim.

**Kutilgan natija:** «ish vaqtidan tashqari ish xabarlari» muammosi yoʻqoladi.
**Qanday tekshiriladi:** kechqurun ish akkauntidan bildirishnoma kelmasligi kerak.
