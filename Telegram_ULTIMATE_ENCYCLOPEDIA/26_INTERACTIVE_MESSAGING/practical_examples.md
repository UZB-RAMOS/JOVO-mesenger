# M26 — amaliy mashqlar

**Qoida (H14):** mashqlarni **siz** bajarasiz. Bu modulda koʻp mashq **T1**
(qaytariladigan) boʻladi, lekin ikkitasi **T2** — guruh sozlamasini oʻzgartiradi.

> **H13 ogohlantirishi:** bu moduldagi hech bir mashq **pul** sarflashni talab
> qilmaydi. Pullik reaksiya va Stars mashqlari **yoʻq** — ular M27 da ham faqat
> hujjat asosida koʻrib chiqiladi.

---

## Boshlangʻich — «Uch chegarani oʻz koʻzingiz bilan koʻrish»

**Maqsad:** M26-002 dagi uchta chegaraning qaysi biri sizda ishlayotganini aniqlash.
**Joy:** **oʻzingiz admin boʻlgan** test guruhi yoki Saqlangan xabarlar.

1. Bitta xabarga reaksiyalarni birma-bir qoʻshing. · **T1**
2. Ilova yangi reaksiya qoʻshganda **eskisini olib tashlaganini** sezdingizmi?
   Bu **foydalanuvchi chegarasi** (LIM-066).
3. Sonini yozib qoʻying — bu `reactions_user_max_default` ning haqiqiy qiymati
   (Premiumda boshqa son chiqadi).
4. Reaksiyalarni olib tashlang. · **T1**

**Kutilgan natija:** registrdagi `NOT VERIFIED` qiymat uchun **aniq son** topiladi.
**Qanday qayd etiladi:** `limits.csv` da `notes` ga «E1: <son> (2026-11-26)» deb
yoziladi — hujjat qiymati **almashtirilmaydi** (M25-026).

---

## Boshlangʻich — «Reaksiya 15–30 soniyada yangilanishini tekshirish»

**Maqsad:** M26-004 ni tasdiqlash.

1. Ikki qurilmada bitta chatni oching (yoki doʻstingiz bilan kelishib).
2. Bir qurilmada reaksiya qoʻying, ikkinchisida **vaqtni sanab** turing.
3. Hisob necha soniyada yangilandi?

**Kutilgan natija:** darhol emas — bir necha soniyada. Bu **nosozlik emas** (M24).
**Qaytarish:** reaksiyani olib tashlash.

---

## Oʻrta — «Ochiq javobli soʻrovnoma»

**Maqsad:** M26-015 ni amalda koʻrish — eng kam ma’lum soʻrovnoma turi.
**Joy:** oʻzingizning test guruhingiz.

1. Ochiq javob (`open_answers`) imkoniyatini yoqib soʻrovnoma yuboring. · **T1**
2. Ikkinchi akkaunt yoki doʻstingiz **yangi variant** qoʻshsin.
3. Chatda **xizmat xabari** paydo boʻlishini kuzating («variant qoʻshildi»). [E2|SRC-064]
4. Kim qoʻshganini koʻring (`added_by` interfeysda koʻrsatiladi).
5. Oʻz variantingizni **oʻchirib** koʻring — qancha vaqt ichida ruxsat berilishini
   sanab qoʻying (bu `poll_answer_delete_period`, LIM-071).

**Kutilgan natija:** oʻchirish oynasi **vaqt bilan** cheklangani koʻrinadi.
**Qaytarish:** soʻrovnomani yopish yoki xabarni oʻchirish.

---

## Oʻrta — «Viktorina yechimi va media»

**Maqsad:** viktorinada **yechim izohi** va media qanday koʻrinishini bilish.

1. Test guruhida viktorina yuboring: toʻgʻri javob + **yechim izohi**. · **T1**
2. Ataylab **notoʻgʻri** javob bering — yechim izohi chiqishini koʻring.
3. Agar ilova ruxsat bersa, yechimga **media** qoʻshib koʻring (`solution_media`,
   M26-014).

