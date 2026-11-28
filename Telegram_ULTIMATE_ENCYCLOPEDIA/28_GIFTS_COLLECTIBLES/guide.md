# M28 — GIFTS & COLLECTIBLES (darslik)

**Tekshirilgan:** rasmiy hujjatlar va ikki ToS 2026-11-26
**Kartalar:** `features.md` (M28-001 … M28-020) · **Limitlar:** LIM-088 … LIM-097

> **H13.** Hech qanday sovgʻa sotib olinmadi, aylantirilmadi, oʻtkazilmadi,
> auksionda qatnashilmadi, TON ga chiqarilmadi. **H1:** TON ga chiqarish 2SV
> parolini talab qiladi — men uni soʻramayman.

---

## Boshlangʻich: sovgʻaning **uch** yoʻli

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

## Boshlangʻich: sovgʻa yuborishda nimaga e’tibor berish

1. **`hide_name` anonimlik emas.** Ismingiz **profilda** yashiriladi, lekin **qabul
   qiluvchi** kim yuborganini **koʻradi**. [E2|SRC-079]
2. **Sovgʻani rad etish mumkin.** Foydalanuvchi ayrim sovgʻa turlarini qabul
   qilmasligini belgilab qoʻyishi mumkin va bu **koʻrinadi**. [E2|SRC-079]
3. **Koʻtarishni oldindan toʻlash** (`include_upgrade`) — qabul qiluvchi hech narsa
   toʻlamasdan kolleksiyaga koʻtara oladi. [E2|SRC-079]
4. **Sotib olishga toʻsqinlik** toʻrt sababdan boʻladi: tugagan · **sizning**
   chegarangiz tugagan · vaqt kelmagan (`locked_until_date`) · **Premium** talab
   qiladi. [E2|SRC-079]

## Oʻrta: kolleksiya sovgʻalari **iqtisodiyoti**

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

## Oʻrta: **crafting** — ehtimollik bilan ishlaydigan amal

Bir xil turdagi **1–4** kolleksiya sovgʻasi birlashtirilib yangisi yasaladi
(LIM-088). Lekin natija **kafolatlanmagan**: har bir sovgʻaning
`craft_chance_permille` ulushi bor va ular **yigʻiladi**; interfeysda bu **foiz**
sifatida koʻrsatiladi. [E2|SRC-079]

**Amaliy xulosa:** crafting — sovgʻalarni **sarflab**, natija chiqmasligi mumkin
boʻlgan amal. Shuning uchun uni «kafolatlangan yangilash» deb tushunmaslik kerak.

## Oʻrta: auksionlar va **himoyalangan taklif**

- **Auksion** — yangi kolleksiya sovgʻalari **adolatli** taqsimlanishi uchun;
  foydalanuvchilar bir necha bosqichda Stars bilan taklif beradi. [E2|SRC-079]
- **Taklif (offer)** — boshqa odamning sovgʻasini Stars yoki TON da sotib olishni
  taklif qilish. Hujjat buni **Telegram tomonidan himoyalangan** deb ataydi va u
  ikki tomonni **firibgarlikdan** saqlaydi. [E2|SRC-079]

**Xavfsizlik xulosasi:** sovgʻani chatda **qoʻlda** savdo qilish — himoyadan
tashqari yoʻl. Firibgarlik sxemalari aynan shu yerda ishlaydi (M45).

## Ilgʻor: TON bilan ikki xil bogʻlanish

Kolleksiya sovgʻasi TON blokcheyni bilan **ikki** xil bogʻlanadi: [E2|SRC-079]

1. **Chiqarish (export):** sovgʻa **NFT** ga aylanadi; 2SV paroli kerak;
   `can_export_at` sanasidan keyin; Fragment sahifasida import qilinadi (M28-013).
2. **Hosted:** sovgʻa TON da **qoladi**, lekin Telegram profiliga **bogʻlanadi** —
   `host_id` koʻrsatuvchi profil, `owner_address` haqiqiy ega. Host uni koʻrsatishi,
   toʻplamga qoʻshishi, emoji status qilishi mumkin; **oʻtkazish va sotish esa
   egada qoladi** (M28-014).

Fragment **username** va **telefon raqami** kolleksiyalari ham TON bilan
himoyalangan (M28-016). [E2|SRC-080]

## Ilgʻor: huquqiy qatlam — eng muhim uch jumla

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

## Nima bu modulda YOʻQ

- **Bajarilgan amallar** (H13): sotib olish, aylantirish, crafting, auksion, sotish,
  oʻtkazish, TON ga chiqarish — hech biri qilinmadi.
- **TON va hamyonlar** → **M29** · **Stars va toʻlov oqimi** → **M27** ·
  **giveaway** → **M31** · **emoji status** → **M01** · **mavzu va palitra** →
  **M16** · **reklama** → **M30**.
- **Narx va komissiya sonlari:** server konfiguratsiyasida va `NOT VERIFIED`
  (LIM-091 … LIM-097).
