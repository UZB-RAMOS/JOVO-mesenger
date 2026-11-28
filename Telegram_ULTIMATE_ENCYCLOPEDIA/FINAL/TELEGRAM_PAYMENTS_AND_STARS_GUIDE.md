# Tolovlar, Stars, sovgalar, reklama, boostlar

> **GENERATSIYA QILINGAN FAYL — qolda tahrirlamang.**
> Manba: modullar: M27, M28, M29, M30, M31
> Yigilgan: 2026-11-28 20:14 · Loyiha: Telegram ULTIMATE ENCYCLOPEDIA (MASTER PROMPT v2.0, section 16)
> Toldirilmagan (PENDING) modullar bu yerda "skelet" deb belgilanadi va mazmun hisoblanmaydi.
## 27_PAYMENTS_TELEGRAM_STARS — M27 — PAYMENTS & TELEGRAM STARS (darslik)

### [guide.md]

## M27 — PAYMENTS & TELEGRAM STARS (darslik)

**Tekshirilgan:** rasmiy hujjatlar va Stars ToS 2026-11-26
**Kartalar:** `features.md` (M27-001 … M27-025) · **Limitlar:** LIM-075 … LIM-087

> **H13 — doira.** Bu modulda **hech qanday toʻlov bajarilmadi**: Stars sotib
> olinmadi, yechib olinmadi, obuna ochilmadi, hamyon ulanmadi. Hammasi **hujjat**
> asosida. **H1:** toʻlovda 2SV paroli ishlatiladi — men uni soʻramayman va
> koʻrmayman.

---

### Boshlangʻich: uch savol, uch javob

**1. Stars nima?** Bot va mini ilovalardan **raqamli** tovar va xizmat olish, pullik
media ochish, ijodkorga sovgʻa yuborish uchun ishlatiladigan **virtual narsalar**. [E2|SRC-071]

**2. Stars pulmi?** ToS aniq: **shaxsiy** balansdagi Starsni **sotish, yechib olish
yoki boshqa hisobga oʻtkazish mumkin emas**. [E2|SRC-076] Yechib olish **faqat**
kanal yoki botning balansidan, egasi tomonidan amalga oshiriladi (M27-012).

**3. Hamma yerda ishlaydimi?** **Yoʻq.** `stars_purchase_blocked` qiymati `true`
boʻlsa mijoz Stars qoʻllab-quvvatlashini **oʻchirishi kerak** — mintaqaviy
cheklovlar sababli; ToS esa mahalliy qonun toʻsgan holatda **tovon berilmasligini**
yozadi. [E2|SRC-071, SRC-076]

### Boshlangʻich: **eng muhim ikki ogohlantirish**

Bu modulni oʻqishning asosiy sababi — ikkita qoida: [E2|SRC-076]

1. **Barcha xaridlar yakuniy.** Telegram keraksiz yoki **tasodifiy** xaridlar uchun
   qaytarim bermaydi.
2. **Hisob oʻchirilsa balans yoʻqoladi.** Hisobni oʻchirsangiz yoki unga kirishni
   yoʻqotsangiz, qolgan Stars **yoʻqolgan** hisoblanadi.

Amaliy xulosa bitta: **kerakli miqdordan koʻp Stars sotib olmaslik**.

Uchinchi ogohlantirish undan ham qat’iy: Telegram shartlar buzilganda yoki xaridlar
qaytarilganda balansdagi Starsni **ushlab qolishi yoki butunlay yechib olishi**
mumkin — **tovonsiz**, hatto ular bilan olingan obunalar yoʻqolsa ham. [E2|SRC-076]

### Oʻrta: pul qanday **kiradi** va qanday **chiqadi**

| Yoʻnalish | Mexanizm | Karta |
|---|---|---|
| **Kirish** (xarid) | topup / gift variantlari → toʻlov formasi | M27-005 |
| Kirish (kattaroq) | **Fragment** orqali | M27-005 |
| **Sarflash** | pullik media, pullik xabar, obuna, bot xaridi, reaksiya | M27-015 … M27-017 |
| **Daromad** | kanal/bot balansi | M27-004 |
| **Chiqish** | 2SV → **Fragment** → **TON hamyoni** | M27-012 |
| Chiqish (muqobil) | reklama uchun sarflash (**30% chegirma**) | M27-014 |

**Eng muhim nuans (M27-013):** hujjatda **ikki** alohida kurs parametri bor —
sotib olish (`stars_usd_sell_rate_x1000`) va yechib olish
(`stars_usd_withdraw_rate_x1000`). Ikki alohida parametr borligi kurs **bir xil
emasligini** bildiradi. Aniq sonlar serverda, lekin **farq borligi**
hujjatlashtirilgan. [E2|SRC-071]

### Oʻrta: pullik xabarlar — kim toʻlaydi, kim yoʻq

Pullik xabar — spamga qarshi vosita, lekin uning **toʻliq** qoidasi faqat hujjatda:

**Toʻlamaydiganlar:** kontaktlaringiz · siz **birinchi yozgan** odamlar · maxfiylik
roʻyxatidagi istisnolar · chatdagi xabaringiz orqali bogʻlanganlar; superguruhda
**adminlar**. [E2|SRC-074]

**Yoqish sharti:** shaxsiy chatlar uchun bu sozlama **Premium** talab qiladi. [E2|SRC-074]

**Daromad:** API formulasi `commission_permille / 1000`, ToS esa aniq sonni beradi —
qabul qiluvchi **85%** oladi. [E2|SRC-074, SRC-076 · LIM-076] Ya’ni komissiya **15%**.

Qoʻshimcha: istisno qoʻshganda **`refund_charged`** flagi bilan oʻsha odam toʻlagan
**barcha** Starsni qaytarish mumkin. [E2|SRC-074]

### Oʻrta: obunalar — **faqat 30 kun**

Kanal obunasi pullik taklif havolasi orqali sotiladi va hujjat qat’iy: **yagona
ruxsat etilgan davr — 30 kun** (`30*24*60*60`). [E2|SRC-075 · LIM-075]

Oqimning uch oʻzgachaligi: [E2|SRC-075]
- forma **oldindan yasalgan**, shuning uchun toʻlovning birinchi ikki bosqichi
  tashlab ketiladi;
- toʻlovdan keyin foydalanuvchi kanalga **avtomatik** qoʻshiladi;
- obunani bekor qilmasdan chiqib ketgan foydalanuvchi **qaytadan toʻlamasdan**
  qaytib kirishi mumkin (`can_refulfill_subscription`).

### Ilgʻor: xavfsizlik va maxfiylik qatlami

1. **Karta ma’lumoti Telegramda saqlanmaydi.** Saqlangan usul faqat provayder bergan
   `id` va senzuralangan sarlavha bilan koʻrinadi; **toʻliq** karta ma’lumotini
   foydalanuvchi ham olib boʻlmaydi. [E2|SRC-072]
2. **Saqlangan karta 2SV talab qiladi:** 2SV paroli SRP orqali **vaqtinchalik toʻlov
   paroliga** aylantiriladi. [E2|SRC-072] (H1: men bu parollarni koʻrmayman.)
3. **Hisob-faktura shaxsiy ma’lumot soʻrashi mumkin** va `phone_to_provider` /
   `email_to_provider` flaglari u **provayderga** ketishini bildiradi. Saqlangan
   buyurtma ma’lumoti `clearSavedInfo` bilan **tozalanadi**. [E2|SRC-072]
4. **Chargeback ma’lumot ulashishga rozilik beradi:** Apple yoki Google orqali
   qaytarim soʻrasangiz, Telegram hisob holatingiz va Stars xaridlaringiz haqidagi
   ma’lumotni **oʻsha tomonga** beradi. [E2|SRC-076]

### Ilgʻor: **Star rating** — reyting tushishi ham mumkin

Profilda Stars tranzaksiyalari **hajmiga** asoslangan reyting belgisi bor. [E2|SRC-071]
Koʻp qoʻllanmalar faqat **oshishini** yozadi, lekin hujjat **tushishini** ham aytadi:

- **oshiradi:** sovgʻa sotib olish, pullik xabar yuborish, Suggested Postlarni
  moliyalashtirish;
- **tushiradi:** xaridni **qaytarib olish** (refund) va **sovgʻalarni Starsga
  aylantirish**. [E2|SRC-071]

`level` va `rating` **manfiy** ham boʻlishi mumkin. [E2|SRC-071]

### Ilgʻor: xato kodlari toʻlovda

| Xato | Ma’nosi | Nima qilinadi |
|---|---|---|
| `400 FORM_EXPIRED` | Stars formasi **10 daqiqadan** oshdi | forma qaytadan yasaladi [E2 · SRC-072] |
| `400 BALANCE_TOO_LOW` | balans yetmaydi | toʻldirish taklif qilinadi [E2 · SRC-072] |
| pre-checkout javobsiz | bot **10 soniyada** javob bermadi | tranzaksiya bekor qilinadi [E2 · SRC-072] |

**Idempotentlik:** bir xil `form_id` bilan ikkinchi marta yuborilsa tranzaksiya
**takrorlanmaydi**. [E2|SRC-072]

### Nima bu modulda YOʻQ

- **Hech qanday bajarilgan toʻlov** (H13). Mashqlar ham **kuzatish** darajasida.
- **Sovgʻalar va kolleksiya buyumlari** → **M28** · **TON va hamyonlar** → **M29** ·
  **Reklama platformasi** → **M30** · **Star giveaway** → **M31** ·
  **Pullik reaksiyalar** → **M26** · **Bot API toʻlovlari** → **M07**.
- **Narx va kurs sonlari:** ular server konfiguratsiyasida va `NOT VERIFIED`
  (LIM-081 … LIM-087).


### [features.md]

## M27 — PAYMENTS & TELEGRAM STARS · funksiya kartalari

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

#### M27-001 · Telegram Stars nima va nima **emas**
Stars — **virtual narsalar**: ular bilan bot va mini ilovalardan **raqamli** tovar va
xizmat olinadi, kontent ijodkorlariga sovgʻa yuboriladi. [E2|SRC-071]

**ToS aniq cheklov qoʻyadi:** shaxsiy balansdagi Starsni **sotish, yechib olish,
boshqa hisobga oʻtkazish** yoki shartlarda sanalganidan **boshqa maqsadda** ishlatish
**mumkin emas**. [E2|SRC-076]

Ya’ni **shaxsiy balans** va **kanal/bot balansi** — ikki boshqa narsa: birinchisidan
pul chiqarilmaydi, ikkinchisidan chiqariladi (M27-012).

**Rasmiy manbalar:** SRC-071, SRC-076 · **Bogʻliq:** M10, M28, M29

---

#### M27-002 · Mintaqaviy cheklov: Stars **umuman** mavjud boʻlmasligi mumkin
Hujjatning birinchi amaliy koʻrsatmasi: agar **`stars_purchase_blocked`** qiymati
`true` boʻlsa, mijoz joriy foydalanuvchi uchun Stars qoʻllab-quvvatlashini
**oʻchirishi kerak** — **mintaqaviy cheklovlar** sababli. [E2|SRC-071]

ToS buni kuchaytiradi: mahalliy qonun yoki tartib Starsni sotib olishni yoki
**allaqachon sotib olinganini ishlatishni** toʻsishi mumkin va bunda Telegram
**javobgar emas** hamda **hech qanday tovon bermaydi**. [E2|SRC-076]

**Amaliy xulosa:** «menda Stars tugmasi yoʻq» — bu nosozlik **emas** (M24).

**Rasmiy manbalar:** SRC-071, SRC-076 · **Bogʻliq:** M24, M02

---

#### M27-003 · Balans va tranzaksiyalar tarixi
- `payments.getStarsStatus` — joriy hisob (yoki bot/kanal) balansini beradi va
  **oxirgi 5 ta** tranzaksiyani qaytaradi. [E2|SRC-071]
- `payments.getStarsTransactions` — **toʻliq** tarix (filtr va sahifalash bilan). [E2|SRC-071]
- `payments.getStarsTransactionsByID` — aniq tranzaksiya yoki **qaytarim** haqida
  ma’lumot. [E2|SRC-071]
- Balans oʻzgarsa server **`updateStarsBalance`** yangilanishini yuboradi. [E2|SRC-071]

**Rasmiy manbalar:** SRC-071

---

#### M27-004 · Daromad statistikasi va **USD kursi**
Bot egalari va (`can_view_stars_revenue` flagi boʻlsa) kanal adminlari daromad
statistikasini olishi mumkin: `revenue_graph` (grafik), `status` (joriy balans,
**yechib olinadigan** balans, umumiy daromad) va **`usd_rate`** — Starsning joriy
USD kursi. [E2|SRC-071]

Balans oʻzgarganda `updateStarsRevenueStatus` keladi. [E2|SRC-071]

**Reklama daromadi** esa **nanogram** larda hisoblanadi (`ton` flagi bilan) —
`can_view_revenue` flagi boʻlsa. [E2|SRC-071]

**Rasmiy manbalar:** SRC-071 · **Bogʻliq:** M46 (statistika), M29 (TON), M30 (reklama)

---

#### M27-005 · Stars sotib olish va **sovgʻa qilish**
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

#### M27-006 · **Star rating** — profildagi daraja va uni **tushiradigan** harakatlar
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

#### M27-007 · Toʻlovning olti bosqichi (MTProto oqimi)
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

#### M27-008 · Stars bilan toʻlash: forma **10 daqiqa**, balans yetmasa xato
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

#### M27-009 · Karta ma’lumotlari **Telegram serverlarida saqlanmaydi**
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

#### M27-010 · Hisob-fakturada **shaxsiy ma’lumot** soʻralishi mumkin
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

#### M27-011 · Bot **10 soniya** ichida javob berishi kerak
Foydalanuvchi «toʻlash» tugmasini bosganda botga `updateBotPrecheckoutQuery` keladi
va bot **10 soniya ichida** `messages.setBotPrecheckoutResults` bilan javob berishi
kerak — aks holda **tranzaksiya bekor qilinadi**. [E2|SRC-072 · LIM-078]

Bot rad etsa, sababni **odam oʻqiydigan** shaklda yozishi tavsiya etiladi va Telegram
uni foydalanuvchiga koʻrsatadi. [E2|SRC-072]

**Limitlar:** LIM-078 · **Rasmiy manbalar:** SRC-072 · **Bogʻliq:** M07, M42

---

#### M27-012 · Daromadni yechib olish: 2SV, Fragment va **TON hamyoni**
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

#### M27-013 · **Sotib olish kursi ≠ yechib olish kursi**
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

#### M27-014 · Reklama uchun Stars — **30% chegirma**
Kanal/bot egalari **oʻzlariga tegishli** kanal va botlar uchun Telegram reklama
platformasida reklama joylashi va buni balansdagi Stars bilan **maxsus kurs —
30% chegirma** bilan toʻlashi mumkin. [E2|SRC-071 · LIM-080]

Oqim: `Balance` yoki `Monetization` boʻlimida **«Buy Ads»** → mijoz
`payments.getStarsRevenueAdsAccountUrl` ni chaqiradi → qaytgan havolada reklama
joylanadi. Bunday tranzaksiyalar **`starsTransactionPeerAds`** turida boʻladi. [E2|SRC-071]

**Limitlar:** LIM-080 · **Rasmiy manbalar:** SRC-071 · **Bogʻliq:** **M30** (reklama)

---

#### M27-015 · **Pullik media** — kanalda rasm va videoni «qulflash»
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

#### M27-016 · **Pullik xabarlar**: kim toʻlamaydi va **85%** qoidasi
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

#### M27-017 · **Star obunalari**: faqat **30 kunlik** davr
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

#### M27-018 · Qaytarimlar: **kim** qaytara oladi
**Stars toʻlovlarini** faqat **ularni olgan** foydalanuvchi yoki bot qaytarishi
mumkin: `payments.refundStarsCharge` (toʻlovchi `user_id` va kelgan toʻlovdagi
`provider_charge_id`). Natijada **`messageActionPaymentRefunded`** xizmat xabari
chiqadi. [E2|SRC-072]

ToS buni foydalanuvchi tilida tasdiqlaydi: bot yoki mini ilova xaridni
**e’lon qilganidek** yetkazmasa, **uchinchi tomon ishlab chiquvchisi** Starsni
**jarimasiz** qaytarishi mumkin. [E2|SRC-076]

**Limitlar:** — · **Rasmiy manbalar:** SRC-072, SRC-076 · **Bogʻliq:** M07, M24

---

#### M27-019 · ToS: **barcha xaridlar qaytarilmaydi** va hisob oʻchirilsa balans **yoʻqoladi**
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

#### M27-020 · ToS: Telegram Starsni **ushlab qolishi yoki yechib olishi** mumkin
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

#### M27-021 · Stars qaysi mijozlarda ishlaydi
ToS ochiq yozadi: Stars balansiga kirish va uni sarflash integratsiyalari
**asosiy** Telegram mijozlarida (masalan rasmiy iOS va Android ilovalari) mavjud;
Telegram yoki **uchinchi tomon** tomonidan yaratilgan ba’zi ilovalar bu xizmatlarni
ishga tushgandan keyin **darhol** yoki **umuman** qoʻllab-quvvatlamasligi
mumkin. [E2|SRC-076]

**Amaliy xulosa:** rasmiy boʻlmagan mijozda Stars funksiyasining yoʻqligi —
**kutilgan** holat (M20, M48).

**Rasmiy manbalar:** SRC-076 · **Bogʻliq:** M20, M48, M19

---

#### M27-022 · Biznes hisobidan **biznes botiga** Stars oʻtkazish
`inputInvoiceBusinessBotTransferStars` biznes botga ulangan foydalanuvchi hisobining
balansidan **bot balansiga** Stars oʻtkazadi. Barcha chaqiriqlar **biznes ulanishi**
orqali bajariladi. [E2|SRC-071]

**Rasmiy manbalar:** SRC-071 · **Bogʻliq:** M11 (Business), M07

---

#### M27-023 · **Nanogram**: TON API da qanday hisoblanadi
API ning ba’zi joylarida Stars oʻrniga **Gram** ishlatilishi mumkin: bunda
`starsAmount` oʻrniga **`starsTonAmount`** keladi va miqdor kriptovalyutaning **eng
kichik birligida** — **nanogramda** (Gramning **1/1 000 000 000** qismi)
beriladi. [E2|SRC-071 · LIM-079]

TON sovgʻa qilinganda **`messageActionGiftTon`** keladi va mijoz miqdorga qarab
**uch** xil stikerdan birini koʻrsatadi (10, 50 milliard nanogram chegaralari bilan). [E2|SRC-071]

**Limitlar:** LIM-079 · **Rasmiy manbalar:** SRC-071 · **Bogʻliq:** **M29** (TON)

---

#### M27-024 · Boshqa modullarga tegishli Stars funksiyalari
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

#### M27-025 · Manfiy natija: ikkita mavjud boʻlmagan sahifa
| Sinab koʻrilgan | Natija | Haqiqiy manba |
|---|---|---|
| `core.telegram.org/api/invoices` | HTTP 200, sarlavha «Page not found» | `api/payments` (SRC-072) |
| `core.telegram.org/api/stars-transactions` | HTTP 200, sarlavha «Page not found» | `api/stars` (SRC-071) |

Ikkisi ham registrda **DO NOT CITE** bilan saqlanadi. [E2|SRC-077, SRC-078]

**Rasmiy manbalar:** SRC-077, SRC-078 · **Bogʻliq:** M26-027, M49

---

### Qoplama (section 15)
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


### [practical_examples.md]

## M27 — amaliy mashqlar

> **H13 — bu boʻlimning asosiy qoidasi.** Bu modulda **pul sarflaydigan mashq
> yoʻq**. Barcha mashqlar **T0** (faqat qarash) yoki hujjat bilan ishlash.
> Toʻlov oynasi ochilsa — **bekor qilinadi**.
>
> **Men bajarmaydigan amallar (T3):** Stars sotib olish, toʻldirish, sovgʻa qilish,
> obuna ochish, pul yechish, hamyon ulash, reklama toʻlovi. Siz ularni xohlasangiz
> **oʻzingiz** qilasiz — men faqat hujjatni koʻrsataman.

---

### Boshlangʻich — «Menda Stars bormi?» (faqat qarash)

**Maqsad:** mintaqaviy cheklov sizga tegadimi yoki yoʻqligini bilish (M27-002).

1. Telegram sozlamalarini oching va **Stars** (yoki «My Stars») boʻlimini **izlang**. · **T0**
2. Boʻlim **koʻrinmasa** — bu nosozlik **emas**: hujjatga koʻra mijoz
   `stars_purchase_blocked` boʻlsa Stars qoʻllab-quvvatlashini **oʻchiradi**. [E2|SRC-071]
3. Desktopda koʻrinmasa, rasmiy mobil ilovada tekshirib koʻring — ToS Stars
   integratsiyasi **asosiy** mijozlarda borligini yozadi. [E2|SRC-076]

**Kutilgan natija:** «yoʻq» ham **javob** — va u hujjat bilan tushuntiriladi.
**Qaytarish:** hech narsa oʻzgarmaydi.

---

### Boshlangʻich — «Yakuniylik qoidasini oʻqib chiqish»

**Maqsad:** eng qimmat xatoni oldini olish.

1. `features.md` dagi **M27-019** va **M27-020** kartalarini oʻqing.
2. Uchta jumlani oʻzingiz uchun yozib qoʻying: xaridlar **yakuniy** · hisob oʻchirilsa
   balans **yoʻqoladi** · Telegram Starsni **ushlab qolishi** mumkin. [E2|SRC-076]
3. Oʻzingizga qoida belgilang: **bir martada qancha** Stars sotib olaman?

**Kutilgan natija:** «ehtimol kerak boʻladi» degan xarid odati yoʻqoladi.

---

### Oʻrta — «Pullik xabar: kim toʻlamaydi?» (jadval mashqi)

**Maqsad:** M27-016 dagi istisnolarni yoddan bilish — bu sozlamani **yoqishdan
oldin** kerak.

1. Qogʻozga ikki ustun chizing: **toʻlaydi** / **toʻlamaydi**.
2. Quyidagilarni joylashtiring: kontaktim · men birinchi yozgan odam · butunlay
   notanish odam · superguruh admini · maxfiylik roʻyxatiga qoʻshgan odam.
3. Javobni M27-016 bilan solishtiring. [E2|SRC-074]
4. Keyin savolga javob bering: pullik xabarni yoqish uchun **nima** kerak?
   (javob: `stars_paid_messages_available` **va Premium**) [E2|SRC-074]

**Kutilgan natija:** sozlamani yoqqanda **kim yoza olmay qolishini** oldindan
bilasiz — bu eng koʻp uchraydigan afsuslanish sababi.

---

### Oʻrta — «85% ni ikki manbadan tekshirish» (dalil mashqi)

**Maqsad:** loyihaning asosiy usulini (ikki manbani solishtirish) oʻzingiz bajarish.

1. `api/paid-messages` sahifasini oching va **formulani** toping:
   `stars_paid_message_commission_permille / 1000`. [E2|SRC-074]
2. `telegram.org/tos/stars` ning **6.5** boʻlimini oching va **aniq sonni** toping. [E2|SRC-076]
3. Ikkisini solishtiring: API **formulani**, ToS **sonni** beradi — natija **85%**.
4. Savol: komissiya necha foiz? (javob: **15%**)

