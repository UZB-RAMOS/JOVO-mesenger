# M02 — Maxfiylik va Xavfsizlik (Privacy & Security)

> Tekshirilgan: Telegram Desktop **v7.4.4 x64** (Windows) · hujjatlar: **2026‑11‑24** · imlo: prompt section 10 (oʻ/gʻ).
> Status: **IN PROGRESS** (Stage 2 · B1). Kartalar: `features.md`. Dalil: E1 (ilova) + E2 (TG/privacy, TG/faq).

## Bu modul nima haqida?
Ikki narsa: **maxfiylik** (kim sizning ma’lumotingizni koʻradi/yozadi) va **xavfsizlik** (akkauntga kirishni himoyalash). Eng muhim tamoyil: **nima himoyalanadi va nima himoyalanmaydi**ni aniq bilish.

## Asosiy tushuncha: Bulut vs Yashirin chat
- **Bulut chatlari** serverda **shifrlangan** holda saqlanadi va barcha qurilmalardan ochiladi — qulay, lekin E2E emas (Telegram infratuzilmasi ichida). [E2|SRC-006]
- **Yashirin chatlar** faqat ikki qurilma orasida E2E — Telegram oʻqiy olmaydi, saqlamaydi. [E2|SRC-006]
- **Mahalliy parol (passcode)** ≠ **bulut parol (2SV)**: birinchisi qurilmani, ikkinchisi akkauntni himoya qiladi. [E1]

## Darslik — Boshlangʻich: maxfiylikni koʻrish
1. `☰ › Settings › Privacy and Security` ni oching. [E1]
2. **Privacy** boʻlimida har bir element yonida qiymat bor: *Everybody / My contacts / Nobody*. [E1]
3. Kamida shularni koʻring: `Last Seen & Online`, `Phone number`, `Profile photos`, `Messages`. [E1]
4. **Esc/Back** bilan chiqing — hozircha oʻzgartirmang.
**Kutilgan natija:** kim nimani koʻrishini bilasiz. **Tekshirish:** har element uchun qiymat koʻrinadi.

## Darslik — Oʻrta: himoyani baholash
1. `… › Security` boʻlimini koʻring: **Two‑Step Verification** (yoqilganmi?), **Local passcode**, **Active sessions** (nechta?). [E1]
2. **Active sessions**’da notanish qurilma boʻlsa — bu xavf signali.
3. **2SV** yoqilgan boʻlsa, raqamingizni egallab olgan odam ham parolsiz kira olmaydi. [E2|SRC-004]
**Kutilgan natija:** akkaunt himoyasining kuchli/zaif tomonini bilasiz. **Tekshirish:** 2SV holati "On/Off" koʻrinadi.

## Darslik — Ilgʻor: metadata va E2E
1. **Metadata:** Telegram xavfsizlik uchun IP, qurilma, username tarixini **maksimum 12 oy** saqlashi mumkin. [E2|SRC-006]
2. **Yashirin chat** — maxfiy suhbat uchun; u bulutda saqlanmaydi, faqat oʻsha qurilmada. [E2|SRC-006]
3. **Qonun:** ma’lumot faqat rasmiy sud soʻrovi asosida berilishi mumkin (IP+telefon). [E2|SRC-006]
**Kutilgan natija:** Telegram nimani koʻradi/saqlaydi va chegaralarini tushunasiz.

## Keng tarqalgan xatolar va professional maslahatlar
- **Xato:** passcode’ni akkaunt paroli deb oʻylash. Passcode faqat qurilmani bloklaydi. [E1]
- **Xato:** 2SV’siz ishonish. 2SV — raqam oʻgʻirlanishiga qarshi asosiy himoya.
- **Maslahat:** `Messages`/`Invites` ni *My contacts* ga qoʻyish spam va notanish qoʻshishlardan himoya qiladi (CR orqali).
- **Maslahat:** `Active sessions`’ni vaqti‑vaqti bilan koʻrib turing.

## Bogʻliq modullar
- Akkaunt/profil kirish nuqtalari → **M01** · Auto‑delete (per chat) → **M03**
- 2SV/SRP, QR‑login, passkey texnik oqimi → **M34** · MTProto/E2E arxitekturasi → **M41**
- Tahdid modeli (fishing, SIM‑swap, scam) → **M45**

## Rasmiy manbalar
`references.md`: TG/privacy [SRC-006], TG/faq [SRC-004], (keyin: CORE/api/end-to-end, CORE/api/srp, CORE/api/passkeys).
