# M33 — Rasmiy manbalar (References)

> Hammasi Tier A (Telegramning oʻz hujjatlari, sxemasi va rasmiy
> platformasi). Registrda: `ASSETS/sources.csv`.
> **Qaydlar:** tarjima platformasiga **kirilmadi** (T2 + H1), interfeys tili
> **oʻzgartirilmadi** (H3), bot yaratilmadi va haqiqiy token ishlatilmadi (§14.2).

## Yangi manbalar

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-096 | https://core.telegram.org/schema | **Til paketi texnologiyasi** — `langpack.*` beshta metod · `langPackString` / `langPackStringPluralized` / `langPackStringDeleted` · `langPackDifference` (`from_version`, `version`) · `langPackLanguage` ning **uch flagi va yetti maydoni** · `updateLangPack` va `updateLangPackTooLong` · `initConnection` ning til parametrlari · `config` ning `suggested_lang_code` / `lang_pack_version` / `base_lang_pack_version` · `emojiLanguage`, `help.getCountriesList` | Oʻqildi 2026-11-27, **layer 225**. Sahifa **toʻliq** oʻqildi — **yetti** aniq `offset` boʻlagida (0–287 252), VR-053 qoidasi boʻyicha |
| SRC-097 | https://core.telegram.org/bots/api | **Bot API lokalizatsiyasi** — `User.language_code` (**IETF tag**) va metod parametrlari (**ISO 639-1**) oʻrtasidagi **format ziddiyati** · `setMyCommands` / `deleteMyCommands` / `getMyCommands` · `setMyName` / `setMyDescription` / `setMyShortDescription` va ularning `get*` juftlari · **fallback zanjiri** (shaxsiy 6, guruh **12** qadam) · 7 ta `BotCommandScope` · `RichMessage.is_rtl` · sana-vaqtdagi `w` koʻrsatkichi | Oʻqildi 2026-11-27. **Bot API 10.5** (2026-11-22). Sahifa **640 107** belgi; soʻzma-soʻz oʻqilgan oraliqlar: 0–119 871 va 119 914–640 107. **43 belgi oʻqilmadi** (119 871–119 914) — halol qayd |
| SRC-098 | https://translations.telegram.org/ | **Rasmiy tarjima platformasi** — maqsadi · hissa qoʻshish oqimi (kirish → ibora → taklif yoki **ovoz**) · «**no updates required**» · «Official Translations» va «Language» menyusi · **toʻqqizta** ilova loyihasi · `/lang/new` · **Style Guide** (5 tamoyil + tipografika va nemis misoli) | Oʻqildi 2026-11-27 (HTTP 200, «Translations»). **URL havoladan olindi** — `core.telegram.org/api` va `api/translation` sahifalarining «Platform» boʻlimidan (VR-044 qoidasi) |

## Qayta ishlatilgan manbalar

| ID | M33 da nima uchun |
|---|---|
| **SRC-057** (`api/translation`) | **Xabar tarjimasining butun mazmuni:** `messages.translateText` ikki rejimi (`peer`+`id` / `text`), `to_lang` va **`tone`** · natijada **entitylar faqat Premiumga** · **real vaqtli** tarjima Premium · **lokal** aniqlash modeli va **8 / 35% / 65%** shartlari · «chet tili» ta’rifi · `messages.togglePeerTranslations` va `translations_disabled` (uch obyektda) · `channels.toggleAutotranslation` va **barcha foydalanuvchilar** uchun ishlashi · `channel` flags2.15 · admin jurnali hodisasi. Sahifa **11 530** belgi — **toʻliq** soʻzma-soʻz oʻqildi |
| SRC-087 (`api/config`) | `channel_autotranslation_level_min` standarti = **3** (LIM-117, uy kartasi M31-007) |
| SRC-004 (`telegram.org/faq`) | «Can I translate Telegram?» boʻlimi: jamoa tomonidan yuritilishi · rasmiy tarjimonlik uchun **toʻrt talab** (`@TelegramAuditions`, inglizcha nomli **hashtag**, ibora **havolalari**, **Style Guide**) · oʻzbekcha veb-sahifaning mavjudligi (`?setln=uz`). Anchor **mavjudligi tasdiqlandi** (offset 119 820 da soʻzma-soʻz) |