**Kutilgan natija:** bitta fakt **ikki** manbada tasdiqlanadi — bu loyihadagi
eng ishonchli dalil shakli (LIM-076).

---

### Oʻrta — «Kurs farqini topish» (hujjat mashqi)

**Maqsad:** M27-013 ni oʻzingiz tasdiqlash.

1. `api/stars` sahifasida **`stars_usd_sell_rate_x1000`** ni toping.
2. Xuddi shu sahifada **`stars_usd_withdraw_rate_x1000`** ni toping.
3. Savol: nega **ikki** alohida parametr bor?

**Javob:** sotib olish narxi va yechib olish qiymati **bir xil emas**. [E2|SRC-071]
**Xulosa:** «Stars sotib olib, keyin yechib olaman» — teng ayirboshlash emas.
**Diqqat:** aniq sonlar serverda va `NOT VERIFIED` (LIM-086, LIM-087).

---

### Ilgʻor — «Obuna davrini tekshirish»

**Maqsad:** LIM-075 ni hujjatdan tasdiqlash.

1. `api/subscriptions` sahifasini oching.
2. `period` uchun **ruxsat etilgan** qiymatni toping.
3. Hisoblab koʻring: `30*24*60*60` = ?

**Javob:** **2 592 000** soniya, ya’ni **30 kun** — va hujjatga koʻra bu **yagona**
ruxsat etilgan davr. [E2|SRC-075]
**Amaliy ma’nosi:** «haftalik» yoki «yillik» kanal obunasi — hozircha **yoʻq**.

---

### Ilgʻor — «Pul yechish shartlari roʻyxati» (tayyorgarlik mashqi)

**Maqsad:** kanal yoki bot egasi boʻlsangiz, shartlarni **oldindan** bilish.

1. M27-012 dagi toʻrt shartni roʻyxat qilib yozing: **egasi** boʻlish ·
   balans **minimumdan** katta · `withdrawal_enabled` flagi · **2SV** yoqilgan. [E2|SRC-071]
2. Oxirgi shartni **bugun** bajaring: 2SV ni yoqing (M02). · **T2**, **siz** qilasiz
3. Eslatma: yechish **Fragment** sahifasida **TON hamyon manzilini** kiritishni
   talab qiladi. [E2|SRC-071]

> **Men bu amalni bajarmayman** (T3, H13). 2SV parolini ham **soʻramayman** (H1).

**Kutilgan natija:** daromad paydo boʻlganda **kutish** emas, tayyor boʻlish.

---

### Ilgʻor — «Toʻlov xatolarini tanib olish»

**Maqsad:** M27-008 va M27-011 dagi xatolarni **kelib chiqishi** bilan bilish.

Jadvalni toʻldiring (javoblar `guide.md` da):

| Belgi | Sabab | Nima qilinadi |
|---|---|---|
| «Forma eskirdi» | ? | ? |
| «Balans yetarli emas» | ? | ? |
| Bot javob bermadi, toʻlov bekor boʻldi | ? | ? |
| Tugmani ikki marta bosdim | ? | ? |

**Oxirgi qatorning javobi muhim:** bir xil `form_id` bilan ikkinchi marta
yuborilganda tranzaksiya **takrorlanmaydi**. [E2|SRC-072]


### [quiz.md]

## M27 — test (12 savol)

1. Shaxsiy balansdagi Starsni yechib olish mumkinmi? Kanal balansidan-chi?
2. `stars_purchase_blocked` nima qiladi va u foydalanuvchi uchun nimani bildiradi?
3. ToS ga koʻra Stars xaridlari qaytariladimi?
4. Hisobni oʻchirsangiz Stars balansi nima boʻladi?
5. Pullik xabar yuborganda qabul qiluvchi necha foiz oladi?
6. Pullik xabar sozlamasini yoqish uchun nima kerak?
7. Pullik xabar uchun **kim** toʻlamaydi? Kamida toʻrttasini aytib bering.
8. Kanal obunasi uchun qanday davrlar ruxsat etilgan?
9. Stars toʻlov formasi qancha vaqt amal qiladi va muddati oʻtsa qanday xato chiqadi?
10. Bot pre-checkout soʻroviga qancha vaqt ichida javob berishi kerak?
11. Toʻliq karta ma’lumoti qayerda saqlanadi?
12. Star rating ni nima **tushiradi**?

---

### Javoblar kaliti

1. **Shaxsiy** balansdan — **yoʻq**: ToS Starsni sotish, yechib olish yoki
   oʻtkazishni **taqiqlaydi**. **Kanal/bot** balansidan — **ha**, lekin faqat
   **egasi**, 2SV paroli bilan, Fragment orqali **TON hamyoniga**.
   [M27-001, M27-012 · SRC-076, SRC-071]
2. Bu konfiguratsiya qiymati `true` boʻlsa, mijoz Stars qoʻllab-quvvatlashini
   **oʻchirishi kerak** — **mintaqaviy cheklov**. Foydalanuvchi uchun bu «Stars
   boʻlimi yoʻq» degani va bu **nosozlik emas**. [M27-002 · SRC-071]
3. **Yoʻq.** Barcha sotuvlar **yakuniy**; Telegram keraksiz yoki **tasodifiy**
   xaridlar uchun qaytarim bermaydi. Faqat bot/mini ilova **oʻzi** yetkazmagan
   xaridni qaytarishi mumkin. [M27-019, M27-018 · SRC-076]
4. Balans **yoʻqolgan** (forfeit) hisoblanadi. [M27-019 · SRC-076]
5. **85%**. ToS 6.5 aniq sonni beradi; API esa shu qiymatni
   `stars_paid_message_commission_permille / 1000` formulasi bilan ifodalaydi.
   Ya’ni komissiya **15%**. [M27-016 · LIM-076]
6. Shaxsiy chatlar uchun: `stars_paid_messages_available` `true` boʻlishi **va**
   foydalanuvchida **Premium** obunasi boʻlishi. [M27-016 · SRC-074]
7. Kontaktlar · siz **birinchi yozgan** odamlar · maxfiylik roʻyxatida **istisno**
   qilinganlar · chatdagi xabaringiz orqali bogʻlanganlar · superguruhda
   **adminlar**. [M27-016 · SRC-074]
8. **Faqat bittasi:** `30*24*60*60` = **2 592 000 soniya** (30 kun). Boshqa davr
   hozircha ruxsat etilmagan. [M27-017 · LIM-075]
9. **10 daqiqa**; keyin **`400 FORM_EXPIRED`** qaytadi va forma **qaytadan**
   yasalishi kerak. [M27-008 · LIM-077]
10. **10 soniya** ichida; aks holda tranzaksiya **bekor qilinadi**.
    [M27-011 · LIM-078]
11. **Telegram serverlarida saqlanmaydi.** Faqat provayder bergan `id` va
    senzuralangan sarlavha boʻladi; foydalanuvchi toʻliq ma’lumotni **olib ham
    boʻlmaydi**. Saqlangan usuldan foydalanish **2SV** talab qiladi.
    [M27-009 · SRC-072]
12. Xaridlarni **qaytarib olish** (refund) va **sovgʻalarni Starsga aylantirish**.
    `level` va `rating` **manfiy** ham boʻlishi mumkin. [M27-006 · SRC-071]


### [references.md]

## M27 — Rasmiy manbalar (References)

> Tier A. Registrda: `ASSETS/sources.csv`. Imlo: prompt section 10 (oʻ/gʻ).
> **H13 qaydi:** barcha ma’lumot **hujjatdan** olingan — hech qanday toʻlov
> bajarilmagan va hech qanday tranzaksiya kuzatilmagan.

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-071 | https://core.telegram.org/api/stars | Stars nima, `stars_purchase_blocked` (mintaqaviy cheklov), balans va tranzaksiyalar, daromad statistikasi va `usd_rate`, sotib olish va sovgʻa, **Star rating** (va nima uni tushiradi), pul yechish (2SV → Fragment → TON hamyoni), reklama uchun **30% chegirma**, biznes botga oʻtkazish, **nanogram** | Oʻqildi 2026-11-26 (HTTP 200, «Telegram Stars») |
| SRC-072 | https://core.telegram.org/api/payments | Toʻlovning olti bosqichi, Stars formasining **10 daqiqalik** amal muddati, `BALANCE_TOO_LOW`, idempotentlik, **karta ma’lumoti saqlanmasligi**, saqlangan karta uchun **2SV** sharti, hisob-fakturada soʻraladigan shaxsiy ma’lumot va `*_to_provider` flaglari, pre-checkout **10 soniya**, `refundStarsCharge` | Oʻqildi 2026-11-26 (HTTP 200, «Payments API») |
| SRC-073 | https://core.telegram.org/api/paid-media | Kanalda pullik rasm/video, `paid_media_allowed`, narx chegarasi, preview ↔ sotib olingan media, `updateMessageExtendedMedia` va boshqa yangilanishlarning **chiqmasligi** | Oʻqildi 2026-11-26 (HTTP 200, «Paid media») |
| SRC-074 | https://core.telegram.org/api/paid-messages | Pullik xabar narxining ikki joyda belgilanishi, **Premium sharti**, toʻlamaydiganlar roʻyxati, komissiyaning **permille** formulasi, `refund_charged`, `messageActionPaidMessagesPrice` | Oʻqildi 2026-11-26 (HTTP 200, «Paid messages») |
| SRC-075 | https://core.telegram.org/api/subscriptions | Pullik taklif havolalari, **yagona 30 kunlik davr**, oldindan yasalgan forma, avtomatik qoʻshilish va yangilanish, `can_refulfill_subscription` | Oʻqildi 2026-11-26 (HTTP 200, «Star subscriptions») |
| SRC-076 | https://telegram.org/tos/stars | **Barcha sotuvlar yakuniy**, hisob oʻchirilganda balansning **yoʻqolishi**, shaxsiy balansdan yechib olish **taqiqi**, pullik xabarda **85%**, Telegramning Starsni **ushlab qolish/yechib olish** huquqi, chargeback va ma’lumot ulashish, Stars qaysi mijozlarda ishlashi, mahalliy soliqlar | Oʻqildi 2026-11-26 (HTTP 200, «Terms of Service for Telegram Stars») |

### Manfiy natija — soft-404 (DO NOT CITE)

| ID | URL | Nega |
|---|---|---|
| SRC-077 | https://core.telegram.org/api/invoices | HTTP **200**, sarlavha «Page not found»; hisob-faktura `api/payments` ichida (SRC-072) |
| SRC-078 | https://core.telegram.org/api/stars-transactions | HTTP **200**, sarlavha «Page not found»; tranzaksiyalar `api/stars` ichida (SRC-071) |

**Tekshirilgan, lekin boshqa modulga tegishli:** `core.telegram.org/bots/payments`
(«Bot Payments API», HTTP 200) — **M07** uchun; bu modulda **oʻqilmadi**, shuning
uchun unga havola berilmaydi.

### Ikki manbadan tasdiqlangan fakt (eng ishonchli shakl)
**Pullik xabar komissiyasi.** API formulani beradi
(`stars_paid_message_commission_permille / 1000`), ToS esa **aniq sonni**: qabul
qiluvchi **85%** oladi. Ikkisi bir-birini tasdiqlaydi → LIM-076. [SRC-074, SRC-076]

### NOT VERIFIED (ataylab)
- **Yettita server sozlamasi:** `stars_paid_message_amount_max`,
  `stars_paid_post_amount_max`, `stars_subscription_amount_max`,
  `stars_revenue_withdrawal_min`, `stars_revenue_withdrawal_max`,
  `stars_usd_sell_rate_x1000`, `stars_usd_withdraw_rate_x1000`
  (LIM-081 … LIM-087).
- **Starsning aniq narxi** va **yechib olish kursi** — ikkisi ham yuqoridagi
  parametrlarda; hujjat **sonlarni bermaydi**.
- **Komissiya darajalari** pullik media va obunalar uchun: `api/paid-media`
  «Telegramdan **deyarli 0** komissiya» deb yozadi, lekin **aniq son bermaydi**.
- **E1 yoʻq va bu ataylab:** har qanday kuzatuv toʻlov oqimini ochishni talab qiladi,
  bu esa **H13** boʻyicha taqiqlangan. Stars boʻlimining **mavjudligini** tekshirish
  mashq sifatida foydalanuvchiga qoldirildi (M27 mashqlari).



---

## 28_GIFTS_COLLECTIBLES — M28 — GIFTS & COLLECTIBLES (darslik)

### [guide.md]

## M28 — GIFTS & COLLECTIBLES (darslik)

**Tekshirilgan:** rasmiy hujjatlar va ikki ToS 2026-11-26
**Kartalar:** `features.md` (M28-001 … M28-020) · **Limitlar:** LIM-088 … LIM-097

> **H13.** Hech qanday sovgʻa sotib olinmadi, aylantirilmadi, oʻtkazilmadi,
> auksionda qatnashilmadi, TON ga chiqarilmadi. **H1:** TON ga chiqarish 2SV
> parolini talab qiladi — men uni soʻramayman.

---

### Boshlangʻich: sovgʻaning **uch** yoʻli

Sovgʻa olgandan keyin uchta yoʻl bor va ular **qaytarilmaydi**:

| Yoʻl | Natija | Karta |
|---|---|---|
| **Profilda qoldirish** | sovgʻa koʻrinadi, mahkamlanishi mumkin | M28-005 |
| **Starsga aylantirish** | sovgʻa **butunlay yoʻq qilinadi** | M28-004 |
| **Kolleksiyaga koʻtarish** | sovgʻa noyob buyumga aylanadi (atributlar **tasodifiy**) | M28-006 |

**Eng muhim ogohlantirish:** aylantirishda olinadigan Stars sovgʻaning **sotib olish
narxidan kam** boʻladi — hujjat buni ochiq yozadi. [E2|SRC-079] Va bu amal
**Star rating** ni ham **tushiradi** (M27-006). [E2|SRC-071]

Qoʻshimcha shartlar: aylantirish **vaqt oynasi** bilan cheklangan
(`stargifts_convert_period_max`, LIM-091) va **auksiondan** olingan sovgʻalar
**umuman** aylantirilmaydi. [E2|SRC-079]

### Boshlangʻich: sovgʻa yuborishda nimaga e’tibor berish

1. **`hide_name` anonimlik emas.** Ismingiz **profilda** yashiriladi, lekin **qabul
   qiluvchi** kim yuborganini **koʻradi**. [E2|SRC-079]
2. **Sovgʻani rad etish mumkin.** Foydalanuvchi ayrim sovgʻa turlarini qabul
   qilmasligini belgilab qoʻyishi mumkin va bu **koʻrinadi**. [E2|SRC-079]
3. **Koʻtarishni oldindan toʻlash** (`include_upgrade`) — qabul qiluvchi hech narsa
   toʻlamasdan kolleksiyaga koʻtara oladi. [E2|SRC-079]
4. **Sotib olishga toʻsqinlik** toʻrt sababdan boʻladi: tugagan · **sizning**
   chegarangiz tugagan · vaqt kelmagan (`locked_until_date`) · **Premium** talab
   qiladi. [E2|SRC-079]

### Oʻrta: kolleksiya sovgʻalari **iqtisodiyoti**

Bu modulning eng murakkab qismi — pul bir necha joyda **ushlanadi**:

| Amal | Qiymat qayerdan | Komissiya |
|---|---|---|
| Sotib olish | `starGift.stars` | — |
| Koʻtarish | `upgrade_stars` | — |
| **Aylantirish** | `convert_stars` (**narxdan kam**) | yashirin zarar |
| **Sotish** (bozor) | `resell_stars` | `*_resale_commission_permille`/1000 |
| **Taklifni qabul qilish** | taklif narxi | shu komissiya |
| **Oʻtkazish** | `transfer_stars` (yoki bepul) | — |

[E2|SRC-079] Komissiya **Stars** va **TON** uchun **alohida** parametrlar bilan
belgilanadi (LIM-096, LIM-097).

**Vaqt eshiklari (date gates)** — kam ma’lum, lekin amalda koʻp uchraydi: [E2|SRC-079]
- `can_resell_at` — qachondan sotish mumkin;
- `can_craft_at` — qachondan crafting mumkin;
- `can_export_at` — qachondan TON ga chiqarish mumkin.

Ya’ni yangi olingan kolleksiya sovgʻasi bilan **darhol** hamma narsa qilib
boʻlmaydi.

### Oʻrta: **crafting** — ehtimollik bilan ishlaydigan amal

Bir xil turdagi **1–4** kolleksiya sovgʻasi birlashtirilib yangisi yasaladi
(LIM-088). Lekin natija **kafolatlanmagan**: har bir sovgʻaning
`craft_chance_permille` ulushi bor va ular **yigʻiladi**; interfeysda bu **foiz**
sifatida koʻrsatiladi. [E2|SRC-079]

**Amaliy xulosa:** crafting — sovgʻalarni **sarflab**, natija chiqmasligi mumkin
boʻlgan amal. Shuning uchun uni «kafolatlangan yangilash» deb tushunmaslik kerak.

### Oʻrta: auksionlar va **himoyalangan taklif**

- **Auksion** — yangi kolleksiya sovgʻalari **adolatli** taqsimlanishi uchun;
  foydalanuvchilar bir necha bosqichda Stars bilan taklif beradi. [E2|SRC-079]
- **Taklif (offer)** — boshqa odamning sovgʻasini Stars yoki TON da sotib olishni
  taklif qilish. Hujjat buni **Telegram tomonidan himoyalangan** deb ataydi va u
  ikki tomonni **firibgarlikdan** saqlaydi. [E2|SRC-079]

**Xavfsizlik xulosasi:** sovgʻani chatda **qoʻlda** savdo qilish — himoyadan
tashqari yoʻl. Firibgarlik sxemalari aynan shu yerda ishlaydi (M45).

### Ilgʻor: TON bilan ikki xil bogʻlanish

Kolleksiya sovgʻasi TON blokcheyni bilan **ikki** xil bogʻlanadi: [E2|SRC-079]

1. **Chiqarish (export):** sovgʻa **NFT** ga aylanadi; 2SV paroli kerak;
   `can_export_at` sanasidan keyin; Fragment sahifasida import qilinadi (M28-013).
2. **Hosted:** sovgʻa TON da **qoladi**, lekin Telegram profiliga **bogʻlanadi** —
   `host_id` koʻrsatuvchi profil, `owner_address` haqiqiy ega. Host uni koʻrsatishi,
   toʻplamga qoʻshishi, emoji status qilishi mumkin; **oʻtkazish va sotish esa
   egada qoladi** (M28-014).

Fragment **username** va **telefon raqami** kolleksiyalari ham TON bilan
himoyalangan (M28-016). [E2|SRC-080]

### Ilgʻor: huquqiy qatlam — eng muhim uch jumla

Kontent ijodkorlari ToS si (SRC-081) uchta faktni beradi va ular barcha
sovgʻa-daromad hisoblarini oʻzgartiradi: [E2|SRC-081]

1. **Kutish muddati:** Gram mukofotlari **2 kun**, Star mukofotlari **21 kun**
   keyin yechiladi (LIM-089, LIM-090).
2. **Balans sizning pulingiz emas:** koʻrsatilgan miqdor **indikativ**; Telegram
   **moliya tashkiloti yoki saqlovchi emas**. Yechilmagan mukofotlarga **tugash
   sanasi** qoʻyilishi mumkin.
3. **Kurs kafolatlanmagan:** Telegram Starsga beradigan pul qiymatini **oʻz
   xohishiga koʻra** belgilaydi va u sotib olish narxiga **bogʻliq emas**.

Uchinchi jumla M27-013 ni (sotib olish kursi ≠ yechib olish kursi) **huquqiy
tomondan** tasdiqlaydi — endi fakt **ikki** manbada (VR-043).

### Nima bu modulda YOʻQ

- **Bajarilgan amallar** (H13): sotib olish, aylantirish, crafting, auksion, sotish,
  oʻtkazish, TON ga chiqarish — hech biri qilinmadi.
- **TON va hamyonlar** → **M29** · **Stars va toʻlov oqimi** → **M27** ·
  **giveaway** → **M31** · **emoji status** → **M01** · **mavzu va palitra** →
  **M16** · **reklama** → **M30**.
- **Narx va komissiya sonlari:** server konfiguratsiyasida va `NOT VERIFIED`
  (LIM-091 … LIM-097).


### [features.md]

## M28 — GIFTS & COLLECTIBLES · funksiya kartalari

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

#### M28-001 · Sovgʻa nima va u bilan **nima qilish mumkin**
Foydalanuvchilar doʻstlariga sovgʻa yuboradi; qabul qiluvchi uni **profilida
koʻrsatishi** yoki **Telegram Starsga aylantirishi** mumkin. [E2|SRC-079]

Ya’ni sovgʻaning **uch** yoʻli bor: profilda qolish · Starsga aylanish (M28-004) ·
**kolleksiya sovgʻasiga** koʻtarilish (M28-006).

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M27 (Stars), M01 (profil)

---

#### M28-002 · Sovgʻa tugmasi va **sovgʻani rad etish** sozlamasi
- Shaxsiy chatda sovgʻa tugmasi **ikki** tomonning ham `display_gifts_button`
  flagi oʻrnatilgan boʻlsa koʻrinadi; sozlama `globalPrivacySettings` da
  oʻzgartiriladi. [E2|SRC-079]
- Sozlamalardagi **«Send a Gift»** orqali sovgʻa interfeysi **har doim** ochiladi. [E2|SRC-079]
- Foydalanuvchi **ayrim sovgʻa turlarini qabul qilishni rad etishi** mumkin
  (`disallowed_gifts`) va bu boshqa foydalanuvchilarga **koʻrinadi**. [E2|SRC-079]

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M02 (maxfiylik)

---

#### M28-003 · Sovgʻa yuborish: parametrlar va **toʻrt chegara**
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

#### M28-004 · Sovgʻani Starsga aylantirish: **sovgʻa butunlay yoʻq qilinadi**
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

#### M28-005 · Olingan sovgʻalarni boshqarish: mahkamlash va **toʻplamlar**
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

#### M28-006 · Kolleksiya sovgʻasiga koʻtarish — atributlar **tasodifiy**
Olingan sovgʻa `can_upgrade` flagi boʻlsa **kolleksiya sovgʻasiga** koʻtariladi. [E2|SRC-079]

`payments.getStarGiftUpgradePreview` koʻtarishdan **oldin** narxni va **mumkin
boʻlgan** atributlarni koʻrsatadi — lekin hujjat aniq yozadi: atributlar
**tasodifiy tanlanadi** (chosen randomly). [E2|SRC-079]

Atribut turlari: **model**, **naqsh** (pattern) va **fon** (backdrop). [E2|SRC-079]

**Amaliy xulosa:** koʻtarish — **lotereya**: qanday atribut chiqishini oldindan
tanlab olib boʻlmaydi.

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M14 (atribut emojilari), M27

---

#### M28-007 · Koʻtarishni **yuboruvchi** oldindan toʻlashi mumkin
Sovgʻa yuborganda `include_upgrade` flagi bilan `upgrade_stars` oldindan toʻlanadi —
shunda qabul qiluvchi sovgʻani kolleksiya sovgʻasiga **hech narsa toʻlamasdan**
aylantira oladi. Bu flag faqat `upgrade_stars` mavjud boʻlsa qoʻyiladi. [E2|SRC-079]

