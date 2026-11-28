# M13 — CALLS & COMMUNICATION · funksiya kartalari

**Tekshirilgan:** rasmiy hujjatlar 2026-11-25 · Telegram Desktop 7.4.6 x64 (versiya E1; qoʻngʻiroq
interfeysi **ochilmadi** — qoʻngʻiroq qilish T2/ommaviy harakat, H14)
**Asosiy manbalar:** SRC-024 (`api/end-to-end/video-calls`), SRC-025 (`api/end-to-end/voice-calls`,
eski), SRC-026 (`api/group-calls`), SRC-012 (`api/end-to-end`)

> **Platforma jadvallari.** Manbalar protokol darajasida: funksiya borligini tasdiqlaydi, menyu
> yoʻlini emas. Platforma qatorlari `NOT VERIFIED·E5`, protokol qatori E2.

---

### M13-001 · Shaxsiy qoʻngʻiroqlar (1:1 ovozli va video)
**Modul:** M13 · **Egasi (home):** M13 · **Xavf:** T2 (qoʻngʻiroq — tashqi harakat) · **Holat:** DRAFT

**Nima bu?** Ikki foydalanuvchi orasidagi ovozli yoki video qoʻngʻiroq. **Uchdan-uchgacha
shifrlangan (E2E)** — bu oddiy bulutli chatlardan farqli oʻlaroq, Secret Chat bilan bir qatordagi
himoya darajasi. [E2|SRC-024]

**Qanday ishlaydi (qisqacha):**
1. Qoʻngʻiroq qiluvchi tomon 2048 bitli Diffie–Hellman parametrlarini serverdan oladi va
   maxfiy son tanlaydi. [E2|SRC-024·LIM-028]
2. Birinchi xabarda **`g_a` ning oʻzi emas, uning SHA256 xeshi** yuboriladi — bu odatdagi ikki
   xabarli DH ning uch xabarli modifikatsiyasi va u kalit tasdiqlashni mumkin qiladi. [E2|SRC-024]
3. Chaqirilayotgan tomon **bitta qurilmada** qabul qiladi; shundan keyin server qolgan barcha
   qurilmalariga «qoʻngʻiroq bekor qilindi» xabarini yuboradi, ya’ni bitta qoʻngʻiroqni ikki
   qurilmada qabul qilib boʻlmaydi. [E2|SRC-024]
4. Ikkala tomon umumiy kalitni hisoblaydi; media paketlari shu kalit bilan shifrlanadi. [E2|SRC-024]

**Ikki hujjat, ikki davr (section 5.5):** `api/end-to-end/voice-calls` — **2020-yil 14-avgustdan
oldingi** (7.0 dan past) ilovalardagi **faqat ovozli** qoʻngʻiroqlar uchun; `api/end-to-end/video-calls`
— **7.0 va undan yuqori** versiyalardagi ovozli **va** video qoʻngʻiroqlar uchun. Yangi ilovalar
uchun ikkinchisi amal qiladi. [E2|SRC-024, SRC-025] (SRC-025 — E6: eskirgan hujjat)

**Platformalar**

| | Protokol | Windows | macOS/Linux | Android | iOS | Web |
|---|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-024 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Limitlar:** LIM-028 (2048 bitli DH tub soni)
**Skrinshot mavjud emas:** qoʻngʻiroq interfeysi ochilmadi (qoʻngʻiroq qilish — tashqi harakat).

**Rasmiy manbalar:** SRC-024, SRC-025 · **Bogʻliq:** M02 (maxfiylik), M41 (MTProto), M45 (tahdidlar)

---

### M13-002 · Kalitni tasdiqlash — 4 ta emoji (call-encryption verification) †
**Xavf:** T0 (faqat solishtirish) · **Holat:** DRAFT

**Nima bu?** Qoʻngʻiroq boshlangach ikkala tomon ekranida **4 ta emoji** koʻrinadi. Agar ular bir
xil boʻlsa, oʻrtada hech kim yoʻq (MiTM hujumi yoʻq). [E2|SRC-024]

