# Maxfiylik va xavfsizlik qollanmasi

> **GENERATSIYA QILINGAN FAYL — qolda tahrirlamang.**
> Manba: modullar: M02, M34, M35, M45
> Yigilgan: 2026-11-28 20:14 · Loyiha: Telegram ULTIMATE ENCYCLOPEDIA (MASTER PROMPT v2.0, section 16)
> Toldirilmagan (PENDING) modullar bu yerda "skelet" deb belgilanadi va mazmun hisoblanmaydi.
> **Qoshilmagan (hali skelet):** 45_ADVANCED_SECURITY

## 02_PRIVACY_SECURITY — M02 — Maxfiylik va Xavfsizlik (Privacy & Security)

### [guide.md]

## M02 — Maxfiylik va Xavfsizlik (Privacy & Security)

> Tekshirilgan: Telegram Desktop **v7.4.4 x64** (Windows) · hujjatlar: **2026‑11‑24** · imlo: prompt section 10 (oʻ/gʻ).
> Status: **IN PROGRESS** (Stage 2 · B1). Kartalar: `features.md`. Dalil: E1 (ilova) + E2 (TG/privacy, TG/faq).

### Bu modul nima haqida?
Ikki narsa: **maxfiylik** (kim sizning ma’lumotingizni koʻradi/yozadi) va **xavfsizlik** (akkauntga kirishni himoyalash). Eng muhim tamoyil: **nima himoyalanadi va nima himoyalanmaydi**ni aniq bilish.

### Asosiy tushuncha: Bulut vs Yashirin chat
- **Bulut chatlari** serverda **shifrlangan** holda saqlanadi va barcha qurilmalardan ochiladi — qulay, lekin E2E emas (Telegram infratuzilmasi ichida). [E2|SRC-006]
- **Yashirin chatlar** faqat ikki qurilma orasida E2E — Telegram oʻqiy olmaydi, saqlamaydi. [E2|SRC-006]
- **Mahalliy parol (passcode)** ≠ **bulut parol (2SV)**: birinchisi qurilmani, ikkinchisi akkauntni himoya qiladi. [E1]

### Darslik — Boshlangʻich: maxfiylikni koʻrish
1. `☰ › Settings › Privacy and Security` ni oching. [E1]
2. **Privacy** boʻlimida har bir element yonida qiymat bor: *Everybody / My contacts / Nobody*. [E1]
3. Kamida shularni koʻring: `Last Seen & Online`, `Phone number`, `Profile photos`, `Messages`. [E1]
4. **Esc/Back** bilan chiqing — hozircha oʻzgartirmang.
**Kutilgan natija:** kim nimani koʻrishini bilasiz. **Tekshirish:** har element uchun qiymat koʻrinadi.

### Darslik — Oʻrta: himoyani baholash
1. `… › Security` boʻlimini koʻring: **Two‑Step Verification** (yoqilganmi?), **Local passcode**, **Active sessions** (nechta?). [E1]
2. **Active sessions**’da notanish qurilma boʻlsa — bu xavf signali.
3. **2SV** yoqilgan boʻlsa, raqamingizni egallab olgan odam ham parolsiz kira olmaydi. [E2|SRC-004]
**Kutilgan natija:** akkaunt himoyasining kuchli/zaif tomonini bilasiz. **Tekshirish:** 2SV holati "On/Off" koʻrinadi.

### Darslik — Ilgʻor: metadata va E2E
1. **Metadata:** Telegram xavfsizlik uchun IP, qurilma, username tarixini **maksimum 12 oy** saqlashi mumkin. [E2|SRC-006]
2. **Yashirin chat** — maxfiy suhbat uchun; u bulutda saqlanmaydi, faqat oʻsha qurilmada. [E2|SRC-006]
3. **Qonun:** ma’lumot faqat rasmiy sud soʻrovi asosida berilishi mumkin (IP+telefon). [E2|SRC-006]
**Kutilgan natija:** Telegram nimani koʻradi/saqlaydi va chegaralarini tushunasiz.

### Keng tarqalgan xatolar va professional maslahatlar
- **Xato:** passcode’ni akkaunt paroli deb oʻylash. Passcode faqat qurilmani bloklaydi. [E1]
- **Xato:** 2SV’siz ishonish. 2SV — raqam oʻgʻirlanishiga qarshi asosiy himoya.
- **Maslahat:** `Messages`/`Invites` ni *My contacts* ga qoʻyish spam va notanish qoʻshishlardan himoya qiladi (CR orqali).
- **Maslahat:** `Active sessions`’ni vaqti‑vaqti bilan koʻrib turing.

### Bogʻliq modullar
- Akkaunt/profil kirish nuqtalari → **M01** · Auto‑delete (per chat) → **M03**
- 2SV/SRP, QR‑login, passkey texnik oqimi → **M34** · MTProto/E2E arxitekturasi → **M41**
- Tahdid modeli (fishing, SIM‑swap, scam) → **M45**

### Rasmiy manbalar
`references.md`: TG/privacy [SRC-006], TG/faq [SRC-004], (keyin: CORE/api/end-to-end, CORE/api/srp, CORE/api/passkeys).


### [features.md]

## M02 — Feature cards (Maxfiylik va Xavfsizlik)

> Tekshirilgan: Telegram Desktop **v7.4.4 x64** (Windows) · hujjatlar: **2026‑11‑24** · imlo: prompt section 10 (oʻ/gʻ).
> Qiymatlar Windowsda **E1** (Stage 1). Siyosat/himoya faktlari `telegram.org/privacy` [E2|SRC-006] va `telegram.org/faq` [E2|SRC-004] dan.
> Shaxsiy qiymatlar (email, bloklangan roʻyxat a’zolari) bu faylda **yoʻq** (H7) — faqat `REPORTS/`.
> Har bir boshqaruv uchun: **nima himoyalanadi** va **nima himoyalanmaydi**.

### Qisqa model: Bulut chatlari vs Yashirin chatlar
- **Bulut chatlari (default):** serverda **kuchli shifrlangan** holda saqlanadi; shifr kalitlari turli yurisdiksiyadagi bir necha data‑markazda; istalgan qurilmadan ochiladi. Oʻzbekistonda roʻyxatdan oʻtganlar ma’lumoti Niderlandiya data‑markazlarida saqlanadi. [E2|SRC-006]
- **Yashirin chatlar (Secret Chats):** **uchdan‑uchgacha (E2E)** — faqat siz va suhbatdoshda kalit; Telegram oʻqiy olmaydi, serverda saqlamaydi, kim‑kimga‑qachon logini yuritmaydi; faqat **oʻsha qurilmada** ochiladi (bulutda yoʻq). [E2|SRC-006]
- Maxfiylik boshqaruvlari **kim koʻrishi/yozishi**ni belgilaydi — lekin bulut kontenti baribir serverda (E2E emas).

---

### A. Maxfiylik boshqaruvlari (kim koʻradi / yoza oladi)
Variantlar odatda: **Everybody / My contacts / Nobody** (+ Exceptions). Joriy qiymatlar — E1 (sizning tanlovingiz).

#### M02-001 · Oxirgi marta koʻrilgan va onlayn (Last Seen & Online)
Kim sizning "oxirgi marta"/onlayn holatingizni koʻradi. Joriy: **My contacts** [E1]. **Himoyalanadi:** faolligingiz notanishlardan yashirinadi. **Himoyalanmaydi:** siz yashirsangiz, taxminiy holat (yaqinda/bir hafta ichida) koʻrinishi mumkin; oʻzaro — boshqalarnikini ham koʻrmaysiz. **Yoʻl:** `Settings › Privacy and Security › Last Seen & Online` [E1]

#### M02-002 · Telefon raqami maxfiyligi (Phone Number)
Joriy: **My contacts** [E1]. `t.me/+<raqam>` havolasi faqat ruxsat bersangiz ishlaydi [E2|SRC-004]. Telefon — akkaunt identifikatori [E2|SRC-006]. **Yoʻl:** `… › Phone number`

#### M02-003 · Profil rasmi maxfiyligi (Profile Photo)
Joriy: **Everybody** [E1]. **Himoyalanmaydi:** notanish ham rasmni koʻradi (Everybody boʻlsa).

#### M02-004 · Bio maxfiyligi (Bio)
Joriy: **Everybody** [E1].

#### M02-005 · Tugʻilgan kun maxfiyligi (Birthday)
Joriy: **My contacts** [E1].

#### M02-006 · Uzatilgan xabarlar (Forwarded Messages)
Joriy: **Nobody** [E1]. **Himoyalanadi:** sizning xabaringiz boshqa joyga forward qilinsa, ismingizga havola qoʻyilmaydi (anonim koʻrinadi).

#### M02-007 · Qoʻngʻiroqlar va P2P (Calls / Peer‑to‑Peer)
Joriy: **My contacts** [E1]. P2P — toʻgʻridan‑toʻgʻri ulanishda IP suhbatdoshga koʻrinadi; relay orqali yashirinadi. Qoʻngʻiroq mazmuni E2E [E2|SRC-006].

#### M02-008 · Ovozli/video xabarlar (Voice Messages)
Joriy: **Everybody** [E1]. (Cheklash ba’zan Premium — NOT VERIFIED.)

#### M02-009 · Xabarlar — kim yoza oladi (Messages)
Joriy: **Everybody** [E1]. Bu "kim menga yoza oladi" boshqaruvi; pullik xabar (paid messages) shu yerda boʻlishi mumkin (†). **Maslahat:** spamni kamaytirish uchun **My contacts**.

#### M02-010 · Sovgʻalar (Gifts) · M02-011 · Saqlangan musiqa (Saved Music) · M02-012 · Takliflar (Invites)
Joriy: hammasi **Everybody** [E1]. Invites — kim sizni guruh/kanalga qoʻsha oladi; **Nobody/My contacts** spamli qoʻshishdan himoya qiladi.

#### M02-013 · Bloklangan foydalanuvchilar (Blocked Users)
`… › Blocked users` — roʻyxat (son → REPORTS, CONFIDENTIAL) [E1]. Bloklangan odam sizga yoza/qoʻngʻiroq qila olmaydi, oxirgi holatni koʻrmaydi.

#### M02-014 · Istisnolar (Exceptions: Always/Never share) `stub`
Har bir maxfiylik qoidasida "doim ulash / hech qachon ulashma" istisnolari bor (alohida ochilmadi — NOT VERIFIED). [E1 umumiy]

---

### B. Xavfsizlik (Security)

#### M02-015 · Ikki bosqichli tasdiqlash (Two‑Step Verification, 2SV)
Joriy: **On** [E1]. Yoqilsa, kirish uchun SMS kod **va** parol kerak; recovery email ixtiyoriy [E2|SRC-004]. **Himoyalanadi:** raqamingizni egallagan odam ham parolsiz kira olmaydi. Texnik (SRP) → **M34**. **Yoʻl:** `… › Two‑Step Verification`. **T3** — parol **men tomonimdan oʻrnatilmaydi** (H1/H2).

#### M02-016 · Tiklash/Login email (Recovery / Login Email)
Joriy: oʻrnatilgan [E1]. Faqat **parolni tiklash kodi** uchun ishlatiladi; oʻzgartirguningizcha yoki akkaunt oʻchguncha saqlanadi [E2|SRC-006]. **T3** — men email mazmuniga tegmayman.

#### M02-017 · Passkeylar (Passkeys)
Joriy: **Off** [E1]. Parolsiz, qurilma biometriyasi/PIN bilan kirish. Texnik → M34. **T3.**

#### M02-018 · Mahalliy parol (Passcode Lock)
Joriy: **Off** [E1]. **Himoyalanadi:** ilovani shu qurilmada ochishni bloklaydi. **Himoyalanmaydi:** bu bulut parol (2SV) emas — serverdagi ma’lumotni himoya qilmaydi. **Yoʻl:** `… › Local passcode`.

#### M02-019 · Faol seanslar (Active Sessions)
Joriy: **2** [E1]. Qaysi qurilmalar kirgani. Bittasini tugatish = **T2** (CR bilan); **hammasini** tugatish = **T3** (men bajarmayman). **Yoʻl:** `… › Active sessions`.

#### M02-020 · Kirish kodlari (Login Codes) `[DOC-ONLY]`
Kirish paytida keladi; SMS emas, Telegram orqali [E2|SRC-004]. **Hech qachon oʻqilmaydi/soʻralmaydi** (H1). Fishing namunasi → M45.

#### M02-021 · Avto‑oʻchirish (Automatic Account Deletion)
Default **18 oy** [E2|SRC-006] (sizning joriy qiymatingiz REPORTS’da). Faolliksiz muddatdan keyin akkaunt + bulut ma’lumoti oʻchadi. **Yoʻl:** `… › Delete my account (If away for…)`. **Egasi:** M01-011.

#### M02-022 · Biometrik qulf / Shubhali kirish (Biometric / Suspicious Login) `NOT VERIFIED`
Desktopda alohida koʻrinmadi (ehtimol MOBILE / passcode ichida) → `REPORTS/missing_features.md`.

---

### C. Yashirin chatlar va E2E (Secret Chats)

#### M02-023 · Yashirin chat va uchdan‑uchgacha shifrlash (Secret Chats / E2E)
E2E quyidagilarni qamraydi: yashirin chat xabarlari, media/fayllar, **qoʻngʻiroq mazmuni**, Telegram Passport ma’lumoti [E2|SRC-006]. Qurilmada shifrlanadi; kalit faqat siz va suhbatdoshda. Telegram oʻqiy olmaydi, serverda saqlamaydi. Qurilmaga bogʻliq (bulutda yoʻq). Har media uchun alohida kalit. Self‑destruct taymeri **oʻqilganda** boshlanadi [E2|SRC-006]. Forward qilib boʻlmaydi [E2|SRC-004]. Texnik → M34/M41; tahdid → M45.

**Nima himoyalanadi / himoyalanmaydi**
| | Bulut chat | Yashirin chat (E2E) |
|---|---|---|
| Serverda saqlanadi | Ha (shifrlangan) | Yoʻq |
| Telegram oʻqiy oladimi | Yoʻq (kalit alohida DC’larda) | Yoʻq (kalit faqat qurilmada) |
| Qurilmalararo kirish | Ha | Yoʻq (bitta qurilma) |
| Self‑destruct / forward yoʻq | Qisman | Ha / forward yoʻq |

---

### D. Metadata va qonun

#### M02-024 · Metadata va saqlash muddati (Metadata & Retention)
Xavfsizlik/anti‑spam uchun: **IP**, qurilmalar, Telegram ilovalari, username oʻzgarishlari tarixi yigʻilishi mumkin — **maksimum 12 oy** saqlanadi [E2|SRC-006]. Kontaktlar: Telegramdagi kontaktning raqami+ismi saqlanadi; sinxronni toʻxtatish/oʻchirish mumkin [E2|SRC-006].

#### M02-025 · Qonun idoralari bilan ulashish (Law Enforcement) `[DOC-ONLY]`
Telegram ma’lumotni faqat **rasmiy sud soʻrovi** asosida (ToS buzgan jinoiy ishda gumonlanuvchi) beradi; bersa — **IP va telefon** oshkor etilishi mumkin; shaffoflik hisoboti har 3 oyda `t.me/transparency` [E2|SRC-006]. Ma’lumot Telegram guruh kompaniyalari (BVI, Dubay) ichida uzatilishi mumkin [E2|SRC-006].

---
**Seed qamrovi:** M02 asosiy seedlari (Last Seen..Invites, 2SV..Suspicious login, Secret Chats) kartalangan yoki stub/NOT VERIFIED. Tekshirilmaganlar → `REPORTS/missing_features.md`. Auto‑Delete (per‑chat) → M03.


### [practical_examples.md]

## M02 — Amaliy mashqlar (Maxfiylik va Xavfsizlik)

> Mashqlar **siz uchun yoʻriqnoma** (men sozlamalarni oʻzgartirmayman — har biri CR bilan; kod/parolga tegmayman, H1). Imlo: prompt section 10 (oʻ/gʻ).

### Boshlangʻich — Maxfiylik auditi (faqat oʻqish)
**Maqsad:** joriy maxfiylik holatini bilib olish.
1. `Settings › Privacy and Security › Privacy` ni oching.
2. Har bir element qiymatini yozib oling: Last Seen, Phone number, Profile photos, Messages, Invites.
3. **Esc** bilan chiqing.
**Kutilgan natija:** qaysi narsa "Everybody" (ochiq) ekanini bilasiz.
**Tekshirish:** roʻyxatdagi har element uchun qiymat bor.

### Oʻrta — Himoya darajasini aniqlash (faqat oʻqish)
**Maqsad:** zaif nuqtalarni topish.
1. `… › Security`: **2SV** On/Off? **Local passcode** bor/yoʻq? **Active sessions** soni?
2. Agar 2SV Off yoki passcode yoʻq boʻlsa — bu kamchilik. Roʻyxatga oling.
3. Active sessions’da tanimagan qurilma bormi? (boʻlsa — darhol e’tibor; oʻzingiz tugatasiz)
**Kutilgan natija:** 3 ta himoya holatini bilasiz.
**Tekshirish:** har biri uchun aniq holat (On/Off/son).

### Ilgʻor — Yashirin chat vs bulut chat (tushuncha + ixtiyoriy amaliyot)
**Maqsad:** qachon E2E kerakligini tushunish.
1. Fikran ajrating: qaysi suhbat **maxfiy** boʻlishi kerak (E2E, qurilmaga bogʻliq) va qaysi biri barcha qurilmada kerak (bulut).
2. (Ixtiyoriy, **oʻzingiz**, mobil ilovada) Yashirin chat — faqat ikki qurilma orasida; kompyuterda boshqa seansga koʻchmaydi.
3. Esda tuting: yashirin chat forward qilib boʻlmaydi va self‑destruct taymeri **oʻqilganda** boshlanadi.
**Kutilgan natija:** maxfiylik darajasiga qarab toʻgʻri chat turini tanlaysiz.
**Tekshirish:** bulut va yashirin chat farqini aytib bera olasiz.
> Fishing: "kirish kodingizni yuboring" degan har qanday xabar — firibgarlik. Kodni hech kimga bermang (M45).


### [quiz.md]

## M02 — Test (Maxfiylik va Xavfsizlik)

> ≥8 savol + javob kaliti. Dalil: E1 (v7.4.4) + E2 (TG/privacy SRC-006, TG/faq SRC-004). Imlo: prompt section 10 (oʻ/gʻ).

1. Bulut chatlari qayerda saqlanadi?
   a) faqat qurilmada · b) serverda, shifrlangan holda · c) hech qayerda
2. Yashirin chat (E2E) xabarlarini Telegram oʻqiy oladimi?
   a) ha · b) yoʻq (kalit faqat qurilmada)
3. Yashirin chat boshqa qurilmadan ochiladimi?
   a) ha, bulutdan · b) yoʻq, faqat oʻsha qurilmada
4. Mahalliy parol (passcode) nimani himoya qiladi?
   a) serverdagi ma’lumotni · b) ilovani shu qurilmada ochishni · c) hichnimani
5. 2SV nima beradi?
   a) tezroq kirish · b) SMS kod + parol (raqam oʻgʻirlansa ham himoya) · c) Premium
6. Telegram metadata (IP, qurilma, username tarixi) ni qancha saqlashi mumkin?
   a) abadiy · b) maksimum 12 oy · c) 48 soat
7. Telegram ma’lumotni qonun idoralariga qachon beradi?
   a) istalgan vaqt · b) rasmiy sud soʻrovi (jinoiy ToS ishi) asosida · c) hech qachon
8. `Forwarded messages = Nobody` nima qiladi?
   a) forward’ni oʻchiradi · b) forwardda ismingizga havola qoʻyilmaydi · c) hichnima
9. `Messages` sozlamasi nimani boshqaradi?
   a) kim sizga yoza oladi · b) xabar rangini · c) tilni
10. Passcode = bulut parol (2SV)?
    a) ha, bir xil · b) yoʻq, ikki xil narsa

### Javob kaliti
1‑b [E2|SRC-006] · 2‑b [E2|SRC-006] · 3‑b [E2|SRC-006] · 4‑b [E1] · 5‑b [E2|SRC-004] · 6‑b (12 oy) [E2|SRC-006] · 7‑b [E2|SRC-006] · 8‑b [E1] · 9‑a [E1] · 10‑b [E1]

**Izoh (6):** 12 oy — metadata uchun siyosatda koʻrsatilgan yagona aniq muddat. **Izoh (10):** passcode qurilmani, 2SV akkauntni himoya qiladi.


### [references.md]

## M02 — Rasmiy manbalar (References)

> Tier A = rasmiy Telegram sahifalari. `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-006 | https://telegram.org/privacy | Bulut vs E2E, metadata (12 oy), 2SV email, oʻchirish siyosati, qonun idoralari | Oʻqildi 2026‑11‑24 (HTTP 200). Sahifa **oʻzbekcha** keldi; ingliz varianti bilan aniq ibora tekshirilishi kerak. Oxirgi tahrir izohi: 2024‑09‑29. |
| SRC-004 | https://telegram.org/faq | 2SV (SMS+parol), yashirin chat farqi, forward yoʻq | Oʻqildi 2026‑11‑24 (HTTP 200). |
| SRC-012 | https://core.telegram.org/api/end-to-end | E2E texnik dizayni (E3) | Tekshirildi 2026-11-25 (HTTP 200, "End-to-End Encryption, Secret Chats"). Mazmuni M34/M41 da ochiladi. |
| SRC-013 | https://core.telegram.org/api/srp | 2SV (SRP) texnik (E3) | Tekshirildi 2026-11-25 (HTTP 200, "Two-factor authentication"). Mazmuni M34 da. |
| SRC-014 | https://core.telegram.org/api/passkeys | Passkeys (E3) | Tekshirildi 2026-11-25 (HTTP 200, "Passkey login"). Mazmuni M34 da. |
| SRC-015 | https://telegram.org/safety | Xavfsizlik maslahatlari (E2) | Tekshirildi 2026-11-25 (HTTP 200, "Telegram Safety Overview"). Mazmuni M45 da. |

**E1 dalillar:** v7.4.4 x64 (Windows), 2026‑11‑24 — `REPORTS/inspection_report.md`, `REPORTS/ap_inventory.csv` (CONFIDENTIAL).



---

## 34_AUTHENTICATION — M34 — AUTHENTICATION & LOGIN SYSTEMS · qoʻllanma

### [guide.md]

## M34 — AUTHENTICATION & LOGIN SYSTEMS · qoʻllanma

**Tekshirilgan:** hujjatlar 2026-11-27 · **Dalil:** E2
**Kartalar:** `features.md` (M34-001 … M34-035) · **Manbalar:** `references.md`

> **H1.** Bu boʻlimda hech qanday kod, parol, tiklash e-pochtasi yoki kalit
> **soʻralmaydi va koʻrsatilmaydi**. Kod bloklarida faqat `<BOT_TOKEN>`
> kabi **oʻrinbosarlar**.
> **H6.** Fishing qismi **himoyaviy** — naqshni tanib olish uchun, hujum
> usuli uchun emas.
>
> **Doira:** sozlamalar M02 da, nosozliklar M24 da, tahdid modeli M45 da.
> Bu modul **oqimning ichini** yozadi.

---

### Boshlangʻich — kirish qanday ishlaydi

#### Uch qadam
1. **`auth.sendCode`** — server kodni **oʻzi tanlagan** kanal bilan yuboradi;
2. **`auth.signIn`** — kod tekshiriladi;
3. keyin **ikki tarmoq**: akkaunt yoʻq boʻlsa `auth.signUp`, 2SV yoqilgan
   boʻlsa `auth.checkPassword` (M34-002).

#### Eng muhim tushunmovchilik: «kod SMS bilan keladi»
Bu **toʻliq emas**. Hujjatda kod yetkazishning **oʻn** kanali bor va
tanlovni **server** qiladi (M34-003):

| Kanal | Kod nima boʻladi |
|---|---|
| `sentCodeTypeApp` | **boshqa seansga** xizmat xabari |
| `sentCodeTypeSms` | oddiy SMS |
| `sentCodeTypeSmsWord` | SMS dagi **bitta soʻz** |
| `sentCodeTypeSmsPhrase` | SMS dagi **ibora** |
| `sentCodeTypeCall` | sintezlangan **ovoz** aytadi |
| `sentCodeTypeFlashCall` | **raqamning oʻzi** kod boʻladi |
| `sentCodeTypeMissedCall` | qoʻngʻiroq raqamining **oxirgi raqamlari** |
| `sentCodeTypeEmailCode` | **login e-pochtasi** |
| `sentCodeTypeFragmentSms` | Fragment platformasida koʻriladi |
| `sentCodeTypeFirebaseSms` | **faqat rasmiy** mobil ilovalar |

**Shuning uchun** «SMS kelmadi» koʻp holatda nosozlik emas — server boshqa
kanalni tanlagan (nosozlik tomoni → M24-003).

#### Kodni hech kimga aytmaslik — va nega bu **yetarli emas**
Telegram serverlari kodni **avtomatik bekor qiladi**, agar u Telegram
chatiga **forward** qilinsa yoki xabar ichida yuborilsa (M34-005).

> Lekin firibgar odatda kodni **qoʻlda koʻchirib** yozishni soʻraydi —
> shunda avtomatik himoya **ishlamaydi**. Qoida shuning uchun qat’iy:
> kodni **hech qanday shaklda** aytmaslik.

Mijoz hatto **skrinshot** olinganda ham kodni bekor qilishi kerak
(`account.invalidateSignInCodes`). Kod — **5–7 raqam**, xizmat akkaunti
**777000** (M34-005).

---

### Oʻrta — 2SV, passkey va seanslar

#### 2SV nima qiladi: SRP
Telegram **SRP 6a** ishlatadi. Mijoz parolni **yubormaydi** — u `g_a` va
`M1` ni yuboradi, server `M2` ni hisoblab solishtiradi (M34-015).

Parametrlar (M34-016):

| Nima | Qiymat |
|---|---|
| PBKDF2 | HMAC-SHA512, **100 000** iteratsiya |
| Tub son | **2048-bit** «safe prime» |
| `g` | 2, 3, 4, 5, 6 yoki 7 |
| Parol oʻrnatishda | `salt1` ga **32** tasodifiy bayt qoʻshiladi |

**Mijoz majburan tekshiradi:** `p` ning xavfsiz tubligi va `g` uchun
shartlar jadvali (M34-017). **Lekin hujjat tekshiruv muvaffaqiyatsiz
boʻlsa nima qilishni aytmaydi** — bu modulning ochiq qarzlaridan biri.

#### Parolni tiklash va ikki taymer
| Taymer | Nima qiladi |
|---|---|
| `PASSWORD_TOO_FRESH_%d` | parol **24 soatdan** kam vaqt oldin oʻzgargan |
| `SESSION_TOO_FRESH_%d` | seans **24 soatdan** kam vaqt oldin yaratilgan |
| Reset | server tomonida **7 kun** |

**Nega shunday:** ikki «too fresh» taymeri **oʻgʻirlangan seansdan**
darhol parol almashtirishni toʻxtatadi — egasiga 24 soat beradi.
7 kunlik reset esa haqiqiy egaga yoʻl qoldiradi, hujumchiga **sabr**
talab qiladi (M34-018).

#### Passkey — eng kuchli himoya
Passkey **WebAuthn** ustida: privat kalit **qurilmada** (masalan TEE),
ochiq kalit **serverda** (M34-019).

**Uch fakt, ketma-ketlikda muhim:**
1. **2SV ni almashtirmaydi** — «they will **still have to enter it**»
   (M34-021);
2. standart holatda **koʻrsatilmaydi** — `settings_display_passkeys`
   standarti **`false`**; bitta akkauntga **5** passkey (M34-021);
3. **RP ID majburan `telegram.org`** — server boshqasini **taqiqlaydi**
   (M34-022).

> 3-fakt passkey ning fishingga chidamliligini tushuntiradi: **brauzer**
> kalitni faqat **toʻgʻri domenga** beradi. Kodni aytib yuborish mumkin,
> **passkeyni aytib boʻlmaydi**.

#### Yangi seans: **7 kunlik** avtotasdiq
Notanish kirish boʻlganda boshqa seanslar `updateNewAuthorization` oladi.
Agar `unconfirmed` boʻlsa, tasdiq soʻraladi. **Lekin**
`authorization_autoconfirm_period` standarti **604 800 soniya = 7 kun** —
ya’ni seans **oʻzi tasdiqlanadi** (M34-010).

> Amaliy natija: notanish kirish xabarini **keyin oʻqiyman** deyish
> xavfli. Rad etish — `account.resetAuthorization`.

#### Kodsiz kirish: `future_auth_token`
Chiqib ketgan qurilma **kodsiz** qayta kirishi mumkin: `auth.logOut`
`future_auth_token` qaytaradi, mijoz **20 tagacha** saqlaydi va keyingi
kirishda yuboradi. 2SV **yoqilmagan** boʻlsa — darhol kirish; **yoqilgan**
boʻlsa parol soʻraladi (M34-008).

> **2SV ning qiymati aynan shu yerda koʻrinadi.**

---

### Ilgʻor — uchinchi tomon kirishi va Gateway

#### Avval aniqlang: OIDC yoki legacy?
Bu — M34 ning eng muhim **amaliy** ogohlantirishi. «Telegram bilan kirish»
ikki **boshqa** usulga ega va ularni **aralashtirish tasdiqlashni buzadi**
(M34-027):

| | Yangi (`/widgets/login`) | Arxiv (`/widgets/login-legacy`) |
|---|---|---|
| Protokol | **OIDC** | iframe + hash |
| Kirish nuqtasi | `client_id`, `scope`, `nonce` | `data-auth-url` / `data-onauth` |
| Natija | **`id_token`** (JWT) | `id`, `auth_date`, **`hash`** |
| Tasdiqlash | JWKS + `iss` + `aud` + `exp` | **HMAC-SHA-256**, kalit `SHA256(bot_token)` |
| Maxfiy qiymat | **Client Secret** | **bot token** |

> **Hujjatdagi uzilgan havola:** `api/url-authorization` tasdiqlash uchun
> `/widgets/login#receiving-authorization-data` ga havola qiladi, lekin
> bugungi sahifada **bu boʻlim yoʻq** — u **legacy** sahifada. Ya’ni
> havolaga ergashgan ishlab chiquvchi algoritmni **topa olmaydi**
> (M34-027).

