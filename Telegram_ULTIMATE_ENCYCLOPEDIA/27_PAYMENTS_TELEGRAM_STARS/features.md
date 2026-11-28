# M27 — PAYMENTS & TELEGRAM STARS · funksiya kartalari

**Sana:** 2026-11-26 · **Dalil:** E2 (rasmiy API hujjatlari + Stars ToS)
**Manbalar:** SRC-071 … SRC-076 · **Manfiy natija:** SRC-077, SRC-078 (soft-404)
**Limitlar:** LIM-075 … LIM-087

> **H13 — bu modulning eng muhim qoidasi.** Bu yerda **hech qanday toʻlov
> bajarilmadi**: Stars sotib olinmadi, toʻldirilmadi, yechib olinmadi, hamyon
> ulanmadi, obuna ochilmadi. Modul **faqat hujjat** asosida yozilgan. Toʻlov oynasi
> chiqsa — **bekor qilinadi** va qayd etiladi.
>
> **H1:** toʻlov jarayonida 2SV paroli va vaqtinchalik toʻlov paroli ishlatiladi —
> men ularni **soʻramayman, koʻrmayman va yozmayman**.

---

### M27-001 · Telegram Stars nima va nima **emas**
Stars — **virtual narsalar**: ular bilan bot va mini ilovalardan **raqamli** tovar va
xizmat olinadi, kontent ijodkorlariga sovgʻa yuboriladi. [E2|SRC-071]

**ToS aniq cheklov qoʻyadi:** shaxsiy balansdagi Starsni **sotish, yechib olish,
boshqa hisobga oʻtkazish** yoki shartlarda sanalganidan **boshqa maqsadda** ishlatish
**mumkin emas**. [E2|SRC-076]

Ya’ni **shaxsiy balans** va **kanal/bot balansi** — ikki boshqa narsa: birinchisidan
pul chiqarilmaydi, ikkinchisidan chiqariladi (M27-012).

**Rasmiy manbalar:** SRC-071, SRC-076 · **Bogʻliq:** M10, M28, M29

---

### M27-002 · Mintaqaviy cheklov: Stars **umuman** mavjud boʻlmasligi mumkin
Hujjatning birinchi amaliy koʻrsatmasi: agar **`stars_purchase_blocked`** qiymati
`true` boʻlsa, mijoz joriy foydalanuvchi uchun Stars qoʻllab-quvvatlashini
**oʻchirishi kerak** — **mintaqaviy cheklovlar** sababli. [E2|SRC-071]

ToS buni kuchaytiradi: mahalliy qonun yoki tartib Starsni sotib olishni yoki
**allaqachon sotib olinganini ishlatishni** toʻsishi mumkin va bunda Telegram
**javobgar emas** hamda **hech qanday tovon bermaydi**. [E2|SRC-076]

**Amaliy xulosa:** «menda Stars tugmasi yoʻq» — bu nosozlik **emas** (M24).

**Rasmiy manbalar:** SRC-071, SRC-076 · **Bogʻliq:** M24, M02

---

### M27-003 · Balans va tranzaksiyalar tarixi
- `payments.getStarsStatus` — joriy hisob (yoki bot/kanal) balansini beradi va
  **oxirgi 5 ta** tranzaksiyani qaytaradi. [E2|SRC-071]
- `payments.getStarsTransactions` — **toʻliq** tarix (filtr va sahifalash bilan). [E2|SRC-071]
- `payments.getStarsTransactionsByID` — aniq tranzaksiya yoki **qaytarim** haqida
  ma’lumot. [E2|SRC-071]
- Balans oʻzgarsa server **`updateStarsBalance`** yangilanishini yuboradi. [E2|SRC-071]

**Rasmiy manbalar:** SRC-071

---