**Qanday hisoblanadi?** Shaxsiy qoʻngʻiroqlarda umumiy kalit va qoʻngʻiroq qiluvchining `g_a`
qiymati birlashtirilib SHA256 olinadi; natijadagi **32 bayt** toʻrtta emojiga aylantiriladi —
guruh qoʻngʻiroqlaridagi **bir xil algoritm** bilan. [E2|SRC-024]

**Algoritmning oʻzi** (alohida hujjatda): 32 bayt ketma-ket **4 ta 8 baytli boʻlakka** boʻlinadi;
har bir boʻlakning birinchi baytidagi eng yuqori bit nolga tushiriladi; boʻlak big-endian
64 bitli son sifatida oʻqiladi; soʻng u **333 ta elementdan iborat** qat’iy tartiblangan emoji
jadvalining uzunligiga boʻlinib, qoldiq indeks sifatida ishlatiladi. [E2|SRC-033·LIM-027]

**Nega 4 ta yetarli?** Amaldagi hujjat buni ikki xil ifodalaydi: hujumchi faqat bitta urinishda
toʻgʻri koʻrinishni hosil qilishi kerak, va toʻrtta emoji beradigan **33 bitdan sal koʻproq
entropiya** hujumni juda ehtimoldan yiroq qiladi; shuningdek hujumning oldini olish ehtimoli
**0,9999999999** deb keltiriladi. [E2|SRC-024]

> **Tuzatish (B3 red-team, RT-08):** avvalgi qoralamada «333» raqami SRC-024 ga nisbat berilgan
> edi. Qayta tekshiruvda bu raqam oʻsha sahifada **yoʻqligi** aniqlandi — u `E2E Group Calls`
> hujjatida (SRC-033). Iqtibos tuzatildi. Eski (7.0 dan past) hujjatda ham 333 raqami bor,
> lekin u E6 (eskirgan) hisoblanadi.

**Amaliy qoida (M45 bilan):** muhim suhbatdan oldin emojilarni **ovoz chiqarib** solishtiring.
Agar ular mos kelmasa — qoʻngʻiroqni tugating va qayta qoʻngʻiroq qiling.

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-024 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Limitlar:** LIM-027 (333 ta emoji, 4 tasi koʻrsatiladi)

**Rasmiy manbalar:** SRC-024 · **Bogʻliq:** M45 (xavfsizlik), M02 (E2E)

---

### M13-003 · P2P yoki relay (reflectors) — va bu maxfiylikka qanday ta’sir qiladi
**Xavf:** T0 (hujjat) · **Holat:** DRAFT

**Nima bu?** Shifrlangan paketlar ikki yoʻldan biri bilan boradi: toʻgʻridan-toʻgʻri
suhbatdoshga (**P2P**) yoki Telegram **relay serverlari** (hujjatda *reflectors*) orqali. [E2|SRC-024]

**Maxfiylik ma’nosi (muhim):**
- **P2P** — tezroq va kamroq kechikish, lekin suhbatdosh sizning **IP manzilingizni** koʻradi.
- **Relay** — IP yashirin qoladi, lekin trafik Telegram serverlari orqali oʻtadi.
- Ikkala holatda ham **mazmun E2E shifrlangan** boʻlib qoladi — relay serveri ovozni ocha olmaydi. [E2|SRC-024]

**Sozlama qayerda?** «Peer-to-peer» tanlovi maxfiylik sozlamalarida (hamma / kontaktlar / hech kim) —
uy moduli **M02**. Bu yerda faqat texnik tomoni yoritilgan.

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-024 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-024, SRC-025 · **Bogʻliq:** **M02** (sozlama), M44 (tarmoq), M45

---

### M13-004 · Guruh qoʻngʻiroqlarining uch turi
**Xavf:** T0 · **Holat:** DRAFT

Hujjat guruh qoʻngʻiroqlarini **uch toifaga** ajratadi — ularni aralashtirmaslik kerak,
chunki imkoniyatlari har xil: [E2|SRC-026]

