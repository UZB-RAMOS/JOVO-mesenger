# M28 — GIFTS & COLLECTIBLES · funksiya kartalari

**Sana:** 2026-11-26 · **Dalil:** E2 (rasmiy API hujjatlari + ikki ToS)
**Manbalar:** SRC-079, SRC-080, SRC-081 (+ SRC-071, SRC-076 M27 dan)
**Manfiy natija:** SRC-082 … SRC-085 (soft-404), SRC-086 (**yoʻnaltirish tuzogʻi**)
**Limitlar:** LIM-088 … LIM-097

> **H13.** Bu modulda **hech qanday sovgʻa sotib olinmadi, aylantirilmadi,
> oʻtkazilmadi, auksionda qatnashilmadi va TON ga chiqarilmadi.** Hammasi **hujjat**
> asosida. **H1:** TON ga chiqarish 2SV parolini talab qiladi — men uni soʻramayman.
>
> **Doira:** sovgʻalar, kolleksiya (collectible) sovgʻalari, bozor va auksionlar,
> Fragment kolleksiyalari. TON va hamyonlar → **M29** · Stars va toʻlov oqimi →
> **M27** · giveaway → **M31** · emoji status → **M01**.

---

### M28-001 · Sovgʻa nima va u bilan **nima qilish mumkin**
Foydalanuvchilar doʻstlariga sovgʻa yuboradi; qabul qiluvchi uni **profilida
koʻrsatishi** yoki **Telegram Starsga aylantirishi** mumkin. [E2|SRC-079]

Ya’ni sovgʻaning **uch** yoʻli bor: profilda qolish · Starsga aylanish (M28-004) ·
**kolleksiya sovgʻasiga** koʻtarilish (M28-006).

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M27 (Stars), M01 (profil)

---

### M28-002 · Sovgʻa tugmasi va **sovgʻani rad etish** sozlamasi
- Shaxsiy chatda sovgʻa tugmasi **ikki** tomonning ham `display_gifts_button`
  flagi oʻrnatilgan boʻlsa koʻrinadi; sozlama `globalPrivacySettings` da
  oʻzgartiriladi. [E2|SRC-079]
- Sozlamalardagi **«Send a Gift»** orqali sovgʻa interfeysi **har doim** ochiladi. [E2|SRC-079]
- Foydalanuvchi **ayrim sovgʻa turlarini qabul qilishni rad etishi** mumkin
  (`disallowed_gifts`) va bu boshqa foydalanuvchilarga **koʻrinadi**. [E2|SRC-079]

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M02 (maxfiylik)

---

### M28-003 · Sovgʻa yuborish: parametrlar va **toʻrt chegara**
Sovgʻa `inputInvoiceStarGift` bilan sotib olinadi. Parametrlar: [E2|SRC-079]

| Parametr | Ma’nosi |
|---|---|
| `peer` | kim oladi (kanal boʻlsa `stargifts_available` kerak) |
| `gift_id` | sovgʻa turi |
| `message` | ixtiyoriy xabar (uzunligi `stargifts_message_length_max`, LIM-092) |
| `hide_name` | profilda **ismingiz** yashiriladi |
| `include_upgrade` | koʻtarish narxini **oldindan** toʻlash |

**`hide_name` ning muhim nuansi:** ismingiz **profilda** yashiriladi, lekin **qabul
qiluvchi** sovgʻani kim yuborganini **baribir koʻradi**. [E2|SRC-079] Ya’ni bu
«anonim sovgʻa» emas.

**Sotib olishga toʻsqinlik qiladigan toʻrt holat:** [E2|SRC-079]
1. `sold_out` — tugagan;
2. `limited_per_user` + `per_user_remains <= 0` — siz allaqachon **oʻz
   chegarangizcha** sotib olgansiz;
3. `locked_until_date` — vaqt kelmagan; aniqlash uchun `payments.checkCanSendGift`
   chaqiriladi va u **sababini tushuntiradi**;
4. `require_premium` — sovgʻa **Premium** talab qiladi.

Bundan tashqari `auction` flagi boʻlgan sovgʻalar **oddiy yoʻl bilan** sotib
olinmaydi — ular **auksion** orqali ketadi (M28-010). [E2|SRC-079]

**Limitlar:** LIM-092 · **Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M10, M06

---