### M27-004 · Daromad statistikasi va **USD kursi**
Bot egalari va (`can_view_stars_revenue` flagi boʻlsa) kanal adminlari daromad
statistikasini olishi mumkin: `revenue_graph` (grafik), `status` (joriy balans,
**yechib olinadigan** balans, umumiy daromad) va **`usd_rate`** — Starsning joriy
USD kursi. [E2|SRC-071]

Balans oʻzgarganda `updateStarsRevenueStatus` keladi. [E2|SRC-071]

**Reklama daromadi** esa **nanogram** larda hisoblanadi (`ton` flagi bilan) —
`can_view_revenue` flagi boʻlsa. [E2|SRC-071]

**Rasmiy manbalar:** SRC-071 · **Bogʻliq:** M46 (statistika), M29 (TON), M30 (reklama)

---

### M27-005 · Stars sotib olish va **sovgʻa qilish**
Oqim: `payments.getStarsTopupOptions` (oʻzingiz uchun) yoki
`payments.getStarsGiftOptions` (doʻstingiz uchun) → variant tanlanadi →
`payments.getPaymentForm` → toʻlov oqimi. [E2|SRC-071]

Tafsilotlar: [E2|SRC-071]
- sovgʻa funksiyasi **faqat** `stars_gifts_enabled` `true` boʻlsa koʻrsatiladi;
- `spend_purpose_peer` — toʻldirish **qayerda** boshlanganini bildiradi (masalan
  balans yetmagan bot yoki kanal);
- **Fragment** orqali toʻlov **kattaroq** xaridlarga ruxsat beradi;
- store asosidagi obuna oqimi **uchinchi tomon ilovalariga ochiq emas**;
- sovgʻa yuborilganda qabul qiluvchiga **`messageActionGiftStars`** xizmat xabari keladi;
- **1000 Starsning** USD dagi narxi `stars_usd_sell_rate_x1000` da (LIM-086).

> **H13:** bu oqim loyihada **bajarilmadi** — faqat hujjatlashtirildi.

**Limitlar:** LIM-086 · **Rasmiy manbalar:** SRC-071 · **Bogʻliq:** M28

---

### M27-006 · **Star rating** — profildagi daraja va uni **tushiradigan** harakatlar
Telegram profillarida Stars bilan qilingan **muvaffaqiyatli tranzaksiyalar hajmiga**
asoslangan **raqamli reyting** belgisi koʻrsatiladi. U kanal egalariga sizga
ishonish mumkinligini koʻrsatadi (masalan Suggested Posts uchun). [E2|SRC-071]

**Reytingni oshiradi:** sovgʻa sotib olish, **pullik xabar** yuborish, Suggested
Postlarni Stars bilan moliyalashtirish. [E2|SRC-071]

**Reytingni TUSHIRADI** (kam ma’lum): Stars xaridlarini **qaytarib olish**
(refund) va **sovgʻalarni Starsga aylantirish**. [E2|SRC-071]

Tuzilma: `level` va `rating` — **ikkisi ham manfiy** boʻlishi mumkin; chegaraga
yetganda daraja koʻtariladi yoki **tushadi**. Oʻzingiz uchun **kutilayotgan** reyting
(`stars_my_pending_rating`) va u **qachon** qoʻllanishi ham koʻrinadi. [E2|SRC-071]

**Rasmiy manbalar:** SRC-071 · **Bogʻliq:** M01 (profil), M28

---

### M27-007 · Toʻlovning olti bosqichi (MTProto oqimi)
`api/payments` oqimni olti bosqichga boʻladi: [E2|SRC-072]

1. **Hisob-faktura** yaratish (xabar yoki havola sifatida);
2. **Buyurtma ma’lumotlari** (ism, telefon, e’pochta, yetkazib berish manzili —
   faqat soʻralganda);
3. **Toʻlov** (Stars, veb, native, Apple Pay, Android Pay, saqlangan karta);
4. **Pre-checkout** (bot tasdiqlashi);
5. **Checkout**;
6. **Qaytarim** (refund).

