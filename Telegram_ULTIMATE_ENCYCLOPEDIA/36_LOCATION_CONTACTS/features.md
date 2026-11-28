# M36 — LOCATION & CONTACT FEATURES · funksiya kartalari

**Sana:** 2026-11-27 · **Dalil:** E2 (rasmiy API hujjatlari, sxema va FAQ)
**Yangi manbalar:** SRC-112 · **Qayta ishlatilgan:** SRC-032, SRC-096, SRC-004
**Limitlar:** LIM-190 … LIM-198

> **`[TEST-ACCT]`.** Bu modulda **joylashuv ulashilmadi** (T2 — boshqalar
> koʻradi), **jonli joylashuv yoqilmadi**, **kontakt import qilinmadi**
> (H7 — boshqa odamlarning raqamlari), kontakt **oʻchirilmadi** (T3).
> Hammasi **hujjat** asosida.
>
> ## Doira: M36 va qoʻshni modullar
>
> | Mavzu | Uy moduli |
> |---|---|
> | Xabar turi sifatida joylashuv/kontakt ulashish | **M03-018** (stub → M36) |
> | Biznes joylashuvi va ish vaqti | **M11** |
> | Mini App dagi joylashuv ruxsati | **M08-013** · chuqur **M43** |
> | Story dagi joylashuv tegi | **M12** |
> | Kontakt maxfiyligi (kim raqamni koʻradi) | **M02** |
> | Kontaktlar roʻyxati — interfeys va akkaunt tomoni | **M01-E** |
> | Qidiruvda kontakt topish | **M15** |
> | **Joylashuv ulashish, jonli joylashuv, yaqinlik** | **M36** |
> | **Venue (joy) obyekti** | **M36** |
> | **«Yaqin atrofdagilar» holati** | **M36** |
> | **Kontakt import/sync mexanikasi, eslatmalar, oʻchirish** | **M36** |
>
> ## Metodologiya: bu modulda **uch qatlam** oʻqildi
>
> VR-061 qoidasi (M35 dan keyin qabul qilingan) aynan shu modulda
> **natija berdi**. Uch qatlam **boshqa-boshqa** narsalarni biladi:
>
> | Qatlam | Manba | Nimani beradi |
> |---|---|---|
> | **Foydalanuvchi** | `telegram.org/faq` (SRC-004) | **muddatlar** (15 daqiqa / 1 soat / 8 soat), interfeys qadamlari |
> | **API maqolasi** | `api/live-location` (SRC-112), `api/contacts` (SRC-032) | metodlar, flaglar, mexanika |
> | **Sxema** | `core.telegram.org/schema` (SRC-096) | **e’lon qilingan**, lekin **maqolasiz** obyektlar |
>
> Agar faqat API qatlami oʻqilganda edi, **jonli joylashuvning
> muddatlari butunlay yoʻqolardi** (M36-003). Agar faqat FAQ oʻqilganda
> edi, **venue va «yaqin atrofdagilar»** koʻrinmasdi (M36-013, M36-014).

---

## A. Joylashuv ulashish

### M36-001 · Ikki xil ulashish — va muddatlar
Foydalanuvchi uchun ikki variant bor: [E2|SRC-004]

> «You can send your **current location once**, or share your **live
> location** for **15 minutes**, **1 hour**, **8 hours** — or **until you
> turn it off**.»

| Variant | Muddat |
|---|---|
| Bir martalik | — (statik nuqta) |
| **Jonli** | **15 daqiqa** · **1 soat** · **8 soat** · **oʻzingiz toʻxtatguncha** [LIM-190] |

**Qoʻshimcha qoidalar:** [E2|SRC-004]
- «While sharing, you can **add more time** at any moment»;
- «Live location works in **one-on-one chats and in groups**»;
- «People you share with can **set an alert** to be notified when you get
  close» (→M36-008).

**Kirish nuqtasi:** «Tap the attachment icon and select ’Location’.» [E2|SRC-004]

**Limitlar:** LIM-190 · **Rasmiy manbalar:** SRC-004 · **Bogʻliq:** M03-018

---

### M36-002 · **Muddatlar faqat FAQ da — API maqolasida yoʻq**
Bu — modulning eng muhim **metodologik** topilmasi.

