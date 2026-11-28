# M33 — LANGUAGE & TRANSLATION SYSTEMS · funksiya kartalari

**Sana:** 2026-11-27 · **Dalil:** E2 (rasmiy hujjatlar, sxema va rasmiy platforma)
**Yangi manbalar:** SRC-096, SRC-097, SRC-098 · **Qayta ishlatilgan:** SRC-057, SRC-087, SRC-004
**Limitlar (yangi):** LIM-150 … LIM-153 · **Qayta ishlatilgan:** LIM-056, LIM-057, LIM-058, LIM-117

> **Doira: M33 va qoʻshni modullar chegarasi.** §15 ning egalik xaritasi
> «tilni **qanday almashtirish**» ni M16 ga, «til paketi **texnologiyasi**» ni
> M33 ga beradi. M22-011 va M22-012 esa M33 ga yoʻnaltiradi, ya’ni **toʻliq
> tushuntirish shu yerda**.
>
> | Mavzu | Uy moduli |
> |---|---|
> | Interfeys tilini almashtirish (sozlama yoʻli) | **M16-015** |
> | Til paketi texnologiyasi, `langpack.*`, koʻplik, RTL | **M33** |
> | Xabar tarjimasi va real vaqtli tarjima | **M33** |
> | Kanal avtotarjimasi (funksiya) | **M33** · boost darajasi **M31-007** |
> | Bot API `language_code` va lokalizatsiya | **M33** · botlar **M07/M42** |
> | Tarjima platformasi va rasmiy tarjimonlik | **M33** |
> | Ovozli xabar transkripsiyasi | **M22-002** |
> | Emoji kalit soʻzlari tili | **M14** |
>
> **Ikki qatlamni aralashtirmaslik kerak.** «Til» Telegramda **ikki boshqa**
> tizim: (1) **interfeys tili** — ilovaning oʻz matnlari, til paketi bilan
> keladi; (2) **xabar tarjimasi** — boshqa odamlarning matnini tarjima qilish.
> Ular turli metodlar, turli cheklovlar va turli Premium shartlariga ega.

---

## A. Interfeys tili — til paketi texnologiyasi

### M33-001 · Rasmiy hujjat holati: til paketi uchun **maqola yoʻq**
Manfiy natija, ataylab birinchi kartaga qoʻyildi. `core.telegram.org/api`
indeksida til paketlari (interfeys lokalizatsiyasi) uchun **alohida maqola
yoʻq**. Indeksdagi tilga tegishli yagona maqola — `api/translation`, u esa
**faqat xabar tarjimasini** yozadi. [E2|SRC-096, SRC-057]

**Shuning uchun:** til paketi texnologiyasi bu modulda **sxemadan** (SRC-096,
layer 225) olingan — ya’ni metod va obyektlarning **borligi** tasdiqlangan,
lekin ularning **ma’nosi** hech qayerda tushuntirilmagan (M33-008).

**Qoida qoʻllanildi (VR-044):** `api/langpack` kabi manzil **taxmin
qilinmadi**. Mavjud boʻlmagan sahifaga havola berilmadi.

**Rasmiy manbalar:** SRC-096, SRC-057 · **Bogʻliq:** M21, M41

---

### M33-002 · `langpack.*` — beshta metod
Sxema layer 225 da til paketlari uchun **besh** metod bor: [E2|SRC-096]

| Metod | Nima qiladi (imzosidan) |
|---|---|
| `langpack.getLangPack` | `lang_pack`, `lang_code` → `LangPackDifference` — butun paketni oladi |
| `langpack.getDifference` | `from_version` berib **faqat oʻzgarishlarni** oladi |
| `langpack.getStrings` | `keys:Vector<string>` → **aniq qatorlarni** oladi |
| `langpack.getLanguages` | `lang_pack` → mavjud tillar **roʻyxati** |
| `langpack.getLanguage` | bitta til haqida ma’lumot |

**Amaliy xulosa:** mijoz butun paketni **har safar** yuklab olmaydi —
`getDifference` bilan faqat oʻzgargan qatorlarni oladi (M33-006).

**Rasmiy manbalar:** SRC-096

---