**Nuans:** `invoice` konstruktorida `test` flagi bor — ya’ni **sinov** hisob-fakturasi
tushunchasi hujjatlashtirilgan. [E2|SRC-072]

**Rasmiy manbalar:** SRC-072 · **Bogʻliq:** M07 (botlar), M49

---

### M27-008 · Stars bilan toʻlash: forma **10 daqiqa**, balans yetmasa xato
Stars bilan toʻlovda `payments.sendStarsForm` ishlatiladi va uchta aniq qoida bor: [E2|SRC-072]

- forma **10 daqiqa** amal qiladi; keyin **`400 FORM_EXPIRED`** qaytadi va forma
  **qaytadan** yasaladi (LIM-077);
- balans yetmasa **`400 BALANCE_TOO_LOW`** qaytadi — mijoz foydalanuvchini
  toʻldirishga taklif qiladi;
- **bir xil `form_id`** bilan ikkinchi marta chaqirilsa tranzaksiya
  **takrorlanmaydi** (idempotentlik).

**Amaliy ma’nosi:** «tugmani ikki marta bosdim, ikki marta toʻlandimi?» —
hujjatga koʻra **yoʻq**.

**Limitlar:** LIM-077 · **Rasmiy manbalar:** SRC-072 · **Bogʻliq:** M24

---

### M27-009 · Karta ma’lumotlari **Telegram serverlarida saqlanmaydi**
Saqlangan toʻlov usulini ishlatganda: [E2|SRC-072]

- `paymentSavedCredentialsCard.title` faqat **senzuralangan** koʻrinishni beradi;
- `id` ni **toʻlov provayderi** Telegram serveriga beradi va u faqat usulni
  **aniqlaydi**;
- **toʻliq karta ma’lumoti Telegram serverlarida saqlanmaydi va foydalanuvchi uni
  olib ham boʻlmaydi**;
- saqlangan usuldan foydalanish uchun **2SV yoqilgan** boʻlishi shart: foydalanuvchi
  2SV parolini kiritadi, u SRP orqali **vaqtinchalik toʻlov paroli**
  (`account.getTmpPassword`) olishga ishlatiladi.

> **H1:** men 2SV parolini va vaqtinchalik toʻlov parolini **soʻramayman va
> koʻrmayman**. Bu kartadagi eng muhim xavfsizlik qaydi.

**Rasmiy manbalar:** SRC-072 · **Bogʻliq:** M02 (2SV), M34, M45

---

### M27-010 · Hisob-fakturada **shaxsiy ma’lumot** soʻralishi mumkin
`invoice` konstruktorida ism, telefon, e’pochta va yetkazib berish manzilini soʻrash
flaglari bor; bundan tashqari **`phone_to_provider`** va **`email_to_provider`**
flaglari ma’lumot **toʻlov provayderiga** uzatilishini bildiradi. [E2|SRC-072]

Foydalanuvchi buyurtma ma’lumotini **saqlab** qoʻyishi mumkin (`save` flagi) va keyin
`payments.getSavedInfo` / `payments.clearSavedInfo` bilan koʻrish yoki **tozalash**
mumkin. [E2|SRC-072]

**Maxfiylik xulosasi:** pullik bot sizdan manzil soʻrasa, u **botga va provayderga**
ketadi — Telegramga emas. Shuning uchun nima soʻralayotganini **oʻqib** chiqish kerak.

**Rasmiy manbalar:** SRC-072 · **Bogʻliq:** M02, M45

---

### M27-011 · Bot **10 soniya** ichida javob berishi kerak
Foydalanuvchi «toʻlash» tugmasini bosganda botga `updateBotPrecheckoutQuery` keladi
va bot **10 soniya ichida** `messages.setBotPrecheckoutResults` bilan javob berishi
kerak — aks holda **tranzaksiya bekor qilinadi**. [E2|SRC-072 · LIM-078]

Bot rad etsa, sababni **odam oʻqiydigan** shaklda yozishi tavsiya etiladi va Telegram
uni foydalanuvchiga koʻrsatadi. [E2|SRC-072]

