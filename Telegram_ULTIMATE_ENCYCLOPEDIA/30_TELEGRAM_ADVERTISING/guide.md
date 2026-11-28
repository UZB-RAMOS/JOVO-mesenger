# M30 — TELEGRAM ADVERTISING (darslik)

**Tekshirilgan:** rasmiy hujjatlar, Ad platformasi va ikki ToS — 2026-11-26
**Kartalar:** `features.md` (M30-001 … M30-018) · **Limitlar:** LIM-103 … LIM-110

> **H13.** Reklama **sotib olinmadi**, Ad platformasiga **kirilmadi**, toʻlov
> **qilinmadi**. Hammasi hujjat asosida.

---

## Boshlangʻich: reklama Telegramda **qayerda** boʻladi

Reklama **homiylik xabari** shaklida va **faqat ikki joyda** koʻrinadi: [E2|SRC-088]

| Joy | Qanday |
|---|---|
| **Kanal** | barcha postlardan **pastda**, oxirgi xabardan ham pastga aylantirgandan keyin |
| **Bot chati** | chat **ustida**, amal paneli koʻrinishida |

Qoʻshimcha ikki joy: **toʻliq ekranli video** ichida (M30-004) va **global
qidiruv** natijalarida (M30-005). [E2|SRC-088]

**Shaxsiy chatlarda va guruhlarda reklama yoʻq** — hujjat faqat kanal va bot
kontekstini tavsiflaydi.

## Boshlangʻich: foydalanuvchi **nima qila oladi**

1. **Shikoyat qilish** — `can_report` flagi boʻlsa, variantlar roʻyxati bilan. [E2|SRC-088]
2. **Reklamalarni yashirish** — lekin bu **Premium** talab qiladi
   (`PREMIUM_ACCOUNT_REQUIRED` xatosi aynan shuni bildiradi). [E2|SRC-088]
3. **Homiy haqida ma’lumotni koʻrish** — «Sponsor info» bandi majburiy, agar
   tegishli flaglar boʻlsa. [E2|SRC-088]
4. **Havolani ochishdan oldin tasdiqlash** — tashqi havola uchun tasdiq soʻroqi
   **shart** (M30-003). [E2|SRC-088]

## Oʻrta: reklamachi uchun **qat’iy** format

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

## Oʻrta: video reklamalarning **vaqt mantigʻi**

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

## Oʻrta: kanal egasi uchun **50%** — va uning sharti

Uch manba bir xil sonni beradi: ad daromadining **50%** kanal/bot egasiga
boradi. [E2|SRC-088, SRC-089, SRC-081 · LIM-106]

**Lekin ToS ni oʻqimasdan bu sonni kafolat deb tushunish xato:** [E2|SRC-081]
- ulush **haqiqiy koʻrishlar** va **mos kanallar** uchun;
- **istalgan vaqtda, ogohlantirmasdan oʻzgarishi** mumkin;
- bu **xizmat uchun toʻlov emas**, Telegramning **ixtiyoriy ragʻbati** va u
  **toʻxtatilishi** mumkin.

Shuning uchun M30-009 kartasi «50% — **joriy** ragʻbat, shartnomaviy kafolat emas»
degan xulosa bilan tugaydi.

## Ilgʻor: raqamlar bilan ishlash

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

## Ilgʻor: maxfiylik va shaffoflik qatlami

1. **Maqsadlash kanal boʻyicha**, odam boʻyicha emas: reklamachi kanallarni
   koʻrsatadi. [E2|SRC-089]
2. Telegram **shaxsiy chatlar mazmuni va kontaktlarni** maqsadlash uchun
   **ishlatmaydi**. [E2|SRC-089]
3. **«Sponsor info»** bandi — kim reklama berganini koʻrish huquqi. [E2|SRC-088]
4. Tashqi havola **tasdiq soʻroqi** bilan ochiladi; Telegramning oʻz domenlari
   istisno. [E2|SRC-088]
5. Reklamalarni **butunlay oʻchirish** — Premium imkoniyati. [E2|SRC-088]

## Ilgʻor: uchinchi tomon mijozlari uchun iqtisodiy shart

**2022-yil 1-yanvardan** kanal kontentini koʻrsatadigan uchinchi tomon ilovalari
rasmiy homiylik xabarlarini **koʻrsatishi shart**, aks holda **uzib qoʻyiladi**;
shu bilan birga **API bepul** qoladi va ishlab chiquvchilar oʻz monetizatsiyasini
**oshkor qilgan holda** qoʻllashi mumkin. [E2|SRC-088 · LIM-110]

Bu M20 va M48 dagi «rasmiy boʻlmagan mijoz» masalasining iqtisodiy asosi.

## Nima bu modulda YOʻQ

- **Reklama sotib olish qoʻllanmasi**, byudjet maslahati yoki narx prognozi
  (H13 + moliyaviy maslahat berilmaydi).
- **Ad platformasi ToS si** (`ads.telegram.org/tos`) — havoladan **topildi**, lekin
  bu modulda **oʻqilmadi**, shuning uchun unga havola berilmaydi.
- **Boostlar** → **M31** · **Stars balansi** → **M27** · **TON/Gram** → **M29** ·
  **kanal statistikasi** → **M46** · **Premium** → **M10**.