**Ikki qoida:**
1. Tasdiqlash **har doim serverda** («Verify … **server-side**»);
2. JWT ni HMAC bilan tekshirib **boʻlmaydi** va aksincha.

#### URL authorization: foydalanuvchi nimani koʻradi
Soʻrov oynasida **majburan** koʻrsatiladi: `bot`, `domain`, `platform`,
`browser`, `ip`, `region`. Tasdiqlanmagan ilova **«Unverified App»** deb
belgilanadi (M34-028).

**Emoji moslashtirish** (`match_codes`) — kanaldan tashqari tasdiq:
saytda koʻrgan emojini **Telegramda** tanlaysiz (M34-029). Qoʻngʻiroqdagi
toʻrt emoji bilan **bir xil gʻoya** (M13-002).

**Domen roʻyxatlari:** avtomatik kirish **9** domen uchun, qoʻlda **5**
domen uchun; `autologin_token` **10 000 soniyadan** eski boʻlmasligi
kerak, push esa **60 soniya** (M34-030).

**Eng muhim qoida:** mijoz OAuth deep link ni **faqat ilovadan tashqaridan**
kelganda qabul qiladi — chatdagi havola avtomatik kirishni **ishga
tushirmaydi** (M34-030).

#### Gateway API — kod yuborish xizmati
Biznes uchun: tasdiqlash kodini SMS oʻrniga **Telegram orqali** yuborish.
Narx «**$0.01** per verification code», SMS dan «up to **50x** cheaper»
(M34-031).

| Parametr | Qiymat |
|---|---|
| `code_length` | **4–8** |
| `ttl` | **30–3600** soniya |
| Callback qayta urinishi | **10** martagacha |
| Oʻz raqamingizga | **bepul** |

**Callback imzosi:** HMAC-SHA-256, kalit **`SHA256(api_token)`**, satr
`timestamp + '\n' + body` — **vaqt belgisini ham** tekshirish kerak
(M34-031).

**Rozilik sharti qat’iy:** foydalanuvchi raqamini **oʻzi bergan** boʻlishi
kerak. Telegram raqamlarni xizmatlarga **oshkor qilmaydi** (M34-031).

**Ziddiyat:** `payload` chegarasi bir joyda **0–128**, boshqasida
**0–256** bayt — ikkisi ham qayd etildi (M34-032, §5.7).

#### Fishingdan himoya — qisqa roʻyxat
Toʻliq jadval M34-033 da. Eng muhimlari:

1. **Kodni hech qanday shaklda aytmaslik** — qoʻlda koʻchirilgan kod
   bekor boʻlmaydi;
2. **QR faqat oʻzingiz boshlagan kirish uchun**;
3. **Notanish kirish xabarini darhol koʻrish** — 7 kundan keyin
   oʻzi tasdiqlanadi;
4. **2SV yoqilgan boʻlsin** — u `future_auth_token` yoʻlini ham yopadi;
5. Imkon boʻlsa **passkey** — uni aytib boʻlmaydi.

#### Nima hujjatlanmagan
**18 band** `references.md` va M34-035 da jadval bilan sanalgan. Xavfsizlik
uchun eng muhimlari: `g`/`p` tekshiruvi buzilsa mijozning harakati ·
server tomonidagi `g_a`/`g_b` tekshiruvlari · passkey challenge **muddati**
va **replay** himoyasi. Ya’ni rasmiy hujjat **hujum yuzasining** bir
qismini **yopmaydi**; javob mijoz kodida (E3) boʻlishi mumkin → M41, M48.


### [features.md]

## M34 — AUTHENTICATION & LOGIN SYSTEMS · funksiya kartalari

**Sana:** 2026-11-27 · **Dalil:** E2 (rasmiy API hujjatlari va rasmiy vidjet sahifalari)
**Yangi manbalar:** SRC-099 … SRC-103 · **Qayta ishlatilgan:** SRC-059, SRC-013, SRC-014, SRC-054, SRC-087
**Limitlar:** LIM-154 … LIM-174

> ## H1 — bu modulda nima **qilinmadi**
> Login kodi, 2SV paroli, tiklash e-pochtasi, passkey PIN i va RTMP/bot/API
> kalitlari **soʻralmadi, koʻrilmadi, yozilmadi va skrinshotga olinmadi**.
> Hech qanday hisobga **kirilmadi**, hech qanday QR kod **skanerlanmadi**,
> hech qanday vidjet **oʻrnatilmadi**. Hammasi **hujjat** asosida.
>
> ## H6 — doira **himoyaviy**
> Fishing naqshlari **tanib olish va himoya** uchun yoziladi (M34-030).
> Hech qanday hujum usuli, skript yoki «qanday qilish» koʻrsatmasi
> berilmaydi. Chetlab oʻtish yoʻllari **yozilmaydi**.
>
> ## Doira: M34 va qoʻshni modullar chegarasi
>
> §15 ning egalik xaritasi bu sohani **uch** modulga boʻladi va M34 ga
> **texnik oqimlar** tegadi.
>
> | Mavzu | Uy moduli |
> |---|---|
> | 2SV, tiklash e-pochtasi, passkey, seanslar — **sozlama sifatida** | **M02-015 … M02-022** |
> | Kirish nosozliklari (kod kelmadi, limited/frozen akkaunt) | **M24-003 … M24-009** |
> | Umumiy tahdid modeli, SIM-swap, zararli dastur | **M45** |
> | Gateway API — umumiy tanishtiruv | **M21-012** |
> | **Kirish oqimining oʻzi** (sendCode → signIn → signUp/checkPassword) | **M34** |
> | **QR kod bilan kirish** — texnik oqim | **M34** |
> | **SRP matematikasi** va mijozning majburiy tekshiruvlari | **M34** |
> | **Passkey protokoli** (WebAuthn) va RP ID qoidasi | **M34** |
> | **Uchinchi tomon kirishi:** OIDC, vidjet, URL authorization | **M34** |
> | **Gateway API** — tasdiqlash kodi oqimi va narxi | **M34** |
> | **Login fishingi** — naqshlar va himoya | **M34** (tahdid modeli M45 da) |
> | Mini App `initData` tasdiqlash | **M43** |
>
> **M02 bilan takrorlanmaslik:** M02 «qayerda yoqiladi va nima beradi» ni
> yozadi; M34 «**ichida nima boʻladi**» ni yozadi. M02 ning kartalari
> SRC-013 va SRC-014 ni **hech bir joyda keltirmagan** — ya’ni protokol
> qatlami shu modulda **birinchi marta** yoziladi.

---

### A. Kirish oqimi (authorization flow)

#### M34-001 · Avtorizatsiya **kalitga** bogʻlanadi
«Authorization is associated with a client’s encryption key identifier:
**`auth_key_id`**.» [E2|SRC-059]

Ya’ni «kirgan» degani — **shu shifrlash kaliti** server tomonida
foydalanuvchiga bogʻlangani. Shundan ikki amaliy natija chiqadi:

1. kalitni **oʻgʻirlagan** odam parolni bilmasdan ham seansga ega boʻladi —
   shuning uchun seans fayllari (`tdata`) **sir** (H1, M19-011);
2. avtorizatsiyadan **oldin** faqat **ruxsat etilgan** metodlar chaqiriladi;
   boshqasiga server **`401 UNAUTHORIZED`** qaytaradi. [E2|SRC-059]

**Rasmiy manbalar:** SRC-059 · **Bogʻliq:** M02-019, M19, M41, M45

---

#### M34-002 · Oqimning uch qadami
Hujjat yagona «holat mashinasi» diagrammasini bermaydi — oqim metod
chaqiruvlari ketma-ketligi sifatida tasvirlanadi: [E2|SRC-059]

| № | Metod | Natija |
|---|---|---|
| 1 | `auth.sendCode` | `auth.sentCode` · `auth.sentCodeSuccess` · `auth.sentCodePaymentRequired` |
| 2 | `auth.signIn` | muvaffaqiyat · `auth.authorizationSignUpRequired` · `SESSION_PASSWORD_NEEDED` |
| 3a | `auth.signUp` | yangi akkaunt (M34-006) |
| 3b | `auth.checkPassword` | 2SV paroli (M34-007) |

**`auth.sentCode` ning maydonlari:** `type` (qaysi kanal), `next_type`
(keyingi urinish kanali), **`phone_code_hash`** — «Phone code hash, to be
stored and reused in later method calls», va `timeout` — «Timeout for
reception of the phone code». [E2|SRC-059]

**Muhim qayd:** `timeout` ning **standart qiymati sahifada yoʻq**. [NOT VERIFIED·E5]

**Qayta yuborish va bekor qilish:** `auth.resendCode` «a code of type
`next_type`» yuboradi; `auth.cancelCode` kodni bekor qiladi. [E2|SRC-059]

**Qayta yuborish qoidasi hujjatlangan, qiymati esa yoʻq (VR-059):** sahifa
shartni aniq beradi — kod «**within `timeout` seconds**» kelmasa,
`auth.resendCode` chaqiriladi; ya’ni interval **`timeout` ga teng**.
Hujjatlanmagani — `timeout` ning **soni** (yuqoridagi band). [E2|SRC-059]

**Rasmiy manbalar:** SRC-059 · **Bogʻliq:** M24-003

---

#### M34-003 · Kod yetkazishning **oʻn** kanali
Kodni **qaysi** kanal bilan yuborishni **server** tanlaydi; mijoz
`type` maydonini oʻqiydi — «The system will automatically choose how to
send the authorization code». Yetkazish kanallarining toʻliq roʻyxati: [E2|SRC-059]

> **Aniqlik (VR-059):** sxemada `auth.sentCodeType*` konstruktorlari
> **oʻn bitta**. Quyida **oʻntasi** bor, chunki oʻn birinchisi —
> `auth.sentCodeTypeSetUpEmailRequired` — **kod yetkazish kanali emas**,
> balki «avval e-pochta oʻrnating» talabi; u **M34-009** da yozilgan.

| Konstruktor | Nima boʻladi (hujjat soʻzlari) |
|---|---|
| `auth.sentCodeTypeApp` | «the code was sent as a Telegram service notification to all other logged-in sessions» |
| `auth.sentCodeTypeSms` | «the code was sent via SMS» |
| `auth.sentCodeTypeSmsWord` | «SMS containing a **single word**, which is the SMS code to use» |
| `auth.sentCodeTypeSmsPhrase` | koʻp soʻzli **ibora** — ibora oʻzi kod boʻladi |
| `auth.sentCodeTypeCall` | «a synthesized voice will tell the user the verification code» |
| `auth.sentCodeTypeFlashCall` | «the phone code will then be the **phone number itself**» |
| `auth.sentCodeTypeMissedCall` | «The **last digits** of the phone number that calls are the code» |
| `auth.sentCodeTypeEmailCode` | «the code was sent to the configured **login email**» |
| `auth.sentCodeTypeFragmentSms` | Fragment platformasiga **hamyon** bilan kirib kodni koʻrish |
| `auth.sentCodeTypeFirebaseSms` | Firebase oqimi — **faqat rasmiy** mobil ilovalar |

**Eng muhim xulosa (M24-003 ni toʻldiradi):** «kod SMS bilan keladi» degan
tasavvur **toʻliq emas** — kanal **oʻnta** va tanlov **sizda emas**.
Shu sababli «SMS kelmadi» nosozligi koʻp holatda **nosozlik emas**:
server boshqa kanalni tanlagan.

**Rasmiy manbalar:** SRC-059 · **Bogʻliq:** M24-003, M01

---

#### M34-004 · SMS cheklovi: uchinchi tomon ilovalari uchun
«Currently, only **mobile official** apps can make use of Firebase SMS
authentication.» [E2|SRC-059]

Uchinchi tomon ilovasi SMS olish uchun Telegramga **murojaat qilishi**
kerak: `sms@telegram.org` manzili, mavzuda **`#enableSMS`**. [E2|SRC-059]

Hujjatning qayd etilgan jumlasi: «Third-party apps and non-mobile official
apps may log in using any of the **other** code delivery methods.» [E2|SRC-059]

**Ya’ni:** norasmiy mijoz yozayotgan ishlab chiquvchi uchun SMS **standart
holatda yoʻq** — `sentCodeTypeApp` (boshqa seansga xizmat xabari) asosiy
kanal boʻladi.

**Rasmiy manbalar:** SRC-059 · **Bogʻliq:** M21, M48

---

#### M34-005 · Kod **forward** qilinsa — server uni bekor qiladi
Bu — modulning eng muhim **himoyaviy** fakti va u rasmiy hujjatda
**ochiq** yozilgan: [E2|SRC-059]

> «Telegram’s servers will **automatically invalidate** login codes if they
> are sent by the user to another Telegram chat, either by **forwarding**
> them or by sending them inside of a message.»

**Mijoz ham oʻz tomonidan bekor qilishi kerak:** agar foydalanuvchi
**777000** (login xizmati) dan kelgan xabarni **forward** qilsa yoki
**skrinshot** olsa, mijoz `account.invalidateSignInCodes` ni chaqiradi.
Kodlar — «a sequence of **5 to 7** decimal digits», va metodga **`-`
belgilarisiz** beriladi. [E2|SRC-059 · LIM-154]

**Nega bu muhim (himoyaviy xulosa):** «kodni menga yuboring» degan
firibgarlik **ishlamasligi kerak** — chunki forward qilingan kod
**bekor boʻladi**. Lekin firibgar odatda kodni **qoʻlda koʻchirib**
yozishni soʻraydi, chunki shunda avtomatik bekor qilish **ishlamaydi**.
Shuning uchun qoida oʻzgarmaydi: **kodni hech kimga, hech qanday
shaklda aytmaslik** (M34-030).

**Limitlar:** LIM-154 · **Rasmiy manbalar:** SRC-059
**Bogʻliq:** M24-004, M45, M02-020

---

#### M34-006 · Roʻyxatdan oʻtish tarmogʻi
«If the code was entered correctly, but the method returns
**`auth.authorizationSignUpRequired`**, it means that account with this
phone number **doesn’t exist yet**.» [E2|SRC-059]

Keyin foydalanuvchi asosiy ma’lumotni beradi, shartlarni qabul qiladi va
`auth.signUp` chaqiriladi. [E2|SRC-059]

**Nozik qayd:** «akkaunt allaqachon bor» degan **alohida xato yoʻq** —
koʻrsatkich shunchaki `auth.signIn` ning **muvaffaqiyatli** boʻlishi. [E2|SRC-059]

**Rasmiy manbalar:** SRC-059 · **Bogʻliq:** M01

---

#### M34-007 · 2SV oqimga qanday kiradi
«an error **400 `SESSION_PASSWORD_NEEDED`** may be returned, if the user has
two-factor authentication enabled.» Shundan keyin mijoz SRP koʻrsatmalariga
oʻtadi (M34-012). [E2|SRC-059]

| Metod | Natija |
|---|---|
| `auth.checkPassword` | muvaffaqiyat → `auth.authorization` |
| — | xato → **`PASSWORD_HASH_INVALID`** |

`auth.authorization` ichida `setup_password_required` va
`otherwise_relogin_days` maydonlari ham keladi. [E2|SRC-059]

**Rasmiy manbalar:** SRC-059 · **Bogʻliq:** M02-015, M34-012

---

#### M34-008 · **Kelajak avtorizatsiya tokeni** — kodsiz kirish
Kam ma’lum, lekin xavfsizlik uchun muhim mexanizm. `auth.logOut`
chaqirilganda server **`future_auth_token`** qaytarishi mumkin; mijoz
bu tokenlarni saqlaydi va keyingi kirishda `codeSettings.logout_tokens`
ichida yuboradi. [E2|SRC-059]

| Holat | Natija |
|---|---|
| Token mos keldi, **2SV yoʻq** | `auth.sentCodeSuccess` — **kod yuborilmaydi**, darhol kirish |
| Token mos keldi, **2SV bor** | `SESSION_PASSWORD_NEEDED`, **kod yuborilmaydi** |

**Saqlash chegarasi:** mijoz «at most **20** tokens» saqlaydi. [E2|SRC-059 · LIM-155]

**Himoyaviy xulosa:** bu — «shu qurilmadan yana kirish» qulayligi. Ya’ni
**chiqib ketgan** qurilma ham kodsiz qayta kirishi mumkin, agar 2SV
yoqilmagan boʻlsa. **2SV ning qiymati aynan shu yerda koʻrinadi:** u bu
yoʻlni ham parol bilan yopadi.

**Limitlar:** LIM-155 · **Rasmiy manbalar:** SRC-059 · **Bogʻliq:** M02-015, M45

---

#### M34-009 · Login e-pochtasi: oʻrnatish va **tiklash**
Server kirish vaqtida e-pochta oʻrnatishni **talab qilishi** mumkin:
`auth.sentCodeTypeSetUpEmailRequired`. Mijoz `account.sendVerifyEmailCode`
va `account.verifyEmail` bilan tasdiqlaydi (Google ID, Apple ID yoki
e-pochta kodi). [E2|SRC-059]

**Server taklifining ikki darajasi:** [E2|SRC-059]

| Taklif | Ma’nosi |
|---|---|
| `SETUP_LOGIN_EMAIL` | **oʻtkazib yuborish mumkin** |
| `SETUP_LOGIN_EMAIL_NOSKIP` | **oʻtkazib yuborilmaydi**, toʻliq ekranda koʻrsatiladi |

**E-pochtadan ayrilsangiz:** «If the user **cannot access** their email
address, an email reset may be requested using `auth.resetLoginEmail`.» [E2|SRC-059]

> **H1 qoʻllanildi:** e-pochta manzili ham, undan kelgan kod ham bu
> loyihada **soʻralmadi va koʻrilmadi**. Bu karta faqat **oqimni** yozadi.

**Rasmiy manbalar:** SRC-059 · **Bogʻliq:** M02-016

---

#### M34-010 · Yangi seansni **tasdiqlash** (va 7 kunlik avtotasdiq)
Yangi kirish boʻlganda boshqa seanslar **`updateNewAuthorization`** oladi.
Agar **`unconfirmed`** flagi oʻrnatilgan boʻlsa, mijoz foydalanuvchidan
tasdiq soʻraydi. [E2|SRC-059]

| Amal | Metod |
|---|---|
| Tasdiqlash | `account.changeAuthorizationSettings` (`hash` + `confirmed`) |
| **Rad etish** | `account.resetAuthorization` — oʻsha seansni **chiqarib yuboradi** |
| Roʻyxat | `account.getAuthorizations` |

**Avtotasdiq:** «the session will be **automatically confirmed**
`authorization_autoconfirm_period` seconds after login». Hujjatlangan
standart: **604 800 soniya = 7 kun**. [E2|SRC-059, SRC-087 · LIM-164]

> **Himoyaviy xulosa:** notanish kirish haqidagi xabarni **7 kun ichida**
> koʻrish kerak — keyin seans **oʻzi tasdiqlanadi**. Bu «xabarni keyin
> oʻqiyman» odatini xavfli qiladi.

**Nozik qayd:** `account.getAuthorizations` natijasida
**`authorization_ttl_days`** maydoni bor, lekin u `api/config` ning
standart obyektida **yoʻq** — ya’ni **config kaliti emas**, **natija
maydoni**. [E2|SRC-059, SRC-087]

**Limitlar:** LIM-164 · **Rasmiy manbalar:** SRC-059, SRC-087
**Bogʻliq:** M02-019, M45

---

#### M34-011 · Test raqamlari va test DC lari
Ishlab chiquvchilar uchun: test raqamlari **`99966XYYYY`** naqshida
(`YYYY` — tasodifiy). Kod — «**XXXXX** (the DC number, repeated five
times)», `X` esa **1 dan 3 gacha** (uchta Test DC). [E2|SRC-059]

Qoidalar: [E2|SRC-059]
- test raqamlari **faqat Test DC** da ishlaydi;
- hujjat ishlab chiquvchiga **avval Test DC da** sinashni tavsiya qiladi —
  ishlab chiqarish flood limitlariga tushmaslik uchun;
- `api_id` ni **roʻyxatga olgan** raqam bilan kirishda «more **generous**
  flood limits» beriladi.

**Kunlik urinish chegarasi:** har raqam uchun kunlik limit bor — hujjat
misol sifatida «**e.g. 5**» beradi va oshib ketilsa «the API will return a
**FLOOD** error **until the next day**». [E2|SRC-059 · LIM-156]

> **Qayd:** «5» — hujjatning **misoli**, kafolatlangan son **emas**;
> sahifa uning **oʻzgarishi mumkin** ekanini aytadi. Shuning uchun
> LIM-156 «misol qiymat» deb belgilangan.

**Limitlar:** LIM-156 · **Rasmiy manbalar:** SRC-059 · **Bogʻliq:** M21, M49, M24-005

---

### B. QR kod bilan kirish

#### M34-012 · QR login oqimi — yetti qadam
Kirmoqchi boʻlgan ilova **token** oladi, uni QR sifatida koʻrsatadi; kirgan
ilova skanerlaydi va qabul qiladi. [E2|SRC-099]

| № | Qadam | Metod / obyekt |
|---|---|---|
| 1 | Token olish | `auth.exportLoginToken` → `auth.loginToken` (`expires`, `token`) |
| 2 | Token **base64url** ga oʻgiriladi | RFC 4648 §5 |
| 3 | `tg://login?token=<base64url>` havolasi **QR** sifatida koʻrsatiladi | — |
| 4 | **Kirgan** ilova skanerlaydi va qabul qiladi | `auth.acceptLoginToken` |
| 5 | Kutayotgan ilova **xabar** oladi | `updateLoginToken` (maydonsiz) |
| 6 | Shu xabardan keyin **qayta** token soʻraladi | `auth.exportLoginToken` |
| 7 | Natija | `auth.loginTokenSuccess` (kirish tugadi) yoki `auth.loginTokenMigrateTo` (DC boshqa) |

**DC moslashmasa:** `auth.loginTokenMigrateTo` `dc_id` beradi va mijoz
**oʻsha DC da** `auth.importLoginToken` ni chaqiradi → `loginTokenSuccess`. [E2|SRC-099]

**Muhim shart:** QR kodni «must be scanned and accepted by an **already
logged-in** Telegram app» — ya’ni QR login **yangi** qurilmani **mavjud**
seans orqali kiritadi. [E2|SRC-099]

**Rasmiy manbalar:** SRC-099 · **Bogʻliq:** M19 (Desktop QR), M20 (Web QR)

---

#### M34-013 · QR token **30 soniya** yashaydi
«containing a binary login token and an expiration date (usually **30
seconds**).» [E2|SRC-099 · LIM-157]

**Yangilash majburiy:** «After the expiration of the current QR code, the
`auth.exportLoginToken` method **must be recalled** and a new QR code must
be generated **automatically**.» [E2|SRC-099]

