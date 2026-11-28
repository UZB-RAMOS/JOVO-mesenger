# M31 — BOOSTS & GIVEAWAYS · funksiya kartalari

**Sana:** 2026-11-27 · **Dalil:** E2 (rasmiy API hujjatlari)
**Yangi manbalar:** SRC-093, SRC-094, SRC-095 · **Qayta ishlatilgan:** SRC-087, SRC-071, SRC-041
**Limitlar:** LIM-111 … LIM-131

> **H13 va `[DOC-ONLY]`.** Bu modulda **boost berilmadi**, **giveaway ochilmadi**,
> gift code **ishlatilmadi**, Premium **sotib olinmadi va sovgʻa qilinmadi**,
> Stars **sarflanmadi**. Hammasi **hujjat** asosida.
>
> **Doira:** boost mexanikasi, darajalar, giveaway qoidalari va gift code lar.
> Storylar →**M12** · reklamani oʻchirish →**M30** · Stars va balans →**M27** ·
> sovgʻalar →**M28** · statistika →**M46** · mavzu ranglari va fon →**M16**.
>
> **Uch daraja qoidasi (VR-046).** Quyidagi sonlarning **koʻpi** —
> `api/config` dagi **hujjatlangan standart** qiymatlar. Standart ≠ jonli qiymat:
> server har qanday vaqtda boshqa son yuborishi mumkin. Shuning uchun har sonda
> «**standart**» soʻzi turadi va jonli qiymat `NOT VERIFIED` boʻlib qoladi.

---

### M31-001 · Boost nima va kim bera oladi
**Boost** — Premium foydalanuvchi kanal yoki superguruhga beradigan «ovoz».
Boostlar toʻplangani sayin kanal **daraja** (level) oladi va har daraja yangi
imkoniyat ochadi. [E2|SRC-093]

**Premium shart:** Premium obunasi boʻlmagan akkaunt boost bera olmaydi — API
`PREMIUM_ACCOUNT_REQUIRED` xatosini qaytaradi. [E2|SRC-093]
Premium sahifasi ham `channel_boost` ni Premium imkoniyati sifatida sanaydi:
«Premium users can boost chats and channels». [E2|SRC-095]

**Adminlar ham boost toʻplashi mumkin:** giveaway oʻtkazish orqali (M31-018). [E2|SRC-093]

**Rasmiy manbalar:** SRC-093, SRC-095 · **Bogʻliq:** M05, M06, M10

---

### M31-002 · Boost **slotlari** — ular qayerdan keladi
Boost bevosita berilmaydi: foydalanuvchining **slotlari** boʻladi va har slot
bitta kanalga tayinlanadi. Slotlar soni «**obunani sotib olganmi yoki sovgʻa
qilinganmi**» ga bogʻliq. [E2|SRC-093]

Roʻyxatni `premium.getMyBoosts` beradi. [E2|SRC-093]

**Premium sovgʻa qilish slot qoʻshadi:** boshqa odamga Premium sovgʻa qilgan
foydalanuvchi **`boosts_per_sent_gift`** ta yangi slot oladi, **qabul qiluvchi**
esa **bitta** slot oladi. [E2|SRC-093 · LIM-112]
Hujjatlangan standart: **3** slot sovgʻa yuboruvchiga. [E2|SRC-087 · LIM-112]

**Nima hujjatlanmagan:** bitta Premium obunasi sotib olinganda **nechta** slot
berilishi sahifada **yozilmagan**. [NOT VERIFIED·E5]

**Limitlar:** LIM-112 · **Rasmiy manbalar:** SRC-093, SRC-087 · **Bogʻliq:** M10, M28

---

### M31-003 · Boost berish va ikki xato
Slotni tayinlash: `premium.applyBoost` — `slots:Vector<int>` va `peer`. [E2|SRC-093]

| Xato | Ma’nosi |
|---|---|
| `PREMIUM_ACCOUNT_REQUIRED` | akkauntda Premium obunasi yoʻq |
| `BOOST_NOT_MODIFIED` | foydalanuvchi shu kanalni **xuddi shu slotlar** bilan allaqachon boost qilgan |

