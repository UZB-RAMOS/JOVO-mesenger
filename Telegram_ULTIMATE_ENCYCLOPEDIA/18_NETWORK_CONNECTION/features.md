# M18 — NETWORK & CONNECTION · funksiya kartalari

**Tekshirilgan:** **Telegram Desktop 7.4.6 x64 (Windows), 2026-11-26 — faqat-oʻqish inspeksiya (E1)**
· rasmiy hujjatlar 2026-11-26
**Asosiy manbalar:** E1 (`Settings › Advanced › Connection type`) · SRC-039 (`mtproto/mtproto-transports`),
SRC-040 (`api/datacenter`), SRC-041 (`api/links`), SRC-042 (`techfaq`)

> **Modul qoidasi (H6).** Bu modul proksi va transportlarni **tushuntiradi**, lekin:
> hech qanday bloklashni chetlab oʻtish yoʻriqnomasi berilmaydi, noma’lum ommaviy proksilar
> tavsiya qilinmaydi va tashkilot xavfsizlik nazoratini aylanib oʻtishga yordam berilmaydi.
> Proksi parollari va `secret` qiymatlari hech qayerda koʻrsatilmaydi (H1).

---

### M18-001 · Ulanish turi va proksi sozlamalari
**Modul:** M18 · **Egasi (home):** M18 · **Xavf:** T2 · **Holat:** DRAFT

**Yoʻl:** `Settings › Advanced › Data and storage › Connection type` [E1]

Sahifada joriy holat qisqacha koʻrsatiladi (masalan standart TCP ishlatilayotgani), bosilganda
esa **Proxy settings** oynasi ochiladi. Oynada: [E1 · IMG-0003]

| Element | Ma’nosi |
|---|---|
| **Try connecting through IPv6** | IPv6 orqali ulanishga urinish (belgilanadigan katak) |
| **Disable proxy** | proksisiz ishlash |
| **Use system proxy settings** | operatsion tizim proksi sozlamalaridan foydalanish |
| **Use custom proxy** | oʻzingiz kiritgan proksi |
| **Add proxy** | yangi proksi qoʻshish (forma — inspeksiya paytida **ochilmadi**, section 4.2) |

Oynadagi rasmiy izoh: proksi serverlar ma’lum bir mintaqada ulanish boʻlmaganda Telegramga
kirishda yordam berishi mumkin. [E1]

Saqlangan proksilar roʻyxati shu oynada koʻrsatiladi (inspeksiya paytida **boʻsh** edi —
shuning uchun skrinshotda hech qanday server manzili yoʻq). [E1]

![Proxy settings: Disable proxy (1), Use system proxy settings (2), Use custom proxy (3)](screenshots/18_proxy_settings_win_v7.4.6_001.png)

**Platformalar**

| | Windows | macOS/Linux | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | **AVAILABLE·E1** | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Skrinshotlar:** IMG-0003 · **Rasmiy manbalar:** — (E1) · **Bogʻliq:** M16, M44

---

### M18-002 · Proksi turlari: SOCKS5 va MTProto proxy
**Xavf:** T2 · **Holat:** DRAFT

Telegram **ikki xil** proksini qoʻllab-quvvatlaydi va ularning parametrlari rasmiy havola
formatida koʻrinadi: [E2|SRC-041]

| Turi | Parametrlari |
|---|---|
| **MTProxy** (MTProto proxy) | `server` (IP yoki host), `port`, **`secret`** |
| **SOCKS5** | `server`, `port`, ixtiyoriy `user`, ixtiyoriy `pass` |

**Asosiy farq:** MTProxy — Telegramning **oʻz** proksi turi va u `secret` kaliti bilan ishlaydi;
SOCKS5 — umumiy standart proksi boʻlib, u login/parol bilan himoyalangan boʻlishi mumkin.

**H1 qoidasi:** `secret` va `pass` qiymatlari — **sir**. Ular skrinshotda, logda yoki hujjatda
koʻrsatilmaydi.

**Rasmiy manbalar:** SRC-041 · **Bogʻliq:** M44 (infratuzilma), M45

---

