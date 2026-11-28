# M36 — Nazorat savollari (quiz)

10 savol · javob kaliti va qisqa izoh oxirida.

---

**1.** Jonli joylashuv uchun interfeys qanday muddatlarni taklif qiladi?
a) 1 soat va 24 soat · b) **15 daqiqa, 1 soat, 8 soat yoki toʻxtatguncha** ·
c) faqat 8 soat · d) cheklanmagan

**2.** «Jonli joylashuv maksimal 8 soat» degan da’vo toʻgʻrimi?
a) ha, API shunday deydi · b) **notoʻliq — toʻrtinchi variant chegara qoʻymaydi, API da esa max berilmagan** ·
c) yoʻq, maksimal 1 soat · d) hujjat aytmaydi

**3.** Jonli joylashuv qanday toʻxtatiladi?
a) oʻzi tugaydi · b) xabarni oʻchirish bilan ·
c) **`inputGeoPointEmpty` + `stopped` flagi bilan oxirgi `editMessage`** ·
d) `messages.deleteMedia` bilan

**4.** `heading` (yoʻnalish) maydonining diapazoni?
a) 0–359 · b) **1–360** · c) 0–360 · d) 1–180

**5.** `contacts.resolvePhone` da `PHONE_NOT_OCCUPIED` nimani bildiradi?
a) faqat akkaunt yoʻqligini · b) faqat maxfiylik toʻsganini ·
c) **ikkisini ham — ataylab ajratilmagan** · d) raqam notoʻgʻri formatda

**6.** `inputPhoneContact` dagi `client_id` nima?
a) Telegram user ID · b) **mijozning oʻz identifikatori — hujjat «not the contact's Telegram user ID» deb ogohlantiradi** ·
c) telefon raqamining xeshi · d) import partiyasining raqami

**7.** Import natijasidagi `retry_contacts` nima uchun?
a) notoʻgʻri raqamlar · b) bloklangan foydalanuvchilar ·
c) **server cheklovi sababli qaytmaganlar — qayta yuborilishi kerak** ·
d) maxfiylik toʻsganlar

**8.** Telegramda kontaktni oʻchirish yetarlimi?
a) ha · b) **yoʻq — telefon kitobidan ham oʻchirmasa, sinxronlash qaytarib qoʻshadi** ·
c) faqat iOS da yetarli · d) hujjat aytmaydi

**9.** Venue (joy) obyekti haqida ma’lumot qaysi qatlamda bor?
a) FAQ da · b) `api/live-location` da ·
c) **faqat sxemada — maqolasi yoʻq** · d) hech qayerda

**10.** «Yaqin atrofdagilar» funksiyasining holati qanday?
a) oʻchirilgan deb hujjatlangan · b) FAQ da tushuntirilgan ·
c) **sxemada e’lon qilingan, lekin maqolasi yoʻq va FAQ eslatmaydi — amaldagi holat NOT VERIFIED** ·
d) faqat Premium uchun

---

## Javob kaliti

| № | Javob | Izoh | Karta |
|---|---|---|---|
| 1 | **b** | FAQ: «15 minutes, 1 hour, 8 hours — or until you turn it off»; ulashish davomida **vaqt qoʻshish** mumkin | M36-001 |
| 2 | **b** | API `period` ni **parametr** sifatida yozadi va **max bermaydi**; «toʻxtatguncha» varianti umuman chegara qoʻymaydi. Bu **ikki qatlam** farqi, ziddiyat emas | M36-002 |
| 3 | **c** | «pass `inputGeoPointEmpty` … and set the `stopped` flag to true in a **last** `messages.editMessage` call». **Avtomatik tugash hujjatlanmagan** | M36-005 |
| 4 | **b** | «a direction in degrees (**1-360**)» — **0 dan emas**; «yoʻnalish yoʻq» maydonning **boʻlishi** bilan ifodalanadi | M36-006 |
| 5 | **c** | Akkaunt **yoʻq** yoki akkaunt **bor, lekin topilishni yopgan** — maxfiylik xususiyati | M36-016 |
| 6 | **b** | Javobni telefon kitobidagi yozuv bilan **moslashtirish** uchun; keng tarqalgan xato boʻlgani uchun hujjat alohida ogohlantiradi | M36-013 |
| 7 | **c** | «due to a **server-side system limitation**» — ya’ni import **bir martalik amal emas** | M36-014 |
| 8 | **b** | «Telegram **stays in sync** and will **add the contact back**»; butunlay oʻchirish — `Settings › Privacy & Security › Delete Synced Contacts` | M36-020 |
| 9 | **c** | `inputMediaVenue` va `messageMediaVenue` — **oltita** maydon (`provider`, `venue_id`, `venue_type` ham); lekin **`provider` qiymatlari hech qayerda yozilmagan** | M36-010 |
| 10 | **c** | Sxemada (layer 225) `contacts.getLocated`, `peerLocated`, `peerSelfLocated`, `updatePeerLocated` **bor**; «deprecated» belgisi **yoʻq**; lekin **sxemada borligi ishlayotganini bildirmaydi** | M36-011 |

**Eslatma:** 9 va 10-savollar bu modulning asosiy metodologik saboqini
koʻrsatadi — **uch qatlam** (FAQ · API maqolasi · sxema) **boshqa-boshqa**
narsalarni biladi. Faqat bittasiga qarab «hujjatlanmagan» degan xulosa
chiqarish **xato** (VR-061 qoidasi).
