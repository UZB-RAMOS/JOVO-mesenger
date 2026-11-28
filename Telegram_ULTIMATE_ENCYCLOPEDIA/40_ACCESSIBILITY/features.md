# M40 — ACCESSIBILITY & USER EXPERIENCE (chuqur) · funksiya kartalari

**Tekshirilgan (§5.5):** Telegram Desktop **v7.4.6 x64** (Windows 11 Home
10.0.26300) · hujjatlar oʻqilgan sana: **2026-11-28**
**Dalil:** E2 · **E1 yoʻq** (O-09) — bu modul uchun bu **alohida muammo** (M40-004)
**Yangi manba:** SRC-132 (**Telegram manbasi emas** — W3C) · **Qayta ishlatilgan:** SRC-004, SRC-010, SRC-119, SRC-056
**Limitlar:** LIM-219 … LIM-223 (**hammasi WCAG 2.2 dan**, Telegramdan emas)

> ## Doira: M40 va qoʻshni modullar
>
> | Mavzu | Uy moduli |
> |---|---|
> | Matn masshtabi, klaviatura navigatsiyasi, ekran oʻqiruvchi (foydalanuvchi tomoni) | **M22** |
> | Mavzu, kontrast, urgʻu ranglari, shrift oʻlchami sozlamasi | **M16** |
> | Klaviatura qisqartmalari (`shortcuts.csv`) | **M19** |
> | Ovozni matnga oʻgirish | **M22** (`api/transcribe`) |
> | Mini App muhandisligi | **M43** |
> | Til paketlari va tarjima | **M33** |
> | **Qulaylik hujjatlarining holati (nima bor, nima yoʻq)** | **M40** |
> | **WCAG 2.2 — tashqi oʻlchov standarti** | **M40** |
> | **Qulaylik test roʻyxati (loyiha yozadi)** | **M40** |
>
> ## Bu modul boshqalardan **nima bilan farq qiladi**
>
> Oldingi 39 modulda savol «Telegram buni **qanday** qiladi?» edi. Bu
> yerda birinchi javob boshqacha: **hujjat deyarli hech narsa
> aytmaydi**. Shuning uchun M40 — **funksiya** moduli emas, **oʻlchov**
> moduli: u (1) hujjatning **holatini** qayd etadi, (2) **tashqi
> standartni** (WCAG 2.2) keltiradi va (3) **test roʻyxatini** beradi.
>
> **Ogohlantirish (§5.4):** SRC-132 — **W3C** hujjati, **Telegram
> manbasi emas**. Undan **birorta ham** Telegram haqidagi da’vo
> olinmaydi; u faqat **oʻlchov mezoni** sifatida ishlatiladi.

---

## A. Hujjatning holati

### M40-001 · Foydalanuvchi hujjatida qulaylik **umuman yoʻq**
`telegram.org/faq` ning **99,95 %** verbatim matnida quyidagi
atamalar **qidirildi** (VR-059): [E2|SRC-004]

| Atama | Natija |
|---|---|
| `accessibility` · `accessib` | **yoʻq** |
| `screen reader` · `VoiceOver` · `TalkBack` · `Narrator` · `NVDA` | **yoʻq** |
| `blind` · `vision` · `visually impaired` · `deaf` · `hearing` | **yoʻq** |
| `contrast` · `color blind` | **yoʻq** |
| `font size` · `text size` · `larger text` · `zoom` · `scale` | **yoʻq** |
| `animations` · `reduce motion` | **yoʻq** |
| `haptic` · `vibration` | **yoʻq** |
| `subtitle` · `captions` (koʻrinadigan matnda) | **yoʻq** |
| `transcription` · `transcribe` · `voice control` · `dictation` | **yoʻq** |

**Topilganlar esa boshqa ma’noda:** `keyboard` — «matching stickers
appear above the **keyboard**»; `shortcut` — «add a **shortcut** to your
phone’s home screen»; `caption` — «Hold a GIF to add a **caption**»;
`motion` — «Live Photos and Android **Motion** Photos». [E2|SRC-004]

> **Xulosa:** FAQ da **qulaylik, nogironlik yoki yordamchi texnologiyaga
> bagʻishlangan bironta savol ham, boʻlim ham yoʻq**. Bu — loyihadagi
> **eng keng** manfiy natija (bitta sahifada **27 atama**). [E2|SRC-004]