## Metodologiya: VR-053 qoidasi **qoʻllanildi**

Bu modulda uchta katta sahifa oʻqildi va **hammasi** uchun oʻqilgan belgi
oraligʻi qayd etildi:

| Sahifa | Hajmi | Soʻzma-soʻz oʻqilgan |
|---|---|---|
| `api/translation` | 11 530 | **toʻliq** |
| `core.telegram.org/schema` | 287 252 | **toʻliq** (7 boʻlak) |
| `bots/api` | 640 107 | 0–119 871 va 119 914–640 107 (**43 belgi** oʻqilmadi) |
| `telegram.org/faq` | ~133 000 | toʻliq (4 boʻlak) |

Oraliqda qisqartirilgan tavsif **ishlatilmadi**; bir necha boʻlakda
qisqartma **xato** boʻlgani aniqlandi (masalan `setMyCommands` ni «yoʻq»
degan) va u **inkor etildi**.

## Manfiy natija: til paketi uchun **maqola yoʻq**

`core.telegram.org/api` indeksi til paketlari uchun **alohida maqola
bermaydi** (M33-001). `api/langpack` kabi manzil **taxmin qilinmadi**
(VR-044). Shuning uchun texnologiya **sxemadan** olindi — bu metod va
obyektlarning **borligini** tasdiqlaydi, lekin **semantikasini bermaydi**
(M33-008).

## Tasdiqlangan (E2)
`langpack.*` beshta metod va ularning imzolari · qator uch turi ·
koʻplikning **olti** kategoriyasi (`other_value` majburiy) ·
`langPackDifference` va **ikki** update turi · `langPackLanguage` ning
`official` / `rtl` / `beta` flaglari va `strings_count` / `translated_count` /
`translations_url` / `native_name` / `plural_code` / `base_lang_code`
maydonlari · `initConnection` va `config` ning til maydonlari ·
`messages.translateText` ikki rejimi, `to_lang`, `tone` · **entitylar faqat
Premiumga** · real vaqtli tarjimaning Premium shartligi va mijoz tomonidagi
**guruhlash** tavsiyasi · **lokal** aniqlash modeli, qamrovi (secret chat
**emas**) va **8 / 35% / 65%** shartlari · «chet tili» uch bandli ta’rifi ·
eng koʻp uchragan til tanlanishi · `togglePeerTranslations` va
`translations_disabled` ning **boshqa seanslarga** tarqalishi ·
`channels.toggleAutotranslation`, boost sharti va **Premiumsizlarga ham**
ishlashi · `channel` flags2.15 va admin jurnali hodisasi ·
`User.language_code` **IETF tag** · metod parametrlari **ikki harfli ISO
639-1** · buyruq izlashning **6 / 12** qadamli zanjiri va «first list which
is set» qoidasi · **7** ta scope va ularda `language_code` **yoʻqligi** ·
bot nomi/tavsifi/qisqa tavsifi lokalizatsiyasi va **boʻsh satr** bilan
oʻchirish · `RichMessage.is_rtl` · platformaning hissa oqimi, «**no updates
required**», **toʻqqizta** ilova loyihasi, `/lang/new` · Style Guide ning
**besh** tamoyili va tipografik talablari · FAQ ning rasmiy tarjimonlik
**toʻrt** talabi.

## NOT VERIFIED (ataylab — hujjat bermaydi)

**Sxemada proza yoʻq** (M33-008) — yetti band:

| № | Nima | Karta |
|---|---|---|
| 1 | `lang_pack` qiymati nima boʻlishi kerak | M33-008 |
| 2 | `base_lang_code` meros mexanikasi | M33-008 |
| 3 | Mijoz koʻplik kategoriyasini **qanday** tanlaydi | M33-005, M33-008 |
| 4 | `plural_code` qiymatlari | M33-008 |
| 5 | **Maxsus / norasmiy** til paketi va uning havolasi | M33-008 |
| 6 | `strings_count` aynan nimani sanaydi | M33-008 |
| 7 | `rtl` flagi interfeysda **nimani** oʻzgartiradi | M33-009 |