`api/live-location` jonli joylashuvni **toʻliq** tasvirlaydi: konstruktorlar,
flaglar, yangilash, toʻxtatish, yaqinlik ogohlantirishi. Lekin **`period`
maydonining** standart, minimal yoki maksimal qiymati **berilmagan**. [E2|SRC-112]

**Qidirilgan atamalar (VR-059 qoidasi):** `expire` · `expires` ·
`duration` · `stop` · `maximum` · `period` — sahifada **son yoʻq**. [E2|SRC-112]

**FAQ esa aniq uch sonni beradi:** 15 daqiqa · 1 soat · 8 soat (M36-001). [E2|SRC-004]

> **Bu ziddiyat emas — ikki qatlam.** API `period` ni **soniyada**
> oladigan **parametr** sifatida yozadi (mijoz nimani yuborsa — shu);
> FAQ esa **interfeys** qanday variantlarni **taklif qilishini** aytadi.
> Ya’ni API **cheklov qoʻymaydi**, interfeys **tanlov beradi**.
>
> **Shuning uchun:** «Telegramda jonli joylashuv maksimal 8 soat» degan
> da’vo **notoʻliq** — bu **interfeys** varianti, **API chegarasi emas**;
> va toʻrtinchi variant («oʻzingiz toʻxtatguncha») umuman chegara
> qoʻymaydi. API da maksimal `period` **hujjatlanmagan**. [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-112, SRC-004

---

### M36-003 · Jonli joylashuv: yuborish
**Konstruktorlar:** [E2|SRC-112]

| Nima | Konstruktor |
|---|---|
| Boʻsh nuqta (toʻxtatish uchun) | `inputGeoPointEmpty#e4c123d6` |
| Nuqta | `inputGeoPoint#48222faf` — `lat`, `long`, ixtiyoriy **`accuracy_radius`** |
| Jonli media | `inputMediaGeoLive#971fa843` — `stopped`, `geo_point`, **`heading`**, **`period`**, **`proximity_notification_radius`** |

**Yuborish:** `messages.sendMedia` bilan. [E2|SRC-112]

**Qabul qilishda:** [E2|SRC-112]
- `geoPoint#b2a2f663` — `long`, `lat`, `access_hash`, ixtiyoriy `accuracy_radius`;
- `messageMediaGeoLive#b940c666` — `geo`, `heading`, **`period`**,
  `proximity_notification_radius`.

**Rasmiy manbalar:** SRC-112

---

### M36-004 · Yangilash — **`period` ikki vazifada**
Jonli joylashuv `messages.editMessage` bilan yangilanadi va sahifa
chastotani **aniq** belgilaydi: «at most **every `period` seconds**». [E2|SRC-112]

> Ya’ni `period` **ikki** narsani bir vaqtda anglatadi: ulashishning
> **amal muddati** va yangilashning **minimal oraligʻi**. Bu kam
> uchraydigan dizayn — bitta maydon ikki rolda.

**Yangilanish qabul qiluvchiga** `updateEditMessage` yoki
`updateEditChannelMessage` sifatida keladi. [E2|SRC-112]

**Rasmiy manbalar:** SRC-112

---

### M36-005 · Toʻxtatish — aniq uch shart
Jonli joylashuvni toʻxtatish uchun **oxirgi** `messages.editMessage`
chaqiruvida: [E2|SRC-112]

1. joylashuv sifatida **`inputGeoPointEmpty`** beriladi;
2. **`stopped`** flagi **`true`** qilinadi.

Hujjat soʻzlari: «pass `inputGeoPointEmpty` as location and set the
`stopped` flag to true in a **last** `messages.editMessage` call». [E2|SRC-112]

**Hujjatlanmagan:** sahifa **avtomatik tugash** (muddat tugaganda nima
boʻlishi) haqida **hech narsa demaydi** — faqat qoʻlda toʻxtatish
yoʻli berilgan. Qidirilgan atamalar: `expire` · `expires` · `auto` ·
`stop`. [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-112

---

### M36-006 · Yoʻnalish (heading) — **1–360 daraja**
`heading` maydoni «a direction in degrees (**1-360**)». [E2|SRC-112 · LIM-191]

> **Nozik joy:** diapazon **1 dan** boshlanadi, **0 dan emas** — ya’ni
> «yoʻnalish yoʻq» holati **0** bilan emas, maydonning **boʻlishi**
> bilan ifodalanadi (u ixtiyoriy flag).

**Limitlar:** LIM-191 · **Rasmiy manbalar:** SRC-112

---

### M36-007 · Yaqinlik ogohlantirishi
`proximity_notification_radius` — **metrda**; qabul qiluvchi shu masofaga
kirganda ogohlantirish keladi. [E2|SRC-112]

**Ogohlantirish xabari:**
`messageActionGeoProximityReached#98e0d697` — `from_id`, `to_id`,
**`distance`** (metrda). [E2|SRC-112]

| Maydon | Kim |
|---|---|
| `to_id` | ogohlantirishni **yoqgan** peer |
| `from_id` | hozir **yaqinlashgan** peer |
| `distance` | masofa, **metr** |

**Hujjatlanmagan:** radiusning **minimal va maksimal** qiymati
**berilmagan**. [NOT VERIFIED·E5]

**Foydalanuvchi tomoni:** FAQ buni «People you share with can **set an
alert** to be notified when you get close» deb tasvirlaydi — ya’ni
ogohlantirishni **qabul qiluvchi** yoqadi, **yuboruvchi emas**. [E2|SRC-004]

**Rasmiy manbalar:** SRC-112, SRC-004 · **Bogʻliq:** M17 (`GEO_LIVE_PENDING`)

---

### M36-008 · Oxirgi joylashuvlar va oʻqilganlik
**Roʻyxat:** `messages.getRecentLocations` — «up to **1** location message
… **per chat participant**». [E2|SRC-112 · LIM-193]

> Ya’ni guruhda har a’zoning **faqat oxirgi** jonli joylashuvi saqlanadi —
> tarix emas.

**Oʻqilganlik:** `updateGeoLiveViewed` xabar **oʻqilganda** keladi. [E2|SRC-112]

**Limitlar:** LIM-193 · **Rasmiy manbalar:** SRC-112

---

### M36-009 · Xarita oldindan koʻrinishi — aniq chegaralar
Xarita rasmi `inputWebFileGeoPointLocation` va `upload.getWebFile` bilan
olinadi. Chegaralar: [E2|SRC-112 · LIM-194, LIM-195, LIM-196]

| Parametr | Diapazon |
|---|---|
| `w` va `h` | **16–1024** piksel |
| `zoom` | **13–20** |
| `scale` | **1–3** |

**Limitlar:** LIM-194, LIM-195, LIM-196 · **Rasmiy manbalar:** SRC-112
**Bogʻliq:** M09 (fayl yuklab olish)

---

### M36-010 · **Venue (joy) — sxemada bor, maqolasi yoʻq**
Manfiy natija va **uch qatlam** topilmasi.

**`api/live-location` da venue YOʻQ** — qidirilgan atamalar: `venue` ·
`Venue` · `place`. API indeksida ham venue maqolasi **yoʻq**. [E2|SRC-112]

**Lekin sxemada toʻliq e’lon qilingan** (layer **225**): [E2|SRC-096]

| Konstruktor | Maydonlar |
|---|---|
| `inputMediaVenue#c13d1c11` | `geo_point` · `title` · `address` · **`provider`** · **`venue_id`** · **`venue_type`** |
| `messageMediaVenue#2ec0533f` | `geo` · `title` · `address` · `provider` · `venue_id` · `venue_type` |

Shuningdek: `mediaAreaVenue` (story uchun → M12),
`inputBotInlineMessageMediaVenue` va `botInlineMessageMediaVenue`
(inline botlar → M07/M26). [E2|SRC-096 · LIM-198]

**Config kalitlari:** `venue_search_username` va `static_maps_provider` —
`config` konstruktorida **bor**, lekin sxema ularni **tushuntirmaydi**. [E2|SRC-096]

> **Xulosa:** venue **ishlaydi** va **oltita** maydonga ega, lekin
> **`provider` ga qanday qiymatlar ruxsat etilgani hech qayerda
> yozilmagan** — na sxemada, na maqolada (maqola **yoʻq**). Shuning uchun
> «Telegram venue uchun Foursquare ishlatadi» kabi da’volar bu loyihada
> **qilinmaydi**. [NOT VERIFIED·E5]

**Limitlar:** LIM-198 · **Rasmiy manbalar:** SRC-096, SRC-112
**Bogʻliq:** M12 (story joy tegi), M07 (inline)

---

### M36-011 · **«Yaqin atrofdagilar» — uch qatlamli holat**
§15 bu seedni † bilan belgilaydi: «check if **still available**/
region-limited». Javob **uch qatlam** boʻylab berildi va u **aniq**:

| Qatlam | Natija |
|---|---|
| **Sxema** (SRC-096, layer 225) | **E’LON QILINGAN** — `contacts.getLocated#d348bc44` · `peerLocated#ca461b5d` · `peerSelfLocated#f8ec284b` · `updatePeerLocated#b4afcfb0` |
| **API maqolasi** | **YOʻQ** — indeksda «nearby» maqolasi yoʻq; `api/live-location` da ham eslatilmagan (qidirilgan: `nearby`, `Nearby`, `peopleNearby`, `groupsNearby`) |
| **FAQ** (foydalanuvchi) | **ESLATILMAGAN** — qidirilgan: `nearby` · `People Nearby` · `Add People Nearby` · `proximity` · `radius` · `around you` · `local` → **birorta ham topilmadi** |

**Qoʻshimcha dalillar (sxemada):** `peerSettings` da **`geo_distance`**
maydoni bor; kanal tomonida `channelLocation`, `channels.editLocation`,
`channelFull.can_set_location` va `channel.has_geo`. [E2|SRC-096]

**Hech qayerda «deprecated» yoʻq:** sxemada `deprecated` · `removed` ·
`obsolete` · `unused` · `not used` · `legacy` qidirildi — **funksiyaga
tegishli** belgi **topilmadi** (`legacy` faqat boshqa maydon nomlarida). [E2|SRC-096]

> **Xulosa — ehtiyotkor va uch qismli:**
> 1. API **hali ham e’lon qiladi** (layer 225 da metod va obyektlar bor);
> 2. **hech qanday maqola** uni tushuntirmaydi;
> 3. **foydalanuvchi hujjati** umuman eslatmaydi.
>
> **Sxemada borligi — funksiya ishlayotganini bildirmaydi.** TL ta’rifi
> faqat API **nima e’lon qilganini** koʻrsatadi. Funksiyaning
> **amaldagi** holati va **mintaqaviy** cheklovi — **`NOT VERIFIED`**.
> [NOT VERIFIED·E5]
>
> **FAQ ning oʻz ogohlantirishi bu yerda muhim:** «Telegram keeps
> evolving and adding new features, so this document may contain
> **outdated information**» — ya’ni FAQ da **yoʻqligi** ham
> **oʻchirilganini isbotlamaydi**. [E2|SRC-004]

**Rasmiy manbalar:** SRC-096, SRC-112, SRC-004 · **Bogʻliq:** M02, M38

---

### M36-012 · Kanal joylashuvi
Geo-kanallar uchun alohida tuzilma: [E2|SRC-096]

| Nima | Ta’rif |
|---|---|
| `channelLocation#209b82db` | `geo_point` + **`address`** (matn) |
| `channelLocationEmpty#bfb5ad8b` | joylashuv yoʻq |
| `channels.editLocation#58e63f6d` | `channel` + `geo_point` + `address` |
| `channelFull.can_set_location` | qoʻyish mumkinmi (flags.16) |
| `channel.has_geo` | kanalda joylashuv bormi (flags.21) |

Yaratishda ham mumkin: `channels.createChannel` `geo_point` va `address`
parametrlarini oladi. [E2|SRC-096]

**Qayd:** `inputChannelLocation` **mavjud emas** — kirish turi sifatida
oddiy `InputGeoPoint` ishlatiladi. [E2|SRC-096]

**Biznes joylashuvi — boshqa narsa:** `businessLocation#ac5c1af7` va
`account.updateBusinessLocation` — uy moduli **M11**. [E2|SRC-096]

**Rasmiy manbalar:** SRC-096 · **Bogʻliq:** M06, M11

---

## B. Kontaktlar

### M36-013 · Import: nima yuboriladi
`contacts.importContacts` telefon kontaktlarini serverga yuboradi.
Har yozuv `inputPhoneContact`: [E2|SRC-032]

| Maydon | Nima |
|---|---|
| `phone` | **xalqaro** formatda |
| `first_name` | ism |
| `last_name` | boʻsh boʻlishi mumkin |
| **`client_id`** | ixtiyoriy **64-bit** son — hujjat ta’kidlaydi: «**not** the contact’s Telegram user ID» |
| `note` | ixtiyoriy **shaxsiy eslatma** (M36-018) |

> **`client_id` nega muhim:** u **mijozning oʻz** identifikatori —
> javobni telefon kitobidagi yozuv bilan **moslashtirish** uchun. Uni
> Telegram ID si deb oʻylash — keng tarqalgan xato, shuning uchun hujjat
> buni **alohida** ogohlantiradi.

> **H7 qayd:** bu loyihada **hech qanday kontakt import qilinmadi** —
> import boshqa odamlarning **telefon raqamlarini** serverga yuboradi.

**Rasmiy manbalar:** SRC-032 · **Bogʻliq:** M01-E, M02

---

### M36-014 · Import natijasi — **uchta** roʻyxat
`contacts.importedContacts` toʻrt maydon qaytaradi: [E2|SRC-032]

| Maydon | Nima |
|---|---|
| `imported` | muvaffaqiyatli import qilinganlar |
| `users` | topilgan Telegram foydalanuvchilari |
| `popular_invites` | mashhur taklif statistikasi |
| **`retry_contacts`** | **qayta urinish** kerak boʻlganlar |

**`retry_contacts` nega paydo boʻladi:** «due to a **server-side system
limitation**» — ya’ni muvaffaqiyatsizlik **mijoz xatosi emas** va bu
kontaktlar **qayta import qilinishi** kerak. [E2|SRC-032]

> **Amaliy xulosa:** import **bir martalik amal emas** — mijoz
> `retry_contacts` ni tekshirib qayta yuborishi kerak, aks holda
> ba’zi kontaktlar **jimgina** yoʻqoladi.

**Rasmiy manbalar:** SRC-032

---

### M36-015 · Maxfiylik: **hamma kontakt qaytmaydi**
Muhim va kam ma’lum fakt: «**not all** contacts which have an associated
Telegram account **may be returned** here» — sabab
**`inputPrivacyKeyAddedByPhone`** maxfiylik kaliti. [E2|SRC-032]

> Ya’ni foydalanuvchi «raqam boʻyicha meni topish» ni yopib qoʻygan
> boʻlsa, uning akkaunti import natijasida **koʻrinmaydi** — hatto
> raqami telefon kitobingizda boʻlsa ham.
>
> **Teskari tomoni ham bor:** FAQ aytadi — «people will **always** see
> your number if they **know it already** and saved it in their address
> book». Ya’ni maxfiylik sozlamasi **yangi** topishni toʻxtatadi,
> **mavjud** bilimni emas. [E2|SRC-004]

**Toʻliq maxfiylik boshqaruvlari → M02.** Standart holat: «By default,
your number is only visible to people who you’ve added to your address
book as contacts». [E2|SRC-004]

**Rasmiy manbalar:** SRC-032, SRC-004 · **Bogʻliq:** M02

---

### M36-016 · Bitta raqamni tekshirish — **3 soniyada bir marta**
`contacts.resolvePhone` bitta raqamni **import qilmasdan** tekshiradi. [E2|SRC-032]

| Nima | Qiymat |
|---|---|
| Xato | **`PHONE_NOT_OCCUPIED`** — akkaunt yoʻq **yoki** maxfiylik toʻsgan |
| Tezlik chegarasi | «at most **1** call every **3 seconds**» [LIM-192] |

> **Nozik joy:** bitta xato **ikki** holatni bildiradi — akkaunt **yoʻq**
> yoki akkaunt **bor, lekin topilishni yopgan**. Ya’ni bu metod bilan
> «bu raqamda Telegram bormi?» degan savolga **aniq** javob **olib
> boʻlmaydi** — bu **ataylab** shunday qilingan maxfiylik xususiyati.

**Limitlar:** LIM-192 · **Rasmiy manbalar:** SRC-032 · **Bogʻliq:** M02, M45

---

### M36-017 · Kontakt qoʻshish — **raqamsiz** ham mumkin
`contacts.addContact` Telegram foydalanuvchisini **raqamini bilmasdan**
ham qoʻshadi. [E2|SRC-032]

| Flag | Nima qiladi |
|---|---|
| **`add_phone_privacy_exception`** | boshqa tomonga **sizning raqamingizni** koʻrsatadi |

Hujjat shart qoʻyadi: bu flag `need_contacts_exception` oʻrnatilganda
**«must»** qoʻyilishi kerak. [E2|SRC-032]

**Teskari taklif:** «The other user will be offered to **also add us** to
the contact list via the **add contact action bar**». [E2|SRC-032]

**Raqamni keyin ulashish:** `contacts.acceptContact` — boshqa tomon bizni
qoʻshgandan **keyin** raqamni ulashadi; u **action bar** dan chaqiriladi. [E2|SRC-032]

**Rasmiy manbalar:** SRC-032 · **Bogʻliq:** M02, M03

---

### M36-018 · **Kontakt eslatmalari** — FAQ da yoʻq, API da bor
`contacts.updateContactNote` — kontaktga **shaxsiy eslatma** qoʻshadi.
Hujjat aniq aytadi: eslatmalar «**only visible to you**». [E2|SRC-032]

**Uzunlik chegarasi:** `contact_note_length_limit` config kaliti — lekin
**soni berilmagan**. [E2|SRC-032 · LIM-197]

**Uch qatlam farqi (VR-061 naqshi):**

| Qatlam | Natija |
|---|---|
| **API** (`api/contacts`) | **bor** — metod, «only visible to you», config kaliti |
| **FAQ** | **yoʻq** — qidirilgan: `note` · `notes` · `rename` · `renaming` · `nickname` · `contact name` · `only for you` → **topilmadi** |

> Ya’ni funksiya **hujjatlangan**, lekin **foydalanuvchi hujjatida
> tushuntirilmagan**. FAQ da eng yaqin narsa — telefon kitobidagi nomni
> **vaqtincha oʻzgartirish** maslahati, u esa **nosozlik yechimi**,
> Telegram tomonidagi qayta nomlash **emas**. [E2|SRC-004]

**Limitlar:** LIM-197 · **Rasmiy manbalar:** SRC-032, SRC-004

---

### M36-019 · Roʻyxatni olish — **toʻrt** xil metod
[E2|SRC-032]

| Metod | Nima qaytaradi |
|---|---|
| `contacts.getContacts(hash)` | **Telegram akkaunti bor** kontaktlar |
| `contacts.getContactIDs(hash)` | foydalanuvchi ID lari — akkaunti **yoʻq** yoki **yashirin** boʻlsa **`0`** |
| **`contacts.getSaved`** | **toʻliq** roʻyxat, akkauntsizlar ham — lekin «in combination with a **takeout session**» |
| `contacts.getStatuses` | onlayn holatlar |
| `contacts.search(q, limit)` | kontaktlar **ichida** qidirish |

> **`getContactIDs` dagi `0` muhim:** u «akkaunt yoʻq» va «akkaunt
> yashirilgan» holatlarini **ajratmaydi** — M36-016 dagi bir xil
> maxfiylik mantigʻi.
>
> **`getSaved` — takeout talab qiladi:** ya’ni **toʻliq** kontakt
> roʻyxatini olish **oddiy** seansda mumkin emas; u **ma’lumot
> eksporti** oqimiga tegishli (→**M39**).

**Rasmiy manbalar:** SRC-032 · **Bogʻliq:** M39, M15

---

### M36-020 · Oʻchirish — **uch** metod va **bitta tuzoq**
**API tomoni:** [E2|SRC-032]

| Metod | Nima oʻchiradi |
|---|---|
| `contacts.deleteContacts(id)` | **akkaunti bor** kontaktlar |
| `contacts.deleteByPhones(phones)` | **raqam boʻyicha**, akkaunti boʻlmasa ham |
| **`contacts.resetSaved`** | «remove all contacts **without** an associated Telegram account» |

**Foydalanuvchi tomoni — va eng muhim tuzoq:** [E2|SRC-004]

> Telegramda kontaktni oʻchirish **yetarli emas**: «If you want to delete
> the contact **completely**, make sure you **also delete them from your
> phone contacts**.»
>
> Aks holda: «Telegram **stays in sync** and will **add the contact
> back** if you don’t.»

**Sinxronlangan kontaktlarni oʻchirish:** `Settings › Privacy & Security`
da «**Delete Synced Contacts**» (iOS da qoʻshimcha qadam:
`Data Settings`). [E2|SRC-004]

**Akkauntni oʻchirish:** «Deleting your account permanently removes all
your messages **and contacts**.» [E2|SRC-004]

> **H7/T3 qayd:** bu loyihada **hech qanday kontakt oʻchirilmadi** —
> oʻchirish **qaytarilmas** va boshqa odamlarning ma’lumotiga tegishli.

**Rasmiy manbalar:** SRC-032, SRC-004 · **Bogʻliq:** M01-E, M39, M02

---

### M36-021 · **vCard — hujjatda yoʻq**
§15 seedi: «vCard». Natija: **topilmadi**. [NOT VERIFIED·E5]

**Qidirilgan atamalar:** `vCard` · `vcard` — `api/contacts` sahifasida
**topilmadi**. [E2|SRC-032]

**Nima bor:** sxemada kontakt ulashish uchun media turi bor
(`messageMediaContact` — M03 ga tegishli), lekin **vCard formati**
haqida **hech qanday** hujjat topilmadi.

> **Shuning uchun:** «Telegram vCard 3.0 ni qoʻllab-quvvatlaydi» kabi
> da’volar bu loyihada **qilinmaydi**. Kontakt xabarining **ichki
> formati** — **hujjatlanmagan**.

**Rasmiy manbalar:** SRC-032 · **Bogʻliq:** M03-018

---

### M36-022 · Nima **hujjatlanmagan** — yigʻma daftar
| № | Nima | Karta |
|---|---|---|
| 1 | `period` ning **maksimal** qiymati (FAQ interfeys variantlarini beradi, API chegara qoʻymaydi) | M36-002 |
| 2 | Jonli joylashuvning **avtomatik tugashi** (faqat qoʻlda toʻxtatish yozilgan) | M36-005 |
| 3 | `proximity_notification_radius` ning **min/max** qiymati | M36-007 |
| 4 | `accuracy_radius` ning **diapazoni** | M36-003 |
| 5 | **Venue `provider`** uchun ruxsat etilgan qiymatlar (**maqola yoʻq**) | M36-010 |
| 6 | `venue_search_username` va `static_maps_provider` kalitlarining **ma’nosi** | M36-010 |
| 7 | **«Yaqin atrofdagilar»** ning amaldagi holati va mintaqaviy cheklovi | M36-011 |
| 8 | `contact_note_length_limit` ning **soni** | M36-018 |
| 9 | Kontakt **import chegarasi** (maksimal son, partiya hajmi) | M36-013 |
| 10 | **vCard** formati | M36-021 |

**Hammasi `NOT VERIFIED`** va **taxmin qilinmadi**. Har bandda
**qidirilgan atamalar** qayd etilgan (VR-059 qoidasi).

**Ikki qatlamli tekshiruv bajarildi (VR-061 qoidasi):** 7 va 10-bandlar
uchun **uch** qatlam ham (FAQ · API maqolasi · sxema) tekshirildi;
natija M36-011 va M36-021 da jadval bilan.

**Rasmiy manbalar:** SRC-032, SRC-096, SRC-112, SRC-004

---

### M36-023 · Stublar — boshqa modullarga
| Mavzu | Uy moduli | Bu yerda |
|---|---|---|
| Biznes joylashuvi va ish vaqti | **M11** | sxemada `businessLocation`, `account.updateBusinessLocation` [E2\|SRC-096] |
| Mini App dagi joylashuv ruxsati | **M08-013** · **M43** | «Mini apps must ask your permission before they can use your location» [E2\|SRC-004] |
| Story dagi joylashuv tegi | **M12** | sxemada `mediaAreaGeoPoint`, `mediaAreaVenue` [E2\|SRC-096] |
| Inline botda joy yuborish | **M07** · **M26** | `inputBotInlineMessageMediaVenue`, `botInlineMessageMediaVenue` [E2\|SRC-096] |
| Joylashuv soʻrash tugmasi | **M26** | `keyboardButtonRequestGeoLocation` [E2\|SRC-096] |
| Joylashuv boʻyicha xabar filtri | **M15** | `inputMessagesFilterGeo` [E2\|SRC-096] |
| «Joylashuv yuborilmoqda» holati | **M03** | `sendMessageGeoLocationAction` [E2\|SRC-096] |
| Maxfiylik boshqaruvlari (kim raqamni koʻradi) | **M02** | standart: faqat kontaktlar [E2\|SRC-004] |
| Toʻliq kontakt eksporti (takeout) | **M39** | `contacts.getSaved` takeout talab qiladi [E2\|SRC-032] |

**Rasmiy manbalar:** SRC-096, SRC-032, SRC-004
**Bogʻliq:** M02, M03, M07, M08, M11, M12, M15, M26, M39, M43