### M33-003 · `langPackLanguage` — til haqida nima ma’lum
Sxemadagi obyekt uch **flag** va yetti **maydon** beradi: [E2|SRC-096]

| Flag | Ma’nosi (nomidan) |
|---|---|
| `official` (flags.0) | rasmiy til |
| `rtl` (flags.2) | **oʻngdan chapga** yoziladigan til |
| `beta` (flags.3) | sinov holatida |

| Maydon | Nima |
|---|---|
| `name` / `native_name` | inglizcha nomi / tilning **oʻzidagi** nomi |
| `lang_code` | til kodi |
| `base_lang_code` (flags.1, ixtiyoriy) | **asos** til kodi |
| `plural_code` | koʻplik qoidalari kodi |
| **`strings_count`** | paketdagi qatorlar **soni** |
| **`translated_count`** | **tarjima qilingan** qatorlar soni |
| **`translations_url`** | tilning tarjima platformasidagi havolasi |

**Eng muhim ikki maydon:** `strings_count` va `translated_count` — ya’ni
**har til uchun toʻliqlik darajasi** API orqali oʻqiladi. Bu M33-023 dagi
savolga («oʻzbek tili qanchalik tarjima qilingan?») javob beradigan **yagona
rasmiy** yoʻl.

**Rasmiy manbalar:** SRC-096 · **Bogʻliq:** M33-023

---

### M33-004 · Qator uch xil boʻladi
`LangPackString` turi uchta koʻrinishga ega: [E2|SRC-096]

| Konstruktor | Qachon |
|---|---|
| `langPackString` | oddiy qator: `key` + `value` |
| `langPackStringPluralized` | **koʻplik** shakllari bor qator (M33-005) |
| `langPackStringDeleted` | qator **oʻchirilgan** — faqat `key` qoladi |

**`langPackStringDeleted` nima uchun kerak:** inkremental yangilanishda
«bu qatorni oʻchir» degan signal uzatilishi kerak; aks holda mijozda eski
matn qolib ketardi (M33-006).

**Rasmiy manbalar:** SRC-096

---

### M33-005 · Koʻplik: **oltita** kategoriya
`langPackStringPluralized` oltita qiymat maydoniga ega — beshtasi
**ixtiyoriy**, bittasi **majburiy**: [E2|SRC-096 · LIM-150]

| Maydon | Holati |
|---|---|
| `zero_value` (flags.0) | ixtiyoriy |
| `one_value` (flags.1) | ixtiyoriy |
| `two_value` (flags.2) | ixtiyoriy |
| `few_value` (flags.3) | ixtiyoriy |
| `many_value` (flags.4) | ixtiyoriy |
| **`other_value`** | **majburiy** |

Ya’ni har tilda kamida **bitta** shakl (`other_value`) boʻlishi shart, qolgani
tilga qarab toʻldiriladi. Qaysi kategoriyalar kerakligini `plural_code`
belgilaydi (M33-003).

**Oʻzbek tili uchun amaliy qayd:** oʻzbek tilida son bilan kelgan ot
**koʻplik qoʻshimchasini olmaydi** («5 ta xabar», «5 ta xabarlar» emas),
ya’ni koʻp holatda `other_value` yetarli boʻladi. Lekin bu **loyihaning
lingvistik qaydi**, hujjatdan olingan fakt **emas**. [NOT VERIFIED·E5]

**Mijoz kategoriyani qanday tanlashi hujjatlanmagan** — sxemada proza yoʻq
(M33-008). [E2|SRC-096]

**Limitlar:** LIM-150 · **Rasmiy manbalar:** SRC-096

---

### M33-006 · Inkremental yangilanish va **ikki** update
`langPackDifference` toʻrt maydonga ega: `lang_code`, **`from_version`**,
**`version`**, `strings`. [E2|SRC-096]

Serverdan ikki xil xabar keladi: [E2|SRC-096]

| Update | Ma’nosi (nomidan) |
|---|---|
| `updateLangPack` | tayyor **difference** keladi |
| `updateLangPackTooLong` | farq **juda katta** — `lang_code` beriladi, mijoz paketni qaytadan oladi |