### M28-004 · Sovgʻani Starsga aylantirish: **sovgʻa butunlay yoʻq qilinadi**
`payments.convertStarGift` sovgʻani Starsga aylantiradi. Hujjatning soʻzlari aniq:
bu amal sovgʻani **butunlay yoʻq qiladi** (permanently destroy) va `convert_stars`
dona Stars balansga qoʻshiladi. [E2|SRC-079]

**Eng muhim jumla:** `convert_stars` sovgʻaning **sotib olish narxidan**
(`stars`) **kam** boʻladi. [E2|SRC-079] Ya’ni aylantirish — **zarar bilan** amal.

Uch shart: [E2|SRC-079]
- sovgʻa olinganidan **`stargifts_convert_period_max`** soniya **oʻtmagan** boʻlishi
  kerak (LIM-091);
- `convert_stars` **nolga teng boʻlmasligi** kerak;
- **auksiondan** olingan sovgʻalar **umuman** aylantirilmaydi.

**Qoʻshimcha narx (M27-006):** sovgʻalarni Starsga aylantirish **Star rating** ni
**tushiradi**. [E2|SRC-071]

**Limitlar:** LIM-091 · **Rasmiy manbalar:** SRC-079, SRC-071 · **Bogʻliq:** M27

---

### M28-005 · Olingan sovgʻalarni boshqarish: mahkamlash va **toʻplamlar**
- **Mahkamlash:** olingan sovgʻa profil tepasiga mahkamlanadi
  (`toggleStarGiftsPinnedToTop`); chegara `stargifts_pinned_to_top_limit` (LIM-093). [E2|SRC-079]
- **Toʻplamlar (collections):** kolleksiya sovgʻalari **guruhlarga** ajratiladi; bitta
  sovgʻa **bir nechta** toʻplamda boʻlishi mumkin. Toʻplam yaratish, tahrirlash,
  nomini oʻzgartirish va tartibini almashtirish mumkin. [E2|SRC-079]
- **Kanal sovgʻalari:** kanal sovgʻa olganda bildirishnoma yoqilishi mumkin
  (`toggleChatStarGiftNotifications`) — buni faqat **`post_messages`** huquqiga ega
  admin qiladi. [E2|SRC-079]

**Limitlar:** LIM-093 · **Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M01, M06

---

### M28-006 · Kolleksiya sovgʻasiga koʻtarish — atributlar **tasodifiy**
Olingan sovgʻa `can_upgrade` flagi boʻlsa **kolleksiya sovgʻasiga** koʻtariladi. [E2|SRC-079]

`payments.getStarGiftUpgradePreview` koʻtarishdan **oldin** narxni va **mumkin
boʻlgan** atributlarni koʻrsatadi — lekin hujjat aniq yozadi: atributlar
**tasodifiy tanlanadi** (chosen randomly). [E2|SRC-079]

Atribut turlari: **model**, **naqsh** (pattern) va **fon** (backdrop). [E2|SRC-079]

**Amaliy xulosa:** koʻtarish — **lotereya**: qanday atribut chiqishini oldindan
tanlab olib boʻlmaydi.

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M14 (atribut emojilari), M27

---

### M28-007 · Koʻtarishni **yuboruvchi** oldindan toʻlashi mumkin
Sovgʻa yuborganda `include_upgrade` flagi bilan `upgrade_stars` oldindan toʻlanadi —
shunda qabul qiluvchi sovgʻani kolleksiya sovgʻasiga **hech narsa toʻlamasdan**
aylantira oladi. Bu flag faqat `upgrade_stars` mavjud boʻlsa qoʻyiladi. [E2|SRC-079]

**Rasmiy manbalar:** SRC-079

---

### M28-008 · **Crafting** — 1 dan 4 sovgʻani birlashtirish (ehtimollik bilan)
Bir xil turdagi (**`gift_id`** bir xil) **1–4** kolleksiya sovgʻasi birlashtirilib,
shu turning **yangi** kolleksiya sovgʻasi yasaladi. [E2|SRC-079 · LIM-088]

Tafsilotlar: [E2|SRC-079]
- `can_craft_at` flagi boʻlsa, sovgʻa **faqat shu sanadan** boshlab crafting uchun
  ishlatiladi;
- craft uchun **maxsus modellar** bor (`crafted` flagi) va ular **oddiy koʻtarish**
  koʻrinishidan **chiqarib tashlanishi** kerak;
