# M12 — STORIES & SOCIAL · funksiya kartalari

**Tekshirilgan:** rasmiy hujjat 2026-11-25 · Telegram Desktop **7.4.6 x64** (ilovada versiya tasdiqlandi, E1)
**Asosiy manba:** SRC-023 (`core.telegram.org/api/stories`), SRC-004 (`telegram.org/faq`)

> **Platformalar haqida.** SRC-023 — protokol (MTProto) darajasidagi hujjat: funksiya borligini
> tasdiqlaydi, lekin har bir ilovadagi tugma yoʻlini emas. Platforma qatorlari `NOT VERIFIED·E5`,
> protokol qatori E2. Stories asosan mobil ilovalarda toʻliq; Desktop da qoʻllab-quvvatlash
> darajasi tekshirilmagan.

---

### M12-001 · Stories — umumiy tushuncha
**Modul:** M12 · **Egasi (home):** M12 · **Xavf:** T2 (joylash — ommaviy harakat) · **Holat:** DRAFT

**Nima bu?** Vaqtinchalik post: muddati tugagach faol roʻyxatdan chiqadi. Story uch turdagi
egadan joylanishi mumkin: **oddiy foydalanuvchi**, **kanal** va **superguruh**. [E2|SRC-023]

**Qayerda koʻrinadi?** Kontaktlar, obuna boʻlingan kanal/superguruhlar va oʻzgarishlar kanali
(changelog) ning faol storylari bosh ekrandagi **harakatlar paneli**da (action bar) koʻrsatiladi. [E2|SRC-023]

**Platformalar**

| | Protokol | Windows | macOS/Linux | Android | iOS | Web |
|---|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-023 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Skrinshot mavjud emas:** modul hujjatlardan yozildi; story interfeysi ochilmadi (maxfiylik).

**Rasmiy manbalar:** SRC-023 · **Bogʻliq:** M01 (profil), M06 (kanallar), M31 (boostlar)

---

### M12-002 · Story joylash (Posting)
**Xavf:** T2 · **Holat:** DRAFT

**Qanday ishlaydi?**
1. Ilova avval **joylash mumkinligini** soʻraydi: bu tekshiruv boʻsh «slot» sonini qaytaradi.
   Slotlar soni = sozlamadagi chegara minus hozir faol storylar soni. [E2|SRC-023·LIM-019]
2. Kanal yoki superguruh nomidan joylash uchun **ikki shart** bor:
   - foydalanuvchi admin boʻlishi va **story joylash huquqi**ga ega boʻlishi kerak,
     aks holda «admin huquqi kerak» xatosi qaytadi; [E2|SRC-023]
   - kanal/superguruh **yetarlicha boost** olgan boʻlishi kerak, aks holda «boost kerak»
     xatosi qaytadi. [E2|SRC-023] → boost mexanikasi **M31**.

**Muhim:** story joylash — ommaviy harakat. Men hech qachon story joylamayman (H14, T2).

**Limitlar:** LIM-019 (faol story slotlari — server sozlamasi)

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-023 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-023 · **Bogʻliq:** M31 (boost), M05/M06 (admin huquqlari)

---

### M12-003 · Muddat tugashi va avtomatik arxiv
**Xavf:** T0 · **Holat:** DRAFT

**Nima boʻladi?** Faol story muddati tugagach **avtomatik ravishda story arxiviga** tushadi.
Arxivdagi storylarni faqat **joylagan odam** koʻradi; kanal/superguruh storylari uchun —
tegishli huquqga ega adminlar. [E2|SRC-023]

**Diqqat — ikki xil «arxiv»:** (1) **story arxivi** — muddati tugagan storylar ombori;
(2) **arxiv papkasi** — chatlar uchun papka. Bular boshqa-boshqa narsa; boshqalarning yashirilgan
storylari UI qulayligi uchun arxiv papkasida koʻrsatiladi, lekin ular story arxiviga tushmaydi. [E2|SRC-023]

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-023 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-023 · **Bogʻliq:** M04 (arxiv papkasi)

