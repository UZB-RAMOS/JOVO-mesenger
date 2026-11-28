# M34 — AUTHENTICATION & LOGIN SYSTEMS · funksiya kartalari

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

## A. Kirish oqimi (authorization flow)

### M34-001 · Avtorizatsiya **kalitga** bogʻlanadi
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

### M34-002 · Oqimning uch qadami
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

### M34-003 · Kod yetkazishning **oʻn** kanali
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

### M34-004 · SMS cheklovi: uchinchi tomon ilovalari uchun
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

### M34-005 · Kod **forward** qilinsa — server uni bekor qiladi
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

### M34-006 · Roʻyxatdan oʻtish tarmogʻi
«If the code was entered correctly, but the method returns
**`auth.authorizationSignUpRequired`**, it means that account with this
phone number **doesn’t exist yet**.» [E2|SRC-059]

Keyin foydalanuvchi asosiy ma’lumotni beradi, shartlarni qabul qiladi va
`auth.signUp` chaqiriladi. [E2|SRC-059]

**Nozik qayd:** «akkaunt allaqachon bor» degan **alohida xato yoʻq** —
koʻrsatkich shunchaki `auth.signIn` ning **muvaffaqiyatli** boʻlishi. [E2|SRC-059]

**Rasmiy manbalar:** SRC-059 · **Bogʻliq:** M01

---

### M34-007 · 2SV oqimga qanday kiradi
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

### M34-008 · **Kelajak avtorizatsiya tokeni** — kodsiz kirish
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

### M34-009 · Login e-pochtasi: oʻrnatish va **tiklash**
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

### M34-010 · Yangi seansni **tasdiqlash** (va 7 kunlik avtotasdiq)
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

### M34-011 · Test raqamlari va test DC lari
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

## B. QR kod bilan kirish

### M34-012 · QR login oqimi — yetti qadam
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

### M34-013 · QR token **30 soniya** yashaydi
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

### M34-014 · QR login xavfsizligi — hujjat **jim**, xulosa bizning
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

## C. Ikki bosqichli tasdiqlash — SRP protokoli

### M34-015 · SRP 6a: parol **serverga yuborilmaydi**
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

### M34-016 · KDF parametrlari — aniq sonlar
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

### M34-017 · Mijozning **majburiy** tekshiruvlari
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

### M34-018 · Parolni tiklash va **ikki 24 soatlik** taymer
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

## D. Passkeylar (WebAuthn)

### M34-019 · Passkey nima va **nima qayerda saqlanadi**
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

### M34-020 · Roʻyxatga olish va kirish oqimlari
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

### M34-021 · Passkey 2SV ni **almashtirmaydi**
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

### M34-022 · **RP ID majburan `telegram.org`** — va buning oqibati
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

### M34-023 · Passkeyda **hujjatlanmagan** ikki band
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

## E. Uchinchi tomon saytlariga kirish

### M34-024 · «Seamless Telegram Login» endi **OIDC** ustida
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

### M34-025 · Tasdiqlash: **serverda**, JWKS bilan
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

### M34-026 · **Eski** vidjet: HMAC va `SHA256(bot_token)`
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

### M34-027 · **Hujjatdagi uzilgan havola** — ikki versiya chalkashligi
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

### M34-028 · URL authorization: mijoz **nimani koʻrsatishi shart**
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

### M34-029 · **Emoji moslashtirish** (`match_codes`) — anti-fishing mexanizmi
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

### M34-030 · Domen roʻyxatlari: **9 avtomatik**, **5 qoʻlda**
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

## F. Gateway API — tasdiqlash kodlari

### M34-031 · Gateway: kimga, qanday, qancha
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

### M34-032 · Gateway hujjatidagi **ziddiyat** (§5.7)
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

## G. Login fishingi — himoyaviy

### M34-033 · Naqshlar va himoya (himoyaviy, H6)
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

### M34-034 · Mini App va bot autentifikatsiyasi — stublar
| Mavzu | Uy moduli | Bu yerda |
|---|---|---|
| Mini App **`initData`** tasdiqlash | **M43** | oqim serverda tekshiriladi; M34 ga tegishli qismi — **OIDC/vidjet** tasdiqlashi bilan **aralashtirmaslik** |
| Bot **deep-link** autentifikatsiyasi | **M07** | `urlAuthResultDefault` holatida tugmaning **oʻz** `url` i ochiladi (M34-028) |
| Mini App OAuth hodisalari | **M43** | `oauth_request` → `oauth_supported` → `oauth_result_confirmed` / `oauth_result_failed`; `in_app_origin` formati `scheme://host` [E2\|SRC-100] |
| Bot API `LoginUrl` tugmasi | **M07** | havola `bots/api#loginurl` da — bu modulda **oʻqilmadi** |

**Rasmiy manbalar:** SRC-100 · **Bogʻliq:** M43, M07, M08

---

### M34-035 · Nima **hujjatlanmagan** — yigʻma daftar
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
