# M27 — PAYMENTS & TELEGRAM STARS (darslik)

**Tekshirilgan:** rasmiy hujjatlar va Stars ToS 2026-11-26
**Kartalar:** `features.md` (M27-001 … M27-025) · **Limitlar:** LIM-075 … LIM-087

> **H13 — doira.** Bu modulda **hech qanday toʻlov bajarilmadi**: Stars sotib
> olinmadi, yechib olinmadi, obuna ochilmadi, hamyon ulanmadi. Hammasi **hujjat**
> asosida. **H1:** toʻlovda 2SV paroli ishlatiladi — men uni soʻramayman va
> koʻrmayman.

---

## Boshlangʻich: uch savol, uch javob

**1. Stars nima?** Bot va mini ilovalardan **raqamli** tovar va xizmat olish, pullik
media ochish, ijodkorga sovgʻa yuborish uchun ishlatiladigan **virtual narsalar**. [E2|SRC-071]

**2. Stars pulmi?** ToS aniq: **shaxsiy** balansdagi Starsni **sotish, yechib olish
yoki boshqa hisobga oʻtkazish mumkin emas**. [E2|SRC-076] Yechib olish **faqat**
kanal yoki botning balansidan, egasi tomonidan amalga oshiriladi (M27-012).

**3. Hamma yerda ishlaydimi?** **Yoʻq.** `stars_purchase_blocked` qiymati `true`
boʻlsa mijoz Stars qoʻllab-quvvatlashini **oʻchirishi kerak** — mintaqaviy
cheklovlar sababli; ToS esa mahalliy qonun toʻsgan holatda **tovon berilmasligini**
yozadi. [E2|SRC-071, SRC-076]

## Boshlangʻich: **eng muhim ikki ogohlantirish**

Bu modulni oʻqishning asosiy sababi — ikkita qoida: [E2|SRC-076]

1. **Barcha xaridlar yakuniy.** Telegram keraksiz yoki **tasodifiy** xaridlar uchun
   qaytarim bermaydi.
2. **Hisob oʻchirilsa balans yoʻqoladi.** Hisobni oʻchirsangiz yoki unga kirishni
   yoʻqotsangiz, qolgan Stars **yoʻqolgan** hisoblanadi.

Amaliy xulosa bitta: **kerakli miqdordan koʻp Stars sotib olmaslik**.

Uchinchi ogohlantirish undan ham qat’iy: Telegram shartlar buzilganda yoki xaridlar
qaytarilganda balansdagi Starsni **ushlab qolishi yoki butunlay yechib olishi**
mumkin — **tovonsiz**, hatto ular bilan olingan obunalar yoʻqolsa ham. [E2|SRC-076]

## Oʻrta: pul qanday **kiradi** va qanday **chiqadi**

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

## Oʻrta: pullik xabarlar — kim toʻlaydi, kim yoʻq

Pullik xabar — spamga qarshi vosita, lekin uning **toʻliq** qoidasi faqat hujjatda:

**Toʻlamaydiganlar:** kontaktlaringiz · siz **birinchi yozgan** odamlar · maxfiylik
roʻyxatidagi istisnolar · chatdagi xabaringiz orqali bogʻlanganlar; superguruhda
**adminlar**. [E2|SRC-074]

**Yoqish sharti:** shaxsiy chatlar uchun bu sozlama **Premium** talab qiladi. [E2|SRC-074]

**Daromad:** API formulasi `commission_permille / 1000`, ToS esa aniq sonni beradi —
qabul qiluvchi **85%** oladi. [E2|SRC-074, SRC-076 · LIM-076] Ya’ni komissiya **15%**.

Qoʻshimcha: istisno qoʻshganda **`refund_charged`** flagi bilan oʻsha odam toʻlagan
**barcha** Starsni qaytarish mumkin. [E2|SRC-074]

## Oʻrta: obunalar — **faqat 30 kun**

Kanal obunasi pullik taklif havolasi orqali sotiladi va hujjat qat’iy: **yagona
ruxsat etilgan davr — 30 kun** (`30*24*60*60`). [E2|SRC-075 · LIM-075]

Oqimning uch oʻzgachaligi: [E2|SRC-075]
- forma **oldindan yasalgan**, shuning uchun toʻlovning birinchi ikki bosqichi
  tashlab ketiladi;
- toʻlovdan keyin foydalanuvchi kanalga **avtomatik** qoʻshiladi;
- obunani bekor qilmasdan chiqib ketgan foydalanuvchi **qaytadan toʻlamasdan**
  qaytib kirishi mumkin (`can_refulfill_subscription`).

## Ilgʻor: xavfsizlik va maxfiylik qatlami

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

## Ilgʻor: **Star rating** — reyting tushishi ham mumkin

Profilda Stars tranzaksiyalari **hajmiga** asoslangan reyting belgisi bor. [E2|SRC-071]
Koʻp qoʻllanmalar faqat **oshishini** yozadi, lekin hujjat **tushishini** ham aytadi:

- **oshiradi:** sovgʻa sotib olish, pullik xabar yuborish, Suggested Postlarni
  moliyalashtirish;
- **tushiradi:** xaridni **qaytarib olish** (refund) va **sovgʻalarni Starsga
  aylantirish**. [E2|SRC-071]

`level` va `rating` **manfiy** ham boʻlishi mumkin. [E2|SRC-071]

## Ilgʻor: xato kodlari toʻlovda

| Xato | Ma’nosi | Nima qilinadi |
|---|---|---|
| `400 FORM_EXPIRED` | Stars formasi **10 daqiqadan** oshdi | forma qaytadan yasaladi [E2 · SRC-072] |
| `400 BALANCE_TOO_LOW` | balans yetmaydi | toʻldirish taklif qilinadi [E2 · SRC-072] |
| pre-checkout javobsiz | bot **10 soniyada** javob bermadi | tranzaksiya bekor qilinadi [E2 · SRC-072] |

**Idempotentlik:** bir xil `form_id` bilan ikkinchi marta yuborilsa tranzaksiya
**takrorlanmaydi**. [E2|SRC-072]

## Nima bu modulda YOʻQ

- **Hech qanday bajarilgan toʻlov** (H13). Mashqlar ham **kuzatish** darajasida.
- **Sovgʻalar va kolleksiya buyumlari** → **M28** · **TON va hamyonlar** → **M29** ·
  **Reklama platformasi** → **M30** · **Star giveaway** → **M31** ·
  **Pullik reaksiyalar** → **M26** · **Bot API toʻlovlari** → **M07**.
- **Narx va kurs sonlari:** ular server konfiguratsiyasida va `NOT VERIFIED`
  (LIM-081 … LIM-087).