- bozordagi sovgʻalar ham crafting uchun ishlatilishi mumkin (`for_craft`), va bunda
  har bir sovgʻaning **`craft_chance_permille`** muvaffaqiyat ulushi koʻrsatiladi;
- muvaffaqiyat ehtimoli interfeysda **foizda**, API da **promilleda** beriladi va
  qoʻshilgan sovgʻalarning ulushlari **yigʻiladi**.

**Amaliy xulosa:** crafting **kafolatlanmagan** — bu ehtimollik bilan ishlaydigan
amal, ya’ni sovgʻalar sarflanib, natija chiqmasligi mumkin.

**Limitlar:** LIM-088 · **Rasmiy manbalar:** SRC-079

---

### M28-009 · Kolleksiya sovgʻasini **sotish** (bozor)
Egasi sovgʻani bozorga qoʻyadi: `payments.updateStarGiftPrice` va `resell_stars`. [E2|SRC-079]

| Qoida | Tafsilot |
|---|---|
| Vaqt gate | `can_resell_at` boʻlsa, **faqat shu sanadan** keyin |
| Narx (Stars) | `stars_stargift_resale_amount_min/max` orasida (LIM-094, LIM-095) |
| Narx (TON) | `ton_stargift_resale_amount_min/max` orasida |
| Roʻyxatdan olish | narx **0** qilinadi |
| Egasiga tushadigan ulush | narx × `*_resale_commission_permille` / **1000** (LIM-096, LIM-097) |

Ya’ni **sotuvda ham komissiya** bor va u Stars hamda TON uchun **alohida**
parametrlar bilan belgilanadi. [E2|SRC-079]

**Limitlar:** LIM-094 … LIM-097 · **Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M27, M29

---

### M28-010 · **Auksionlar** — yangi sovgʻalar shunday tarqatiladi
Hujjat sababni ochiq aytadi: kolleksiya sovgʻalarining **adolatli taqsimlanishini**
ta’minlash uchun **yangi chiqarilishlar auksion** asosida boʻladi — foydalanuvchilar
**bir necha bosqichda** Stars bilan **taklif** (bid) beradi. [E2|SRC-079]

Ikki muhim oqibat: [E2|SRC-079]
- `auction` flagi boʻlgan sovgʻa **oddiy** sotib olish oqimi bilan **olinmaydi**;
- auksionda olingan sovgʻa **Starsga qaytarib aylantirilmaydi** (M28-004).

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M27

---

### M28-011 · **Sotib olish taklifi** (offer) — Stars yoki TON da
Boshqa foydalanuvchi profilidagi kolleksiya sovgʻasiga **taklif** yuborish mumkin
(`payments.sendStarGiftOffer`), agar `offer_min_stars` flagi boʻlsa. [E2|SRC-079]

- **minimal** narx — sovgʻaning oʻzida (`offer_min_stars`);
- **maksimal** narx — `stars_stargift_resale_amount_max` (yoki TON uchun
  `ton_stargift_resale_amount_max`);
- taklifning **muddati** (`duration`) soniyalarda beriladi;
- qabul qilinsa, sotuvchi **komissiyadan keyin** oladi (M28-009 formulasi).

Hujjat taklif tizimini **himoyalangan** deb ataydi: «Telegram tomonidan
himoyalangan» va u xaridor hamda egani **firibgarlikdan** saqlaydi. [E2|SRC-079]

**Amaliy xulosa:** sovgʻani chatda **qoʻlda** savdo qilish — himoyadan tashqari yoʻl
(M45).

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M45, M29

---

### M28-012 · Kolleksiya sovgʻasini **oʻtkazish**
Kolleksiya sovgʻasi boshqa foydalanuvchiga oʻtkaziladi: [E2|SRC-079]
- `transfer_stars` koʻrsatilgan boʻlsa — shuncha Stars toʻlanadi
  (`inputInvoiceStarGiftTransfer`);
- koʻrsatilmagan boʻlsa — **bepul** (`payments.transferStarGift`).

**Rasmiy manbalar:** SRC-079

---

### M28-013 · **TON ga chiqarish**: sovgʻa NFT ga aylanadi
`payments.getStarGiftWithdrawalUrl` kolleksiya sovgʻasini **TON blokcheynidagi
NFT** ga aylantiradi. Ikki shart: [E2|SRC-079]

