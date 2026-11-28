# M36 — LOCATION & CONTACT FEATURES · qoʻllanma

**Tekshirilgan:** hujjatlar 2026-11-27 · **Dalil:** E2
**Kartalar:** `features.md` (M36-001 … M36-023) · **Manbalar:** `references.md`

> **`[TEST-ACCT]`.** Bu modulda joylashuv **ulashilmadi** (T2), jonli
> joylashuv **yoqilmadi**, kontakt **import qilinmadi** (H7 — boshqa
> odamlarning raqamlari) va **oʻchirilmadi** (T3).

---

## Boshlangʻich — joylashuv ulashish

### Ikki variant
| Variant | Qancha davom etadi |
|---|---|
| **Bir martalik** | joʻnatiladi va qoladi (statik nuqta) |
| **Jonli** | **15 daqiqa** · **1 soat** · **8 soat** · **oʻzingiz toʻxtatguncha** |

Kirish: biriktirish ikonkasi → **Location**. Ulashish davomida
**vaqt qoʻshish** mumkin. Jonli joylashuv **shaxsiy chatlarda** ham,
**guruhlarda** ham ishlaydi (M36-001).

### Eng muhim nuans: «8 soat» — chegara emas
Bu modulning asosiy metodologik topilmasi (M36-002):

| Qatlam | Nima deydi |
|---|---|
| **FAQ** (foydalanuvchi) | 15 daqiqa · 1 soat · 8 soat · toʻxtatguncha |
| **API** (`api/live-location`) | `period` — **soniyada parametr**; standart, min va max **berilmagan** |

> Ya’ni **interfeys** toʻrt variant taklif qiladi, **API** esa chegara
> **qoʻymaydi**. «Telegramda jonli joylashuv maksimal 8 soat» degan
> da’vo **notoʻliq** — toʻrtinchi variant umuman chegara qoʻymaydi.

### Yaqinlik ogohlantirishi
«People you share with can **set an alert** to be notified when you get
close» — ya’ni ogohlantirishni **qabul qiluvchi** yoqadi, yuboruvchi
emas (M36-007). Radiusning min/max qiymati **hujjatlanmagan**.

---

## Oʻrta — kontaktlar qanday ishlaydi

### Import nima yuboradi
Har kontakt uchun: **raqam** (xalqaro formatda), **ism**, **familiya**
va **`client_id`** (M36-013). Oxirgisi — **mijozning oʻz** raqami,
Telegram ID si **emas**; hujjat buni alohida ogohlantiradi.

### Import **bir martalik amal emas**
Javobda **`retry_contacts`** roʻyxati boʻladi — «due to a server-side
system limitation» qaytmaganlar. Ularni **qayta** yuborish kerak, aks
holda ba’zi kontaktlar **jimgina** yoʻqoladi (M36-014).

### Hamma kontakt qaytmaydi — bu xato emas
«**not all** contacts which have an associated Telegram account may be
returned» — sabab `inputPrivacyKeyAddedByPhone` maxfiylik kaliti
(M36-015).

**Lekin teskari tomoni ham bor:** FAQ aytadi — «people will **always**
see your number if they **know it already** and saved it». Ya’ni
maxfiylik sozlamasi **yangi** topishni toʻxtatadi, **mavjud** bilimni
emas.

### Bitta raqamni tekshirish
`contacts.resolvePhone` — **3 soniyada bir marta**. Xato
`PHONE_NOT_OCCUPIED` **ikki** holatni bildiradi: akkaunt **yoʻq**
**yoki** akkaunt bor, lekin **topilishni yopgan**. Ya’ni «bu raqamda
Telegram bormi?» degan savolga **aniq javob olinmaydi** — bu **ataylab**
qoʻyilgan maxfiylik xususiyati (M36-016).

### Oʻchirishdagi tuzoq
Telegramda kontaktni oʻchirish **yetarli emas**:

> «If you want to delete the contact **completely**, make sure you
> **also delete them from your phone contacts**» — aks holda «Telegram
> **stays in sync** and will **add the contact back**».

