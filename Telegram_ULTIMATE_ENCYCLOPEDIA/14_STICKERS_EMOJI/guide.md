# M14 — STICKERS, GIFs & EMOJI

**Tekshirilgan:** rasmiy hujjatlar 2026-11-25 · Telegram Desktop 7.4.6 x64 (versiya E1)
**Manbalar:** SRC-027, SRC-028, SRC-029 · **Kartalar:** `features.md` (M14-001 … M14-016)

Stiker va maxsus emoji — **bitta texnologiya**, ikki xil oʻlcham. Shuni tushunsangiz, qolgan
hamma narsa oʻz joyiga tushadi: 512 piksel — stiker, 100×100 — emoji. [E2|SRC-028]

---

## Boshlangʻich: uch format va ikki oʻlcham

| Format | Fayl | Nimada yasaladi |
|---|---|---|
| **Statik** | `.PNG` yoki `.WEBP` | istalgan rasm muharriri |
| **Animatsion** | `.TGS` (Lottie) | vektor muharrir → After Effects + **Bodymovin-TG** plagini |
| **Video** | `.WEBM` (VP9) | istalgan video muharriri — **8.5+ versiya** kerak |

[E2|SRC-028]

**Oʻlcham qoidasi:**
- **Stiker:** bir tomoni **aniq 512 piksel**, ikkinchisi 512 yoki undan kichik. [E2|SRC-028·LIM-029]
- **Maxsus emoji:** **aniq 100×100** piksel. [E2|SRC-028·LIM-030]
- **Animatsiya/video:** **3 soniyadan uzun boʻlmasin**; animatsiya 512×512 kanvasda,
  60 FPS gacha. [E2|SRC-028·LIM-031·LIM-032·LIM-033]

**Birinchi stikeringiz:** istalgan chatda stiker panelini oching va **(+)** tugmasini bosing —
ilova ichidagi muharrir rasmdan stiker yasaydi, matn va chizma qoʻshadi. Dastur oʻrnatish
shart emas. [E2|SRC-028]

## Oʻrta: toʻplamlarni boshqarish

1. **Oʻrnatish.** Yangi toʻplam qoʻshganingizda eski, ishlatilmayotganlari **avtomatik
   arxivga** tushishi mumkin — ular oʻchmaydi, alohida roʻyxatda turadi. [E2|SRC-027]
2. **Sevimlilar.** Stikerni sevimlilarga qoʻshish mumkin; ularning soni cheklangan va
   **Premiumda chegara kattaroq**. [E2|SRC-027·LIM-035]
3. **Tartib.** Stikerni panelidagi toʻplamdan **qoʻlda** tanlab yuborsangiz, oʻsha toʻplam
   roʻyxat boshiga chiqadi; «yaqinda ishlatilganlar»dan tanlasangiz — chiqmaydi. [E2|SRC-027]
4. **Qidiruv.** Stiker qidiruvi koʻp tilli kalit soʻzlar bilan ishlaydi va hujjatga koʻra
   **server tomonidagi sun’iy intellekt modeli** murakkab, bir nechta soʻzli soʻrovlarni
   qoʻllab-quvvatlaydi. [E2|SRC-027]

## Ilgʻor: maxsus emoji, adaptiv ranglar va niqoblar

1. **Maxsus emoji** xabar matni ichida ishlaydi va stiker bilan bir xil texnologiyada quriladi
   (8.9 versiyasidan beri). **Yaratishni hamma qila oladi, lekin qoʻshib ishlatish — Premium
   imkoniyati**; ayrim emojilar bepul deb belgilangan boʻlishi mumkin. [E2|SRC-028, SRC-029]
2. **Adaptiv emoji:** toʻplam yaratishda `/adaptive` buyrugʻi berilsa, emoji rangi joyiga
   moslashadi — emoji status va mavzu belgisi sifatida mavzuning urgʻu rangiga, xabar ichida
   esa matn rangiga. Bu oddiy, bir rangli belgilar uchun. [E2|SRC-028]
3. **Niqob (mask) stikerlari** yuzga qoʻyish uchun: ilova yuzni **qurilmaning oʻzida** aniqlaydi
   va stikerni peshona, koʻz, ogʻiz yoki iyak sohasiga qoʻyadi; keyin foydalanuvchi uni siljita
   oladi. Natija rasmning ichiga «pishiriladi». [E2|SRC-027]
4. **Biriktirilgan stikerlar:** stikerli rasm yuborilganda qabul qiluvchi qaysi toʻplamlar
   ishlatilganini bila oladi. [E2|SRC-027]
5. **@Stickers mini-ilovasi** toʻplamlarni boshqarish va **foydalanish statistikasi** uchun.
   Eslatma: hujjatga koʻra @stickers botining **tahrirlash rejimi eskirgan** — endi ilova ichidagi
   muharrir ishlatiladi. [E2|SRC-027, SRC-028]

---

## Keng tarqalgan xatolar va professional maslahatlar

- **Xato:** emojini 512×512 qilib yuklash. Emoji **100×100** boʻlishi shart. [E2|SRC-028]
- **Xato:** 4 soniyalik animatsiya tayyorlash — **3 soniya** chegara. [E2|SRC-028]
- **Xato:** maxsus emoji toʻplamini tayyorlab, hammaga tarqatish va «nega ishlamayapti?» deb
  soʻrash — **ishlatish uchun Premium kerak**. [E2|SRC-028]
- **Xato:** stikerlar yoʻqoldi deb oʻylash. Koʻpincha ular **arxivga** tushgan (M14-008).
- **Maslahat:** shaffof fon + oq kontur + qora soya — hujjatning oʻz tavsiyasi. [E2|SRC-028]
- **Maslahat:** video stiker **takrorlanadigan** boʻlsin, aks holda u bir marta oʻynab qotib
  qoladi. [E2|SRC-028]
- **Maslahat:** biznes akkauntingiz boʻlsa, yangi chatdagi salomlashuv stikeri oʻrniga
  **biznes tanishtiruvingiz** koʻrsatiladi — uni sozlashni unutmang (M11-007). [E2|SRC-027]

## Bogʻliq modullar

- Reaksiyalar → **M26** · Emoji status → **M01** · Premium farqlari → **M10**
- Biznes tanishtiruvi → **M11** · Media muharriri → **M37** · Saqlangan GIF limiti → **M09**
- Qidiruv → **M15** · Til va kalit soʻzlar → **M33** · Botlar va mini-ilovalar → **M07**, **M08**
