# M35 — TELEGRAM PASSPORT & IDENTITY · qoʻllanma

**Tekshirilgan:** hujjatlar 2026-11-27 · **Dalil:** E2
**Kartalar:** `features.md` (M35-001 … M35-026) · **Manbalar:** `references.md`

> **`[DOC-ONLY]` va H1.** Bu modulda hech qanday hujjat **yuklanmadi,
> koʻrsatilmadi yoki tavsiflanmadi**; Passport sozlamalari **ochilmadi**;
> verifikatsiya uchun **ariza berilmadi**. Fishing qismi **himoyaviy** (H6).

---

## Boshlangʻich — Passport nima (va nima emas)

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

### Funksiya hali ishlaydimi?
§15 shu savolni alohida talab qiladi. Javob **ikki qismli** (M35-002):

1. **Hujjat jihatidan tirik:** sahifalar ochiladi, API indeksidan havola
   qilinadi, Bot API da turlari **bor**, eskirish belgisi **yoʻq**.
2. **Lekin «faol qoʻllab-quvvatlanadi» deb aytib boʻlmaydi:** sahifalarda
   **sana yoʻq**, changelog **yoʻq**, Bot API ning oxirgi toʻrt nashrida
   Passport **eslatilmaydi**.

«Deprecated» soʻzi faqat **bitta parametr** (`payload`) va **eski KDF**
uchun ishlatilgan — **funksiyaning oʻzi uchun emas**.

### Uch fakt, ketma-ketlikda muhim
1. **Parol oʻchirilsa, ma’lumot yoʻqoladi.** «If the password is disabled,
   **all** Telegram Passport data is **lost**» (M35-010). «2SV ni
   vaqtincha oʻchiraman» degan amal — **qaytarilmaydi**.
2. **Berilgan hujjat qaytarib olinmaydi.** Xizmat ruxsatini bekor qilish
   **hujjatlanmagan**; ma’lumot **xizmatda** qoladi (M35-015).
3. **Oʻchirish faqat oʻz omboringizdan** va **tur boʻyicha** ishlaydi
   (M35-014).

---

## Oʻrta — oqim va shifrlash

### Oqim (foydalanuvchi nuqtai nazaridan)
1. Saytda «Log in with Telegram» bosiladi;
2. xizmat **qaysi** hujjatlarni soʻrayotganini koʻrsatadi;
3. siz **xizmatning maxfiylik siyosatini** qabul qilasiz;
4. ilova ma’lumotni **oʻzida** deshifrlaydi;
5. yetishmagani boʻlsa — shu yerda **qoʻshasiz**;
6. xizmat tekshiradi va xato boʻlsa **qayta soʻraydi** (M35-003).

> **3-qadam eng muhimi:** ma’lumot **Telegramdan** emas,
> **sizdan xizmatga** boradi. Telegram faqat **shifrlangan ombor**.

### Shifrlash — uch qatlam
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

### Telegram nimani koʻradi
«the Telegram server **does not have access** to the data and only
functions as a **storage** for encrypted data it **can’t decipher**»
(M35-013). Mijozlar **ochiq kodli**, ya’ni da’voni **koddan** tekshirish
mumkin — bu loyihada kod oʻqilmadi (M41/M48 nomzodlari).

### Ishlab chiquvchilar uchun tuzoq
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

## Ilgʻor — verifikatsiya, uchinchi tomon va cheklovlar

### Verifikatsiya talablari
| Shart | Qiymat |
|---|---|
| Platforma | **7** dan kamida **2** tasida **tasdiqlangan** akkaunt |
| Bio havolasi | har birida Telegramga havola **shart** |
| Wikipedia | yetishmagan akkaunt oʻrniga **1** ta hisoblanadi |
| Matbuot | kamida **2** maqola havolasi |
| Murojaat | **`@VerifyBot`** |

Afzal: «well-known and long-standing» nashriyot, **inglizcha** maqola;
maqola **eslatishi** kerak, lekin havola **shart emas** (M35-020).

### Verifikatsiya nima bermaydi
Uchta chegara — hujjatning oʻz soʻzlari (M35-021):
- «**not an endorsement**» — mazmunni kafolatlamaydi;
- «**doesn’t give any additional abilities**»;
- «**can’t change its name or short link**» — oʻzgartirish uchun avval
  `/unverify`.

> Ya’ni «tasdiqlangan» belgi **egalikni** bildiradi, **toʻgʻrilikni**
> emas. Tasdiqlangan kanal ham notoʻgʻri ma’lumot tarqatishi mumkin.

### Uchinchi tomon verifikatsiyasi — aralashtirmaslik kerak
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

### SCAM va FAKE yorliqlari — rasmiy hujjat yoʻq
Bu modulning eng muhim **manfiy natijasi** (M35-023). **Besh** rasmiy
sahifa soʻzma-soʻz oʻqildi (FAQ ning **133 187** belgisi toʻliq) va
**oʻnta** atama qidirildi — yorliqlarning **ta’rifi topilmadi**: kim
qoʻyadi, qanday koʻrinadi, qanday bahslashiladi.

**Nima bor:** firibgarni xabar qilish yoʻli (`@NoToScam`) · kontaktni
tasdiqlash panelidagi **koʻrsatkichlar** («official account»,
«third-party verification», «regular user») · va **cheklov** mexanizmlari
(«limited», «frozen» — M24).

> Shuning uchun bu loyiha SCAM/FAKE yorliqlari haqida **da’vo qilmaydi**.

### Yosh va shaxs tekshiruvi — topilmadi
**14** atama qidirildi (`age`, `18+`, `KYC`, `identity verification` va
boshqalar) — Telegram **oʻz** foydalanuvchilarining yoshini yoki shaxsini
tekshiradigan mexanizm **topilmadi** (M35-024). Passport esa **boshqa**
xizmatlar uchun vosita, Gateway — **telefon raqamini** tasdiqlash.

### Qarzlar (7 band)
Toʻliq daftar M35-026 da. Eng muhimlari: **ruxsatni bekor qilish** ·
**SCAM/FAKE yorliqlari** · **yosh tekshiruvi** · funksiyaning **faol
qoʻllab-quvvatlanishi**. Hammasi **qidirilgan atamalar** bilan birga
yozilgan — ya’ni «qarab topilmadi», «e’tibor berilmadi» emas (VR-059).
