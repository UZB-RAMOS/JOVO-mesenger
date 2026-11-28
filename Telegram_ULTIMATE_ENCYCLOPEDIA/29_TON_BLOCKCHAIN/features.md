# M29 — TON BLOCKCHAIN · funksiya kartalari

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

### M29-001 · Telegram va TON: bogʻlanish **qayerda** boshlanadi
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

### M29-002 · **Nanogram** — API da TON qanday oʻlchanadi
API ning ba’zi joylarida Stars oʻrniga **Gram** ishlatiladi: bunda `starsAmount`
oʻrniga **`starsTonAmount`** keladi va miqdor **eng kichik birlikda** — hozircha
**nanogramda** beriladi: Gramning **1/1 000 000 000** qismi. [E2|SRC-071 · LIM-079]

Reklama daromadi statistikasi ham **nanogramlarda** hisoblanadi (`ton` flagi
bilan). [E2|SRC-071]

**Amaliy ma’nosi:** API dagi son **juda katta** koʻrinadi, chunki u nanogramda.
Interfeysdagi qiymat bilan solishtirganda **milliardga** boʻlish kerak.

**Limitlar:** LIM-079 · **Rasmiy manbalar:** SRC-071 · **Bogʻliq:** M41 (API tiplari)

---

### M29-003 · Ilovadagi **TON balansi** sahifasi va deep link
`tg://ton` havolasi foydalanuvchini **TON balansi** sahifasiga olib boradi: u yerda
**toʻldirish tugmasi**, **TON tranzaksiyalari tarixi** va **statistika** boʻladi.
Bu `tg://settings/ton` bilan **bir xil**. [E2|SRC-041]

Taqqoslash uchun: Stars toʻldirish havolasi boshqacha ishlaydi —
`tg://stars_topup?balance=<son>&purpose=<maqsad>` va soʻralgan miqdor mijoz
tomonidan **1 dan 1 000 000 000 000 gacha** chegaraga keltiriladi (LIM-102). [E2|SRC-041]

**Limitlar:** LIM-102 · **Rasmiy manbalar:** SRC-041 · **Bogʻliq:** M27, M18 (havolalar)

---

### M29-004 · Daromadni TON hamyoniga chiqarish: **Fragment** orqali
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

### M29-005 · Kolleksiya sovgʻasini **NFT** sifatida chiqarish
`payments.getStarGiftWithdrawalUrl` kolleksiya sovgʻasini **TON blokcheynidagi
NFT** ga aylantiradi. Ikki shart: **2SV paroli** va `can_export_at` sanasi (agar
qoʻyilgan boʻlsa). Metod **Fragment** sahifasiga havola qaytaradi — NFT shu yerda
import qilinadi. [E2|SRC-079]

**Qaytarib boʻladimi?** Hujjat **qaytarish** oqimini bermaydi — u faqat
**chiqarish** (export) va **hosted** holatini tushuntiradi (M29-006). Shuning
uchun «NFT ni Telegramga qaytarish» masalasi bu yerda **`NOT VERIFIED`**.

**Rasmiy manbalar:** SRC-079 · **Bogʻliq:** **M28-013**, M02 (2SV)

---

### M29-006 · **Hosted** sovgʻa: egalik blokcheynda, koʻrinishi Telegramda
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

### M29-007 · Fragment kolleksiyalari: egalik **TON bilan** himoyalangan
Kolleksiya **username** larining egaligi **TON** bilan ta’minlanadi va ular
Fragment platformasi orqali **sotib olinadi va sotiladi**. [E2|SRC-080]
Kolleksiya **telefon raqamlari** esa **faqat** Telegram hisobini yaratish uchun
ishlatiladi. [E2|SRC-080]

`fragment.getCollectibleInfo` kolleksiyaning **sotib olingan sanasi va narxini**
beradi — agar u sizga koʻrinadigan boʻlsa. [E2|SRC-080]

**Rasmiy manbalar:** SRC-080 · **Bogʻliq:** **M28-016**, M01, M34

---

### M29-008 · Telegram **qanday qiymat** beradi: standart konfiguratsiya qiymatlari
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

### M29-009 · Standart qiymatlar M27-013 ni **raqam bilan** tasdiqlaydi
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

### M29-010 · TON bilan toʻlanadigan amallar (hujjatda sanalganlar)
Hujjatlarda TON/nanogram **miqdor** sifatida quyidagi joylarda uchraydi: [E2|SRC-079, SRC-087]

- **kolleksiya sovgʻasini sotish** — narx nanogramda ham qoʻyiladi (M28-009);
- **sovgʻa uchun taklif** — Stars yoki TON da (M28-011);
- **suggested posts** — TON miqdori va komissiyasi (`ton_suggested_post_*`, →M06/M30);
- **reklama daromadi** — nanogramlarda hisoblanadi (→M30);
- **TON sovgʻasi** — `messageActionGiftTon` xizmat xabari (M29-011).

**Rasmiy manbalar:** SRC-079, SRC-087 · **Bogʻliq:** M28, M30, M06

---

### M29-011 · TON sovgʻa qilinganda: `messageActionGiftTon`
TON sovgʻa qilinganda **`messageActionGiftTon`** xizmat xabari keladi va mijoz uni
mos stiker bilan koʻrsatadi. Stiker **miqdorga** qarab tanlanadi: [E2|SRC-071]

| Miqdor (nanogram) | Stiker |
|---|---|
| ≤ **10 000 000 000** (10 Gram) | birinchi variant |
| ≤ **50 000 000 000** (50 Gram) | ikkinchi variant |
| undan yuqori | uchinchi variant |

**Rasmiy manbalar:** SRC-071 · **Bogʻliq:** M14 (stikerlar), M28

---

### M29-012 · Nima bu modulda **yoʻq** va nega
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

### M29-013 · Xavfsizlik: TON va kripto firibgarligi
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

## Qoplama (section 15)
TON integration overview → M29-001 · Nanograms / units → M29-002 →M41 ·
TON balance page & deep links → M29-003 · Revenue withdrawal → M29-004 →M27 ·
NFT export → M29-005 →M28 · Hosted gifts / ownership → M29-006 ·
Fragment collectibles → M29-007 →M28/M01 · Configuration defaults → M29-008 →M25 ·
Exchange rates → M29-009 →M27 · TON-priced actions → M29-010 →M30 ·
TON gifts → M29-011 · Out of scope (wallets, prices, tax) → M29-012 ·
Scam protection → M29-013 →M45.