**Rasmiy manbalar:** SRC-004

---

### M40-002 · API indeksida ham **qulaylik maqolasi yoʻq**
`core.telegram.org/api` indeksi (27 573 belgi) **toʻliq** qayta
oʻqildi: ekran oʻqiruvchi, kontrast, masshtab, kamaytirilgan animatsiya,
klaviatura, taglavha, haptika, ovozli boshqaruv, kognitiv yuk, WCAG —
**bironta ham havola yoʻq**; «accessible» soʻzi ham **uchramaydi**. [E2|SRC-119]

**Eng yaqin qoʻshnilar (qulaylik sahifasi emas):** [E2|SRC-119]

| Havola | URL | Nega yaqin |
|---|---|---|
| Message transcription | `/api/transcribe` | ovoz → matn (→**M22**) |
| Accent colors | `/api/colors` | rang (→**M16**) |
| Themes | `/api/themes` | mavzu (→**M16**) |
| Wallpapers | `/api/wallpapers` | fon (→**M16**) |
| Reactions | `/api/reactions` | «Lottie **animations**» |
| Animated message effects | `/api/effects` | animatsiya |
| Mini apps | `/api/bots/webapps` | M40-003 |
| Message translation | `/api/translation` | til (→**M33**) |

> Bu qoʻshnilar **oʻqilmadi** — ular boshqa modullarning mavzusi
> (`references.md` §7 da qayd etilgan).

**Rasmiy manbalar:** SRC-119

---

### M40-003 · **Yagona** hujjatlangan qulaylik talabi — Mini App dizayn qoidasi
Oʻqilgan barcha qatlamlarda «accessibility» soʻzi **talab** bilan birga
faqat **bir joyda** uchraydi — Mini App dizayn koʻrsatmalarida:

> «All inputs and images should contain **labels for accessibility
> purposes**.» [E2|SRC-010]

**Shu bitta jumla:** [E2|SRC-010]
- **kimga qaratilgan?** — Mini App **ishlab chiquvchisiga**, Telegram
  mijoziga emas;
- **nimani qamraydi?** — kirish maydonlari va rasmlar uchun **yorliqlar**;
- **qanday tekshiriladi?** — **aytilmagan**.

