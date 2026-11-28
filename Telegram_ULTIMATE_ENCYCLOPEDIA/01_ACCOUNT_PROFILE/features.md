# M01 — Feature cards (Akkaunt va Profil)

> Tekshirilgan: Telegram Desktop **v7.4.4 x64** (Windows) · hujjatlar: **2026‑11‑24** · imlo: prompt section 10 (oʻ/gʻ).
> Windows = **E1** (ilovada koʻrilgan). Krossplatforma faktlar `telegram.org/faq` [E2|SRC-004] dan; koʻrsatilmagan hollarda **NOT VERIFIED·E5**.
> Shaxsiy qiymatlar (ism/telefon/username/bio/sana) bu faylda **yoʻq** (H7) — faqat `REPORTS/` (CONFIDENTIAL).

## A. Akkaunt ma’lumotlari

### M01-001 · Foydalanuvchi nomi (Username)
**Xavf:** T2 · **Holat:** REVIEWED
**Nima bu?** Profilingizning ommaviy manzili (`@nom`); sizni Global Qidiruvda topish imkonini beradi va raqamsiz yozish imkonini beradi. [E2|SRC-004]
**Qoidalar:** faqat `a–z`, `0–9` va pastki chiziq (`_`); katta‑kichik harf farqsiz, lekin yozuvingiz saqlanadi. [E2|SRC-004] Minimal uzunlik — FAQ’da koʻrsatilmagan (NOT VERIFIED).
**Qayerda?** Windows: `Settings › My Account` (@nom + QR) [E1] · t.me: `t.me/<nom>` chatni ochadi [E2|SRC-004]
**Ochirish:** Settingsda boʻsh username saqlasangiz, nom oʻchadi; mavjud suhbatlar oʻzgarmaydi. [E2|SRC-004]
**Maxfiylik:** telefonni yashiradi; lekin nom ommaviy — kim yozishini `Messages` boshqaradi (→M02). [E1]
**Platformalar**
| | Windows | macOS/Linux | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E1 | AVAILABLE·E2\|SRC-004 | AVAILABLE·E2\|SRC-004 | AVAILABLE·E2\|SRC-004 | AVAILABLE·E2\|SRC-004 |
**Tekshiruv:** My Account ochildi, @nom+QR koʻrindi; oʻzgartirilmadi. [E1] · **Bogʻliq:** M01-007, M02

### M01-005 · Telefon raqami (Phone Number)
**Xavf:** T3 (oʻzgartirish/DOC‑ONLY) · **Holat:** REVIEWED
**Nima bu?** Akkauntingiz asosidagi raqam — "har bir telefon raqami — alohida akkaunt". [E2|SRC-004]
**Qayerda?** Windows: `Settings › My Account` ("… Mobile") [E1]
**Maxfiylik:** kim koʻrishi `Phone number` maxfiyligi (joriy: My contacts → M02). [E1]
**Platformalar:** AVAILABLE·E1 (Windows) · boshqalar AVAILABLE·E2|SRC-004
**Bogʻliq:** M01-010 (raqam oʻzgartirish) · M02

### M01-006 · Ism (First / Last Name)
**Xavf:** T2 · **Holat:** DRAFT
**Nima bu?** Profilda koʻrinadigan ism; tahrir — profil tepasidagi qalam. [E1]
**Qayerda?** Windows: `Settings › My Account` (qalam) [E1]
**Platformalar:** AVAILABLE·E1 (Windows) · boshqalar NOT VERIFIED·E5

### M01-007 · QR‑kod va profil havolasi (t.me)
**Xavf:** T0 (koʻrish) · **Holat:** REVIEWED
**Nima bu?** `t.me/<nom>` havolasi va QR orqali profilni ulashish. `t.me/+<raqam>` koʻrinishi ham bor, lekin faqat maxfiylik ruxsat bersa ishlaydi. [E2|SRC-004]
**Qayerda?** Windows: `Settings › My Account` (username yonida QR) [E1]
**Platformalar:** AVAILABLE·E1 (Windows) · boshqalar AVAILABLE·E2|SRC-004

