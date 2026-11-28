# M34 — AUTHENTICATION & LOGIN SYSTEMS · qoʻllanma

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

## Boshlangʻich — kirish qanday ishlaydi

### Uch qadam
1. **`auth.sendCode`** — server kodni **oʻzi tanlagan** kanal bilan yuboradi;
2. **`auth.signIn`** — kod tekshiriladi;
3. keyin **ikki tarmoq**: akkaunt yoʻq boʻlsa `auth.signUp`, 2SV yoqilgan
   boʻlsa `auth.checkPassword` (M34-002).

### Eng muhim tushunmovchilik: «kod SMS bilan keladi»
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

### Kodni hech kimga aytmaslik — va nega bu **yetarli emas**
Telegram serverlari kodni **avtomatik bekor qiladi**, agar u Telegram
chatiga **forward** qilinsa yoki xabar ichida yuborilsa (M34-005).

> Lekin firibgar odatda kodni **qoʻlda koʻchirib** yozishni soʻraydi —
> shunda avtomatik himoya **ishlamaydi**. Qoida shuning uchun qat’iy:
> kodni **hech qanday shaklda** aytmaslik.

Mijoz hatto **skrinshot** olinganda ham kodni bekor qilishi kerak
(`account.invalidateSignInCodes`). Kod — **5–7 raqam**, xizmat akkaunti
**777000** (M34-005).

---

## Oʻrta — 2SV, passkey va seanslar

### 2SV nima qiladi: SRP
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

### Parolni tiklash va ikki taymer
| Taymer | Nima qiladi |
|---|---|
| `PASSWORD_TOO_FRESH_%d` | parol **24 soatdan** kam vaqt oldin oʻzgargan |
| `SESSION_TOO_FRESH_%d` | seans **24 soatdan** kam vaqt oldin yaratilgan |
| Reset | server tomonida **7 kun** |

**Nega shunday:** ikki «too fresh» taymeri **oʻgʻirlangan seansdan**
darhol parol almashtirishni toʻxtatadi — egasiga 24 soat beradi.
7 kunlik reset esa haqiqiy egaga yoʻl qoldiradi, hujumchiga **sabr**
talab qiladi (M34-018).

### Passkey — eng kuchli himoya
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

### Yangi seans: **7 kunlik** avtotasdiq
Notanish kirish boʻlganda boshqa seanslar `updateNewAuthorization` oladi.
Agar `unconfirmed` boʻlsa, tasdiq soʻraladi. **Lekin**
`authorization_autoconfirm_period` standarti **604 800 soniya = 7 kun** —
ya’ni seans **oʻzi tasdiqlanadi** (M34-010).

> Amaliy natija: notanish kirish xabarini **keyin oʻqiyman** deyish
> xavfli. Rad etish — `account.resetAuthorization`.

### Kodsiz kirish: `future_auth_token`
Chiqib ketgan qurilma **kodsiz** qayta kirishi mumkin: `auth.logOut`
`future_auth_token` qaytaradi, mijoz **20 tagacha** saqlaydi va keyingi
kirishda yuboradi. 2SV **yoqilmagan** boʻlsa — darhol kirish; **yoqilgan**
boʻlsa parol soʻraladi (M34-008).

> **2SV ning qiymati aynan shu yerda koʻrinadi.**

---

## Ilgʻor — uchinchi tomon kirishi va Gateway

### Avval aniqlang: OIDC yoki legacy?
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

### URL authorization: foydalanuvchi nimani koʻradi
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

### Gateway API — kod yuborish xizmati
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

### Fishingdan himoya — qisqa roʻyxat
Toʻliq jadval M34-033 da. Eng muhimlari:

1. **Kodni hech qanday shaklda aytmaslik** — qoʻlda koʻchirilgan kod
   bekor boʻlmaydi;
2. **QR faqat oʻzingiz boshlagan kirish uchun**;
3. **Notanish kirish xabarini darhol koʻrish** — 7 kundan keyin
   oʻzi tasdiqlanadi;
4. **2SV yoqilgan boʻlsin** — u `future_auth_token` yoʻlini ham yopadi;
5. Imkon boʻlsa **passkey** — uni aytib boʻlmaydi.

### Nima hujjatlanmagan
**18 band** `references.md` va M34-035 da jadval bilan sanalgan. Xavfsizlik
uchun eng muhimlari: `g`/`p` tekshiruvi buzilsa mijozning harakati ·
server tomonidagi `g_a`/`g_b` tekshiruvlari · passkey challenge **muddati**
va **replay** himoyasi. Ya’ni rasmiy hujjat **hujum yuzasining** bir
qismini **yopmaydi**; javob mijoz kodida (E3) boʻlishi mumkin → M41, M48.