> **Shuning uchun:** Telegramning oʻz interfeysi uchun **hujjatlangan
> qulaylik talabi topilmadi** — na FAQ da, na API da. Bu
> **funksiyaning yoʻqligini** emas, **hujjatning jimligini**
> bildiradi (VR-065 qoidasi). [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-010 · **Bogʻliq:** M43, M08

---

### M40-004 · Nega bu modulda **E1 ning yoʻqligi alohida muammo**
Boshqa modullarda hujjat yetarli edi, E1 esa **qoʻshimcha** dalil
boʻlardi. Bu yerda esa **aksincha**: hujjat jim, ya’ni **yagona**
javob manbai — **ilovaning oʻzi**.

| Savol | Kim javob beradi |
|---|---|
| Ekran oʻquvchi xabar pufagini oʻqiydimi? | **faqat E1** |
| Tugmalar oʻlchami yetarlimi? | **faqat E1** (+WCAG mezoni) |
| Faqat klaviatura bilan ishlash mumkinmi? | **faqat E1** |
| Animatsiyani kamaytirish sozlamasi bormi? | **faqat E1** |

> **Oqibati:** M40 hozircha **toʻliq emas** va buni yashirish
> mumkin emas (H15). **O-09** (computer-use ruxsati) hal boʻlsa, bu
> modul **bitta seansda** jiddiy toʻlishi mumkin — mashqlar aynan shu
> tartibda yozilgan.

**Bogʻliq:** O-09, O-11

---

## B. Mini App qatlami (qulaylikka tegishli qismlar)

### M40-005 · Mavzu — **real vaqtda** beriladi
`colorScheme`: «The color scheme currently used in the Telegram app.
Either **"light"** or **"dark"**.» [E2|SRC-010]

> «Mini Apps always receive data about the user’s current **color theme
> in real time**, so you can adjust the appearance of your interfaces to
> match it.» [E2|SRC-010]

Mavzu ranglari (`themeParams`) changelogda **sanalar bilan** qoʻshilgan:
`secondary_bg_color` (6.1) · `header_bg_color`, `accent_text_color`,
`section_bg_color`, `section_header_text_color`, `subtitle_text_color`,
`destructive_text_color` (7.0) · `section_separator_color` (7.6) ·
`bottom_bar_bg_color` (7.10). [E2|SRC-010]

**Manfiy natija:** sahifaning oʻqilgan qismida **kontrast** yoki
**oʻqilishi** haqida **bitta ham** talab yoʻq — faqat ranglarni
**kuzatib borish** tavsiya etiladi («monitoring the dynamic theme-based
colors»). Ya’ni **rang beriladi, kontrast kafolatlanmaydi**. [E2|SRC-010]

**Rasmiy manbalar:** SRC-010 · **Bogʻliq:** M16, M43

---

### M40-006 · Xavfsiz hudud — **bor, lekin qulaylik uchun deb aytilmagan**
| Maydon | Hujjat nima deydi |
|---|---|
| `safeAreaInset` | «…device’s safe area insets, accounting for system UI elements like **notches or navigation bars**» |
| `contentSafeAreaInset` | «…safe area for displaying content **free from overlapping Telegram UI elements**» |
| `viewportStableHeight` | «The height of the visible area … in its **last stable state**» — pastki elementlarni mahkamlash uchun |
| `viewportHeight` | yangilanish tezligi **yetarli emas**, pastki elementlarni mahkamlashda **ishlatilmasin** |

[E2|SRC-010]

**Dizayn koʻrsatmasi:** «Ensure that the app’s interface **respects the
safe area** … especially when using fullscreen mode.» [E2|SRC-010]

> Bu qoidalar **qulaylikka** foyda beradi (element kesilib qolmaydi),
> lekin sahifa ularni **qulaylik maqsadi** deb **atamaydi** — bu farq
> qayd etiladi, chunki maqsadni oʻzimiz yozib qoʻyish **manbasiz taxmin**
> boʻlardi.

**Rasmiy manbalar:** SRC-010

---

### M40-007 · Haptika va versiya darajasi — **yarim oʻqilgan** (halol qayd)
`isVersionAtLeast(version)`: «Returns **true** if the user’s app supports
a version of the Bot API that is **equal to or higher** than the version
passed as the parameter.» [E2|SRC-010]

`HapticFeedback` — jadvalda bor: «An object for controlling **haptic
feedback**», Bot API **6.1** da qoʻshilgan. [E2|SRC-010]

> **Halol chegara (VR-053):** `bots/webapps` sahifasi **114 934 belgi**,
> bu safar faqat **0–39 953** verbatim oʻqildi. Shuning uchun
> **`HapticFeedback` ning metodlari va qiymatlari** (`impactOccurred`,
> `notificationOccurred`, `selectionChanged` va ularning turlari) hamda
> funksiya **yoʻq boʻlganda degradatsiya** qoidasi bu yerda
> **yozilmadi** — ular **oʻqilmagan** qismda. [NOT VERIFIED·E5]
> (M40-031, 1-band)

**Rasmiy manbalar:** SRC-010 · **Bogʻliq:** M43, M08

---

### M40-008 · «Kontrast» soʻzi — bitta joyda, **oʻqilish haqida emas**
`requestFullscreen` qatorida: «This color helps determine a
**contrasting color** for the status bar and other UI controls.» [E2|SRC-010]

> Ya’ni gap **tizim paneli rangini tanlash** haqida, matnning
> **oʻqilishi** haqida emas. Oʻqilgan qatlamlarda **matn kontrasti**
> boʻyicha **bitta ham** talab topilmadi (qidirildi: `contrast`,
> `readability`, `WCAG`). [E2|SRC-010]

**Rasmiy manbalar:** SRC-010

---

## C. WCAG 2.2 — tashqi oʻlchov standarti

### M40-009 · Standart nima va **kimning** hujjati
`https://www.w3.org/TR/WCAG22/` — **W3C Recommendation**, sana:
**12-dekabr 2024**. [E2|SRC-132]

**Toʻrt tamoyil** (sahifadagi sarlavhalar): **1. Perceivable** ·
**2. Operable** · **3. Understandable** · **4. Robust**. [E2|SRC-132]

| Tamoyil | Sahifaning ta’rifi |
|---|---|
| Perceivable | «Information and user interface components must be presentable to users in ways they **can perceive**.» |
| Operable | **oʻqilmadi** — sahifaning bu qismi verbatim olinmadi [NOT VERIFIED·E5] |
| Understandable | «Information and the operation of the user interface must be **understandable**.» |
| Robust | «Content must be robust enough that it can be interpreted by a wide variety of user agents, **including assistive technologies**.» |

[E2|SRC-132]

> **Diqqat (§5.4):** bu **Telegram manbasi emas**. Undan Telegram
> haqida **hech qanday** xulosa chiqarilmaydi — u faqat **mezon**.

**Rasmiy manbalar:** SRC-132

---

### M40-010 · Uch daraja — va standartning **oʻz ogohlantirishi**
> «three levels of conformance are defined: **A (lowest), AA, and AAA
> (highest)**.» [E2|SRC-132]

Standart darhol chegarasini ham aytadi:

> «even content that conforms at the highest level (**AAA**) will **not
> be accessible to individuals with all types**, degrees, or
> combinations of disability.» [E2|SRC-132]

> **Saboq:** «AAA ga mos» degan yorliq ham **hamma uchun qulay** degani
> emas. Bu — M45 dagi «E2E hamma narsani himoya qilmaydi» qoidasining
> qulaylikdagi aksi.

**Rasmiy manbalar:** SRC-132

---

### M40-011 · WCAG 2.2 ning **toʻqqizta yangi** mezoni
| № | Nomi | Daraja |
|---|---|---|
| **2.4.11** | Focus Not Obscured (Minimum) | **AA** |
| 2.4.12 | Focus Not Obscured (Enhanced) | AAA |
| 2.4.13 | Focus Appearance | AAA |
| **2.5.7** | Dragging Movements | **AA** |
| **2.5.8** | Target Size (Minimum) | **AA** |
| **3.2.6** | Consistent Help | **A** |
| **3.3.7** | Redundant Entry | **A** |
| **3.3.8** | Accessible Authentication (Minimum) | **AA** |
| 3.3.9 | Accessible Authentication (Enhanced) | AAA |

[E2|SRC-132] [LIM-222]

**Limitlar:** LIM-222 · **Rasmiy manbalar:** SRC-132

---

### M40-012 · **Bitta mezon olib tashlandi**
> «WCAG 2.2 has **removed one success criterion, 4.1.1 Parsing**.»
> Mundarijada u «**Obsolete and removed**» deb belgilangan. [E2|SRC-132]

> Ya’ni standart ham **oʻzgaradi**: eski roʻyxatga tayangan tekshiruv
> **eskiradi**. Shuning uchun `limits.csv` da sana bor (LIM-219 … LIM-223).

**Rasmiy manbalar:** SRC-132

---

### M40-013 · Nishon oʻlchami — **24×24** (AA) va **44×44** (AAA)
> «at least **24 by 24 CSS pixels**» — 2.5.8 Target Size (Minimum), **AA**. [E2|SRC-132] [LIM-219]

**Besh istisno** (sahifadagi sarlavhalar): **Spacing** · **Equivalent** ·
**Inline** · **User Agent Control** · **Essential**. «Spacing»
istisnosida kichik nishonlar shunday joylashtirilishi kerakki,
«the circles **do not intersect** another target or the circle for
another undersized target». [E2|SRC-132]

Kuchaytirilgan variant — **2.5.5 Target Size (Enhanced)**, **AAA**:
«at least **44 by 44 CSS pixels**». [E2|SRC-132] [LIM-220]

Lugʻat: **CSS piksel** — «visual angle of about **0.0213 degrees**». [E2|SRC-132] [LIM-223]

**Limitlar:** LIM-219, LIM-220, LIM-223 · **Rasmiy manbalar:** SRC-132

---

### M40-014 · Fokus — koʻrinishi va **toʻsilmasligi**
| Mezon | Talab |
|---|---|
| **2.4.11** (AA) | fokusdagi element «**not entirely hidden** due to author-created content» |
| 2.4.13 (AAA) | fokus koʻrsatkichi **kamida 3:1** kontrast va «at least as large as the area of a **2 CSS pixel thick perimeter**» |

[E2|SRC-132] [LIM-221]

**Limitlar:** LIM-221 · **Rasmiy manbalar:** SRC-132

---

### M40-015 · Surish (dragging) — **bitta koʻrsatkich bilan** bajarilishi kerak
> 2.5.7 (AA): «can be achieved by a **single pointer without dragging**,
> unless dragging is **essential**» yoki «the functionality is determined
> by the **user agent** and not modified by the author». [E2|SRC-132]

> **Telegramga tegishli savol (da’vo emas):** «surib javob berish»
> (swipe-to-reply) va surib oʻchirish kabi imkoniyatlar uchun
> **surmasdan** muqobil yoʻl bormi? Javob **faqat E1** bilan olinadi
> (M40-018, 3-qator).

**Rasmiy manbalar:** SRC-132

---

### M40-016 · Kirish — **esda saqlash talab qilinmasligi** kerak
> 3.3.8 (AA): «A **cognitive function test** (such as **remembering a
> password** or solving a puzzle) is **not required** for any step in an
> authentication process unless that step provides at least one of the
> following». [E2|SRC-132]

Ruxsat etilgan toʻrt yoʻl (sahifadagi nomlar): **Alternative**
(«Another authentication method that does not rely on a cognitive
function test») · **Mechanism** · **Object Recognition** ·
**Personal Content**. [E2|SRC-132]

Sahifaning 2-eslatmasi mexanizmga misol beradi: «support for password
entry by **password managers**» va «**copy and paste**». [E2|SRC-132]

> **Telegramga tegishli savollar (da’vo emas):** bulut paroli (2SV)
> **esda saqlashni** talab qiladimi, parol menejeri bilan
> toʻldirilishiga ruxsat beriladimi, kirish kodini **nusxalash**
> mumkinmi? Bu uchtasi **M02/M34** bilan birga **E1** da tekshiriladi.

**Rasmiy manbalar:** SRC-132 · **Bogʻliq:** M02, M34

---

### M40-017 · Yordam va takroriy kiritish
| Mezon | Talab | Nomlangan variantlar |
|---|---|---|
| **3.2.6** Consistent Help (**A**) | yordam yoʻllari «occur in the **same order** relative to other page content» | Human contact details · Human contact mechanism · Self-help option · Fully automated contact mechanism |
| **3.3.7** Redundant Entry (**A**) | avval kiritilgan ma’lumot «**auto-populated**, or available for the user to **select**» | istisnolar: **essential** · xavfsizlik uchun kerak · ma’lumot **eskirgan** |

[E2|SRC-132]

**Rasmiy manbalar:** SRC-132

---

## D. Oʻlchov jadvali

### M40-018 · WCAG mezoni ↔ Telegramdagi joy ↔ **qanday tekshiriladi**
> Bu jadval **da’volar emas** — **savollar**. Har qatorning javobi
> **E1** bilan olinadi (mashqlarga qarang). Hech qaysi katakchaga
> «mos» yoki «mos emas» deb **yozilmagan**, chunki tekshirilmagan.

| WCAG mezoni | Telegramdagi joy | Qanday tekshiriladi |
|---|---|---|
| 2.5.8 Target Size (24×24) | reaksiya tugmalari, xabar menyusi, papka reykasi | ekranni kattalashtirib piksel oʻlchash |
| 2.5.7 Dragging | surib javob berish, surib arxivlash | surmasdan muqobil yoʻl bormi |
| 2.4.11 Focus Not Obscured | Web A/K da Tab bilan yurish | fokus pastki panel ostida qolmaydimi |
| 2.4.13 Focus Appearance | Desktop va Web | fokus halqasi koʻrinadimi, kontrasti |
| 3.3.8 Accessible Authentication | 2SV paroli, kirish kodi | parol menejeri va nusxa-koʻchirish ishlaydimi |
| 3.3.7 Redundant Entry | raqam almashtirish, qayta kirish | avvalgi ma’lumot takroran soʻraladimi |
| 3.2.6 Consistent Help | yordam yoʻllari (FAQ, bot, support) | joylashuvi barqarormi |
| 1.x Perceivable | ovozli xabar, media izohi | transkript/alt matn bormi (→M22, M37) |
| 4.x Robust | ekran oʻqiruvchi bilan | element nomlari e’lon qilinadimi |

**Bogʻliq:** M02, M22, M34, M37, M19

---

## E. Seedlar boʻyicha holat

### M40-019 · Ekran oʻqiruvchilar — **hujjatlanmagan**
TalkBack, VoiceOver, Narrator, NVDA — **FAQ da ham, API indeksida ham,
Mini App sahifasining oʻqilgan qismida ham yoʻq** (qidirildi). [E2|SRC-004, SRC-119, SRC-010]

**Qayerdan javob olinadi:** (1) **E1** — ilovada ekran oʻqiruvchi bilan
sinash; (2) **E3** — ochiq manba kodidagi `contentDescription`,
`accessibilityLabel` kabi atributlar (**oʻqilmadi**, →M48/M19).
[NOT VERIFIED·E5] (M40-031, 2-band)

---

### M40-020 · Kontrast va mavzular →**M16** (stub)
Mavzu, urgʻu rangi va fon — **M16** da. API qatlamida `api/colors`,
`api/themes`, `api/wallpapers` sahifalari bor, lekin ular
**qulaylik** nuqtai nazaridan **oʻqilmadi**. Mini App tomoni —
M40-005. [E2|SRC-119]

---

### M40-021 · Shrift va interfeys masshtabi →**M16/M22** (stub)
FAQ da `font size`, `text size`, `zoom`, `scale` **yoʻq** (M40-001).
Desktopdagi «Interface scale» sozlamasi **M16** da E1 bilan yozilgan
boʻlishi kerak — bu modul uni **takrorlamaydi**. [E2|SRC-004]

---

### M40-022 · Kamaytirilgan animatsiya — **mutlaqo yoʻq**
`reduce motion` · `animations` — **hech qayerda topilmadi**. Eng yaqin
jumla Mini App sahifasida va u **boshqa narsa** haqida:
«minimizing animations and visual effects on **low-performance
devices**» — ya’ni **ishlash**, foydalanuvchi **xohishi** emas. [E2|SRC-010, SRC-004]

> Farqni saqlab qolish muhim: «sekin qurilmada animatsiyani kamaytir» —
> **optimallashtirish**; «foydalanuvchi animatsiyani kamaytirishni
> soʻragan» — **qulaylik**. Hujjatda **ikkinchisi yoʻq**.

---

### M40-023 · Faqat klaviatura bilan ishlash →**M19** (stub)
Qisqartmalar `shortcuts.csv` da (**59 yozuv**, M19). Lekin ular
**qulaylik** sifatida emas, **tezkorlik** sifatida hujjatlangan;
«faqat klaviatura bilan **toʻliq** ishlash mumkinmi?» degan savolga
hujjat javob **bermaydi** → **E1**. [E2|SRC-004]

---

### M40-024 · Taglavha va transkript →**M22** (stub)
`api/transcribe` (SRC-056) — ovozli xabarni matnga oʻgirish, **M22**
da yozilgan. Video **taglavhalari** (subtitle) esa **hech qayerda
uchramadi** (qidirildi). [E2|SRC-056, SRC-004]

---

### M40-025 · Haptika →M40-007 (yarim oʻqilgan)

---

### M40-026 · Ovozli boshqaruv (†) — **NOT FOUND**
`voice control` · `dictation` — **topilmadi** (FAQ 99,95 %, API indeksi
toʻliq, Mini App sahifasining oʻqilgan qismi). §15 ning «mavjudligini
tekshir» talabi bajarildi: **bu seed uchun hujjatlangan funksiya
topilmadi**. [E2|SRC-004, SRC-119, SRC-010]

---

### M40-027 · Kognitiv qulaylik — faqat **tashqi** qatlamda
Telegram hujjatida bu mavzu **yoʻq**. WCAG tomonida esa aynan unga
qaratilgan **uchta** yangi mezon bor: **3.3.7** (takroriy kiritish),
**3.2.6** (yordamning barqarorligi), **3.3.8** (esda saqlashni talab
qilmaslik) — M40-016, M40-017. [E2|SRC-132]

---

### M40-028 · **Oʻzbek klaviatura maketlari** (†) — **NOT FOUND**
Telegram hujjatlarida klaviatura **maketi** (layout) mavzusi
**umuman** yoʻq: bu **operatsion tizim** darajasidagi masala. Eng yaqin
Telegram mavzusi — **til paketlari** (→**M33**) va **imlo**
(`glossary_uz.md`: `oʻ`/`gʻ` uchun U+02BB, tutuq U+2019). [E2|SRC-004, SRC-119]

> Amaliy maslahat sifatida yoziladigan narsa bor, lekin u **Telegram
> hujjati emas** — shuning uchun bu loyihada **da’vo qilinmaydi**.

---

### M40-029 · Mini App qulayligi →**M43** (stub)
Yagona hujjatlangan talab — M40-003 («labels for accessibility
purposes»). Chuqur muhandislik tomoni **M43** da. [E2|SRC-010]

---

### M40-030 · Test roʻyxati — **bu modul yozadi**
Quyidagi roʻyxat **manbadan olingan emas**: u WCAG mezonlaridan
(SRC-132) va bu moduldagi savollardan **yigʻilgan metod**. Shuning
uchun unda **Telegram haqida da’vo yoʻq** — faqat **qadamlar**.

1. **Ekran oʻquvchi:** chatlar roʻyxati → xabar → biriktirma → tugmalar;
   har qadamda element **nomi** e’lon qilinadimi?
2. **Faqat klaviatura:** Tab bilan yurib, xabar yozish va yuborish;
   fokus **koʻrinadimi** va **toʻsilmaydimi** (2.4.11, 2.4.13)?
3. **Nishon oʻlchami:** reaksiya va menyu tugmalari **24×24** dan
   kattami (2.5.8)?
4. **Surish:** surib javob berishga **muqobil** yoʻl bormi (2.5.7)?
5. **Masshtab:** interfeys 200 % da matn kesilmaydimi?
6. **Kontrast:** tungi va kunduzgi mavzuda matn/fon nisbati;
7. **Animatsiya:** tizimda «reduce motion» yoqilsa, ilova javob
   beradimi?
8. **Kirish:** parol menejeri va **nusxa-koʻchirish** ishlaydimi (3.3.8)?
9. **Transkript:** ovozli xabar matnga oʻgiriladimi (→M22), media
   izohi bormi (→M37)?
10. Natijalarni **ilova versiyasi va sana** bilan qayd eting.

---

## F. Qarzlar va hisobot

### M40-031 · `NOT VERIFIED` va **NOT FOUND** roʻyxati (7 band)
| № | Band | Qidirilgan atamalar / sabab | Qaysi qatlamda |
|---|---|---|---|
| 1 | `HapticFeedback` metodlari va degradatsiya qoidasi | sahifaning **74 981 belgisi oʻqilmadi** | API (Mini App) |
| 2 | Ekran oʻqiruvchi qoʻllab-quvvatlashi | screen reader · VoiceOver · TalkBack · Narrator · NVDA | **hamma qatlamda yoʻq** |
| 3 | Kamaytirilgan animatsiya sozlamasi | reduce motion · animations | **hamma qatlamda yoʻq** |
| 4 | Shrift/interfeys masshtabining **chegaralari** | font size · scale · zoom | FAQ da yoʻq → E1 |
| 5 | Faqat klaviatura bilan **toʻliq** ishlash | keyboard · focus | hujjat javob bermaydi → E1 |
| 6 | WCAG ning **Operable** tamoyili ta’rifi | sahifaning 39 962–89 962 oraligʻi **oʻqilmadi** | SRC-132 |
| 7 | Telegram interfeysining **har qanday** WCAG mezoniga mosligi | — | **faqat E1** (M40-018) |

**NOT FOUND (§15 talabi):** **ovozli boshqaruv** (M40-026) va
**oʻzbek klaviatura maketlari** (M40-028) — ikkalasi ham Telegram
hujjatlarida **mavjud emas**.

---

### M40-032 · Qaysi savolga qaysi qatlam javob berdi
| Savol | FAQ | API indeksi | Mini App | WCAG |
|---|---|---|---|---|
| Qulaylik umuman eslatiladimi? | **yoʻq** | **yoʻq** | **bir marta** (M40-003) | — |
| Ekran oʻqiruvchi? | yoʻq | yoʻq | yoʻq | «assistive technologies» (ta’rifda) |
| Kontrast? | yoʻq | yoʻq | faqat status-bar | **3:1** (fokus uchun) |
| Nishon oʻlchami? | yoʻq | yoʻq | yoʻq | **24×24 / 44×44** |
| Kirishda esda saqlash? | yoʻq | yoʻq | yoʻq | **3.3.8** |
| Mavzu (light/dark)? | — | `api/themes` | **`colorScheme`** | — |
| Haptika? | yoʻq | yoʻq | **bor** (yarim oʻqildi) | — |

> **Saboq:** bu modulda **Telegram qatlamlari deyarli boʻsh**, tashqi
> standart esa **toʻla**. Shuning uchun M40 ning qiymati — **javoblar**
> emas, **toʻgʻri savollar** va ularni **qanday oʻlchash** (M40-018,
> M40-030). Javoblar **E1** bilan keladi (O-09).