---

### M12-004 · Profilga mahkamlash (Highlights / Pinned stories)
**Xavf:** T2 · **Holat:** DRAFT

**Nima bu?** Arxivdagi storyni profilga **mahkamlash** mumkin — shunda u profilni ochgan
foydalanuvchilarga koʻrinadi. Story joylashda «mahkamlansin» belgisi qoʻyilsa, muddati tugagach
avtomatik mahkamlanadi. [E2|SRC-023]

**Yuqoriga mahkamlash:** profilga mahkamlangan storylarning bir qismini **profil tepasiga**
chiqarish mumkin; ular profil ochilganda birinchi koʻrsatiladi. Soni server sozlamasi bilan
cheklangan. [E2|SRC-023·LIM-020]

**Limitlar:** LIM-020 (tepaga mahkamlanadigan storylar soni — server sozlamasi)

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-023 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-023 · **Bogʻliq:** M01 (profil koʻrinishi)

---

### M12-005 · Tahrirlash va oʻchirish (Editing / Deleting)
**Xavf:** **T3 — oʻchirish** (men bajarmayman, H2) · **Holat:** DRAFT

**Tahrirlash:** joylangan storyni tahrirlash mumkin. Hujjatda muhim texnik nuans bor: fayl
atributlarini oʻzgartirish odatda mediani qayta yuklashni talab qiladi, chunki atributlar
media ichiga «yopishtirilgan»; video storylar uchun esa muqova vaqtini oʻzgartirish
qayta yuklashsiz ham mumkin. [E2|SRC-023]

**Oʻchirish:** faol, mahkamlangan yoki arxivdagi bir yoki bir nechta storyni ID si boʻyicha
oʻchirish mumkin. **Qaytarib boʻlmaydi.** [E2|SRC-023]

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-023 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-023

---

### M12-006 · Story maxfiyligi va bloklash
**Xavf:** T2 · **Holat:** DRAFT

**Nima bu?** Foydalanuvchilarni alohida **story bloklash roʻyxati**ga qoʻshib, ularga barcha
storylaringizni koʻrsatmaslik mumkin. Bu oddiy bloklashdan **alohida** roʻyxat. [E2|SRC-023]

**Maxfiylik maslahati:** story — ommaviy kontent. Joylashdan oldin kadrdagi hamma narsani
tekshiring: hujjat, manzil, maktab/ish nomi, bola yuzi, avtomobil raqami. Story muddati tugasa ham,
uni koʻrgan odam skrinshot olgan boʻlishi mumkin.

**Qoʻshimcha maxfiylik sozlamalari** (kim koʻra oladi: hamma / kontaktlar / tanlanganlar) — bu
MTProto hujjatida emas, foydalanuvchi interfeysida; `NOT VERIFIED·E5`, M02 bilan birga tekshiriladi.

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-023 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-023 · **Bogʻliq:** M02 (maxfiylik), M45 (xavfsizlik)

---

### M12-007 · Koʻruvchilar roʻyxati (Story viewers)
**Xavf:** T0 (oʻqish) · **Holat:** DRAFT

**Nima bu?** Storyga qaragan va munosabat bildirgan foydalanuvchilar roʻyxati.

**Premium farqi (muhim):** toʻliq roʻyxat **har doim** faqat Premium foydalanuvchilarga
koʻrinadi. Premiumsiz foydalanuvchi joylagan storyda roʻyxat story muddati tugagach ma’lum
vaqtdan keyin **oʻchiriladi**. [E2|SRC-023·LIM-021] `PREMIUM ONLY` (qisman)

**Kanal storylari:** kanal/superguruh storylari uchun alohida usul ishlatiladi va unda
**koʻrishlar ma’lumoti boʻlmaydi** — faqat reaksiyalar va ommaviy ulashishlar. [E2|SRC-023]

**Limitlar:** LIM-021 (koʻruvchilar roʻyxati saqlanish muddati — server sozlamasi)

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-023 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| Premium | toʻliq roʻyxat uchun **kerak** | — | — | — | — |