**Nega bu muhim:** tarjima platformasida qabul qilingan qator «no updates
required» tarzda ilovada paydo boʻlishining **mexanizmi** aynan shu
(M33-020). Ilova yangilanmaydi — **til paketi** yangilanadi.

**Rasmiy manbalar:** SRC-096 · **Bogʻliq:** M33-020, M19 (yangilanishlar)

---

### M33-007 · Mijoz tilni qanday e’lon qiladi
Til ma’lumoti ulanishning **eng boshida** uzatiladi: `initConnection`
parametrlari ichida `system_lang_code`, `lang_pack` va `lang_code` bor. [E2|SRC-096]

Serverning `config` obyekti esa uchta tegishli maydon qaytaradi: [E2|SRC-096]

| Maydon | Nima |
|---|---|
| `suggested_lang_code` | server **taklif qilgan** til |
| `lang_pack_version` | joriy paket versiyasi |
| `base_lang_pack_version` | **asos** paket versiyasi |

**Ya’ni uch daraja bor:** tizim tili (`system_lang_code`) · tanlangan til
(`lang_code`) · server taklifi (`suggested_lang_code`). Telegram yangi
foydalanuvchiga tilni shu asosda taklif qiladi.

**Bu maydonlarning aniq semantikasi hujjatlanmagan** (M33-008). [E2|SRC-096]

**Rasmiy manbalar:** SRC-096 · **Bogʻliq:** M16-015, M41

---

### M33-008 · Sxemada **proza yoʻq** — nima hujjatlanmagan
Bu modulning eng muhim metodologik qaydi. `core.telegram.org/schema` —
**TL ta’riflari** roʻyxati; u metod va maydon **nomlarini** beradi, lekin
**tushuntirish bermaydi**. [E2|SRC-096]

Shuning uchun quyidagilar **`NOT VERIFIED`**: [NOT VERIFIED·E5]

| № | Nima hujjatlanmagan |
|---|---|
| 1 | `lang_pack` qiymati nima boʻlishi kerak (qiymatlar roʻyxati yoʻq) |
| 2 | `base_lang_code` qanday ishlatiladi (meros mexanikasi) |
| 3 | Mijoz koʻplik kategoriyasini **qanday** tanlaydi |
| 4 | `plural_code` qiymatlari qanday boʻladi |
| 5 | **Maxsus / norasmiy** til paketi qoʻllab-quvvatlanadimi va havolasi qanday ishlaydi |
| 6 | `strings_count` aynan nimani sanaydi |
| 7 | `rtl` flagi interfeysda **nimani** oʻzgartiradi |

**Qoida:** bu yettita band **taxmin qilinmadi**. Ularning javobi faqat
**rasmiy mijoz kodida** (E3) boʻlishi mumkin — `tdesktop`, `Telegram-iOS`
va boshqalar. Bu modulda kod **oʻqilmadi**; nomzod modullar — **M41, M48**.

**Rasmiy manbalar:** SRC-096 · **Bogʻliq:** M41, M48

---

### M33-009 · Oʻngdan chapga (RTL) qoʻllab-quvvatlash
RTL ikki joyda **rasman** mavjud: [E2|SRC-096, SRC-097]

| Qatlam | Nima |
|---|---|
| Til paketi | `langPackLanguage` ning **`rtl`** flagi (flags.2) |
| Bot API | `RichMessage.is_rtl` — «True, if the rich message must be shown right-to-left»; `InputRichMessage.is_rtl` — «Pass True if the rich message must be shown right-to-left» |

**Nima hujjatlanmagan:** `rtl` flagi interfeysda **aniq nimani** oʻzgartiradi
(maket, matn yoʻnalishi, ikonkalar oʻrni) — sahifalar aytmaydi
(M33-008). [NOT VERIFIED·E5]

**Oʻzbek tili uchun:** oʻzbek lotin yozuvi **chapdan oʻngga**, ya’ni `rtl`
flagi qoʻyilmaydi. Arab yozuvidagi oʻzbek varianti rasmiy til paketi
sifatida **mavjud emas** (M33-023).

**Rasmiy manbalar:** SRC-096, SRC-097 · **Bogʻliq:** M40 (qulaylik)

---