### M18-003 · Proksi havolalari (`t.me` va `tg://`) va ulardagi xavf
**Xavf:** **T2 — havolani bosish proksi qoʻshadi** · **Holat:** DRAFT

Proksini **havola** orqali ulashish mumkin: hujjatda ham `t.me` koʻrinishi, ham `tg://`
koʻrinishi tasvirlangan, va yuqoridagi parametrlar aynan shu havolalar ichida uzatiladi. [E2|SRC-041]

**Xavfsizlik xulosasi (muhim):**
- SOCKS5 havolasi **foydalanuvchi nomi va parolni havolaning oʻzida** olib yuradi — ya’ni
  bunday havolani boshqa birovga yuborsangiz, parolni ham yuborgan boʻlasiz. [E2|SRC-041]
- Chatda kelgan proksi havolasini bosish — begona serverni **oʻz trafigingizga qoʻyish**
  demakdir. Noma’lum manbadan kelgan proksi havolalari bosilmaydi (M45).
- Men hech qanday proksi havolasini ochmayman va proksi qoʻshmayman (H6, H8).

**Rasmiy manbalar:** SRC-041 · **Bogʻliq:** **M45**, M03 (havolalar)

---

### M18-004 · Proksi ishlatilganda nima oʻzgaradi
**Xavf:** T0 (tushuntirish) · **Holat:** DRAFT

**Hujjatdan ma’lum:** proksi — Telegram serverlari bilan oʻrtangizdagi **uchinchi server**;
ulanish parametrlari (manzil, port, maxfiy kalit yoki parol) uning egasiga tegishli. [E2|SRC-041]

**Xulosa — rasmiy manbada yozilmagan, mantiqiy natija [`NOT VERIFIED·E5`]:** proksi operatori **mazmunni** koʻra olmaydi
(MTProto shifrlangan), lekin **siz uning serveriga ulanayotganingizni**, ulanish vaqtini va
hajmini biladi. Shuning uchun:
- noma’lum ommaviy proksilar **tavsiya qilinmaydi**;
- proksi — maxfiylik vositasi emas, **ulanish vositasi**;
- ishonchsiz proksi ulanish metama’lumotini yigʻishi mumkin.

**Loyiha qoidasi (H6):** tashkilot tarmogʻidagi cheklovlarni aylanib oʻtish uchun proksi
sozlash boʻyicha koʻrsatma berilmaydi.

**Rasmiy manbalar:** SRC-041 · **Bogʻliq:** **M45**, **M02**, M44

---

### M18-005 · Transport protokollari (MTProto)
**Xavf:** T0 · **Holat:** DRAFT

MTProto TCP ustida bir necha **transport** varianti bilan ishlaydi; serverni ularni
**sarlavha (header)** boʻyicha ajratadi: [E2|SRC-039]

| Transport | Qisqacha |
|---|---|
| **Abridged** | eng kam qoʻshimcha ma’lumot: uzunlik bitta baytga sigʻsa, bitta bayt bilan |
| **Intermediate** | 4 baytli moslashuv kerak boʻlganda; uzunlik 4 bayt (little endian) |
| **Padded intermediate** | intermediate ning **toʻldirishli** varianti — hujjatga koʻra **obfuskatsiya** bilan birga, provayder bloklarini chetlab oʻtish uchun moʻljallangan |
| **Full** | uzunlik + ketma-ketlik raqami + CRC32 (eng toʻliq konvert) |

**Quick ACK:** ba’zi TCP transportlar «tezkor tasdiq» rejimini qoʻllaydi — uzunlik maydonining
eng yuqori biti qoʻyilsa, server qabul qilinganini tez bildiradi. [E2|SRC-039]

> **H6 eslatmasi:** yuqoridagi tavsif — rasmiy hujjatdagi **faktlar**. Bu modul bloklashni
> chetlab oʻtish boʻyicha amaliy koʻrsatma bermaydi.

**Rasmiy manbalar:** SRC-039 · **Bogʻliq:** **M41** (MTProto), M44

---

### M18-006 · Data markazlar (DC) va ularning manzillari
**Xavf:** T0 · **Holat:** DRAFT

