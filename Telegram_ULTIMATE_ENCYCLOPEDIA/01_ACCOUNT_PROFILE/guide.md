# M01 — Akkaunt va Profil (Account & Profile)

> Tekshirilgan: Telegram Desktop **v7.4.4 x64** (Windows) · hujjatlar oʻqilgan sana: **2026‑11‑24** · imlo: yangi islohot alifbosi (Oʻ Gʻ Sh Ch).
> Status: **IN PROGRESS** (Stage 2 · B1). Feature cardlar: `features.md`. Mashqlar: `practical_examples.md`. Test: `quiz.md`.

## Bu modul nima haqida?
Akkaunt va profil — sizning Telegramdagi **shaxsingiz** va unga **kirish**ini boshqaradigan hamma narsa: telefon raqami, ism, foydalanuvchi nomi (username), profil rasmi, bio, tugʻilgan kun, QR‑kod, bir necha akkaunt, hamda akkauntga kirish xavfsizligi (bu D qismi → M02’da chuqur yoritiladi).

Bu yerda **asosiy e’tibor** — profilni koʻrish va boshqarish. Xavfsizlik (2SV, seanslar, parol) → **M02**, Storylar → **M12**. Ularni bu modul faqat **havola** qiladi, takrorlamaydi.

## Qamrov (Stage 1 inventarizatsiyasidan, E1)
Windowsda koʻrilgan asosiy joylar (hammasi faqat‑oʻqish kuzatildi, hech narsa oʻzgartirilmadi):
- **Profil ma’lumotlari:** `Settings › My Account` — profil rasmi, ism, telefon (Mobile), **bio**, **username** (+QR), **tugʻilgan kun** (birthday). [E1]
- **Bosh menyu (☰):** My Profile, Contacts, Saved Messages, **Set Emoji Status**, akkaunt almashtirish (chevron). [E1]
- **Xavfsizlik va maxfiylik:** `Settings › Privacy and Security` (D va E qismlar uchun kirish nuqtasi → M02). [E1]

> Toʻliq coverage matritsa va joriy qiymatlar: `REPORTS/inspection_report.md` (CONFIDENTIAL).

---

## Darslik — Boshlangʻich
**Maqsad:** profilingizni koʻrish va asosiy maydonlarni tanish.
1. Telegram oynasining yuqori‑chap burchagidagi **☰** tugmasini bosing. [E1]
2. **Settings** ni oching. [E1]
3. Eng yuqorida ismingiz, telefon va **@username** koʻrinadi. Batafsil uchun **My Account** ga kiring. [E1]
4. Bu yerda koʻrasiz: **Profil rasmi**, **Ism**, **Phone** (Mobile), **Bio**, **Username** (yonida QR ikonkasi), **Birthday**. [E1]
5. Chiqish uchun **Back (←)** yoki **Esc**. Hech narsani oʻzgartirmang.

**Kutilgan natija:** profilingizdagi maydonlar roʻyxatini bilib oldingiz. **Tekshirish:** My Account sahifasida 6 ta maydon koʻrinadi.

## Darslik — Oʻrta
**Maqsad:** username va QR orqali profilni ulashish, bio va tugʻilgan kunni tushunish.
1. `Settings › My Account` da **Username** yonidagi **QR** ikonkasiga qarang — bu sizning profilingiz uchun QR‑kod/`t.me/<username>` havolasi. [E1]
2. **Username** — bu sizning omma uchun manzilingiz; uni bilgan har kim sizga yoza oladi (kim yoza olishini **Messages** maxfiyligi boshqaradi → M02). [E1]
3. **Bio** — qisqa tavsif; uni kim koʻrishini **Bio** maxfiyligi belgilaydi (joriy: Everybody → M02). [E1]
4. **Birthday** — profilda tugʻilgan kun; uni kim koʻrishi **Birthday** maxfiyligi bilan boshqariladi (joriy: My contacts → M02). [E1]

**Kutilgan natija:** profilingizning qaysi qismi kimga koʻrinishini tushundingiz. **Tekshirish:** `Privacy and Security` da har bir element uchun qiymat (Everybody/My contacts/Nobody) bor.

## Darslik — Ilgʻor
**Maqsad:** bir necha akkaunt va akkauntni himoyalash mantigʻi.
1. Bosh menyu (☰) yuqorisidagi **chevron** — bir necha Telegram akkauntini ulash va ular orasida almashtirish uchun. [E1]
2. Akkaunt **kirish** xavfsizligi profil emas, **M02** mavzusi: `Two‑Step Verification` (joriy: On), `Passkeys` (Off), `Local passcode` (Off), `Active sessions` (2), avto‑oʻchirish (24 oy). [E1]
3. **Tavsiya mantigʻi:** profil ommaviy boʻlgani uchun (username, rasm), kirish himoyasi kuchli boʻlish kerak — bu M02’da CR sifatida taklif qilinadi (avtomatik emas).

**Kutilgan natija:** profil (ommaviy shaxs) va kirish xavfsizligi (maxfiy himoya) farqini ajratasiz. **Tekshirish:** `Settings › Privacy and Security › Security` boʻlimida 2SV holati koʻrinadi.

---

## Keng tarqalgan xatolar va professional maslahatlar
- **Xato:** username’ni "parol" deb oʻylash. Username — ommaviy manzil, maxfiy emas. [E1]
- **Xato:** profilga koʻp shaxsiy ma’lumot (Toʻliq ism, tugʻilgan yil, aloqa) qoʻyish. Maxfiylik sozlamalari bilan cheklang.
- **Maslahat:** notanish odamlar sizga yozmasligi uchun `Messages` ni *My contacts* ga qoʻyish mumkin (M02, CR orqali).

## Bogʻliq modullar
- Xavfsizlik (2SV, seanslar, parol, passkey, bloklangan) → **M02**
- Storylar (arxiv, albom, highlight) → **M12**
- Emoji status, stikerlar → **M14** · Mavzu/tema, interfeys → **M16**

## Rasmiy manbalar
`references.md` ga qarang. Asosiy: TG/faq, TG/privacy (Stage 2’da E2 bilan boyitiladi).