## B. Xabar tarjimasi

### M33-010 · `messages.translateText` — ikki ish rejimi
Tarjima **serverda** bajariladi (API metodi). Metod **ikki** usulda
chaqiriladi: [E2|SRC-057]

| Rejim | Parametrlar | Nima tarjima qilinadi |
|---|---|---|
| Chat xabarlari | `peer` + `id` | chatdagi aniq xabarlar |
| Umumiy matn | `text:Vector<TextWithEntities>` | «a generic list of messages», masalan **Instant View** maqolalari |

Qoʻshimcha parametrlar: **`to_lang`** (majburiy — qaysi tilga) va
**`tone`** (ixtiyoriy). Natija `messages.translateResult` →
`Vector<TextWithEntities>`. [E2|SRC-057]

**`tone` — kam ma’lum parametr:** sxemada bor, lekin uning qiymatlari va
ta’siri hujjatda **tushuntirilmagan**. [NOT VERIFIED·E5]

**Keshlash qoidasi hujjatda yoʻq.** [E2|SRC-057]

**Rasmiy manbalar:** SRC-057

---

### M33-011 · Premium chegarasi: **matn hammaga, uslub Premiumga**
Bu — M33 ning eng aniq va eng koʻp notoʻgʻri tushunilgan fakti. Hujjat
soʻzma-soʻz aytadi: natija «**only for Telegram Premium users**, the
corresponding styled text entities» bilan keladi. [E2|SRC-057]

| Kim | Nimani oladi |
|---|---|
| Premiumsiz | tarjima qilingan **matn** |
| Premium | tarjima qilingan matn **+ uslub** (qalin, kursiv, havolalar joyida) |

Ya’ni «tarjima Premium funksiyasi» degan da’vo **notoʻgʻri**: xabarni
tarjima qilish **hammaga** ochiq, Premium esa **formatlashni** saqlaydi va
**real vaqtli** rejimni beradi (M33-012).

**Rasmiy manbalar:** SRC-057 · **Bogʻliq:** M10

---

### M33-012 · Real vaqtli chat tarjimasi — **Premium**
Hujjat: «Telegram Premium users may even enable **real-time** chat
translation.» [E2|SRC-057]

Yoqilganda mijoz «store the preference locally and invoke
`messages.translateText` for **every received message**, preferably
**batching** requests by specifying multiple message IDs in `id`». [E2|SRC-057]

**Ya’ni real vaqtli tarjima — mijoz tomonidagi avtomatlashtirish:** server
«chatni tarjima rejimiga» oʻtkazmaydi; mijoz har xabar uchun metodni
chaqiradi va soʻrovlarni **guruhlaydi**.

**Guruhlash chegarasi hujjatda yoʻq** (bir soʻrovda nechta ID boʻlishi
mumkinligi aytilmagan). [E2|SRC-057]

**Rasmiy manbalar:** SRC-057 · **Bogʻliq:** M10, M21 (rate limit)

---

### M33-013 · Taklif qachon chiqadi: **8 · 35% · 65%**
Mijoz tilni **qurilmaning oʻzida** aniqlaydi: «a **local** language
recognition model». Ya’ni matn aniqlash uchun serverga **yuborilmaydi**. [E2|SRC-057]

**Qamrov:** shaxsiy chatlar (**secret chat emas**), guruhlar va kanallar. [E2|SRC-057]

Tarjima taklifi (popup) **uch shart** bir vaqtda bajarilganda chiqadi: [E2|SRC-057 · LIM-056, LIM-057, LIM-058]

| Shart | Qiymat |
|---|---|
| Model ishlagan xabarlar soni | kamida **8** |
| Tili muvaffaqiyatli aniqlangan ulush | kamida **35%** |
| Aniqlanganlar ichida **chet tilidagi** ulush | kamida **65%** |

**«Chet tili» nima:** tizim tili **emas**, ilova tili **emas**, va
foydalanuvchi tomonidan **chiqarib tashlanmagan** til. [E2|SRC-057]

**Aniqlangan til** — barcha ishlangan xabarlar ichida **eng koʻp
uchragani**. [E2|SRC-057]