**Xatolar:** [E2|SRC-099]

| Xato | Ma’nosi |
|---|---|
| `400 AUTH_TOKEN_INVALID` / `AUTH_TOKEN_INVALID1` | «an invalid authorization token was provided» |
| `400 AUTH_TOKEN_EXPIRED` | «the updated QR-code must be **re-scanned**» |
| `400 AUTH_TOKEN_ALREADY_ACCEPTED` | «the authorization token was **already used**» |

**Standart sozlamalar (`api/config`):** `qr_login_camera` = **`true`** va
`qr_login_code` = **`"primary"`** — ya’ni QR login standart holatda
**asosiy** kirish usuli sifatida koʻrsatiladi. [E2|SRC-087]

**Limitlar:** LIM-157 · **Rasmiy manbalar:** SRC-099, SRC-087

---

#### M34-014 · QR login xavfsizligi — hujjat **jim**, xulosa bizning
**Manfiy natija:** `api/qr-login` sahifasi QR login haqida **hech qanday
xavfsizlik ogohlantirishi bermaydi**; u faqat texnik oqimni yozadi. [E2|SRC-099]

Shuningdek sahifa **2SV haqida ham jim**: skanerlangandan keyin parol
soʻralishi **hujjatlanmagan**. [NOT VERIFIED·E5]
(Taqqoslash uchun: `api/passkeys` **ochiq aytadi** — passkey 2SV ni
almashtirmaydi (M34-021). QR uchun bunday jumla **yoʻq**.)

**Himoyaviy tahlil (loyihaning xulosasi, hujjat da’vosi emas):**
QR login **oqimidan** kelib chiqadigan xavf — foydalanuvchini **begona
QR kodni** skanerlashga koʻndirish. Chunki:
- skanerlash **kirgan** ilovada bajariladi, ya’ni **sizning** seansingiz
  begona qurilmani kiritadi (M34-012);
- token **30 soniya** yashaydi — ya’ni hujum **real vaqtda** oʻtkaziladi;
- `AUTH_TOKEN_ALREADY_ACCEPTED` xatosi tokenning **bir martalik**
  ekanini koʻrsatadi.

**Himoya (amaliy qoida):** Telegram ilovasi ichidagi QR skanerni **faqat**
oʻzingiz boshlagan kirish uchun ishlatish. «Mukofot oling», «botni
tasdiqlang», «qoʻllab-quvvatlash soʻradi» kabi sabab bilan koʻrsatilgan
QR kodni **skanerlamaslik** — u sizning seansingiz bilan **begona
qurilmani kiritadi**. Toʻliq tahdid modeli → **M45**.

**Rasmiy manbalar:** SRC-099 · **Bogʻliq:** M45, M02-019

---

### C. Ikki bosqichli tasdiqlash — SRP protokoli

#### M34-015 · SRP 6a: parol **serverga yuborilmaydi**
«Telegram uses the **Secure Remote Password protocol version 6a** to
implement 2FA.» Maqsad — «verify the user’s knowledge of the current 2FA
account password». [E2|SRC-013]

**Mexanizm (qisqa):** mijoz parolni **yubormaydi**; u `g_a` va `M1`
qiymatlarini yuboradi, server esa oʻz tomonida `M2` ni hisoblab
solishtiradi. Teng boʻlsa — parol toʻgʻri. [E2|SRC-013]

> **Halol qayd (§5.3).** Sahifa «parol **hech qachon** serverga
> yuborilmaydi» degan **jumlani oʻzi yozmaydi** — bu protokol
> tavsifidan kelib chiqadigan **xulosa**. Shuning uchun bu karta sarlavhasi
> da’vo emas, **xulosa** sifatida oʻqiladi; hujjat soʻzlari esa
> yuqorida keltirilgan. [NOT VERIFIED·E5 — «hech qachon» soʻzi uchun]

**Metodlar:** [E2|SRC-013]

| Maqsad | Metod |
|---|---|
| Parametrlarni oʻqish | `account.getPassword` |
| Kirishda tekshirish | `auth.checkPassword` |
| Oʻrnatish / almashtirish | `account.updatePasswordSettings` |
| **Oʻchirish** | `new_password_hash` ni **boʻsh** berib |

**Oldindan tekshirish hiylasi:** avval `inputCheckPasswordEmpty` bilan
chaqirib, RPC xatosiga qarab parol kerakligini aniqlash mumkin. [E2|SRC-013]

**Rasmiy manbalar:** SRC-013 · **Bogʻliq:** M02-015, M34-007

---

#### M34-016 · KDF parametrlari — aniq sonlar
Yagona qoʻllab-quvvatlanadigan KDF:
**`passwordKdfAlgoSHA256SHA256PBKDF2HMACSHA512iter100000SHA256ModPow`**. [E2|SRC-013]

| Parametr | Qiymat |
|---|---|
| PBKDF2 | **HMAC-SHA512**, **100 000** iteratsiya [LIM-158] |
| Tub son `p` | «safe **2048-bit** prime», `2^2047 < p < 2^2048` [LIM-159] |
| `g` | **2, 3, 4, 5, 6** yoki **7** |
| Toʻldirish | big-endian, «padded to **2048** bits» |
| Parol oʻrnatishda | «append **32** sufficiently random bytes to the `salt1`» [LIM-160] |

**Hash funksiyalari:** `H(data) = sha256(data)` ·
`SH(data, salt) = H(salt | data | salt)` ·
`PH1(password, salt1, salt2) = SH(SH(password, salt1), salt2)` ·
`PH2(...) = SH(pbkdf2(sha512, PH1(...), salt1, 100000), salt2)`. [E2|SRC-013]

**RFC dan farqi:** `x` qiymati RFC 2945 §3 ga **oʻxshash**, lekin
`H(s | H(I | ":" | password))` oʻrniga **`H(s | H(I | password | I) | s)`**
ishlatiladi; `salt1` → `I`, `salt2` → `s`. [E2|SRC-013]

**Limitlar:** LIM-158, LIM-159, LIM-160 · **Rasmiy manbalar:** SRC-013
**Bogʻliq:** M41 (MTProto), M45

---

#### M34-017 · Mijozning **majburiy** tekshiruvlari
Sahifa mijozga aniq vazifa yuklaydi: «The client is **expected to check**
whether `p` is a safe 2048-bit prime» va `g` ning `(p-1)/2` tartibli
siklik guruh hosil qilishini. [E2|SRC-013]

`g` ga qarab qoʻshimcha shartlar: [E2|SRC-013]

| `g` | Shart |
|---|---|
| 2 | `p mod 8 = 7` |
| 3 | `p mod 3 = 2` |
| 4 | qoʻshimcha shart **yoʻq** |
| 5 | `p mod 5 = 1` yoki `4` |
| 6 | `p mod 24 = 19` yoki `23` |
| 7 | `p mod 7 = 3`, `5` yoki `6` |

**Keshlash:** «it makes sense to **cache** the result» — natija auth key
generatsiyasi bilan **ulashilishi** mumkin. [E2|SRC-013]

> **Manfiy natija (muhim):** sahifa tekshiruv **muvaffaqiyatsiz boʻlsa
> mijoz nima qilishi** kerakligini **aytmaydi**. Shuningdek `g_a`, `g_b`
> va `A` uchun **server tomonidagi** tekshiruv qoidalari ham berilmagan. [NOT VERIFIED·E5]
>
> Bu muhim, chunki aynan shu tekshiruvlar **soxta parametr** hujumidan
> himoya qiladi. Hujjat «tekshir» deydi, «topsang nima qil» demaydi.

**Rasmiy manbalar:** SRC-013 · **Bogʻliq:** M41, M45

---

#### M34-018 · Parolni tiklash va **ikki 24 soatlik** taymer
| Yoʻl | Metodlar |
|---|---|
| Kirgan seansdan **reset** | `account.resetPassword` · `account.declinePasswordReset` |
| Natijalar | `resetPasswordOk` · `resetPasswordRequestedWait` (`until_date`) · `resetPasswordFailedWait` (`retry_date`) |
| **E-pochta** bilan tiklash | `auth.requestPasswordRecovery` → `auth.checkRecoveryPassword` → `auth.recoverPassword` |
| Tiklash e-pochtasi | `account.confirmPasswordEmail` · `account.resendPasswordEmail` · `account.cancelPasswordEmail` · `account.getPasswordSettings` |

[E2|SRC-013]

**Vaqt cheklovlari:** [E2|SRC-013 · LIM-161, LIM-162]

| Xato / taymer | Ma’nosi |
|---|---|
| `PASSWORD_TOO_FRESH_%d` | parol **24 soatdan kam** vaqt oldin oʻzgargan — «try again in %d seconds» |
| `SESSION_TOO_FRESH_%d` | seans **24 soatdan kam** vaqt oldin yaratilgan |
| Reset taymeri | server tomonida **7 kun** |

> **Himoyaviy mantiq (nega shunday):** ikki «too fresh» taymeri
> **oʻgʻirlangan seansdan** darhol parol almashtirishni **toʻxtatadi** —
> ya’ni egasiga **24 soat** vaqt beradi. 7 kunlik reset esa parolni
> yoʻqotgan **haqiqiy** egaga yoʻl qoldiradi, lekin hujumchiga **sabr**
> talab qiladi.

**Boshqa xatolar:** `PASSWORD_MISSING` · `PASSWORD_HASH_INVALID` ·
`EMAIL_UNCONFIRMED_X` (`X` — kod uzunligi). **Boshqa raqamli urinish
chegarasi sahifada yoʻq.** [E2|SRC-013]

**Tiklash e-pochtasi tavsiya etiladi:** «it is **recommended** to set up a
recovery email» — va u avval **tasdiqlanishi** shart. **Parol maslahati
(hint) maydoni sahifada eslatilmagan.** [E2|SRC-013]

**Limitlar:** LIM-161, LIM-162 · **Rasmiy manbalar:** SRC-013
**Bogʻliq:** M02-016, M24, M45

---

### D. Passkeylar (WebAuthn)

#### M34-019 · Passkey nima va **nima qayerda saqlanadi**
«Telegram passkey login implements the **Web Authentication** standard»
(WebAuthn). [E2|SRC-014]

> «passkeys are composed of a public-private keypair: the **private key is
> stored safely on the device** (for example in a **TEE enclave**), the
> **public key is sent** to Telegram’s servers.»

Kirishda server **challenge** yuboradi, qurilma uni **mahalliy privat
kalit** bilan imzolaydi, server ochiq kalit bilan tekshiradi. Foydalanuvchi
esa «a **PIN or biometric** data like Face ID and fingerprints» ishlatadi —
SMS kodi **oʻrniga**. [E2|SRC-014]

**Platformalar:** «Passkeys can be used on **all major browsers** and all
major platforms (and even **outside** of a browser).» [E2|SRC-014]

> **H1:** passkey PIN i, biometrikasi yoki kalitlari bu loyihada
> **soʻralmadi va koʻrilmadi**. Hech qanday passkey **yaratilmadi**.

**Rasmiy manbalar:** SRC-014 · **Bogʻliq:** M02-017, M45

---

#### M34-020 · Roʻyxatga olish va kirish oqimlari
**Roʻyxatga olish:** [E2|SRC-014]

| № | Qadam |
|---|---|
| 1 | `account.initPasskeyRegistration` → `account.passkeyRegistrationOptions` (`publicKey` JSON) |
| 2 | `parseCreationOptionsFromJSON`, soʻng `navigator.credentials.create` |
| 3 | `inputPasskeyCredentialPublicKey` qurish; `id` va `raw_id` **base64url ochilmasdan** beriladi |
| 4 | `account.registerPasskey` → `passkey` |

**Kirish:** [E2|SRC-014]

| № | Qadam |
|---|---|
| 1 | Ishlatilgan DC saqlanadi (`initDcId`) |
| 2 | `auth.initPasskeyLogin` → `auth.passkeyLoginOptions` |
| 3 | `parseRequestOptionsFromJSON`, soʻng `navigator.credentials.get` |
| 4 | Foydalanuvchi passkey tanlaydi — **shu tanlov akkauntni ham tanlaydi** |
| 5 | `user_handle` **`"%d:%lld"`** formatida: `userDcId` (32-bit) va `userId` (64-bit) |
| 6 | Agar **shu** `userId` bilan allaqachon kirilgan boʻlsa — boshqa passkey soʻraladi |
| 7 | `auth.finishPasskeyLogin` — `userDcId` **boshqa** boʻlsa `from_dc_id` va `from_auth_key_id` bilan |

**Boshqarish:** `account.getPasskeys` (roʻyxat) · `account.deletePasskey`.
Passkey maydonlari: `id`, `name`, `date`, `software_emoji_id`,
**`last_usage_date`**. [E2|SRC-014]

**Rasmiy manbalar:** SRC-014 · **Bogʻliq:** M02-017

---

#### M34-021 · Passkey 2SV ni **almashtirmaydi**
Sahifa buni **ochiq** yozadi: [E2|SRC-014]

> «if the user configured a 2FA password, they will **still have to enter
> it** even when logging in with a passkey.»

Ya’ni passkey bilan kirishda ham **`SESSION_PASSWORD_NEEDED`** qaytishi
mumkin va odatdagi 2SV oqimi boshlanadi (M34-007). [E2|SRC-014]

**Standart sozlamalar — ikkisi ham muhim:** [E2|SRC-087 · LIM-163]

| Kalit | Standart | Ma’nosi |
|---|---|---|
| `settings_display_passkeys` | **`false`** | passkey interfeysi standart holatda **koʻrsatilmaydi** |
| `passkeys_account_passkeys_max` | **5** | bitta akkauntga **5** passkey |

> **Diqqat:** `settings_display_passkeys` standarti **`false`** — ya’ni
> mijoz passkey imkoniyatini **server ruxsat berganda** koʻrsatadi.
> Bu «passkey hamma joyda bor» degan taxminni **inkor qiladi**.
> Jonli qiymat `NOT VERIFIED` (VR-046).

**Server taklifi:** `SETUP_PASSKEY` — passkey yaratishni taklif qilish. [E2|SRC-014]

**Limitlar:** LIM-163 · **Rasmiy manbalar:** SRC-014, SRC-087
**Bogʻliq:** M02-015, M02-017

---

#### M34-022 · **RP ID majburan `telegram.org`** — va buning oqibati
Hujjatning eng kuchli cheklovi: server «**forbids** the creation of
passkeys with **RP IDs different** than `telegram.org`», rasmiy ilovalar
esa «**all** use `telegram.org` as RP ID». [E2|SRC-014]

**Nima degani:** WebAuthn da **RP ID** (relying party) — kalit **qaysi
domenga** bogʻlanganini belgilaydi. Telegram uni **qat’iy** belgilagani
uchun:

| Natija | Izoh |
|---|---|
| **Norasmiy mijoz** passkey **yaratolmaydi** | RP ID `telegram.org` boʻlishi shart, u esa rasmiy domen |
| Passkey **faqat** Telegram uchun ishlaydi | boshqa saytga qayta ishlatilmaydi |
| Fishing sayti passkey **ololmaydi** | brauzer RP ID ni domen bilan **solishtiradi** |

> **Himoyaviy xulosa:** passkey ning fishingga chidamliligi aynan shu
> qoidadan keladi — **brauzer** kalitni faqat **toʻgʻri domenga** beradi.
> Shuning uchun passkey SMS kodidan **tubdan** xavfsizroq: kodni
> aytib yuborish mumkin, passkeyni **aytib boʻlmaydi** (M34-030).

**Rasmiy manbalar:** SRC-014 · **Bogʻliq:** M45, M48 (norasmiy mijozlar), M21

---

#### M34-023 · Passkeyda **hujjatlanmagan** ikki band
Manfiy natija: `api/passkeys` quyidagilarni **yozmaydi**: [E2|SRC-014]

| № | Nima | Holat |
|---|---|---|
| 1 | Challenge ning **muddati** (freshness) | **hujjatlanmagan** [NOT VERIFIED·E5] |
| 2 | **Replay** himoyasi qanday ishlashi | **hujjatlanmagan** [NOT VERIFIED·E5] |

> **Tuzatildi (mustaqil review, VR-059).** Bu kartada avval **uchinchi**
> band ham bor edi: «passkey va 2SV ikkisi ham boʻlishi mumkinmi — ochiq
> aytilmagan». Bu **xato** edi: sahifa buni **uch marta** ochiq yozadi
> («they will still have to enter it even when logging in with a passkey»)
> va **M34-021** ning oʻzi shu jumlani keltiradi. Ya’ni modul
> **oʻz-oʻziga qarama-qarshi** boʻlgan. Band **oʻchirildi**.

**Xatolar:** `SESSION_PASSWORD_NEEDED` · **`PASSKEY_CREDENTIAL_NOT_FOUND`** —
«The specified passkey cannot be found on the server (for example, it
could’ve been removed by the user).» [E2|SRC-014]

**Rasmiy manbalar:** SRC-014

---

### E. Uchinchi tomon saytlariga kirish

#### M34-024 · «Seamless Telegram Login» endi **OIDC** ustida
Sahifa bugungi holatda ochiq aytadi: «Telegram allows websites to log in
with Telegram using the **OpenID Connect (OIDC)** protocol». [E2|SRC-100]

**Yangi vidjetning tuzilishi:** [E2|SRC-101]

| Element | Tafsilot |
|---|---|
| Kutubxona | `Telegram.Login.init(...)` · `.open(...)` · `.auth(...)` |
| `InitOptions` | `client_id` (BotFather dagi **Client ID**), `scope`, `lang`, **`nonce`** |
| `nonce` maqsadi | «to prevent **replay attacks**» |
| Natija | **`id_token`** (JWT), dekodlangan `user`, yoki `error` |

**OIDC nuqtalari:** discovery
`https://oauth.telegram.org/.well-known/openid-configuration` ·
`/auth` · `/token` · JWKS `/.well-known/jwks.json`. Javob turi `code`,
**PKCE S256** tavsiya etiladi. [E2|SRC-101]

**Doiralar (scopes):** `openid` (majburiy) · `profile` · `phone` (foydalanuvchi
**roziligi** bilan) · `telegram:bot_access`. [E2|SRC-101]

**Imzo algoritmlari:** **RS256** (standart) · ES256 · EdDSA · ES256K;
oxirgi ikkisi **faqat `openid`** doirasi bilan. BotFather da
`Login Widget > Advanced` orqali tanlanadi. [E2|SRC-101]

**Rasmiy manbalar:** SRC-100, SRC-101 · **Bogʻliq:** M07, M47

---

#### M34-025 · Tasdiqlash: **serverda**, JWKS bilan
Sahifaning talabi: «**Verify** the validity of ID token **server-side**». [E2|SRC-101]

Qadamlar: [E2|SRC-101]
1. JWKS nuqtasidan **ochiq kalitlarni** olish;
2. «Ensure the token was **signed by Telegram**»;
3. `iss` = `https://oauth.telegram.org` · `aud` = **sizning Bot ID** ·
   «the token has **not expired** (`exp`)».

**Maxfiy qiymat — «Client Secret»:** sahifa «bot token» iborasini
**ishlatmaydi**; u BotFather beradigan **Client Secret** ni nomlaydi va
token nuqtasida **Basic auth** (`base64(client_id:client_secret)`)
sifatida ishlatiladi. Sahifa ogohlantiradi: «**Save these values
securely**». [E2|SRC-101]

**Muddat:** faqat `exp` talabi bor; misolda `iat`/`exp` **bir soat**
farq qiladi va `access_token` uchun `"expires_in": 3600`. **Alohida
«freshness» oynasi belgilanmagan.** [E2|SRC-101 · LIM-174]

> **Ogohlantirish (sahifaning oʻzidan):** agar sayt
> `Cross-Origin-Opener-Policy: same-origin` yuborsa, kirish **ishlamaydi** —
> `same-origin-allow-popups` ishlatish yoki sarlavhani olib tashlash kerak. [E2|SRC-101]

**Limitlar:** LIM-174 · **Rasmiy manbalar:** SRC-101 · **Bogʻliq:** M47

---

#### M34-026 · **Eski** vidjet: HMAC va `SHA256(bot_token)`
Arxivlangan (legacy) vidjet **boshqa** tasdiqlash usulidan foydalanadi va
koʻp qoʻllanmada hali ham **shu** usul koʻrsatiladi. [E2|SRC-102]

**Qaytadigan maydonlar:** `id`, `first_name`, `last_name`, `username`,
`photo_url`, **`auth_date`**, **`hash`** — `data-auth-url` ga
yoʻnaltirish bilan yoki `data-onauth` callback orqali JSON sifatida. [E2|SRC-102]

**Tasdiqlash algoritmi (sahifaning oʻzidan):** [E2|SRC-102]

> «comparing the received `hash` parameter with the **hexadecimal
> representation** of the **HMAC-SHA-256** signature»

| Element | Qiymat |
|---|---|
| Kalit | «the **SHA256 hash** of the bot’s token» |
| Tekshiruv satri | «a concatenation of all received fields, **sorted in alphabetical order**» |
| Format | `key=<value>`, ajratgich **`\n`** (0x0A) |

```
data_check_string = auth_date=<auth_date>\nfirst_name=<first_name>\nid=<id>\nusername=<username>
secret_key = SHA256(<BOT_TOKEN>)
if (hex(HMAC_SHA256(data_check_string, secret_key)) == hash) { /* Telegramdan */ }
```

**Muddat:** «you can **additionally** check the `auth_date` field» — aniq
oyna **berilmagan**. [E2|SRC-102]
**Sozlash:** `@BotFather` ga **`/setdomain`** yuborib domen bogʻlanadi. [E2|SRC-102]

> **H1:** yuqoridagi kodda `<BOT_TOKEN>` — **oʻrinbosar**. Haqiqiy token
> hujjatga yozilmaydi va faqat muhit oʻzgaruvchisida boʻladi (§14.2).

**Rasmiy manbalar:** SRC-102 · **Bogʻliq:** M07, M42

---

#### M34-027 · **Hujjatdagi uzilgan havola** — ikki versiya chalkashligi
Topilma (bu modulning eng muhim **manba sifati** kuzatuvi):

`api/url-authorization` tasdiqlash uchun
**`/widgets/login#receiving-authorization-data`** ga havola qiladi. Lekin
bugungi `/widgets/login` — **OIDC** hujjati («Log In With Telegram») va
unda **«receiving authorization data» boʻlimi yoʻq**. Oʻsha boʻlim —
hash/HMAC algoritmi bilan — **`/widgets/login-legacy`** da. **Yangi** sahifa
esa eskisiga **tashqaridan** ishora qiladi: «The legacy iframe-based
JavaScript widget documentation is **archived** here.» [E2|SRC-101]

> **Tuzatildi (VR-059):** bu jumla avval **legacy** sahifaning oʻz soʻzi
> deb berilgan edi. Aslida u **yangi** sahifada (SRC-101) va eskisiga
> havola qiladi; legacy sahifaning oʻzida «archived» soʻzi **yoʻq**.

| Sahifa | Nima beradi | Tasdiqlash usuli |
|---|---|---|
| `/widgets/login` | **yangi**, OIDC | JWT: JWKS + `iss` + `aud` + `exp` |
| `/widgets/login-legacy` | **arxiv** | HMAC-SHA-256, `SHA256(bot_token)` |

> **Amaliy xavf:** ishlab chiquvchi `api/url-authorization` dagi
> havolaga ergashsa, **tasdiqlash algoritmini topa olmaydi** — yoki
> notoʻgʻri versiyani oladi. Ikki usulni **aralashtirish** esa
> tasdiqlashni **buzadi** (JWT ni HMAC bilan tekshirib boʻlmaydi).
>
> **Qoida:** qaysi oqimni ishlatayotganingizni **avval** aniqlang —
> OIDC (`client_id` + `id_token`) yoki legacy (`hash` + `auth_date`).

> **Manba provenansi — tuzatildi (VR-059).** Mustaqil review aniqladi:
> **`/widgets/login` sahifa emas**, u **HTTP 302** bilan
> **`/bots/telegram-login`** ga yoʻnaltiradi. Ya’ni SRC-101 **aynan shu**
> hujjat va M34-024/M34-025 dagi barcha da’volar undan olingan. Avvalgi
> «`bots/telegram-login` oʻqilmadi» degan izoh **notoʻgʻri** edi va
> **olib tashlandi**; registrda SRC-101 ning **yakuniy** manzili qayd etildi.
>
> **Sana qaydi:** uzilgan anchor topilmasi — **2026-11-27** holati. Telegram
> havolani istalgan vaqtda tuzatishi mumkin, shuning uchun bu karta keyingi
> red-team oʻtishida **qayta tekshiriladi**.

**Rasmiy manbalar:** SRC-100, SRC-101, SRC-102 · **Bogʻliq:** M24, M47

---

#### M34-028 · URL authorization: mijoz **nimani koʻrsatishi shart**
Telegram ilovasi tomonidagi oqim: [E2|SRC-100]

| Amal | Metod |
|---|---|
| Soʻrov | `messages.requestUrlAuth` |
| **Rozilik** | `messages.acceptUrlAuth` |
| **Rad etish** | `messages.declineUrlAuth` |
| Emoji tasdiqi | `messages.checkUrlAuthMatchCode` |

Natijalar: `urlAuthResultRequest` (soʻrash kerak) ·
`urlAuthResultAccepted` (`url` ixtiyoriy) · `urlAuthResultDefault`
(faqat bot tugmasi — tugmaning **oʻz** `url` i ochiladi). [E2|SRC-100]

**Koʻrsatish majburiyati:** soʻrov oynasida qaytgan maydonlar
**koʻrsatilishi** kerak — `bot`, `domain`, `platform`, `browser`, `ip`,
`region`; hujjat ularni «**always returned** for OAuth requests» deb
belgilaydi. [E2|SRC-100]

**«Unverified App»:** agar soʻrov ilovadan kelsa va `verified_app_name`
**yoʻq** boʻlsa, nom «it must be **replaced** with “**Unverified App**”». [E2|SRC-100]

**Qoʻshimcha ruxsatlar:** `request_write_access` → «requesting permission
to **write** to the user via Telegram» (rozilik boʻlsa `write_allowed`);
`request_phone_number` → rozilik boʻlsa `share_phone_number`. [E2|SRC-100]

**Qat’iy qoida:** havola **tashqi** brauzerda ochiladi — «**not the
in-app browser**». [E2|SRC-100]

> **Himoyaviy xulosa:** bu oyna — foydalanuvchining **yagona**
> koʻrish nuqtasi: qaysi **bot**, qaysi **domen**, qaysi **IP** va
> **mintaqa** soʻrayotgani. «Unverified App» yozuvi — **ogohlantirish
> belgisi**, uni e’tiborsiz qoldirmaslik kerak.

