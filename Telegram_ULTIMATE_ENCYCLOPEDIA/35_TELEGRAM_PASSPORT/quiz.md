# M35 — Nazorat savollari (quiz)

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

## Javob kaliti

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