**Muhim shart:** bu mantiq faqat **Premium** akkauntda ishlaydi — «If the
currently logged in account is a Premium account». [E2|SRC-057]

**Limitlar:** LIM-056, LIM-057, LIM-058 · **Rasmiy manbalar:** SRC-057

---

### M33-014 · «Tarjima qilinmasin» roʻyxati — maydoni **hujjatlanmagan**
Manfiy natija. Popup ikki variant beradi: real vaqtli tarjimani **yoqish**
yoki aniqlangan tilni tarjimadan **chiqarib tashlash**. [E2|SRC-057]

**Lekin:** sahifa chiqarib tashlangan tillar roʻyxati uchun **hech qanday
maydon yoki metod nomini bermaydi**. U faqat «a language that was **not
explicitly excluded** from translation by the user» deb eslatib oʻtadi. [E2|SRC-057]

**Ya’ni:** «tarjima qilinmaydigan tillar» sozlamasi interfeysda **bor**
(M16/M22 orqali koʻrinadi), lekin uning **API tomoni** hujjatlanmagan —
ehtimol **mahalliy** sozlama. [NOT VERIFIED·E5]

**Aralashtirmaslik kerak:** `translations_disabled` — **boshqa** narsa; u
**butun chat** uchun ishlaydi, **til** uchun emas (M33-015).

**Rasmiy manbalar:** SRC-057

---

### M33-015 · `translations_disabled` — **chat** darajasidagi oʻchirish
Metod: `messages.togglePeerTranslations`, `disabled` flagi bilan. [E2|SRC-057]

Natija uch obyektda koʻrinadi: [E2|SRC-057]

| Obyekt | Flag |
|---|---|
| `userFull` | flags.23 |
| `chatFull` | flags.19 |
| `channelFull` | flags2.3 |

**Nima uchun serverda saqlanadi:** flag «signaling to the **other sessions**
that the autotranslation popup should not be displayed» — ya’ni rad etish
**barcha qurilmalarga** tarqaladi. [E2|SRC-057]

**Rasmiy manbalar:** SRC-057

---

### M33-016 · Kanal avtotarjimasi — **Premiumsiz ham**
Metod: `channels.toggleAutotranslation`. Shart: «After reaching the **boost
level** specified in the `channel_autotranslation_level_min` client
configuration parameter». [E2|SRC-057 · LIM-117]

Hujjatlangan standart daraja: **3** (uy kartasi — M31-007). [E2|SRC-087 · LIM-117]

**Eng muhim fakt:** yoqilgandan keyin kanal «autotranslation of all messages
for **all users** (including those **without a Premium subscription**)» ni
beradi. [E2|SRC-057]

> Ya’ni bu — hujjatda tasvirlangan **yagona** Premiumsiz tarjima
> imkoniyati. Qolgan barcha avtomatik tarjima Premiumga bogʻlangan
> (M33-011, M33-012).

**Qoʻshimcha mexanika:** [E2|SRC-057]
- `channel` obyektining **flags2.15** = `autotranslation` flagi;
- yoqish/oʻchirish admin jurnaliga tushadi:
  `channelAdminLogEventActionToggleAutotranslation`.

**Hujjatlanmagan:** asl matn saqlanadimi va foydalanuvchi uni koʻra oladimi —
sahifa aytmaydi. [NOT VERIFIED·E5]

**Limitlar:** LIM-117 · **Rasmiy manbalar:** SRC-057, SRC-087
**Bogʻliq:** M31-007 (boost darajasi), M06, M46

---

## C. Bot API va lokalizatsiya

### M33-017 · `User.language_code` — va **format ziddiyati**
Bot API da foydalanuvchi obyektida `language_code` maydoni bor: ixtiyoriy,
**«IETF language tag»** sifatida tasvirlangan. [E2|SRC-097]

**Lekin metod parametrlari boshqa formatda:** `setMyCommands`,
`getMyCommands`, `setMyName`, `setMyDescription`, `setMyShortDescription` va
boshqalarda `language_code` — **«A two-letter ISO 639-1 language code»**. [E2|SRC-097]

