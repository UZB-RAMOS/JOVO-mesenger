# M25 — LIMITS & RESTRICTIONS (darslik)

**Sana:** 2026-11-26 · **Kartalar:** `features.md` (M25-001 … M25-026, **generatsiya qilingan**)
**Registr:** `ASSETS/limits.csv` — **62 yozuv** · **Generator:** `_SYSTEM/tools/generate_limits_module.ps1`

> **Halol boshlanish:** Telegramda «limitlar sahifasi» **yoʻq**. Chegaralar oʻnlab
> hujjatga sochilgan: `telegram.org/faq`, `faq_premium`, `faq_channels`, `api/*`
> sahifalari va `bots/*`. Shuning uchun bu modul **ikki qismdan** iborat: registr
> (`limits.csv`) va shu registrdan **generatsiya qilinadigan** kartalar. Qoʻlda fakt
> yozilmaydi — shunda raqam **bir joyda** yashaydi va bir joyda tuzatiladi.

---

## Boshlangʻich: nega «limit» degan soʻz oʻzi chalkash

Telegram hujjatlarida chegaralar **uch xil** koʻrinishda uchraydi va ularni
aralashtirish eng koʻp uchraydigan xato:

1. **Aniq son** — hujjatda soʻzma-soʻz: stiker tomoni **512** piksel, fayl **2 GB**
   (Premium bilan **4 GB**), guruh **200 000** a’zo, bot buyrugʻi **32** belgi.
2. **Server sozlamasi** — hujjat chegara **borligini** aytadi, lekin sonni bermaydi:
   masalan `config:story_expiring_limit`. Son mijozga **serverdan** keladi va
   oʻzgarishi mumkin. Registrda **62 yozuvdan 17 tasi** aynan shunday.
3. **Diapazon yoki tavsif** — `1-5` oynacha, `-100..100` naqsh intensivligi,
   `5-7` raqamli kirish kodi.

**Amaliy qoida:** «Telegramda limit X» degan gap **sanasi va manbasi** bilan aytilishi
kerak. Shu sababli registrda har qatorda `src_id` va `accessed_on` bor.

## Oʻrta: eng koʻp soʻraladigan chegaralar

| Savol | Javob | LIM |
|---|---|---|
| Guruhga nechta odam sigʻadi? | **200 000** | LIM-001 |
| Kanalga nechta obunachi? | **cheksiz** | LIM-002 |
| Fayl oʻlchami? | **2 GB**, Premium bilan **4 GB** | LIM-008, LIM-009 |
| Nechta chat mahkamlanadi? | bepulda **5** (Premium ikki barobar) | LIM-012 |
| Bio uzunligi? | bepulda **70** belgi | LIM-013 |
| Nechta ommaviy username? | **10** | LIM-014 |
| Stiker oʻlchami? | bir tomoni **aynan 512** px | LIM-029 |
| Stiker animatsiyasi? | **3 s**, **60 FPS** | LIM-032, LIM-033 |
| Desktopda nechta akkaunt? | qisqartmalar roʻyxatida **6 slot** (E1) | LIM-049 |

**Diqqat qiling:** LIM-003 — kanal egasi **faqat birinchi 200** obunachini qoʻlda
taklif qila oladi. Bu **obunachilar chegarasi emas** (u cheksiz), balki **taklif
qilish** chegarasi. Registrdagi `notes` maydoni aynan shunday chalkashliklarni ushlab
turish uchun bor.

## Ilgʻor: server sozlamasidagi chegaralar bilan qanday ishlash

17 yozuvda son **yoʻq** — faqat konfiguratsiya kaliti. Mijoz uni `help.getConfig` yoki
`help.getAppConfig` orqali oladi. Bundan **uch** amaliy xulosa chiqadi:

1. **Hujjatdan** aniq sonni olish mumkin emas — faqat kalitni.
2. **Sinab** bilib olish mumkin: chegaraga yetganda ilova aniq xabar beradi (masalan
   `QUICK_REPLIES_TOO_MUCH`, `REPLY_MESSAGES_TOO_MUCH`).
3. Topilgan son **sana bilan** registrga yoziladi va **E1** deb belgilanadi —
   chunki u hujjatdan emas, kuzatishdan keldi.

Shu sababli M25 ning mashqlari aynan shu sonlarni **toʻldirishga** qaratilgan.

## Ilgʻor: chegaraga yetganda nima boʻladi

Chegara **xato** bilan bildiriladi va xato kodi uning turini aytadi (toʻliq taksonomiya —
**M24-002**):

- **400** + maxsus matn — mazmunli chegara (`QUICK_REPLIES_TOO_MUCH`);
- **420 FLOOD** — chastota chegarasi: `FLOOD_WAIT_X`, `SLOWMODE_WAIT_X`,
  `FLOOD_PREMIUM_WAIT_X` (bu oxirgisi Premium bilan olib tashlanadi);
- **303** — chegara emas, **marshrut**: soʻrov boshqa DC ga yuborilishi kerak.

Ya’ni «limit» va «vaqtincha kutish» — boshqa-boshqa narsa. Birinchisi **sigʻim**,
ikkinchisi **tezlik**.

## Nima bu modulda YOʻQ

- **Chegaralarni chetlab oʻtish** usullari (H6). Registr nimaga ruxsat berilganini
  koʻrsatadi, undan qanday oʻtishni emas.
- **Qoʻlda yozilgan fakt.** Har bir raqam `limits.csv` dan keladi; `features.md` ni
  qoʻlda tahrirlash keyingi generatsiyada **yoʻqoladi**.
- **Barcha chegaralar.** 62 yozuv — bu **topilgan va tasdiqlangan** qism, toʻliq
  roʻyxat emas. Qolgan modullar yozilgani sari registr oʻsadi.
