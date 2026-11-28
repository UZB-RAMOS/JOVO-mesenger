# M02 — Feature cards (Maxfiylik va Xavfsizlik)

> Tekshirilgan: Telegram Desktop **v7.4.4 x64** (Windows) · hujjatlar: **2026‑11‑24** · imlo: prompt section 10 (oʻ/gʻ).
> Qiymatlar Windowsda **E1** (Stage 1). Siyosat/himoya faktlari `telegram.org/privacy` [E2|SRC-006] va `telegram.org/faq` [E2|SRC-004] dan.
> Shaxsiy qiymatlar (email, bloklangan roʻyxat a’zolari) bu faylda **yoʻq** (H7) — faqat `REPORTS/`.
> Har bir boshqaruv uchun: **nima himoyalanadi** va **nima himoyalanmaydi**.

## Qisqa model: Bulut chatlari vs Yashirin chatlar
- **Bulut chatlari (default):** serverda **kuchli shifrlangan** holda saqlanadi; shifr kalitlari turli yurisdiksiyadagi bir necha data‑markazda; istalgan qurilmadan ochiladi. Oʻzbekistonda roʻyxatdan oʻtganlar ma’lumoti Niderlandiya data‑markazlarida saqlanadi. [E2|SRC-006]
- **Yashirin chatlar (Secret Chats):** **uchdan‑uchgacha (E2E)** — faqat siz va suhbatdoshda kalit; Telegram oʻqiy olmaydi, serverda saqlamaydi, kim‑kimga‑qachon logini yuritmaydi; faqat **oʻsha qurilmada** ochiladi (bulutda yoʻq). [E2|SRC-006]
- Maxfiylik boshqaruvlari **kim koʻrishi/yozishi**ni belgilaydi — lekin bulut kontenti baribir serverda (E2E emas).

---

## A. Maxfiylik boshqaruvlari (kim koʻradi / yoza oladi)
Variantlar odatda: **Everybody / My contacts / Nobody** (+ Exceptions). Joriy qiymatlar — E1 (sizning tanlovingiz).

### M02-001 · Oxirgi marta koʻrilgan va onlayn (Last Seen & Online)
Kim sizning "oxirgi marta"/onlayn holatingizni koʻradi. Joriy: **My contacts** [E1]. **Himoyalanadi:** faolligingiz notanishlardan yashirinadi. **Himoyalanmaydi:** siz yashirsangiz, taxminiy holat (yaqinda/bir hafta ichida) koʻrinishi mumkin; oʻzaro — boshqalarnikini ham koʻrmaysiz. **Yoʻl:** `Settings › Privacy and Security › Last Seen & Online` [E1]

### M02-002 · Telefon raqami maxfiyligi (Phone Number)
Joriy: **My contacts** [E1]. `t.me/+<raqam>` havolasi faqat ruxsat bersangiz ishlaydi [E2|SRC-004]. Telefon — akkaunt identifikatori [E2|SRC-006]. **Yoʻl:** `… › Phone number`

### M02-003 · Profil rasmi maxfiyligi (Profile Photo)
Joriy: **Everybody** [E1]. **Himoyalanmaydi:** notanish ham rasmni koʻradi (Everybody boʻlsa).

### M02-004 · Bio maxfiyligi (Bio)
Joriy: **Everybody** [E1].

### M02-005 · Tugʻilgan kun maxfiyligi (Birthday)
Joriy: **My contacts** [E1].

### M02-006 · Uzatilgan xabarlar (Forwarded Messages)
Joriy: **Nobody** [E1]. **Himoyalanadi:** sizning xabaringiz boshqa joyga forward qilinsa, ismingizga havola qoʻyilmaydi (anonim koʻrinadi).

### M02-007 · Qoʻngʻiroqlar va P2P (Calls / Peer‑to‑Peer)
Joriy: **My contacts** [E1]. P2P — toʻgʻridan‑toʻgʻri ulanishda IP suhbatdoshga koʻrinadi; relay orqali yashirinadi. Qoʻngʻiroq mazmuni E2E [E2|SRC-006].

### M02-008 · Ovozli/video xabarlar (Voice Messages)
Joriy: **Everybody** [E1]. (Cheklash ba’zan Premium — NOT VERIFIED.)

### M02-009 · Xabarlar — kim yoza oladi (Messages)
Joriy: **Everybody** [E1]. Bu "kim menga yoza oladi" boshqaruvi; pullik xabar (paid messages) shu yerda boʻlishi mumkin (†). **Maslahat:** spamni kamaytirish uchun **My contacts**.

### M02-010 · Sovgʻalar (Gifts) · M02-011 · Saqlangan musiqa (Saved Music) · M02-012 · Takliflar (Invites)
Joriy: hammasi **Everybody** [E1]. Invites — kim sizni guruh/kanalga qoʻsha oladi; **Nobody/My contacts** spamli qoʻshishdan himoya qiladi.

### M02-013 · Bloklangan foydalanuvchilar (Blocked Users)
`… › Blocked users` — roʻyxat (son → REPORTS, CONFIDENTIAL) [E1]. Bloklangan odam sizga yoza/qoʻngʻiroq qila olmaydi, oxirgi holatni koʻrmaydi.

### M02-014 · Istisnolar (Exceptions: Always/Never share) `stub`
Har bir maxfiylik qoidasida "doim ulash / hech qachon ulashma" istisnolari bor (alohida ochilmadi — NOT VERIFIED). [E1 umumiy]