| Qayerda | Format |
|---|---|
| `User.language_code` | **IETF language tag** (masalan `uz-UZ` boʻlishi mumkin) |
| Metod parametrlari | **ikki harfli ISO 639-1** (`uz`) [LIM-151] |

> **Amaliy xulosa (bot ishlab chiquvchilari uchun):** foydalanuvchidan
> kelgan `language_code` ni metodga **toʻgʻridan-toʻgʻri berib
> boʻlmaydi** — `uz-UZ` kabi qiymatdan **`uz`** ajratib olinishi kerak. Bu
> ziddiyat hujjatda **izohlanmagan**, lekin ikki joyda **ikki xil** yozilgan.

**Yana bir hujjatlanmagan joy:** buyruq izlash tartibida ishlatiladigan
«foydalanuvchi tili» qiymati **qayerdan** olinishi aytilmagan — sahifa uni
`User.language_code` bilan **bogʻlamaydi**. [NOT VERIFIED·E5]

**Limitlar:** LIM-151 · **Rasmiy manbalar:** SRC-097 · **Bogʻliq:** M07, M42

---

### M33-018 · Lokalizatsiyalangan buyruqlar va **fallback zanjiri**
Bot buyruqlari har til uchun alohida qoʻyiladi: `setMyCommands` ning
`language_code` parametri. Boʻsh qoldirilsa: «If empty, commands will be
applied to all users from the given scope, **for whose language there are no
dedicated commands**.» [E2|SRC-097]

**Izlash tartibi** — Telegram birinchi topilgan roʻyxatni qaytaradi
(«The first list of commands which is set is returned»): [E2|SRC-097]

**Shaxsiy chatda — 6 qadam:**
`botCommandScopeChat` + til → `botCommandScopeChat` →
`botCommandScopeAllPrivateChats` + til → `botCommandScopeAllPrivateChats` →
`botCommandScopeDefault` + til → `botCommandScopeDefault`

**Guruh va superguruhda — 12 qadam** [LIM-153]:
`botCommandScopeChatMember` + til → `...ChatMember` →
`...ChatAdministrators` + til → `...ChatAdministrators` (faqat adminlar) →
`botCommandScopeChat` + til → `botCommandScopeChat` →
`...AllChatAdministrators` + til → `...AllChatAdministrators` →
`...AllGroupChats` + til → `...AllGroupChats` →
`botCommandScopeDefault` + til → `botCommandScopeDefault`

**Naqsh:** har bosqichda **avval tilli**, keyin **tilsiz** variant
tekshiriladi. Jami **7** doira (scope) mavjud va ularning **hech birida**
`language_code` maydoni yoʻq — til **metod parametri**. [E2|SRC-097]

**Limitlar:** LIM-153 · **Rasmiy manbalar:** SRC-097 · **Bogʻliq:** M07, M42

---

### M33-019 · Bot profilini lokalizatsiya qilish
Uchta matn har til uchun alohida qoʻyiladi: [E2|SRC-097]

| Nima | Oʻrnatish | Oʻqish |
|---|---|---|
| Nom | `setMyName` | `getMyName` |
| Tavsif | `setMyDescription` | `getMyDescription` |
| Qisqa tavsif | `setMyShortDescription` | `getMyShortDescription` |

Har birida bir xil fallback naqshi: boʻsh `language_code` «for whose language
there is no dedicated name/description/short description» holatida
ishlatiladi. [E2|SRC-097]

**Oʻchirish:** «Pass an **empty string** to remove the dedicated name for the
given language.» [E2|SRC-097]

**`get*` metodlari** `language_code` sifatida «a two-letter ISO 639-1
language code **or an empty string**» qabul qiladi. [E2|SRC-097]

**Qoʻshimcha lokalizatsiya qaydi:** sana-vaqt formatlashda `w` koʻrsatkichi
«Displays the day of the week in the **user’s localized language**». [E2|SRC-097]

**Rasmiy manbalar:** SRC-097 · **Bogʻliq:** M07, M42, M11

---

## D. Tarjima platformasi va rasmiy tarjimonlik

### M33-020 · Platforma: nima va qanday ishlaydi
Rasmiy platforma manzili **havoladan** olindi (taxmin qilinmadi, VR-044):
`core.telegram.org/api` va `api/translation` sahifalarining pastki qismida
«Translations» havolasi. [E2|SRC-098, SRC-057]