**Limitlar:** LIM-078 · **Rasmiy manbalar:** SRC-072 · **Bogʻliq:** M07, M42

---

### M27-012 · Daromadni yechib olish: 2SV, Fragment va **TON hamyoni**
Kanal yoki botning Stars balansidan pul yechish `payments.getStarsRevenueWithdrawalUrl`
bilan amalga oshiriladi va u **2SV parolini** (SRP) talab qiladi. [E2|SRC-071]

Shartlar: [E2|SRC-071]
- faqat **egasi** chaqira oladi;
- balans **`stars_revenue_withdrawal_min`** dan katta yoki teng boʻlishi kerak (LIM-084);
- `status.withdrawal_enabled` flagi oʻrnatilgan boʻlishi kerak;
- bitta amalda **`stars_revenue_withdrawal_max`** dan koʻp yechilmaydi — koʻproq
  kerak boʻlsa jarayon **qaytadan** boshlanadi (LIM-085).

Metod **Fragment** sahifasiga unikal havola qaytaradi; u yerda foydalanuvchi
**TON hamyoni manzilini** kiritadi. [E2|SRC-071]

> **H13 va H1:** men bu amalni bajarmayman (T3) va 2SV parolini soʻramayman.

**Limitlar:** LIM-084, LIM-085 · **Rasmiy manbalar:** SRC-071 · **Bogʻliq:** M29 (TON), M02

---

### M27-013 · **Sotib olish kursi ≠ yechib olish kursi**
Hujjatda **ikki** alohida konfiguratsiya parametri bor: [E2|SRC-071]

| Parametr | Nimani bildiradi | LIM |
|---|---|---|
| `stars_usd_sell_rate_x1000` | **1000 Starsni sotib olish** narxi (USD) | LIM-086 |
| `stars_usd_withdraw_rate_x1000` | **1000 Starsni yechib olish** qiymati (USD) | LIM-087 |

Ikki alohida parametr borligi kurs **bir xil emasligini** bildiradi. Aniq sonlar
server konfiguratsiyasida (`NOT VERIFIED`), lekin **farq borligi** hujjatlashtirilgan.

**Nega muhim:** «Stars sotib olib, keyin yechib olaman» strategiyasi hujjat darajasida
**teng ayirboshlash emas**.

**Limitlar:** LIM-086, LIM-087 · **Rasmiy manbalar:** SRC-071 · **Bogʻliq:** M25

---

### M27-014 · Reklama uchun Stars — **30% chegirma**
Kanal/bot egalari **oʻzlariga tegishli** kanal va botlar uchun Telegram reklama
platformasida reklama joylashi va buni balansdagi Stars bilan **maxsus kurs —
30% chegirma** bilan toʻlashi mumkin. [E2|SRC-071 · LIM-080]

Oqim: `Balance` yoki `Monetization` boʻlimida **«Buy Ads»** → mijoz
`payments.getStarsRevenueAdsAccountUrl` ni chaqiradi → qaytgan havolada reklama
joylanadi. Bunday tranzaksiyalar **`starsTransactionPeerAds`** turida boʻladi. [E2|SRC-071]

**Limitlar:** LIM-080 · **Rasmiy manbalar:** SRC-071 · **Bogʻliq:** **M30** (reklama)

---

### M27-015 · **Pullik media** — kanalda rasm va videoni «qulflash»
Kanal adminlari `paid_media_allowed` flagi boʻlsa pullik media joylashi mumkin:
`inputMediaPaidMedia` ichida `stars_amount` (narx) va `extended_media` (fayllar)
beriladi. **Faqat rasm va video** qoʻllab-quvvatlanadi; albom uchun
`sendMultiMedia` **emas**, hammasi `extended_media` ga joylanadi. [E2|SRC-073]