**Rasmiy manbalar:** SRC-023 · **Bogʻliq:** M10 (Premium), M46 (statistika)

---

### M12-008 · Reaksiyalar va javoblar
**Xavf:** T2 · **Holat:** DRAFT

**Reaksiya:** interfeysdagi oddiy tugma orqali istalgan reaksiya yuboriladi; story egasiga
xabarnoma keladi (agar yoqilgan boʻlsa). [E2|SRC-023]

**Taklif qilingan reaksiyalar:** story egasi ma’lum reaksiyalarni **tugma sifatida** taklif
qilishi mumkin. Hujjat ularning koʻrinishini ham tasvirlaydi: dumaloq, komiks uslubidagi
«fikr pufagi», oq fon, markazda reaksiya; qorongʻi rejim uchun qora fon; «dumi» oʻngda yoki
(belgi qoʻyilsa) chapda. Soni server sozlamasi bilan cheklangan. [E2|SRC-023·LIM-022]

**Javob yozish:** foydalanuvchilar va superguruhlar storysiga oddiy xabar sifatida javob
yoziladi — javob story ga bogʻlanadi. [E2|SRC-023]

**Limitlar:** LIM-022 (bitta storydagi taklif reaksiyalari soni — server sozlamasi)

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-023 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-023 · **Bogʻliq:** M26 (reaksiyalar uyi)

---

### M12-009 · Ulashish va repost
**Xavf:** T2 · **Holat:** DRAFT

**Ulashish:** story oddiy xabar sifatida istalgan chatga yuborilishi mumkin; u **story egasidan
forward qilingan xabar** koʻrinishida koʻrsatiladi (texnik jihatdan forward emas). [E2|SRC-023]

**Avtomatik eslatma:** agar story egasi sizni story matnida eslasa (mention), sizga avtomatik
ravishda shu storyga havola qiluvchi xabar keladi. [E2|SRC-023]

**Repost:** boshqa storyni oʻz storyingiz sifatida qayta joylash mumkin; asl story haqidagi
ma’lumot saqlanadi. Mediani oʻzgartirish (masalan, ustiga dumaloq video reaksiya qoʻyish)
mumkin — bunda «oʻzgartirilgan» belgisi qoʻyiladi. [E2|SRC-023]

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-023 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-023 · **Bogʻliq:** M03 (forward)

---

### M12-010 · Media areas — bosiladigan sohalar
**Xavf:** T0 · **Holat:** DRAFT

**Nima bu?** Story ustida joylashgan **bosiladigan toʻrtburchak sohalar**: animatsiyalangan
qoplamalar bilan. Har bir sohaning koordinatasi va oʻlchami alohida belgilanadi. [E2|SRC-023]

**Hujjatda keltirilgan turlar:** joylashuv teglari · kanal postiga havola · reaksiya ·
URL (havola) · ob-havo · kolleksion sovgʻalar. [E2|SRC-023]

**Amaliy ma’no:** stiker va yorliqlar — bu «bezak» emas, ular bosiladigan element. Masalan
mahsulot storysiga URL sohasi qoʻyilsa, mijoz toʻgʻridan-toʻgʻri sahifaga oʻtadi.

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-023 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-023 · **Bogʻliq:** M28 (kolleksion sovgʻalar), M36 (joylashuv)

---

### M12-011 · Live stories †
**Xavf:** T2 · **Holat:** DRAFT · **†** (prompt loyihalashda qoʻshilgan — mavjudligi tasdiqlandi)

**Nima bu?** Story bilan bogʻlangan **jonli guruh qoʻngʻirogʻi**. Har bir egada bir vaqtda
faqat **bitta** faol live story boʻlishi mumkin. Bitta nashriyotchi (publisher) boʻladi,
qolganlar tinglovchi sifatida qoʻshiladi. [E2|SRC-023]

**Imkoniyatlari:** story roʻyxatida koʻrinadi; xabarlar, reaksiyalar, pullik izohlar va
xayriyalarni qoʻllab-quvvatlaydi; tugagach **video yozuvi bilan almashtiriladi**. [E2|SRC-023]

