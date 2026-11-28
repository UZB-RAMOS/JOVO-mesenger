# M35 — Rasmiy manbalar (References)

> Hammasi Tier A (Telegramning oʻz hujjatlari, qoʻllanma sahifalari va
> rasmiy blogi). Registrda: `ASSETS/sources.csv`.
>
> **`[DOC-ONLY]` va H1:** hech qanday hujjat **yuklanmadi, koʻrsatilmadi,
> tavsiflanmadi**; Passport sozlamalari **ochilmadi**; verifikatsiya uchun
> **ariza berilmadi**; `@VerifyBot` ga **yozilmadi**; 2SV paroli
> **soʻralmadi va oʻzgartirilmadi**.
> **H6:** fishing qismi **himoyaviy**.

## VR-056 qoidasi: oldindan tekshiruv

Kartalar yozilishidan **oldin** registr tekshirildi:

| Tekshiruv | Natija |
|---|---|
| `limits.csv` da `module = M35` | **0** yozuv |
| `sources.csv` da `used_in_modules` ichida M35 | **0** yozuv |

Ya’ni M35 — **haqiqatan** boʻsh sahifadan boshlangan modul (M34 dan
farqli: u yerda **besh** manba allaqachon bor edi). Passport boshqa
modullarda faqat **stub** sifatida eslatilgan: **M21-013** (API lar
jadvali) va **M02-023** (E2E qamrovi, SRC-006 orqali).

## Yangi manbalar

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-104 | https://core.telegram.org/api/passport | Passport ning **oqimi va soʻrov tizimi**: ta’rif · sakkiz qadamli oqim · `tg://passport` URI va **yetti** parametri (`payload` **deprecated**) · `scope` tuzilmasi (`d`/`v=1`, **13** element kodi, `idd`/`add` aliaslari, **OneOfSeveral**, `s`/`t`/`n` flaglari) · **13** `secureValueType*` konstruktori va **ruxsat etilgan maydonlar jadvali** · metodlar (`getAuthorizationForm`, `acceptAuthorization`, `users.setSecureValueErrors`) · bot tomoni (`messageActionSecureValuesSentMe`, «Authorize») · **toʻqqizta** xato konstruktori va **«resend bloklanadi»** qoidasi · **10 MB** JPG · toʻldirish **32–255** · «raw binary, not hexits» · **«parol oʻchirilsa ma’lumot yoʻqoladi»** | Oʻqildi 2026-11-27 (HTTP 200, «Telegram passport»). **28 813** belgi — **toʻliq** soʻzma-soʻz |
| SRC-105 | https://core.telegram.org/passport/encryption | **Shifrlash dizayni**: E2E da’vosi va «server … can’t decipher» · **uch qatlamli** sir (`passport_secret` / `data_secret` / `credentials_secret`), har biri **32 bayt**, mod-255 yigʻindisi **239** · **PBKDF2-HMAC-SHA512 100 000** iteratsiya, server tuzi **8** bayt, mijoz tuzi **32** bayt · **AES256-CBC**, kalit **32** / IV **16** · barmoq izi **8** bayt · **RSA OAEP** · eski `securePasswordKdfAlgoSHA512` · **nonce ni server koʻrmaydi** · **oʻchirish** metodlari (`getAllSecureValues`, `getSecureValue`, `deleteSecureValue`) | Oʻqildi 2026-11-27 (HTTP 200, «Telegram Passport Encryption Details»). **30 430** belgi — **toʻliq**. **URL havoladan** olindi (SRC-104 dan, VR-044) |
| SRC-106 | https://telegram.org/verify | **Verifikatsiya qoidalari**: kimga beriladi va **foydalanuvchi akkauntlariga berilmasligi** · **2 / 7** platforma va bio havolasi · **Wikipedia** istisnosi (**1** ta) · tashkilot uchun **veb-sayt** · **2** matbuot maqolasi va afzal shartlar · **`@VerifyBot`** · belgining **qayerda** koʻrinishi · **«not an endorsement»**, **«no additional abilities»**, **nom qotib qolishi** va `/unverify` · **uchinchi tomon verifikatsiyasining** butun mexanizmi (tasdiqlangan bot sharti · unikal **solid-color** ikonka · «Bot Profile > Verify Accounts» · qayta bosib olib tashlash · Bot API · **«Only Telegram»** farqi · verifikator statusini yoʻqotish) | Oʻqildi 2026-11-27 (HTTP 200, «**Page Verification Guidelines**»). **8 744** belgi — **toʻliq**. **URL havoladan** olindi (M34 ning havola roʻyxatidan) |
| SRC-107 | https://telegram.org/blog/star-messages-gateway-2-0-and-more | Rasmiy blog: **kontaktni tasdiqlash** paneli — «Clear **indicators** showing whether the user is an **official** account, has **third-party verification**, or is just a **regular** user». Bu — SCAM/FAKE **yorligʻiga** eng yaqin rasmiy matn, lekin u **koʻrsatkich**, yorliq emas (M35-023) | Oʻqildi 2026-11-27 (HTTP 200). **11 899** belgi — toʻliq. Anchor `#know-whos-messaging-you-with-contact-confirmation` **mavjudligi tekshirildi** |