**Rasmiy manbalar:** SRC-079

---

#### M28-008 · **Crafting** — 1 dan 4 sovgʻani birlashtirish (ehtimollik bilan)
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

#### M28-009 · Kolleksiya sovgʻasini **sotish** (bozor)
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

#### M28-010 · **Auksionlar** — yangi sovgʻalar shunday tarqatiladi
Hujjat sababni ochiq aytadi: kolleksiya sovgʻalarining **adolatli taqsimlanishini**
ta’minlash uchun **yangi chiqarilishlar auksion** asosida boʻladi — foydalanuvchilar
**bir necha bosqichda** Stars bilan **taklif** (bid) beradi. [E2|SRC-079]

Ikki muhim oqibat: [E2|SRC-079]
- `auction` flagi boʻlgan sovgʻa **oddiy** sotib olish oqimi bilan **olinmaydi**;
- auksionda olingan sovgʻa **Starsga qaytarib aylantirilmaydi** (M28-004).

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M27

---

#### M28-011 · **Sotib olish taklifi** (offer) — Stars yoki TON da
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

#### M28-012 · Kolleksiya sovgʻasini **oʻtkazish**
Kolleksiya sovgʻasi boshqa foydalanuvchiga oʻtkaziladi: [E2|SRC-079]
- `transfer_stars` koʻrsatilgan boʻlsa — shuncha Stars toʻlanadi
  (`inputInvoiceStarGiftTransfer`);
- koʻrsatilmagan boʻlsa — **bepul** (`payments.transferStarGift`).

**Rasmiy manbalar:** SRC-079

---

#### M28-013 · **TON ga chiqarish**: sovgʻa NFT ga aylanadi
`payments.getStarGiftWithdrawalUrl` kolleksiya sovgʻasini **TON blokcheynidagi
NFT** ga aylantiradi. Ikki shart: [E2|SRC-079]

- metod **2SV parolini** talab qiladi;
- `can_export_at` flagi boʻlsa, chiqarish **faqat shu sanadan** boshlab mumkin.

Metod **Fragment** sahifasiga havola qaytaradi — NFT shu yerda import qilinadi. [E2|SRC-079]

> **H13 va H1:** men bu amalni bajarmayman va 2SV parolini soʻramayman.

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** **M29** (TON), M02

---

#### M28-014 · **Hosted** sovgʻalar: egalik TON da, koʻrinishi Telegramda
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

#### M28-015 · Kolleksiya sovgʻasi — emoji status, palitra va chat mavzusi
Oʻzining yoki hosted kolleksiya sovgʻasi **emoji status** sifatida qoʻyilishi mumkin
(bu profil fonini va naqshini ham oʻzgartiradi), shuningdek **xabar palitrasi va
naqshi** hamda **chat mavzusi** sifatida ishlatiladi. [E2|SRC-079]

Toʻliq oqimlar uy modullarida: emoji status → **M01**, mavzular va palitra → **M16**.

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M01, M16

---

#### M28-016 · **Fragment kolleksiyalari**: username lar TON bilan himoyalangan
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

#### M28-017 · Ijodkor mukofotlari: **2 kun** va **21 kun** kutish
Kontent ijodkorlari ToS si aniq sonlarni beradi: [E2|SRC-081]

| Balans | Yechib olish uchun kutish |
|---|---|
| **Gram** (TON) mukofotlari | **2 kun** (LIM-089) |
| **Star** mukofotlari | **21 kun** (LIM-090) |

Ya’ni sovgʻalardan va boshqa manbalardan tushgan Stars **darhol** yechilmaydi.

**Limitlar:** LIM-089, LIM-090 · **Rasmiy manbalar:** SRC-081 · **Bogʻliq:** M27, M30

---

#### M28-018 · Ijodkor ToS si: balans **sizning pulingiz emas**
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

#### M28-019 · ToS M27-013 ni **huquqiy tomondan** tasdiqlaydi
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

#### M28-020 · Manfiy natija: **toʻrt** soft-404 va **bitta yoʻnaltirish tuzogʻi**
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

### Qoplama (section 15)
Gifts → M28-001 … M28-003 · Gift privacy → M28-002 · Converting to Stars → M28-004 ·
Managing received gifts → M28-005 · Collectible upgrade → M28-006, M28-007 ·
Crafting → M28-008 · Marketplace / Resale → M28-009 · Auctions → M28-010 ·
Purchase offers → M28-011 · Transfer → M28-012 · NFT export → M28-013 →M29 ·
Hosted gifts → M28-014 · Gift as emoji status / theme → M28-015 →M01/M16 ·
Collectible usernames & numbers → M28-016 →M01 · Creator rewards → M28-017, M28-018 ·
Rates & risks → M28-019 →M27 · Source verification → M28-020.


### [practical_examples.md]

## M28 — amaliy mashqlar

> **H13.** Bu modulda **pul sarflaydigan mashq yoʻq**. Sovgʻa sotib olish,
> aylantirish, crafting, auksion, sotish, oʻtkazish va TON ga chiqarish —
> **men bajarmaydigan** amallar (T3). Mashqlar **T0** (qarash) yoki hujjat bilan
> ishlash darajasida.
>
> Agar sizda sovgʻa **allaqachon** bor boʻlsa, uni **oʻzingiz** boshqarasiz — men
> faqat qoidalarni koʻrsataman.

---

### Boshlangʻich — «Sovgʻa sozlamalarini topish» (faqat qarash)

**Maqsad:** M28-002 dagi ikki sozlamani oʻz hisobingizda koʻrish.

1. Maxfiylik sozlamalarida **sovgʻalar** bilan bogʻliq boʻlimni izlang. · **T0**
2. Ikki narsani tekshiring: sovgʻa **tugmasi** koʻrinishi va **qaysi sovgʻa
   turlarini** qabul qilish. [E2|SRC-079]
3. Hech narsani **oʻzgartirmang** — bu faqat inventarizatsiya.

**Kutilgan natija:** sovgʻalar **maxfiylik** sozlamasi ekanini bilib olasiz —
koʻpchilik buni faqat «bezak» deb oʻylaydi.

---

### Boshlangʻich — «Aylantirish zararini hisoblash»

**Maqsad:** M28-004 ni raqamlar bilan tushunish.

1. Sovgʻalar roʻyxatidagi istalgan sovgʻaning **narxini** (Stars) yozib qoʻying. · **T0**
2. Shu sovgʻa uchun **`convert_stars`** qiymatini interfeysda izlang (odatda
   «Starsga aylantirish» tugmasida koʻrsatiladi).
3. Farqni hisoblang: `stars − convert_stars = ?`
4. Savol: bu farq **qayerga** ketadi va aylantirish qaytariladimi?

**Javob:** sovgʻa **butunlay yoʻq qilinadi** va `convert_stars` har doim sotib olish
narxidan **kam** boʻladi. [E2|SRC-079] Aylantirish **qaytarilmaydi**.
**Qoʻshimcha:** bu amal **Star rating** ni **tushiradi** (M27-006). [E2|SRC-071]

---

### Oʻrta — «Vaqt eshiklarini topish» (date gates)

**Maqsad:** M28-009, M28-008 va M28-013 dagi uchta sanani tushunish.

1. Kolleksiya sovgʻasi boʻlsa, uning tafsilotlarini oching. · **T0**
2. Uchta holatni tekshiring: **sotish** mumkinmi? **crafting** mumkinmi?
   **TON ga chiqarish** mumkinmi?
3. Agar birortasi **hozir** mumkin boʻlmasa, interfeys **sanani** koʻrsatishi kerak
   (`can_resell_at`, `can_craft_at`, `can_export_at`). [E2|SRC-079]

**Kutilgan natija:** yangi kolleksiya sovgʻasi bilan **darhol hamma narsa**
qilinmasligini oʻz koʻzingiz bilan koʻrasiz.
**Nega muhim:** «sotib boʻlmaydi, buzilgan» degan xulosa koʻp hollarda **xato**
boʻladi (M24).

---

### Oʻrta — «Crafting ehtimolini oʻqish»

**Maqsad:** crafting kafolatlangan **emasligini** tushunish (M28-008).

1. Bir xil turdagi ikki yoki uch kolleksiya sovgʻangiz boʻlsa, crafting
   interfeysini **ochib koʻring** — lekin **boshlamang**. · **T0**
2. Interfeysda **muvaffaqiyat foizini** toping.
3. Savol: foiz 100% dan kam boʻlsa, muvaffaqiyatsizlikda sovgʻalar nima boʻladi?

**Hujjat nima deydi:** har bir sovgʻaning `craft_chance_permille` ulushi bor va ular
**yigʻiladi**; ya’ni natija **ehtimollik** bilan hal boʻladi. [E2|SRC-079]
**Xulosa:** crafting — **tavakkal**; uni «yangilash» deb tushunmang.

---

### Oʻrta — «Himoyalangan taklif va himoyasiz savdo»

**Maqsad:** firibgarlikdan saqlanish yoʻlini bilish (M28-011).

1. `features.md` dagi M28-011 ni oʻqing.
2. Ikki yoʻlni solishtiring: **rasmiy taklif** (`sendStarGiftOffer`) va **chatda
   qoʻlda** savdo qilish.
3. Savol: qaysi biri hujjatda **himoyalangan** deb aytilgan?

**Javob:** rasmiy taklif tizimi — «Telegram tomonidan himoyalangan» va u ikki tomonni
**firibgarlikdan** saqlaydi. [E2|SRC-079]
**Qoida:** sovgʻani chatda **oldindan toʻlov** bilan savdo qilish taklifi —
firibgarlik belgisi (M45).

---

### Ilgʻor — «Kutish muddatlarini rejaga qoʻshish»

**Maqsad:** M28-017 dagi ikki sonni amalda hisobga olish.

1. Kanalingiz boʻlsa, **Monetization** boʻlimini **koʻrib** chiqing. · **T0**
2. Ikki sonni yozib qoʻying: **Gram → 2 kun**, **Stars → 21 kun**. [E2|SRC-081]
3. Oʻzingizga savol: 21 kun kechikish sizning rejangizga qanday ta’sir qiladi?

**Kutilgan natija:** «bugun tushdi — ertaga yechaman» degan taxmin yoʻqoladi.
**Qoʻshimcha:** ToS yechilmagan mukofotlarga **tugash sanasi** qoʻyilishi mumkinligini
yozadi — ya’ni **kechiktirish ham xavf**. [E2|SRC-081]

---

### Ilgʻor — «Manbani taxmin qilmaslik» (metodologiya mashqi)

**Maqsad:** M28-020 dagi saboqni oʻzingiz takrorlash.

1. `telegram.org/tos/stars` sahifasini oching.
2. **4-boʻlimda** «Terms of Service for Content Creators» havolasini toping.
3. Havolaning **haqiqiy manzilini** koʻring (ustiga bosmasdan ham koʻrinadi).
4. Endi taxmin qilingan manzilni sinab koʻring: `telegram.org/tos/content-creators`.

**Kutilgan natija:** taxmin qilingan manzil **boshqa hujjatni** (mahalliylashtirilgan
umumiy ToS ni) koʻrsatadi, haqiqiy manzil esa `tos/content-creator-rewards`. [E2|SRC-086, SRC-081]
**Saboq:** manzilni **taxmin qilmang** — manba sahifadagi **havolani** oling.

---

### Ilgʻor — «Kolleksiya username ini tekshirish»

**Maqsad:** M28-016 dagi texnik farqni koʻrish.

1. Oʻzingizning yoki tanishingizning profilida **bir nechta** username bormi?
2. Agar boʻlsa, qaysi biri **oddiy** (tahrirlanadigan), qaysi biri **kolleksiya**?
3. Hujjat nima deydi: kolleksiya username bogʻlangan boʻlsa, `username` maydoni
   **boʻsh** boʻladi va uning oʻrniga **`usernames` massivi** keladi; **birinchisi**
   asosiy sifatida koʻrsatiladi. [E2|SRC-080]
4. Eslatma: **oddiy** username ni **faolsizlashtirib boʻlmaydi**. [E2|SRC-080]

**Kutilgan natija:** «nega bu odamda ikkita @ bor?» degan savolga javob topasiz.


### [quiz.md]

## M28 — test (12 savol)

1. Olingan sovgʻa bilan qanday **uch** yoʻl bor?
2. Sovgʻani Starsga aylantirsa nima boʻladi va qancha Stars olinadi?
3. Qaysi sovgʻalarni Starsga **umuman** aylantirib boʻlmaydi?
4. `hide_name` flagi sovgʻani **anonim** qiladimi?
5. Sovgʻa sotib olishga toʻsqinlik qiladigan toʻrt holat qaysi?
6. Kolleksiya sovgʻasiga koʻtarilganda atributlar qanday tanlanadi?
7. Crafting uchun nechta sovgʻa birlashtiriladi va natija kafolatlanganmi?
8. Sotuvda (resale) egasiga qancha tushadi?
9. Nega yangi kolleksiya sovgʻasini **darhol** sotib yoki chiqarib boʻlmaydi?
10. «Hosted» sovgʻa nima — egalik kimda qoladi?
11. Ijodkor mukofotlarini yechish uchun qancha kutiladi?
12. ToS ga koʻra kanalda koʻrsatilgan balans **sizning pulingizmi**?

---

### Javoblar kaliti

1. **Profilda qoldirish** (mahkamlash, toʻplamga qoʻshish) · **Starsga aylantirish**
   (sovgʻa yoʻq qilinadi) · **kolleksiya sovgʻasiga koʻtarish**.
   [M28-001, M28-004, M28-006 · SRC-079]
2. Sovgʻa **butunlay yoʻq qilinadi** (permanently destroy) va balansga
   `convert_stars` qoʻshiladi — bu har doim **sotib olish narxidan kam**. Shuningdek
   bu amal **Star rating** ni **tushiradi**. [M28-004 · SRC-079, SRC-071]
3. **Auksionda** olingan sovgʻalar. Shuningdek vaqt oynasi
   (`stargifts_convert_period_max`) **oʻtgan** yoki `convert_stars` **nol** boʻlsa
   ham aylantirilmaydi. [M28-004 · LIM-091]
4. **Yoʻq.** Ismingiz **profilda** yashiriladi, lekin **qabul qiluvchi** sovgʻani kim
   yuborganini **koʻradi**. [M28-003 · SRC-079]
5. `sold_out` (tugagan) · `limited_per_user` + `per_user_remains <= 0` (sizning
   chegarangiz tugagan) · `locked_until_date` (vaqt kelmagan) · `require_premium`
   (**Premium** kerak). Beshinchisi: `auction` flagi boʻlsa, oddiy yoʻl bilan
   olinmaydi. [M28-003 · SRC-079]
6. **Tasodifiy** (chosen randomly). Oldindan **koʻrish** (preview) mumkin, lekin
   tanlab olish **mumkin emas**; atribut turlari — model, naqsh, fon.
   [M28-006 · SRC-079]
7. **1 dan 4 tagacha** bir xil turdagi kolleksiya sovgʻasi. Natija
   **kafolatlanmagan**: har bir sovgʻaning `craft_chance_permille` ulushi
   **yigʻiladi** va muvaffaqiyat **ehtimollik** bilan hal boʻladi.
   [M28-008 · LIM-088]
8. Narx × `*_resale_commission_permille` / **1000**. Stars va TON uchun **alohida**
   komissiya parametrlari bor. [M28-009 · LIM-096, LIM-097]
9. **Vaqt eshiklari** (date gates) sababli: `can_resell_at` (sotish),
   `can_craft_at` (crafting), `can_export_at` (TON ga chiqarish). Har biri aniq
   **sanadan** boshlab ruxsat beradi. [M28-008, M28-009, M28-013 · SRC-079]
10. TON blokcheynidagi sovgʻa **egalikni oʻtkazmasdan** Telegram profiliga
    bogʻlanadi: `host_id` — koʻrsatuvchi profil, `owner_address` — **haqiqiy ega**
    (TON hamyoni). Oʻtkazish, sotish va chiqarish **egada** qoladi.
    [M28-014 · SRC-079]
11. **Gram** mukofotlari — **2 kun**, **Star** mukofotlari — **21 kun**.
    [M28-017 · LIM-089, LIM-090]
12. **Yoʻq.** ToS ga koʻra u **sizga tegishli pul emas** va Telegram uni sizning
    nomingizdan **saqlamaydi**; koʻrsatilgan miqdor **indikativ**, Telegram esa
    **moliya tashkiloti yoki saqlovchi emas**. Yechilmagan mukofotlarga **tugash
    sanasi** qoʻyilishi mumkin. [M28-018 · SRC-081]


### [references.md]

## M28 — Rasmiy manbalar (References)

> Tier A. Registrda: `ASSETS/sources.csv`. Imlo: prompt section 10 (oʻ/gʻ).
> **H13 qaydi:** barcha ma’lumot **hujjatdan**; hech qanday sovgʻa amali
> bajarilmagan.

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-079 | https://core.telegram.org/api/gifts | Sovgʻa yuborish va chegaralar, `hide_name` nuansi, **aylantirish sovgʻani yoʻq qiladi** va narxdan kam Stars beradi, koʻtarishda atributlarning **tasodifiyligi**, **crafting** (1–4, ehtimollik), **auksionlar**, bozor va komissiyalar, **himoyalangan takliflar**, oʻtkazish, **TON ga NFT sifatida chiqarish** (2SV), **hosted** sovgʻalar, toʻplamlar, mahkamlash, kanal bildirishnomalari | Oʻqildi 2026-11-26 (HTTP 200, «Telegram Gifts») |
| SRC-080 | https://core.telegram.org/api/fragment | Kolleksiya username lari (egalik **TON** bilan), `usernames` massivi va `editable` farqi, faol/faolsiz holat, kolleksiya **telefon raqamlari**, sotib olish sanasi va narxini olish | Oʻqildi 2026-11-26 (HTTP 200, «Fragment collectibles») |
| SRC-081 | https://telegram.org/tos/content-creator-rewards | **Gram 2 kun / Stars 21 kun** kutish, balans **sizning pulingiz emas** va Telegram **saqlovchi emas**, yechilmagan mukofotlarning **tugash sanasi**, koʻrsatilgan USD qiymatining **taxminiyligi**, Starsga beriladigan qiymat **Telegram xohishiga koʻra** belgilanishi | Oʻqildi 2026-11-26 (HTTP 200, «Terms of Service for Content Creators») |
| SRC-071 | https://core.telegram.org/api/stars | Sovgʻa boʻlimi va **Star rating** ning aylantirishdan tushishi (M27 da oʻqilgan) | Qayta ishlatildi |
| SRC-076 | https://telegram.org/tos/stars | Sovgʻalardan tushgan Starsning ijodkor shartlariga tobeligi (4-boʻlim havolasi) | Qayta ishlatildi |

### Manfiy natija — soft-404 (DO NOT CITE)

| ID | URL | Nega |
|---|---|---|
| SRC-082 | https://core.telegram.org/api/collectibles | HTTP 200, sarlavha «Page not found» |
| SRC-083 | https://core.telegram.org/api/premium-gifts | HTTP 200, sarlavha «Page not found» |
| SRC-084 | https://core.telegram.org/api/nft | HTTP 200, sarlavha «Page not found» |
| SRC-085 | https://core.telegram.org/api/unique-gifts | HTTP 200, sarlavha «Page not found» |

Toʻrttasining mazmuni **`api/gifts`** (SRC-079) va **`api/fragment`** (SRC-080)
ichidagi boʻlimlarda.

### Manfiy natija — **yoʻnaltirish tuzogʻi** (yangi tur)

| ID | URL | Nega |
|---|---|---|
| SRC-086 | https://telegram.org/tos/content-creators | HTTP **200** va sarlavha **«Page not found» emas** — lekin sahifa butunlay **boshqa hujjatni** (mahalliylashtirilgan umumiy ToS ni, masalan `tos/uz`) koʻrsatadi |

**Nega bu muhim:** loyihada shu paytgacha manba **sarlavha** boʻyicha tekshirilardi
(soft-404 ni aniqlash uchun). Bu holat sarlavha tekshiruvining ham **yetarli
emasligini** koʻrsatdi.

**Qanday hal qilindi:** haqiqiy manzil **taxmin qilinmadi** — u `tos/stars`
sahifasidagi **havoladan** olindi (`tos/content-creator-rewards`). Yangi qoida:
**manba sahifadagi havolani olish, manzilni taxmin qilmaslik** (VR-044).

### Ikki manbadan tasdiqlangan fakt
**Kursning kafolatlanmasligi.** `api/stars` da ikki alohida parametr bor (sotib olish
va yechib olish kurslari, M27-013); ijodkor ToS si esa soʻz bilan tasdiqlaydi:
Telegram Starsga beradigan qiymatni **oʻz xohishiga koʻra** belgilaydi va u sotib
olish narxiga **bogʻliq emas**. [SRC-071, SRC-081] → VR-043

### NOT VERIFIED (ataylab)
- **Yettita server sozlamasi:** `stargifts_convert_period_max`,
  `stargifts_message_length_max`, `stargifts_pinned_to_top_limit`,
  `stars_stargift_resale_amount_min/max`, `stars_stargift_resale_commission_permille`,
  `ton_stargift_resale_commission_permille` (LIM-091 … LIM-097).
- **Aylantirishdagi zarar ulushi:** hujjat `convert_stars < stars` deb aytadi, lekin
  **nisbatni** bermaydi.
- **Crafting ehtimoli:** `craft_chance_permille` har bir sovgʻada boshqacha; umumiy
  son yoʻq.
- **Auksion bosqichlari soni va qoidalari:** `api/gifts` «bir necha bosqich» deydi va
  tafsilotni **alohida sahifaga** havola qiladi — u bu modulda **oʻqilmadi**.
- **E1 yoʻq:** har qanday kuzatuv sovgʻa sotib olishni yoki mavjud sovgʻani talab
  qiladi (H13). Interfeys mashqlari foydalanuvchiga qoldirildi.



---

## 29_TON_BLOCKCHAIN — M29 — TON BLOCKCHAIN (darslik)

### [guide.md]

## M29 — TON BLOCKCHAIN (darslik)

**Tekshirilgan:** rasmiy Telegram hujjatlari 2026-11-26
**Kartalar:** `features.md` (M29-001 … M29-013) · **Limitlar:** LIM-098 … LIM-102

> **Doira (eng muhim jumla).** Bu modul **Telegram TON bilan qanday ishlashini**
> tushuntiradi — **TON blokcheynining oʻzini emas**. Hamyonlar, protokol, birjalar
> va narxlar Telegramning rasmiy hujjatlaridan **tashqarida** va bu yerda
> **tahlil qilinmaydi**.
>
> **H13:** hamyon ulanmadi, TON yuborilmadi, NFT import qilinmadi.
> **Moliyaviy maslahat berilmaydi.**

---

### Boshlangʻich: TON Telegramda **qayerda** uchraydi

Toʻrt joyda, va faqat shu toʻrt joyda rasmiy hujjat bor: [E2|SRC-071, SRC-079, SRC-080]