**Toʻliq API oqimi** alohida sahifada — M32 (jonli translyatsiyalar) bilan birga ochiladi.

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-023 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-023 · **Bogʻliq:** M13 (qoʻngʻiroqlar), M32 (translyatsiya), M27 (pullik izohlar)

---

### M12-012 · Story albomlari †
**Xavf:** T2 · **Holat:** DRAFT · **†** (mavjudligi tasdiqlandi)

**Nima bu?** Storylarni **albomlarga** guruhlash: albom yaratish, nomini oʻzgartirish, story
qoʻshish/oʻchirish/tartiblash, albomlarni profilda qayta tartiblash va albomni oʻchirish.
Yangi joylangan story darhol bir yoki bir nechta albomga qoʻshilishi mumkin. [E2|SRC-023]

**Amaliy ma’no:** mahsulot turkumlari, mijoz sharhlari, «oldin/keyin» — har biri alohida albom.

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-023 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-023

---

### M12-013 · Stealth mode (koʻrinmas rejim) `PREMIUM ONLY`
**Xavf:** T2 · **Holat:** DRAFT

**Nima bu?** Premium foydalanuvchilar **koʻrinmas rejim**ni yoqishi mumkin. U ikki yoʻnalishda
ishlaydi: [E2|SRC-023]
- **orqaga:** yaqin oʻtmishda ochilgan storylardagi koʻrishlaringiz **oʻchiriladi**;
- **oldinga:** keyingi ma’lum vaqt davomida koʻrishlaringiz **yashiriladi**.

Ikkala davr ham server sozlamasi bilan belgilanadi. Rejimni qayta yoqish uchun **kutish davri**
bor; muddatidan oldin urinilsa, server necha soniya qolganini bildiruvchi xato qaytaradi. [E2|SRC-023]

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-023 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| Premium | **kerak** | — | — | — | — |

**Rasmiy manbalar:** SRC-023 · **Bogʻliq:** M10 (Premium), M02 (maxfiylik)

---

### M12-014 · Boshqalarning storylarini yashirish
**Xavf:** T2 · **Holat:** DRAFT

Ma’lum bir egadagi faol storylarni **yashirish** mumkin — shunda ular bosh ekrandagi harakatlar
panelida koʻrinmaydi va faqat arxiv papkasi ochilganda koʻrsatiladi. [E2|SRC-023]

**Rasmiy manbalar:** SRC-023 · **Bogʻliq:** M04

---

### M12-015 · Statistika →M46
Story statistikasi va ommaviy chatlarga ulashishlar/repostlar alohida usullar bilan olinadi;
grafiklar koʻrinishida koʻrsatiladi. [E2|SRC-023]
Toʻliq tavsif — **M46 ANALYTICS_STATISTICS**.

### M12-016 · Boost talablari →M31
Kanal/superguruh nomidan story joylash uchun boost talab qilinadi. [E2|SRC-023]
Toʻliq tavsif — **M31 BOOSTS_GIVEAWAYS**.

---

## Seed qoplamasi (section 15)
Personal/Group/Channel Stories → M12-001 · Create Stories → M12-002 · Photos/Videos → M12-002,
M12-005 (media turi hujjatda alohida boʻlim emas — MERGED) · Story Privacy → M12-006 ·
Duration/Expiration → M12-003 · Captions → M12-009 (mention) + `NOT VERIFIED` (UI) ·
Story Stickers → M12-010 (media areas) · Story Reactions → M12-008 · Story Links → M12-010 (URL sohasi) ·
Story Viewers → M12-007 · Story Archives → M12-003 · Story Highlights → M12-004 ·
Story Editing → M12-005 · Story Statistics → M12-015 →M46 · Boost Requirements → M12-016 →M31 ·
† live stories → M12-011 · † story albums → M12-012. **Qoʻshimcha topildi:** stealth mode (M12-013),
boshqalarning storylarini yashirish (M12-014), repost (M12-009).