---

## B. Xavfsizlik (Security)

### M02-015 · Ikki bosqichli tasdiqlash (Two‑Step Verification, 2SV)
Joriy: **On** [E1]. Yoqilsa, kirish uchun SMS kod **va** parol kerak; recovery email ixtiyoriy [E2|SRC-004]. **Himoyalanadi:** raqamingizni egallagan odam ham parolsiz kira olmaydi. Texnik (SRP) → **M34**. **Yoʻl:** `… › Two‑Step Verification`. **T3** — parol **men tomonimdan oʻrnatilmaydi** (H1/H2).

### M02-016 · Tiklash/Login email (Recovery / Login Email)
Joriy: oʻrnatilgan [E1]. Faqat **parolni tiklash kodi** uchun ishlatiladi; oʻzgartirguningizcha yoki akkaunt oʻchguncha saqlanadi [E2|SRC-006]. **T3** — men email mazmuniga tegmayman.

### M02-017 · Passkeylar (Passkeys)
Joriy: **Off** [E1]. Parolsiz, qurilma biometriyasi/PIN bilan kirish. Texnik → M34. **T3.**

### M02-018 · Mahalliy parol (Passcode Lock)
Joriy: **Off** [E1]. **Himoyalanadi:** ilovani shu qurilmada ochishni bloklaydi. **Himoyalanmaydi:** bu bulut parol (2SV) emas — serverdagi ma’lumotni himoya qilmaydi. **Yoʻl:** `… › Local passcode`.

### M02-019 · Faol seanslar (Active Sessions)
Joriy: **2** [E1]. Qaysi qurilmalar kirgani. Bittasini tugatish = **T2** (CR bilan); **hammasini** tugatish = **T3** (men bajarmayman). **Yoʻl:** `… › Active sessions`.

### M02-020 · Kirish kodlari (Login Codes) `[DOC-ONLY]`
Kirish paytida keladi; SMS emas, Telegram orqali [E2|SRC-004]. **Hech qachon oʻqilmaydi/soʻralmaydi** (H1). Fishing namunasi → M45.

### M02-021 · Avto‑oʻchirish (Automatic Account Deletion)
Default **18 oy** [E2|SRC-006] (sizning joriy qiymatingiz REPORTS’da). Faolliksiz muddatdan keyin akkaunt + bulut ma’lumoti oʻchadi. **Yoʻl:** `… › Delete my account (If away for…)`. **Egasi:** M01-011.

### M02-022 · Biometrik qulf / Shubhali kirish (Biometric / Suspicious Login) `NOT VERIFIED`
Desktopda alohida koʻrinmadi (ehtimol MOBILE / passcode ichida) → `REPORTS/missing_features.md`.

---

## C. Yashirin chatlar va E2E (Secret Chats)

### M02-023 · Yashirin chat va uchdan‑uchgacha shifrlash (Secret Chats / E2E)
E2E quyidagilarni qamraydi: yashirin chat xabarlari, media/fayllar, **qoʻngʻiroq mazmuni**, Telegram Passport ma’lumoti [E2|SRC-006]. Qurilmada shifrlanadi; kalit faqat siz va suhbatdoshda. Telegram oʻqiy olmaydi, serverda saqlamaydi. Qurilmaga bogʻliq (bulutda yoʻq). Har media uchun alohida kalit. Self‑destruct taymeri **oʻqilganda** boshlanadi [E2|SRC-006]. Forward qilib boʻlmaydi [E2|SRC-004]. Texnik → M34/M41; tahdid → M45.

**Nima himoyalanadi / himoyalanmaydi**
| | Bulut chat | Yashirin chat (E2E) |
|---|---|---|
| Serverda saqlanadi | Ha (shifrlangan) | Yoʻq |
| Telegram oʻqiy oladimi | Yoʻq (kalit alohida DC’larda) | Yoʻq (kalit faqat qurilmada) |
| Qurilmalararo kirish | Ha | Yoʻq (bitta qurilma) |
| Self‑destruct / forward yoʻq | Qisman | Ha / forward yoʻq |

---

## D. Metadata va qonun

### M02-024 · Metadata va saqlash muddati (Metadata & Retention)
Xavfsizlik/anti‑spam uchun: **IP**, qurilmalar, Telegram ilovalari, username oʻzgarishlari tarixi yigʻilishi mumkin — **maksimum 12 oy** saqlanadi [E2|SRC-006]. Kontaktlar: Telegramdagi kontaktning raqami+ismi saqlanadi; sinxronni toʻxtatish/oʻchirish mumkin [E2|SRC-006].

### M02-025 · Qonun idoralari bilan ulashish (Law Enforcement) `[DOC-ONLY]`
Telegram ma’lumotni faqat **rasmiy sud soʻrovi** asosida (ToS buzgan jinoiy ishda gumonlanuvchi) beradi; bersa — **IP va telefon** oshkor etilishi mumkin; shaffoflik hisoboti har 3 oyda `t.me/transparency` [E2|SRC-006]. Ma’lumot Telegram guruh kompaniyalari (BVI, Dubay) ichida uzatilishi mumkin [E2|SRC-006].

---
**Seed qamrovi:** M02 asosiy seedlari (Last Seen..Invites, 2SV..Suspicious login, Secret Chats) kartalangan yoki stub/NOT VERIFIED. Tekshirilmaganlar → `REPORTS/missing_features.md`. Auto‑Delete (per‑chat) → M03.