1. **Daromadni yechish** — kanal yoki botning balansi TON hamyoniga chiqariladi;
2. **Kolleksiya sovgʻasini NFT ga chiqarish**;
3. **Hosted sovgʻalar** — NFT blokcheynda qoladi, profilda koʻrinadi;
4. **Fragment kolleksiyalari** — username va telefon raqami egaligi TON bilan
   himoyalangan.

Qolgan hamma narsa (hamyon ilovasi, TON sotib olish, ayirboshlash) — **Telegramdan
tashqari**.

### Boshlangʻich: **nanogram** — nega sonlar shunday katta

API da TON miqdori **nanogramda** beriladi: bu Gramning **milliarddan bir**
qismi. [E2|SRC-071 · LIM-079] Shuning uchun hujjatdagi `100000000000000` kabi son
aslida **100 000 Gram** degani.

**Amaliy qoida:** API dagi sonni **1 000 000 000 ga boʻlib** oʻqing.

### Oʻrta: pul **chiqishining** yagona rasmiy yoʻli

Ketma-ketlik har doim bir xil: [E2|SRC-071]

```
kanal/bot balansi → 2SV paroli → Fragment sahifasi → TON hamyoni manzili
```

Uch narsani yodda tutish kerak:
- metod **2SV parolini** talab qiladi — ya’ni ikki bosqichli tasdiqlash **yoqilgan**
  boʻlishi shart (M02);
- hamyon manzilini **siz** kiritasiz, Telegram emas;
- reklama daromadi xuddi shu yoʻl bilan, lekin **`ton` flagi** bilan chiqadi.

> **Men bu amalni bajarmayman** (T3, H13) va **2SV parolini soʻramayman** (H1).

### Oʻrta: NFT va **egalik** — eng koʻp chalkashtiriladigan joy

Kolleksiya sovgʻasi TON bilan **ikki** xil holatda boʻladi: [E2|SRC-079]

| Holat | Egalik kimda | Telegramda nima koʻrinadi |
|---|---|---|
| **Chiqarilgan (export)** | TON hamyonida | sovgʻa Telegramdan chiqadi |
| **Hosted** | TON hamyonida (`owner_address`) | profilda **koʻrinadi** (`host_id`) |

**Xulosa:** profilda koʻringan noyob sovgʻa **oʻsha odamga tegishli boʻlmasligi**
mumkin. «Mening NFT im bor» degan skrinshot **egalikni isbotlamaydi** (M29-013).

Egasi **oʻtkazishi, sotishi va chiqarishi** mumkin; host esa faqat **koʻrsatish**
bilan bogʻliq amallarni qiladi. [E2|SRC-079]

### Ilgʻor: **standart konfiguratsiya qiymatlari** — yangi dalil manbasi

Loyihada shu paytgacha `config:` va `appConfig:` kalitlari **`NOT VERIFIED`** deb
belgilanardi: hujjat chegaraning **borligini** aytadi, sonni esa server beradi.

**`api/config` sahifasi buni qisman oʻzgartiradi:** u kalitlar tavsifini **va**
ularning **standart (default) qiymatlari** bilan toʻliq obyektni beradi. Hujjat
qoidani ochiq yozadi: kalit ishlash vaqtida mavjud boʻlmasa, **standart obyektdagi**
qiymat ishlatiladi. [E2|SRC-087]

TON uchun standart qiymatlar M29-008 jadvalida. Eng muhim ikkitasi: [E2|SRC-087]

| Kalit | Standart |
|---|---|
| `ton_usd_rate` | **3** USD / Gram |
| `ton_stargift_resale_commission_permille` | **900** → sotuvchiga **90%** |

**Lekin ularni qanday oʻqish kerak:**
1. Bu **standart** qiymat — serverning **joriy** qiymati **boshqa** boʻlishi mumkin;
2. kurs (`ton_usd_rate`) **bozorga** qarab oʻzgaradi;
3. ya’ni bu sonlar **narx kafolati emas**, faqat **hujjatlangan boshlangʻich** qiymat.

### Ilgʻor: kurs farqi — uchinchi tasdiq

Loyiha bu faktni **uch** marta, **uch xil** manbadan tasdiqladi:

| Qadam | Dalil | Manba |
|---|---|---|
| M27-013 | ikki **alohida parametr** bor | SRC-071 |
| M28-019 | ToS: qiymatni Telegram **oʻz xohishiga koʻra** belgilaydi | SRC-081 |
| **M29-009** | standart qiymatlar: sotish **1410**, yechish **1300** | SRC-087 |

Uchtasi birga bitta xulosa beradi: **Stars sotib olib, keyin yechib olish teng
ayirboshlash emas** — va bu hujjat darajasida koʻrinadi.

### Ilgʻor: xavfsizlik qatlami

1. **Yechish faqat rasmiy oqim bilan** — Fragment sahifasi ilovadagi metod orqali
   ochiladi. Boshqa yoʻl bilan taklif qilingan «yordam» firibgarlik. [E2|SRC-071]
2. **2SV paroli** faqat ilovada kiritiladi; Telegram uni **hech qachon
   soʻramaydi** (M24-020). [E2|SRC-004]
3. **Hosted sovgʻa egalik emas** (yuqorida).
4. Sovgʻa savdosi uchun **himoyalangan taklif** tizimi bor (M28-011). [E2|SRC-079]
5. Explorer va proksi manzillari **konfiguratsiyadan** keladi va **oʻzgarishi**
   mumkin — demak qoʻlda tarqatilgan «rasmiy manzil» ga ishonmaslik kerak. [E2|SRC-087]

### Nima bu modulda YOʻQ

M29-012 kartasi buni jadval bilan beradi, qisqasi: **narx prognozi yoʻq**,
**hamyon tanlash maslahati yoʻq**, **ayirboshlash koʻrsatmasi yoʻq**, **soliq
maslahati yoʻq**, **hamyon ulash qoʻllanmasi yoʻq**.

Sabab ikkita: **H13** (pul amallari bajarilmaydi) va **dalil qoidasi** — rasmiy
manbada boʻlmagan narsa yozilmaydi. «NFT ni Telegramga qaytarish» ham shu sababdan
**`NOT VERIFIED`**.


### [features.md]

## M29 — TON BLOCKCHAIN · funksiya kartalari

**Sana:** 2026-11-26 · **Dalil:** E2 (rasmiy Telegram hujjatlari)
**Yangi manba:** SRC-087 (`api/config`) · **Qayta ishlatilgan:** SRC-071, SRC-079, SRC-080, SRC-041
**Limitlar:** LIM-098 … LIM-102 (+ LIM-086, LIM-087, LIM-097 yangilandi)

> **H13.** Bu modulda **hamyon ulanmadi, TON yuborilmadi yoki qabul qilinmadi, NFT
> import qilinmadi, hech narsa sotib olinmadi.** Hammasi **hujjat** asosida.
> **H1:** TON ga chiqarish 2SV parolini talab qiladi — men uni soʻramayman.
>
> **Doira — muhim chegara:** bu modul **Telegramning TON bilan qanday ishlashini**
> tushuntiradi. Bu **TON blokcheynining oʻzi** haqida qoʻllanma **emas**: TON
> protokoli, hamyon ilovalari va kriptovalyuta bozori Telegramning rasmiy
> hujjatlaridan **tashqarida** va bu yerda **tahlil qilinmaydi**.
>
> **Moliyaviy maslahat berilmaydi** (loyiha qoidasi): bu yerda narx prognozi,
> investitsiya tavsiyasi yoki «foydali/foydasiz» degan baho **yoʻq**.

---

#### M29-001 · Telegram va TON: bogʻlanish **qayerda** boshlanadi
Telegramning rasmiy hujjatlarida TON **toʻrt** joyda uchraydi: [E2|SRC-071, SRC-079, SRC-080]

| Joy | Nima boʻladi | Karta |
|---|---|---|
| **Daromadni yechish** | kanal/bot balansi **TON hamyoniga** chiqariladi | M29-004 |
| **Kolleksiya sovgʻasi** | sovgʻa **NFT** ga aylanadi | M29-005 |
| **Hosted sovgʻa** | NFT TON da qoladi, profilda koʻrinadi | M29-006 |
| **Fragment kolleksiyalari** | username va raqam egaligi **TON bilan** himoyalangan | M29-007 |

Bundan tashqari API da **TON miqdorlari** bilan ishlash uchun alohida tur bor
(M29-002) va ilovada **TON balansi** sahifasi mavjud (M29-003).

**Rasmiy manbalar:** SRC-071, SRC-079, SRC-080 · **Bogʻliq:** M27, M28

---

#### M29-002 · **Nanogram** — API da TON qanday oʻlchanadi
API ning ba’zi joylarida Stars oʻrniga **Gram** ishlatiladi: bunda `starsAmount`
oʻrniga **`starsTonAmount`** keladi va miqdor **eng kichik birlikda** — hozircha
**nanogramda** beriladi: Gramning **1/1 000 000 000** qismi. [E2|SRC-071 · LIM-079]

Reklama daromadi statistikasi ham **nanogramlarda** hisoblanadi (`ton` flagi
bilan). [E2|SRC-071]

**Amaliy ma’nosi:** API dagi son **juda katta** koʻrinadi, chunki u nanogramda.
Interfeysdagi qiymat bilan solishtirganda **milliardga** boʻlish kerak.

**Limitlar:** LIM-079 · **Rasmiy manbalar:** SRC-071 · **Bogʻliq:** M41 (API tiplari)

---

#### M29-003 · Ilovadagi **TON balansi** sahifasi va deep link
`tg://ton` havolasi foydalanuvchini **TON balansi** sahifasiga olib boradi: u yerda
**toʻldirish tugmasi**, **TON tranzaksiyalari tarixi** va **statistika** boʻladi.
Bu `tg://settings/ton` bilan **bir xil**. [E2|SRC-041]

Taqqoslash uchun: Stars toʻldirish havolasi boshqacha ishlaydi —
`tg://stars_topup?balance=<son>&purpose=<maqsad>` va soʻralgan miqdor mijoz
tomonidan **1 dan 1 000 000 000 000 gacha** chegaraga keltiriladi (LIM-102). [E2|SRC-041]

**Limitlar:** LIM-102 · **Rasmiy manbalar:** SRC-041 · **Bogʻliq:** M27, M18 (havolalar)

---

#### M29-004 · Daromadni TON hamyoniga chiqarish: **Fragment** orqali
Kanal yoki botning balansidan pul yechish `payments.getStarsRevenueWithdrawalUrl`
bilan boshlanadi; metod **2SV parolini** talab qiladi va **Fragment** sahifasiga
havola qaytaradi — foydalanuvchi u yerda **TON hamyoni manzilini** kiritadi. [E2|SRC-071]

**Reklama daromadi** ham xuddi shu metod bilan, lekin **`ton` flagi** bilan
yechiladi. [E2|SRC-071]

Shartlar M27-012 da sanalgan: faqat **egasi**, minimal balans,
`withdrawal_enabled` flagi, bitta amaldagi maksimal miqdor. [E2|SRC-071]

> **H13 va H1:** men bu amalni bajarmayman va 2SV parolini soʻramayman. Hamyon
> manzilini **siz** kiritasiz.

**Rasmiy manbalar:** SRC-071 · **Bogʻliq:** **M27-012**, M30 (reklama daromadi)

---

#### M29-005 · Kolleksiya sovgʻasini **NFT** sifatida chiqarish
`payments.getStarGiftWithdrawalUrl` kolleksiya sovgʻasini **TON blokcheynidagi
NFT** ga aylantiradi. Ikki shart: **2SV paroli** va `can_export_at` sanasi (agar
qoʻyilgan boʻlsa). Metod **Fragment** sahifasiga havola qaytaradi — NFT shu yerda
import qilinadi. [E2|SRC-079]

**Qaytarib boʻladimi?** Hujjat **qaytarish** oqimini bermaydi — u faqat
**chiqarish** (export) va **hosted** holatini tushuntiradi (M29-006). Shuning
uchun «NFT ni Telegramga qaytarish» masalasi bu yerda **`NOT VERIFIED`**.

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** **M28-013**, M02 (2SV)

---

#### M29-006 · **Hosted** sovgʻa: egalik blokcheynda, koʻrinishi Telegramda
TON blokcheynidagi kolleksiya sovgʻasi **egalikni oʻtkazmasdan** Telegram profiliga
bogʻlanadi: [E2|SRC-079]

| Maydon | Nima |
|---|---|
| `host_id` | sovgʻani **koʻrsatayotgan** profil |
| `owner_address` | **haqiqiy ega** — TON hamyoni manzili |

**Huquqlarning ajralishi** (bu kartaning asosiy fakti): [E2|SRC-079]
- **egasi**: oʻtkazish, sotish, chiqarish;
- **egasi yoki host**: profilda koʻrsatish/yashirish, toʻplamga qoʻshish, emoji
  status, xabar palitrasi va naqshi, chat mavzusi.

Ya’ni profilda koʻringan sovgʻa **oʻsha odamga tegishli boʻlmasligi** mumkin.

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** M28-014, M01

---

#### M29-007 · Fragment kolleksiyalari: egalik **TON bilan** himoyalangan
Kolleksiya **username** larining egaligi **TON** bilan ta’minlanadi va ular
Fragment platformasi orqali **sotib olinadi va sotiladi**. [E2|SRC-080]
Kolleksiya **telefon raqamlari** esa **faqat** Telegram hisobini yaratish uchun
ishlatiladi. [E2|SRC-080]

`fragment.getCollectibleInfo` kolleksiyaning **sotib olingan sanasi va narxini**
beradi — agar u sizga koʻrinadigan boʻlsa. [E2|SRC-080]

**Rasmiy manbalar:** SRC-080 · **Bogʻliq:** **M28-016**, M01, M34

---

#### M29-008 · Telegram **qanday qiymat** beradi: standart konfiguratsiya qiymatlari
`api/config` sahifasi **ikki** narsani beradi: konfiguratsiya kalitlarining
tavsifini **va** ularning **standart (default) qiymatlari** bilan toʻliq
obyektni. Hujjat buni ochiq yozadi: kalit ishlash vaqtida **mavjud boʻlmasa**,
**standart obyektdagi** qiymat ishlatilishi kerak. [E2|SRC-087]

TON bilan bogʻliq standart qiymatlar: [E2|SRC-087]

| Kalit | Standart qiymat | LIM |
|---|---|---|
| `ton_usd_rate` | **3** (USD / Gram) | LIM-098 |
| `ton_stargift_resale_amount_min` | **700** | LIM-099 |
| `ton_stargift_resale_amount_max` | **100 000 000 000 000** | LIM-100 |
| `ton_stargift_resale_commission_permille` | **900** (90%) | LIM-097 |
| `ton_suggested_post_commission_permille` | **850** (85%) | LIM-101 |
| `ton_blockchain_explorer_url` | `https://tonviewer.com/` | — |
| `ton_topup_url` | `https://fragment.com/ads/topup` | — |
| `ton_proxy_address` | `magic.org` | — |

> **Muhim ogohlantirish:** bular **standart** qiymatlar. Ularning maqsadi —
> server qiymat bermaganda mijoz nimadan foydalanishini belgilash. **Jonli
> server qiymati boshqa boʻlishi mumkin** va kurs (`ton_usd_rate`) bozorga qarab
> oʻzgaradi. Shuning uchun bu sonlar **narx kafolati emas**.

**Limitlar:** LIM-097 … LIM-101 · **Rasmiy manbalar:** SRC-087 · **Bogʻliq:** M25, M41

---

#### M29-009 · Standart qiymatlar M27-013 ni **raqam bilan** tasdiqlaydi
M27-013 da ikki alohida kurs parametri borligi koʻrsatilgan, M28-019 da ToS buni
soʻz bilan tasdiqlagan edi. Endi **standart qiymatlar** ham bor: [E2|SRC-087]

| Parametr | Standart qiymat |
|---|---|
| `stars_usd_sell_rate_x1000` (**sotib olish**) | **1410** |
| `stars_usd_withdraw_rate_x1000` (**yechib olish**) | **1300** |

Ya’ni standart konfiguratsiyada **yechib olish kursi sotib olish kursidan past**.
Bu uchinchi, **raqamli** tasdiq (VR-041 → VR-043 → VR-046).

> **Oʻqish qoidasi:** bu **standart** qiymatlar va ular **joriy narx emas**.
> Nisbatni ham mutlaq deb olmaslik kerak — jonli server ikkisini ham
> oʻzgartiradi.

**Limitlar:** LIM-086, LIM-087 · **Rasmiy manbalar:** SRC-087 · **Bogʻliq:** M27-013, M28-019

---

#### M29-010 · TON bilan toʻlanadigan amallar (hujjatda sanalganlar)
Hujjatlarda TON/nanogram **miqdor** sifatida quyidagi joylarda uchraydi: [E2|SRC-079, SRC-087]

- **kolleksiya sovgʻasini sotish** — narx nanogramda ham qoʻyiladi (M28-009);
- **sovgʻa uchun taklif** — Stars yoki TON da (M28-011);
- **suggested posts** — TON miqdori va komissiyasi (`ton_suggested_post_*`, →M06/M30);
- **reklama daromadi** — nanogramlarda hisoblanadi (→M30);
- **TON sovgʻasi** — `messageActionGiftTon` xizmat xabari (M29-011).

**Rasmiy manbalar:** SRC-079, SRC-087 · **Bogʻliq:** M28, M30, M06

---

#### M29-011 · TON sovgʻa qilinganda: `messageActionGiftTon`
TON sovgʻa qilinganda **`messageActionGiftTon`** xizmat xabari keladi va mijoz uni
mos stiker bilan koʻrsatadi. Stiker **miqdorga** qarab tanlanadi: [E2|SRC-071]

| Miqdor (nanogram) | Stiker |
|---|---|
| ≤ **10 000 000 000** (10 Gram) | birinchi variant |
| ≤ **50 000 000 000** (50 Gram) | ikkinchi variant |
| undan yuqori | uchinchi variant |

**Rasmiy manbalar:** SRC-071 · **Bogʻliq:** M14 (stikerlar), M28

---

#### M29-012 · Nima bu modulda **yoʻq** va nega
Bu karta ataylab yozilgan, chunki M29 — loyihadagi **eng koʻp kutilgan va eng koʻp
chalkashtiriladigan** mavzu:

| Savol | Javob |
|---|---|
| TON narxi qancha boʻladi? | **Prognoz berilmaydi** — loyiha moliyaviy maslahat bermaydi |
| Hamyon qanday ochiladi? | Telegramning rasmiy hujjatida **yoʻq**; u Telegramdan tashqari xizmat |
| Qaysi hamyon yaxshi? | **Baho berilmaydi** |
| TON ni qanday sotish/ayirboshlash kerak? | **Yoʻq**: bu birja va mintaqaviy qonun masalasi |
| Kripto daromad soligʻi? | **Yoʻq**: ToS mahalliy soliq foydalanuvchida ekanini yozadi (M27-019) |
| NFT ni Telegramga qaytarish? | Hujjatda oqim **topilmadi** → `NOT VERIFIED` (M29-005) |

**Sabab:** H13 (pul amallari bajarilmaydi) va dalil qoidasi — rasmiy manbada
yoʻq narsa **yozilmaydi**.

---

#### M29-013 · Xavfsizlik: TON va kripto firibgarligi
Loyiha kartalaridan kelib chiqadigan **tekshirilgan** xulosalar:

1. **Yechish faqat rasmiy oqim bilan:** `getStarsRevenueWithdrawalUrl` → Fragment
   sahifasi. Boshqa yoʻl bilan «yordam beraman» degan taklif — firibgarlik
   belgisi. [E2|SRC-071]
2. **2SV paroli** faqat **ilovaning oʻzida** kiritiladi. Hech kim — Telegram ham —
   uni soʻramaydi (M24-020). [E2|SRC-004]
3. **Hosted sovgʻa egalik emas:** profilda koʻringan noyob sovgʻa **boshqa
   odamga** tegishli boʻlishi mumkin (M29-006). «Mening NFT im bor» degan dalil
   **egalikni isbotlamaydi**. [E2|SRC-079]
4. **Sovgʻa savdosi uchun himoyalangan taklif** tizimi bor; chatda qoʻlda
   oldindan toʻlov — himoyadan tashqari (M28-011). [E2|SRC-079]
5. `ton_proxy_address` va explorer manzillari **konfiguratsiyadan** keladi —
   ya’ni ilova koʻrsatgan manzil **oʻzgarishi** mumkin; qoʻlda yozilgan
   «rasmiy» manzillarga ishonmaslik kerak. [E2|SRC-087]

**Rasmiy manbalar:** SRC-071, SRC-079, SRC-087, SRC-004 · **Bogʻliq:** **M45**, M24

---

### Qoplama (section 15)
TON integration overview → M29-001 · Nanograms / units → M29-002 →M41 ·
TON balance page & deep links → M29-003 · Revenue withdrawal → M29-004 →M27 ·
NFT export → M29-005 →M28 · Hosted gifts / ownership → M29-006 ·
Fragment collectibles → M29-007 →M28/M01 · Configuration defaults → M29-008 →M25 ·
Exchange rates → M29-009 →M27 · TON-priced actions → M29-010 →M30 ·
TON gifts → M29-011 · Out of scope (wallets, prices, tax) → M29-012 ·
Scam protection → M29-013 →M45.


### [practical_examples.md]

## M29 — amaliy mashqlar

> **H13.** Bu modulda **pul yoki kripto bilan bogʻliq amal bajariladigan mashq
> yoʻq**. Hamyon ulash, TON yuborish, NFT import qilish, yechib olish — **men
> bajarmaydigan** amallar (T3) va mashqlarda ham **taklif qilinmaydi**.
>
> **Moliyaviy maslahat berilmaydi:** bu yerda «qancha sotib olish kerak» yoki
> «qachon sotish kerak» degan mashq **yoʻq**.

---

### Boshlangʻich — «Nanogramni oʻqishni oʻrganish»

**Maqsad:** API dagi katta sonlarni toʻgʻri tushunish (M29-002).

1. Uchta sonni qogʻozga yozing: `10000000000`, `50000000000`,
   `100000000000000`.
2. Har birini **1 000 000 000 ga boʻling**.
3. Javoblarni M29-011 va M29-008 jadvallari bilan solishtiring.

**Javoblar:** 10 Gram · 50 Gram · 100 000 Gram. [E2|SRC-071, SRC-087]
**Nega muhim:** hujjatdagi son bilan interfeysdagi son **bir xil emas** — birinchisi
nanogramda.

---

### Boshlangʻich — «TON balansi sahifasini topish» (faqat qarash)

**Maqsad:** M29-003 ni oʻz ilovangizda koʻrish.

1. Sozlamalarda **TON** yoki **Gram** bilan bogʻliq boʻlimni izlang. · **T0**
2. Boʻlim boʻlsa, unda **uch** narsa bor-yoʻqligini tekshiring: toʻldirish tugmasi,
   **tranzaksiyalar tarixi**, **statistika**. [E2|SRC-041]
3. **Hech narsani bosmang** — bu faqat kuzatish.
4. Boʻlim **koʻrinmasa**, bu nosozlik emas: Stars va TON imkoniyatlari mintaqaga va
   mijozga bogʻliq (M27-002, M27-021).

