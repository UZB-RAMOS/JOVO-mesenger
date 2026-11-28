# M29 — TON BLOCKCHAIN (darslik)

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

## Boshlangʻich: TON Telegramda **qayerda** uchraydi

Toʻrt joyda, va faqat shu toʻrt joyda rasmiy hujjat bor: [E2|SRC-071, SRC-079, SRC-080]

1. **Daromadni yechish** — kanal yoki botning balansi TON hamyoniga chiqariladi;
2. **Kolleksiya sovgʻasini NFT ga chiqarish**;
3. **Hosted sovgʻalar** — NFT blokcheynda qoladi, profilda koʻrinadi;
4. **Fragment kolleksiyalari** — username va telefon raqami egaligi TON bilan
   himoyalangan.

Qolgan hamma narsa (hamyon ilovasi, TON sotib olish, ayirboshlash) — **Telegramdan
tashqari**.

## Boshlangʻich: **nanogram** — nega sonlar shunday katta

API da TON miqdori **nanogramda** beriladi: bu Gramning **milliarddan bir**
qismi. [E2|SRC-071 · LIM-079] Shuning uchun hujjatdagi `100000000000000` kabi son
aslida **100 000 Gram** degani.

**Amaliy qoida:** API dagi sonni **1 000 000 000 ga boʻlib** oʻqing.

## Oʻrta: pul **chiqishining** yagona rasmiy yoʻli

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

## Oʻrta: NFT va **egalik** — eng koʻp chalkashtiriladigan joy

Kolleksiya sovgʻasi TON bilan **ikki** xil holatda boʻladi: [E2|SRC-079]

| Holat | Egalik kimda | Telegramda nima koʻrinadi |
|---|---|---|
| **Chiqarilgan (export)** | TON hamyonida | sovgʻa Telegramdan chiqadi |
| **Hosted** | TON hamyonida (`owner_address`) | profilda **koʻrinadi** (`host_id`) |

**Xulosa:** profilda koʻringan noyob sovgʻa **oʻsha odamga tegishli boʻlmasligi**
mumkin. «Mening NFT im bor» degan skrinshot **egalikni isbotlamaydi** (M29-013).

Egasi **oʻtkazishi, sotishi va chiqarishi** mumkin; host esa faqat **koʻrsatish**
bilan bogʻliq amallarni qiladi. [E2|SRC-079]

## Ilgʻor: **standart konfiguratsiya qiymatlari** — yangi dalil manbasi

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

## Ilgʻor: kurs farqi — uchinchi tasdiq

Loyiha bu faktni **uch** marta, **uch xil** manbadan tasdiqladi:

| Qadam | Dalil | Manba |
|---|---|---|
| M27-013 | ikki **alohida parametr** bor | SRC-071 |
| M28-019 | ToS: qiymatni Telegram **oʻz xohishiga koʻra** belgilaydi | SRC-081 |
| **M29-009** | standart qiymatlar: sotish **1410**, yechish **1300** | SRC-087 |

Uchtasi birga bitta xulosa beradi: **Stars sotib olib, keyin yechib olish teng
ayirboshlash emas** — va bu hujjat darajasida koʻrinadi.

## Ilgʻor: xavfsizlik qatlami

1. **Yechish faqat rasmiy oqim bilan** — Fragment sahifasi ilovadagi metod orqali
   ochiladi. Boshqa yoʻl bilan taklif qilingan «yordam» firibgarlik. [E2|SRC-071]
2. **2SV paroli** faqat ilovada kiritiladi; Telegram uni **hech qachon
   soʻramaydi** (M24-020). [E2|SRC-004]
3. **Hosted sovgʻa egalik emas** (yuqorida).
4. Sovgʻa savdosi uchun **himoyalangan taklif** tizimi bor (M28-011). [E2|SRC-079]
5. Explorer va proksi manzillari **konfiguratsiyadan** keladi va **oʻzgarishi**
   mumkin — demak qoʻlda tarqatilgan «rasmiy manzil» ga ishonmaslik kerak. [E2|SRC-087]

## Nima bu modulda YOʻQ

M29-012 kartasi buni jadval bilan beradi, qisqasi: **narx prognozi yoʻq**,
**hamyon tanlash maslahati yoʻq**, **ayirboshlash koʻrsatmasi yoʻq**, **soliq
maslahati yoʻq**, **hamyon ulash qoʻllanmasi yoʻq**.

Sabab ikkita: **H13** (pul amallari bajarilmaydi) va **dalil qoidasi** — rasmiy
manbada boʻlmagan narsa yozilmaydi. «NFT ni Telegramga qaytarish» ham shu sababdan
**`NOT VERIFIED`**.