**Rasmiy manbalar:** SRC-100 · **Bogʻliq:** M47, M45

---

#### M34-029 · **Emoji moslashtirish** (`match_codes`) — anti-fishing mexanizmi
Hujjat alohida tasdiqlash qatlamini tasvirlaydi: `match_codes` flagi
oʻrnatilgan boʻlsa, «the user must **choose the matching emoji**». [E2|SRC-100]

**Ikki rejim:** [E2|SRC-100]
- `match_codes` — emoji tanlovi soʻrov oynasi **ichida**;
- `match_codes` **+** `match_codes_first` — emoji tanlovi **birinchi**
  koʻrsatiladi, `messages.checkUrlAuthMatchCode` bilan tekshiriladi va
  faqat `boolTrue` kelsa davom etiladi.

Sahifa aniq cheklov qoʻyadi: `checkUrlAuthMatchCode` «can only be used
if **both** `match_codes` and `match_codes_first` are set». [E2|SRC-100]

> **Nega bu muhim (himoyaviy):** emoji moslashtirish — **kanaldan
> tashqari** tasdiq. Foydalanuvchi **saytda** koʻrgan emojini
> **Telegramda** tanlaydi; ya’ni hujumchi faqat bitta tomonni
> boshqarsa, moslik **hosil boʻlmaydi**. Bu qoʻngʻiroqdagi
> **toʻrt emoji** (M13-002) bilan **bir xil gʻoya**.

**Boshqa qoidalar:** `user_id_hint` kirgan akkauntga mos kelsa, mijoz
**oʻsha akkauntga oʻtib** soʻrovni qaytadan yuboradi; foydalanuvchi oynada
akkauntni almashtirsa ham `requestUrlAuth` **qayta** chaqiriladi. [E2|SRC-100]

**Xatolar:** **`URL_EXPIRED`** (ikki metodda ham) va notoʻgʻri emoji
tanlanganda xato. [E2|SRC-100]

**Rasmiy manbalar:** SRC-100 · **Bogʻliq:** M13-002, M45

---

#### M34-030 · Domen roʻyxatlari: **9 avtomatik**, **5 qoʻlda**
Avtorizatsiya **faqat** roʻyxatdagi domenlar uchun ishlaydi. [E2|SRC-100, SRC-087]

| Roʻyxat | Nechta (standart) | Qanday ishlaydi |
|---|---|---|
| **`autologin_domains`** | **9** [LIM-167] | avtomatik: soʻrovga `autologin_token` qoʻshiladi |
| **`url_auth_domains`** | **5** [LIM-168] | **qoʻlda**: bot tugmasi kabi oyna koʻrsatiladi |

**Standart qiymatlar (`api/config`):** [E2|SRC-087]
- `autologin_domains`: `instantview.telegram.org` ·
  `translations.telegram.org` · `contest.dev` · `contest.com` ·
  `bugs.telegram.org` · `suggestions.telegram.org` · `themes.telegram.org` ·
  `promote.telegram.org` · `ads.telegram.org`
- `url_auth_domains`: `web.telegram.org` · `web.t.me` · `k.t.me` ·
  `z.t.me` · `a.t.me`

**Token yangiligi:** `autologin_token` «no more than **`10000`** seconds
old» boʻlishi kerak, aks holda `help.getConfig` bilan qayta olinadi. [E2|SRC-100 · LIM-165]

**Push muddati:** `OAUTH_REQUEST` bildirishnomalari «only valid for
**60 seconds**». [E2|SRC-100 · LIM-166]

**Qat’iy qoida (muhim):** mijoz OAuth deep link ni «only handle … if the
request to open it comes from **outside the app**» — ya’ni **ilova
ichidagi** xabar, tugma, ichki brauzer yoki mini ilovadan kelgan
havolani **qabul qilmaydi**. Va «**reject** any URL not containing an
OAuth deep link». [E2|SRC-100]

> **Himoyaviy xulosa:** bu qoida aynan **ilova ichidagi** fishing
> havolasini bloklaydi. Shuning uchun chatdagi «hoziroq kiring»
> havolasi **avtomatik kirishni ishga tushirmasligi** kerak.

**Limitlar:** LIM-165, LIM-166, LIM-167, LIM-168 · **Rasmiy manbalar:** SRC-100, SRC-087

---

### F. Gateway API — tasdiqlash kodlari

#### M34-031 · Gateway: kimga, qanday, qancha
«Telegram Gateway is a cost-effective and privacy-focused solution for user
authentication, allowing businesses to verify their customers’ phone numbers
through Telegram at a fraction of traditional SMS costs.» [E2|SRC-054]

**Rozilik sharti (qat’iy):** foydalanuvchilar «must **voluntarily opt-in**
by sharing their phone number with your service»; xizmat har xabar uchun
tegishli raqamni berishi shart. Format — **E.164**. [E2|SRC-054]

**Oqim (`gateway/api`):** baza `https://gatewayapi.telegram.org/METHOD_NAME`,
avtorizatsiya `Authorization: Bearer <token>`: [E2|SRC-103]

| № | Metod | Nima qiladi |
|---|---|---|
| 1 | `checkSendAbility` | ixtiyoriy; `request_id` beradi. Yuborilmasa — «your request will be **free of charge**» |
| 2 | `sendVerificationMessage` | kodni yuboradi (`code`, `code_length`, `ttl`, `callback_url`, `payload`) |
| 3 | `checkVerificationStatus` | kodni tekshiradi |
| 4 | `revokeVerificationMessage` | **oʻchirishni kafolatlamaydi** |

**Sonlar:** [E2|SRC-054, SRC-103 · LIM-169 … LIM-172]

| Nima | Qiymat |
|---|---|
| Narx | «**$0.01** per verification code»; SMS dan «up to **50x** cheaper» [LIM-171] |
| `code_length` | **4–8** [LIM-169] |
| `ttl` | **30–3600** soniya [LIM-170] |
| `callback_url` | 0–256 bayt |
| Callback qayta urinishlari | «up to **10** times with increasing delays» [LIM-172] |
| **Oʻz raqamingizga** | «always **free** of charge» |

**Holatlar:** yetkazish — `sent` · `delivered` · `read` · `expired` ·
`revoked`; tekshirish — `code_valid` · `code_invalid` ·
`code_max_attempts_exceeded` · `expired`. [E2|SRC-103]

**Callback imzosi (xavfsizlik):** `X-Request-Timestamp` va
`X-Request-Signature` sarlavhalari; tekshiruv —
**HMAC-SHA-256**, `data_check_string = X-Request-Timestamp + '\n' +
post_body`, kalit **`SHA256(api_token)`**. Sahifa **vaqt belgisini ham**
tekshirishni ogohlantiradi. [E2|SRC-103]

> **Maxfiylik qaydi:** «Telegram **does not disclose** user phone numbers
> to services that utilize the Telegram Verification Platform.» [E2|SRC-054]
>
> **Pul qaydi:** «All funds transferred to your account constitute
> **advance-paid credits** and **cannot be transferred or withdrawn**». [E2|SRC-054]

**Limitlar:** LIM-169 … LIM-172 · **Rasmiy manbalar:** SRC-054, SRC-103
**Bogʻliq:** M21-012, M27

---

#### M34-032 · Gateway hujjatidagi **ziddiyat** (§5.7)
Bitta manba ichida ikki xil son berilgan — loyiha qoidasi boʻyicha
**ikkisi ham** yoziladi: [E2|SRC-103 · LIM-173]

| Qayerda | `payload` chegarasi |
|---|---|
| `sendVerificationMessage` parametri | **0–128** bayt |
| `RequestStatus.payload` maydoni | **0–256** bayt |

**Qaror:** hech biri «toʻgʻri» deb tanlanmadi; LIM-173 da **ikkisi ham**
qayd etilgan va ziddiyat izohga yozilgan (§5.7). Jonli xatti-harakat
faqat **sinov** bilan aniqlanadi — bu loyihada sinalmadi (H13/§14.2:
Gateway hisobi ochilmadi).

**Boshqa hujjatlanmaganlar (Gateway):** [NOT VERIFIED·E5]
- **rate limit** lar hech bir sahifada berilmagan;
- kodning **amal muddati** (faqat `ttl` oraligʻi bor);
- kod **yuboruvchiga koʻrinadimi** — **toʻliq** aytilmagan. Aniqlik
  (VR-059): `VerificationStatus` da **`code_entered`** maydoni bor —
  «The code entered by the user», ya’ni xizmat **foydalanuvchi kiritgan**
  qiymatni qaytadan oladi. Lekin bu Telegram hosil qilgan kod shart emas,
  shuning uchun boʻshliq **tor**, lekin bor;
- taqiqlangan foydalanish roʻyxati berilmagan (`tos/gateway` **oʻqilmadi**).

**Limitlar:** LIM-173 · **Rasmiy manbalar:** SRC-103

---

### G. Login fishingi — himoyaviy

#### M34-033 · Naqshlar va himoya (himoyaviy, H6)
Quyidagi jadval **tanib olish** uchun; hech qanday hujum usuli
koʻrsatilmaydi. Har qatorning himoyasi **yuqoridagi kartalarning
faktlariga** tayanadi.

| Naqsh | Nega ishlaydi | Himoya (va dalil) |
|---|---|---|
| «Kodni menga yuboring» | foydalanuvchi kodni **xabar** bilan uzatadi | Server forward qilingan kodni **bekor qiladi** (M34-005). Lekin **qoʻlda koʻchirilgan** kod bekor boʻlmaydi → kodni **hech qanday shaklda** aytmaslik |
| «Qoʻllab-quvvatlash» nomidan QR | skanerlash **sizning** seansingizda boʻladi | QR **faqat** oʻzingiz boshlagan kirish uchun (M34-014) |
| Soxta kirish sahifasi | parol soʻraladi | SRP da parol **serverga yuborilmaydi**; haqiqiy ilova parolni **saytga** soʻramaydi (M34-015) |
| Soxta «Telegram bilan kirish» | `hash`/JWT tasdiqlanmaydi | Sayt tomonida **serverda** tasdiqlash shart (M34-025, M34-026) |
| Chatdagi «avtomatik kirish» havolasi | ilova ichidan ochiladi | Mijoz ilova **ichidan** kelgan OAuth deep link ni **qabul qilmaydi** (M34-030) |
| Notanish kirishni **sezmaslik** | xabar oʻqilmaydi | Seans **7 kundan keyin oʻzi tasdiqlanadi** (M34-010) → xabarni **darhol** koʻrish |
| Chiqib ketgan qurilmadan qayta kirish | `future_auth_token` | **2SV** bu yoʻlni ham yopadi (M34-008) |

**Eng kuchli himoya — passkey:** kodni aytib yuborish mumkin, **passkeyni
aytib boʻlmaydi**; brauzer kalitni **faqat `telegram.org`** ga beradi
(M34-022).

> **H6 qayd:** bu karta **himoyaviy**. Toʻliq tahdid modeli, SIM-swap,
> zararli dastur va hodisaga javob roʻyxati — **M45**. Bu yerda faqat
> **autentifikatsiya** oqimlaridan kelib chiqadigan naqshlar bor.

**Rasmiy manbalar:** SRC-059, SRC-013, SRC-014, SRC-099, SRC-100
**Bogʻliq:** M45, M24, M02

---

#### M34-034 · Mini App va bot autentifikatsiyasi — stublar
| Mavzu | Uy moduli | Bu yerda |
|---|---|---|
| Mini App **`initData`** tasdiqlash | **M43** | oqim serverda tekshiriladi; M34 ga tegishli qismi — **OIDC/vidjet** tasdiqlashi bilan **aralashtirmaslik** |
| Bot **deep-link** autentifikatsiyasi | **M07** | `urlAuthResultDefault` holatida tugmaning **oʻz** `url` i ochiladi (M34-028) |
| Mini App OAuth hodisalari | **M43** | `oauth_request` → `oauth_supported` → `oauth_result_confirmed` / `oauth_result_failed`; `in_app_origin` formati `scheme://host` [E2\|SRC-100] |
| Bot API `LoginUrl` tugmasi | **M07** | havola `bots/api#loginurl` da — bu modulda **oʻqilmadi** |

**Rasmiy manbalar:** SRC-100 · **Bogʻliq:** M43, M07, M08

---

#### M34-035 · Nima **hujjatlanmagan** — yigʻma daftar
| № | Nima | Karta |
|---|---|---|
| 1 | `auth.sendCode` ning `timeout` standarti | M34-002 |
| 2 | Qayta yuborish intervalining **soni** (`timeout` qiymati bilan bir xil band) | M34-002 |
| 3 | Kunlik urinish chegarasining **aniq** soni («e.g. 5») | M34-011 |
| 4 | QR login uchun **xavfsizlik ogohlantirishi** | M34-014 |
| 5 | QR dan keyin **2SV** soʻralishi | M34-014 |
| 6 | Parol «hech qachon yuborilmaydi» degan **ochiq jumla** | M34-015 |
| 7 | `g`/`p` tekshiruvi **muvaffaqiyatsiz** boʻlsa mijoz nima qiladi | M34-017 |
| 8 | `g_a`, `g_b`, `A` uchun **server** tekshiruvlari | M34-017 |
| 9 | Parol **maslahati** (hint) maydoni | M34-018 |
| 10 | Passkey **challenge muddati** | M34-023 |
| 11 | Passkey **replay** himoyasi | M34-023 |
| 12 | Yangi vidjet uchun **freshness oynasi** | M34-025 |
| 13 | Legacy vidjetda `auth_date` uchun **aniq oyna** | M34-026 |
| 14 | Gateway **rate limit** lari | M34-032 |
| 15 | Gateway kodining **amal muddati** | M34-032 |
| 16 | Gateway kodi yuboruvchiga koʻrinishi (**tor** boʻshliq — `code_entered` bor) | M34-032 |

**Hammasi `NOT VERIFIED`** va **taxmin qilinmadi**. 7, 8, 10, 11-bandlar
xavfsizlik uchun eng muhimlari: ular **hujum yuzasini** belgilaydi, lekin
rasmiy hujjat ularni **yopmaydi**. Javob **mijoz kodida** (E3) boʻlishi
mumkin — nomzodlar **M41**, **M48**.

> **Daftar mustaqil review dan keyin qisqardi: 18 → 16 band (VR-059).**
> Ikki band **nooʻrin** edi va **oʻchirildi**:
>
> | Olib tashlangan band | Nega |
> |---|---|
> | «Passkey va 2SV birga boʻlishi ochiq aytilmagan» | Sahifa buni **uch marta** ochiq yozadi; **M34-021** ning oʻzi keltiradi — ya’ni modul **oʻz-oʻziga qarama-qarshi** edi |
> | «`authorization_ttl_days` config kaliti emas» | Bu **tasdiqlangan** topilma (SRC-059 da natija maydoni, SRC-087 da **yoʻq**) va **M34-010** da shunday yozilgan — ya’ni **E2**, `NOT VERIFIED` emas |
>
> Ikkinchisi muhim saboq: **tasdiqlangan manfiy natija** («bu kalit config
> da yoʻq») va **hujjatlanmagan band** («buni hujjat aytmaydi») — ikki
> boshqa narsa. Birinchisi **dalil**, ikkinchisi **boʻshliq**.

**Oʻqilmagan, lekin havolada bor:** `tos/gateway` (SRC-055, M21/M27 da) ·
`bots/telegram-login` · `bots/api#loginurl` · `api/links#oauth-links` ·
`gateway/verification-tutorial` · `telegram.org/verify` ·
`github.com/TelegramMessenger/telegram-login-ios` va `-android`.


### [practical_examples.md]

## M34 — Amaliy mashqlar

> **H1 — eng qat’iy qoida shu modulda.** Mashqlarning **hech biri**
> kod, parol, tiklash e-pochtasi, passkey yoki token **koʻrsatishni**
> talab qilmaydi. Hech qayerga **kirilmaydi**, hech qanday QR
> **skanerlanmaydi**, vidjet **oʻrnatilmaydi**, Gateway hisobi
> **ochilmaydi**.
>
> **H6.** Fishing mashqi **tanib olish** uchun; soxta sahifa yoki
> xabar **yasalmaydi**.
>
> Men bu mashqlarning hech birini bajarmadim.

---

### 1-mashq (boshlangʻich) · Kirish kanalini **aniqlash**

**Maqsad:** M34-003 ni amalda koʻrish — kod **qanday** keladi.

**Qadamlar (hisobga kirmasdan)**
1. Telegram Desktop da `Settings › Privacy and Security › Active sessions`
   ni **oching va oʻqing** (T0) — hech narsani **tugatmang**.
2. Oʻz telefoningizdagi Telegramda **777000** (xizmat xabarlari) chatini
   toping. **Oʻqing, lekin skrinshot olmang** va kodlarni **koʻchirmang**.
3. Eski xabarlardan koʻrib chiqing: oldingi kirishlarda kod **qaysi
   kanal** bilan kelgan? (xizmat xabari? SMS? qoʻngʻiroq?)
4. M34-003 jadvalidan shu kanalning **konstruktor nomini** toping.

**Kutilgan natija:** koʻp holatda `sentCodeTypeApp` — ya’ni kod
**boshqa seansga xizmat xabari** sifatida kelgan, SMS emas.

**Tekshirish usuli:** `features.md` M34-003.

> **Diqqat:** 777000 chatidagi **kodlarni** hech qayerga yozmang.
> Ular hali ham **amal qilishi** mumkin emas, lekin qoida qoida (H1).

---

### 2-mashq (oʻrta) · **7 kunlik avtotasdiq** ni tekshirish

**Maqsad:** M34-010 ning amaliy xavfini oʻz koʻzingiz bilan koʻrish.

**Qadamlar**
1. `Settings › Privacy and Security › Active sessions` ni oching.
2. Roʻyxatdagi **har** seans uchun yozib oling (**faqat son va turi**,
   qurilma nomi va joylashuvini **yozmang** — H7):
   - nechta seans bor;
   - qaysi biri **«tasdiqlanmagan»** (unconfirmed) deb belgilangan;
   - eng eski seans **qancha** vaqtdan beri turgan.
3. Hisoblang: agar bugun notanish kirish boʻlsa va siz xabarni
   **koʻrmasangiz**, u **qachon** oʻzi tasdiqlanadi?
4. Natijani M34-010 dagi standart bilan solishtiring.

**Kutilgan natija:** 3-qadam javobi — **7 kun** (604 800 soniya,
hujjatlangan standart). Ya’ni «keyin koʻraman» **xavfli** odat.

**Tekshirish usuli:** M34-010, LIM-164.

**Qoʻshimcha (ixtiyoriy):** roʻyxatda notanish seans **boʻlsa**, uni
**oʻzingiz** tugating (bu **T2**, men bajarmayman) — va faqat **oʻsha
bittasini**, «barchasini tugatish» emas (u **T3**).

---

### 3-mashq (ilgʻor) · Vidjet tasdiqlashini **ajratish**

**Maqsad:** M34-027 dagi chalkashlikka tushmaslik — ishlab chiquvchilar
uchun eng qimmat mashq.

**Qadamlar (kod yozmasdan, faqat tahlil)**
1. Quyidagi jadvalni toʻldiring:

   | Savol | Javobingiz |
   |---|---|
   | Sayt `id_token` oldi — qaysi usul? | |
   | Sayt `hash` va `auth_date` oldi — qaysi usul? | |
   | `id_token` ni **nima** bilan tekshirasiz? | |
   | `hash` ni **nima** bilan tekshirasiz? | |
   | HMAC kaliti **nima**? | |
   | Tasdiqlash **qayerda** bajariladi? | |

2. Internetdan «Telegram login widget verify hash» qidiring va topilgan
   qoʻllanma **qaysi** usulni koʻrsatayotganini aniqlang.
3. Shu qoʻllanma **qaysi yilga** tegishli? Unda `client_id` yoki
   `data-auth-url` bor?
4. Xulosa yozing: topilgan qoʻllanma **bugungi** oqimga mos keladimi?

**Kutilgan natija**
- `id_token` → **OIDC**, tekshiruv **JWKS + `iss` + `aud` + `exp`**;
- `hash` → **legacy**, tekshiruv **HMAC-SHA-256**, kalit
  **`SHA256(bot_token)`**;
- tasdiqlash **har doim serverda**;
- 2-qadamdagi koʻp qoʻllanma **legacy** usulni koʻrsatadi — chunki
  Telegramning oʻz havolasi ham **uzilgan** (M34-027).

**Tekshirish usuli:** M34-024, M34-025, M34-026, M34-027.

> **Token yozmang.** Tahlil qogʻozda bajariladi; `<BOT_TOKEN>`
> oʻrinbosari ishlatiladi (§14.2).

---

### 4-mashq (ilgʻor) · Fishing naqshini **tanib olish**

**Maqsad:** M34-033 ni ishlatish koʻnikmasi. **Hech narsa yasalmaydi** —
faqat **tahlil** (H6).

**Qadamlar**
1. Quyidagi besh holatni oʻqing va har biri uchun **qaysi himoya
   ishlaydi** degan savolga javob yozing (kartaga havola bilan):

   | № | Holat |
   |---|---|
   | 1 | «Qoʻllab-quvvatlash xizmati» yozib, akkauntni tiklash uchun **kodni soʻraydi** |
   | 2 | Kanal «mukofot» beradi va **QR kodni skanerlashni** soʻraydi |
   | 3 | Chatdagi havola «Telegram bilan avtomatik kiring» deydi |
   | 4 | Sayt «Telegram bilan kirish» tugmasini qoʻygan, lekin **serverda tekshirmaydi** |
   | 5 | Notanish shahardan kirish xabari keldi, siz uni **bir hafta** keyin oʻqidingiz |

2. Har holat uchun **bitta** amaliy javob yozing (nima qilish kerak).
3. 1-holat uchun qoʻshimcha savol: agar kodni **forward** qilsangiz nima
   boʻladi? Agar **qoʻlda koʻchirib** yozsangiz-chi? Farqi nimada?

**Kutilgan natija**
1 → M34-005 (forward bekor boʻladi, **qoʻlda koʻchirilgani yoʻq**) ·
2 → M34-014 (QR **sizning** seansingiz bilan begona qurilmani kiritadi) ·
3 → M34-030 (mijoz **ilova ichidan** kelgan deep link ni qabul qilmaydi) ·
4 → M34-025/M34-026 (tasdiqlash **serverda** shart) ·
5 → M34-010 (**7 kun** — seans allaqachon oʻzi tasdiqlangan).

**Tekshirish usuli:** M34-033 jadvali.

> **Soxta xabar yoki sahifa yasamang.** Mashq **tanib olish** uchun;
> hujum materiali yaratish bu loyihada **taqiqlangan** (H6).

---

### Nima qilinmaydi (va nega)

| Amal | Nega mashq emas |
|---|---|
| Kod, parol yoki tiklash e-pochtasini koʻrsatish | **H1** — sir |
| QR kodni skanerlash yoki koʻrsatish | **T2** + seans yaratadi |
| Passkey yaratish | **T2**, qurilma kaliti bilan ishlaydi |
| Barcha seanslarni tugatish | **T3** — men bajarmayman |
| Parolni almashtirish yoki reset qilish | **T3** |
| Vidjetni haqiqiy saytda sinash | token kerak (§14.2) |
| Gateway hisobi ochish | **pul** (H13) va shartnoma |
| Soxta login sahifasi yasash | **H6** — hujum materiali |


### [quiz.md]

## M34 — Nazorat savollari (quiz)

12 savol · javob kaliti va qisqa izoh oxirida.

---

**1.** Kirish kodini Telegram chatiga **forward** qilsangiz nima boʻladi?
a) hech narsa · b) **server kodni avtomatik bekor qiladi** ·
c) akkaunt bloklanadi · d) kod ikki marta ishlaydi

**2.** Kod yetkazishning nechta kanali hujjatlangan?
a) 3 · b) 5 · c) **10** · d) cheklanmagan

**3.** Kirish kodi necha raqamdan iborat?
a) faqat 5 · b) faqat 6 · c) **5 dan 7 gacha** · d) 4 dan 8 gacha

**4.** Tasdiqlanmagan yangi seans qancha vaqtdan keyin **oʻzi**
tasdiqlanadi (hujjatlangan standart)?
a) 24 soat · b) 48 soat · c) **7 kun** · d) oʻzi tasdiqlanmaydi

**5.** `future_auth_token` nima imkon beradi?
a) parolni tiklash · b) **chiqib ketgan qurilmadan kodsiz qayta kirish** ·
c) QR kod yasash · d) seansni uzaytirish

**6.** 2SV da parol serverga yuboriladimi?
a) ha, shifrlangan holda · b) **yoʻq — SRP 6a da `g_a` va `M1` yuboriladi** ·
c) faqat birinchi marta · d) hujjat aytmaydi

**7.** SRP da PBKDF2 necha iteratsiya ishlatadi?
a) 1 000 · b) 10 000 · c) **100 000** · d) 1 000 000

**8.** Passkey bilan kirganda 2SV paroli soʻraladimi?
a) yoʻq, passkey uni almashtiradi ·
b) **ha — «they will still have to enter it»** ·
c) faqat birinchi kirishda · d) hujjat aytmaydi

**9.** Passkey uchun RP ID qanday?
a) har ilova oʻzi tanlaydi · b) **majburan `telegram.org`** ·
c) `t.me` · d) belgilanmagan

**10.** QR login tokeni qancha yashaydi?
a) 10 soniya · b) **~30 soniya** · c) 5 daqiqa · d) muddatsiz

**11.** Eski (legacy) login vidjetida `hash` qanday tekshiriladi?
a) RSA imzo bilan · b) JWKS bilan ·
c) **HMAC-SHA-256, kalit `SHA256(bot_token)`** · d) oddiy solishtirish bilan

**12.** Gateway API da bitta tasdiqlash kodi qancha turadi?
a) bepul · b) **$0.01** · c) $0.10 · d) narx berilmagan

---

### Javob kaliti