### M01-008 · Bir necha akkaunt (Multiple Accounts)
**Xavf:** T2 · **Holat:** REVIEWED
**Nima bu?** Bir ilovada bir necha akkauntga kirib, ular orasida **chiqmasdan** almashtirish. [E2|SRC-004]
**Qayerda?** Windows: bosh menyu (☰) yuqorisidagi chevron [E1]
**Limit:** bir vaqtda nechta akkaunt — FAQ’da son koʻrsatilmagan → `LIM‑###` NOT VERIFIED.
**Platformalar:** AVAILABLE·E1 (Windows) · boshqalar AVAILABLE·E2|SRC-004

### M01-009 · Akkauntni oʻchirish (Delete Account) `[DOC-ONLY]`
**Xavf:** T3 — **men bajarmayman**, faqat hujjatlayman (H2). · **Holat:** REVIEWED
**Nima bu?** Akkauntni butunlay oʻchirish: `https://telegram.org/deactivate`. [E2|SRC-005] Hamma xabar va kontakt **butunlay** oʻchadi; yaratgan guruh/kanallaringiz yaratuvchisiz qoladi, adminlar huquqi saqlanadi; amal Telegram orqali tasdiqlanadi va **qaytarilmaydi**. [E2|SRC-004]
**Maslahat:** kodni SMS emas, Telegram yuboradi; nomobil brauzer tavsiya etiladi. [E2|SRC-004]
**Platformalar:** web orqali (barcha) AVAILABLE·E2|SRC-005

### M01-010 · Telefon raqamini oʻzgartirish (Change Number) `[DOC-ONLY]`
**Xavf:** T3 · **Holat:** REVIEWED
**Nima bu?** Raqamni oʻzgartirib, **hammasini** saqlash — kontaktlar, bulut xabarlari, media, Yashirin chatlar. [E2|SRC-004]
**Qayerda?** `Settings › (telefon raqami) › Change Number`. Agar maqsadli raqamda boshqa akkaunt boʻlsa, avval oʻshani oʻchirish kerak. [E2|SRC-004]
**Platformalar:** AVAILABLE·E2|SRC-004

### M01-011 · Avto‑oʻchirish / self‑destruct (Automatic Account Deletion)
**Xavf:** T3 (muddat oʻzgartirish) · **Holat:** REVIEWED
**Nima bu?** Uzoq vaqt kirmasangiz, akkaunt bulut ma’lumotlari bilan oʻchadi. **Default: 18 oy.** [E2|SRC-004] Muddat Settingsda oʻzgartiriladi. (Sizning joriy qiymatingiz → `REPORTS/`.)
**Qayerda?** Windows: `Settings › Privacy and Security › Delete my account (If away for…)` [E1]
**Platformalar:** AVAILABLE·E1 (Windows) · boshqalar AVAILABLE·E2|SRC-004 · **Egasi:** M02

## B. Profil bezaklari

### M01-002 · Profil rasmi (Profile Picture)
**Xavf:** T2 · **Holat:** DRAFT
**Nima bu?** Profil uchun rasm/video; tahrir — avatar + qalam. [E1]
**Qayerda?** Windows: `Settings › My Account` [E1]
**Maxfiylik:** `Profile photos` (joriy: Everybody → M02). [E1]
**Platformalar:** AVAILABLE·E1 (Windows) · boshqalar NOT VERIFIED·E5 · **Bogʻliq:** M12

### M01-003 · Bio (Bio)
**Xavf:** T2 · **Holat:** DRAFT
**Nima bu?** Profildagi qisqa tavsif. [E1] Uzunlik limiti (Premium farqi?) — NOT VERIFIED (`LIM‑###`).
**Qayerda?** Windows: `Settings › My Account › Bio` [E1]
**Maxfiylik:** `Bio` (joriy: Everybody → M02). [E1]
**Platformalar:** AVAILABLE·E1 (Windows) · boshqalar NOT VERIFIED·E5