Sinxronlangan kontaktlarni butunlay oʻchirish:
`Settings › Privacy & Security` → **Delete Synced Contacts**
(iOS da qoʻshimcha qadam: `Data Settings`) — M36-020.

### Kontakt eslatmalari — bor, lekin FAQ da yoʻq
`contacts.updateContactNote` kontaktga **shaxsiy eslatma** qoʻshadi va u
«**only visible to you**». Uzunlik chegarasi config kalitida, **soni
berilmagan**. FAQ bu funksiyani **umuman eslatmaydi** (M36-018).

---

## Ilgʻor — venue, «yaqin atrofdagilar» va uch qatlam

### Uch qatlamni oʻqish — nega zarur
Bu modul VR-061 qoidasining **amaliy isboti**. Uch manba **boshqa-boshqa**
narsalarni biladi:

| Faqat shu qatlam oʻqilsa | Nima yoʻqoladi |
|---|---|
| FAQ | venue, «yaqin atrofdagilar», kontakt eslatmalari, barcha metodlar |
| API maqolasi | **jonli joylashuvning muddatlari** (15 daq / 1 soat / 8 soat) |
| Sxema | tushuntirish — nomlar bor, proza yoʻq |

### Venue — ishlaydi, lekin maqolasi yoʻq
Sxemada **toʻliq** e’lon qilingan: `inputMediaVenue` va
`messageMediaVenue`, **oltita** maydon bilan — `geo`/`geo_point`,
`title`, `address`, **`provider`**, **`venue_id`**, **`venue_type`**.

**Lekin:** API indeksida **venue maqolasi yoʻq**, `api/live-location`
da ham eslatilmagan. Shuning uchun **`provider` ga qanday qiymatlar
ruxsat etilgani hech qayerda yozilmagan** — «Telegram Foursquare
ishlatadi» kabi da’volar bu loyihada **qilinmaydi** (M36-010).

### «Yaqin atrofdagilar» — uch qatlamli javob
| Qatlam | Natija |
|---|---|
| **Sxema** (layer 225) | **e’lon qilingan** — `contacts.getLocated`, `peerLocated`, `peerSelfLocated`, `updatePeerLocated` |
| **API maqolasi** | **yoʻq** |
| **FAQ** | **eslatilmagan** (7 atama qidirildi) |

**Hech qayerda «deprecated» belgisi yoʻq** (6 atama qidirildi).

> **Xulosa:** API **hali ham e’lon qiladi**, lekin **hech qanday
> hujjat** tushuntirmaydi va **foydalanuvchi hujjati** eslatmaydi.
> **Sxemada borligi funksiya ishlayotganini bildirmaydi** — TL ta’rifi
> faqat API **nima e’lon qilganini** koʻrsatadi. Amaldagi holat
> **`NOT VERIFIED`** (M36-011).
>
> FAQ ning oʻz ogohlantirishi bu yerda muhim: «this document may contain
> **outdated information**» — ya’ni FAQ da **yoʻqligi** ham
> **oʻchirilganini isbotlamaydi**.

### Xarita rasmi — aniq chegaralar
`inputWebFileGeoPointLocation` + `upload.getWebFile`:
`w`/`h` **16–1024** · `zoom` **13–20** · `scale` **1–3** (M36-009).

### Toʻliq kontakt roʻyxati — **takeout** talab qiladi
`contacts.getSaved` (akkauntsizlar ham) faqat «in combination with a
**takeout session**» ishlaydi — ya’ni u **ma’lumot eksporti** oqimiga
tegishli (→**M39**). `getContactIDs` esa akkauntsiz yoki **yashirin**
akkauntlar uchun **`0`** qaytaradi va ikki holatni **ajratmaydi**
(M36-019).

### Qarzlar (10 band)
Toʻliq daftar M36-022 da. Eng muhimlari: `period` ning **maksimumi** ·
venue **`provider`** qiymatlari · **«yaqin atrofdagilar»** holati ·
kontakt **import chegarasi** · **vCard** formati. Har bandda
**qidirilgan atamalar** qayd etilgan, 7 va 10-bandlar uchun esa
**uch qatlam** ham tekshirilgan.