**Kutilgan natija:** sahifaning **mazmunini** oldindan bilasiz — bu firibgarlikdan
himoya qiladi (M29-013).

---

### Oʻrta — «Standart qiymatlarni hujjatdan oʻqish»

**Maqsad:** loyihaning yangi dalil manbasini oʻzingiz ishlatish (M29-008).

1. `core.telegram.org/api/config` sahifasini oching.
2. **«Client configuration»** boʻlimidagi qoidani toping: kalit mavjud boʻlmasa
   **standart obyektdagi** qiymat ishlatiladi. [E2|SRC-087]
3. Jadvaldan uchta TON kalitini toping: `ton_usd_rate`,
   `ton_stargift_resale_commission_permille`, `ton_blockchain_explorer_url`.
4. Savolga javob bering: bu qiymatlar **joriy narxmi**?

**Javob:** **yoʻq** — ular **standart** qiymat; jonli server qiymati boshqa
boʻlishi mumkin va kurs bozorga qarab oʻzgaradi. [E2|SRC-087]
**Qoʻshimcha topshiriq:** oʻzingiz qiziqqan boshqa kalitni ham toping (masalan
`reactions_uniq_max`) — bu loyihadagi koʻp `NOT VERIFIED` yozuvni toʻldirishga
yordam beradi.

---

### Oʻrta — «Kurs farqini uchta manbadan koʻrish»

**Maqsad:** loyihaning asosiy usulini (bir faktni bir necha manbadan tasdiqlash)
takrorlash.

1. **Texnik dalil:** `api/stars` da ikki alohida kurs parametrini toping
   (M27-013). [E2|SRC-071]
2. **Huquqiy dalil:** `tos/content-creator-rewards` ning **4.2** boʻlimini oʻqing
   (M28-019). [E2|SRC-081]
3. **Raqamli dalil:** `api/config` da ikki kalitning **standart** qiymatini toping
   (M29-009). [E2|SRC-087]
4. Uchtasini bir jumlaga jamlang.

**Kutilgan jumla:** «Sotib olish va yechib olish kurslari **alohida** belgilanadi,
Telegram qiymatni **oʻz xohishiga koʻra** qoʻyadi, standart qiymatlarda esa yechish
kursi **pastroq**.»

---

### Ilgʻor — «Egalikni tekshirish» (xavfsizlik mashqi)

**Maqsad:** M29-006 va M29-013 dagi eng muhim xavfsizlik faktini oʻzlashtirish.

1. Savol: profilda noyob (kolleksiya) sovgʻa koʻrinsa, u **albatta** oʻsha odamga
   tegishlimi?
2. Hujjatga qarang: `host_id` va `owner_address` nimani bildiradi? [E2|SRC-079]
3. Xulosa yozing: skrinshot yoki profil **egalikni isbotlaydimi**?

**Javob:** **yoʻq** — hosted sovgʻada egalik **TON hamyonida** qoladi, profil esa
faqat **koʻrsatadi**. [E2|SRC-079]
**Amaliy foyda:** «mening NFT im bor, menga ishonasiz» degan savdo taklifi
**dalil emas** (M45).

---

### Ilgʻor — «Yechish tayyorgarligi» (amal emas, tayyorgarlik)

**Maqsad:** kanal egasi boʻlsangiz, rasmiy oqimni **oldindan** bilish (M29-004).

1. Ketma-ketlikni qogʻozga yozing: balans → **2SV paroli** → **Fragment** sahifasi
   → **hamyon manzili**. [E2|SRC-071]
2. Bugun bajariladigan **bitta** qadam: **2SV ni yoqish** (M02). · **T2**, **siz**
   qilasiz
3. Savol: kim sizdan 2SV parolini soʻrashi mumkin?

**Javob:** **hech kim** — Telegram ham soʻramaydi (M24-020). Parol faqat
**ilovaning oʻzida** kiritiladi. [E2|SRC-004]

> **Diqqat:** bu mashq yechib olishni **bajarishni** taklif qilmaydi. Men bu amalni
> bajarmayman (T3, H13); qaror **sizning**.

---

### Ilgʻor — «Doirani belgilash» (tanqidiy oʻqish mashqi)

**Maqsad:** manbada **yoʻq** narsani ajratishni oʻrganish (M29-012).

Quyidagi beshta savolni oling va har biri uchun **rasmiy Telegram hujjatida javob
bor-yoʻqligini** aniqlang:

| Savol | Hujjatda javob bormi? |
|---|---|
| Kolleksiya sovgʻasini NFT ga chiqarish qanday ishlaydi? | ? |
| TON hamyoni qanday ochiladi? | ? |
| Yechib olish uchun nima kerak? | ? |
| TON narxi qanday shakllanadi? | ? |
| NFT ni Telegramga qaytarish mumkinmi? | ? |

**Javoblar:** 1-ha (M29-005) · 2-**yoʻq** · 3-ha (M29-004) · 4-**yoʻq** ·
5-**topilmadi** (`NOT VERIFIED`, M29-005).

**Saboq:** «internetda yozilgan» va «rasmiy hujjatda yozilgan» — ikki boshqa narsa.
Loyiha faqat ikkinchisini yozadi.


### [quiz.md]

## M29 — test (10 savol)

1. Telegramning rasmiy hujjatlarida TON **qaysi toʻrt** joyda uchraydi?
2. Nanogram nima va API dagi sonni qanday oʻqish kerak?
3. `tg://ton` havolasi nimani ochadi?
4. Kanal daromadini yechishning rasmiy ketma-ketligi qanday?
5. Kolleksiya sovgʻasini NFT ga chiqarish uchun nima kerak?
6. «Hosted» sovgʻada egalik kimda qoladi va buni qaysi maydon koʻrsatadi?
7. `api/config` sahifasidagi sonlar **joriy narxmi**? Nega?
8. Standart konfiguratsiyada Stars sotib olish va yechib olish kurslari qanday?
9. Profilda noyob sovgʻa koʻrinsa, u **egalikni isbotlaydimi**?
10. Nega bu modulda TON narxi, hamyon tanlash va soliq haqida hech narsa yoʻq?

---

### Javoblar kaliti

1. **Daromadni yechish** (TON hamyoniga) · **kolleksiya sovgʻasini NFT ga
   chiqarish** · **hosted sovgʻalar** · **Fragment kolleksiyalari** (username va
   telefon raqami egaligi). [M29-001 · SRC-071, SRC-079, SRC-080]
2. Nanogram — Gramning **1/1 000 000 000** qismi; `starsTonAmount` miqdorni shu
   birlikda beradi. API dagi sonni **milliardga boʻlib** oʻqish kerak.
   [M29-002 · LIM-079]
3. **TON balansi** sahifasini: toʻldirish tugmasi, **TON tranzaksiyalari tarixi** va
   **statistika**. `tg://settings/ton` bilan bir xil. [M29-003 · SRC-041]
4. Balans → **2SV paroli** (SRP) → metod **Fragment** sahifasiga havola qaytaradi →
   foydalanuvchi **TON hamyoni manzilini** kiritadi. Reklama daromadi uchun ham shu
   metod, **`ton` flagi** bilan. [M29-004 · SRC-071]
5. **2SV paroli** va (agar qoʻyilgan boʻlsa) **`can_export_at`** sanasining kelishi.
   Metod Fragment sahifasiga havola beradi. [M29-005 · SRC-079]
6. Egalik **TON hamyonida** qoladi — uni **`owner_address`** koʻrsatadi;
   **`host_id`** esa sovgʻani **koʻrsatayotgan** profil. Oʻtkazish, sotish va
   chiqarish **egada**. [M29-006 · SRC-079]
7. **Yoʻq.** Bular **standart (default)** qiymatlar: hujjat kalit ishlash vaqtida
   mavjud boʻlmasa standart obyektdagi qiymat ishlatilishini yozadi. **Jonli server
   qiymati boshqa boʻlishi mumkin** va kurs bozorga qarab oʻzgaradi.
   [M29-008 · SRC-087]
8. Standart qiymatlar: `stars_usd_sell_rate_x1000` = **1410**,
   `stars_usd_withdraw_rate_x1000` = **1300** — ya’ni standart konfiguratsiyada
   **yechish kursi pastroq**. Bu M27-013 va M28-019 ning **uchinchi** tasdigʻi.
   [M29-009 · LIM-086, LIM-087]
9. **Yoʻq.** Hosted sovgʻada egalik TON hamyonida qoladi, profil esa faqat
   **koʻrsatadi** — shuning uchun profil yoki skrinshot egalikni **isbotlamaydi**.
   [M29-006, M29-013 · SRC-079]
10. Ikki sabab: **H13** — loyiha pul amallarini bajarmaydi va moliyaviy maslahat
    bermaydi; **dalil qoidasi** — rasmiy Telegram hujjatida yoʻq narsa yozilmaydi.
    Hamyon ochish, narx va soliq Telegram hujjatlaridan **tashqarida**.
    [M29-012]


### [references.md]

## M29 — Rasmiy manbalar (References)

> Hammasi Tier A (Telegramning oʻz hujjatlari). Registrda: `ASSETS/sources.csv`.
> **H13 qaydi:** barcha ma’lumot **hujjatdan**; hamyon ulanmadi, TON amali
> bajarilmadi.

### Yangi manba

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-087 | https://core.telegram.org/api/config | **Client configuration**: `help.getAppConfig` / `help.getConfig` tavsifi **va standart (default) qiymatlar obyekti**. TON kalitlari: `ton_usd_rate`, `ton_stargift_resale_*`, `ton_suggested_post_*`, `ton_blockchain_explorer_url`, `ton_topup_url`, `ton_proxy_address`; shuningdek `stars_usd_sell_rate_x1000` va `stars_usd_withdraw_rate_x1000` standartlari | Oʻqildi 2026-11-26 (HTTP 200, «Client configuration») |

### Qayta ishlatilgan manbalar

| ID | URL | M29 da nima uchun |
|---|---|---|
| SRC-071 | `core.telegram.org/api/stars` | nanogram va **Gram** boʻlimi, daromadni yechish (2SV → Fragment → hamyon), `messageActionGiftTon` |
| SRC-079 | `core.telegram.org/api/gifts` | NFT ga chiqarish (`can_export_at`), **hosted** sovgʻalar va egalikning ajralishi |
| SRC-080 | `core.telegram.org/api/fragment` | kolleksiya username va telefon raqamlari, egalikning TON bilan ta’minlanishi |
| SRC-041 | `core.telegram.org/api/links` | `tg://ton` (TON balansi sahifasi) va Stars toʻldirish havolasining chegarasi |
| SRC-004 | `telegram.org/faq` | «Telegram 2SV parolini hech qachon soʻramaydi» (xavfsizlik kartasi) |

### Metodologiya topilmasi: **standart qiymatlar** qatlami

`api/config` loyihadagi koʻp `NOT VERIFIED` yozuvga ta’sir qiladi. Hujjat ochiq
yozadi: konfiguratsiya kaliti ishlash vaqtida **mavjud boʻlmasa**, **standart
obyektdagi** qiymat ishlatilishi kerak — va shu obyekt sahifada **toʻliq** berilgan.

**Shuning uchun uch daraja ajratiladi:**

| Daraja | Ma’nosi | Registrda qanday yoziladi |
|---|---|---|
| **Aniq son** | hujjatda soʻzma-soʻz chegara | `value` da son |
| **Standart qiymat** | `api/config` dagi default obyekt | `value` da kalit, `notes` da «hujjatdagi standart: N» |
| **Jonli qiymat** | serverdan keladi | faqat **E1** (kuzatuv) bilan |

M29 da shu qoida qoʻllanildi: LIM-098 … LIM-101 **standart qiymat** sifatida
yozildi, LIM-086, LIM-087 va LIM-097 ning izohlariga standartlar **qoʻshildi**
(qiymat **almashtirilmadi**).

### Tasdiqlangan (E2)
Nanogramning ta’rifi va reklama daromadining nanogramda hisoblanishi ·
`tg://ton` sahifasining mazmuni va `tg://settings/ton` bilan tengligi · Stars
toʻldirish havolasining 1…10¹² chegarasi · daromadni yechishning rasmiy oqimi
(2SV → Fragment → hamyon manzili) va `ton` flagi · NFT ga chiqarishning 2SV sharti
va `can_export_at` eshigi · hosted sovgʻalarda `host_id` va `owner_address` ning
ajralishi hamda huquqlarning boʻlinishi · Fragment username va telefon
kolleksiyalarining TON bilan ta’minlanishi · standart konfiguratsiya qoidasi va
TON kalitlarining standart qiymatlari · `messageActionGiftTon` va stiker
chegaralari (10 va 50 Gram).

### NOT VERIFIED (ataylab)
- **NFT ni Telegramga qaytarish oqimi:** hujjatda **topilmadi**. Faqat chiqarish
  (export) va hosted holati hujjatlangan.
- **`ton_stargift_resale_amount_min` ning amaliy ma’nosi:** standart qiymat **700**,
  lekin bu nanogramda oʻqilsa juda kichik chiqadi — **birlikning talqini**
  tasdiqlanmadi, shuning uchun karta raw qiymatni beradi.
- **Jonli server qiymatlari:** barcha standartlar faqat **default**; joriy qiymatni
  faqat kuzatuv (E1) beradi.
- **Hamyon ilovalari, TON protokoli, birjalar va narx shakllanishi:** Telegramning
  rasmiy hujjatlaridan **tashqarida**; loyiha ularni yozmaydi (M29-012).
- **`ton_proxy_address` (`magic.org`) ning vazifasi:** kalit nomidan tushunarli
  emas va `api/config` da tavsif **topilmadi** → tahlil qilinmadi.
- **E1 yoʻq:** har qanday kuzatuv hamyon yoki TON balansini talab qiladi (H13).



---

## 30_TELEGRAM_ADVERTISING — M30 — TELEGRAM ADVERTISING (darslik)

### [guide.md]

## M30 — TELEGRAM ADVERTISING (darslik)

**Tekshirilgan:** rasmiy hujjatlar, Ad platformasi va ikki ToS — 2026-11-26
**Kartalar:** `features.md` (M30-001 … M30-018) · **Limitlar:** LIM-103 … LIM-110

> **H13.** Reklama **sotib olinmadi**, Ad platformasiga **kirilmadi**, toʻlov
> **qilinmadi**. Hammasi hujjat asosida.

---

### Boshlangʻich: reklama Telegramda **qayerda** boʻladi

Reklama **homiylik xabari** shaklida va **faqat ikki joyda** koʻrinadi: [E2|SRC-088]

| Joy | Qanday |
|---|---|
| **Kanal** | barcha postlardan **pastda**, oxirgi xabardan ham pastga aylantirgandan keyin |
| **Bot chati** | chat **ustida**, amal paneli koʻrinishida |

Qoʻshimcha ikki joy: **toʻliq ekranli video** ichida (M30-004) va **global
qidiruv** natijalarida (M30-005). [E2|SRC-088]

**Shaxsiy chatlarda va guruhlarda reklama yoʻq** — hujjat faqat kanal va bot
kontekstini tavsiflaydi.

### Boshlangʻich: foydalanuvchi **nima qila oladi**

1. **Shikoyat qilish** — `can_report` flagi boʻlsa, variantlar roʻyxati bilan. [E2|SRC-088]
2. **Reklamalarni yashirish** — lekin bu **Premium** talab qiladi
   (`PREMIUM_ACCOUNT_REQUIRED` xatosi aynan shuni bildiradi). [E2|SRC-088]
3. **Homiy haqida ma’lumotni koʻrish** — «Sponsor info» bandi majburiy, agar
   tegishli flaglar boʻlsa. [E2|SRC-088]
4. **Havolani ochishdan oldin tasdiqlash** — tashqi havola uchun tasdiq soʻroqi
   **shart** (M30-003). [E2|SRC-088]

### Oʻrta: reklamachi uchun **qat’iy** format

Ad platformasining qoidalari juda aniq va ular reklamani **yozishdan oldin**
oʻqilishi kerak: [E2|SRC-090]

| Element | Qoida |
|---|---|
| Matn | **160 belgi** (boʻshliqlar bilan) |
| Tuzilish | matn + **bitta tugma** (havola) |
| Matn ichidagi havola | **koʻpi bilan 1 ta** va **bir xil manzilga** |
| Format | `@link`, `t.me/link`, `t.me/link/123` |

**Taqiqlangan:** soʻkish (yopilgani ham), noaniq ta’rif, **CaPiTaLiZaTiOn**,
`s p a c i n g`, ASCII art, emoji koʻpligi, **qatorga oʻtish va roʻyxatlar**,
**URL qisqartirgichlar**, havola oʻrnida **IP manzil**. [E2|SRC-090]

**Manzil talablari** ham bor: profil rasmi **va** toʻliq tavsif, ishlaydigan va
**faol** manzil, bot buyruqlarga javob berishi (M30-012). [E2|SRC-090]

**Mavzu taqiqlari — 12 toifa** (M30-011): jinsiy kontent, nafrat, mualliflik
huquqi, chalgʻituvchi reklama, **siyosat va din**, **qimor**, zararli moliyaviy
mahsulotlar, sertifikatsiz tibbiyot, **alkogol/tamaki/giyohvandlik**, **qurol**,
malware, qonuniyligi shubhali mahsulotlar. [E2|SRC-090]

### Oʻrta: video reklamalarning **vaqt mantigʻi**

Bu qism eng koʻp savol tugʻdiradi, shuning uchun qoidalarni bir joyga yigʻamiz: [E2|SRC-088]

```
video boshlandi
   ↓ start_delay soniya
1-reklama koʻrsatiladi
   ↓ min_display_duration  → foydalanuvchi qoʻlda yashira oladi
   ↓ max_display_duration  → avtomatik yashiriladi
   ↓ between_delay
2-reklama …
```

Ikki muhim nuans:
- **video pauza qilinsa, taymerlar ham pauza qiladi**;
- boshqa videoga oʻtish **yangi reklama soʻrovini yubormaydi** — reklama
  **pleyerga** bogʻlangan, videoga emas.

### Oʻrta: kanal egasi uchun **50%** — va uning sharti

Uch manba bir xil sonni beradi: ad daromadining **50%** kanal/bot egasiga
boradi. [E2|SRC-088, SRC-089, SRC-081 · LIM-106]

**Lekin ToS ni oʻqimasdan bu sonni kafolat deb tushunish xato:** [E2|SRC-081]
- ulush **haqiqiy koʻrishlar** va **mos kanallar** uchun;
- **istalgan vaqtda, ogohlantirmasdan oʻzgarishi** mumkin;
- bu **xizmat uchun toʻlov emas**, Telegramning **ixtiyoriy ragʻbati** va u
  **toʻxtatilishi** mumkin.

Shuning uchun M30-009 kartasi «50% — **joriy** ragʻbat, shartnomaviy kafolat emas»
degan xulosa bilan tugaydi.

### Ilgʻor: raqamlar bilan ishlash

| Fakt | Qiymat | Manba |
|---|---|---|
| Reklama matni | **160 belgi** | SRC-090 |
| Homiylik xabari keshi | **5 daqiqa** | SRC-088 |
| Daromad ulushi | **50%** | SRC-088, SRC-089, SRC-081 |
| Stars → reklama krediti | **1 Star = 0.02 USD** | SRC-081 |
| Ijodkor Starsining amal muddati | **3 yil** | SRC-081 |
| Reklamani cheklash uchun boost | **50-daraja** (standart) | SRC-087 |
| Uchinchi tomon ilovalari majburiyati | **2022-01-01** | SRC-088 |

**Diqqat:** boost darajasi `api/config` dagi **standart** qiymat — jonli server
qiymati boshqa boʻlishi mumkin (VR-046).

### Ilgʻor: maxfiylik va shaffoflik qatlami

1. **Maqsadlash kanal boʻyicha**, odam boʻyicha emas: reklamachi kanallarni
   koʻrsatadi. [E2|SRC-089]
2. Telegram **shaxsiy chatlar mazmuni va kontaktlarni** maqsadlash uchun
   **ishlatmaydi**. [E2|SRC-089]
3. **«Sponsor info»** bandi — kim reklama berganini koʻrish huquqi. [E2|SRC-088]
4. Tashqi havola **tasdiq soʻroqi** bilan ochiladi; Telegramning oʻz domenlari
   istisno. [E2|SRC-088]
5. Reklamalarni **butunlay oʻchirish** — Premium imkoniyati. [E2|SRC-088]

### Ilgʻor: uchinchi tomon mijozlari uchun iqtisodiy shart

**2022-yil 1-yanvardan** kanal kontentini koʻrsatadigan uchinchi tomon ilovalari
rasmiy homiylik xabarlarini **koʻrsatishi shart**, aks holda **uzib qoʻyiladi**;
shu bilan birga **API bepul** qoladi va ishlab chiquvchilar oʻz monetizatsiyasini
**oshkor qilgan holda** qoʻllashi mumkin. [E2|SRC-088 · LIM-110]

Bu M20 va M48 dagi «rasmiy boʻlmagan mijoz» masalasining iqtisodiy asosi.

### Nima bu modulda YOʻQ

- **Reklama sotib olish qoʻllanmasi**, byudjet maslahati yoki narx prognozi
  (H13 + moliyaviy maslahat berilmaydi).
- **Ad platformasi ToS si** (`ads.telegram.org/tos`) — havoladan **topildi**, lekin
  bu modulda **oʻqilmadi**, shuning uchun unga havola berilmaydi.
- **Boostlar** → **M31** · **Stars balansi** → **M27** · **TON/Gram** → **M29** ·
  **kanal statistikasi** → **M46** · **Premium** → **M10**.


### [features.md]

## M30 — TELEGRAM ADVERTISING · funksiya kartalari

**Sana:** 2026-11-26 · **Dalil:** E2 (rasmiy hujjatlar, Ad platformasi va ikki ToS)
**Yangi manbalar:** SRC-088, SRC-089, SRC-090 · **Qayta ishlatilgan:** SRC-071, SRC-081, SRC-087
**Manfiy natija:** SRC-091 (soft-404), SRC-092 (yoʻnaltirish tuzogʻi)
**Limitlar:** LIM-103 … LIM-110

> **H13.** Bu modulda **reklama sotib olinmadi**, Ad platformasiga **kirilmadi**,
> hech qanday toʻlov qilinmadi. Hammasi **hujjat** asosida.
>
> **Doira:** homiylik xabarlarining **texnik** qoidalari, Ad platformasining
> **rasmiy qoidalari** va **daromad ulashish**. Boost →**M31** · Stars va
> balans →**M27** · TON →**M29** · statistika →**M46**.

---

#### M30-001 · Homiylik xabari nima va **qayerda** chiqadi
Reklama Telegramda **homiylik xabari** (sponsored message) shaklida koʻrsatiladi.
Mijoz har safar kanal yoki bot chatini ochganda `messages.getSponsoredMessages`
chaqiradi va natijani **5 daqiqa** keshlaydi. [E2|SRC-088 · LIM-105]

**Koʻrsatish joyi qat’iy belgilangan:** [E2|SRC-088]
- **kanalda** — barcha postlardan **pastda**, foydalanuvchi **oxirgi xabardan ham
  pastga** aylantirgandan keyin;
- **botda** — chat **ustida**, amal paneli (action bar) koʻrinishida.