| № | Javob | Izoh | Karta |
|---|---|---|---|
| 1 | **b** | «will automatically invalidate login codes if they are sent … by forwarding». **Lekin qoʻlda koʻchirilgan kod bekor boʻlmaydi** — shuning uchun qoida: hech qanday shaklda aytmaslik | M34-005 |
| 2 | **c** | `sentCodeTypeApp` dan `sentCodeTypeFirebaseSms` gacha; tanlovni **server** qiladi | M34-003 |
| 3 | **c** | «a sequence of 5 to 7 decimal digits»; xizmat akkaunti 777000 | M34-005 |
| 4 | **c** | `authorization_autoconfirm_period` standarti 604 800 soniya — «keyin koʻraman» xavfli odat | M34-010 |
| 5 | **b** | 20 tagacha token saqlanadi; 2SV **bu yoʻlni ham yopadi** | M34-008 |
| 6 | **b** | Protokol parolni yubormaydi. **Qayd:** sahifa «hech qachon yuborilmaydi» jumlasini oʻzi yozmaydi — bu xulosa | M34-015 |
| 7 | **c** | HMAC-SHA512 bilan 100 000 iteratsiya; tub son 2048-bit | M34-016 |
| 8 | **b** | Passkey 2SV ni **almashtirmaydi**; `SESSION_PASSWORD_NEEDED` qaytishi mumkin | M34-021 |
| 9 | **b** | Server boshqa RP ID bilan passkey yaratishni **taqiqlaydi** — fishingga chidamliligi shundan | M34-022 |
| 10 | **b** | «usually 30 seconds»; muddati tugasa QR **avtomatik** yangilanadi | M34-013 |
| 11 | **c** | Maydonlar **alifbo tartibida**, `\n` bilan ajratiladi. Yangi (OIDC) usul esa **JWKS + iss + aud + exp** — ikkisini aralashtirish tasdiqlashni buzadi | M34-026, M34-027 |
| 12 | **b** | «$0.01 per verification code», SMS dan «up to 50x cheaper»; oʻz raqamingizga **bepul** | M34-031 |

**Eslatma:** 4 va 9-savoldagi qiymatlar (`authorization_autoconfirm_period`,
`settings_display_passkeys`, `passkeys_account_passkeys_max`) —
`api/config` dagi **standart** qiymatlar, **jonli** emas (VR-046).
8-savolda `SESSION_PASSWORD_NEEDED` xatosi nazarda tutilgan.


### [references.md]

## M34 — Rasmiy manbalar (References)

> Hammasi Tier A (Telegramning oʻz hujjatlari va rasmiy vidjet sahifalari).
> Registrda: `ASSETS/sources.csv`.
>
> **H1 qaydi:** login kodi, 2SV paroli, tiklash e-pochtasi, passkey PIN i,
> bot/API tokeni **soʻralmadi, koʻrilmadi, yozilmadi**. Hech qanday hisobga
> **kirilmadi**, QR **skanerlanmadi**, vidjet **oʻrnatilmadi**, Gateway
> hisobi **ochilmadi**.
> **H6 qaydi:** fishing qismi **himoyaviy**; hujum usuli yozilmadi.

### VR-056 qoidasi qoʻllanildi (oldindan tekshiruv)

Kartalar yozilishidan **oldin** registr tekshirildi va **besh** manba
allaqachon M34 ni koʻrsatib turgani aniqlandi:

| Manba | Kim yozgan | Nima uchun |
|---|---|---|
| SRC-012 (`api/end-to-end`) | M02 | E2E (bu modulda **ishlatilmadi**) |
| **SRC-013** (`api/srp`) | M02 | 2SV — **shu modulda birinchi marta mazmun bilan ishlatildi** |
| **SRC-014** (`api/passkeys`) | M02 | passkeylar — **shu modulda birinchi marta** |
| **SRC-054** (`gateway`) | M21 | Gateway API |
| **SRC-059** (`api/auth`) | M24, M01 | kirish oqimi |

**Natija:** yangi SRC soni **beshta** (toʻqqizta emas) — chunki toʻrttasi
qayta ishlatildi. Agar bu tekshiruv qilinmaganida, SRC-013/014/054/059
**takroriy** yozilishi mumkin edi (VR-056 ning aynan oldini olmoqchi
boʻlgan xatosi).

**Muhim kuzatuv:** M02 ning `features.md` fayli SRC-013 va SRC-014 ni
**hech bir joyda keltirmagan** — ya’ni manbalar registrga olingan, lekin
**mazmuni yozilmagan** edi. SRP matematikasi va passkey protokoli
shu modulda **birinchi marta** yoziladi. M02 bilan takrorlanish **yoʻq**:
M02 «qayerda yoqiladi», M34 «ichida nima boʻladi».

### Yangi manbalar

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-099 | https://core.telegram.org/api/qr-login | QR login oqimining **yetti qadami** · `exportLoginToken` / `acceptLoginToken` / `importLoginToken` · `updateLoginToken` · `loginTokenMigrateTo` · **30 soniyalik** token · `tg://login?token=` va base64url · uch xato | Oʻqildi 2026-11-27 (HTTP 200, «Login via QR code»). **5 074** belgi — **toʻliq** soʻzma-soʻz |
| SRC-100 | https://core.telegram.org/api/url-authorization | **«Seamless Telegram Login»** — endi **OIDC** ustida · `requestUrlAuth` / `acceptUrlAuth` / `declineUrlAuth` / `checkUrlAuthMatchCode` · **majburan koʻrsatiladigan** maydonlar · **«Unverified App»** · `request_write_access` / `request_phone_number` · **`match_codes`** emoji tasdiqi · `autologin_domains` va `url_auth_domains` qoidalari · **10 000** soniya va **60** soniya · «**outside the app**» qoidasi | Oʻqildi 2026-11-27 (HTTP 200, «Seamless Telegram Login»). **17 303** belgi — toʻliq |
| SRC-101 | https://core.telegram.org/widgets/login | **Yangi** vidjet (OIDC): `Telegram.Login.init/open/auth` · `client_id`, `scope`, **`nonce`** («to prevent replay attacks») · OIDC nuqtalari va **JWKS** · doiralar (`openid`/`profile`/`phone`/`telegram:bot_access`) · imzo algoritmlari (**RS256** standart) · **serverda** tasdiqlash qadamlari · **Client Secret** · `expires_in: 3600` · COOP ogohlantirishi | Oʻqildi 2026-11-27 (HTTP 200, «Log In With Telegram»). **14 259** belgi — toʻliq |
| SRC-102 | https://core.telegram.org/widgets/login-legacy | **Arxiv** vidjet: qaytadigan maydonlar · **HMAC-SHA-256** tasdiqlash algoritmi, kalit **`SHA256(bot_token)`** · maydonlar **alifbo tartibida**, `\n` ajratgich · `auth_date` tekshiruvi (**oyna berilmagan**) · `/setdomain` | Oʻqildi 2026-11-27 (HTTP 200, «Telegram Login Widget»). **4 532** belgi — toʻliq. Sahifa oʻzi haqida: «The legacy iframe-based JavaScript widget documentation is **archived**» |
| SRC-103 | https://core.telegram.org/gateway/api | Gateway API: baza URL va Bearer avtorizatsiya · toʻrt metod · **holatlar** roʻyxati · `code_length` **4–8** · `ttl` **30–3600** · callback **10** martagacha qayta urinish · **HMAC-SHA-256** callback imzosi (`SHA256(api_token)`) · `request_cost` / `is_refunded` / `remaining_balance` · **`payload` ziddiyati** | Oʻqildi 2026-11-27 (HTTP 200, «Telegram Gateway API»). **14 432** belgi — toʻliq. **URL havoladan** olindi (`core.telegram.org/gateway` sahifasidan, VR-044) |

### Qayta ishlatilgan manbalar

| ID | M34 da nima uchun |
|---|---|
| **SRC-059** (`api/auth`) | Oqimning asosi: `auth_key_id` · uch qadam · **oʻn** kod kanali · SMS cheklovi va `#enableSMS` · **forward qilingan kod bekor qilinishi** va `invalidateSignInCodes` · **5–7** raqam · 777000 · `authorizationSignUpRequired` · `SESSION_PASSWORD_NEEDED` · **`future_auth_token`** va **20** tokenlik chegara · login e-pochtasi va `resetLoginEmail` · `SETUP_LOGIN_EMAIL_NOSKIP` · seans tasdiqlash va **avtotasdiq** · test raqamlari **`99966XYYYY`** · kunlik **FLOOD** · `FROZEN_METHOD_INVALID`. **33 836** belgi — toʻliq soʻzma-soʻz |
| **SRC-013** (`api/srp`) | **SRP 6a** · yagona KDF nomi · **100 000** iteratsiya · **2048-bit** safe prime · `g ∈ {2..7}` · **32** tasodifiy bayt · hash funksiyalari va RFC 2945 dan farqi · **mijozning majburiy tekshiruvlari** va `g` shartlari jadvali · tiklash metodlari · **24 soatlik** ikki taymer va **7 kunlik** reset · `PASSWORD_MISSING` / `PASSWORD_HASH_INVALID` / `EMAIL_UNCONFIRMED_X`. **16 012** belgi — toʻliq |
| **SRC-014** (`api/passkeys`) | **WebAuthn** · privat kalit **qurilmada (TEE)**, ochiq kalit serverda · roʻyxatga olish va kirish oqimlari · `user_handle` **`"%d:%lld"`** · `getPasskeys` / `deletePasskey` · **2SV ni almashtirmasligi** · **RP ID majburan `telegram.org`** · `SETUP_PASSKEY` · `PASSKEY_CREDENTIAL_NOT_FOUND`. **17 859** belgi — toʻliq |
| **SRC-054** (`gateway`) | Gateway nima uchun · **rozilik** sharti va E.164 · **$0.01** va **50x** · oʻz raqamiga bepul · «Telegram **does not disclose** user phone numbers» · «advance-paid credits … **cannot be transferred or withdrawn**» |
| **SRC-087** (`api/config`) | Standart qiymatlar: `authorization_autoconfirm_period` = **604800** · `passkeys_account_passkeys_max` = **5** · `settings_display_passkeys` = **`false`** · `qr_login_camera` = `true` · `qr_login_code` = `"primary"` · `autologin_domains` (**9**) · `url_auth_domains` (**5**) · `freeze_*` kalitlari. **`authorization_ttl_days` standart obyektida YOʻQ** — u natija maydoni |

### Metodologiya: VR-053 qoidasi qoʻllanildi

Har sahifa uchun hajm va oʻqilgan qism qayd etildi:

| Sahifa | Hajmi | Soʻzma-soʻz oʻqilgan |
|---|---|---|
| `api/auth` | 33 836 | **toʻliq** |
| `api/qr-login` | 5 074 | **toʻliq** |
| `api/srp` | 16 012 | **toʻliq** |
| `api/passkeys` | 17 859 | **toʻliq** |
| `api/url-authorization` | 17 303 | **toʻliq** |
| `widgets/login` | 14 259 | **toʻliq** |
| `widgets/login-legacy` | 4 532 | **toʻliq** |
| `gateway` + `gateway/api` | 8 425 + 14 432 | **toʻliq** |
| `api/config` | 100 474 | 0–79 910 (standartlar obyekti **toʻliq** shu ichida) |

`api/config` ning **79 910–100 474** oraligʻi **qisqartma** sifatida
qaytdi va undan **hech qanday qiymat olinmadi** (VR-053).

### Manba sifati: **hujjatdagi uzilgan havola** (M34-027)

`api/url-authorization` tasdiqlash uchun
**`/widgets/login#receiving-authorization-data`** ga havola qiladi, lekin
bugungi `/widgets/login` — **OIDC** hujjati va unda **bu boʻlim yoʻq**.
Algoritm **`/widgets/login-legacy`** da, u esa **arxiv** deb belgilangan.

**Loyihadagi yangi xato turi:** avval **soft-404** (sahifa yoʻq) va
**yoʻnaltirish tuzogʻi** (boshqa hujjat) koʻrilgan edi; bu esa **uchinchi**
tur — **sahifa bor, lekin ichidagi boʻlim koʻchib ketgan**. HTTP 200,
sarlavha toʻgʻri, yakuniy URL toʻgʻri — lekin **anchor** yechilmaydi.

**Yangi tekshiruv qadami:** havolada **anchor** boʻlsa, oʻsha **boʻlim
mavjudligi** ham tekshiriladi — HTTP va sarlavha yetarli emas.

### Tasdiqlangan (E2)
`auth_key_id` ga bogʻlanish va `401 UNAUTHORIZED` · uch qadamli oqim va
`phone_code_hash` · **oʻn** kod kanali va server tanlovi · Firebase
cheklovi va `#enableSMS` · **forward qilingan kodning bekor qilinishi**,
`invalidateSignInCodes`, **5–7** raqam, **777000** ·
`authorizationSignUpRequired` · `SESSION_PASSWORD_NEEDED` va
`PASSWORD_HASH_INVALID` · **`future_auth_token`**, **20** tokenlik chegara
va 2SV ning uni yopishi · login e-pochtasi oqimi, `SETUP_LOGIN_EMAIL` va
`NOSKIP`, `resetLoginEmail` · `updateNewAuthorization`, `unconfirmed`,
`changeAuthorizationSettings`, `resetAuthorization` va **604 800**
soniyalik avtotasdiq · test raqamlari **`99966XYYYY`**, uch Test DC,
kunlik **FLOOD** · QR oqimining **yetti** qadami, **30** soniyalik token,
base64url, uch xato, `qr_login_camera`/`qr_login_code` standartlari ·
**SRP 6a**, KDF nomi, **100 000** iteratsiya, **2048-bit** prime,
`g ∈ {2..7}`, **32** bayt, `g` shartlari jadvali, keshlash tavsiyasi ·
tiklash metodlari, **24 soatlik** ikki taymer, **7 kunlik** reset ·
**WebAuthn**, TEE, roʻyxatga olish va kirish oqimlari, `"%d:%lld"`,
**RP ID `telegram.org`** taqiqi, **2SV ni almashtirmasligi**,
`settings_display_passkeys` = **false**, **5** passkey · **OIDC** oqimi,
`nonce`, JWKS, doiralar, **RS256**, serverda tasdiqlash, Client Secret,
`expires_in: 3600`, COOP ogohlantirishi · legacy **HMAC-SHA-256**,
`SHA256(bot_token)`, alifbo tartibi va `\n` · `requestUrlAuth` oqimi,
**majburan koʻrsatiladigan** maydonlar, **«Unverified App»**,
`request_write_access`, `request_phone_number`, **tashqi brauzer** qoidasi,
**`match_codes`** va `match_codes_first`, `URL_EXPIRED` ·
**9** avtologin va **5** url_auth domeni, **10 000** soniya, **60** soniya ·
Gateway: **$0.01**, **50x**, `code_length` **4–8**, `ttl` **30–3600**,
callback **10** urinish va **HMAC-SHA-256** imzosi, holatlar, maxfiylik va
«advance-paid credits» qaydi.

### NOT VERIFIED — 16 band (mustaqil review dan keyin)

Toʻliq jadval **M34-035** kartasida. **Mustaqil review (VR-059) daftarni 18 dan 16 ga qisqartirdi** — ikki band nooʻrin edi (sababi oʻsha kartada). Xavfsizlik uchun eng muhim toʻrttasi:

| № | Nima | Nega muhim |
|---|---|---|
| 7 | `g`/`p` tekshiruvi **buzilsa** mijoz nima qiladi | soxta parametr hujumiga qarshi himoyaning **oxirgi qadami** yozilmagan |
| 8 | `g_a`, `g_b`, `A` uchun **server** tekshiruvlari | protokolning server tomoni **oshkor emas** |
| 10 | Passkey **challenge muddati** | replay oynasini belgilaydi |
| 11 | Passkey **replay** himoyasi | WebAuthn da markaziy mexanizm, sahifa tavsiflamaydi |

Ya’ni rasmiy hujjat **hujum yuzasining bir qismini yopmaydi**. Javob
**rasmiy mijoz kodida** (E3) boʻlishi mumkin — `tdesktop`, `Telegram-iOS`,
`tdlib` (SRP sahifasi `td/telegram/PasswordManager.cpp` ga **havola
qiladi**). Bu modulda kod **oʻqilmadi**; nomzodlar — **M41**, **M48**.

### E1 yoʻq — sabablari
| Sabab | Qoida |
|---|---|
| Kirish oqimini **bajarish** kod va parol talab qiladi | **H1** |
| QR skanerlash **yangi seans** yaratadi | **T2** |
| Passkey yaratish qurilma kaliti bilan ishlaydi | **T2** |
| Seansni tugatish / parol almashtirish | **T2 / T3** |
| Gateway hisobi **pul** talab qiladi | **H13** |
| Soxta login sahifasi yasash | **H6** — taqiqlangan |

**Kuzatuv mumkin boʻlgan yagona joy** — `Active sessions` roʻyxatini
**oʻqish** (T0) va 777000 chatini **oʻqish**; ikkisi ham mashq sifatida
yozildi (`practical_examples.md`), **skrinshotsiz** va **qurilma nomlarini
yozmasdan** (H7).

### Havoladan topilgan, lekin **oʻqilmagan**
`telegram.org/tos/gateway` (SRC-055, M21/M27 da) ·
`core.telegram.org/bots/telegram-login` · `bots/api#loginurl` ·
`api/links#oauth-links` · `gateway/verification-tutorial` ·
`telegram.org/verify` · `api/push-updates#oauth-request` ·
`api/web-events#oauth-request` · `api/bots/webapps` (→M43) ·
`api/account-deletion` (→M01/M39) ·
`github.com/TelegramMessenger/telegram-login-ios` va `-android` (E3 nomzodi) ·
`tdlib/td` ning `PasswordManager.cpp` (E3 nomzodi, SRP sahifasidan).



---

## 35_TELEGRAM_PASSPORT — M35 — TELEGRAM PASSPORT & IDENTITY · qoʻllanma

### [guide.md]

## M35 — TELEGRAM PASSPORT & IDENTITY · qoʻllanma

**Tekshirilgan:** hujjatlar 2026-11-27 · **Dalil:** E2
**Kartalar:** `features.md` (M35-001 … M35-026) · **Manbalar:** `references.md`

> **`[DOC-ONLY]` va H1.** Bu modulda hech qanday hujjat **yuklanmadi,
> koʻrsatilmadi yoki tavsiflanmadi**; Passport sozlamalari **ochilmadi**;
> verifikatsiya uchun **ariza berilmadi**. Fishing qismi **himoyaviy** (H6).

---

### Boshlangʻich — Passport nima (va nima emas)

**Bir qatorda:** Passport — hujjatlaringizni **bir marta** yuklab, keyin
**boshqa xizmatlarga** ulashish vositasi.

**Eng muhim tushunmovchilik:**

| Passport **nima** | Passport **nima emas** |
|---|---|
| Uchinchi tomon xizmatlariga hujjat ulashish | Telegram akkauntingizni tasdiqlash |
| «finance, ICOs, etc.» uchun **real-world ID** | «tasdiqlangan» belgi olish yoʻli |
| E2E shifrlangan **ombor** | Yosh yoki shaxsni Telegram tekshiradigan mexanizm |

**Verifikatsiya** (koʻk belgi) — **butunlay boshqa** narsa va u faqat
**kanal, bot va ommaviy guruhlar** uchun; foydalanuvchi akkauntlari
**verifikatsiya qilinmaydi** (M35-019).

#### Funksiya hali ishlaydimi?
§15 shu savolni alohida talab qiladi. Javob **ikki qismli** (M35-002):

1. **Hujjat jihatidan tirik:** sahifalar ochiladi, API indeksidan havola
   qilinadi, Bot API da turlari **bor**, eskirish belgisi **yoʻq**.
2. **Lekin «faol qoʻllab-quvvatlanadi» deb aytib boʻlmaydi:** sahifalarda
   **sana yoʻq**, changelog **yoʻq**, Bot API ning oxirgi toʻrt nashrida
   Passport **eslatilmaydi**.

«Deprecated» soʻzi faqat **bitta parametr** (`payload`) va **eski KDF**
uchun ishlatilgan — **funksiyaning oʻzi uchun emas**.

#### Uch fakt, ketma-ketlikda muhim
1. **Parol oʻchirilsa, ma’lumot yoʻqoladi.** «If the password is disabled,
   **all** Telegram Passport data is **lost**» (M35-010). «2SV ni
   vaqtincha oʻchiraman» degan amal — **qaytarilmaydi**.
2. **Berilgan hujjat qaytarib olinmaydi.** Xizmat ruxsatini bekor qilish
   **hujjatlanmagan**; ma’lumot **xizmatda** qoladi (M35-015).
3. **Oʻchirish faqat oʻz omboringizdan** va **tur boʻyicha** ishlaydi
   (M35-014).

---

### Oʻrta — oqim va shifrlash

#### Oqim (foydalanuvchi nuqtai nazaridan)
1. Saytda «Log in with Telegram» bosiladi;
2. xizmat **qaysi** hujjatlarni soʻrayotganini koʻrsatadi;
3. siz **xizmatning maxfiylik siyosatini** qabul qilasiz;
4. ilova ma’lumotni **oʻzida** deshifrlaydi;
5. yetishmagani boʻlsa — shu yerda **qoʻshasiz**;
6. xizmat tekshiradi va xato boʻlsa **qayta soʻraydi** (M35-003).

> **3-qadam eng muhimi:** ma’lumot **Telegramdan** emas,
> **sizdan xizmatga** boradi. Telegram faqat **shifrlangan ombor**.

#### Shifrlash — uch qatlam
| Sir | Nimani ochadi | Kim bilan shifrlangan |
|---|---|---|
| `passport_secret` | **butun** ombor | sizning **2SV parolingiz** |
| `data_secret` | bitta **hujjat** | `passport_secret` |
| `credentials_secret` | **xizmatga** yuborilgani | xizmatning **ochiq RSA kaliti** |

Shu uch qatlam sababli bitta hujjatni bitta xizmatga berish **butun
omborni ochmaydi** (M35-009).

**Parametrlar** (M35-011): PBKDF2-HMAC-SHA512 **100 000** iteratsiya ·
AES256-CBC · RSA **OAEP** · server tuzi **8** bayt, mijoz tuzi **32** bayt.
Ya’ni 2SV (M34-016) bilan **bir xil** iteratsiya soni.

**Nonce** — replay himoyasi: «never accept credentials with the **same
nonce twice**», va «The Telegram server **doesn’t have access** to this
nonce» (M35-012).

#### Telegram nimani koʻradi
«the Telegram server **does not have access** to the data and only
functions as a **storage** for encrypted data it **can’t decipher**»
(M35-013). Mijozlar **ochiq kodli**, ya’ni da’voni **koddan** tekshirish
mumkin — bu loyihada kod oʻqilmadi (M41/M48 nomzodlari).

#### Ishlab chiquvchilar uchun tuzoq
**Bir xil qiymat ikki API da ikki formatda** (M35-017):

| API | Format |
|---|---|
| MTProto | **xom ikkilik** («raw binary data, not hexits») |
| Bot API | **base64** |

Aralashtirish deshifrlashni **buzadi**. Va kredensiallar **JSON**, TL
emas.

**Fayl:** JPG, maksimal **10 MB** (M35-018).
**Toʻldirish:** **32–255** tasodifiy bayt, **birinchi bayt** uzunlikni
beradi (**oʻzini ham** hisobga olib).

---

### Ilgʻor — verifikatsiya, uchinchi tomon va cheklovlar

#### Verifikatsiya talablari
| Shart | Qiymat |
|---|---|
| Platforma | **7** dan kamida **2** tasida **tasdiqlangan** akkaunt |
| Bio havolasi | har birida Telegramga havola **shart** |
| Wikipedia | yetishmagan akkaunt oʻrniga **1** ta hisoblanadi |
| Matbuot | kamida **2** maqola havolasi |
| Murojaat | **`@VerifyBot`** |

Afzal: «well-known and long-standing» nashriyot, **inglizcha** maqola;
maqola **eslatishi** kerak, lekin havola **shart emas** (M35-020).

#### Verifikatsiya nima bermaydi
Uchta chegara — hujjatning oʻz soʻzlari (M35-021):
- «**not an endorsement**» — mazmunni kafolatlamaydi;
- «**doesn’t give any additional abilities**»;
- «**can’t change its name or short link**» — oʻzgartirish uchun avval
  `/unverify`.

> Ya’ni «tasdiqlangan» belgi **egalikni** bildiradi, **toʻgʻrilikni**
> emas. Tasdiqlangan kanal ham notoʻgʻri ma’lumot tarqatishi mumkin.

#### Uchinchi tomon verifikatsiyasi — aralashtirmaslik kerak
Alohida mexanizm: Telegram tomonidan **tasdiqlangan bot** ega boʻlgan
xizmat **boshqalarga** oʻz **ikonkasini** qoʻyishi mumkin (M35-022).

**Eng muhim farq:**

> «**Only Telegram** is able to assign the **official verification
> checkmark**» · «Third-party verifiers use **completely different
> icons**.»

Shartlar: unikal ikonka («simple and minimalist, in a **solid color**») ·
ariza `@VerifyBot` orqali · tayinlash «Bot Profile > Verify Accounts» ·
olib tashlash — **yana bosish** · Bot API orqali ham mumkin.
Verifikatorlar «**regular users** equally subject to Telegram’s Terms of
Service» va qoidabuzarlik **verifikator statusini yoʻqotishga** olib
keladi.

#### SCAM va FAKE yorliqlari — rasmiy hujjat yoʻq
Bu modulning eng muhim **manfiy natijasi** (M35-023). **Besh** rasmiy
sahifa soʻzma-soʻz oʻqildi (FAQ ning **133 187** belgisi toʻliq) va
**oʻnta** atama qidirildi — yorliqlarning **ta’rifi topilmadi**: kim
qoʻyadi, qanday koʻrinadi, qanday bahslashiladi.

**Nima bor:** firibgarni xabar qilish yoʻli (`@NoToScam`) · kontaktni
tasdiqlash panelidagi **koʻrsatkichlar** («official account»,
«third-party verification», «regular user») · va **cheklov** mexanizmlari
(«limited», «frozen» — M24).

> Shuning uchun bu loyiha SCAM/FAKE yorliqlari haqida **da’vo qilmaydi**.

#### Yosh va shaxs tekshiruvi — topilmadi
**14** atama qidirildi (`age`, `18+`, `KYC`, `identity verification` va
boshqalar) — Telegram **oʻz** foydalanuvchilarining yoshini yoki shaxsini
tekshiradigan mexanizm **topilmadi** (M35-024). Passport esa **boshqa**
xizmatlar uchun vosita, Gateway — **telefon raqamini** tasdiqlash.

#### Qarzlar (7 band)
Toʻliq daftar M35-026 da. Eng muhimlari: **ruxsatni bekor qilish** ·
**SCAM/FAKE yorliqlari** · **yosh tekshiruvi** · funksiyaning **faol
qoʻllab-quvvatlanishi**. Hammasi **qidirilgan atamalar** bilan birga
yozilgan — ya’ni «qarab topilmadi», «e’tibor berilmadi» emas (VR-059).