Serverlar dunyoning turli joylarida joylashgan bir necha **data markazga** boʻlingan.
Mijoz DC roʻyxatini **konfiguratsiya** soʻrovi orqali oladi; har bir DC ning **id**, **ip**
va **port** i bor. [E2|SRC-040]

**Muhim nuans:** hujjat ochiq aytadi — **ip va port tez-tez oʻzgarishi mumkin**, bu proksi
serverlar yuklamasiga va foydalanuvchining joylashuviga bogʻliq. [E2|SRC-040]

**Amaliy ma’no:** «Telegram IP manzillarini firewallga qoʻshaman» degan yondashuv
ishonchsiz — roʻyxat oʻzgaruvchan. (Tashkilot nazoratini aylanib oʻtish emas, balki
nega statik roʻyxat ishlamasligining tushuntirishi.)

**Rasmiy manbalar:** SRC-040 · **Bogʻliq:** M44, M41

---

### M18-007 · DC migratsiyasi: nega ba’zan boshqa serverga oʻtadi
**Xavf:** T0 · **Holat:** DRAFT

Birinchi ulanishda mijoz qaysi DC ga tegishli ekanini **bilmaydi**: u tasodifiy manzilga
shifrlangan ulanish ochadi va soʻrovni oʻsha yerga yuboradi. [E2|SRC-040]

Keyin server yoʻnaltiradi: [E2|SRC-040]
- raqam roʻyxatdan oʻtgan boʻlsa — **`PHONE_MIGRATE_X`** xatosi bilan kerakli DC ga;
- yangi foydalanuvchi boʻlsa — **IP manzili boʻyicha eng yaqin DC** aniqlanadi va kerak
  boʻlsa **`NETWORK_MIGRATE_X`** bilan yoʻnaltiriladi.

Hujjatga koʻra, DC ga yoʻnaltirishlarning **95%** i aynan kirish/roʻyxatdan oʻtish
bosqichida yuz beradi. [E2|SRC-040·LIM-048]

**Limitlar:** LIM-048 · **Rasmiy manbalar:** SRC-040 · **Bogʻliq:** M34 (autentifikatsiya), M24

---

### M18-008 · Fayllar DC ga bogʻlangan →M09
Fayl qaysi DC da saqlangan boʻlsa, **faqat oʻsha DC dan** yuklab olinadi; shuning uchun har bir
faylda `dc_id` boʻladi. Notoʻgʻri ulanishdan urinilsa, **`FILE_MIGRATE_X`** xatosi qaytadi. [E2|SRC-040]
Fayllar bilan ishlash — **M09**; bu yerda faqat tarmoq tomoni.

---

### M18-009 · Shifrlash kalitlari DC lar orasida koʻchirilmaydi
**Xavf:** T0 · **Holat:** DRAFT

Hujjatdagi muhim xavfsizlik fakti: **shifrlash kalitlari DC lar orasida koʻchirilmaydi** —
har bir yangi DC bilan shifrlangan ulanish **noldan** quriladi; mavjud kalit esa alohida
«avtorizatsiya koʻchirish» jarayoni bilan joriy foydalanuvchiga bogʻlanadi. [E2|SRC-040]

**Nega muhim?** Bu — bitta DC ning buzilishi boshqa DC dagi ulanishlarni avtomatik ochib
qoʻymasligini anglatadi (M41, M45).

**Rasmiy manbalar:** SRC-040 · **Bogʻliq:** **M41**, **M45**

---

### M18-010 · CDN va «senzura uchun ishlatilishi mumkinmi?» savoli
**Xavf:** T0 · **Holat:** DRAFT

Texnik FAQ dagi savol-javob: CDN lar **faqat shifrlangan ma’lumot** oladi, uni **ocha
olmaydi** va **almashtira olmaydi**; CDN bilan muammo boʻlsa, fayl foydalanuvchiga
toʻgʻridan-toʻgʻri Telegram serveridan yetkaziladi. [E2|SRC-042]

**Amaliy ma’no:** CDN tezlik uchun, kontrol uchun emas. Batafsil infratuzilma — **M44**.