- metod **2SV parolini** talab qiladi;
- `can_export_at` flagi boʻlsa, chiqarish **faqat shu sanadan** boshlab mumkin.

Metod **Fragment** sahifasiga havola qaytaradi — NFT shu yerda import qilinadi. [E2|SRC-079]

> **H13 va H1:** men bu amalni bajarmayman va 2SV parolini soʻramayman.

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** **M29** (TON), M02

---

### M28-014 · **Hosted** sovgʻalar: egalik TON da, koʻrinishi Telegramda
TON blokcheynidagi kolleksiya sovgʻasi **egalikni oʻtkazmasdan** Telegram profiliga
bogʻlanishi mumkin: `host_id` **koʻrsatuvchi** profilni, `owner_address` esa
**haqiqiy egani** (TON hamyonini) bildiradi. [E2|SRC-079]

Kim nima qila oladi: [E2|SRC-079]
- **egasi**: oʻtkazish, sotish, chiqarish;
- **egasi yoki host**: profilda koʻrsatish/yashirish, toʻplamga qoʻshish, emoji
  status, xabar palitrasi va naqshi, chat mavzusi sifatida ishlatish.

Bogʻlanganda profilning **Saqlangan xabarlariga** xizmat xabari keladi. [E2|SRC-079]

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M29, M01, M16

---

### M28-015 · Kolleksiya sovgʻasi — emoji status, palitra va chat mavzusi
Oʻzining yoki hosted kolleksiya sovgʻasi **emoji status** sifatida qoʻyilishi mumkin
(bu profil fonini va naqshini ham oʻzgartiradi), shuningdek **xabar palitrasi va
naqshi** hamda **chat mavzusi** sifatida ishlatiladi. [E2|SRC-079]

Toʻliq oqimlar uy modullarida: emoji status → **M01**, mavzular va palitra → **M16**.

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M01, M16

---

### M28-016 · **Fragment kolleksiyalari**: username lar TON bilan himoyalangan
Fragment platformasi ikki turdagi kolleksiya beradi: [E2|SRC-080]

**1. Kolleksiya username lari.** Ular oddiy `@username` kabi ishlaydi: global
qidiruvda chiqadi va deep-linki bor. **Egalik TON blokcheyni bilan ta’minlanadi**
va ular Fragment orqali **sotib olinadi va sotiladi**. [E2|SRC-080]

Texnik oqibat: kolleksiya username bogʻlangan hisobda `user.username`/`channel.username`
**boʻsh** boʻladi, uning oʻrniga **`usernames`** massivi keladi; har bir yozuvda
`editable` flagi **oddiy** username ni (tahrirlanadigan) **kolleksiya** username dan
ajratadi. **Birinchi** username interfeysda **asosiy** sifatida koʻrsatiladi. [E2|SRC-080]

Yana: bogʻlangandan keyin username **faol emas** — uni faollashtirish kerak; **oddiy**
username ni esa **faolsizlashtirib boʻlmaydi**. [E2|SRC-080]

**2. Kolleksiya telefon raqamlari.** Ular **faqat** Telegram hisobini yaratish uchun
ishlatiladi (oddiy roʻyxatdan oʻtish oqimi bilan). [E2|SRC-080]

**Qoʻshimcha:** `fragment.getCollectibleInfo` kolleksiyaning **sotib olingan sanasi
va narxini** beradi — agar u sizga **koʻrinadigan** boʻlsa. [E2|SRC-080]

**Rasmiy manbalar:** SRC-080 · **Bogʻliq:** M01 (username), M29 (TON), M34

---

### M28-017 · Ijodkor mukofotlari: **2 kun** va **21 kun** kutish
Kontent ijodkorlari ToS si aniq sonlarni beradi: [E2|SRC-081]

| Balans | Yechib olish uchun kutish |
|---|---|
| **Gram** (TON) mukofotlari | **2 kun** (LIM-089) |
| **Star** mukofotlari | **21 kun** (LIM-090) |

Ya’ni sovgʻalardan va boshqa manbalardan tushgan Stars **darhol** yechilmaydi.

**Limitlar:** LIM-089, LIM-090 · **Rasmiy manbalar:** SRC-081 · **Bogʻliq:** M27, M30

---