### [features.md]

## M35 — TELEGRAM PASSPORT & IDENTITY · funksiya kartalari

**Sana:** 2026-11-27 · **Dalil:** E2 (rasmiy API hujjatlari va rasmiy qoʻllanma sahifalari)
**Yangi manbalar:** SRC-104, SRC-105, SRC-106, SRC-107 · **Qayta ishlatilgan:** SRC-097, SRC-004, SRC-058, SRC-015
**Limitlar:** LIM-177 … LIM-189 (LIM-188 va LIM-189 mustaqil review dan keyin qoʻshildi)

> ## `[DOC-ONLY]` va H1 — bu modulda nima **qilinmadi**
> **Hech qanday shaxsni tasdiqlovchi hujjat yuklanmadi, koʻrsatilmadi,
> skrinshotga olinmadi va tavsiflanmadi.** Passport sozlamalari
> **ochilmadi**, hujjat turlari **toʻldirilmadi**, verifikatsiya uchun
> **ariza berilmadi**, `@VerifyBot` ga **yozilmadi**. 2SV paroli va Passport
> siri **soʻralmadi va koʻrilmadi**. Hammasi **hujjat** asosida.
>
> ## H6 — fishing qismi himoyaviy
> M35-025 **tanib olish** uchun; hujum usuli yoki soxta soʻrov namunasi
> **yozilmaydi**.
>
> ## Doira: M35 va qoʻshni modullar
>
> | Mavzu | Uy moduli |
> |---|---|
> | E2E ning umumiy qamrovi (Passport ham ichida) | **M02-023** |
> | Telegramning uchta API si, Passport ning oʻrni | **M21-013** |
> | 2SV paroli — sozlama sifatida | **M02-015** · protokol **M34-015** |
> | «Frozen» akkaunt va shikoyat | **M24-008** |
> | Umumiy tahdid modeli, firibgarlik naqshlari | **M45** |
> | Ishonch signallari (verifikatsiya) ijtimoiy tomoni | **M38** |
> | **Passport: nima, shifrlash, hujjat turlari, oqim** | **M35** |
> | **Verifikatsiya va uchinchi tomon verifikatsiyasi** | **M35** |
> | **Bot API `PassportData`** | **M35** |
> | Mini App / sayt kirishi (OIDC, vidjet) | **M34** |

---

### A. Telegram Passport

#### M35-001 · Passport nima va kimga
«**Telegram Passport** is a unified authorization method for services that
require **personal identification**.» [E2|SRC-104]

> «Users can upload their documents **once**, then instantly share their
> data with services that require **real-world ID** (finance, ICOs, etc.)»

Va asosiy da’vo: «Telegram **doesn’t have access** to the users’ personal
information thanks to **end-to-end encryption**.» [E2|SRC-104]

**Kim uchun yozilgan:** sahifa **xizmatlar** (botlar) va **mijoz ilovalari**
uchun; u «describes the **request flow** that client apps must used to send
the requested data to the service» deydi (hujjatning oʻz imlo xatosi
bilan). [E2|SRC-104]

**Rasmiy manbalar:** SRC-104 · **Bogʻliq:** M02-023, M21-013

---

#### M35-002 · **Funksiya hali amaldami?** — kuzatiladigan signallar
§15 bu modul uchun alohida talab qoʻyadi: «**verify whether the feature is
still active and where**». Quyida **faqat kuzatilgan** signallar; xulosa
pastda va u **ehtiyotkor**.

| Signal | Natija (2026-11-27) |
|---|---|
| `api/passport` sahifasi ochiladimi | **Ha** — HTTP 200, «Telegram passport», 28 813 belgi [E2\|SRC-104] |
| `passport/encryption` sahifasi | **Ha** — HTTP 200, 30 430 belgi [E2\|SRC-105] |
| `core.telegram.org/api` indeksida bormi | **Ha** — «**Other articles**» sarlavhasi ostida [E2\|SRC-104] |
| Bot API da `PassportData` bormi | **Ha** — boʻlim va **beshta** tur + **toʻqqizta** xato turi [E2\|SRC-097] |
| «deprecated / archived / discontinued» yozuvi | **Yoʻq** — **funksiya** uchun topilmadi |
| Sahifalarda **sana** yoki changelog | **Yoʻq** — hech biri yoʻq |
| Bot API ning oxirgi toʻrt yangiligi (10.2–**10.5**, 2026-11-22) Passport ni eslatadimi | **Yoʻq** |

**«Deprecated» soʻzi qayerda uchraydi — va u funksiyaga tegishli emas:** [E2|SRC-104, SRC-105]
- `payload` **parametri**: «**Deprecated** parameter from Telegram Passport
  **1.0** that had the same function of the `nonce` parameter»;
- `securePasswordKdfAlgoSHA512`: «This mode can only be found in hashes
  generated by **legacy clients**».

Ya’ni eskirgan — **parametr** va **eski KDF**, **funksiyaning oʻzi emas**.

**Qidirilgan atamalar (VR-059 qoidasi):** `deprecated` · `legacy` ·
`archived` · `no longer` · `discontinued` · `obsolete` · `removed` ·
`sunset` · `end of life` · `last updated` · `changelog` · `layer`.

> **Xulosa — ehtiyotkor va ikki qismli:**
> 1. **Hujjat jihatidan funksiya tirik:** sahifalar ochiladi, indeksdan
>    havola qilinadi, Bot API da turlari **bor** va hech qanday eskirish
>    belgisi **yoʻq**.
> 2. **Lekin «faol qoʻllab-quvvatlanadi» deb aytib boʻlmaydi:** sahifalarda
>    **sana yoʻq**, changelog **yoʻq**, va Bot API ning oxirgi toʻrt
>    nashrida Passport **eslatilmaydi**. [NOT VERIFIED·E5]
>
> **Qayerda ishlaydi:** hujjat **mijoz ilovalari** va **xizmatlar** uchun
> yozilgan; interfeysda qaysi platformada qanday koʻrinishi **kuzatilmadi**
> (E1 yoʻq — `[DOC-ONLY]`). Mashq sifatida foydalanuvchiga qoldirildi.

**Rasmiy manbalar:** SRC-104, SRC-105, SRC-097 · **Bogʻliq:** M21

---

#### M35-003 · Oqim — **sakkiz** qadam (xizmat nuqtai nazaridan)
Sahifada **ikki** roʻyxat bor: **xizmat** nuqtai nazaridan **sakkiz**
qadam va **foydalanuvchi** nuqtai nazaridan **olti** qadam. Quyida
**xizmat** roʻyxati — chunki modulning doirasi xizmatning soʻrov
oqimi: [E2|SRC-104]

| № | Qadam (hujjat soʻzlari) |
|---|---|
| 1 | «A user presses “**Log in with Telegram**” on your website or in your app» |
| 2 | «You **request** the data you need» |
| 3 | «The user accepts your **privacy policy** and agrees to share their data» |
| 4 | Ilova ma’lumotni **E2E omboridan** yuklab oladi va **deshifrlaydi** |
| 5 | Yetishmagan ma’lumot boʻlsa: «the user can **add it** to their Telegram Passport at this point» |
| **6** | «The user’s app **encrypts** the data with **your public key** and **sends it to you**» |
| 7 | «You **decrypt** the data, check it for errors and **re-request** any missing or invalid information» |
| **8** | «You **sign the user up** for your service. Tada!» |

> **Tuzatildi (VR-061).** Avval bu jadval **olti** qatorli edi va
> **ikki** qadam tushib qolgan edi — ular aynan **6** va **8**. Bu
> jiddiy, chunki **6-qadam** quyidagi «muhim nozik joy» argumentining
> **asosi**: ma’lumotni **ilova shifrlaydi** va **xizmatga yuboradi**.
> Ya’ni argument oʻzining eng kuchli dalilidan ayrilgan edi.

**Muhim nozik joy:** **3-qadam** — foydalanuvchi **xizmatning** maxfiylik
siyosatini qabul qiladi. Ya’ni ma’lumot **Telegramdan** emas,
**foydalanuvchidan xizmatga** boradi; Telegram faqat **shifrlangan
ombor**. [E2|SRC-104]

**Rasmiy manbalar:** SRC-104

---

#### M35-004 · `tg://passport` havolasi va parametrlari
`tg://passport?bot_id=<bot_user_id>&scope=<scope>&public_key=<public_key>&nonce=<nonce>`
(`tg://resolve?domain=telegrampassport&...` shakli ham bor). [E2|SRC-104]

| Parametr | Majburiy | Izoh |
|---|---|---|
| `domain` | faqat `resolve` shaklida | «Always `telegrampassport`» |
| `bot_id` | **ha** | xizmat botining ID si |
| `scope` | **ha** | qanday ma’lumot soʻralishi (M35-005) |
| `public_key` | **ha** | xizmatning **ochiq** kaliti |
| `nonce` | **ha** | takrorlanishga qarshi (M35-012) |
| `callback_url` | ixtiyoriy | «Supported by **some** Telegram clients» |
| `payload` | ixtiyoriy | **Deprecated** — Passport **1.0** dan qolgan; «Services that still use a **legacy** version of the SDK may provide this parameter **instead of** the `nonce`» |

**Rasmiy manbalar:** SRC-104 · **Bogʻliq:** M34 (deep link qoidalari)

---

#### M35-005 · `scope` — nima soʻralayotgani
Scope ikki maydonli: **`d`** (elementlar massivi) va **`v`** — «Scope
version, must be **_1_**». [E2|SRC-104 · LIM-183]

Qat’iy qoida: «each type may be used **only once** in the entire array». [E2|SRC-104]

**Element kodlari:** [E2|SRC-104]

| Kod | Nima | Kod | Nima |
|---|---|---|---|
| `pd` | personal_details | `ra` | rental_agreement |
| `pp` | passport | `pr` | passport_registration |
| `dl` | driver_license | `tr` | temporary_registration |
| `ic` | identity_card | `pn` | phone_number |
| `ip` | internal_passport | `em` | email |
| `ad` | address | `idd` | id_document (**bittasi**: pp/dl/ic) |
| `ub` | utility_bill | `add` | address_document (**bittasi**: ub/bs/ra) |
| `bs` | bank_statement | | |

**«OneOfSeveral»:** guruh «must contain **either** several of “pp”, “dl”,
“ic”, “ip” **or** several of “ub”, “bs”, “ra”, “pr”, “tr”» — ya’ni
«shulardan **bittasi**» tanlovi. [E2|SRC-104]

**Qoʻshimcha flaglar:** [E2|SRC-104]

| Flag | Nima soʻraladi | Qaysi turlarda |
|---|---|---|
| `s` | **selfi** | pp, dl, ic, ip |
| `t` | **tarjima** | pp, dl, ic, ip, ub, bs, ra, pr, tr |
| `n` | ism/familiya **foydalanuvchi davlati tilida** | faqat `pd` |

**Limitlar:** LIM-183 · **Rasmiy manbalar:** SRC-104

---

#### M35-006 · **Oʻn uch** hujjat turi va ularning maydonlari
MTProto da `secureValueType*` konstruktorlari — **13 ta**: [E2|SRC-104 · LIM-184]

`PersonalDetails` · `Passport` · `DriverLicense` · `IdentityCard` ·
`InternalPassport` · `Address` · `UtilityBill` · `BankStatement` ·
`RentalAgreement` · `PassportRegistration` · `TemporaryRegistration` ·
`Phone` · `Email`

**Har turda nima boʻlishi mumkin (hujjat jadvali):** [E2|SRC-104]

| Tur | Ruxsat etilgan maydonlar |
|---|---|
| Email, Phone | `plain_data` |
| PersonalDetails | `data` |
| Address | `data` |
| Passport, InternalPassport | `data`, `front_side`, **`selfie`**, `translation` |
| DriverLicense, IdentityCard | `data`, `front_side`, **`reverse_side`**, `selfie`, `translation` |
| UtilityBill, BankStatement, RentalAgreement, PassportRegistration, TemporaryRegistration | `files`, `translation` |

**JSON obyektlari `data` ichida:** `PersonalDetails` ·
`IdDocumentData` (passport, DL, IC, internal passport) ·
`ResidentialAddress` (address). Ularning maydonlari **Passport Manual**
da — bu modulda **oʻqilmadi**. [E2|SRC-104]

> **H1 qoʻllanildi:** bu karta **hujjat turlarini** sanaydi, lekin hech
> qanday **haqiqiy** hujjat mazmuni, raqami yoki tasviri bu loyihada
> **koʻrilmadi va yozilmadi**.

**Limitlar:** LIM-184 · **Rasmiy manbalar:** SRC-104

---

#### M35-007 · Metodlar va bot tomoni
| Maqsad | Metod |
|---|---|
| Formani olish | `account.getAuthorizationForm` → `account.authorizationForm` (`required_types`, `values`, `errors`, `users`, **`privacy_policy_url`**) |
| Tasdiqlash | `account.acceptAuthorization` (`value_hashes` + `credentials`) |
| Xatolarni qaytarish | `users.setSecureValueErrors` |

[E2|SRC-104]

**Bot tomoni:** foydalanuvchi «confirms your request by pressing the
“**Authorize**” button» → bot `updateNewMessage` → `messageService` →
**`messageActionSecureValuesSentMe`** oladi. [E2|SRC-104]

**Oxirgi qadam:** «Finally, the client opens the **callback URL** (if
present).» [E2|SRC-104]

**Rasmiy manbalar:** SRC-104

---

#### M35-008 · Xatolar va **qayta yuborish blokirovkasi**
`secureValueError*` konstruktorlari — **toʻqqizta**: `ErrorData` ·
`ErrorFrontSide` · `ErrorReverseSide` · `ErrorSelfie` · `ErrorFile` ·
`ErrorFiles` · `ErrorTranslationFile` · `ErrorTranslationFiles` ·
umumiy `secureValueError`. [E2|SRC-104]

**Eng muhim qoida:** «The user will **not be able to resend** the data,
**until all errors are fixed**.» [E2|SRC-104]

**Amaliy ma’nosi:** xizmat xatoni **aniq** belgilashi shart — aks holda
foydalanuvchi **qulflanib qoladi**: qayta yuborolmaydi va qaysi hujjat
muammoli ekanini bilmaydi.

**Bot API tomonidagi ekvivalenti:** `setPassportDataErrors` — «Informs a
user that some of the Telegram Passport elements they provided contain
errors»; foydalanuvchi «will not be able to **re-submit** their Passport
to you until the errors are fixed». [E2|SRC-097]

**Rasmiy manbalar:** SRC-104, SRC-097

---

### B. Shifrlash dizayni

#### M35-009 · **Uch qatlamli** sir
Passport shifrlashi uchta alohida «sir» ustiga qurilgan: [E2|SRC-105]

| Sir | Nimani ochadi | Kim bilan shifrlangan |
|---|---|---|
| **`passport_secret`** | foydalanuvchining **butun** Passport ombori | foydalanuvchining **2SV paroli** bilan; bulutda **shifrlangan** holda saqlanadi |
| **`data_secret`** | bitta **element** (hujjat) ma’lumoti | `passport_secret` bilan |
| **`credentials_secret`** | **xizmatga** yuborilgan kredensiallar | xizmatning **ochiq RSA kaliti** bilan |

**Har uchta sir bir xil shakl:** «**32-byte** number with the modulo 255
sum of bytes equal to **239**». [E2|SRC-105 · LIM-179]

**Nega uch qatlam kerak:** foydalanuvchi **bitta** hujjatni **bitta**
xizmatga berganda butun ombor ochilmaydi — xizmat faqat
`credentials_secret` ni oladi, u esa faqat **soʻralgan** elementlarning
`data_secret` larini qamraydi.

**Limitlar:** LIM-179 · **Rasmiy manbalar:** SRC-105 · **Bogʻliq:** M34-015

---

#### M35-010 · **Parol oʻchirilsa — ma’lumot yoʻqoladi**
Bu — modulning eng muhim **foydalanuvchi uchun** fakti va u hujjatda
bitta jumla bilan berilgan: [E2|SRC-105]

> **Atribusiya tuzatildi (mustaqil review, VR-061).** Bu jumla avval
> **SRC-104** ga nisbat berilgan edi. Aslida u **faqat SRC-105** da
> (`passport/encryption`, «Passport Secret Encryption» boʻlimi) va
> `api/passport` da **bir marta ham** uchramaydi. Modulning **eng muhim**
> jumlasi uchun notoʻgʻri sahifa koʻrsatilgan edi — oʻquvchi `api/passport`
> ni ochib **topa olmas** edi.

> «**If the password is disabled, all Telegram Passport data is lost.**»

**Nega shunday:** `passport_secret` foydalanuvchining **2SV paroli** bilan
shifrlangan (M35-009). Parol oʻchirilsa, sirni ochadigan narsa **qolmaydi**
— Telegram serverida esa **deshifrlash imkoni yoʻq** (M35-013). [E2|SRC-105]

> **Amaliy ogohlantirish:** «2SV ni oʻchiraman, keyin qayta yoqaman»
> degan amal Passport ma’lumotini **qaytarib boʻlmaydigan** tarzda
> yoʻqotadi. Bu M02-015 (2SV sozlamasi) kartasida **koʻrinmaydi** —
> shuning uchun bu yerda alohida ogohlantirish sifatida yozildi.

**Oʻrnatish sharti:** mijoz Passport ni sozlash uchun foydalanuvchining
**2SV parolini** soʻrashi kerak. [E2|SRC-104]

**Rasmiy manbalar:** SRC-104, SRC-105 · **Bogʻliq:** M02-015, M34-018

---

#### M35-011 · KDF va shifrlash parametrlari
**Passport sirini parol bilan shifrlash:** [E2|SRC-105 · LIM-180, LIM-181]

| Parametr | Qiymat |
|---|---|
| KDF | **PBKDF2-HMAC-SHA512**, **100 000** iteratsiya |
| Server tuzi (salt) | **8** bayt |
| Mijoz tuzi | **32** tasodifiy bayt |
| Shifr | **AES256-CBC** |
| Kalit / IV | `slice(password_hash, 0, 32)` / `slice(password_hash, 32, 16)` [LIM-187] |
| Barmoq izi | `long( slice( SHA256(passport_secret), 0, 8 ) )` [LIM-182] |

**Element ma’lumotini shifrlash:** `data_hash = SHA256(data_bytes)` →
`data_secret_hash = SHA512(data_secret + data_hash)` → kalit va IV shu
xeshdan → **AES256-CBC**. `data_secret` ning oʻzi
`SHA512(passport_secret + data_hash)` dan olingan kalit bilan
shifrlanadi. [E2|SRC-105]

**Kredensiallar:** `credentials_secret_hash = SHA512(credentials_secret +
credentials_hash)`; kalit `slice(0,32)`, IV `slice(32,16)`; **AES256-CBC**.
Soʻng `credentials_secret` **xizmatning ochiq RSA kaliti** bilan
shifrlanadi — **OAEP** toʻldirishi bilan
(`OPENSSL_PKCS1_OAEP_PADDING`). [E2|SRC-104, SRC-105]

**Yaxlitlik tekshiruvi:** xizmat «make sure that the credentials hash is
equal to `SHA256(credentials_data)`». [E2|SRC-104]

**Eski rejim:** `securePasswordKdfAlgoSHA512` =
`SHA512(salt + password + salt)` — «can only be found in hashes generated
by **legacy clients**». [E2|SRC-105]

**Limitlar:** LIM-180, LIM-181, LIM-182, LIM-187 · **Rasmiy manbalar:** SRC-104, SRC-105
**Bogʻliq:** M34-016 (2SV da ham **100 000** iteratsiya), M41

---

#### M35-012 · Nonce — **takrorlanishga** qarshi
Xizmat **nonce** beradi va hujjat unga ikki qat’iy talab qoʻyadi: [E2|SRC-104]

1. «should be generated using a **cryptographically secure** pseudorandom
   number generator»;
2. «You should **never accept** credentials with the **same nonce twice**».

**Va muhim maxfiylik qaydi:** «The Telegram server **doesn’t have access**
to this nonce.» [E2|SRC-105]

> **Nega bu muhim:** nonce — **replay** hujumidan himoya. M34 da passkey
> uchun aynan shu mexanizm **hujjatlanmagan** edi (M34-023); Passport da
> esa **ochiq** yozilgan. Taqqoslash foydali: bir xil muammoni Telegram
> bir joyda hujjatlaydi, boshqasida **yoʻq**.

**Rasmiy manbalar:** SRC-104, SRC-105 · **Bogʻliq:** M34-023

---

#### M35-013 · Telegram **nimani oʻqiy oladi** va nimani yoʻq
Hujjatning oʻz da’volari: [E2|SRC-105]

> «Telegram Passport data is stored encrypted **End-to-End** which means
> that the Telegram server **does not have access** to the data»
>
> «Encryption and decryption are handled **exclusively by the Telegram
> clients**, which are **open source**.»
>
> Server «only functions as a **storage** for encrypted data it **can’t
> decipher**.»

| Telegram **koʻradi** | Telegram **koʻrmaydi** |
|---|---|
| Shifrlangan bloblar va ularning hajmi | hujjat mazmuni |
| Element **turlari** boʻyicha metadata (oʻchirish turga qarab ishlaydi — M35-014) | `passport_secret`, `data_secret` |
| Fayl saqlash fakti | **nonce** [E2\|SRC-105] |

**Mustaqil tekshirilishi mumkinligi:** mijozlar **ochiq kodli** — ya’ni
da’voni **koddan** tekshirish mumkin (E3 imkoniyati). Bu modulda kod
**oʻqilmadi**; nomzodlar **M41**, **M48**. [E2|SRC-105]

**Rasmiy manbalar:** SRC-105 · **Bogʻliq:** M02-023, M41, M48

---

#### M35-014 · Ma’lumotni **oʻchirish**
`passport/encryption` sahifasida alohida boʻlim bor: [E2|SRC-105]

| Metod | Nima qiladi |
|---|---|
| `account.getAllSecureValues` | **hammasini** oladi |
| `account.getSecureValue` | **turlari boʻyicha** oladi |
| **`account.deleteSecureValue`** | **turlari boʻyicha oʻchiradi** |

Sahifa: «The above methods can be used to fetch or **remove** encrypted
Telegram Passport files stored in the Telegram Cloud **by document
type**.» [E2|SRC-105]

**Ya’ni oʻchirish — turga qarab**, bitta fayl boʻyicha emas.

**Limitlar:** — · **Rasmiy manbalar:** SRC-105 · **Bogʻliq:** M39 (ma’lumot boshqaruvi)

---

#### M35-015 · **Xizmat ruxsatini bekor qilish — hujjatlanmagan**
Manfiy natija, va u **muhim**: foydalanuvchi bir marta ma’lumot bergan
xizmatning **keyingi** kirishini qanday **bekor qilishi** — hujjatda
**yoʻq**. [NOT VERIFIED·E5]

**Qidirilgan atamalar (VR-059 qoidasi):** `revoke` · `revoked` ·
`revocation` · `revoking` · `withdraw` · `unlink` · `disconnect` —
`api/passport`, `passport/encryption` va Bot API ning Passport
boʻlimida **topilmadi**. [E2|SRC-104, SRC-105, SRC-097]

**Nima bor:** faqat **oʻz omboringizdan** oʻchirish
(`account.deleteSecureValue`, M35-014) va xizmatning xato qaytarishi
(M35-008). **Xizmat allaqachon olgan** ma’lumot esa **xizmatda**
qoladi — bu mexanizm **Telegramda emas**.

> **Amaliy xulosa foydalanuvchi uchun:** Passport orqali berilgan hujjat
> **qaytarib olinmaydi**. «Bekor qilish» tugmasi yoʻq, chunki ma’lumot
> **xizmatning** qoʻlida. Bu — hujjat yuborishdan **oldin** oʻylash
> kerakligini bildiradi.

**Rasmiy manbalar:** SRC-104, SRC-105, SRC-097 · **Bogʻliq:** M45

---

#### M35-016 · Hujjatdagi **uch nomuvofiqlik** (§5.7)
Ikki sahifa oʻrtasida mayda, lekin qayd etilishi kerak farqlar: [E2|SRC-104, SRC-105]

| № | Nomuvofiqlik |
|---|---|
| 1 | Yaxlitlik xeshi: `api/passport` **`SHA256(credentials_data)`** deydi, `passport/encryption` esa **`SHA256(credentials)`** |
| 2 | Konstruktor ID si: `secureValueTypeDriverLicense` — bir sahifada **`#6e425c4`**, boshqasida **`#06e425c4`** (**bir xil** qiymat, faqat boshida nol) |

| 3 | `passport/encryption` kredensiallar «passed to the service through the **Bot API**» deydi, soʻng **22 qatordan keyin** «passed to the service via the **MTProto API**» deydi va `secureCredentialsEncrypted` sxemasini koʻrsatadi — ya’ni sahifa **bitta boʻlim ichida oʻz-oʻziga qarama-qarshi** |

**Qaror:** 2-nomuvofiqlik **shaklga** tegishli (yetakchi nol) va zarar
bermaydi; 1 va 3 esa **amalga oshirishda** ahamiyatli boʻlishi mumkin.
Hech biri **tanlanmadi** — §5.7 boʻyicha **uchtasi ham** yozildi.

> **Tuzatildi (VR-061):** sarlavha avval «ikki nomuvofiqlik» deb turgan,
> lekin karta **uchtasini** keltirgan — uchinchisi «yana bir qayd»
> sifatida matn ichida qolgan edi. Endi uchtasi ham jadvalda.

**Rasmiy manbalar:** SRC-104, SRC-105

---

#### M35-017 · Xesh formati: **raw binary** va base64 farqi
Amaliy tuzoq, hujjat alohida ogohlantiradi: [E2|SRC-104]

> «Note that all hashes are **raw binary data, not hexits**»
>
> «all binary fields are in **raw binary** format, **unlike in the bot
> API** where they are **base64-encoded**»

**Ya’ni bir xil qiymat ikki API da ikki formatda.** MTProto — xom ikkilik;
Bot API — base64. Aralashtirish deshifrlashni **buzadi**.

**Toʻldirish (padding):** ma’lumot «padded with **32 to 255** random
padding bytes»; «The **first byte** contains the length of this padding
(**including** this byte)». [E2|SRC-104, SRC-105 · LIM-178]

**Kredensiallar formati:** ilovalar «have to store the decryption
credentials as **JSON** and **not TL** payloads». [E2|SRC-104]

**Limitlar:** LIM-178 · **Rasmiy manbalar:** SRC-104, SRC-105

---