**Rasmiy manbalar:** SRC-042 · **Bogʻliq:** **M44**, M41

---

### M18-011 · Avtomatik media yuklash →M09
`Settings › Advanced › Automatic media download` boʻlimida **uchta alohida kalit** bor:
**shaxsiy chatlar**, **guruhlar** va **kanallar** uchun. [E1]
Saqlash joyi, yuklab olish yoʻli va lokal xotira ham shu sahifada — toʻliq tavsif **M09**.

---

### M18-012 · Ma’lumot sarfi (Data Usage)
**Xavf:** — · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

Telegram Desktop 7.4.6 ning `Advanced` sahifasida **trafik statistikasi** (qancha ma’lumot
sarflangani) **topilmadi** — faqat avtomatik yuklash kalitlari va saqlash sozlamalari bor. [E1]

Mobil ilovalarda bunday boʻlim bormi — `NOT VERIFIED`; mobil E1 yoki rasmiy sahifa kerak.

**Rasmiy manbalar:** — · **Bogʻliq:** M09, M22

---

### M18-013 · Ulanish muammolari →M24
**Xavf:** T0 · **Holat:** DRAFT

Yuqoridagi faktlardan kelib chiqadigan diagnostika tartibi:

| Belgi | Ehtimoliy sabab | Qayerga qarash |
|---|---|---|
| «Connecting…» uzoq turadi | tarmoq yoki DC ga yetib borilmayapti | M18-001 (ulanish turi), M24 |
| Faqat fayl yuklanmayapti | fayl boshqa DC da (`FILE_MIGRATE_X`) | M18-008, M09 |
| Kirish bosqichida uzilish | DC migratsiyasi (`PHONE_MIGRATE_X`) | M18-007, M34 |
| Proksi yoqilgan, lekin sekin | proksi serveri yuklangan | M18-004 |

Toʻliq nosozliklar qoʻllanmasi — **M24**.

**Rasmiy manbalar:** SRC-040 · **Bogʻliq:** **M24**, M34

---

### M18-014 · Server tomonidagi cheklovlar va bloklash
**Xavf:** T0 · **Holat:** DRAFT · **Qoida: H6**

Ba’zi mintaqalarda provayder yoki davlat darajasida bloklash boʻlishi mumkin; Telegram
hujjatlari **padded intermediate** transporti va obfuskatsiyani aynan shunday bloklarga
qarshi vosita sifatida tilga oladi. [E2|SRC-039]

**Bu loyihaning qat’iy pozitsiyasi:**
- biz bloklash **mavjudligini** va Telegramda qanday texnik vositalar borligini **hujjatlaymiz**;
- biz **qanday chetlab oʻtish** boʻyicha koʻrsatma bermaymiz;
- **tashkilot** (ish joyi, maktab) tarmogʻidagi nazoratni aylanib oʻtishga yordam bermaymiz;
- noma’lum ommaviy proksi yoki VPN **tavsiya qilinmaydi** — ular trafik metama’lumotini
  koʻradi (M18-004).

**Rasmiy manbalar:** SRC-039 · **Bogʻliq:** **M44**, **M45**

---

## Seed qoplamasi (section 15)
Proxy Settings → M18-001 · SOCKS5 → M18-002 · MTProto Proxy → M18-002 · Connection Type →
M18-001 + M18-005 · Data Usage → M18-012 (`NOT VERIFIED`) · Network Settings → M18-001 ·
Automatic Media Download → M18-011 →M09 · Connection Diagnostics → M18-013 →M24 ·
Connection Problems → M18-013 →M24 · Web Connectivity → M18-006 + M18-010 (DC va CDN;
Telegram Web ning oʻzi →M20) · Server-Side Restrictions → M18-014.
**Qoʻshimcha topilgan:** proksi havolalari va ulardagi parol xavfi (M18-003), transport
protokollari (M18-005), DC migratsiyasi va xato kodlari (M18-007), fayl–DC bogʻliqligi
(M18-008), kalitlarning DC lar orasida koʻchirilmasligi (M18-009), CDN va senzura savoli (M18-010).