Koʻrish tomoni: [E2|SRC-073]
- sotib olinmagan media **`messageExtendedMediaPreview`** — faqat oʻlcham, **juda
  past** sifatli eskiz va video davomiyligi;
- sotib olingandan keyin **`messageExtendedMedia`** — haqiqiy fayl;
- toʻlovdan keyin **`updateMessageExtendedMedia`** keladi va **boshqa hech qanday
  yangilanish chiqmaydi** (xabar tahrirlangan deb belgilanmaydi);
- bot joylagan boʻlsa, bot `updateBotPurchasedPaidMedia` oladi.

Maksimal narx `stars_paid_post_amount_max` da (LIM-082). [E2|SRC-073]

**Limitlar:** LIM-082 · **Rasmiy manbalar:** SRC-073 · **Bogʻliq:** M06, M26, M09

---

### M27-016 · **Pullik xabarlar**: kim toʻlamaydi va **85%** qoidasi
Pullik xabar narxi ikki joyda belgilanadi: [E2|SRC-074]
- **shaxsiy** chatlar uchun — `globalPrivacySettings.noncontact_peers_paid_stars`;
  bu **faqat** `stars_paid_messages_available` `true` boʻlsa **va foydalanuvchida
  Premium boʻlsa** oʻzgartiriladi;
- **superguruh** va kanalga yoʻllangan xabarlar uchun — `channels.updatePaidMessagesPrice`.

**Toʻlamaydiganlar roʻyxati** (shaxsiy chatlar): [E2|SRC-074]
- **kontaktlaringiz**;
- siz **birinchi yozgan** odamlar;
- maxfiylik roʻyxati orqali **istisno** qilinganlar;
- chatdagi xabaringiz orqali birinchi marta bogʻlanganlar (chat qatnashchilari istisnosi).

Superguruhlarda **adminlar** toʻlamaydi (`paid_messages_available` boʻlsa). [E2|SRC-074]

**Daromad formulasi (API):** olinadigan miqdor = yuborilgan miqdor ×
`stars_paid_message_commission_permille` / **1000**. [E2|SRC-074]

**ToS esa aniq sonni beradi:** pullik xabarni yoqqan foydalanuvchi har bir xabar
uchun toʻlangan Starsning **85%** ini oladi. [E2|SRC-076 · LIM-076]

Narx oʻzgarganda chatga **`messageActionPaidMessagesPrice`** xizmat xabari keladi;
`account.getPaidMessagesRevenue` esa foydalanuvchi sizga qancha sarflaganini
koʻrsatadi. Istisno qoʻshilganda **`refund_charged`** flagi bilan **barcha**
toʻlangan Starsni qaytarish mumkin. [E2|SRC-074]

**Limitlar:** LIM-076, LIM-081 · **Rasmiy manbalar:** SRC-074, SRC-076 · **Bogʻliq:** M02, M26-010

---

### M27-017 · **Star obunalari**: faqat **30 kunlik** davr
Kanal adminlari **pullik taklif havolasi** yaratadi: `messages.exportChatInvite` ga
`starsSubscriptionPricing` berib, `amount` (har davr uchun Stars) va `period`
koʻrsatiladi. [E2|SRC-075]

**Eng qat’iy fakt:** hozirda **yagona ruxsat etilgan davr** — `30*24*60*60`, ya’ni
**30 kun** (LIM-075). Maksimal narx `stars_subscription_amount_max` da (LIM-083). [E2|SRC-075]

Oqim xususiyatlari: [E2|SRC-075]
- obunada forma **oldindan yasalgan** (`subscription_form_id`), shuning uchun toʻlov
  oqimining **birinchi ikki bosqichi tashlab ketiladi**;
- toʻlovdan keyin foydalanuvchi kanalga **avtomatik** qoʻshiladi — `importChatInvite`
  chaqirish shart emas;
- obuna `subscription_until_date` da **avtomatik yangilanadi** va balansdan Stars
  yechiladi;
