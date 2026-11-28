# M34 — Rasmiy manbalar (References)

> Hammasi Tier A (Telegramning oʻz hujjatlari va rasmiy vidjet sahifalari).
> Registrda: `ASSETS/sources.csv`.
>
> **H1 qaydi:** login kodi, 2SV paroli, tiklash e-pochtasi, passkey PIN i,
> bot/API tokeni **soʻralmadi, koʻrilmadi, yozilmadi**. Hech qanday hisobga
> **kirilmadi**, QR **skanerlanmadi**, vidjet **oʻrnatilmadi**, Gateway
> hisobi **ochilmadi**.
> **H6 qaydi:** fishing qismi **himoyaviy**; hujum usuli yozilmadi.

## VR-056 qoidasi qoʻllanildi (oldindan tekshiruv)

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

## Yangi manbalar

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-099 | https://core.telegram.org/api/qr-login | QR login oqimining **yetti qadami** · `exportLoginToken` / `acceptLoginToken` / `importLoginToken` · `updateLoginToken` · `loginTokenMigrateTo` · **30 soniyalik** token · `tg://login?token=` va base64url · uch xato | Oʻqildi 2026-11-27 (HTTP 200, «Login via QR code»). **5 074** belgi — **toʻliq** soʻzma-soʻz |
| SRC-100 | https://core.telegram.org/api/url-authorization | **«Seamless Telegram Login»** — endi **OIDC** ustida · `requestUrlAuth` / `acceptUrlAuth` / `declineUrlAuth` / `checkUrlAuthMatchCode` · **majburan koʻrsatiladigan** maydonlar · **«Unverified App»** · `request_write_access` / `request_phone_number` · **`match_codes`** emoji tasdiqi · `autologin_domains` va `url_auth_domains` qoidalari · **10 000** soniya va **60** soniya · «**outside the app**» qoidasi | Oʻqildi 2026-11-27 (HTTP 200, «Seamless Telegram Login»). **17 303** belgi — toʻliq |
| SRC-101 | https://core.telegram.org/widgets/login | **Yangi** vidjet (OIDC): `Telegram.Login.init/open/auth` · `client_id`, `scope`, **`nonce`** («to prevent replay attacks») · OIDC nuqtalari va **JWKS** · doiralar (`openid`/`profile`/`phone`/`telegram:bot_access`) · imzo algoritmlari (**RS256** standart) · **serverda** tasdiqlash qadamlari · **Client Secret** · `expires_in: 3600` · COOP ogohlantirishi | Oʻqildi 2026-11-27 (HTTP 200, «Log In With Telegram»). **14 259** belgi — toʻliq |
| SRC-102 | https://core.telegram.org/widgets/login-legacy | **Arxiv** vidjet: qaytadigan maydonlar · **HMAC-SHA-256** tasdiqlash algoritmi, kalit **`SHA256(bot_token)`** · maydonlar **alifbo tartibida**, `\n` ajratgich · `auth_date` tekshiruvi (**oyna berilmagan**) · `/setdomain` | Oʻqildi 2026-11-27 (HTTP 200, «Telegram Login Widget»). **4 532** belgi — toʻliq. Sahifa oʻzi haqida: «The legacy iframe-based JavaScript widget documentation is **archived**» |
| SRC-103 | https://core.telegram.org/gateway/api | Gateway API: baza URL va Bearer avtorizatsiya · toʻrt metod · **holatlar** roʻyxati · `code_length` **4–8** · `ttl` **30–3600** · callback **10** martagacha qayta urinish · **HMAC-SHA-256** callback imzosi (`SHA256(api_token)`) · `request_cost` / `is_refunded` / `remaining_balance` · **`payload` ziddiyati** | Oʻqildi 2026-11-27 (HTTP 200, «Telegram Gateway API»). **14 432** belgi — toʻliq. **URL havoladan** olindi (`core.telegram.org/gateway` sahifasidan, VR-044) |

## Qayta ishlatilgan manbalar

| ID | M34 da nima uchun |
|---|---|
| **SRC-059** (`api/auth`) | Oqimning asosi: `auth_key_id` · uch qadam · **oʻn** kod kanali · SMS cheklovi va `#enableSMS` · **forward qilingan kod bekor qilinishi** va `invalidateSignInCodes` · **5–7** raqam · 777000 · `authorizationSignUpRequired` · `SESSION_PASSWORD_NEEDED` · **`future_auth_token`** va **20** tokenlik chegara · login e-pochtasi va `resetLoginEmail` · `SETUP_LOGIN_EMAIL_NOSKIP` · seans tasdiqlash va **avtotasdiq** · test raqamlari **`99966XYYYY`** · kunlik **FLOOD** · `FROZEN_METHOD_INVALID`. **33 836** belgi — toʻliq soʻzma-soʻz |
| **SRC-013** (`api/srp`) | **SRP 6a** · yagona KDF nomi · **100 000** iteratsiya · **2048-bit** safe prime · `g ∈ {2..7}` · **32** tasodifiy bayt · hash funksiyalari va RFC 2945 dan farqi · **mijozning majburiy tekshiruvlari** va `g` shartlari jadvali · tiklash metodlari · **24 soatlik** ikki taymer va **7 kunlik** reset · `PASSWORD_MISSING` / `PASSWORD_HASH_INVALID` / `EMAIL_UNCONFIRMED_X`. **16 012** belgi — toʻliq |
| **SRC-014** (`api/passkeys`) | **WebAuthn** · privat kalit **qurilmada (TEE)**, ochiq kalit serverda · roʻyxatga olish va kirish oqimlari · `user_handle` **`"%d:%lld"`** · `getPasskeys` / `deletePasskey` · **2SV ni almashtirmasligi** · **RP ID majburan `telegram.org`** · `SETUP_PASSKEY` · `PASSKEY_CREDENTIAL_NOT_FOUND`. **17 859** belgi — toʻliq |
| **SRC-054** (`gateway`) | Gateway nima uchun · **rozilik** sharti va E.164 · **$0.01** va **50x** · oʻz raqamiga bepul · «Telegram **does not disclose** user phone numbers» · «advance-paid credits … **cannot be transferred or withdrawn**» |
| **SRC-087** (`api/config`) | Standart qiymatlar: `authorization_autoconfirm_period` = **604800** · `passkeys_account_passkeys_max` = **5** · `settings_display_passkeys` = **`false`** · `qr_login_camera` = `true` · `qr_login_code` = `"primary"` · `autologin_domains` (**9**) · `url_auth_domains` (**5**) · `freeze_*` kalitlari. **`authorization_ttl_days` standart obyektida YOʻQ** — u natija maydoni |

## Metodologiya: VR-053 qoidasi qoʻllanildi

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

## Manba sifati: **hujjatdagi uzilgan havola** (M34-027)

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

## Tasdiqlangan (E2)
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

## NOT VERIFIED — 16 band (mustaqil review dan keyin)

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

## E1 yoʻq — sabablari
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

## Havoladan topilgan, lekin **oʻqilmagan**
`telegram.org/tos/gateway` (SRC-055, M21/M27 da) ·
`core.telegram.org/bots/telegram-login` · `bots/api#loginurl` ·
`api/links#oauth-links` · `gateway/verification-tutorial` ·
`telegram.org/verify` · `api/push-updates#oauth-request` ·
`api/web-events#oauth-request` · `api/bots/webapps` (→M43) ·
`api/account-deletion` (→M01/M39) ·
`github.com/TelegramMessenger/telegram-login-ios` va `-android` (E3 nomzodi) ·
`tdlib/td` ning `PasswordManager.cpp` (E3 nomzodi, SRP sahifasidan).