| Turi | Nimaga bogʻlangan | Kim boshlaydi | Oʻziga xosligi |
|---|---|---|---|
| **Video chat / livestream** | oddiy guruh, superguruh yoki kanal | `manage_call` huquqiga ega admin | bitta guruh/kanalda bir vaqtda **bitta**; yangisi avvalgisini toʻxtatadi |
| **Live story** | foydalanuvchi, superguruh yoki kanalning **storysi** | egasi yoki admin | har bir egada bitta faol; **pullik izoh va xayriya**; obunachilar roʻyxati tepasida koʻrinadi |
| **Conference (konferensiya)** | hech qanday guruhga bogʻlanmagan | istalgan foydalanuvchi | **taklif havolasi** bor; **blokcheyn asosida E2E** shifrlangan |

Qoʻshimcha: superguruh/kanalda bir vaqtda **ham** live story, **ham** video chat boʻlishi mumkin;
oddiy guruh story joylay olmagani uchun uning live storysi ham boʻlmaydi. [E2|SRC-026]

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M05, M06, M12, M32

---

### M13-005 · Video chat va livestream (guruh/kanalda)
**Xavf:** T2 · **Holat:** DRAFT

**Nima bu?** Guruh yoki superguruhga bogʻlangan guruh qoʻngʻirogʻi **video chat** deb,
kanalga bogʻlangani esa **livestream** deb ataladi. [E2|SRC-026]

**Kim boshlay oladi?** Faqat **`manage_call`** admin huquqiga ega adminlar. [E2|SRC-026]
**Cheklov:** bitta guruh/kanalda bir vaqtda bitta; yangisini boshlash avvalgisini tugatadi. [E2|SRC-026]
**Rejalashtirish:** video chat/livestreamni **oldindan belgilangan vaqtga** rejalashtirish mumkin. [E2|SRC-026]
**Kanal nomidan qoʻshilish:** faqat video chat/livestreamda oʻz kanali nomidan qoʻshilish mumkin;
live story va konferensiyaga faqat oʻz nomingizdan qoʻshilasiz. [E2|SRC-026]

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-026 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M05 (admin huquqlari), M06, M32 (translyatsiya)

---

### M13-006 · Konferensiya qoʻngʻirogʻi va qoʻngʻiroq havolasi (Call Links)
**Xavf:** T2 · **Holat:** DRAFT

**Nima bu?** Hech qanday guruh yoki kanalga bogʻlanmagan guruh qoʻngʻirogʻi. Uning **taklif
havolasi** boshqalarga ulashiladi va shu havola orqali odamlar qoʻngʻiroqqa qoʻshiladi —
ya’ni «qoʻngʻiroq havolasi» aynan shu. [E2|SRC-026]

**Shifrlash:** konferensiyalar **blokcheyn yordamida uchdan-uchgacha shifrlanadi** — alohida
protokol va API bilan boshqariladi. [E2|SRC-026]

**Emoji tasdigʻi bu yerda boshqacha ishlaydi.** Guruhda bitta `g_a` yoʻq, shuning uchun
emojilar **blokcheyn holati va barcha ishtirokchilarning tasodifiy sonlari** asosida
«commit-reveal» (avval majburiyat, keyin oshkor qilish) sxemasi bilan hosil qilinadi. Bu
bitta ishtirokchining — hatto blok yaratuvchining ham — natijaga ta’sir qilishiga yoʻl
qoʻymaydi. Agar server turli ishtirokchilarga turli bloklar bersa (fork), ularning emojilari
**doimiy ravishda farq qila boshlaydi** — ya’ni hujum koʻrinib qoladi. [E2|SRC-033]

**Amaliy qoida:** konferensiyada ham emojilarni solishtiring; ular **hammada bir xil** boʻlishi
kerak. Emojilar faqat jarayon hamma uchun muvaffaqiyatli tugagach koʻrsatiladi. [E2|SRC-033]

**1:1 dan konferensiyaga oʻtish:** davom etayotgan shaxsiy qoʻngʻiroqni konferensiyaga
**koʻchirish** mumkin: yangi konferensiya yaratiladi, keyin 1:1 qoʻngʻiroq maxsus sabab bilan
tugatiladi va ikkinchi tomon yangi konferensiyaga qoʻshila oladi. [E2|SRC-026]

