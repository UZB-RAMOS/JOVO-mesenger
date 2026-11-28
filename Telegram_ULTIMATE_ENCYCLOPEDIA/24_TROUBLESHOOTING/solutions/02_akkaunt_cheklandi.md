# 02 — Akkaunt cheklangan yoki muzlatilgan

> **Bu faylning eng muhim jumlasi:** Telegramda **ikki xil** cheklov holati bor va
> ularning sabablari, belgilari hamda yechimlari **boshqa-boshqa**. Koʻp qoʻllanmalar
> ikkisini aralashtirib yuboradi.

## 1. Belgi

| Holat | Siz nimani koʻrasiz |
|---|---|
| **Limited** (cheklangan) | notanish odamlarga xabar **ketmaydi**; kontaktlaringizga va sizga birinchi yozganlarga **ketadi** |
| **Frozen** (muzlatilgan) | chatlarni **oʻqiy olasiz**, lekin **hech qayerga** yoza olmaysiz va kontent joylay olmaysiz |

## 2. Tezkor tekshiruv (T0)
1. **Kimga yozib koʻring:** raqamingiz saqlangan kontaktga xabar ketsa — bu **limited**,
   ketmasa va hech qayerga yozolmasangiz — **frozen**.
2. Ilovada **apellatsiya** tugmasi/bannerini koʻryapsizmi? Frozen holatida apellatsiya
   **ilova ichidan** beriladi. [E2|SRC-004]

## 3. Sabab

### Limited — spam shikoyatlari
Foydalanuvchilar chatda **«Report spam»** bossa, xabarlar **moderatorlar** koʻrigiga
tushadi; ular shikoyatni oʻrinli deb topsa, akkaunt **vaqtincha** cheklanadi. [E2|SRC-058]

Cheklangan akkaunt **nima qila oladi:** raqamini kontakt sifatida saqlab olgan odamlarga
yozadi va **sizga birinchi yozgan** har kimga javob bera oladi. [E2|SRC-058]

**Muddat:** birinchi marta boʻlsa — odatda **bir necha kun**; takrorlansa muddat uzayadi;
notanishlarga yozishda davom etilsa — bu imkoniyat **butunlay** yoʻqolishi mumkin. [E2|SRC-058]

**Nega sizni shikoyat qildilar:** rasmiy FAQ toʻgʻridan-toʻgʻri yozadi — username
boʻyicha qidiruv **yangi doʻst topish vositasi emas**; odamlar notanishdan xabar
kelishini yoqtirmaydi. Shuningdek, odamlarni **soʻramasdan guruh/kanalga qoʻshish** ham
shikoyat sababi; guruh adminlari ham spam joylaganlarni shikoyat qilishi mumkin. [E2|SRC-058]

**Alohida holat:** yangi roʻyxatdan oʻtgan, hali hech kimga yozmagan akkaunt ham
cheklanishi mumkin — raqamning **oldingi egasi** faoliyati yoki raqam **virtual/VOIP**
boʻlgani uchun. [E2|SRC-058]

### Frozen — ToS buzilishi
Rasmiy FAQ: boshqa foydalanuvchilarning shikoyatlari sababli akkaunt **muzlatiladi**;
muzlatilganda chatlarni **oʻqish** mumkin, lekin yozish va kontent joylash mumkin emas.
Apellatsiya **ilova ichidan** beriladi, moderatorlar koʻrib chiqadi, xato boʻlsa akkaunt
**muzdan chiqariladi**. [E2|SRC-004]

Texnik hujjat buni **jiddiy ToS buzilishlari** deb aniqlashtiradi va qoʻshimcha, juda
muhim faktni beradi: **muzlatilgan akkaunt ma’lum muddatdan keyin oʻchiriladi** — agar
apellatsiya berilmasa yoki qabul qilinmasa. [E2|SRC-059]

Texnik belgilar: `FROZEN_METHOD_INVALID` (420) va `FROZEN_PARTICIPANT_MISSING` (400);
server `freeze_since_date`, `freeze_until_date` va `freeze_appeal_url` qiymatlarini
beradi. [E2|SRC-059] Ya’ni **muddat bor** va u cheksiz emas.

## 4. Yechim

### Limited boʻlsa
1. **Kuting.** Rasmiy javob aniq: «tezroq ochib bering» degan iltimos **bajarilmaydi**. [E2|SRC-058] · **T0**
2. **Haqiqatan xato boʻlsa** — **@SpamBot** ga murojaat qiling. FAQ shu botni
   koʻrsatadi va «eng yaxshi tizimlar ham xato qilishi mumkin» deb yozadi. [E2|SRC-058] · **T2**
3. Yangi/VOIP raqam sababli boʻlsa — **@SpamBot** ga holatni tushuntiring. [E2|SRC-058] · **T2**
4. Shu orada: odamlar sizga **birinchi** yozsa javob bera olasiz; kerak boʻlsa
   suhbatdoshdan **raqamingizni kontaktga qoʻshishni** soʻrang. [E2|SRC-058] · **T0**

### Frozen boʻlsa
1. **Apellatsiyani ilova ichidan** bering — eng tez va rasmiy yoʻl. [E2|SRC-004] · **T2**
2. Muddat cheklangan: akkaunt **oʻchirilishidan oldin** bering. [E2|SRC-059] · **T2**
3. Oʻqish mumkin — **muhim ma’lumotlarni** (fayllar, raqamlar) hozir koʻchirib oling. · **T0**

> **Loyiha qoidasi:** apellatsiya matnini va shaxsiy tafsilotlarni **siz** yozasiz;
> men sizning nomingizdan murojaat yubormayman (T2/T3, H7).

## 5. Oldini olish
- Notanish odamga **faqat** u sizdan xabar kutayotganiga ishonch boʻlganda yozing. [E2|SRC-058]
- Odamlarni **soʻramasdan** guruh yoki kanalga qoʻshmang — bu ham shikoyat sababi. [E2|SRC-058]
- Reklama, havola, guruh taklifi, tasodifiy rasmlar — rasmiy FAQ ularni aniq sanaydi:
  bunday xabarlar **blok** bilan tugaydi. [E2|SRC-058]
- Guruhlarda moderatorlar yumshoqroq, lekin spam yoki soʻralmagan reklama **baribir**
  cheklovga olib keladi. [E2|SRC-058]

## 6. Bu sizning holatingiz emas, agar…
- …xabar **bitta** odamga ketmasa → u sizni **bloklagan** boʻlishi mumkin (403). [E2|SRC-052]
- …xabar uchun **Stars** soʻralsa → bu cheklov emas, **pullik xabar**:
  [`06_xabar_ketmaydi.md`](06_xabar_ketmaydi.md). [E2|SRC-004]
- …guruhda «kuting» deb yozsa → **slowmode** (`SLOWMODE_WAIT_X`). [E2|SRC-052]
- …`USER_DEACTIVATED` koʻrsangiz → akkaunt **oʻchirilgan/deaktivatsiya qilingan**, bu
  cheklov emas. [E2|SRC-052]
