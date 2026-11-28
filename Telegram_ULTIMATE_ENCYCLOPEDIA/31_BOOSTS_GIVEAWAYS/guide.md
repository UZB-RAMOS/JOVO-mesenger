# M31 — BOOSTS & GIVEAWAYS · qoʻllanma

**Tekshirilgan:** hujjatlar 2026-11-27 · **Dalil:** E2
**Kartalar:** `features.md` (M31-001 … M31-024) · **Manbalar:** `references.md`

> **`[DOC-ONLY]`.** Bu boʻlimdagi hech bir amal men tomonidan bajarilmadi:
> boost berilmadi, giveaway ochilmadi, Premium sovgʻa qilinmadi, Stars
> sarflanmadi (H13). Mashqlar **siz uchun** yozilgan.

---

## Boshlangʻich — boost nima va u nimaga yaraydi

**Bir qatorda:** boost — Premium foydalanuvchining kanalga beradigan ovozi;
ovozlar yigʻilib **daraja** beradi; daraja **imkoniyat** ochadi.

Uchta narsani ajratib olish kerak, chunki ular tez-tez aralashtiriladi:

| Tushuncha | Nima | Qaysi karta |
|---|---|---|
| **Boost** | bitta ovoz | M31-001 |
| **Slot** | ovoz berish *huquqi*; Premiumda bir nechta boʻladi | M31-002 |
| **Daraja** (level) | boostlar yigʻindisidan kelib chiqadigan bosqich | M31-006 |

### Boost berish — uch qadam
1. Kanalga kiring va boost tugmasini bosing (yoki boost havolasini ochib).
2. Qaysi **slot** bilan boost berishni tanlaysiz.
3. Kanalda bir necha soniyadan keyin **xizmat xabari** paydo boʻladi (M31-012).

Premium obunasi boʻlmasa, bu oqim boshlanmaydi — API `PREMIUM_ACCOUNT_REQUIRED`
qaytaradi (M31-003).

### Slotlar qayerdan keladi
- Premium obunasini **sotib olish** — slot beradi (nechta ekani
  **hujjatlanmagan**, M31-002).
- Birovga Premium **sovgʻa qilish** — yuboruvchiga **3 ta** qoʻshimcha slot
  (standart), qabul qiluvchiga **1 ta** (M31-002).
- **Giveawayda gʻolib boʻlish** — kanalga **4 ta** boost (standart), lekin
  ular obuna muddati tugaguncha **qotib qoladi** (M31-018).

### Eng koʻp beriladigan savolga halol javob
> «2-darajaga chiqish uchun nechta boost kerak?»

**Rasmiy hujjatlarda bu son yoʻq** (M31-006). Uni faqat kanalning oʻzi aytadi:
boost panelida «keyingi darajaga qancha qoldi» koʻrsatiladi, bu
`next_level_boosts` qiymati (M31-005). Internetda uchraydigan jadvallar —
server qiymatining **bir kundagi** holati; ular **manba emas**.

---

## Oʻrta — darajalar jadvali va giveaway oqimi

### Daraja nimani ochadi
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

### Giveaway oʻtkazish — oqim
1. **Tekshiring:** funksiya yoqilganmi (`giveaway_gifts_purchase_available`;
   standart — **false**, M31-013).
2. **Variant tanlang:** nechta gʻolib va necha oylik Premium (M31-014).
3. **Shartlarni qoʻying:** faqat yangi obunachilar · davlatlar (max **10**) ·
   qoʻshimcha kanallar (max **10**) — M31-015.
4. **Muddat:** eng koʻp **31 kun** (standart, M31-016).
5. **Toʻlang** — oddiy toʻlov oqimi (M31-014).
6. **Yakun:** Telegram gʻoliblarni **tasodifiy** tanlaydi va natija xabarini
   yuboradi (M31-017).

### Premium giveaway va Stars giveaway — farqi

| | Premium giveaway | Stars giveaway |
|---|---|---|
| Sovrin | obuna (oylar) | Stars (`per_user_stars`) |
| Kanalga boost | `giveaway_boosts_per_premium` (**4**) | `yearly_boosts` |
| Boost muddati | sovgʻa obunasi davomida | **1 yil** |
| Olinmagan sovrin | `unclaimed_count` — keyin nima boʻlishi **hujjatlanmagan** | shart bajarilsa **qaytariladi** |

---

## Ilgʻor — rejalashtirish, xatolar va oʻqiladigan maydonlar

### Rejalashtirishdagi eng qimmat xato
**Gʻoliblar soni obunachilar sonidan koʻp boʻlsa**, Stars giveaway toʻliq
tarqatilmaydi va qolgani yaratuvchiga qaytariladi (M31-021). Shuning uchun
gʻoliblar sonini **hozirgi** obunachi sonidan kelib chiqib tanlang, kutilgan
oʻsishdan emas.

### Boostni qayta ishlatish — sovitish muddati
Slotni boshqa kanalga oʻtkazish darhol ishlamaydi: `cooldown_until_date`
tugamaguncha API **420 `FLOOD_WAIT_X`** qaytaradi (M31-004). Muddat uzunligi
**hujjatlanmagan**, shuning uchun «bir hafta» kabi sonlarni aytmang — qiymatni
obyektdan oʻqing.

### Superguruh uchun kuchli, lekin kam ishlatiladigan sozlama
`channels.setBoostsToUnblockRestrictions` — «**N boost** bergan a’zo slowmode va
standart cheklovlardan ozod». Diapazon **1–8**, oʻchirish **0** (M31-009).
Bu — faol a’zolarni ragʻbatlantirishning rasmiy yoʻli.

### Kanal egasi uchun oʻqishga arzigulik maydonlar

| Maydon | Nega muhim |
|---|---|
| `next_level_boosts` | **yagona ishonchli** «qancha qoldi» manbasi |
| `premium_audience` | auditoriyaning Premium nisbati — boost potensiali |
| `gift_boosts` | boostning qancha qismi giveaway/sovgʻadan kelgan |
| `boosts_unrestrict` | cheklovdan ozod qilish chegarasi |
| `restricted_sponsored` | reklama oʻchirilganmi (**faqat egaga** koʻrinadi) |

### Maxfiylik va xavfsizlik
- **Boost berganlar roʻyxati** boshqa odamlarning ismlarini koʻrsatadi — uni
  skrinshotga olmang va hujjatlarga koʻchirmang (H7, M31-011).
- **Gift code — sir.** Havolani bilgan har kim obunani olishi mumkin; kodni
  ochiq joyda yozmang (H1, M31-019).
- **Soxta giveaway** — keng tarqalgan firibgarlik naqshi. Rasmiy giveaway
  natijasi **kanalning oʻzida** xizmat xabari sifatida chiqadi va gift code
  **Telegram xizmat akkauntidan** keladi (M31-017). Shaxsiy xabarda «siz
  gʻolib boʻldingiz, havolani bosing» degan xabar — **boshqa narsa**; himoya
  naqshlari **M45** da.

### Nima hujjatlanmagan (bu modulning halol qarzlari)
1. Har **daraja** uchun boost soni (M31-006).
2. Boostning **amal muddati** (`expires` bor, son yoʻq) (M31-011).
3. Sovitish muddatining **uzunligi** (M31-004).
4. Boost **havolasining formati** (`boost_url` bor, tuzilishi yoʻq).
5. Bitta Premium **sotib olishdagi** slot soni (M31-002).
6. Olinmagan **Premium** sovrinlarning taqdiri (M31-021).

Bu sonlarning hech biri «taxminan» koʻrsatilmadi — §5.3 boʻyicha ular
`NOT VERIFIED` boʻlib qoldi.
