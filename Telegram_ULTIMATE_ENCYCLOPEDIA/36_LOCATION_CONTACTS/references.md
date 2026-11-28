# M36 — Rasmiy manbalar (References)

> Hammasi Tier A (Telegramning oʻz hujjatlari, sxemasi va FAQ si).
> Registrda: `ASSETS/sources.csv`.
>
> **`[TEST-ACCT]` qaydi:** joylashuv **ulashilmadi** (T2), jonli
> joylashuv **yoqilmadi**, kontakt **import qilinmadi** (H7) va
> **oʻchirilmadi** (T3).

## VR-056 oldindan tekshiruvi

| Tekshiruv | Natija |
|---|---|
| `limits.csv` da `module = M36` | **0** yozuv |
| `sources.csv` da `used_in_modules` ichida M36 | **0** yozuv |

Ya’ni M36 **boʻsh sahifadan** boshlandi. Lekin **SRC-032**
(`api/contacts`) registrda allaqachon bor edi (M15, M01, M02 uchun) —
shuning uchun u **yangi manba sifatida emas**, **qayta ishlatilgan**
sifatida yozildi.

## Yangi manba

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-112 | https://core.telegram.org/api/live-location | **Jonli joylashuvning butun mexanikasi:** `inputGeoPointEmpty` · `inputGeoPoint` (`accuracy_radius` bilan) · `inputMediaGeoLive` (`stopped`, `heading`, `period`, `proximity_notification_radius`) · `geoPoint` · `messageMediaGeoLive` · yuborish (`messages.sendMedia`) · yangilash (`messages.editMessage`, «at most every `period` seconds») · **toʻxtatish** (`inputGeoPointEmpty` + `stopped`) · `messages.getRecentLocations` («up to **1** … per chat participant») · `updateGeoLiveViewed` · **`heading` 1–360** · `messageActionGeoProximityReached` (`distance` metrda) · xarita rasmi (`w`/`h` **16–1024**, `zoom` **13–20**, `scale` **1–3**) | Oʻqildi 2026-11-27 (HTTP 200, «Live geolocation»). **7 590** belgi — **toʻliq** soʻzma-soʻz. **URL havoladan** olindi (`core.telegram.org/api` indeksidan, VR-044) |

## Qayta ishlatilgan manbalar

| ID | M36 da nima uchun |
|---|---|
| **SRC-032** (`api/contacts`) | **Kontaktlarning butun mexanikasi:** `importContacts` va `inputPhoneContact` (**`client_id` — «not the contact’s Telegram user ID»**) · `importedContacts` va **`retry_contacts`** («server-side system limitation») · **`inputPrivacyKeyAddedByPhone`** sababli «**not all** contacts … may be returned» · `resolvePhone` + `PHONE_NOT_OCCUPIED` + **3 soniyalik** chegara · `addContact` va `add_phone_privacy_exception` · `acceptContact` va action bar · **`updateContactNote`** («**only visible to you**») va `contact_note_length_limit` · `getContacts` / `getContactIDs` (**`0`**) / **`getSaved`** (**takeout** talab qiladi) / `getStatuses` / `search` · `deleteContacts` / `deleteByPhones` / **`resetSaved`**. **20 822** belgi — **toʻliq** soʻzma-soʻz |
| **SRC-096** (`core.telegram.org/schema`) | **Maqolasiz** obyektlar (layer **225**): **venue** — `inputMediaVenue#c13d1c11` va `messageMediaVenue#2ec0533f`, **oltita** maydon (`provider`, `venue_id`, `venue_type`) · `mediaAreaVenue`, `inputBotInlineMessageMediaVenue`, `botInlineMessageMediaVenue` · **«yaqin atrofdagilar»** — `contacts.getLocated#d348bc44`, `peerLocated#ca461b5d`, `peerSelfLocated#f8ec284b`, `updatePeerLocated#b4afcfb0` · kanal joylashuvi — `channelLocation#209b82db`, `channelLocationEmpty`, `channels.editLocation#58e63f6d`, `can_set_location`, `has_geo` · `peerSettings.geo_distance` · `geoPointAddress` · `businessLocation` (→M11) · config kalitlari `venue_search_username` va `static_maps_provider`. **287 252** belgi — **toʻqqiz** `offset` boʻlagida **toʻliq** |
| **SRC-004** (`telegram.org/faq`) | **Foydalanuvchi qatlami:** jonli joylashuvning **muddatlari** (**15 daqiqa · 1 soat · 8 soat · toʻxtatguncha**) · «add more time at any moment» · «one-on-one chats and in groups» · «set an **alert** … when you get close» · kirish yoʻli · kontaktlar «shown at the top of your Contacts» · GDPR boʻlimida «your contacts – so that you can rely on your existing **social graph**» · **«Delete Synced Contacts»** yoʻli · **«also delete them from your phone contacts»** aks holda «stays in **sync** and will **add the contact back**» · raqam maxfiyligi va «people will **always** see your number if they **know it already**» · Mini App joylashuv ruxsati. **133 187** belgi — **toʻrt** boʻlakda **toʻliq** |