## Qayta ishlatilgan manbalar

| ID | M35 da nima uchun |
|---|---|
| **SRC-097** (`bots/api`) | **Bot API tomoni:** `PassportData` · `EncryptedPassportElement` · `PassportFile` (`file_size`, `file_date`) · `EncryptedCredentials` (`secret` — «encrypted with the bot’s **public RSA key**») · `setPassportDataErrors` va **toʻqqizta** `PassportElementError` kichik turi. Hamda **faollik signali**: boʻlim **bor**, Bot API **10.5** (2026-11-22) yangiliklarida Passport **eslatilmaydi** |
| **SRC-004** (`telegram.org/faq`) | FAQ ning Passport boʻlimi (ta’rif va «real-world ID») · **`@NoToScam`** xabar qilish yoʻli · «spot scams before you reply» · `birthday` maydoni (yosh tekshiruvi **emas**) · «limited»/«frozen» (→M24). **133 187** belgi — **toʻrt** boʻlakda toʻliq soʻzma-soʻz |
| **SRC-058** (`telegram.org/faq_spam`) | `@SpamBot` va cheklov mexanizmi — **yorliq emas** (M35-023 qidiruvida) |
| **SRC-015** (`telegram.org/safety`) | SCAM/FAKE qidiruvida qamrab olingan (natija: **topilmadi**) |

## Metodologiya: VR-053 va VR-059 qoidalari qoʻllanildi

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

## Faollik holati — kuzatilgan signallar (§15 talabi)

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

## Tasdiqlangan (E2)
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

## NOT VERIFIED — 7 band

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

## Hujjatdagi nomuvofiqliklar (§5.7 — ikkisi ham yozildi)
1. Yaxlitlik xeshi: `api/passport` **`SHA256(credentials_data)`**,
   `passport/encryption` **`SHA256(credentials)`**.
2. `secureValueTypeDriverLicense` konstruktor ID si: **`#6e425c4`** va
   **`#06e425c4`** (bir xil qiymat, yetakchi nol).
3. `passport/encryption` kredensiallar «through the **Bot API**» deydi,
   lekin sxemada **MTProto** ning `secureCredentialsEncrypted` i
   koʻrsatilgan — ifoda **aralash**.

## E1 yoʻq — sabablari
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

## Havoladan topilgan, lekin **oʻqilmagan**
`core.telegram.org/passport` (**Passport Manual** — `PersonalDetails`,
`IdDocumentData`, `ResidentialAddress` maydonlari shu yerda; M42/M43
nomzodi) · `core.telegram.org/passport/example` · `bots/api#verifyuser` ·
`telegram.org/tos` (SCAM/FAKE uchun keyingi nomzod) · `t.me/VerifyBot` ·
`t.me/notoscam` · `api/layers` · `bots/api-changelog` ·
`telegram.org/blog/collectible-gifts-and-more` (uchinchi tomon
verifikatsiyasi e’loni — mazmuni SRC-106 da toʻliqroq).