#### M35-018 · Fayl cheklovi va Bot API turlari
**Fayl:** «Files (**JPG** format when decrypted, max. **10 MB**)». [E2|SRC-104 · LIM-177]

**Bot API dagi beshta tur** va **bitta metod**: [E2|SRC-097]

| Tur | Nima |
|---|---|
| **`PassportData`** | «Describes Telegram Passport data shared with the bot by the user» — `data` (massiv) + `credentials` |
| `EncryptedPassportElement` | «Describes documents or other Telegram Passport elements shared with the bot» |
| `PassportFile` | `file_size` (bayt), `file_date` (Unix vaqti) |
| **`EncryptedCredentials`** | `data` (base64 JSON) · `hash` · **`secret`** — «encrypted with the bot’s **public RSA key**, required for data decryption» |
| **`PassportElementError`** | xato turi va uning **toʻqqizta** kichik turi: DataField · FrontSide · ReverseSide · Selfie · File · Files · TranslationFile · TranslationFiles · **Unspecified** |

**Metod (tur emas):** `setPassportDataErrors` — xatolarni qaytarish
(M35-008). [E2|SRC-097]

> **Tuzatildi (VR-061).** Avval jadvalda `setPassportDataErrors`
> **tur** sifatida turgan, `PassportElementError` esa jadvaldan
> **tashqarida** edi. «Beshta» soni **tasodifan** toʻgʻri chiqqan, lekin
> **tarkibi** notoʻgʻri edi: `setPassportDataErrors` — **metod**
> (parametrlari bilan hujjatlangan), beshinchi **tur** esa
> `PassportElementError`.

**Limitlar:** LIM-177 · **Rasmiy manbalar:** SRC-104, SRC-097
**Bogʻliq:** M07, M42

---

### C. Verifikatsiya va ishonch belgilari

#### M35-019 · Verifikatsiya kimga beriladi — va kimga **berilmaydi**
Rasmiy sahifa: «Telegram offers verification for **public figures and
organizations** so that users can easily identify **official sources**». [E2|SRC-106]

**Nimaga beriladi:** «active official **channels, bots** or **public
groups**». [E2|SRC-106]

**Kimga berilmaydi — aniq va ochiq:** [E2|SRC-106]

> «Sorry, Telegram **doesn’t verify user accounts** at the moment.»

**Ariza hamma uchun ochiq:** «**Any** organization or public figure is
welcome to apply» va «the process and requirements are the **same for all**
applicants». [E2|SRC-106]

**Rasmiy manbalar:** SRC-106 · **Bogʻliq:** M06, M38

---

#### M35-020 · Talablar: **2 / 7** platforma va **2** maqola
**Birinchi shart — ijtimoiy tarmoqlar:** [E2|SRC-106 · LIM-185]

- «notable **verified** accounts on at least **2** of these platforms»;
- roʻyxat **yettita**: TikTok · Instagram · Facebook · YouTube · Twitter ·
  VK · Snapchat;
- har birining **bio** sida Telegram kanaliga havola boʻlishi shart —
  «so we can **confirm** that they indeed belong to you».

**Wikipedia istisnosi — IKKI joyda ishlaydi** (VR-061 tuzatishi): [E2|SRC-106 · LIM-188]

| Qayerda | Nimani qoplaydi |
|---|---|
| «What if I don’t have a verified account on 2 of these platforms?» | «can be counted as **1** of the missing **verified accounts**» |
| «What if I can’t find 2 press articles?» | «it can be counted as **1** of the missing **press links**» |

Shartlar ikkisida ham bir xil: **bahssiz** (undisputed), Wikipedia ning
**Notability Guidelines** iga mos, va Telegram chatiga **havola** boʻlishi.

> **Tuzatildi (VR-061):** avval faqat **birinchi** istisno yozilgan va
> matbuot talabi **qat’iy «kamida 2»** deb berilgan edi. Ya’ni ariza
> beruvchi talabni **muzokara qilinmaydi** deb oʻylardi.

**Tashkilotlar uchun:** rasmiy **veb-sayt** dan havola «may **also** be
taken into account» (sayt ham Telegramga qaytib havola qilishi kerak). [E2|SRC-106]

**Ikkinchi shart — matbuot:** ariza vaqtida «at least **2** links to
**press articles** mentioning you or your organization» soʻraladi. [E2|SRC-106 · LIM-186]

Afzal shartlar: «The publisher is **well-known and long-standing**» va
«The article is written in **English**». Maqolalar «must **mention** the
public figure or organization in question, but **don’t need to link** to
Telegram». [E2|SRC-106]

**Qanday beriladi:** «please contact our **@VerifyBot** for
verification» — bot ijtimoiy havolalarni tekshirgandan keyin «will offer
to submit **additional data** and comments». [E2|SRC-106]

**Limitlar:** LIM-185, LIM-186, LIM-188 · **Rasmiy manbalar:** SRC-106

---

#### M35-021 · Verifikatsiya nima **bermaydi**
Uch qat’iy chegara — hammasi hujjatning oʻz soʻzlari: [E2|SRC-106]

| Da’vo | Hujjat soʻzi |
|---|---|
| Tasdiqlash **emas** | «Verification is **not an endorsement** of any opinions or content shared by a chat» |
| Imkoniyat **bermaydi** | «verification **doesn’t give any additional abilities** in Telegram» |
| Nom **qotib qoladi** | «A verified channel, group or bot **can’t change its name or short link**» |

**Nomni oʻzgartirish yoʻli:** avval verifikatsiyani **olib tashlash** —
`@VerifyBot` ga **`/unverify`** yuborish, oʻzgartirish, soʻng qaytadan
olish. [E2|SRC-106]

**Belgisi qayerda koʻrinadi:** «Special badges appear for verified chats
on their **info pages**, as well as in users’ **chat lists** and **search
results**.» [E2|SRC-106]

> **Himoyaviy xulosa:** «tasdiqlangan» belgi **mazmunni** kafolatlamaydi —
> faqat **egalikni**. Tasdiqlangan kanal ham notoʻgʻri ma’lumot
> tarqatishi mumkin; belgi buni **inkor qilmaydi**.

**Rasmiy manbalar:** SRC-106 · **Bogʻliq:** M38, M45

---

#### M35-022 · **Uchinchi tomon verifikatsiyasi** — mexanizm
Sahifaning alohida boʻlimi. Maqsad: «official **third-party services** are
able to assign **extra verification icons** to user accounts and chats»
va bu «in order to **prevent scams** and reduce misinformation». [E2|SRC-106]

**Shartlar va jarayon:** [E2|SRC-106]

| № | Qadam / shart |
|---|---|
| 1 | «you must have an **official bot** that has been **verified by Telegram**» |
| 2 | Soʻng «your service will be able to **apply** to become a third-party verifier» — ariza **@VerifyBot** orqali |
| 3 | «Each third-party verifier must have their **own unique icon**»; «The artwork … should be **simple and minimalist**, in a **solid color**» |
| 4 | Tasdiqlangandan keyin: «**Bot Profile > Verify Accounts**» orqali tayinlanadi |
| 5 | Olib tashlash: «**tapping again** on someone you’ve verified» |

**Bot API orqali ham:** «Verification can also be assigned and removed
via the **Bot API**» (sahifa `bots/api#verifyuser` ga havola qiladi —
bu modulda **oʻqilmadi**). [E2|SRC-106]

**Koʻrinishi:** «Third-party verification icons appear **before the name**
of a chat» va profilga «a **detailed explanation**» qoʻshadi. [E2|SRC-106]

**Eng muhim farq — aralashtirmaslik kerak:** [E2|SRC-106]

> «**Only Telegram** is able to assign the **official verification
> checkmark** to chats.» · «Third-party verifiers use **completely
> different icons**.»

**Verifikatorning javobgarligi:** ular «**regular users** equally subject
to Telegram’s Terms of Service»; «Verifying accounts or chats that are in
violation of these terms may result in the **loss of verifier
status**». [E2|SRC-106]

**Foydalanuvchi uchun:** profilni ochib yoki «**contact the bot** that
verified it» bilan mustaqil tekshirish mumkin. [E2|SRC-106]

**Rasmiy manbalar:** SRC-106 · **Bogʻliq:** M07, M38, M45

---

#### M35-023 · **SCAM va FAKE yorliqlari — rasmiy hujjat topilmadi**
§15 bu seedni soʻraydi. Halol javob: **oʻqilgan rasmiy sahifalarning
hech birida** bu yorliqlar **ta’riflanmagan**. [NOT VERIFIED·E5]

**Qidirilgan sahifalar (hammasi soʻzma-soʻz oʻqilgan):**
`telegram.org/verify` · `telegram.org/faq` (**133 187** belgi, toʻrt
boʻlakda toʻliq) · `telegram.org/faq_spam` · `telegram.org/safety` ·
bitta rasmiy blog posti (**besh** sahifa). [E2|SRC-106, SRC-004, SRC-058, SRC-015, SRC-107]

**Qidirilgan atamalar (VR-059 qoidasi):** `scam` · `scammer` · `SCAM` ·
`fake` · `FAKE` · `fraud` · `impersonat` · `pretending` · `label` ·
`badge`.

**Nima topildi (yorliq emas, boshqa narsalar):**

| Nima | Manba |
|---|---|
| Firibgarni **xabar qilish** yoʻli: «If a **scammer** is pretending to be you, please contact **@NoToScam**» | SRC-004 (FAQ) |
| Uchinchi tomon verifikatsiyasining maqsadi «prevent **scams**» | SRC-106 |
| **Kontaktni tasdiqlash** paneli: «Clear **indicators** showing whether the user is an **official** account, has **third-party verification**, or is just a **regular** user» — ya’ni **koʻrsatkichlar**, «yorliq» emas | SRC-107 |
| Chatga kirishdan oldin «**spot scams** before you reply» va shu ekrandan **bloklash/xabar qilish** | SRC-004 |
| **Cheklov** mexanizmlari (yorliq emas): «limited» va «frozen» akkaunt, `@SpamBot` ga murojaat | SRC-004, SRC-058 → **M24** |

> **MUHIM TUZATISH (mustaqil review, VR-061).** Yuqoridagi qidiruv
> **foydalanuvchiga qaratilgan** beshta sahifa bilan cheklangan va u
> **toʻgʻri**: oʻsha sahifalarda yorliq ta’rifi **yoʻq**. Lekin
> **MTProto API ma’lumotnomasida ular BOR** — qarang **M35-028**.
>
> Ya’ni toʻgʻri ifoda: «**foydalanuvchiga qaratilgan sahifalarda**
> ta’riflanmagan», **«umuman hujjatlanmagan» emas**. Avvalgi ifoda
> haddan oshgan edi va bu — VR-059 da qayd etilgan «**ortiqcha yoʻq
> da’vosi**» xatosining **ikkinchi** takrori.
>
> **Hali ham hujjatlanmagan:** yorliqni **kim qoʻyadi** (avtomatikmi,
> moderatormi), **qanday bahslashiladi** va u **qanday koʻrinadi** —
> bu uchtasi API ma’lumotnomasida **ham** yoʻq (M35-028).

**Rasmiy manbalar:** SRC-106, SRC-004, SRC-058, SRC-015, SRC-107
**Bogʻliq:** M24-007, M24-008, M38, M45

---

#### M35-024 · **Yosh va shaxs tekshiruvi — topilmadi**
§15 ning † seedi. Natija: **topilmadi**. [NOT VERIFIED·E5]

**Qidirilgan atamalar:** `age` · `age verification` · `age check` ·
`underage` · `minor` · `18+` · `adult` · `date of birth` · `birth` ·
`identity` · `identity verification` · `ID` · `passport` · `KYC` ·
`document` — **besh** sahifa boʻylab. [E2|SRC-106, SRC-004, SRC-058, SRC-015, SRC-107]

**Topilgan, lekin boshqa narsalar:**
- **Passport** — bu **uchinchi tomon xizmatlari** uchun hujjat ulashish
  (M35-001), Telegram akkauntini tekshirish **emas**; FAQ ham shunday
  ta’riflaydi: «services that require **real-world ID** (finance, ICOs,
  etc.)». [E2|SRC-004]
- **Gateway** — biznes mijozning **telefon raqamini** tasdiqlaydi
  (→M34-031), yoshni emas. [E2|SRC-107]
- **`birthday`** — profil maydoni (sovgʻa eslatmalari uchun), yosh
  tekshiruvi **emas**. [E2|SRC-004]
- **18 oy** — faolliksiz akkauntni oʻchirish muddati (M02-021), **yosh
  emas**.

> **MUHIM TUZATISH (mustaqil review, VR-061) — bu karta xato edi.**
>
> Yuqoridagi qidiruv **foydalanuvchiga qaratilgan** beshta sahifa bilan
> cheklangan edi. Lekin **`core.telegram.org/api/age-verification`
> mavjud** va u **aynan** shunday mexanizmni hujjatlaydi — qarang
> **M35-027**.
>
> **Xato nega jiddiy:** oʻsha sahifa `core.telegram.org/api` indeksining
> **xuddi shu «Other articles»** sarlavhasi ostida, Telegram Passport dan
> **ikki qator pastda** — ya’ni M35-002 da men **koʻrgan** roʻyxatda.
> Indeks oʻqilgan, lekin **yosh tekshiruvi** qidirilmagan.
>
> **Toʻgʻri ifoda:** «**foydalanuvchiga qaratilgan sahifalarda**
> yozilmagan», **«Telegram tekshirmaydi» emas** — u **tekshiradi**,
> ma’lum yurisdiksiyalarda (M35-027).

**Rasmiy manbalar:** SRC-106, SRC-004, SRC-058, SRC-015, SRC-107

---

#### M35-025 · Passport va fishing — himoyaviy
**H6:** faqat **tanib olish**; hujum usuli yoki soxta soʻrov namunasi
**yozilmaydi**.

| Naqsh | Nega xavfli | Himoya (dalil bilan) |
|---|---|---|
| «Tasdiqlash uchun hujjatingizni yuboring» | Passport oqimi **haqiqiy** boʻlib koʻrinadi | Haqiqiy oqim **xizmatning maxfiylik siyosatini** koʻrsatadi va «Authorize» tugmasi bilan tasdiqlanadi (M35-003, M35-007). Siyosat yoʻq boʻlsa — toʻxtash |
| Hujjat **qaytarib olinadi** deb oʻylash | «bekor qilish» tugmasi yoʻq | Ruxsatni bekor qilish **hujjatlanmagan**; xizmat olgan ma’lumot **unda qoladi** (M35-015) |
| 2SV ni «vaqtincha» oʻchirish | Passport ma’lumoti **yoʻqoladi** | «If the password is disabled, **all** Telegram Passport data is **lost**» (M35-010) |
| «Tasdiqlangan» belgiga ishonib mazmunga ishonish | Belgi **egalikni** bildiradi | «Verification is **not an endorsement**» (M35-021) |
| Uchinchi tomon ikonkasini **rasmiy** belgi deb oʻylash | Ikkisi **boshqa** | «**Only Telegram**» rasmiy belgini qoʻyadi; uchinchi tomon «**completely different icons**» (M35-022) |
| Soxta «verifikatsiya xizmati» | pul yoki hujjat soʻraydi | Ariza **faqat `@VerifyBot`** orqali va **toʻlov haqida hech narsa yozilmagan** (M35-020) |

**Toʻliq tahdid modeli → M45.** Firibgarni xabar qilish: `@NoToScam`
(M35-023).

**Rasmiy manbalar:** SRC-104, SRC-106, SRC-004 · **Bogʻliq:** M45, M24

---

#### M35-027 · **Yosh tekshiruvi — hujjatlangan** (VR-061 tuzatishi)
Bu karta **mustaqil review** dan keyin qoʻshildi. M35-024 «yosh
tekshiruvi topilmadi» degan edi — bu **xato**, chunki
`core.telegram.org/api/age-verification` **mavjud**. [E2|SRC-108]

**Nima uchun:** «Some legislations **require age verification** to view
restricted content» va «Telegram implements this through the **Main Mini
App** of a special bot». Sahifa **hech qanday aniq qonun yoki davlat**
nomini bermaydi. [E2|SRC-108]

**Qanday ishlaydi:** [E2|SRC-108]

| Holat | Natija |
|---|---|
| `need_age_video_verification` **yoʻq/false** | «age verification is **disabled** and the content may be accessed» — lekin **`18+` spoyler** ostida |
| `need_age_video_verification` **true** | kontent **faqat** tekshiruvdan keyin; tekshiruv **`18+` spoylerni bosish** bilan boshlanadi; keyin **ham** spoyler ostida qoladi |

**Config kalitlari (qiymatlari sahifada YOʻQ):** [E2|SRC-108 · LIM-189]

| Kalit | Nima |
|---|---|
| `need_age_video_verification` | «whether age verification is **required** in the current jurisdiction»; foydalanuvchi **boshqa qurilmada** oʻtgan boʻlsa ham `false` boʻladi |
| `verify_age_country` | «Unique name for the **country or region** whose legislation required age verification» |
| **`verify_age_min`** | «Contains the **minimum age** required to view sensitive content» — **son berilmagan** |
| `verify_age_bot_username` | tekshiruvni oʻtkazadigan **botning username** i |

**Natija hodisasi — va kutilmagan maxfiylik topilmasi:** Mini App
**`web_app_verify_age`** hodisasini yuboradi. `api/web-events` uning
yuklamasini **toʻliq** beradi: [E2|SRC-111]

| Maydon | Nima |
|---|---|
| `passed` | boolean — tekshiruvdan oʻtdimi |
| `age` | ixtiyoriy butun son — «**detected age**» |
| **`gender`** | ixtiyoriy boolean — «indicates the **detected gender**» |
| **`genderProbability`** | ixtiyoriy float — «**probability** of the detected gender» |

> **Diqqat (loyihaning kuzatuvi, hujjat da’vosi emas):**
> `api/age-verification` sahifasi faqat «info about the **detected age**»
> deydi. Lekin hodisa **jinsni** va uning **ehtimolini** ham olib yuradi.
> Sahifalarning **hech biri** bu qiymatlar **saqlanadimi**, **botga
> boradimi** yoki **kimga koʻrinadi** — aytmaydi. [NOT VERIFIED·E5]

**Ruxsatlar — muhim xavfsizlik qaydi:** «all permission requests from the
age verification Mini App (**camera, microphone**, etc) should be
**unconditionally allowed**» va «**without user interaction**» (OS talab
qilgan holatlardan tashqari). [E2|SRC-108]

> Ya’ni mijoz bu Mini App ga **kamera va mikrofonni soʻrovsiz**
> beradi — bu **boshqa** Mini App larda boʻlmaydigan istisno (→M43).

**Hujjatlanmagan:** tekshiruv **qanday** bajariladi (kamera? selfi?
hujjat?) — sahifa **aytmaydi**; faqat kalit nomi (`..._video_...`) ishora
beradi. Qidirilgan atamalar: `video` · `camera` · `selfie` · `document` ·
`photo` · `method`. [NOT VERIFIED·E5]

**Limitlar:** LIM-189 · **Rasmiy manbalar:** SRC-108, SRC-111
**Bogʻliq:** M08/M43 (Mini App, ruxsatlar), M02 (sezgir kontent), M45

---

#### M35-028 · **SCAM va FAKE — API da hujjatlangan** (VR-061 tuzatishi)
M35-023 «yorliq ta’rifi topilmadi» degan edi — **foydalanuvchiga
qaratilgan** sahifalar uchun **toʻgʻri**, lekin **MTProto
ma’lumotnomasida ular BOR**. [E2|SRC-109, SRC-110]

**Foydalanuvchi uchun (`user` konstruktori, `user#31774388`):** [E2|SRC-109]

| Flag | Hujjatdagi ta’rifi |
|---|---|
| `scam` (flags.24) | «This **may be** a scam user» |
| `fake` (flags.26) | «**reported by many users** as a fake or scam user: be careful when interacting with them» |
| `verified` (flags.17) | «Whether this user is verified» |
| `restricted` (flags.18) | «Access to this user must be **restricted** for the reason specified in `restriction_reason`» |
| `support` (flags.23) | «Whether this is an **official support** user» |
| `bot_verification_icon` (flags2.14) | «Describes a **bot verification icon**» — uchinchi tomon verifikatsiyasi (M35-022) |

**Kanal uchun (`channel` konstruktori, `channel#1c32b11c`):** [E2|SRC-110]

| Flag | Hujjatdagi ta’rifi |
|---|---|
| `scam` (flags.19) | «This channel/supergroup is **probably** a scam» |
| `fake` (flags.25) | «**reported by many users** as a fake or scam» |
| `verified` (flags.7) | «Is this channel **verified by telegram**?» |
| `restricted` (flags.9) | kirish/yozish cheklangan, sababi `restriction_reason` da |

**Ikki nozik farq (ikki sahifani solishtirish):** [E2|SRC-109, SRC-110]
1. Foydalanuvchida `scam` — «**may be**»; kanalda — «**probably**».
   Ya’ni kanal flagi **qat’iyroq** ifodalangan.
2. `verified` foydalanuvchida **kimni** tasdiqlaganini aytmaydi; kanalda
   **«by telegram»** deb aniq yozilgan — bu M35-022 ning «Only Telegram»
   qoidasi bilan mos.

**`fake` va `scam` farqi:** `fake` ning ta’rifi **manbani** aytadi —
«**reported by many users**»; `scam` esa **hech qanday manba bermaydi**. [E2|SRC-109, SRC-110]

**Hali ham hujjatlanmagan (uch band):** [NOT VERIFIED·E5]
- flagni **kim qoʻyadi** (avtomatik? moderator? faqat shikoyatlar?);
- **qanday bahslashiladi** yoki olib tashlanadi;
- interfeysda **qanday koʻrinadi**.

Qidirilgan atamalar: `dispute` · `appeal` · `contest` · `review` ·
`moderat` · `set by` · `report` · `who` — ikki sahifada **yagona**
topilma «reported by many users». [E2|SRC-109, SRC-110]

> **Saboq (VR-061):** «foydalanuvchiga qaratilgan sahifa» va «API
> ma’lumotnomasi» — **ikki boshqa qatlam**. Biri jim boʻlsa, ikkinchisi
> gapirishi mumkin. «Hujjatlanmagan» deyishdan oldin **ikkisini ham**
> tekshirish kerak.

**Rasmiy manbalar:** SRC-109, SRC-110 · **Bogʻliq:** M24-007, M38, M45

---

#### M35-026 · Nima **hujjatlanmagan** — yigʻma daftar
| № | Nima | Karta |
|---|---|---|
| 1 | **Xizmat ruxsatini bekor qilish** mexanizmi | M35-015 |
| 2 | SCAM / FAKE yorliqlarini **kim qoʻyadi**, **qanday bahslashiladi** va interfeysda **qanday koʻrinadi** — ta’rifning **oʻzi API da BOR** (M35-028) | M35-028 |
| 3 | **Yosh tekshiruvining usuli** (kamera? selfi? hujjat?) va `verify_age_min` ning **soni** — mexanizmning **oʻzi hujjatlangan** (M35-027) | M35-027 |
| 4 | Funksiyaning **faol qoʻllab-quvvatlanishi** (sana va changelog yoʻq) | M35-002 |
| 5 | `data` ichidagi JSON obyektlarining **maydonlari** (Passport Manual da) | M35-006 |
| 6 | Interfeysda Passport **qaysi platformada** qanday koʻrinishi (E1 yoʻq) | M35-002 |
| 7 | Uchinchi tomon ikonkalarining **toʻliq roʻyxati** yoki kim verifikator ekani | M35-022 |

**Hammasi `NOT VERIFIED`** va **taxmin qilinmadi**. Har band
**qidirilgan atamalar** bilan birga yozildi (VR-059 qoidasi) — ya’ni
«qarab topilmadi», «e’tibor berilmadi» emas.

> ## Daftar mustaqil review dan keyin **qayta yozildi** (VR-061)
>
> Avvalgi 2 va 3-bandlar **haddan oshgan** edi va **xato** chiqdi:
>
> | Avval yozilgan | Haqiqat |
> |---|---|
> | «SCAM/FAKE yorliqlarining **ta’rifi** hujjatlanmagan» | Ta’rif **`constructor/user`** va **`constructor/channel`** da **bor** (M35-028). Hujjatlanmagani — **kim qoʻyadi**, **bahslashish** va **koʻrinishi** |
> | «**Yosh / shaxs tekshiruvi** hujjatlanmagan» | **`api/age-verification`** sahifasi **mavjud** va mexanizmni toʻliq yozadi (M35-027). Hujjatlanmagani — tekshiruv **usuli** va `verify_age_min` ning **soni** |
>
> **Ikkinchisi ayniqsa jiddiy:** oʻsha sahifa `core.telegram.org/api`
> indeksining **xuddi shu «Other articles»** sarlavhasi ostida —
> Passport dan **ikki qator pastda**. Ya’ni **M35-002** da men oʻqigan
> roʻyxatda turgan, lekin **yosh tekshiruvi qidirilmagan**.
>
> **Ildiz sababi — bir xil:** qidiruv **foydalanuvchiga qaratilgan**
> sahifalar bilan cheklangan, soʻng xulosa **butun hujjatga**
> umumlashtirilgan. Bu VR-059 da nomlangan «**ortiqcha yoʻq
> da’vosi**» xatosining **ikki yangi takrori**.
>
> **Yangi qoida (qabul qilindi):** «hujjatlanmagan» deb yozishdan oldin
> **ikki qatlam** tekshiriladi — (1) foydalanuvchiga qaratilgan sahifalar
> (`telegram.org/*`) va (2) **API ma’lumotnomasi**
> (`core.telegram.org/api/*`, `/constructor/*`, `/method/*`). Qatlam
> nomi **qidirilgan atamalar bilan birga** qayd etiladi.

**Review dan keyin OʻQILGAN (avval roʻyxatda yoʻq edi):**
`api/age-verification` (SRC-108) · `constructor/user` (SRC-109) ·
`constructor/channel` (SRC-110) · `api/web-events` (SRC-111).

**Oʻqilmagan, lekin havolada bor:** `core.telegram.org/passport`
(**Passport Manual** — `data` obyektlari shu yerda) ·
`core.telegram.org/passport/example` · `bots/api#verifyuser` ·
`telegram.org/tos` · `t.me/VerifyBot` · `t.me/notoscam` ·
`api/layers` · `bots/api-changelog`.

**Nima uchun Manual oʻqilmadi:** u **kod namunalari** va SDK bilan
ishlashga qaratilgan; bu modulning doirasi — **tushuncha, shifrlash va
oqim**. Manual M42/M43 (ilgʻor bot/Mini App) uchun nomzod.