### M28-018 · Ijodkor ToS si: balans **sizning pulingiz emas**
Shu ToS uchta muhim huquqiy faktni beradi: [E2|SRC-081]

1. Kanalda koʻrsatilgan **kutilayotgan balans** — **sizga tegishli pul emas** va
   Telegram uni **sizning nomingizdan saqlamaydi**; bu faqat **indikativ** miqdor.
   **Telegram moliya tashkiloti yoki saqlovchi (custodian) emas.**
2. Telegram yechilmagan mukofotlarga **tugash sanasi** qoʻyish huquqini saqlaydi —
   shundan keyin ular **yoʻqolgan** hisoblanadi. Oʻz vaqtida yechish **sizning**
   javobgarligingiz.
3. Koʻrsatilgan **USD/EUR qiymati** — faqat **taxminiy** qiymat, kafolatlangan narx
   yoki ayirboshlash taklifi **emas**.

**Rasmiy manbalar:** SRC-081 · **Bogʻliq:** M27-019, M45

---

### M28-019 · ToS M27-013 ni **huquqiy tomondan** tasdiqlaydi
M27-013 da hujjatdan koʻrilgan edi: **sotib olish kursi** va **yechib olish kursi**
alohida parametrlar. Ijodkor ToS si buni **soʻz bilan** tasdiqlaydi: [E2|SRC-081]

> Telegram Starsga beradigan pul qiymatini **oʻz xohishiga koʻra** belgilaydi va bu
> qiymat Starsning **joriy, oʻtmishdagi yoki kelgusi sotib olish narxiga** —
> hech qanday mintaqada — **bogʻliq emas**.

Ikkala qiymat ham bozor sharoitlariga qarab **oʻzgarishi** mumkin. [E2|SRC-081]

**Nega muhim:** bu «Stars sotib olib, sovgʻa qilib, keyin yechib olaman» degan
sxemaning **kursi kafolatlanmaganini** koʻrsatadi — endi **ikki** manba bilan
(VR-041 → VR-043).

**Rasmiy manbalar:** SRC-081, SRC-071 · **Bogʻliq:** M27-013

---

### M28-020 · Manfiy natija: **toʻrt** soft-404 va **bitta yoʻnaltirish tuzogʻi**
Bu modulda manba tekshiruvi eng koʻp «yoʻq» javobini berdi:

| Sinab koʻrilgan | Natija |
|---|---|
| `api/collectibles` | soft-404 → SRC-082 |
| `api/premium-gifts` | soft-404 → SRC-083 |
| `api/nft` | soft-404 → SRC-084 |
| `api/unique-gifts` | soft-404 → SRC-085 |
| `telegram.org/tos/content-creators` | **yoʻnaltirish tuzogʻi** → SRC-086 |

Oxirgisi **yangi** turdagi xato: sahifa HTTP **200** qaytaradi va sarlavhasi
**«Page not found» emas** — lekin u butunlay **boshqa hujjatni** (mahalliylashtirilgan
umumiy ToS ni) koʻrsatadi. Ya’ni **sarlavha tekshiruvi ham yetarli emas**. [E2|SRC-086]

**Qanday hal qilindi:** haqiqiy manzil **taxmin qilinmadi** — u `tos/stars`
sahifasidagi **havoladan** olindi: `telegram.org/tos/content-creator-rewards`
(SRC-081). [E2|SRC-081]

**Yangi qoida:** manzilni **taxmin qilish** oʻrniga **manba sahifadagi havolani**
olish (VR-044).

**Rasmiy manbalar:** SRC-082 … SRC-086 · **Bogʻliq:** M49, M26-027, M27-025

---

## Qoplama (section 15)
Gifts → M28-001 … M28-003 · Gift privacy → M28-002 · Converting to Stars → M28-004 ·
Managing received gifts → M28-005 · Collectible upgrade → M28-006, M28-007 ·
Crafting → M28-008 · Marketplace / Resale → M28-009 · Auctions → M28-010 ·
Purchase offers → M28-011 · Transfer → M28-012 · NFT export → M28-013 →M29 ·
Hosted gifts → M28-014 · Gift as emoji status / theme → M28-015 →M01/M16 ·
Collectible usernames & numbers → M28-016 →M01 · Creator rewards → M28-017, M28-018 ·
Rates & risks → M28-019 →M27 · Source verification → M28-020.