### M01-004 · Tugʻilgan kun (Birthday)
**Xavf:** T2 · **Holat:** DRAFT
**Nima bu?** Profilga qoʻyiladigan tugʻilgan sana. [E1]
**Qayerda?** Windows: `Settings › My Account › Birthday` [E1]
**Maxfiylik:** `Birthday` (joriy: My contacts → M02). Xavf: ommaviy boʻlsa — ijtimoiy injiniring. [E1]
**Platformalar:** AVAILABLE·E1 (Windows) · boshqalar NOT VERIFIED·E5

### M01-012 · Emoji status (Emoji Status)
**Xavf:** T2 · **Holat:** DRAFT
**Nima bu?** Ism yonida koʻrinadigan emoji holat (koʻpi Premium). [E1]
**Qayerda?** Windows: bosh menyu "Set Emoji Status" [E1]
**Platformalar:** AVAILABLE·E1 (Windows) · boshqalar NOT VERIFIED·E5 · **Bogʻliq:** M14, M10 (Premium)

### M01-013 · Profil rangi / foni / havolalari (Profile Color / Background / Links) `NOT VERIFIED`
**Holat:** NOT VERIFIED — edit‑profil formasi **ochilmadi** (Stage 1). E1 bilan tasdiqlash uchun formani faqat‑oʻqish ochish kerak yoki E2 (TG rasmiy sahifasi).
**Platformalar:** barcha NOT VERIFIED·E5 → `REPORTS/missing_features.md`

## C. Storylar → M12 (stub)

### M01-014 · Storylar (stub → M12)
Story Archive (E1), +Add Album (E1), Highlights (E1) — profil ostida koʻrildi. Toʻliq tavsif: **M12**. Bu yerda faqat kirish nuqtasi; takrorlanmaydi.

## D. Akkaunt xavfsizligi → M02 (stub)

### M01-015 · Kirish xavfsizligi (stub → M02)
`Settings › Privacy and Security › Security`: Two‑Step Verification = **On** [E1]; Passkeys = Off [E1]; Local passcode = Off [E1]; Login Email bor [E1]; Active sessions = 2 [E1]. 2SV: login SMS kod + parol, yoʻl `Settings › Privacy and Security › 2‑Step Verification`, recovery email ixtiyoriy [E2|SRC-004]. Toʻliq: **M02**; texnik oqim: M34; tahdid modeli: M45.

## E. Kontaktlar

### M01-016 · Bloklangan foydalanuvchilar (stub → M02)
`Settings › Privacy and Security › Blocked users` — roʻyxat (joriy son → REPORTS). [E1] Toʻliq: M02.

### M01-017 · Kontaktlar (Contacts)
**Xavf:** T0 (koʻrish) · **Holat:** DRAFT
Kirish: bosh menyu `Contacts`. [E1] Kontakt qoʻshish `[TEST‑ACCT]`, oʻchirish `[DOC‑ONLY]`. "Suggest frequent contacts" (ON) — tez‑tez yoziladigan kontaktlarni tavsiya qiladi [E1].
**Platformalar:** AVAILABLE·E1 (Windows) · boshqalar NOT VERIFIED·E5

## F. Akkauntni boshqarish

### M01-018 · Akkaunt qoʻshish/almashtirish/chiqish (Add/Switch/Log out)
**Xavf:** Add/Switch = T2; Log out = T3 `[DOC-ONLY]` · **Holat:** DRAFT
Add/Switch — bosh menyu header chevron [E1]. Chiqmasdan almashtirish mumkin, bitta ilova bir necha akkauntga kirgan boʻlishi mumkin [E2|SRC-004]. Log out = DOC‑ONLY (men bajarmayman). Manage Devices → Active sessions (M02).
**Platformalar:** AVAILABLE·E1 (Windows) · boshqalar AVAILABLE·E2|SRC-004

---
**Seed qamrovi:** A–F dagi asosiy seedlar kartalangan yoki stub/NOT VERIFIED bilan qayd etilgan. Tekshirilmaganlar → `REPORTS/missing_features.md`.