**Nima uchun:** «we’re looking for equally smooth **translations** into the
rest of the world’s languages». [E2|SRC-098]

**Qanday ishlaydi (platformaning oʻz tavsifi):** [E2|SRC-098]
1. tizimga **kirish**;
2. yaxshilanishi mumkin boʻlgan **iborani topish**;
3. «suggest a new translation – or **vote** for an existing suggestion»;
4. qabul qilingandan keyin: «the new phrases become **immediately available**
   in Telegram apps, **no updates required**».

**4-banddagi mexanizm** — M33-006 dagi `updateLangPack`: ilova yangilanmaydi,
**til paketi** yangilanadi.

**Rasmiy tillar:** «We’re gradually expanding the list of languages available
to all users from the “**Language**” menu in their apps.» [E2|SRC-098]

**Qamrov — toʻqqizta loyiha:** Android · iOS · TDesktop · macOS · Android X ·
WebK · WebA · Unigram · Emoji. [E2|SRC-098 · LIM-152]

**Yangi til:** platformada «Add a new language» (`/lang/new`) bandi bor. [E2|SRC-098]

**Limitlar:** LIM-152 · **Rasmiy manbalar:** SRC-098, SRC-057
**Bogʻliq:** M20 (WebK/WebA), M48 (rasmiy mijozlar)

---

### M33-021 · Rasmiy tarjimon boʻlish — FAQ qoidalari
`telegram.org/faq` ning «Can I translate Telegram?» boʻlimi: [E2|SRC-004]

- «Telegram is officially available in **many languages** on most platforms —
  and we keep adding more.»
- «**Anyone** can suggest translations and vote for the best ones, so
  Telegram localization is run by the **community**.»

**Rasmiy tarjimani yuritmoqchi boʻlsangiz** («maintain the official
translation to your language on a **continuous** basis»): [E2|SRC-004]

| Qadam | Tafsilot |
|---|---|
| 1 | `@TelegramAuditions` ga murojaat qilish |
| 2 | Tilning **inglizcha nomi** bilan hashtag qoʻshish («e.g. **#Albanian**») |
| 3 | Platformadagi iboralarga «a few **links** to phrases … with your translation suggestions or comments» qoʻshish |
| 4 | «Be sure to read the **Style Guide** carefully **before** you apply.» |

**Oʻzbek tili uchun:** hashtag **#Uzbek** boʻladi (qoida tilning inglizcha
nomini talab qiladi).