## Metodologiya: **uch qatlam** oʻqildi (VR-061 qoidasi)

Bu modul VR-061 qoidasining **birinchi toʻliq qoʻllanishi** va u
**natija berdi**:

| Qatlam | Faqat shu oʻqilsa — nima **yoʻqolardi** |
|---|---|
| **FAQ** (SRC-004) | venue · «yaqin atrofdagilar» · kontakt eslatmalari · barcha metodlar |
| **API maqolasi** (SRC-112, SRC-032) | **jonli joylashuvning muddatlari** (15 daq · 1 soat · 8 soat) |
| **Sxema** (SRC-096) | tushuntirish — nomlar bor, **proza yoʻq** |

**Oʻqilgan belgi oraliqlari:**

| Sahifa | Hajmi | Soʻzma-soʻz |
|---|---|---|
| `api` (indeks) | 27 573 | **toʻliq** |
| `api/live-location` | 7 590 | **toʻliq** |
| `api/contacts` | 20 822 | **toʻliq** |
| `telegram.org/faq` | 133 187 | **toʻliq** (4 boʻlak) |
| `core.telegram.org/schema` | 287 252 | **toʻliq** (9 boʻlak) |

**Qisqartma yana xato berdi (VR-053 ning toʻrtinchi tasdigʻi):** sxema
oʻqilganda vosita bir boʻlakda `updatePeerLocated` ni **yoʻq** dedi —
u **boshqa** boʻlakda soʻzma-soʻz **bor** edi. Qisqartmalar
**ishlatilmadi**.

## Tasdiqlangan (E2)
Jonli joylashuvning **toʻrt** interfeys varianti va «vaqt qoʻshish» ·
shaxsiy chat va guruhda ishlashi · ogohlantirishni **qabul qiluvchi**
yoqishi · uch konstruktor va `messages.sendMedia` · yangilashning
**`period` oraligʻi** · toʻxtatishning **ikki** sharti ·
`heading` **1–360** · `proximity_notification_radius` **metrda** va
`messageActionGeoProximityReached` ning uch maydoni ·
`getRecentLocations` ning **1 ta/ishtirokchi** qoidasi ·
`updateGeoLiveViewed` · xarita rasmining **uch** chegarasi ·
venue ning **oltita** maydoni · «yaqin atrofdagilar» ning **toʻrt**
TL ta’rifi · kanal joylashuvining **besh** elementi ·
`inputPhoneContact` ning **besh** maydoni va `client_id` ogohlantirishi ·
`retry_contacts` ning **sababi** · `inputPrivacyKeyAddedByPhone`
ta’siri · `resolvePhone` ning **3 soniyalik** chegarasi va ikki ma’noli
xatosi · `addContact` ning flagi va teskari taklif · `acceptContact` ·
`updateContactNote` va «only visible to you» · **toʻrt** olish metodi va
`getContactIDs` ning **`0`** qiymati · `getSaved` ning **takeout**
sharti · **uch** oʻchirish metodi · FAQ ning **sinxronlash tuzogʻi** va
«Delete Synced Contacts» yoʻli · raqam maxfiyligining **ikki tomoni**.