- foydalanuvchi obunani bekor qilmasdan kanaldan **chiqib ketsa**,
  `can_refulfill_subscription` flagi bilan **qaytadan toʻlamasdan** qaytib kirishi
  mumkin.

**Limitlar:** LIM-075, LIM-083 · **Rasmiy manbalar:** SRC-075 · **Bogʻliq:** M06, M05

---

### M27-018 · Qaytarimlar: **kim** qaytara oladi
**Stars toʻlovlarini** faqat **ularni olgan** foydalanuvchi yoki bot qaytarishi
mumkin: `payments.refundStarsCharge` (toʻlovchi `user_id` va kelgan toʻlovdagi
`provider_charge_id`). Natijada **`messageActionPaymentRefunded`** xizmat xabari
chiqadi. [E2|SRC-072]

ToS buni foydalanuvchi tilida tasdiqlaydi: bot yoki mini ilova xaridni
**e’lon qilganidek** yetkazmasa, **uchinchi tomon ishlab chiquvchisi** Starsni
**jarimasiz** qaytarishi mumkin. [E2|SRC-076]

**Limitlar:** — · **Rasmiy manbalar:** SRC-072, SRC-076 · **Bogʻliq:** M07, M24

---

### M27-019 · ToS: **barcha xaridlar qaytarilmaydi** va hisob oʻchirilsa balans **yoʻqoladi**
Stars ToS ikki jumlada eng muhim ogohlantirishni beradi: [E2|SRC-076]

> Starsning **barcha** sotuvlari **yakuniy**; Telegram **keraksiz yoki tasodifiy**
> xaridlar uchun qaytarim bermaydi. Hisobni oʻchirsangiz yoki unga kirishni
> yoʻqotsangiz, qolgan Stars balansi **yoʻqolgan** hisoblanadi.

Bu ikki fakt amalda bitta qoida beradi: **kerakli miqdordan koʻp Stars sotib olmaslik**.

Qoʻshimcha: Telegram **tranzaksiyalarni oʻzi qayta ishlamaydi** — xarid App Store,
Play yoki boshqa provayder orqali oʻtadi, shuning uchun xarid muammolari **oʻsha
provayderga** murojaat qilinadi. Mintaqaga qarab **mahalliy soliq** qoʻshilishi
mumkin. [E2|SRC-076]

**Rasmiy manbalar:** SRC-076 · **Bogʻliq:** M01 (hisobni oʻchirish — T3), M24

---

### M27-020 · ToS: Telegram Starsni **ushlab qolishi yoki yechib olishi** mumkin
Telegram xaridlarning qaytarilishi yoki shartlarning (shu jumladan mahalliy qonun va
store shartlarining) buzilishiga javoban balansdagi Starsni **vaqtincha ushlab
qolish** yoki **butunlay yechib olish** huquqini saqlaydi — va bunda **hech qanday
tovon** berilmaydi, hatto allaqachon sotib olingan raqamli tovar, xizmat va obunalar
yoʻqolsa ham. [E2|SRC-076]

Shuningdek, Apple yoki Google orqali **chargeback** qilsangiz, Telegram hisobingiz
holati va Stars xaridlari haqidagi **ma’lumotni oʻsha uchinchi tomonga berishga**
ruxsat olgan hisoblanasiz. [E2|SRC-076]

**Rasmiy manbalar:** SRC-076 · **Bogʻliq:** M45 (tahdid modeli), M02

---

### M27-021 · Stars qaysi mijozlarda ishlaydi
ToS ochiq yozadi: Stars balansiga kirish va uni sarflash integratsiyalari
**asosiy** Telegram mijozlarida (masalan rasmiy iOS va Android ilovalari) mavjud;
Telegram yoki **uchinchi tomon** tomonidan yaratilgan ba’zi ilovalar bu xizmatlarni
ishga tushgandan keyin **darhol** yoki **umuman** qoʻllab-quvvatlamasligi
mumkin. [E2|SRC-076]