**Hujjatlanmagan:** til **qanday** rasmiy maqomga oʻtishi (jarayon,
mezonlar, muddat) — FAQ faqat «officially available in many languages» deydi,
yangi til qoʻshish **tartibini bermaydi**. [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-004 · **Bogʻliq:** M24 (rasmiy kanallar)

---

### M33-022 · Style Guide — beshta tamoyil
Platformaning tarjima sifati talablari: [E2|SRC-098]

| № | Tamoyil | Mohiyati (platformaning oʻzidan) |
|---|---|---|
| 1 | **Consistent** | bir narsa hamma joyda bir xil nomlanadi — nafaqat bitta ilovada, balki **barcha platformalarda** |
| 2 | **Natural** | «You don’t have to always stick to the English original» — ba’zan oʻz tilingizda **tavsiflash** toʻgʻri |
| 3 | **Default** | foydalanuvchi **koʻnikkan** atamani tanlash: Apple, Google va mintaqadagi raqobatchilar nimani ishlatadi |
| 4 | **Beautiful** | til grammatikasi va uslubiga rioya; qisqartmalardan qochish; «o(a)» kabi **jins muammosini** chetlab oʻtish |
| 5 | **MUST FIT** | matn **ajratilgan joyga sigʻishi shart** |

**5-tamoyil eng qiyini.** Platforma nemis tilidagi misolni keltiradi:
«Ende-zu-Ende Verschlüsselung» 28 belgi boʻlgani uchun 25 belgilik joyga
sigʻmagan va nemis jamoasi **atrofdagi iborani** oʻzgartirib yechim topgan. [E2|SRC-098]

**Tipografik talablar:** uzun matn **kesiladi** («Like thi…») yoki
qisqartiriladi («Li…is») — bunga yoʻl qoʻyilmaydi; bir qatorlik matn
**ikki qatorga** chiqmasligi kerak; **osilgan soʻz** va **boʻshliqlardan**
qochish. [E2|SRC-098]

**Oʻzbek tili uchun amaliy xulosa:** oʻzbekcha atamalar inglizchadan
koʻpincha **uzunroq** («Sozlamalar» ← «Settings»), shuning uchun 5-tamoyil
oʻzbek tarjimasida eng koʻp mehnat talab qiladi.

**Rasmiy manbalar:** SRC-098

---

### M33-023 · Oʻzbek tili holati — **NOT VERIFIED** (sababi bilan)
§15 ning «Uzbek localization status» seedi. Halol javob: **aniqlanmadi**.

**Nima tekshirildi:** [E2|SRC-098]
1. `translations.telegram.org` ochildi — «LANGUAGES» boʻlimida **faqat
   `English`** havolasi bor; qolgani «**Other languages…**» ostida yashirilgan.
2. Brauzerda shu element bosildi — roʻyxat **ochilmadi**; element `href` siz
   `<li>` (sinfi `languages-link`), ya’ni roʻyxat **skript** bilan yuklanadi.
3. Platformaning oʻzi «simply **log in**» deydi — ya’ni toʻliq roʻyxat
   **hisobga kirishni** talab qiladi.

**Nega kirilmadi:** platformaga kirish foydalanuvchining **oʻz hisobi**
bilan amalga oshadi va **yangi seans** yaratadi (T2). Loyiha qoidasi
boʻyicha men foydalanuvchi hisobiga kirmayman va kodlarni koʻrmayman (H1,
§4.1). Shuning uchun roʻyxat **oʻqilmadi**.

**Nimani bilamiz va nimani bilmaymiz:**

| Fakt | Holat |
|---|---|
| `telegram.org/faq` **veb-sahifasi** oʻzbek tilida mavjud (`?setln=uz`, «Oʻzbek») | **tasdiqlangan** [E2 · SRC-004] |
| Bu **ilova interfeysi** til paketi bilan **bir xil emas** | **tasdiqlangan** (ikki boshqa tizim — modul sarlavhasiga qarang) |
| Rasmiy **oʻzbek til paketi** bormi, `official` yoki `beta` flagi bilanmi | **NOT VERIFIED** [E5] |
| `strings_count` va `translated_count` qanchaligi | **NOT VERIFIED** [E5] |

**Qanday aniqlanadi (ikki yoʻl, ikkisi ham mashq sifatida yozildi):**
1. **E1 kuzatuv:** ilovada `Settings › Language` roʻyxatini **oʻqish** —
   oʻzbek tili bor-yoʻqligini va yonidagi belgini koʻrish (T0).
2. **API:** `langpack.getLanguages` natijasida `lang_code = uz` qatorini
   topish — unda `official`, `beta`, `strings_count`, `translated_count` va
   `translations_url` **hammasi** boʻladi (M33-003). Bu **eng toʻliq** javob.

**Rasmiy manbalar:** SRC-098, SRC-004 · **Bogʻliq:** M16-015, M33-003

---

### M33-024 · Transkripsiya va emoji tili — stublar
| Mavzu | Uy moduli | Bu yerda |
|---|---|---|
| Ovozli xabar transkripsiyasi | **M22-002, M22-003** | tarjima **emas** — nutqni **matnga** aylantirish; Premiumsiz haftalik kvota bor (VR-030) |
| Emoji kalit soʻzlari tili | **M14** | sxemada `emojiLanguage` va `messages.getEmojiKeywordsLanguages` bor [E2\|SRC-096] |
| Davlatlar roʻyxati tili | **M01** (telefon kodi) | `help.getCountriesList` ham `lang_code` oladi [E2\|SRC-096] |
| Interfeys tilini almashtirish | **M16-015** | sozlama yoʻli shu yerda |

**Rasmiy manbalar:** SRC-096 · **Bogʻliq:** M22, M14, M16