Ya’ni homiylik xabari **xabarlar oqimiga aralashmaydi** va **shaxsiy chatlarda
yoʻq** — faqat kanal va bot kontekstida.

**Limitlar:** LIM-105 · **Rasmiy manbalar:** SRC-088 · **Bogʻliq:** M06, M07

---

#### M30-002 · Homiylik xabarining tuzilishi
Kanal reklamasi quyidagilardan iborat: [E2|SRC-088]

| Qism | Tafsilot |
|---|---|
| sarlavha | `title` |
| matn | `message` + `entities` |
| media | ixtiyoriy; bosilganda havola ochiladi, videoni kattalashtirish **alohida** tugma bilan |
| tugma | `button_text`, bosilganda `url` ochiladi |
| profil rasmi | `photo` flagi boʻlsa, guruh xabarlari kabi «pufak» koʻrsatiladi |

**«Sponsored» emas, «Recommended»:** `recommended` flagi oʻrnatilgan boʻlsa, xabar
**«Tavsiya etilgan»** deb belgilanadi. [E2|SRC-088]

**«Sponsor info»:** `sponsor_info` yoki `additional_info` flaglari boʻlsa, kontekst
menyusida **homiy haqida** ma’lumot koʻrsatadigan band boʻlishi **shart**. [E2|SRC-088]

**Rasmiy manbalar:** SRC-088 · **Bogʻliq:** M02 (shaffoflik)

---

#### M30-003 · Havola ochishdan oldin **tasdiq soʻroqi** — va istisnolar
Homiylik xabaridagi havolani ochishdan oldin mijoz **tasdiq soʻrashi kerak**.
Istisno — host Telegramning **oʻz** domenlariga mos kelsa, tasdiq soʻralmaydi va
deep link **ilova ichida** ochiladi. [E2|SRC-088]

Hujjatdagi istisno roʻyxati: `telegram.org`, `telegram.me`, `telegram.dog`,
`t.me`, `telegra.ph` / `te.legra.ph`, `graph.org`, `fragment.com`,
`telesco.pe`. [E2|SRC-088]

**Xavfsizlik ma’nosi:** tashqi havola har doim **ogohlantirish bilan** ochiladi —
ya’ni «bosdim va darhol saytga tushdim» holati reklama uchun **normal emas** (M45).

**Rasmiy manbalar:** SRC-088 · **Bogʻliq:** M45, M24

---

#### M30-004 · **Video reklamalar**: vaqt hisobi qanday ishlaydi
Foydalanuvchi kanal videosini **toʻliq ekranda** koʻrsa, pleyer ichida kichik
boksda reklama koʻrsatiladi. Qoidalar juda aniq: [E2|SRC-088]

- reklamalar **faqat matnli** boʻladi;
- birinchi reklama video **`start_delay`** soniya oʻynagandan keyin chiqadi;
- har bir reklama **`max_display_duration`** soniya koʻrsatiladi, soʻng **avtomatik**
  yashiriladi;
- foydalanuvchi uni **`min_display_duration`** soniyadan keyin **qoʻlda** yashira
  oladi;
- keyingi reklama oldingisi yashirilgandan **`between_delay`** soniya keyin chiqadi;
- **video pauza qilinsa, barcha taymerlar ham pauza qiladi**;
- chapga/oʻngga surib **boshqa videoga** oʻtish **yangi soʻrov yubormaydi** va
  taymerlarni **buzmaydi** — reklama **videoga emas, pleyerga** bogʻlangan.

**Amaliy xulosa:** «videoni oʻtkazib yuborib reklamadan qutulish» ishlamaydi, chunki
hisob pleyer bilan ketadi.

**Rasmiy manbalar:** SRC-088 · **Bogʻliq:** M06, M32 (translyatsiya)

---

#### M30-005 · **Qidiruvdagi** homiylik natijalari
Global qidiruvda **homiylik peerlari** ham koʻrsatiladi: ular `my_results` dan
**keyin**, oddiy natijalardan **oldin** joylanadi. [E2|SRC-088]

Ular oddiy homiylik xabarlari kabi muomala qiladi: «Sponsor info» yorligʻi,
koʻrish va bosish hisobi, shikoyat qilish — hammasi **bir xil** metodlar bilan
(`random_id` orqali). [E2|SRC-088]

Bu M15-013 dagi «qidiruvda homiylik natijalari boʻlishi mumkin» degan qaydning
**texnik** tushuntirishi.

**Rasmiy manbalar:** SRC-088 · **Bogʻliq:** **M15**, M06

---

#### M30-006 · Koʻrish va bosish qanday hisoblanadi
- **Koʻrish:** reklamaning **butun matni** ekranda koʻringanda
  `messages.viewSponsoredMessage` chaqiriladi (kanal reklamalarida **tugma
  hisobga olinmaydi**). [E2|SRC-088]
- **Bosish:** `messages.clickSponsoredMessage` bilan qayd etiladi. [E2|SRC-088]

**Nega muhim:** daromad **«haqiqiy koʻrishlar»** (valid impressions) soniga
bogʻlangan (M30-009) — ya’ni ekranda **toʻliq** koʻrinmagan reklama hisoblanmaydi. [E2|SRC-081]

**Rasmiy manbalar:** SRC-088, SRC-081 · **Bogʻliq:** M46

---

#### M30-007 · Homiylik xabarini **shikoyat qilish** va yashirish
Faqat `can_report` flagi boʻlgan reklamalar shikoyat qilinadi. Oqim: [E2|SRC-088]

1. `messages.reportSponsoredMessage` boʻsh `option` bilan chaqiriladi;
2. server **variantlar** roʻyxatini qaytaradi va foydalanuvchi tanlaydi;
3. natija uch xil boʻlishi mumkin: **shikoyat qabul qilindi** ·
   **reklamalar yashirildi** (barcha chatlarda) · **variant tanlash** kerak.

Ikki xato: [E2|SRC-088]
- **`AD_EXPIRED`** — reklama eskirgan yoki topilmadi;
- **`PREMIUM_ACCOUNT_REQUIRED`** — foydalanuvchi reklamalarni **yashirishni**
  soʻradi, lekin buning uchun **Premium** kerak.

**Amaliy xulosa:** reklamalarni butunlay oʻchirish — **Premium** imkoniyati
(M10); shikoyat qilish esa hammaga ochiq.

**Rasmiy manbalar:** SRC-088 · **Bogʻliq:** M10, M45

---

#### M30-008 · Reklama matnining **qat’iy** formati
Ad platformasining rasmiy qoidalari aniq: [E2|SRC-090]

| Qoida | Qiymat |
|---|---|
| Reklama tuzilishi | **matn + tugma** (havola bilan) |
| Matn uzunligi | **160 belgi**, boʻshliqlar bilan (LIM-103) |
| Matn ichidagi havola | **koʻpi bilan 1 ta**, ixtiyoriy (LIM-104) |
| Havola formatlari | `@link`, `t.me/link`, `t.me/link/123` |
| Ikki havola | **bir xil manzilga** olib borishi shart |

**Taqiqlangan** (tahririyat talablari): soʻkish va yopilgan soʻkish (`f—k`),
noaniq yoki juda umumiy ta’rif, soʻz takrori, **CaPiTaLiZaTiOn**, `s p a c i n g`,
`s,y,m,b,o,l,s`, Unicode/ASCII art, emojilarning **haddan ziyod** ishlatilishi,
**qatorga oʻtish, bullet va raqamli roʻyxatlar**. [E2|SRC-090]

**Havolada taqiqlangan:** bir nechta havola, **URL qisqartirgichlar**, havola
oʻrnida **IP manzil** — hatto ular haqiqiy manzilga olib borsa ham. [E2|SRC-090]

**Limitlar:** LIM-103, LIM-104 · **Rasmiy manbalar:** SRC-090

---

#### M30-009 · Daromad ulashish: **50%** — lekin shartlar bilan
Uch manba bir xil sonni beradi: kanal va bot egalari ularning kanalida
koʻrsatilgan reklamalardan tushgan daromadning **50%** ini oladi. [E2|SRC-088, SRC-089, SRC-081 · LIM-106]

**Lekin ToS ni oʻqish shart** — u uch muhim shartni qoʻyadi: [E2|SRC-081]
1. ulush **«haqiqiy koʻrishlar»** (valid impressions) soniga va **mos (eligible)**
   kanallarga bogʻlangan;
2. **ulush miqdori istalgan vaqtda, ogohlantirmasdan oʻzgarishi mumkin**; miqdorni
   va yechish usulini **Telegram oʻz xohishiga koʻra** belgilaydi;
3. bu mukofotlar **xizmat uchun toʻlov emas** — ular Telegramning **ixtiyoriy**
   ragʻbatidir va **istalgan vaqtda toʻxtatilishi** mumkin.

**Amaliy xulosa:** 50% — **joriy** ragʻbat, **shartnomaviy kafolat emas**.

**Limitlar:** LIM-106 · **Rasmiy manbalar:** SRC-088, SRC-089, SRC-081 · **Bogʻliq:** M27, M29

---

#### M30-010 · Ad platformasi: kim, nimani va qanday maqsadlaydi
Platformaning oʻz sahifasidagi faktlar: [E2|SRC-089]

- **har kim** reklama joylashi mumkin;
- maqsadlash **aniq kanallar** boʻyicha — reklamachi kanallarni oʻzi koʻrsatadi;
- **maxfiylik:** Telegram maqsadlash yoki boshqa tijorat maqsadlarida **shaxsiy
  chatlar mazmuni va kontaktlar roʻyxatini ishlatmaydi**;
- toʻlov **Gram** kriptovalyutasi bilan amalga oshiriladi;
- sahifa miqyosni ham koʻrsatadi: **1 mlrd** foydalanuvchi, ommaviy kanallarda
  oyiga **1 trln** koʻrish.

ToS buni tasdiqlaydi: reklamalar **reklamachi tanlagan mos kanallarda**
koʻrsatiladi. [E2|SRC-081]

**Rasmiy manbalar:** SRC-089, SRC-081 · **Bogʻliq:** M02 (maxfiylik), M29 (Gram)

---

#### M30-011 · Reklama **taqiqlangan** mavzular (12 toifa)
Qoidalar hujjati taqiqlangan kontentni **12** toifaga boʻladi: [E2|SRC-090]

1. ochiq-oydin, shokga soluvchi yoki **jinsiy** kontent;
2. **nafrat**, zoʻravonlik, ta’qib;
3. **uchinchi tomon huquqlari** (mualliflik va brend);
4. **yolgʻon**, chalgʻituvchi yoki talonchi reklama;
5. **siyosiy** reklama, nozik mavzular, **din**;
6. **qimor**;
7. yolgʻon yoki zararli **moliyaviy** mahsulot va xizmatlar;
8. **sertifikatlanmagan tibbiy** xizmatlar, dori va qoʻshimchalar;
9. **giyohvand moddalar, alkogol, tamaki**;
10. **qurol**, oʻqotar qurol, portlovchi moddalar, oʻq-dori;
11. **spam dasturlari, malware, hacking**;
12. **qonuniyligi shubhali** mahsulotlar.

Shuningdek reklamachi **javobgar** ekani va toʻrt hujjatga **bir vaqtda** rioya
qilishi kerakligi yozilgan: bu qoidalar, Ad platformasi ToS si, Telegram ToS si va
Maxfiylik siyosati. [E2|SRC-090]

**Rasmiy manbalar:** SRC-090 · **Bogʻliq:** M21 (ToS), M45

---

#### M30-012 · Manzil (destination) talablari
Reklama **qayerga** olib borishi ham tekshiriladi: [E2|SRC-090]

- reklama qilinayotgan kanal, bot yoki akkauntda **profil rasmi** **va** toʻliq
  **«about»/tavsif** boʻlishi shart;
- manzil **ishlaydigan**, texnik jihatdan **toʻliq** va **faol** boʻlishi kerak;
  **bot buyruqlarga toʻgʻri javob berishi** shart;
- qoidalar alohida band bilan **nomuvofiq manzillar**, **kontent manipulyatsiyasi**,
  **boʻsh manzillar**, **manzil uslubi**, **til nomuvofiqligi** va **kalit soʻz
  talablarini** ham belgilaydi.

**Amaliy xulosa:** «reklama yoqmadi» emas, «manzil talabga mos emas» — rad etishning
eng koʻp uchraydigan sababi shu boʻlishi mumkin.

**Rasmiy manbalar:** SRC-090 · **Bogʻliq:** M06, M07

---

#### M30-013 · Stars bilan reklama: **1 Star = 0.02 USD** krediti
Kanal oʻz Stars balansi bilan **oʻsha** kanal uchun reklama joylashi mumkin
(M27-014 da **30% chegirma** deb berilgan maxsus kurs). [E2|SRC-071]

ToS esa aniq sonni beradi: reklama uchun ishlatilganda balansdagi **har bir Star
0.02 USD** reklama kreditiga teng; bu qiymat **vaqtinchalik aksiyalar yoki bozor
sharoitlariga** qarab **oʻzgarishi mumkin**. [E2|SRC-081 · LIM-107]

Shart: kanalning kontenti, nomi va brendi **Ad qoidalariga mos** boʻlishi kerak va
reklama joylash bilan siz **Ad platformasi ToS siga** ham boʻysunasiz. [E2|SRC-081]

**Limitlar:** LIM-107 · **Rasmiy manbalar:** SRC-081, SRC-071 · **Bogʻliq:** M27-014

---

#### M30-014 · Ijodkor Starsining **3 yillik** amal muddati
Kontent uchun olingan Stars **olingan sanadan 3 yil** amal qiladi. Shu muddat
ichida mukofot sifatida ishlatilmasa, ular **yoʻqolgan** hisoblanadi va balansdan
**yechib olinadi**. [E2|SRC-081 · LIM-108]

Bu M28-018 dagi «yechilmagan mukofotlarga tugash sanasi qoʻyilishi mumkin» degan
umumiy qaydning **aniq soni**.

**Limitlar:** LIM-108 · **Rasmiy manbalar:** SRC-081 · **Bogʻliq:** M28-018, M27

---

#### M30-015 · Oʻz kanalida reklamani **cheklash**: boost darajasi **50**
`api/config` standart obyektida **`channel_restrict_sponsored_level_min`** kaliti
bor va uning standart qiymati **50**. [E2|SRC-087 · LIM-109]

Ya’ni kanal egasi oʻz kanalida homiylik xabarlarini cheklash imkoniyatini
**boost darajasi 50** ga yetganda oladi. **Diqqat:** bu **standart** qiymat —
jonli server qiymati boshqa boʻlishi mumkin (VR-046).

**Limitlar:** LIM-109 · **Rasmiy manbalar:** SRC-087 · **Bogʻliq:** **M31** (boostlar), M06

---

#### M30-016 · Uchinchi tomon ilovalari uchun **majburiyat**
Hujjat buni ochiq yozadi: Telegram API dan foydalanadigan va foydalanuvchiga
**kanal kontentini** koʻrsatadigan uchinchi tomon ilovalari **2022-yil 1-yanvardan**
rasmiy homiylik xabarlarini **qoʻllab-quvvatlashi va toʻgʻri koʻrsatishi shart**;
aks holda ular **uzib qoʻyiladi**. [E2|SRC-088 · LIM-110]

Shu bilan birga: [E2|SRC-088]
- **API bepul** boʻlib qoladi;
- ishlab chiquvchilar **oʻz** reklamasi yoki boshqa qonuniy yoʻllar bilan daromad
  olishi mumkin — lekin barcha monetizatsiya usullari ilova doʻkonidagi tavsifda
  **koʻrinadigan joyda** aytilishi shart.

**Nega bu muhim:** M20/M48 dagi «rasmiy boʻlmagan mijoz» masalasining **iqtisodiy**
asosi shu.

**Limitlar:** LIM-110 · **Rasmiy manbalar:** SRC-088 · **Bogʻliq:** **M48**, M20, M21

---

#### M30-017 · Sinov kanali: reklamani **xavfsiz** koʻrish
Hujjat alohida sinov kanalini koʻrsatadi: **`t.me/SecretAdTestChannel`** —
tizim bu kanal uchun **har doim** homiylik xabari qaytaradi (kanal, kanaldagi
muayyan xabar yoki start parametri bilan bot reklamasi). [E2|SRC-088]

**Loyiha uchun ma’nosi:** homiylik xabarining koʻrinishini **reklama sotib olmasdan**
va boshqa odamlarning kanallariga kirmasdan kuzatish mumkin (mashqlarga kiritildi).

**Rasmiy manbalar:** SRC-088 · **Bogʻliq:** M49 (sinov)

---

#### M30-018 · Manfiy natija: soft-404 va **yana bir** yoʻnaltirish tuzogʻi
| Sinab koʻrilgan | Natija |
|---|---|
| `core.telegram.org/api/ads` | **soft-404** → SRC-091 |
| `telegram.org/tos/ads` | **yoʻnaltirish tuzogʻi** → SRC-092 (yakuniy URL: `telegram.org/tos/<til>`) |
| `promote.telegram.org/` | **yoʻnaltirish**, lekin **haqiqiy**: `ads.telegram.org` (SRC-089) |

**Uch bosqichli tekshiruv** (VR-044) uchala holatni ham ajratdi: HTTP holati →
sarlavha → **yakuniy URL**. `promote.*` sahifasi yoʻnaltirilgan boʻlsa-da,
**maqsadli** hujjatga olib bordi, shuning uchun u **tuzoq emas** — registrda
asosiy manzil `ads.telegram.org` deb yozildi.

**Ad platformasi ToS si** (`ads.telegram.org/tos`) havoladan topildi, lekin bu
modulda **oʻqilmadi** — shuning uchun unga **havola berilmaydi**.

**Rasmiy manbalar:** SRC-091, SRC-092 · **Bogʻliq:** M49

---

### Qoplama (section 15)
Sponsored messages → M30-001 … M30-003 · Video ads → M30-004 ·
Search ads → M30-005 →M15 · Impressions & clicks → M30-006 →M46 ·
Reporting & hiding ads → M30-007 →M10 · Ad format rules → M30-008 ·
Revenue sharing → M30-009 →M27 · Ad Platform & targeting → M30-010 ·
Prohibited content → M30-011 · Destination rules → M30-012 ·
Ads paid with Stars → M30-013 →M27 · Star expiry → M30-014 →M28 ·
Restricting ads in own channel → M30-015 →M31 ·
Third-party app obligation → M30-016 →M48 · Test channel → M30-017 →M49 ·
Source verification → M30-018.


### [practical_examples.md]

## M30 — amaliy mashqlar

> **H13.** Reklama sotib olish, Ad platformasiga kirish va toʻlov qilish — **men
> bajarmaydigan** amallar va mashqlarda ham **taklif qilinmaydi**. Byudjet yoki
> narx maslahati **berilmaydi**.
>
> **H7:** boshqa odamlarning kanallarida kuzatuv oʻtkazilmaydi; shuning uchun
> birinchi mashq **rasmiy sinov kanalidan** foydalanadi.

---

### Boshlangʻich — «Homiylik xabarini xavfsiz koʻrish» (sinov kanali)

**Maqsad:** reklamaning koʻrinishini **hech narsa sotib olmasdan** koʻrish.

Hujjat maxsus sinov kanalini beradi: **`t.me/SecretAdTestChannel`** — tizim bu
kanal uchun **har doim** homiylik xabari qaytaradi. [E2|SRC-088]

1. Kanalni oching va **oxirgi xabardan ham pastga** aylantiring. · **T0**
2. Homiylik xabarini toping va uning tuzilishini tekshiring (M30-002):
   sarlavha · matn · ixtiyoriy media · **tugma**.
3. Kontekst menyusini oching: **«Sponsor info»** bandi bormi?
4. **Tugmani bosmang** — bu kuzatuv mashqi.

**Kutilgan natija:** reklama **xabarlar oqimiga aralashmaydi**, u roʻyxatning
oxirida.
**Nega bu mashq qimmatli:** keyinchalik **haqiqiy** reklamani tanib olasiz va
«bu post reklamami?» degan savol tugʻilmaydi.

---

### Boshlangʻich — «Tasdiq soʻroqini tekshirish» (xavfsizlik)

**Maqsad:** M30-003 ni tushunish.

1. Sinov kanalidagi reklamaning tugmasidagi **havolaga** qarang (bosmasdan).
2. Savol: host `t.me` yoki `telegram.org` boʻlsa, mijoz tasdiq soʻraydimi?
3. Hujjatdagi istisno roʻyxatini oʻqing (M30-003).

**Javob:** Telegramning oʻz domenlari (`t.me`, `telegram.org`, `telegra.ph`,
`graph.org`, `fragment.com`, `telesco.pe` va boshqalar) uchun tasdiq
**soʻralmaydi**; **boshqa** har qanday havola uchun **soʻraladi**. [E2|SRC-088]
**Xavfsizlik xulosasi:** reklamani bosib **darhol** notanish saytga tushsangiz —
bu normal xatti-harakat **emas** (M45).

---

### Oʻrta — «160 belgi mashqi» (reklamachi nuqtai nazari)

**Maqsad:** format qoidalarini **yozishdan oldin** oʻzlashtirish.
**Diqqat:** bu mashqda **hech narsa yuborilmaydi** — faqat matn yoziladi.

1. Oʻzingizning (yoki xayoliy) kanalingiz uchun reklama matnini yozing: **160
   belgidan** oshmasin, boʻshliqlar ham hisobga olinadi. [E2|SRC-090 · LIM-103]
2. Matnni M30-008 dagi **taqiqlar** roʻyxati bilan solishtiring: qatorga oʻtish
   bormi? roʻyxat? koʻp emoji? **CaPiTaLiZaTiOn**?
3. Havolani tekshiring: matnda **nechta** havola bor? Format toʻgʻrimi
   (`@link`, `t.me/link`)? U **URL ustidagi** manzil bilan **bir xilmi**?
4. Belgilarni sanab chiqing (matn muharririda).

**Kutilgan natija:** koʻpchilik birinchi urinishda **uch** qoidani buzadi —
qatorga oʻtish, emoji va ikkinchi havola.

---

### Oʻrta — «Manzilni tekshirish» (rad etishning oldini olish)

**Maqsad:** M30-012 dagi talablarni oʻz kanalingizga qoʻllash.

Oʻz kanalingiz yoki botingizni **reklamachi koʻzi bilan** tekshiring: [E2|SRC-090]

| Talab | Sizda bormi? |
|---|---|
| Profil rasmi | ? |
| Toʻliq «about» / tavsif | ? |
| Manzil **faol** va yangi kontent bor | ? |
| Bot buyruqlarga **toʻgʻri** javob beradi | ? |
| Til mos (reklama tili ↔ kanal tili) | ? |

**Kutilgan natija:** rad etish sabablarining koʻpi **kontentda emas, profilda**
boʻlib chiqadi.
**Qaytarish:** profil tahrirlari **T1** — qaytarish oson.

---

### Ilgʻor — «50% ni toʻgʻri oʻqish» (hujjat tahlili)

**Maqsad:** son bilan **shart** orasidagi farqni koʻrish.

1. Uch manbada bir xil sonni toping: `api/sponsored-messages`,
   `ads.telegram.org`, ToS 2.1. [E2|SRC-088, SRC-089, SRC-081]