[E2|SRC-093]

**Rasmiy manbalar:** SRC-093

---

### M31-004 · Qayta tayinlash va **sovitish muddati**
Slot tayinlangandan keyin foydalanuvchi uni **darhol** boshqa kanalga
oʻtkaza olmaydi. Muddat `myBoost.cooldown_until_date` maydonida keladi; muddat
tugamagan boʻlsa, metod **420 `FLOOD_WAIT_X`** qaytaradi va `X` — qolgan
soniyalar. [E2|SRC-093]

**Nima hujjatlanmagan:** sovitish muddatining **uzunligi** sahifada
**yozilmagan** — u faqat obyekt maydonidan oʻqiladi. [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-093 · **Bogʻliq:** M24 (FLOOD_WAIT)

---

### M31-005 · Boost holati: `premium.boostsStatus`
Kanalning boost holati `premium.getBoostsStatus` bilan olinadi. Qaytgan
obyektning maydonlari: [E2|SRC-093]

| Maydon | Nima koʻrsatadi |
|---|---|
| `level` | joriy daraja |
| `boosts` | jami boostlar |
| `current_level_boosts` | joriy darajani boshlagan boost soni |
| `next_level_boosts` | keyingi darajaga **nechta kerak** |
| `gift_boosts` | sovgʻa va giveaway dan kelgan boostlar |
| `premium_audience` | kanaldagi Premium obunachilar nisbati |
| `my_boost` / `my_boost_slots` | foydalanuvchining oʻz boostlari |
| `boost_url` | boost havolasi |
| `prepaid_giveaways` | oldindan toʻlangan giveawaylar (M31-022) |

Qoʻllanilgan boostlar soni `channelFull.boosts_applied` da ham koʻrinadi. [E2|SRC-093]

**Muhim:** keyingi darajaga qancha kerakligini **server aytadi**
(`next_level_boosts`) — mijoz oʻzi hisoblamaydi. Bu M31-006 ning sababi.

**Rasmiy manbalar:** SRC-093 · **Bogʻliq:** M46

---

### M31-006 · Daraja uchun **nechta boost** kerak — HUJJATLANMAGAN
Bu modulning eng muhim **manfiy natijasi**: rasmiy sahifalarning **hech biri**
«N-daraja uchun M ta boost» jadvalini bermaydi. [E2|SRC-093, SRC-094, SRC-087]

- `api/boost` faqat «channels level up as they gain more boosts» deydi va
  maksimal darajani `boosts_channel_level_max` kaliti bilan belgilaydi. [E2|SRC-093]
- `api/config` da bu kalitning **standarti 100**, lekin har daraja uchun
  **chegara yoʻq**; kalit tavsifi faqat «Maximum boost level for channels». [E2|SRC-087 · LIM-111]
- Darajaga bogʻlangan funksiya kalitlari (`*_level_min`) faqat «After reaching at
  least this boost level» shaklida yozilgan — **boost soni** emas, **daraja raqami**. [E2|SRC-087]

**Amaliy xulosa:** kanal egasi uchun yagona ishonchli manba — `next_level_boosts`
(M31-005). «Telegramda 1-daraja uchun X boost kerak» degan da’vo **sanasiz va
manbasiz** aytilmaydi; u serverdan keladi va oʻzgarishi mumkin. [NOT VERIFIED·E5]

**Limitlar:** LIM-111 · **Rasmiy manbalar:** SRC-093, SRC-087

---

### M31-007 · Daraja bilan ochiladigan imkoniyatlar — **standart chegaralar**
Har imkoniyat oʻz config kaliti bilan qulflanadi. Quyidagi jadval
`api/config` dagi **hujjatlangan standart** qiymatlarni beradi. [E2|SRC-087]

| Imkoniyat | Kalit | Standart daraja | Kim uchun |
|---|---|---|---|
| Avtotarjima (butun kanal uchun) | `channel_autotranslation_level_min` | **3** [E2 · SRC-087] | kanal |
| Xabar aksent **emojisi** | `channel_bg_icon_level_min` | **4** [E2 · SRC-087] | kanal |
| Maxsus emoji stikerpak | `group_emoji_stickers_level_min` | **4** [E2 · SRC-087] | superguruh |
| Profil aksent emojisi | `group_profile_bg_icon_level_min` | **5** [E2 · SRC-087] | superguruh |
| Cheklanmagan ovoz transkripsiyasi | `group_transcribe_level_min` | **6** [E2 · SRC-087] | superguruh |
| Profil aksent emojisi | `channel_profile_bg_icon_level_min` | **7** [E2 · SRC-087] | kanal |
| Maxsus emoji **statusi** | `channel_emoji_status_level_min` | **8** [E2 · SRC-087] | kanal |
| Maxsus emoji **statusi** | `group_emoji_status_level_min` | **8** [E2 · SRC-087] | superguruh |
| Tayyor fon (wallpaper) | `channel_wallpaper_level_min` | **9** [E2 · SRC-087] | kanal |
| Tayyor fon (wallpaper) | `group_wallpaper_level_min` | **9** [E2 · SRC-087] | superguruh |
| **Oʻz** foni (custom wallpaper) | `channel_custom_wallpaper_level_min` | **10** [E2 · SRC-087] | kanal |
| **Oʻz** foni (custom wallpaper) | `group_custom_wallpaper_level_min` | **10** [E2 · SRC-087] | superguruh |
| Reklamani oʻchirish | `channel_restrict_sponsored_level_min` | **50** [E2 · SRC-087 · LIM-109] | kanal (faqat ega) |
| Maksimal daraja | `boosts_channel_level_max` | **100** [E2 · SRC-087 · LIM-111] | kanal |

**Ikki shartli imkoniyat:** xabar va profil **aksent rangi** uchun daraja kaliti
**yetarli emas** — `help.peerColorOption` dagi `channel_min_level` /
`group_min_level` sharti ham bajarilishi kerak, ya’ni **har rang paletasi** oʻz
darajasini talab qiladi. [E2|SRC-093]

**Limitlar:** LIM-111, LIM-117 … LIM-128 · **Rasmiy manbalar:** SRC-093, SRC-087
**Bogʻliq:** M16 (mavzu, rang, fon), M22/M33 (tarjima va transkripsiya), M14 (emoji)

---

### M31-008 · Story: har boost uchun **kuniga bitta** qoʻshimcha
Boostlarning eng sodda ta’siri: «With each boost, channels and supergroups can
post **1 additional story per day**». [E2|SRC-093 · LIM-130]

Ya’ni storylar uchun **daraja** emas, **boost soni** ishlaydi — bu modulda
boshqa imkoniyatlardan **farq qiladigan** yagona mexanika.

**Eslatma:** foydalanuvchining **oʻz** story limiti boshqa narsa va u
`stories_posting` kaliti bilan boshqariladi (`enabled` / `premium` / `disabled`) —
bu **boostga bogʻliq emas**. [E2|SRC-087]

**Limitlar:** LIM-130 · **Rasmiy manbalar:** SRC-093, SRC-087 · **Bogʻliq:** M12

---

### M31-009 · Boost bilan **cheklovlarni chetlab oʻtish** (superguruh)
`ban_users` huquqiga ega admin `channels.setBoostsToUnblockRestrictions`
chaqirib, «necha boost bergan a’zo slowmode va boshqa standart cheklovlardan
ozod boʻlishini» belgilaydi. [E2|SRC-093]

- `boosts` parametri: **1–8**, oʻchirish uchun **0**. [E2|SRC-093 · LIM-129]
- Joriy qiymat `channelFull.boosts_unrestrict` da koʻrinadi. [E2|SRC-093]

**Limitlar:** LIM-129 · **Rasmiy manbalar:** SRC-093 · **Bogʻliq:** M05 (slowmode, huquqlar)

---

### M31-010 · Reklamani oʻchirish — faqat **ega** (→M30)
Kanal **egasi** `channels.restrictSponsoredMessages` chaqirib homiylik
xabarlarini oʻchiradi; shart — `channel_restrict_sponsored_level_min`
(standart **50**). Natija `channelFull.restricted_sponsored` da koʻrinadi va
**faqat egalarga** koʻrsatiladi. [E2|SRC-093 · LIM-109]

Toʻliq tushuntirish: **M30-015**. Daromad ulashish: **M30-011**.

**Limitlar:** LIM-109 · **Rasmiy manbalar:** SRC-093 · **Bogʻliq:** M30

---

### M31-011 · Admin kimlar boost berganini koʻradi — va maxfiylik
Adminlar uchun: [E2|SRC-093]
- `premium.getBoostsList` — boost berganlar roʻyxati;
- `premium.getUserBoosts` — bitta foydalanuvchining boostlari.

`boost` obyektining maydonlari: `id`, `user_id`, `date`, `expires`,
`multiplier`, `stars`, `gift`, `giveaway`, `unclaimed`, `giveaway_msg_id`,
`used_gift_slug`. [E2|SRC-093]

> **H7 qaydi.** Bu roʻyxat **boshqa odamlarning** ismlarini koʻrsatadi. Shu
> sababli loyihada bu roʻyxat **ochilmadi** va undan skrinshot **olinmadi**;
> mashqlar ham faqat **oʻz** kanalida va **son** darajasida yoziladi.

**Nima hujjatlanmagan:** `expires` maydoni bor, lekin boostning **amal muddati**
sahifada **yozilmagan**. [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-093 · **Bogʻliq:** M02, M46

---

### M31-012 · Boost xabari va **15 soniyalik guruhlash**
Boost berilgandan keyin kanalda `messageActionBoostApply` xizmat xabari
paydo boʻladi — «after max **15 seconds** to allow grouping of repeated
boosts». [E2|SRC-093 · LIM-131]

Ya’ni bir vaqtda berilgan bir nechta boost **bitta** xabarga yigʻiladi.

**Limitlar:** LIM-131 · **Rasmiy manbalar:** SRC-093 · **Bogʻliq:** M03

---

### M31-013 · Giveaway: kim ocha oladi
«Telegram channel and supergroup administrators with **any set of rights** may
launch giveaways» — ya’ni maxsus huquq talab qilinmaydi. [E2|SRC-094]

**Lekin oqim shartli:** giveaway yaratish faqat
`giveaway_gifts_purchase_available` **true** boʻlganda koʻrsatiladi.
Hujjatlangan standart — **`false`**. [E2|SRC-094, SRC-087]

**Amaliy ma’nosi:** funksiya **hamma joyda yoqilgan deb hisoblanmaydi**; mijoz
har safar config ni oʻqiydi. Jonli qiymat `NOT VERIFIED`. [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-094, SRC-087 · **Bogʻliq:** M05, M06

---

### M31-014 · Premium giveaway oqimi (uch qadam)
1. `payments.getPremiumGiftCodeOptions` → `premiumGiftCodeOption` variantlari:
   `users` (nechta gʻolib), `months` (necha oy), `currency`, `amount`. [E2|SRC-094]
2. `payments.getPaymentForm` → `inputInvoicePremiumGiftCode`; maqsadi
   **`inputStorePaymentPremiumGiveaway`** (giveaway) yoki
   **`inputStorePaymentPremiumGiftCode`** (aniq odamlarga sovgʻa). [E2|SRC-094]
3. Oddiy toʻlov oqimi yakunlanadi. [E2|SRC-094]

> **H13.** Bu oqim **bajarilmadi** — toʻlov formasi ochilmadi.

**Rasmiy manbalar:** SRC-094 · **Bogʻliq:** M27 (toʻlov oqimi), M10

---

### M31-015 · Qatnashish shartlari — uch filtr
`inputStorePaymentPremiumGiveaway` quyidagilarni beradi: [E2|SRC-094]

| Filtr | Ma’nosi | Chegara (standart) |
|---|---|---|
| `only_new_subscribers` | «only new subscribers starting from the giveaway creation date» | — |
| `countries_iso2` | ruxsat etilgan davlatlar (ISO 3166-1 alpha-2) | `giveaway_countries_max` = **10** [E2 · SRC-087 · LIM-113] |
| `additional_peers` | qoʻshimcha qoʻshilishi shart boʻlgan kanal/guruhlar | `giveaway_add_peers_max` = **10** [E2 · SRC-087 · LIM-115] |

**Nima yoʻq:** «yangi obunachi» qoidasidan boshqa **qoʻshilish sanasi** sharti
hujjatda **yoʻq**. [E2|SRC-094]

**Limitlar:** LIM-113, LIM-115 · **Rasmiy manbalar:** SRC-094, SRC-087

---

### M31-016 · Giveaway muddati
`until_date` «at most **`giveaway_period_max`** seconds in the future» boʻlishi
kerak. [E2|SRC-094]
Hujjatlangan standart: **2 678 400 soniya = 31 kun**. [E2|SRC-087 · LIM-114]

**Limitlar:** LIM-114 · **Rasmiy manbalar:** SRC-094, SRC-087

---

### M31-017 · Gʻoliblar: tanlov va e’lon
Telegram shartlarga mos obunachilardan **`option.users`** tasini
**tasodifiy** tanlaydi. [E2|SRC-094]

| Bosqich | Xabar |
|---|---|
| boshlanish | `messageActionGiveawayLaunch` + `messageMediaGiveaway` |
| tugash | `messageActionGiveawayResults` |
| tugash (agar `winners_are_visible`) | qoʻshimcha `messageMediaGiveawayResults` |
| gʻolibga | Telegram xizmat akkauntidan `messageActionGiftCode`, `via_giveaway` flagi bilan |

[E2|SRC-094]

**Gʻoliblar soni:** Premium giveaway uchun **qat’iy maksimum yoʻq** — u tanlangan
variantning `users` qiymatidan kelib chiqadi. [E2|SRC-094]

**Rasmiy manbalar:** SRC-094 · **Bogʻliq:** M03, M06

---

### M31-018 · Giveaway **boost** keltiradi
Har bir gʻolib kanalga **`giveaway_boosts_per_premium`** ta boost beradi;
hujjatlangan standart — **4**. [E2|SRC-094, SRC-087 · LIM-116]

**Muhim cheklov:** bu boostlar «cannot be reassigned **for the duration of the
gifted subscription**» — ya’ni sovgʻa obunasi amal qilguncha boshqa kanalga
oʻtkazilmaydi. [E2|SRC-094]

**Limitlar:** LIM-116 · **Rasmiy manbalar:** SRC-094, SRC-087

---

### M31-019 · Gift code: tekshirish, ishlatish, qayta sovgʻa
`messageActionGiftCode.slug` dan **giftcode havolasi** yasaladi
(`api/links` ning premium-giftcode-links boʻlimi). [E2|SRC-094, SRC-041]

| Amal | Metod | Natija |
|---|---|---|
| tekshirish | `payments.checkGiftCode(slug)` | `from_id` va `to_id` ni beradi |
| ishlatish | `payments.applyGiftCode(slug)` | obuna faollashadi |

[E2|SRC-094]

**Gʻolib kodni boshqa odamga qayta sovgʻa qilishi mumkin.** [E2|SRC-094]

> **H1 qaydi.** Gift code — **sir**: havolani bilgan odam obunani olishi mumkin.
> Shu sababli loyihada hech qanday haqiqiy `slug` yozilmaydi va skrinshotga
> olinmaydi; hujjatlarda faqat `<GIFTCODE_SLUG>` oʻrinbosari ishlatiladi.

**Rasmiy manbalar:** SRC-094, SRC-041 · **Bogʻliq:** M28, M10

---

### M31-020 · Stars giveaway — Premium emas, **Stars** sovrini
Variantlar `payments.getStarsGiveawayOptions` dan keladi. [E2|SRC-094]

| Obyekt | Maydonlar |
|---|---|
| `starsGiveawayOption` | `stars`, **`yearly_boosts`**, `currency`, `amount`, `winners` |
| `starsGiveawayWinnersOption` | `users`, **`per_user_stars`** |

Toʻlov: `inputInvoiceStars` + `inputStorePaymentStarsGiveaway`.
Gʻolib `messageActionPrizeStars` orqali `per_user_stars` Stars oladi. [E2|SRC-094]

**Boost farqi:** Stars giveaway kanalga `yearly_boosts` ta boost beradi —
**«for one year»**, ya’ni muddat **aniq belgilangan** (Premium giveawayda esa
muddat sovgʻa obunasiga bogʻliq). [E2|SRC-094]

Davlat, muddat va `additional_peers` qoidalari **bir xil** qoladi. [E2|SRC-094]

**Rasmiy manbalar:** SRC-094 · **Bogʻliq:** M27, M28

---

### M31-021 · **Olinmagan** sovrinlar — ikki xil yakun
| Sovrin turi | Nima boʻladi |
|---|---|
| Premium | `messageActionGiveawayResults` da **`unclaimed_count`** maydoni bor; olinmagan obunalar bilan keyin **nima** boʻlishi hujjatda **yozilmagan** [NOT VERIFIED·E5] |
| Stars | `messageActionPrizeStars` ning **`unclaimed`** flagi bilan qolgan Stars **yaratuvchiga qaytarilishi mumkin** — shart: «if, when the giveaway ends, the number of members in the channel is **smaller than** the number of winners» [E2|SRC-094] |

**Amaliy ogohlantirish:** gʻoliblar soni obunachilar sonidan koʻp boʻlsa, Stars
giveaway **toʻliq tarqatilmaydi** — bu rejalashtirishdagi eng koʻp uchraydigan
xato.

**Rasmiy manbalar:** SRC-094

---

### M31-022 · Oldindan toʻlangan giveaway (`prepaidGiveaway`)
Giveaway **toʻlov bilan birga** boshlanmasligi ham mumkin. Premium bot yoki
Fragment orqali toʻlangan boʻlsa, admin keyin `premium.getBoostsStatus` oʻqiydi
va **`payments.launchPrepaidGiveaway`** bilan ishga tushiradi. [E2|SRC-094]

Kutayotgan giveawaylar `premium.boostsStatus.prepaid_giveaways` da koʻrinadi;
obyektlar `prepaidGiveaway` va `prepaidStarsGiveaway`. [E2|SRC-093, SRC-094]

**Holatni oʻqish:** `payments.getGiveawayInfo` → `payments.giveawayInfo`
(davom etayotgan) yoki `payments.giveawayInfoResults` (tugagan). [E2|SRC-094]

**Rasmiy manbalar:** SRC-094, SRC-093 · **Bogʻliq:** M27, M29 (Fragment →M28)

---

### M31-023 · Suiiste’molning oldini olish — hujjatda **kam**
Manfiy natija: `api/giveaways` da suiiste’molga qarshi **alohida mexanizm
tasvirlanmagan**. Mavjud yagona cheklovlar: [E2|SRC-094]
- davlat **oq roʻyxati** (`countries_iso2`);
- «faqat yangi obunachilar» qoidasi;
- `giveaway_add_peers_max` (toʻgʻridan-toʻgʻri sovgʻalar uchun).

Boost tomonida esa: Premium sharti, slot **sovitish muddati**
(`FLOOD_WAIT_X`) va `BOOST_NOT_MODIFIED`. [E2|SRC-093]

**Xulosa:** «giveaway firibgarlikdan himoyalangan» degan da’vo **manba bilan
tasdiqlanmaydi**. Soxta giveaway naqshlari — **M45** ning mavzusi; bu modulda
faqat **rasmiy** mexanika yoziladi. [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-094, SRC-093 · **Bogʻliq:** M45, M38

---

### M31-024 · Boost statistikasi →M46
Boost va giveaway koʻrsatkichlari kanal statistikasida koʻrsatiladi.
Uy kartasi: **M46**. Bu modulda faqat kirish nuqtalari sanaladi:
`premium.getBoostsStatus` (daraja, `premium_audience`),
`premium.getBoostsList` (kim bergan), `payments.getGiveawayInfo`
(giveaway yakuni). [E2|SRC-093, SRC-094]

**Rasmiy manbalar:** SRC-093, SRC-094 · **Bogʻliq:** M46