**Xavfsizlik eslatmasi:** qoʻngʻiroq havolasi — kirish kaliti. Uni ommaviy joyga qoʻysangiz,
havolani olgan har kim qoʻshilishi mumkin.

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-026 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M05 (taklif havolalari), M45

---

### M13-007 · Live story qoʻngʻirogʻi →M12
Storyga bogʻlangan guruh qoʻngʻirogʻi: bitta nashriyotchi, qolganlar tinglovchi; tugagach video
yozuvi bilan almashtiriladi. [E2|SRC-026]
Toʻliq tavsif — **M12 STORIES_SOCIAL** (M12-011). Bu yerda faqat qoʻngʻiroq tomoni: live storyda
`phone.editGroupCallParticipant` **ishlamaydi**, chunki u yerda faqat bitta nashriyotchi boʻladi. [E2|SRC-026]

---

### M13-008 · Ekranni ulashish (Presentations)
**Xavf:** T2 (**ekranda nima borligiga e’tibor bering**) · **Holat:** DRAFT

**Nima bu?** Ekran tasvirini uzatish. Hujjatda u **presentation** deb ataladi va **alohida
ulanish** sifatida ishlaydi: avval odatdagidek qoʻngʻiroqqa qoʻshilasiz, soʻng ekran uchun
ikkinchi ulanish ochiladi. Shuning uchun ekran ulashishni **asosiy qoʻngʻiroqni tark etmasdan**
toʻxtatish yoki pauza qilish mumkin. [E2|SRC-026]

**Qayerda ishlaydi:** RTMP boʻlmagan video chat/livestreamlarda **va** konferensiyalarda.
**Qayerda ishlamaydi:** live storylarda va RTMP rejimidagi video chat/livestreamlarda. [E2|SRC-026]

**Xavfsizlik:** ekranni ulashishdan oldin bildirishnomalarni, ochiq yorliqlarni va parol
menejerini yoping — ekranda koʻringan hamma narsa uzatiladi (M45).

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-026 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M45, M32

---

### M13-009 · Ishtirokchilarni boshqarish (mute va admin huquqlari)
**Xavf:** T2 · **Holat:** DRAFT

**Uch xil holat** boʻlishi mumkin: [E2|SRC-026]
| Holat | Ma’nosi |
|---|---|
| ovozi oʻchirilgan **va** oʻzi yoqa olmaydi | admin tomonidan **majburan** oʻchirilgan |
| ovozi oʻchirilgan, lekin oʻzi yoqa oladi | odatdagi «mikrofon oʻchiq» holati |
| ovozi oʻchirilmagan | gapirishi mumkin |

**Admin qoidalari:** `manage_call` huquqiga ega adminlar oddiy ishtirokchilarni majburan
oʻchirishi mumkin. Majburan oʻchirilgan odamni «yoqish» uni darhol yoqmaydi — unga **oʻzini
yoqish huquqi** beriladi. Adminlar boshqa adminlarni majburan oʻchira **olmaydi**: oʻchirilgan
admin har doim oʻzini yoqa oladi. [E2|SRC-026]

**Ishlamaydigan joylar:** live storylar va RTMP rejimidagi qoʻngʻiroqlar — u yerda faqat bitta
nashriyotchi boʻlgani uchun ishtirokchi sozlamalari qoʻllanmaydi. [E2|SRC-026]

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M05 (admin huquqlari)

---

### M13-010 · Qoʻngʻiroq ichidagi xabarlar (in-call messages)
**Xavf:** T2 · **Holat:** DRAFT

**Nima bu?** Video chat/livestream va live storylarda qoʻngʻiroq **ichida** xabar yozish mumkin.
Bu xabarlar guruh yoki kanalning **oddiy xabarlar tarixiga tushmaydi** — ular alohida oqim. [E2|SRC-026]