## NOT VERIFIED — 10 band

Toʻliq jadval **M36-022** da. Har bandda **qidirilgan atamalar** bor:

| № | Nima | Qidirilgan atamalar |
|---|---|---|
| 1 | `period` ning **maksimumi** | `expire` · `expires` · `duration` · `stop` · `maximum` · `period` |
| 2 | **Avtomatik tugash** | `expire` · `expires` · `auto` · `stop` |
| 5 | Venue **`provider`** qiymatlari | `venue` · `Venue` · `place` (maqola **yoʻq**) |
| 7 | **«Yaqin atrofdagilar»** holati | `nearby` · `Nearby` · `peopleNearby` · `groupsNearby` · `People Nearby` · `Add People Nearby` · `proximity` · `radius` · `around you` · `local` · va sxemada `deprecated` · `removed` · `obsolete` · `unused` · `not used` · `legacy` |
| 10 | **vCard** formati | `vCard` · `vcard` |

Qolganlari: `proximity_notification_radius` va `accuracy_radius` ning
**diapazoni** · `venue_search_username` va `static_maps_provider`
kalitlarining **ma’nosi** · `contact_note_length_limit` ning **soni** ·
kontakt **import chegarasi**.

## Uch qatlamli xulosalar (ikki band)

**1. «Yaqin atrofdagilar» (M36-011):**

| Qatlam | Natija |
|---|---|
| Sxema | **e’lon qilingan** (4 ta TL ta’rifi, layer 225) |
| API maqolasi | **yoʻq** |
| FAQ | **eslatilmagan** |
| «Deprecated» belgisi | **yoʻq** (6 atama qidirildi) |

**Xulosa:** amaldagi holat **`NOT VERIFIED`**. Sxemada borligi
**ishlayotganini bildirmaydi**; FAQ da yoʻqligi **oʻchirilganini
isbotlamaydi** (FAQ oʻzi «may contain **outdated information**» deb
ogohlantiradi).

**2. Venue (M36-010):** sxemada **toʻliq**, maqolasi **yoʻq** →
`provider` qiymatlari **hech qayerda**.

## E1 yoʻq — sabablari
| Sabab | Qoida |
|---|---|
| Joylashuv ulashish **boshqalar koʻradi** | **T2** |
| Jonli joylashuv harakatni **kuzatiladi** | **T2** |
| Kontakt import **boshqalarning raqamlarini** yuboradi | **H7** |
| Kontakt oʻchirish **qaytarilmas** | **T3** |
| «Yaqin atrofdagilar» joylashuvni **oshkor qiladi** | **T2** |

**Kuzatish mumkin boʻlgan joylar mashq sifatida yozildi:** Saqlangan
xabarlarda joylashuv oynasini **oʻqish** (muddatlarni koʻrish),
maxfiylik sozlamasini **oʻqish**, va **4-mashq** — ilovada «yaqin
atrofdagilar» bandi bor-yoʻqligini tekshirish. Oxirgisi **M36-011**
ning `NOT VERIFIED` holatini **yopishi mumkin**.

## Havoladan topilgan, lekin **oʻqilmagan**
`api/privacy` (→M02) · `api/block` (→M02) · `api/action-bar` ·
`api/takeout` (→M39) · `api/links#contacts-links` ·
`api/views#read-message-contents` · `api/files#downloading-webfiles` ·
`api/config#contact-note-length-limit` · `api/business` (→M11) ·
`telegram.org/blog/my-profile-and-15-more#share-location-indefinitely`
(FAQ shunga havola qiladi — «toʻxtatguncha» varianti manbasi) ·
`core.telegram.org/schema/json` · `api/layers`.
