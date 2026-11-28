# M27 — Rasmiy manbalar (References)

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

## Manfiy natija — soft-404 (DO NOT CITE)

| ID | URL | Nega |
|---|---|---|
| SRC-077 | https://core.telegram.org/api/invoices | HTTP **200**, sarlavha «Page not found»; hisob-faktura `api/payments` ichida (SRC-072) |
| SRC-078 | https://core.telegram.org/api/stars-transactions | HTTP **200**, sarlavha «Page not found»; tranzaksiyalar `api/stars` ichida (SRC-071) |

**Tekshirilgan, lekin boshqa modulga tegishli:** `core.telegram.org/bots/payments`
(«Bot Payments API», HTTP 200) — **M07** uchun; bu modulda **oʻqilmadi**, shuning
uchun unga havola berilmaydi.

## Ikki manbadan tasdiqlangan fakt (eng ishonchli shakl)
**Pullik xabar komissiyasi.** API formulani beradi
(`stars_paid_message_commission_permille / 1000`), ToS esa **aniq sonni**: qabul
qiluvchi **85%** oladi. Ikkisi bir-birini tasdiqlaydi → LIM-076. [SRC-074, SRC-076]

## NOT VERIFIED (ataylab)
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