**Amaliy xulosa:** rasmiy boʻlmagan mijozda Stars funksiyasining yoʻqligi —
**kutilgan** holat (M20, M48).

**Rasmiy manbalar:** SRC-076 · **Bogʻliq:** M20, M48, M19

---

### M27-022 · Biznes hisobidan **biznes botiga** Stars oʻtkazish
`inputInvoiceBusinessBotTransferStars` biznes botga ulangan foydalanuvchi hisobining
balansidan **bot balansiga** Stars oʻtkazadi. Barcha chaqiriqlar **biznes ulanishi**
orqali bajariladi. [E2|SRC-071]

**Rasmiy manbalar:** SRC-071 · **Bogʻliq:** M11 (Business), M07

---

### M27-023 · **Nanogram**: TON API da qanday hisoblanadi
API ning ba’zi joylarida Stars oʻrniga **Gram** ishlatilishi mumkin: bunda
`starsAmount` oʻrniga **`starsTonAmount`** keladi va miqdor kriptovalyutaning **eng
kichik birligida** — **nanogramda** (Gramning **1/1 000 000 000** qismi)
beriladi. [E2|SRC-071 · LIM-079]

TON sovgʻa qilinganda **`messageActionGiftTon`** keladi va mijoz miqdorga qarab
**uch** xil stikerdan birini koʻrsatadi (10, 50 milliard nanogram chegaralari bilan). [E2|SRC-071]

**Limitlar:** LIM-079 · **Rasmiy manbalar:** SRC-071 · **Bogʻliq:** **M29** (TON)

---

### M27-024 · Boshqa modullarga tegishli Stars funksiyalari
Hujjat sanaydi, lekin uy modullari boshqa (section 11):

| Funksiya | Uy moduli |
|---|---|
| **Pullik reaksiyalar** | **M26-005** (reaksiyalar uyi) |
| **Sovgʻalar va kolleksiya buyumlari** | **M28** |
| **Star giveaway** lari | **M31** (boostlar va giveaway) |
| **Suggested posts** | **M06** / **M30** |
| **Star referral** (affiliate) programmalari | **M08** / **M43** (mini ilovalar) |
| **Bot toʻlovlari** (Bot API tomoni) | **M07** |
| **TON va hamyonlar** | **M29** |
| **Reklama platformasi** | **M30** |

---

### M27-025 · Manfiy natija: ikkita mavjud boʻlmagan sahifa
| Sinab koʻrilgan | Natija | Haqiqiy manba |
|---|---|---|
| `core.telegram.org/api/invoices` | HTTP 200, sarlavha «Page not found» | `api/payments` (SRC-072) |
| `core.telegram.org/api/stars-transactions` | HTTP 200, sarlavha «Page not found» | `api/stars` (SRC-071) |

Ikkisi ham registrda **DO NOT CITE** bilan saqlanadi. [E2|SRC-077, SRC-078]

**Rasmiy manbalar:** SRC-077, SRC-078 · **Bogʻliq:** M26-027, M49

---

## Qoplama (section 15)
Telegram Stars → M27-001 … M27-006 · Regional availability → M27-002 ·
Balance & Transactions → M27-003 · Revenue & Monetization → M27-004, M27-012 ·
Buying & Gifting Stars → M27-005 · Star Rating → M27-006 ·
Payment Flow → M27-007, M27-008 · Saved Cards & Security → M27-009 ·
Payment Privacy → M27-010 · Bot Payments → M27-011 →M07 ·
Withdrawals → M27-012, M27-013 · Ads with Stars → M27-014 →M30 ·
Paid Media → M27-015 · Paid Messages → M27-016 · Star Subscriptions → M27-017 ·
Refunds → M27-018 · Terms & Risks → M27-019 … M27-021 ·
Business transfer → M27-022 · TON / nanograms → M27-023 →M29 ·
Paid Reactions → M27-024 →M26 · Gifts → M27-024 →M28.