**Qanday koʻrinadi?** Hujjat interfeysni ham tavsiflaydi: faol qoʻngʻiroq panelida «Message»
tugmasi boʻladi, bosilganda ichki yozish maydoni ochiladi va xabarlar panel ustida **qoplama
(overlay)** sifatida koʻrsatiladi. [E2|SRC-026]

**Yoqish/oʻchirish:** huquqi boʻlgan foydalanuvchi qoʻngʻiroq xabarlarini yoqishi yoki
oʻchirishi mumkin; oʻchirilgan boʻlsa, ilova yozish interfeysini koʻrsatmasligi kerak. [E2|SRC-026]

**Limitlar:** xabar uzunligi va qoplama koʻrinib turadigan vaqt — **server sozlamasi**
(aniq sonlar hujjatda yoʻq). [E2|SRC-026·LIM-023·LIM-024]

**Konferensiyalarda** esa xabarlar **E2E shifrlangan** alohida oqim bilan yuboriladi. [E2|SRC-026]

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M03 (xabarlar), M26

---

### M13-011 · Qoʻngʻiroq ichidagi reaksiyalar
**Xavf:** T2 · **Holat:** DRAFT

Video chat/livestream va live storylarda **animatsiyalangan emoji reaksiyalar** yuboriladi.
Texnik jihatdan ular xabar sifatida ketadi: faqat emojidan iborat xabar — standart reaksiya;
maxsus emoji esa alohida belgi bilan yuboriladi. Ilova bunday xabarni oddiy matn sifatida emas,
**animatsiya** sifatida koʻrsatishi kerak. [E2|SRC-026]

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** **M26** (reaksiyalar uyi), M12

---

### M13-012 · Pullik izohlar va xayriyalar (Telegram Stars) →M27
**Xavf:** **T3 — toʻlov** (men bajarmayman, H13) · **Holat:** DRAFT

Live storylarda izoh yozish uchun **Telegram Stars** talab qilinishi mumkin: egasi minimal
miqdorni belgilaydi va uni jonli efir davomida oʻzgartira oladi; 0 qiymati izohlar bepul
degani; **egasi har doim bepul yoza oladi**. [E2|SRC-026]

Bundan tashqari, matnsiz **xayriya** yuborish ham mumkin (faqat live storylarda), va jami
xayriyalar hamda eng koʻp xayriya qilganlar roʻyxatini olish usuli bor. [E2|SRC-026]

**Limitlar:** bitta izoh uchun maksimal Stars miqdori — server sozlamasi. [E2|SRC-026·LIM-025]

**Toʻliq tavsif** — **M27 PAYMENTS_TELEGRAM_STARS**. Men hech qanday toʻlov yoki xayriya
amalga oshirmayman (H13).

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M27, M12

---

### M13-013 · RTMP translyatsiya (tashqi dastur orqali efir)
**Xavf:** **T2 + H1 (stream key — SIR)** · **Holat:** DRAFT

**Nima bu?** Qoʻngʻiroqni tashqi translyatsiya dasturidan (OBS kabi) olib borish rejimi.
Server **RTMP URL va stream key** beradi; qoʻngʻiroq shu kalit bilan efirga uzatiladi. [E2|SRC-026]

**Muhim qoidalar:**
- Hujjat ochiq aytadi: **stream key media joylash huquqini beradi va maxfiy saqlanishi kerak**. [E2|SRC-026]
  Shuning uchun u hech qachon skrinshotda, logda yoki hujjatda koʻrinmasligi kerak (**H1**).
- Kalitni **bekor qilib yangisini** olish mumkin. [E2|SRC-026]
- RTMP rejimida **faqat bitta** nashriyotchi media uzatadi; qolgan ishtirokchilar faqat
  koʻradi/tinglaydi. [E2|SRC-026]
- RTMP rejimida ekran ulashish va ishtirokchi sozlamalari **ishlamaydi** (M13-008, M13-009).

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** **M32** (jonli translyatsiya), M49 (diagnostika)

---

### M13-014 · Stream mode — katta auditoriya uchun
**Xavf:** T0 · **Holat:** DRAFT

