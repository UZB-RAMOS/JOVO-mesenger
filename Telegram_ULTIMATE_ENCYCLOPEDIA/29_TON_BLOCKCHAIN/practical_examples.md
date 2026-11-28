# M29 — amaliy mashqlar

> **H13.** Bu modulda **pul yoki kripto bilan bogʻliq amal bajariladigan mashq
> yoʻq**. Hamyon ulash, TON yuborish, NFT import qilish, yechib olish — **men
> bajarmaydigan** amallar (T3) va mashqlarda ham **taklif qilinmaydi**.
>
> **Moliyaviy maslahat berilmaydi:** bu yerda «qancha sotib olish kerak» yoki
> «qachon sotish kerak» degan mashq **yoʻq**.

---

## Boshlangʻich — «Nanogramni oʻqishni oʻrganish»

**Maqsad:** API dagi katta sonlarni toʻgʻri tushunish (M29-002).

1. Uchta sonni qogʻozga yozing: `10000000000`, `50000000000`,
   `100000000000000`.
2. Har birini **1 000 000 000 ga boʻling**.
3. Javoblarni M29-011 va M29-008 jadvallari bilan solishtiring.

**Javoblar:** 10 Gram · 50 Gram · 100 000 Gram. [E2|SRC-071, SRC-087]
**Nega muhim:** hujjatdagi son bilan interfeysdagi son **bir xil emas** — birinchisi
nanogramda.

---

## Boshlangʻich — «TON balansi sahifasini topish» (faqat qarash)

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

## Oʻrta — «Standart qiymatlarni hujjatdan oʻqish»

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

## Oʻrta — «Kurs farqini uchta manbadan koʻrish»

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

## Ilgʻor — «Egalikni tekshirish» (xavfsizlik mashqi)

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

## Ilgʻor — «Yechish tayyorgarligi» (amal emas, tayyorgarlik)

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

## Ilgʻor — «Doirani belgilash» (tanqidiy oʻqish mashqi)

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
