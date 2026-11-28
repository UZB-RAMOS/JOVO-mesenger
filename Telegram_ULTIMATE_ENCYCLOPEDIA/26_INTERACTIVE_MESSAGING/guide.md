# M26 — INTERACTIVE MESSAGING (darslik)

**Tekshirilgan:** rasmiy API hujjatlari 2026-11-26 · **Kartalar:** `features.md` (M26-001 … M26-027)
**Manbalar:** SRC-063 … SRC-068 · **Limitlar:** LIM-063 … LIM-074

> **Bu modul reaksiyalarning uy moduli.** Sakkiz modul reaksiya uchun bu yerga havola
> qiladi, shuning uchun tushuntirish faqat shu yerda (section 11).

---

## Boshlangʻich: reaksiya — bitta emoji emas, **tizim**

Reaksiya oddiy koʻrinadi, lekin uning ortida uch tur, uch chegara va alohida
bildirishnoma qatlami bor.

**Uch tur:** oddiy emoji · maxsus emoji (Premium) · **pullik** (Stars) reaksiya. [E2|SRC-063]

**Uch chegara bir vaqtda ishlaydi** (M26-002): [E2|SRC-063]
1. bitta foydalanuvchi bitta xabarga qancha reaksiya qoʻyadi (Premiumda koʻproq);
2. xabardagi **turli** reaksiyalar soni (`reactions_uniq_max`);
3. guruh/kanalning **oʻz** chegarasi (`reactions_limit`).

Shuning uchun «nega reaksiyam qoʻshilmadi?» degan savolning **uch** xil javobi bor.

**Yana bir amaliy fakt:** reaksiya hisobi darhol yangilanmaydi — mijoz koʻrinib turgan
xabarlarni **15–30 soniyada** bir marta qayta soʻraydi. [E2|SRC-063 · LIM-064]

## Oʻrta: pullik reaksiyalar va ularning maxfiyligi

Pullik reaksiya kanal postiga yuboriladi va **Stars kanal balansiga** oʻtadi. [E2|SRC-063]
Uch narsani bilish kerak:

- kanal adminlari buni **yoqishi** kerak (`paid_enabled`); [E2|SRC-063]
- har bir postda **top yuboruvchilar jadvali** boʻladi — lekin foydalanuvchi u yerda
  **koʻrinmasligini** tanlashi mumkin, hatto **allaqachon yuborilgan** reaksiya uchun
  ham; [E2|SRC-063]
- reaksiyani **oʻzingizga tegishli kanal nomidan** yuborish mumkin. [E2|SRC-063]

> **Loyiha qoidasi (H13):** Stars sotib olish va pullik reaksiya yuborish —
> bajarilmaydi. Toʻlov oynasi chiqsa bekor qilinadi. Toʻlov tizimi — **M27**.

## Oʻrta: soʻrovnomalarning uchta kam ma’lum xususiyati

1. **Ochiq javobli soʻrovnoma** (M26-015): foydalanuvchilar **yangi variant**
   qoʻshishi mumkin. Variant qoʻshilganda yoki oʻchirilganda chatga **xizmat xabari**
   keladi, va kim qoʻshganini `added_by` koʻrsatadi. [E2|SRC-064]
2. **Obunachi-only soʻrovnoma** (M26-017): ovoz berish uchun kanalga soʻrovnoma
   joylanishidan **kamida 24 soat oldin** qoʻshilgan boʻlish kerak. [E2|SRC-064 · LIM-063]
   Bu «ovoz berish uchun qoʻshildim» taktikasini toʻsadi.
3. **Davlat boʻyicha cheklov** (M26-018): davlat **joylashuvdan emas**, foydalanuvchining
   **telefon raqamidan** olinadi (`phone_country_iso2` — serverning oʻzi hisoblaydi). [E2|SRC-064]

**Anonim boʻlmagan soʻrovnomada** esa butun bir «oʻqilmagan ovozlar» mexanizmi bor:
dialogdagi hisoblagich, oʻqilmagan ovozli xabarlarni olish va hisoblagichni nolga
tushirish. [E2|SRC-064]

## Oʻrta: cheklistlar — yangi va Premium bilan bogʻlangan

**Premium** foydalanuvchilar istalgan chatda **birgalikdagi** cheklist yaratadi. [E2|SRC-066]
Ikki kalit butun xatti-harakatni belgilaydi: `others_can_append` (boshqalar band
qoʻsha oladi) va `others_can_complete` (boshqalar bajarilgan deb belgilay oladi). [E2|SRC-066]

**Eng foydali tafsilot:** bandni oʻchirish uchun roʻyxatning oʻzgartirilgan nusxasi
yuboriladi va **ID lar oʻzgarmasa**, qolgan bandlarning **bajarilgan holati
saqlanadi**. [E2|SRC-066]

## Ilgʻor: nima mijozda, nima serverda

M26 ning muhim saboqlaridan biri — **qaysi qarorni server qabul qiladi**:

| Element | Qaror qayerda |
|---|---|
| Dice natijasi | **serverda** tasodifiy hosil qilinadi [E2 · SRC-067] |
| Davlat kodi (soʻrovnoma cheklovi) | **serverda**, telefon raqamidan [E2 · SRC-064] |
| Reaksiya hisobi | serverda; mijoz 15–30 s da bir soʻraydi [E2 · SRC-063] |
| Standart tezkor reaksiya | serverda saqlanadi, qurilmalarga sinxronlanadi [E2 · SRC-063] |
| Pullik reaksiya maxfiyligi | **serverda** standart qiymat saqlanadi [E2 · SRC-063] |
| Effekt animatsiyasi | mijozda oʻynaladi, roʻyxat serverdan [E2 · SRC-065] |

Shuning uchun dice natijasini «toʻxtatib oʻzgartirish» yoki davlat cheklovini
interfeys orqali aylanib oʻtish — **mumkin emas** (va H6 boʻyicha bunday usullar bu
yerda berilmaydi).

## Ilgʻor: moderatsiya vositalari

Adminlar uchun uchta kam ma’lum imkoniyat bor: [E2|SRC-063]
- ruxsat etilgan **reaksiya toʻplamini** belgilash va **oʻz** noyoblik chegarasini
  qoʻyish;
- bitta a’zoning **bitta xabardagi** reaksiyalarini oʻchirish;
- bitta a’zoning **chatdagi barcha** reaksiyalarini bir amalda oʻchirish.

Guruhlarda esa reaksiyani **kim** qoʻyganini koʻrish va maxsus emoji reaksiyasini
**shikoyat qilish** mumkin.

## Nima bu modulda YOʻQ

- **Pullik media** (→M27), **jonli joylashuv** (→M36), **inline tugmalar** (→M07),
  **emoji formatlari** (→M14), **javob va iqtibos** (→M03), **statistika** (→M46).
- **Oʻyin yozish** boʻyicha qoʻllanma: bu yerda faqat platformaga kirish (M26-025);
  bot ishlab chiqish — M07, Mini Apps — M08/M43.
- **Pul sarflash:** H13 boʻyicha pullik reaksiya yuborilmaydi.