**Nima bu?** Juda koʻp tomoshabin boʻlganda jonli WebRTC ulanish oʻrniga ilova **media
boʻlaklarini yuklab olish** rejimiga oʻtadi. Bu ikki holatda yuz beradi: server katta
auditoriyani masshtablash uchun avtomatik oʻtkazganda yoki qoʻngʻiroq RTMP rejimida
boʻlganda. [E2|SRC-026]

**Amaliy ma’no:** katta efirda interaktivlik kamayadi (kechikish ortadi), lekin barqarorlik
oshadi — bu nosozlik emas.

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M32, M44

---

### M13-015 · Ulanish uzilsa nima boʻladi (reconnect)
**Xavf:** T0 · **Holat:** DRAFT

Hujjat ilovalar uchun aniq xatti-harakat belgilaydi: ulanish uzilsa, qayta ulanishga urinish
davomida **har 4 soniyada** serverdan ulanish holati soʻraladi; server qaysi ulanishlar hali
«qoʻshilgan» deb hisoblanishini qaytaradi. Agar asosiy ulanish roʻyxatda boʻlmasa, qoʻngʻiroqqa
**qaytadan qoʻshilish** kerak; ekran ulashish ulanishi ham shundan keyin qayta tiklanadi. [E2|SRC-026]

**Amaliy ma’no:** «qoʻngʻiroq uzilib qoldi, lekin qatnashchilar roʻyxatida turibman» holati
shu mexanizm bilan bogʻliq (M24 bilan birga).

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M24 (muammolarni hal qilish), M44

---

### M13-016 · Interfeys sozlamalari: kamera, mikrofon, shovqin bosish, tarix, bildirishnomalar
**Xavf:** T1/T2 · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

Quyidagi seedlar **protokol hujjatlarida yoʻq** — ular ilova interfeysining qismi va faqat
ilovada koʻrish (E1) bilan tasdiqlanadi:

| Seed | Holat | Qayerda tekshiriladi |
|---|---|---|
| Camera Selection | NOT VERIFIED·E5 | qoʻngʻiroq oynasi yoki `Settings › Speakers and Camera` (E1) |
| Microphone Selection | NOT VERIFIED·E5 | aynan shu yerda (E1) |
| Noise Suppression | NOT VERIFIED·E5 | qoʻngʻiroq oynasi (E1) |
| Call History | NOT VERIFIED·E5 | asosiy menyudagi «Calls» boʻlimi (E1) |
| Call Notifications | NOT VERIFIED·E5 | →**M17** (bildirishnomalar uy moduli) |
| Call Privacy | — | →**M02** (uy moduli) |

**Eslatma (E1):** Telegram Desktop 7.4.6 sozlamalarida **Speakers and Camera** boʻlimi va asosiy
menyuda **Calls** bandi borligi koʻrildi (2026-11-25, VR-016), lekin ular **ochilmadi** —
shuning uchun ichidagi variantlar hali `NOT VERIFIED`.

**Rasmiy manbalar:** — · **Bogʻliq:** M16, M17, M02

---

## Seed qoplamasi (section 15)
Voice Calls → M13-001 · Video Calls → M13-001 · Group Calls → M13-004 · Voice Chats / Video Chats →
M13-005 · Screen Sharing → M13-008 · Camera / Microphone Selection, Noise Suppression → M13-016
(`NOT VERIFIED`) · Call Privacy → →M02 · Peer-to-Peer Settings → M13-003 (+ sozlama →M02) ·
Call History → M13-016 (`NOT VERIFIED`) · Call Notifications → M13-016 →M17 · Call Links →
M13-006 · Group Call Management → M13-009 · † call-encryption verification → M13-002.
**Qoʻshimcha topilgan:** konferensiya va 1:1 dan migratsiya (M13-006), qoʻngʻiroq ichidagi
xabarlar (M13-010) va reaksiyalar (M13-011), pullik izoh/xayriya (M13-012), RTMP (M13-013),
stream mode (M13-014), qayta ulanish mantigʻi (M13-015).