2. Faqat **ToS 2.1** da boʻlgan **uch** shartni yozib oling (M30-009).
3. Savolga javob bering: 50% — **kafolatmi** yoki **ragʻbatmi**?

**Javob:** ToS ga koʻra bu **ixtiyoriy ragʻbat**: miqdor istalgan vaqtda
**ogohlantirmasdan** oʻzgarishi mumkin va bu **xizmat uchun toʻlov emas**. [E2|SRC-081]
**Saboq:** raqamni **shartlari bilan** oʻqish — loyihaning asosiy usuli.

---

### Ilgʻor — «Mukofot muddatlarini rejaga qoʻshish»

**Maqsad:** M30-014 va M28-017 dagi sonlarni birga ishlatish.

1. Uchta sonni yozib qoʻying: **Stars 3 yil** amal qiladi (LIM-108) ·
   **Star mukofotlari 21 kun** keyin yechiladi (LIM-090) · **Gram 2 kun**
   (LIM-089). [E2|SRC-081]
2. Savol: Stars ni **reklama** uchun ishlatish (1 Star = 0.02 USD krediti) yoki
   **yechib olish** — qaysi biri sizning holatingizda ma’noli?

> **Men javob bermayman:** bu **moliyaviy qaror** va loyiha maslahat bermaydi
> (H13). Mashqning maqsadi — **muddatlarni** bilib qoʻyish, chunki ularni
> oʻtkazib yuborish Starsning **yoʻqolishiga** olib keladi. [E2|SRC-081]

---

### Ilgʻor — «Uchinchi tomon mijozi va reklama» (tanqidiy oʻqish)

**Maqsad:** M30-016 ni M20/M48 bilan bogʻlash.

1. M30-016 kartasini oʻqing: majburiyat **qachondan** va **kimga** tegishli?
2. Savol: rasmiy boʻlmagan mijozda reklama **koʻrinmasa**, bu nimani bildiradi?
3. Hujjatdagi ikki qoʻshimcha shartni toping (API bepul; monetizatsiya
   **oshkor** qilinishi shart). [E2|SRC-088]

**Javob (2-savol):** ilova **qoidani buzayotgan** boʻlishi mumkin — va hujjat
bunday ilovalar **uzib qoʻyilishini** yozadi. Ya’ni «reklamasiz mijoz» uzoq
muddatda **ishonchsiz** tanlov.


### [quiz.md]

## M30 — test (12 savol)

1. Homiylik xabari **qaysi** joylarda koʻrsatiladi?
2. Mijoz homiylik xabarlari natijasini qancha vaqt keshlaydi?
3. Kanal reklamasi roʻyxatning **qayerida** turadi?
4. Reklama havolasini ochishdan oldin tasdiq soʻraladimi? Istisno bormi?
5. Video reklamalarda video **pauza** qilinsa, taymerlar nima boʻladi?
6. Reklama **koʻrilgan** deb qachon hisoblanadi?
7. Reklamalarni butunlay yashirish uchun nima kerak?
8. Reklama matni uzunligi qancha va matn ichida nechta havolaga ruxsat?
9. Kanal egasi ad daromadining qancha ulushini oladi — va bu **kafolatmi**?
10. Stars reklama uchun ishlatilganda bitta Star qancha turadi?
11. Kontent uchun olingan Stars qancha vaqt amal qiladi?
12. Uchinchi tomon ilovalari uchun qanday majburiyat bor va qachondan?

---

### Javoblar kaliti

1. **Kanalda** (postlardan pastda), **bot chatida** (chat ustida, amal paneli
   koʻrinishida), **toʻliq ekranli videoda** va **global qidiruv** natijalarida.
   Shaxsiy chat va guruhlarda hujjat reklamani tavsiflamaydi.
   [M30-001, M30-004, M30-005 · SRC-088]
2. **5 daqiqa** — `messages.getSponsoredMessages` natijasi shu muddatga
   keshlanishi shart. [M30-001 · LIM-105]
3. **Barcha postlardan pastda**, foydalanuvchi **oxirgi xabardan ham pastga**
   aylantirgandan keyin. [M30-001 · SRC-088]
4. **Ha**, tasdiq soʻroqi **shart**. **Istisno:** host Telegramning oʻz
   domenlariga mos kelsa (`t.me`, `telegram.org`, `telegra.ph`, `graph.org`,
   `fragment.com`, `telesco.pe` va boshqalar) — bunda tasdiq soʻralmaydi va deep
   link ilova ichida ochiladi. [M30-003 · SRC-088]
5. **Barcha taymerlar ham pauza qiladi.** Boshqa videoga oʻtish esa **yangi soʻrov
   yubormaydi** — reklama **pleyerga** bogʻlangan, videoga emas. [M30-004 · SRC-088]
6. Reklamaning **butun matni** ekranda koʻringanda (kanal reklamalarida **tugma
   hisobga olinmaydi**) — shunda `viewSponsoredMessage` chaqiriladi.
   [M30-006 · SRC-088]
7. **Telegram Premium.** Foydalanuvchi yashirishni soʻrasa va Premium boʻlmasa,
   server **`PREMIUM_ACCOUNT_REQUIRED`** xatosini qaytaradi. Shikoyat qilish esa
   hammaga ochiq (`can_report` flagi boʻlsa). [M30-007 · SRC-088]
8. Matn **160 belgi** (boʻshliqlar bilan); matn ichida **koʻpi bilan bitta**
   ixtiyoriy havola va u URL maydonidagi manzil bilan **bir xil** boʻlishi shart.
   URL qisqartirgich va IP manzil **taqiqlangan**. [M30-008 · LIM-103, LIM-104]
9. **50%**. Lekin bu **kafolat emas:** ToS ga koʻra ulush **haqiqiy koʻrishlar** va
   **mos kanallar** uchun; **istalgan vaqtda ogohlantirmasdan oʻzgarishi** mumkin;
   va bu **xizmat uchun toʻlov emas** — Telegramning **ixtiyoriy ragʻbati**, u
   **toʻxtatilishi** mumkin. [M30-009 · LIM-106, SRC-081]
10. **0.02 USD** reklama krediti; bu qiymat aksiyalar yoki bozor sharoitlariga
    qarab **oʻzgarishi** mumkin. [M30-013 · LIM-107]
11. **3 yil** (olingan sanadan). Shu muddatda ishlatilmasa, ular **yoʻqolgan**
    hisoblanadi va balansdan yechiladi. [M30-014 · LIM-108]
12. Kanal kontentini koʻrsatadigan uchinchi tomon ilovalari **2022-yil
    1-yanvardan** rasmiy homiylik xabarlarini **koʻrsatishi shart**, aks holda
    **uzib qoʻyiladi**. API **bepul** qoladi; oʻz monetizatsiyasi **oshkor
    qilinishi** shart. [M30-016 · LIM-110]


### [references.md]

## M30 — Rasmiy manbalar (References)

> Hammasi Tier A (Telegramning oʻz hujjatlari va platformasi). Registrda:
> `ASSETS/sources.csv`. **H13 qaydi:** reklama sotib olinmadi, platformaga
> kirilmadi.

### Yangi manbalar

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-088 | https://core.telegram.org/api/sponsored-messages | Koʻrsatish qoidalari va **5 daqiqalik kesh**, xabar tuzilishi, **tasdiq soʻroqi** va Telegram domenlari istisnosi, **video reklamalar** vaqt mantigʻi, **qidiruvdagi** homiylik natijalari, koʻrish va bosish hisobi, shikoyat oqimi va `PREMIUM_ACCOUNT_REQUIRED`, **50%** daromad ulashish, **sinov kanali**, uchinchi tomon ilovalari majburiyati | Oʻqildi 2026-11-26 (HTTP 200, «Sponsored messages») |
| SRC-089 | https://ads.telegram.org/ | Ad platformasi sahifasi: **160 belgi**, **kanal boʻyicha** maqsadlash, shaxsiy chat va kontaktlarning ishlatilmasligi, **50%** ulush, **Gram** bilan toʻlov, miqyos (1 mlrd foydalanuvchi, 1 trln koʻrish) | Oʻqildi 2026-11-26 (HTTP 200, «Telegram Ads»). **`promote.telegram.org` shu manzilga yoʻnaltiradi** |
| SRC-090 | https://ads.telegram.org/guidelines | **Ad Policies and Guidelines**: format va tahririyat talablari, havola formati va taqiqlari, **manzil** talablari, **12 toifa** taqiqlangan kontent, reklamachining javobgarligi | Oʻqildi 2026-11-26 (HTTP 200). **URL havoladan olindi** (`tos/content-creator-rewards`), taxmin qilinmadi — VR-044 qoidasi |

### Qayta ishlatilgan manbalar

| ID | M30 da nima uchun |
|---|---|
| SRC-081 (`tos/content-creator-rewards`) | **2.1** — daromad ulashishning uch sharti · **4.3** — **1 Star = 0.02 USD** reklama krediti · **4.7** — Starsning **3 yillik** amal muddati |
| SRC-071 (`api/stars`) | Stars bilan reklama toʻlovi va **30% chegirma** (M27-014) |
| SRC-087 (`api/config`) | `channel_restrict_sponsored_level_min` standart qiymati = **50** |

### Manfiy natija

| ID | URL | Turi |
|---|---|---|
| SRC-091 | https://core.telegram.org/api/ads | **soft-404** (sarlavha «Page not found») |
| SRC-092 | https://telegram.org/tos/ads | **yoʻnaltirish tuzogʻi** — yakuniy URL `telegram.org/tos/<til>` |

**Uch bosqichli tekshiruv ishladi** (VR-044): HTTP holati → sarlavha → **yakuniy
URL**. Shu usul bilan `promote.telegram.org` ning yoʻnaltirishi **tuzoq emasligi**
ham aniqlandi — u **maqsadli** hujjatga (`ads.telegram.org`) olib boradi.

### Havoladan topilgan, lekin **oʻqilmagan**
- **`ads.telegram.org/tos`** — Ad platformasi Xizmat shartlari. ToS 4.3 unga havola
  qiladi, lekin bu modulda **oʻqilmadi**, shuning uchun unga **havola berilmaydi**
  va undan hech qanday da’vo olinmadi.

### Tasdiqlangan (E2)
Homiylik xabarining ikki asosiy joyi va keshi · tuzilishi va «Recommended»
belgisi · «Sponsor info» bandining majburiyligi · tasdiq soʻroqi va domen
istisnolari · video reklamalarning `start_delay` / `min_` / `max_display_duration` /
`between_delay` mantigʻi va taymerlarning pauza bilan toʻxtashi · reklamaning
**pleyerga** bogʻlanishi · qidiruvdagi homiylik peerlari va ularning joylashuvi ·
koʻrishning «butun matn» sharti · shikoyat oqimi, `AD_EXPIRED` va
`PREMIUM_ACCOUNT_REQUIRED` · **160 belgi** va bitta havola qoidasi · URL
qisqartirgich va IP taqiqi · tahririyat taqiqlari · manzil talablari · **12 toifa**
taqiqlangan kontent · **50%** ulash va uning **uch sharti** · kanal boʻyicha
maqsadlash va maxfiylik kafolati · **1 Star = 0.02 USD** krediti · Starsning
**3 yillik** muddati · boost **50-darajasi** (standart) · uchinchi tomon
ilovalarining **2022-01-01** majburiyati.

### NOT VERIFIED (ataylab)
- **Reklama narxi, minimal byudjet va CPM:** bu modulda oʻqilgan sahifalarda
  **yoʻq**; ular Ad platformasiga **kirishni** talab qiladi (H13 — kirilmadi).
- **Video reklamalarning `start_delay` / `between_delay` qiymatlari:** hujjat
  **misol** beradi (5 va 10), lekin bu **haqiqiy** qiymat emas — u serverdan keladi.
- **`channel_restrict_sponsored_level_min` ning jonli qiymati:** 50 — faqat
  **standart** (VR-046).
- **Ad platformasi ToS si** — oʻqilmadi (yuqorida).
- **E1 yoʻq:** sinov kanalini kuzatish **mashq** sifatida foydalanuvchiga
  qoldirildi; loyihada boshqa odamlarning kanallari ochilmaydi (H7) va reklama
  sotib olinmaydi (H13).



---

## 31_BOOSTS_GIVEAWAYS — M31 — BOOSTS & GIVEAWAYS · qoʻllanma

### [guide.md]

## M31 — BOOSTS & GIVEAWAYS · qoʻllanma

**Tekshirilgan:** hujjatlar 2026-11-27 · **Dalil:** E2
**Kartalar:** `features.md` (M31-001 … M31-024) · **Manbalar:** `references.md`

> **`[DOC-ONLY]`.** Bu boʻlimdagi hech bir amal men tomonidan bajarilmadi:
> boost berilmadi, giveaway ochilmadi, Premium sovgʻa qilinmadi, Stars
> sarflanmadi (H13). Mashqlar **siz uchun** yozilgan.

---

### Boshlangʻich — boost nima va u nimaga yaraydi

**Bir qatorda:** boost — Premium foydalanuvchining kanalga beradigan ovozi;
ovozlar yigʻilib **daraja** beradi; daraja **imkoniyat** ochadi.

Uchta narsani ajratib olish kerak, chunki ular tez-tez aralashtiriladi:

| Tushuncha | Nima | Qaysi karta |
|---|---|---|
| **Boost** | bitta ovoz | M31-001 |
| **Slot** | ovoz berish *huquqi*; Premiumda bir nechta boʻladi | M31-002 |
| **Daraja** (level) | boostlar yigʻindisidan kelib chiqadigan bosqich | M31-006 |

#### Boost berish — uch qadam
1. Kanalga kiring va boost tugmasini bosing (yoki boost havolasini ochib).
2. Qaysi **slot** bilan boost berishni tanlaysiz.
3. Kanalda bir necha soniyadan keyin **xizmat xabari** paydo boʻladi (M31-012).

Premium obunasi boʻlmasa, bu oqim boshlanmaydi — API `PREMIUM_ACCOUNT_REQUIRED`
qaytaradi (M31-003).

#### Slotlar qayerdan keladi
- Premium obunasini **sotib olish** — slot beradi (nechta ekani
  **hujjatlanmagan**, M31-002).
- Birovga Premium **sovgʻa qilish** — yuboruvchiga **3 ta** qoʻshimcha slot
  (standart), qabul qiluvchiga **1 ta** (M31-002).
- **Giveawayda gʻolib boʻlish** — kanalga **4 ta** boost (standart), lekin
  ular obuna muddati tugaguncha **qotib qoladi** (M31-018).

#### Eng koʻp beriladigan savolga halol javob
> «2-darajaga chiqish uchun nechta boost kerak?»

**Rasmiy hujjatlarda bu son yoʻq** (M31-006). Uni faqat kanalning oʻzi aytadi:
boost panelida «keyingi darajaga qancha qoldi» koʻrsatiladi, bu
`next_level_boosts` qiymati (M31-005). Internetda uchraydigan jadvallar —
server qiymatining **bir kundagi** holati; ular **manba emas**.

---

### Oʻrta — darajalar jadvali va giveaway oqimi

#### Daraja nimani ochadi
`features.md` ning **M31-007** kartasida toʻliq jadval bor. Qisqa xulosa
(hammasi **standart** qiymatlar, jonli qiymat boshqa boʻlishi mumkin):

| Daraja | Kanalda ochiladi | Superguruhda ochiladi |
|---|---|---|
| **3** | avtotarjima | — |
| **4** | xabar aksent emojisi | maxsus emoji stikerpak |
| **5** | — | profil aksent emojisi |
| **6** | — | cheklanmagan transkripsiya |
| **7** | profil aksent emojisi | — |
| **8** | emoji status | emoji status |
| **9** | tayyor fon | tayyor fon |
| **10** | **oʻz** foni | **oʻz** foni |
| **50** | reklamani oʻchirish (faqat ega) | — |
| **100** | maksimal daraja | — |

**Ikki istisno:**
1. **Aksent rangi** uchun daraja **yetarli emas** — har rang paletasining oʻz
   talabi bor (`channel_min_level`, M31-007).
2. **Storylar** darajaga emas, **boost soniga** bogʻlanadi: har boost —
   kuniga **+1** story (M31-008).

#### Giveaway oʻtkazish — oqim
1. **Tekshiring:** funksiya yoqilganmi (`giveaway_gifts_purchase_available`;
   standart — **false**, M31-013).
2. **Variant tanlang:** nechta gʻolib va necha oylik Premium (M31-014).
3. **Shartlarni qoʻying:** faqat yangi obunachilar · davlatlar (max **10**) ·
   qoʻshimcha kanallar (max **10**) — M31-015.
4. **Muddat:** eng koʻp **31 kun** (standart, M31-016).
5. **Toʻlang** — oddiy toʻlov oqimi (M31-014).
6. **Yakun:** Telegram gʻoliblarni **tasodifiy** tanlaydi va natija xabarini
   yuboradi (M31-017).

#### Premium giveaway va Stars giveaway — farqi

| | Premium giveaway | Stars giveaway |
|---|---|---|
| Sovrin | obuna (oylar) | Stars (`per_user_stars`) |
| Kanalga boost | `giveaway_boosts_per_premium` (**4**) | `yearly_boosts` |
| Boost muddati | sovgʻa obunasi davomida | **1 yil** |
| Olinmagan sovrin | `unclaimed_count` — keyin nima boʻlishi **hujjatlanmagan** | shart bajarilsa **qaytariladi** |

---

### Ilgʻor — rejalashtirish, xatolar va oʻqiladigan maydonlar

#### Rejalashtirishdagi eng qimmat xato
**Gʻoliblar soni obunachilar sonidan koʻp boʻlsa**, Stars giveaway toʻliq
tarqatilmaydi va qolgani yaratuvchiga qaytariladi (M31-021). Shuning uchun
gʻoliblar sonini **hozirgi** obunachi sonidan kelib chiqib tanlang, kutilgan
oʻsishdan emas.

#### Boostni qayta ishlatish — sovitish muddati
Slotni boshqa kanalga oʻtkazish darhol ishlamaydi: `cooldown_until_date`
tugamaguncha API **420 `FLOOD_WAIT_X`** qaytaradi (M31-004). Muddat uzunligi
**hujjatlanmagan**, shuning uchun «bir hafta» kabi sonlarni aytmang — qiymatni
obyektdan oʻqing.

#### Superguruh uchun kuchli, lekin kam ishlatiladigan sozlama
`channels.setBoostsToUnblockRestrictions` — «**N boost** bergan a’zo slowmode va
standart cheklovlardan ozod». Diapazon **1–8**, oʻchirish **0** (M31-009).
Bu — faol a’zolarni ragʻbatlantirishning rasmiy yoʻli.

#### Kanal egasi uchun oʻqishga arzigulik maydonlar

| Maydon | Nega muhim |
|---|---|
| `next_level_boosts` | **yagona ishonchli** «qancha qoldi» manbasi |
| `premium_audience` | auditoriyaning Premium nisbati — boost potensiali |
| `gift_boosts` | boostning qancha qismi giveaway/sovgʻadan kelgan |
| `boosts_unrestrict` | cheklovdan ozod qilish chegarasi |
| `restricted_sponsored` | reklama oʻchirilganmi (**faqat egaga** koʻrinadi) |

#### Maxfiylik va xavfsizlik
- **Boost berganlar roʻyxati** boshqa odamlarning ismlarini koʻrsatadi — uni
  skrinshotga olmang va hujjatlarga koʻchirmang (H7, M31-011).
- **Gift code — sir.** Havolani bilgan har kim obunani olishi mumkin; kodni
  ochiq joyda yozmang (H1, M31-019).
- **Soxta giveaway** — keng tarqalgan firibgarlik naqshi. Rasmiy giveaway
  natijasi **kanalning oʻzida** xizmat xabari sifatida chiqadi va gift code
  **Telegram xizmat akkauntidan** keladi (M31-017). Shaxsiy xabarda «siz
  gʻolib boʻldingiz, havolani bosing» degan xabar — **boshqa narsa**; himoya
  naqshlari **M45** da.

#### Nima hujjatlanmagan (bu modulning halol qarzlari)
1. Har **daraja** uchun boost soni (M31-006).
2. Boostning **amal muddati** (`expires` bor, son yoʻq) (M31-011).
3. Sovitish muddatining **uzunligi** (M31-004).
4. Boost **havolasining formati** (`boost_url` bor, tuzilishi yoʻq).
5. Bitta Premium **sotib olishdagi** slot soni (M31-002).
6. Olinmagan **Premium** sovrinlarning taqdiri (M31-021).

Bu sonlarning hech biri «taxminan» koʻrsatilmadi — §5.3 boʻyicha ular
`NOT VERIFIED` boʻlib qoldi.


### [features.md]

## M31 — BOOSTS & GIVEAWAYS · funksiya kartalari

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

#### M31-001 · Boost nima va kim bera oladi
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

#### M31-002 · Boost **slotlari** — ular qayerdan keladi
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

#### M31-003 · Boost berish va ikki xato
Slotni tayinlash: `premium.applyBoost` — `slots:Vector<int>` va `peer`. [E2|SRC-093]

| Xato | Ma’nosi |
|---|---|
| `PREMIUM_ACCOUNT_REQUIRED` | akkauntda Premium obunasi yoʻq |
| `BOOST_NOT_MODIFIED` | foydalanuvchi shu kanalni **xuddi shu slotlar** bilan allaqachon boost qilgan |

[E2|SRC-093]

**Rasmiy manbalar:** SRC-093

---

#### M31-004 · Qayta tayinlash va **sovitish muddati**
Slot tayinlangandan keyin foydalanuvchi uni **darhol** boshqa kanalga
oʻtkaza olmaydi. Muddat `myBoost.cooldown_until_date` maydonida keladi; muddat
tugamagan boʻlsa, metod **420 `FLOOD_WAIT_X`** qaytaradi va `X` — qolgan
soniyalar. [E2|SRC-093]