**Kutilgan natija:** viktorina «testdan» koʻra **oʻqituvchi** vositasiga aylanadi.

---

## Oʻrta — «Cheklist bilan jamoa ishi»

**Maqsad:** M26-021 va M26-022 ni sinash.
**Shart:** **Premium** (cheklist yaratish Premium imkoniyati). [E2|SRC-066]

1. Test guruhida cheklist yarating; `others_can_append` va `others_can_complete`
   ni **yoqing**. · **T1**
2. Doʻstingiz band qoʻshsin va bittasini bajarilgan deb belgilasin.
3. Chatda **xizmat xabarlari** paydo boʻlishini kuzating.
4. **Eng muhim test:** bitta bandni **oʻchiring**, lekin qolganlarning **ID larini
   oʻzgartirmang**. Bajarilgan holat **saqlanib qoldimi?** [E2|SRC-066]

**Kutilgan natija:** saqlanadi — hujjat shunday deydi va buni oʻz koʻzingiz bilan
koʻrasiz.

---

## Ilgʻor — «Obunachi-only soʻrovnoma» (24 soat qoidasi)

**Maqsad:** LIM-063 ni tasdiqlash.
**Shart:** oʻzingizning test kanali va ikkinchi (sizning) akkauntingiz.

1. Kanalda obunachi-only soʻrovnoma joylang. · **T1**
2. Ikkinchi akkauntni kanalga **hozir** qoʻshing.
3. Oʻsha akkauntdan ovoz berishga urining — interfeys **ruxsat bermasligi** kerak.
4. Sabab: ovoz berish uchun soʻrovnoma joylanishidan **24 soat oldin** qoʻshilgan
   boʻlish kerak. [E2|SRC-064]

**Kutilgan natija:** ovoz berish tugmasi **oʻchirilgan** holda koʻrinadi.
**Nega qimmatli:** bu qoidani bilmasa, odam «kanalim buzilgan» deb oʻylaydi (M24).

---

## Ilgʻor — «Reaksiya moderatsiyasi» (admin vositalari)

**Maqsad:** M26-008 va M26-009 ni sinash.
**Joy:** **faqat oʻzingiz admin boʻlgan** test guruhi. · **T2**

1. Guruhda **ruxsat etilgan reaksiyalar** toʻplamini ikki emojiga qisqartiring.
2. Boshqa reaksiya qoʻyishga urinib koʻring — ilova nima deydi?
3. Guruhning **oʻz** noyoblik chegarasini qoʻyib koʻring (`reactions_limit`).
4. Test uchun ikkinchi akkauntdan bir nechta reaksiya qoʻyib, keyin **oʻsha
   a’zoning barcha reaksiyalarini** bir amalda oʻchirib koʻring.

**Kutilgan natija:** moderatsiya vositalari **reaksiya spamini** bir harakatda
tozalay olishini koʻrasiz.
**Qaytarish:** toʻplamni va chegarani avvalgi holiga qaytaring. · **T2**
**Ogohlantirish:** boshqa odamlarning guruhlarida bu mashq **bajarilmaydi**.

---

## Ilgʻor — «Dice natijasi kimda?» (kuzatish mashqi)

**Maqsad:** M26-024 ni tushunish.

1. Saqlangan xabarlarda dice emoji yuboring. · **T1**
2. Animatsiya tugashini kuting va natijani yozib qoʻying.
3. Yana bir necha marta yuboring va natijalarni sanang.
4. Savolga javob bering: natijani **mijoz** hal qiladimi yoki **server**?

**Javob:** server — natija `messageMediaDice` bilan **birga** keladi, animatsiya esa
faqat uni **koʻrsatadi**. [E2|SRC-067]
**Xulosa:** animatsiyani toʻxtatib natijani oʻzgartirish mumkin emas.