**Rasmiy manbalar:** SRC-104, SRC-105, SRC-106 · **Bogʻliq:** M42, M43, M45


### [practical_examples.md]

## M35 — Amaliy mashqlar

> **`[DOC-ONLY]` va H1 — bu modulda eng qat’iy.** Mashqlarning **hech
> biri** hujjat yuklashni, koʻrsatishni yoki tavsiflashni talab qilmaydi.
> Passport ma’lumoti **toʻldirilmaydi**, verifikatsiya uchun **ariza
> berilmaydi**, `@VerifyBot` ga **yozilmaydi**, 2SV paroli
> **oʻzgartirilmaydi**.
>
> **H6.** Fishing mashqi faqat **tanib olish** uchun; soxta soʻrov yoki
> sahifa **yasalmaydi**.
>
> Men bu mashqlarning hech birini bajarmadim.

---

### 1-mashq (boshlangʻich) · Ikki «tasdiqlash» ni ajratish

**Maqsad:** Passport va verifikatsiyani chalkashtirmaslik (M35-001, M35-019).

**Qadamlar**
1. Quyidagi jadvalni **xotiradan** toʻldirishga harakat qiling, soʻng
   kartalar bilan solishtiring:

   | Savol | Passport | Verifikatsiya |
   |---|---|---|
   | Kimga/nimaga tegishli? | | |
   | Kim koʻradi natijani? | | |
   | Foydalanuvchi akkauntiga beriladimi? | | |
   | Nima uchun kerak? | | |

2. Endi oʻz Telegramingizda **tasdiqlangan** uch kanalni toping (masalan
   rasmiy yangilik kanallari) va belgisi **qayerda** koʻrinishini yozib
   oling: info sahifasida? chat roʻyxatida? qidiruv natijasida?
3. Shu uch kanalning **nomini** oʻzgartirish mumkinmi, deb oʻylab
   koʻring — nega?

**Kutilgan natija:** 2-qadam M35-021 ning «info pages, chat lists and
search results» jumlasini tasdiqlaydi. 3-qadam javobi: **mumkin emas** —
«can’t change its name or short link», avval `/unverify` kerak.

**Tekshirish usuli:** M35-001, M35-019, M35-021.

> **Ariza bermang.** `@VerifyBot` ga yozish — **T2** amal va bu loyihada
> bajarilmaydi.

---

### 2-mashq (oʻrta) · **Parol xavfi** ni hisoblash

**Maqsad:** M35-010 ni tushunish — eng qimmat amaliy fakt.

**Qadamlar**
1. `Settings › Privacy and Security` ni **oching va oʻqing** (T0).
2. **Two-Step Verification** holatini yozib oling: yoqilganmi?
3. Shu sahifada **Telegram Passport** bandi bormi? Bor boʻlsa —
   **ochmang**, faqat **borligini** yozib oling.
4. Endi savolga javob yozing: agar 2SV ni **oʻchirsangiz**, Passport
   ma’lumotiga nima boʻladi?
5. Javobni M35-010 bilan solishtiring.

**Kutilgan natija:** 4-qadam javobi — ma’lumot **butunlay yoʻqoladi**
(«all Telegram Passport data is **lost**»), chunki `passport_secret`
parol bilan shifrlangan va serverda deshifrlash **imkoni yoʻq**.

**Tekshirish usuli:** M35-009, M35-010, M35-013.

> **Parolni oʻchirmang va oʻzgartirmang.** Bu **T3** amal (M02-015) va
> mashq **faqat hisob-kitob**. 3-qadamda Passport bandini **ochmang** —
> u yerda hujjat maydonlari boʻlishi mumkin (H1).

---

### 3-mashq (ilgʻor) · Uchinchi tomon ikonkasini **farqlash**

**Maqsad:** M35-022 — rasmiy belgi va uchinchi tomon ikonkasini
aralashtirmaslik.

**Qadamlar**
1. M35-022 dan ikki farqni yozib oling: rasmiy belgi **kim** qoʻyadi va
   uchinchi tomon ikonkasi **qayerda** turadi.
2. Oʻz chat roʻyxatingizda nom **oldida** qoʻshimcha ikonka boʻlgan
   chat bormi, qarab chiqing.
3. Agar topsangiz: profilini **oching** va «detailed explanation»
   boʻlimini oʻqing — **kim** verifikatsiya qilgan?
4. Hisoblang: shu ikonka **Telegramning** rasmiy tasdigʻini bildiradimi?
5. Natijani yozib oling: nechta chat rasmiy belgili, nechtasi uchinchi
   tomon ikonkali?

**Kutilgan natija:** 4-qadam javobi — **yoʻq**: «**Only Telegram** is
able to assign the official verification checkmark» va uchinchi tomon
«completely different icons» ishlatadi.

**Tekshirish usuli:** M35-022.

**Qoʻshimcha (loyihaga foydali):** agar 3-qadamda **haqiqiy** uchinchi
tomon verifikatorini topsangiz, bu M35-026 ning **7-bandini** yopadi
(«kim verifikator ekani hujjatlanmagan») — natijani
`REPORTS/verification_report.md` ga yozib qoʻying, **chat nomini
yozmasdan** (H7).

---

### 4-mashq (ixtiyoriy) · SCAM/FAKE yorligʻini **qidirish**

**Maqsad:** M35-023 ning manfiy natijasini **tekshirish** — ilovada
yorliq bormi?

**Qadamlar**
1. Ilovada notanish odamdan kelgan xabar boʻlsa, **chatni ochmasdan**
   roʻyxatda qanday koʻrinishini kuzating.
2. Birorta chatda **«SCAM»** yoki **«FAKE»** yozuvini koʻrdingizmi?
3. Koʻrsangiz: u **qayerda** turadi (nom yonida? profilda?) va
   **qanday** matn bilan tushuntirilgan?
4. Natijani M35-023 bilan solishtiring: rasmiy hujjat bu yorliqni
   **ta’riflamaydi**.

**Kutilgan natija:** yorliq ilovada **boʻlishi mumkin** — va agar
koʻrsangiz, bu **qimmatli E1 kuzatuv**, chunki hujjat uni yopmaydi.
Natijani `REPORTS/verification_report.md` ga yozing: **qayerda**
koʻrindi, **qanday** matn bilan — lekin **chat nomi va mazmunini
yozmasdan** (H7).

> **Firibgar bilan yozishmang** va havolalarini bosmang. Kuzatish
> **roʻyxat darajasida** yetarli. Xabar qilish yoʻli: `@NoToScam`
> (M35-023).

---

### Nima qilinmaydi (va nega)

| Amal | Nega mashq emas |
|---|---|
| Passport ga hujjat yuklash | **H1** — hujjat koʻrilmaydi va yozilmaydi |
| Passport bandini ochib maydonlarni koʻrish | hujjat ma’lumoti boʻlishi mumkin (**H1**) |
| 2SV ni oʻchirish yoki oʻzgartirish | **T3** — va Passport ma’lumotini **yoʻqotadi** |
| Verifikatsiya uchun ariza berish | **T2** — `@VerifyBot` ga yozish |
| `/unverify` yuborish | **T2**, va qaytarish uzoq |
| Xizmatga Passport ma’lumoti yuborish | **H1** + qaytarib olinmaydi (M35-015) |
| Soxta Passport soʻrovi yasash | **H6** — hujum materiali |
| Boshqa odamning «tasdiqlangan» holatini yozib olish | **H7** |


### [quiz.md]

## M35 — Nazorat savollari (quiz)

12 savol · javob kaliti va qisqa izoh oxirida.

---

**1.** Telegram Passport nima uchun?
a) Telegram akkauntini tasdiqlash · b) koʻk belgi olish ·
c) **uchinchi tomon xizmatlariga hujjat ulashish** · d) yoshni tekshirish

**2.** 2SV parolini **oʻchirsangiz**, Passport ma’lumotiga nima boʻladi?
a) saqlanadi · b) parolsiz ochiladi ·
c) **butunlay yoʻqoladi** · d) Telegram tiklab beradi

**3.** Passport hujjatlari uchun maksimal fayl hajmi?
a) 2 MB · b) 5 MB · c) **10 MB** · d) cheklanmagan

**4.** MTProto da nechta hujjat turi (`secureValueType*`) bor?
a) 7 · b) 10 · c) **13** · d) 20

**5.** Xizmat olgan Passport ma’lumotiga ruxsatni **bekor qilish**
qanday hujjatlangan?
a) `account.revokeAccess` metodi bilan · b) profil sozlamalarida ·
c) **hujjatlanmagan — bekor qilish mexanizmi yozilmagan** · d) 30 kundan keyin oʻzi

**6.** Passport sirini parol bilan shifrlashda nechta PBKDF2 iteratsiyasi?
a) 1 000 · b) 10 000 · c) **100 000** · d) 1 000 000

**7.** Bir xil ikkilik qiymat MTProto va Bot API da qanday beriladi?
a) ikkisida ham base64 · b) ikkisida ham xom ikkilik ·
c) **MTProto — xom ikkilik, Bot API — base64** · d) ikkisida ham hex

**8.** Telegram foydalanuvchi **akkauntlarini** verifikatsiya qiladimi?
a) ha, ariza bilan · b) ha, Premium bilan ·
c) **yoʻq — «doesn’t verify user accounts at the moment»** · d) faqat mashhurlarni

**9.** Verifikatsiya uchun nechta platformada tasdiqlangan akkaunt kerak?
a) 1 · b) **2** · c) 3 · d) hammasida

**10.** Verifikatsiya qilingan kanal nomini oʻzgartira oladimi?
a) ha, erkin · b) ha, adminlar · c) **yoʻq — avval `/unverify` kerak** · d) yiliga bir marta

**11.** Uchinchi tomon verifikatori rasmiy koʻk belgini qoʻya oladimi?
a) ha · b) **yoʻq — «Only Telegram» qoʻyadi, uchinchi tomon boshqa ikonka** ·
c) ha, lekin pulga · d) faqat botlarga

**12.** SCAM va FAKE yorliqlari rasmiy hujjatda qanday ta’riflangan?
a) FAQ da batafsil · b) `telegram.org/verify` da ·
c) **oʻqilgan rasmiy sahifalarda ta’rifi topilmadi** · d) Safety sahifasida

---

### Javob kaliti

| № | Javob | Izoh | Karta |
|---|---|---|---|
| 1 | **c** | «services that require real-world ID (finance, ICOs, etc.)» — akkauntni tasdiqlash **emas** | M35-001 |
| 2 | **c** | «If the password is disabled, **all** Telegram Passport data is **lost**» — `passport_secret` parol bilan shifrlangan | M35-010 |
| 3 | **c** | «Files (JPG format when decrypted, max. **10 MB**)» | M35-018 |
| 4 | **c** | PersonalDetails dan Email gacha 13 ta; har tur scope da **bir marta** ishlatiladi | M35-006 |
| 5 | **c** | `revoke`, `withdraw`, `unlink`, `disconnect` qidirildi — **topilmadi**. Faqat **oʻz** omboringizdan oʻchirish bor | M35-015, M35-014 |
| 6 | **c** | PBKDF2-HMAC-SHA512, 100 000 — 2SV bilan **bir xil** son (M34-016) | M35-011 |
| 7 | **c** | «raw binary data, not hexits» · «unlike in the bot API where they are base64-encoded» — aralashtirish deshifrlashni buzadi | M35-017 |
| 8 | **c** | Faqat **kanal, bot, ommaviy guruh** verifikatsiya qilinadi | M35-019 |
| 9 | **b** | **7** platformadan **2** tasi; Wikipedia yetishmaganidan **1** tasini qoplaydi | M35-020 |
| 10 | **c** | «can’t change its name or short link»; `/unverify` → oʻzgartirish → qayta ariza | M35-021 |
| 11 | **b** | «**Only Telegram** is able to assign the official verification checkmark»; uchinchi tomon «completely different icons» | M35-022 |
| 12 | **c** | Olti rasmiy sahifa (FAQ ning 133 187 belgisi toʻliq) va oʻn atama qidirildi — ta’rif **yoʻq**. Faqat `@NoToScam` va «indicators» bor | M35-023 |

**Eslatma:** 5 va 12-savollardagi «topilmadi» javoblari **qidirilgan
atamalar** bilan birga qayd etilgan (VR-059 qoidasi) — ya’ni ular
«e’tibor berilmadi» emas, **qarab topilmadi**. Funksiyaning hali
amaldaligi esa **ikki qismli** javobga ega (M35-002).


### [references.md]

## M35 — Rasmiy manbalar (References)

> Hammasi Tier A (Telegramning oʻz hujjatlari, qoʻllanma sahifalari va
> rasmiy blogi). Registrda: `ASSETS/sources.csv`.
>
> **`[DOC-ONLY]` va H1:** hech qanday hujjat **yuklanmadi, koʻrsatilmadi,
> tavsiflanmadi**; Passport sozlamalari **ochilmadi**; verifikatsiya uchun
> **ariza berilmadi**; `@VerifyBot` ga **yozilmadi**; 2SV paroli
> **soʻralmadi va oʻzgartirilmadi**.
> **H6:** fishing qismi **himoyaviy**.

### VR-056 qoidasi: oldindan tekshiruv

Kartalar yozilishidan **oldin** registr tekshirildi:

| Tekshiruv | Natija |
|---|---|
| `limits.csv` da `module = M35` | **0** yozuv |
| `sources.csv` da `used_in_modules` ichida M35 | **0** yozuv |

Ya’ni M35 — **haqiqatan** boʻsh sahifadan boshlangan modul (M34 dan
farqli: u yerda **besh** manba allaqachon bor edi). Passport boshqa
modullarda faqat **stub** sifatida eslatilgan: **M21-013** (API lar
jadvali) va **M02-023** (E2E qamrovi, SRC-006 orqali).

### Yangi manbalar

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-104 | https://core.telegram.org/api/passport | Passport ning **oqimi va soʻrov tizimi**: ta’rif · sakkiz qadamli oqim · `tg://passport` URI va **yetti** parametri (`payload` **deprecated**) · `scope` tuzilmasi (`d`/`v=1`, **13** element kodi, `idd`/`add` aliaslari, **OneOfSeveral**, `s`/`t`/`n` flaglari) · **13** `secureValueType*` konstruktori va **ruxsat etilgan maydonlar jadvali** · metodlar (`getAuthorizationForm`, `acceptAuthorization`, `users.setSecureValueErrors`) · bot tomoni (`messageActionSecureValuesSentMe`, «Authorize») · **toʻqqizta** xato konstruktori va **«resend bloklanadi»** qoidasi · **10 MB** JPG · toʻldirish **32–255** · «raw binary, not hexits» · **«parol oʻchirilsa ma’lumot yoʻqoladi»** | Oʻqildi 2026-11-27 (HTTP 200, «Telegram passport»). **28 813** belgi — **toʻliq** soʻzma-soʻz |
| SRC-105 | https://core.telegram.org/passport/encryption | **Shifrlash dizayni**: E2E da’vosi va «server … can’t decipher» · **uch qatlamli** sir (`passport_secret` / `data_secret` / `credentials_secret`), har biri **32 bayt**, mod-255 yigʻindisi **239** · **PBKDF2-HMAC-SHA512 100 000** iteratsiya, server tuzi **8** bayt, mijoz tuzi **32** bayt · **AES256-CBC**, kalit **32** / IV **16** · barmoq izi **8** bayt · **RSA OAEP** · eski `securePasswordKdfAlgoSHA512` · **nonce ni server koʻrmaydi** · **oʻchirish** metodlari (`getAllSecureValues`, `getSecureValue`, `deleteSecureValue`) | Oʻqildi 2026-11-27 (HTTP 200, «Telegram Passport Encryption Details»). **30 430** belgi — **toʻliq**. **URL havoladan** olindi (SRC-104 dan, VR-044) |
| SRC-106 | https://telegram.org/verify | **Verifikatsiya qoidalari**: kimga beriladi va **foydalanuvchi akkauntlariga berilmasligi** · **2 / 7** platforma va bio havolasi · **Wikipedia** istisnosi (**1** ta) · tashkilot uchun **veb-sayt** · **2** matbuot maqolasi va afzal shartlar · **`@VerifyBot`** · belgining **qayerda** koʻrinishi · **«not an endorsement»**, **«no additional abilities»**, **nom qotib qolishi** va `/unverify` · **uchinchi tomon verifikatsiyasining** butun mexanizmi (tasdiqlangan bot sharti · unikal **solid-color** ikonka · «Bot Profile > Verify Accounts» · qayta bosib olib tashlash · Bot API · **«Only Telegram»** farqi · verifikator statusini yoʻqotish) | Oʻqildi 2026-11-27 (HTTP 200, «**Page Verification Guidelines**»). **8 744** belgi — **toʻliq**. **URL havoladan** olindi (M34 ning havola roʻyxatidan) |
| SRC-107 | https://telegram.org/blog/star-messages-gateway-2-0-and-more | Rasmiy blog: **kontaktni tasdiqlash** paneli — «Clear **indicators** showing whether the user is an **official** account, has **third-party verification**, or is just a **regular** user». Bu — SCAM/FAKE **yorligʻiga** eng yaqin rasmiy matn, lekin u **koʻrsatkich**, yorliq emas (M35-023) | Oʻqildi 2026-11-27 (HTTP 200). **11 899** belgi — toʻliq. Anchor `#know-whos-messaging-you-with-contact-confirmation` **mavjudligi tekshirildi** |

### Qayta ishlatilgan manbalar

| ID | M35 da nima uchun |
|---|---|
| **SRC-097** (`bots/api`) | **Bot API tomoni:** `PassportData` · `EncryptedPassportElement` · `PassportFile` (`file_size`, `file_date`) · `EncryptedCredentials` (`secret` — «encrypted with the bot’s **public RSA key**») · `setPassportDataErrors` va **toʻqqizta** `PassportElementError` kichik turi. Hamda **faollik signali**: boʻlim **bor**, Bot API **10.5** (2026-11-22) yangiliklarida Passport **eslatilmaydi** |
| **SRC-004** (`telegram.org/faq`) | FAQ ning Passport boʻlimi (ta’rif va «real-world ID») · **`@NoToScam`** xabar qilish yoʻli · «spot scams before you reply» · `birthday` maydoni (yosh tekshiruvi **emas**) · «limited»/«frozen» (→M24). **133 187** belgi — **toʻrt** boʻlakda toʻliq soʻzma-soʻz |
| **SRC-058** (`telegram.org/faq_spam`) | `@SpamBot` va cheklov mexanizmi — **yorliq emas** (M35-023 qidiruvida) |
| **SRC-015** (`telegram.org/safety`) | SCAM/FAKE qidiruvida qamrab olingan (natija: **topilmadi**) |

### Metodologiya: VR-053 va VR-059 qoidalari qoʻllanildi

**Oʻqilgan belgi oraliqlari:**

| Sahifa | Hajmi | Soʻzma-soʻz oʻqilgan |
|---|---|---|
| `api/passport` | 28 813 | **toʻliq** |
| `passport/encryption` | 30 430 | **toʻliq** |
| `telegram.org/verify` | 8 744 | **toʻliq** |
| `telegram.org/faq` | 133 187 | **toʻliq** (4 boʻlak) |
| `telegram.org/faq_spam` | 5 970 | **toʻliq** |
| `telegram.org/safety` | 5 876 | **toʻliq** |
| blog (SRC-107) | 11 899 | **toʻliq** |
| `core.telegram.org/api` (indeks) | 27 573 | **toʻliq** |
| `bots/api` | 640 107 | qismlar (Passport boʻlimi **toʻliq**, ~130 belgi tashqarida) |

**VR-059 qoidasi (yangi):** har «topilmadi» xulosasi **qidirilgan
atamalar** bilan birga yozildi. Jami **uch** manfiy natija shunday
rasmiylashtirildi: ruxsatni bekor qilish (7 atama) · SCAM/FAKE
(10 atama) · yosh/shaxs tekshiruvi (14 atama).

**Qisqartma ishlatilmadi:** `bots/api` uchun vosita bir boʻlakda
«PassportData: **Absent**» degan **xato** xulosa bergan — u **inkor
etildi**, boʻlim soʻzma-soʻz topildi (VR-053 ning aynan shu naqshi
**ikkinchi marta** takrorlandi).

### Faollik holati — kuzatilgan signallar (§15 talabi)

§15 «verify whether the feature is **still active** and where» deb
talab qiladi. Toʻliq jadval **M35-002** da. Qisqasi:

| Tirik ekanini koʻrsatadigan | Shubha qoldiradigan |
|---|---|
| Ikki sahifa ochiladi (HTTP 200) | Sahifalarda **sana yoʻq** |
| API indeksidan **havola** qilinadi («Other articles») | **Changelog yoʻq** |
| Bot API da **beshta** tur + **toʻqqizta** xato turi bor | Bot API **10.2–10.5** yangiliklarida Passport **eslatilmaydi** |
| Eskirish belgisi **yoʻq** (12 atama qidirildi) | — |

**«Deprecated» faqat ikki joyda** va **funksiyaga tegishli emas:**
`payload` **parametri** (Passport **1.0** dan) va `securePasswordKdfAlgoSHA512`
(**legacy clients**).

**Xulosa:** «hujjat jihatidan tirik» — **ha**; «faol qoʻllab-quvvatlanadi»
— **aytib boʻlmaydi** [NOT VERIFIED·E5].

### Tasdiqlangan (E2)
Passport ta’rifi va E2E da’vosi · sakkiz qadamli oqim va **xizmatning**
maxfiylik siyosati · `tg://passport` va yetti parametr ·
`payload` ning **deprecated** ligi · `scope` ning `d`/`v=1` tuzilmasi,
**13** element kodi, `idd`/`add`, **OneOfSeveral**, `s`/`t`/`n` ·
**13** hujjat turi va maydonlar jadvali · uchta metod va bot tomoni ·
**toʻqqizta** xato konstruktori va «**until all errors are fixed**» ·
**uch qatlamli** sir va **32 bayt / 239** shakli ·
**«parol oʻchirilsa hammasi yoʻqoladi»** · **PBKDF2-HMAC-SHA512 100 000**,
tuzlar **8** va **32** bayt · **AES256-CBC**, kalit **32** / IV **16** ·
barmoq izi **8** bayt · **RSA OAEP** · eski KDF · **nonce** ning ikki
talabi va **server uni koʻrmasligi** · «raw binary, not hexits» va Bot
API ning **base64** farqi · toʻldirish **32–255** va birinchi bayt
qoidasi · kredensiallar **JSON**, TL emas · **10 MB** JPG ·
oʻchirishning **tur boʻyicha** ishlashi · Bot API ning **beshta** turi
va `secret` ning RSA bilan shifrlanishi · verifikatsiyaning **barcha**
shartlari (**2/7**, Wikipedia **1**, **2** maqola, `@VerifyBot`) ·
uchta chegara (**endorsement emas**, imkoniyat yoʻq, nom qotadi) ·
`/unverify` · belgining uch joyda koʻrinishi · **uchinchi tomon
verifikatsiyasining** butun mexanizmi va **«Only Telegram»** farqi ·
verifikator statusini yoʻqotish · `@NoToScam` · kontaktni tasdiqlash
**koʻrsatkichlari**.

### NOT VERIFIED — 7 band

Toʻliq jadval **M35-026** da. Uchtasi **qidirilgan atamalar** bilan:

| № | Nima | Qidirilgan atamalar |
|---|---|---|
| 1 | **Xizmat ruxsatini bekor qilish** | `revoke` · `revoked` · `revocation` · `revoking` · `withdraw` · `unlink` · `disconnect` |
| 2 | **SCAM / FAKE yorliqlari** | `scam` · `scammer` · `SCAM` · `fake` · `FAKE` · `fraud` · `impersonat` · `pretending` · `label` · `badge` |
| 3 | **Yosh / shaxs tekshiruvi** | `age` · `age verification` · `age check` · `underage` · `minor` · `18+` · `adult` · `date of birth` · `birth` · `identity` · `identity verification` · `ID` · `passport` · `KYC` · `document` |

Qolgan toʻrttasi: funksiyaning **faol qoʻllab-quvvatlanishi** ·
`data` ichidagi JSON **maydonlari** (Manual da) · interfeysdagi
**koʻrinishi** (E1 yoʻq) · uchinchi tomon verifikatorlarining
**roʻyxati**.

### Hujjatdagi nomuvofiqliklar (§5.7 — ikkisi ham yozildi)
1. Yaxlitlik xeshi: `api/passport` **`SHA256(credentials_data)`**,
   `passport/encryption` **`SHA256(credentials)`**.
2. `secureValueTypeDriverLicense` konstruktor ID si: **`#6e425c4`** va
   **`#06e425c4`** (bir xil qiymat, yetakchi nol).
3. `passport/encryption` kredensiallar «through the **Bot API**» deydi,
   lekin sxemada **MTProto** ning `secureCredentialsEncrypted` i
   koʻrsatilgan — ifoda **aralash**.

### E1 yoʻq — sabablari
| Sabab | Qoida |
|---|---|
| Passport maydonlarini ochish **hujjat ma’lumotini** koʻrsatadi | **H1** · `[DOC-ONLY]` |
| Hujjat yuklash | **H1** — qat’iy taqiq |
| Verifikatsiya arizasi / `/unverify` | **T2** |
| 2SV ni oʻchirib sinash | **T3** + ma’lumotni **yoʻqotadi** |
| Boshqalarning «tasdiqlangan» holatini yozib olish | **H7** |

Kuzatish mumkin boʻlgan joylar **mashq** sifatida yozildi: sozlamalar
sahifasini **oʻqish** (T0), tasdiqlangan kanallarning belgisini
**kuzatish**, uchinchi tomon ikonkasini **farqlash**, va ilovada
SCAM/FAKE yozuvi bor-yoʻqligini **tekshirish** — oxirgi ikkitasi
M35-026 ning 2 va 7-bandlarini yopishi mumkin.

### Havoladan topilgan, lekin **oʻqilmagan**
`core.telegram.org/passport` (**Passport Manual** — `PersonalDetails`,
`IdDocumentData`, `ResidentialAddress` maydonlari shu yerda; M42/M43
nomzodi) · `core.telegram.org/passport/example` · `bots/api#verifyuser` ·
`telegram.org/tos` (SCAM/FAKE uchun keyingi nomzod) · `t.me/VerifyBot` ·
`t.me/notoscam` · `api/layers` · `bots/api-changelog` ·
`telegram.org/blog/collectible-gifts-and-more` (uchinchi tomon
verifikatsiyasi e’loni — mazmuni SRC-106 da toʻliqroq).



---