**Nima hujjatlanmagan:** sovitish muddatining **uzunligi** sahifada
**yozilmagan** — u faqat obyekt maydonidan oʻqiladi. [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-093 · **Bogʻliq:** M24 (FLOOD_WAIT)

---

#### M31-005 · Boost holati: `premium.boostsStatus`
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

#### M31-006 · Daraja uchun **nechta boost** kerak — HUJJATLANMAGAN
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

#### M31-007 · Daraja bilan ochiladigan imkoniyatlar — **standart chegaralar**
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

#### M31-008 · Story: har boost uchun **kuniga bitta** qoʻshimcha
Boostlarning eng sodda ta’siri: «With each boost, channels and supergroups can
post **1 additional story per day**». [E2|SRC-093 · LIM-130]

Ya’ni storylar uchun **daraja** emas, **boost soni** ishlaydi — bu modulda
boshqa imkoniyatlardan **farq qiladigan** yagona mexanika.

**Eslatma:** foydalanuvchining **oʻz** story limiti boshqa narsa va u
`stories_posting` kaliti bilan boshqariladi (`enabled` / `premium` / `disabled`) —
bu **boostga bogʻliq emas**. [E2|SRC-087]

**Limitlar:** LIM-130 · **Rasmiy manbalar:** SRC-093, SRC-087 · **Bogʻliq:** M12

---

#### M31-009 · Boost bilan **cheklovlarni chetlab oʻtish** (superguruh)
`ban_users` huquqiga ega admin `channels.setBoostsToUnblockRestrictions`
chaqirib, «necha boost bergan a’zo slowmode va boshqa standart cheklovlardan
ozod boʻlishini» belgilaydi. [E2|SRC-093]

- `boosts` parametri: **1–8**, oʻchirish uchun **0**. [E2|SRC-093 · LIM-129]
- Joriy qiymat `channelFull.boosts_unrestrict` da koʻrinadi. [E2|SRC-093]

**Limitlar:** LIM-129 · **Rasmiy manbalar:** SRC-093 · **Bogʻliq:** M05 (slowmode, huquqlar)

---

#### M31-010 · Reklamani oʻchirish — faqat **ega** (→M30)
Kanal **egasi** `channels.restrictSponsoredMessages` chaqirib homiylik
xabarlarini oʻchiradi; shart — `channel_restrict_sponsored_level_min`
(standart **50**). Natija `channelFull.restricted_sponsored` da koʻrinadi va
**faqat egalarga** koʻrsatiladi. [E2|SRC-093 · LIM-109]

Toʻliq tushuntirish: **M30-015**. Daromad ulashish: **M30-011**.

**Limitlar:** LIM-109 · **Rasmiy manbalar:** SRC-093 · **Bogʻliq:** M30

---

#### M31-011 · Admin kimlar boost berganini koʻradi — va maxfiylik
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

#### M31-012 · Boost xabari va **15 soniyalik guruhlash**
Boost berilgandan keyin kanalda `messageActionBoostApply` xizmat xabari
paydo boʻladi — «after max **15 seconds** to allow grouping of repeated
boosts». [E2|SRC-093 · LIM-131]

Ya’ni bir vaqtda berilgan bir nechta boost **bitta** xabarga yigʻiladi.

**Limitlar:** LIM-131 · **Rasmiy manbalar:** SRC-093 · **Bogʻliq:** M03

---

#### M31-013 · Giveaway: kim ocha oladi
«Telegram channel and supergroup administrators with **any set of rights** may
launch giveaways» — ya’ni maxsus huquq talab qilinmaydi. [E2|SRC-094]

**Lekin oqim shartli:** giveaway yaratish faqat
`giveaway_gifts_purchase_available` **true** boʻlganda koʻrsatiladi.
Hujjatlangan standart — **`false`**. [E2|SRC-094, SRC-087]

**Amaliy ma’nosi:** funksiya **hamma joyda yoqilgan deb hisoblanmaydi**; mijoz
har safar config ni oʻqiydi. Jonli qiymat `NOT VERIFIED`. [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-094, SRC-087 · **Bogʻliq:** M05, M06

---

#### M31-014 · Premium giveaway oqimi (uch qadam)
1. `payments.getPremiumGiftCodeOptions` → `premiumGiftCodeOption` variantlari:
   `users` (nechta gʻolib), `months` (necha oy), `currency`, `amount`. [E2|SRC-094]
2. `payments.getPaymentForm` → `inputInvoicePremiumGiftCode`; maqsadi
   **`inputStorePaymentPremiumGiveaway`** (giveaway) yoki
   **`inputStorePaymentPremiumGiftCode`** (aniq odamlarga sovgʻa). [E2|SRC-094]
3. Oddiy toʻlov oqimi yakunlanadi. [E2|SRC-094]

> **H13.** Bu oqim **bajarilmadi** — toʻlov formasi ochilmadi.

**Rasmiy manbalar:** SRC-094 · **Bogʻliq:** M27 (toʻlov oqimi), M10

---

#### M31-015 · Qatnashish shartlari — uch filtr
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

#### M31-016 · Giveaway muddati
`until_date` «at most **`giveaway_period_max`** seconds in the future» boʻlishi
kerak. [E2|SRC-094]
Hujjatlangan standart: **2 678 400 soniya = 31 kun**. [E2|SRC-087 · LIM-114]

**Limitlar:** LIM-114 · **Rasmiy manbalar:** SRC-094, SRC-087

---

#### M31-017 · Gʻoliblar: tanlov va e’lon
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

#### M31-018 · Giveaway **boost** keltiradi
Har bir gʻolib kanalga **`giveaway_boosts_per_premium`** ta boost beradi;
hujjatlangan standart — **4**. [E2|SRC-094, SRC-087 · LIM-116]

**Muhim cheklov:** bu boostlar «cannot be reassigned **for the duration of the
gifted subscription**» — ya’ni sovgʻa obunasi amal qilguncha boshqa kanalga
oʻtkazilmaydi. [E2|SRC-094]

**Limitlar:** LIM-116 · **Rasmiy manbalar:** SRC-094, SRC-087

---

#### M31-019 · Gift code: tekshirish, ishlatish, qayta sovgʻa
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

#### M31-020 · Stars giveaway — Premium emas, **Stars** sovrini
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

#### M31-021 · **Olinmagan** sovrinlar — ikki xil yakun
| Sovrin turi | Nima boʻladi |
|---|---|
| Premium | `messageActionGiveawayResults` da **`unclaimed_count`** maydoni bor; olinmagan obunalar bilan keyin **nima** boʻlishi hujjatda **yozilmagan** [NOT VERIFIED·E5] |
| Stars | `messageActionPrizeStars` ning **`unclaimed`** flagi bilan qolgan Stars **yaratuvchiga qaytarilishi mumkin** — shart: «if, when the giveaway ends, the number of members in the channel is **smaller than** the number of winners» [E2|SRC-094] |

**Amaliy ogohlantirish:** gʻoliblar soni obunachilar sonidan koʻp boʻlsa, Stars
giveaway **toʻliq tarqatilmaydi** — bu rejalashtirishdagi eng koʻp uchraydigan
xato.

**Rasmiy manbalar:** SRC-094

---

#### M31-022 · Oldindan toʻlangan giveaway (`prepaidGiveaway`)
Giveaway **toʻlov bilan birga** boshlanmasligi ham mumkin. Premium bot yoki
Fragment orqali toʻlangan boʻlsa, admin keyin `premium.getBoostsStatus` oʻqiydi
va **`payments.launchPrepaidGiveaway`** bilan ishga tushiradi. [E2|SRC-094]

Kutayotgan giveawaylar `premium.boostsStatus.prepaid_giveaways` da koʻrinadi;
obyektlar `prepaidGiveaway` va `prepaidStarsGiveaway`. [E2|SRC-093, SRC-094]

**Holatni oʻqish:** `payments.getGiveawayInfo` → `payments.giveawayInfo`
(davom etayotgan) yoki `payments.giveawayInfoResults` (tugagan). [E2|SRC-094]

**Rasmiy manbalar:** SRC-094, SRC-093 · **Bogʻliq:** M27, M29 (Fragment →M28)

---

#### M31-023 · Suiiste’molning oldini olish — hujjatda **kam**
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

#### M31-024 · Boost statistikasi →M46
Boost va giveaway koʻrsatkichlari kanal statistikasida koʻrsatiladi.
Uy kartasi: **M46**. Bu modulda faqat kirish nuqtalari sanaladi:
`premium.getBoostsStatus` (daraja, `premium_audience`),
`premium.getBoostsList` (kim bergan), `payments.getGiveawayInfo`
(giveaway yakuni). [E2|SRC-093, SRC-094]

**Rasmiy manbalar:** SRC-093, SRC-094 · **Bogʻliq:** M46


### [practical_examples.md]

## M31 — Amaliy mashqlar

> **H13 / H14.** Bu mashqlarning **hech biri** men tomonidan bajarilmadi.
> Boost berish, giveaway ochish va gift code ishlatish — **pul** va **boshqa
> odamlar** bilan bogʻliq amallar. Shuning uchun:
> - **pul sarflaydigan mashq yoʻq** — barchasi **oʻqish** va **hisob-kitob**;
> - oʻz kanalingizda yoki test kanalida bajariladi;
> - boshqa odamlarning ismlari yozib olinmaydi (H7).

---

### 1-mashq (boshlangʻich) · «Qancha qoldi» ni **manbadan** oʻqish

**Maqsad:** daraja chegarasi haqidagi da’volarni tekshirishni oʻrganish.

**Qadamlar**
1. Oʻzingiz **admin** boʻlgan kanalni oching (yoki yangi test kanali yarating).
2. Kanal nomini bosib ma’lumot sahifasiga oʻting va **boost** boʻlimini toping.
3. Yozib oling: joriy **daraja**, jami **boost**, «keyingi darajaga qancha
   qoldi» soni.
4. Endi internetdan «Telegram boost levels table» qidiring va topilgan sonni
   oʻz kanalingiz koʻrsatgan son bilan solishtiring.

**Kutilgan natija:** 3-qadamdagi son — `next_level_boosts` (M31-005).
4-qadamdagi jadval unga **mos kelishi shart emas**: rasmiy hujjat daraja
chegarasini **bermaydi** (M31-006).

**Tekshirish usuli:** `features.md` M31-006 kartasini oʻqing. Agar topgan
jadvalingiz rasmiy manbaga havola bermasa — u **E4/E5**, ya’ni dalil emas.

**Nega muhim:** bu loyihaning asosiy koʻnikmasi — **son bor** va **son
tasdiqlangan** ikki boshqa narsa.

---

### 2-mashq (oʻrta) · Giveaway **rejasini** hisoblash (pul sarflamasdan)

**Maqsad:** M31-021 dagi xatoga tushmaslik.

**Qadamlar**
1. Kanalingizning **hozirgi** obunachilar sonini yozib oling — buni `N` deysiz.
2. Quyidagi jadvalni toʻldiring (faqat qogʻozda yoki Saqlangan xabarlarda):

   | Savol | Sizning javobingiz |
   |---|---|
   | Nechta gʻolib boʻladi? (`users`) | |
   | `users` < `N` mi? | |
   | Qaysi davlatlar? (max **10**) | |
   | Qoʻshimcha kanal shart boʻladimi? (max **10**) | |
   | Muddat necha kun? (max **31**) | |
   | Faqat yangi obunachilar uchunmi? | |

3. Kanal **nechta boost** olishini hisoblang:
   `gʻoliblar soni × 4` (Premium giveaway standarti, M31-018).
4. Hisoblangan boost sonini 1-mashqdagi «qancha qoldi» soni bilan solishtiring:
   giveaway kanalni **qaysi darajaga** chiqaradi?

**Kutilgan natija:** 2-qadamdagi «`users` < `N` mi?» javobi **ha** boʻlishi
kerak. Yoʻq boʻlsa, Stars giveawayda qolgan Stars qaytariladi (M31-021), Premium
giveawayda esa `unclaimed_count` oʻsadi.

**Tekshirish usuli:** M31-015, M31-016, M31-018, M31-021 kartalari.

> **Toʻlov qilmang.** Bu mashq **faqat reja**. Toʻlov oynasi chiqsa — **bekor
> qiling** (H13).

---

### 3-mashq (ilgʻor) · Imkoniyatlarni **standart** chegaralar bilan xaritalash

**Maqsad:** «standart qiymat» va «jonli qiymat» farqini amalda koʻrish.

**Qadamlar**
1. `features.md` ning **M31-007** jadvalidan oʻzingizga kerakli **uchta**
   imkoniyatni tanlang (masalan: emoji status, oʻz foni, avtotarjima).
2. Har biri uchun **standart** darajani yozib oling (8, 10, 3).
3. Kanalingizdagi **joriy** darajani yozing va farqni hisoblang.
4. Endi kanal interfeysida shu uchta imkoniyatni izlang: Telegram
   **qulf** yonida qaysi darajani koʻrsatadi?
5. Interfeysdagi son **standart** bilan mos keldimi?

**Kutilgan natija:** mos kelishi **ehtimol**, lekin kafolat emas — darajalar
server konfiguratsiyasidan keladi (M31-007, VR-046).

**Tekshirish usuli:** agar farq topsangiz, bu qimmatli **E1 kuzatuv**:
`ASSETS/limits.csv` dagi tegishli `LIM-###` qatorining izohiga «jonli qiymat
YYYY-MM-DD da X edi» deb yozib qoʻying — **`value` ustunini
oʻzgartirmasdan** (standart ≠ jonli).

**Qoʻshimcha (ixtiyoriy):** superguruhda `boosts_unrestrict` sozlamasini
**oʻqing** (qiymatini **oʻzgartirmasdan**) — 1–8 diapazonida qaysi son
qoʻyilgan? (M31-009)

---

### Nima qilinmaydi (va nega)

| Amal | Nega mashq emas |
|---|---|
| Boost berish | Premium talab qiladi va slot **sovitish muddatiga** tushadi (M31-004) |
| Giveaway ochish | **pul** sarflaydi (H13) |
| Gift code ishlatish | kod — **sir** (H1), va obunani faollashtiradi |
| Boost berganlar roʻyxatini ochish | boshqa odamlarning **ismlari** (H7) |
| Reklamani oʻchirish | **50-daraja** talab qiladi va faqat ega bajaradi (M31-010) |


### [quiz.md]

## M31 — Nazorat savollari (quiz)

10 savol · javob kaliti va qisqa izoh oxirida.

---

**1.** Boost berish uchun nima **shart**?
a) kanal admini boʻlish · b) **Telegram Premium obunasi** · c) 50 ta obunachi ·
d) hech narsa

**2.** Rasmiy hujjatlarda «N-daraja uchun nechta boost kerak» jadvali bormi?
a) ha, `api/boost` da · b) ha, `api/config` da · c) **yoʻq** · d) ha, Premium FAQ da

**3.** Birovga Premium **sovgʻa qilgan** foydalanuvchi nechta qoʻshimcha slot
oladi (hujjatlangan standart)?
a) 1 · b) **3** · c) 4 · d) 10

**4.** Boost **storylarga** qanday ta’sir qiladi?
a) daraja 5 dan keyin story ochiladi · b) **har boost — kuniga +1 story** ·
c) ta’sir qilmaydi · d) faqat Premium egalariga

**5.** Slotni boshqa kanalga darhol oʻtkazsa, API nima qaytaradi?
a) `BOOST_NOT_MODIFIED` · b) `PREMIUM_ACCOUNT_REQUIRED` ·
c) **420 `FLOOD_WAIT_X`** · d) hech narsa, oʻtadi

**6.** Giveawayda davlatlar roʻyxatining hujjatlangan maksimumi qancha?
a) 5 · b) **10** · c) 31 · d) cheklanmagan

**7.** Giveaway muddatining hujjatlangan maksimumi (standart)?
a) 7 kun · b) 14 kun · c) **31 kun (2 678 400 s)** · d) 1 yil

**8.** Stars giveawayda gʻoliblar soni obunachilar sonidan **koʻp** boʻlsa?
a) giveaway boshlanmaydi · b) hamma Stars tarqatiladi ·
c) **qolgan Stars yaratuvchiga qaytarilishi mumkin** · d) kanal jarimaga tortiladi

**9.** Giveaway gʻolibi kanalga nechta boost olib keladi (standart)?
a) 1 · b) 3 · c) **4** · d) 8

**10.** Superguruhda `boosts_unrestrict` qiymatining diapazoni qanday?
a) 0–100 · b) **1–8 (0 — oʻchirish)** · c) 1–50 · d) cheklanmagan

---

### Javob kaliti

| № | Javob | Izoh | Karta |
|---|---|---|---|
| 1 | **b** | Premiumsiz akkaunt `PREMIUM_ACCOUNT_REQUIRED` oladi | M31-001, M31-003 |
| 2 | **c** | Daraja chegarasi hujjatlanmagan; faqat `next_level_boosts` aytadi | M31-006 |
| 3 | **b** | `boosts_per_sent_gift` standarti 3; qabul qiluvchi 1 ta oladi | M31-002 |
| 4 | **b** | Story darajaga emas, **boost soniga** bogʻlanadi — modulda yagona shunday mexanika | M31-008 |
| 5 | **c** | `cooldown_until_date` tugamaguncha 420 xato; muddat uzunligi hujjatlanmagan | M31-004 |
| 6 | **b** | `giveaway_countries_max` standarti 10; `additional_peers` ham 10 | M31-015 |
| 7 | **c** | `giveaway_period_max` = 2 678 400 soniya | M31-016 |
| 8 | **c** | `messageActionPrizeStars` ning `unclaimed` flagi; shart aynan shu holat | M31-021 |
| 9 | **c** | `giveaway_boosts_per_premium` = 4; bu boostlar obuna davomida qotib qoladi | M31-018 |
| 10 | **b** | `channels.setBoostsToUnblockRestrictions` parametri | M31-009 |

**Eslatma:** 3, 6, 7, 9-savollardagi sonlar — **hujjatlangan standart**
qiymatlar (`api/config`), jonli qiymat emas. «Jonli qiymat qancha?» degan savol
har safar `NOT VERIFIED` javobini oladi (VR-046).


### [references.md]

## M31 — Rasmiy manbalar (References)

> Hammasi Tier A (Telegramning oʻz API hujjatlari). Registrda:
> `ASSETS/sources.csv`. **H13 qaydi:** boost berilmadi, giveaway ochilmadi,
> gift code ishlatilmadi, Premium sotib olinmadi.

### Yangi manbalar

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-093 | https://core.telegram.org/api/boost | Boost mexanikasi: **slotlar** va ularning kelib chiqishi, `applyBoost` va ikki xato, **sovitish muddati** va `FLOOD_WAIT_X`, `premium.boostsStatus` maydonlari, darajaga bogʻlangan **imkoniyatlar roʻyxati** va ularning config kalitlari, storylar uchun **har boost +1**, `boosts_unrestrict` **1–8**, reklamani oʻchirish, `messageActionBoostApply` va **15 soniyalik guruhlash**, admin metodlari | Oʻqildi 2026-11-27 (HTTP 200, «Channel and supergroup boosts») |
| SRC-094 | https://core.telegram.org/api/giveaways | Giveaway: **kim ocha oladi**, `giveaway_gifts_purchase_available` sharti, Premium oqimi (uch qadam), **qatnashish filtrlari**, muddat, **tasodifiy** tanlov va xabarlar zanjiri, gʻolibdan keladigan **boostlar** va ularning qotib qolishi, **gift code** tekshirish/ishlatish/qayta sovgʻa, **Stars giveaway** va `per_user_stars` / `yearly_boosts`, **olinmagan** sovrinlar, oldindan toʻlangan giveaway | Oʻqildi 2026-11-27 (HTTP 200, «Giveaways and gifts») |
| SRC-095 | https://core.telegram.org/api/premium | `channel_boost` Premium imkoniyati sifatida: «Premium users can boost chats and channels»; Premium aniqlash va sovgʻa qilish oqimi (M10 bilan ulanadi) | Oʻqildi 2026-11-27 (HTTP 200, «Telegram Premium») |

### Qayta ishlatilgan manbalar

| ID | M31 da nima uchun |
|---|---|
| SRC-087 (`api/config`) | **Barcha standart qiymatlar:** `boosts_channel_level_max`=100 · `boosts_per_sent_gift`=3 · `giveaway_countries_max`=10 · `giveaway_period_max`=2678400 · `giveaway_add_peers_max`=10 · `giveaway_boosts_per_premium`=4 · `giveaway_gifts_purchase_available`=false · 12 ta `*_level_min` chegarasi · `stories_posting`=`enabled` |
| SRC-071 (`api/stars`) | Stars giveaway toʻlov konteksti (toʻliq oqim M27 da) |
| SRC-041 (`api/links`) | Gift code havolasining turi (`premium-giftcode-links` boʻlimi) |

### Tasdiqlangan (E2)
Premium sharti va `PREMIUM_ACCOUNT_REQUIRED` · slot tushunchasi va
`boosts_per_sent_gift` mexanikasi (yuboruvchiga **3**, qabul qiluvchiga **1**) ·
`applyBoost` va `BOOST_NOT_MODIFIED` · `cooldown_until_date` va
**420 `FLOOD_WAIT_X`** · `premium.boostsStatus` ning 10 maydoni ·
`boosts_channel_level_max` standarti **100** · 12 ta imkoniyat kaliti va
ularning standart darajalari (**3, 4, 4, 5, 6, 7, 8, 8, 9, 9, 10, 10**) ·
aksent rangi uchun **ikki shartlilik** (`channel_min_level`) · har boost uchun
**kuniga +1 story** · `boosts_unrestrict` **1–8 / 0** · reklamani oʻchirish
**50-daraja** (standart) va faqat **egaga** koʻrinishi ·
`messageActionBoostApply` va **15 soniya** guruhlash · admin metodlari ·
«any set of rights» qoidasi · `giveaway_gifts_purchase_available` standarti
**false** · Premium giveawayning uch qadami va ikki `purpose` qiymati ·
`only_new_subscribers` · **10** davlat va **10** qoʻshimcha peer ·
**31 kun** muddat · tasodifiy tanlov va toʻrt xabar turi ·
gʻolibdan **4** boost va ularning **qayta tayinlanmasligi** ·
`checkGiftCode` / `applyGiftCode` va qayta sovgʻa qilish imkoni ·
Stars giveaway obyektlari va **«for one year»** boostlar ·
Stars ning **shartli qaytarilishi** · `prepaidGiveaway` va
`launchPrepaidGiveaway` · `getGiveawayInfo` ning ikki natijasi.

### NOT VERIFIED (ataylab, manba bermaydi)
Bu modulda **oltita** fakt hujjatlanmagan va ular **taxmin qilinmadi**:

| № | Nima | Karta |
|---|---|---|
| 1 | Har **daraja** uchun kerakli **boost soni** | M31-006 |
| 2 | Boostning **amal muddati** (`expires` maydoni bor, son yoʻq) | M31-011 |
| 3 | Slot **sovitish muddatining** uzunligi | M31-004 |
| 4 | **Boost havolasining formati** (`boost_url` bor, tuzilishi yoʻq) | M31-005 |
| 5 | Bitta Premium **sotib olishdagi** slot soni | M31-002 |
| 6 | Olinmagan **Premium** sovrinlarning taqdiri | M31-021 |

Shuningdek: suiiste’molga qarshi **alohida mexanizm** hujjatda tasvirlanmagan
(M31-023), va **barcha** `*_level_min` sonlari — **standart**, jonli emas
(VR-046).

### E1 yoʻq — sabablari
| Sabab | Qoida |
|---|---|
| Boost berish Premium talab qiladi va slotni **band qiladi** | H13 / T2 |
| Giveaway ochish **pul** sarflaydi | H13 |
| Boost berganlar roʻyxati **boshqa odamlarning** ismlarini koʻrsatadi | H7 |
| Gift code **sir** | H1 |

Darajalar jadvalini **oʻz** kanalida kuzatish 3-mashq sifatida foydalanuvchiga
qoldirildi (`practical_examples.md`) — bu loyihaga **E1** keltirishi mumkin.

### Havoladan topilgan, lekin **oʻqilmagan**
`api/boost` va `api/giveaways` quyidagilarga havola qiladi; bu modulda
**oʻqilmadi**, shuning uchun ulardan da’vo **olinmadi**:
`api/colors` · `api/wallpapers` · `api/emoji-status` · `api/transcribe` ·
`api/translation` · `api/rights` · `api/recent-actions` · `fragment.com`.
Ularning uy modullari: M16, M14, M22/M33, M05, M28.



---