**Qoʻshimcha bandlar:**

| № | Nima | Karta |
|---|---|---|
| 8 | `translateText` ning **`tone`** parametri qiymatlari va ta’siri | M33-010 |
| 9 | Real vaqtli tarjimada **guruhlash chegarasi** (bir soʻrovda nechta ID) | M33-012 |
| 10 | Tarjima **keshlash** qoidalari | M33-010 |
| 11 | «Tarjima qilinmasin» roʻyxatining **API maydoni** | M33-014 |
| 12 | Kanal avtotarjimasida **asl matn** saqlanadimi | M33-016 |
| 13 | Buyruq zanjiridagi «foydalanuvchi tili» **qayerdan** olinadi | M33-017 |
| 14 | Yangi til **qanday** rasmiy maqom oladi (jarayon, mezon) | M33-021 |
| 15 | **Oʻzbek** til paketining holati va toʻliqligi | M33-023 |
| 16 | Tarjima **sifati, provayderi** yoki ogohlantirishi | M33-010 |

Bandlar 1–7 ning javobi faqat **rasmiy mijoz kodida** (E3) boʻlishi mumkin —
`tdesktop`, `Telegram-iOS`, `telegram-tt`. Bu modulda kod **oʻqilmadi**;
nomzod modullar — **M41, M48**.

## 15-band: oʻzbek tili — nega aniqlanmadi

| Qadam | Natija |
|---|---|
| `translations.telegram.org` ochildi | «LANGUAGES» da **faqat `English`**; qolgani «Other languages…» ostida |
| Brauzerda shu element **bosildi** | roʻyxat **ochilmadi** |
| Element tekshirildi | `href` siz `<li class="languages-link">` — roʻyxat **skript** bilan yuklanadi |
| Platformaning oʻz talabi | «simply **log in**» — toʻliq roʻyxat **hisob** talab qiladi |

**Kirilmadi:** platformaga kirish foydalanuvchining **oʻz hisobi** bilan
boʻladi va **yangi seans** yaratadi (T2); kodlar koʻrilmaydi (H1).
Shuning uchun roʻyxat oʻqilmadi va **son yozilmadi**.

**Tasdiqlangani:** `telegram.org/faq` **veb-sahifasi** oʻzbek tilida bor
(`?setln=uz`, «Oʻzbek») — lekin **veb-sahifa tili** va **ilova til paketi**
ikki boshqa narsa. [E2 · SRC-004]

**Qanday yopiladi:** `practical_examples.md` ning 2-mashqi — ilovada
`Settings › Language` ni **oʻqish** (T0, E1 beradi) yoki
`langpack.getLanguages` da `lang_code = uz` qatorini topish (`official`,
`beta`, `strings_count`, `translated_count` — **toʻliq** javob).

## E1 yoʻq — sabablari
| Sabab | Qoida |
|---|---|
| Interfeys tilini almashtirish — **oʻzgarish** | H3 (CR kerak) |
| Platformaga kirish — **yangi seans** va kodlar | T2 · H1 |
| Tarjima **taklif qilish** / ovoz berish — boshqalar koʻradi | T2 |
| Haqiqiy token bilan Bot API chaqirish | §14.2 |

`Settings › Language` roʻyxatini **oʻqish** (T0) — mumkin va **mashq
sifatida** yozildi; u 15-bandni yopishi mumkin.

## Havoladan topilgan, lekin **oʻqilmagan**
`https://t.me/telegramauditions` (rasmiy tarjimonlik murojaati) ·
`https://translations.telegram.org/#style-guide` (ichki anchor — mazmuni
SRC-098 da oʻqilgan) · `translations.telegram.org/lang/new` ·
`core.telegram.org/schema/json` · `core.telegram.org/tsi` (M24 da) ·
`/api/premium`, `/api/entities`, `/api/boost`, `/api/recent-actions` (uy
modullari M10, M03, M31, M05).
