# M40 — Manbalar va tekshiruv yozuvi

**Sana:** 2026-11-28 · **Modul:** M40 ACCESSIBILITY & USER EXPERIENCE (chuqur)

---

## 1. VR-056 oldindan tekshiruvi

| Tekshiruv | Natija |
|---|---|
| `limits.csv` da `module=M40` | **0** yozuv → LIM-219 dan boshlandi |
| `sources.csv` da M40 ni koʻrsatuvchi manba | **0** — modul boʻsh sahifadan boshlandi |
| `core.telegram.org/bots/webapps` | **SRC-010** allaqachon registrda (M08) → **qayta ishlatildi** |
| `api/transcribe` | **SRC-056** registrda (M22) → stub uchun **qayta ishlatildi** |
| `www.w3.org/TR/WCAG22/` | registrda **yoʻq** edi → **SRC-132** (yagona yangi) |

---

## 2. Oʻqilgan manbalar (VR-053: hajm va oʻqilgan oraliq)

| SRC | URL | Hajmi | Qancha oʻqildi |
|---|---|---|---|
| **SRC-004** | `telegram.org/faq` | 133 187 belgi | **≈99,95 % verbatim** (ikki boʻshliq ≈66 belgi) |
| **SRC-119** | `core.telegram.org/api` | 27 573 belgi | **toʻliq** (bu modul uchun **qayta** oʻqildi) |
| **SRC-010** | `core.telegram.org/bots/webapps` | 114 934 belgi | **0–39 953 verbatim**; qolgan **74 981 belgi oʻqilmadi** |
| **SRC-132** | `www.w3.org/TR/WCAG22/` | 269 706 belgi | **0–39 962**, **89 962–129 924**, **139 962–179 924** verbatim; **39 962–89 962** va **179 924–269 706 oʻqilmadi** |

> **VR-053 yana ishladi.** `bots/webapps` ning qisqartmasi
> `isVersionAtLeast` va `viewportStableHeight` ni **«yoʻq»** dedi —
> ikkalasi ham verbatim jadvalda **bor** edi. Qisqartma **ishlatilmadi**.

---

## 3. Qatlamlar jadvali — bu modulda **boʻshliq** ham natija

| Qatlam | Nimani **berdi** | Nimani **bermadi** |
|---|---|---|
| **Foydalanuvchi** (SRC-004) | **hech narsa** — 27 atama, nol natija | hammasini |
| **API indeksi** (SRC-119) | **hech narsa** — qulaylik maqolasi yoʻq | hammasini |
| **Mini App** (SRC-010) | **bitta talab** (labels), `colorScheme`, xavfsiz hududlar, `isVersionAtLeast` | haptika tafsilotlari (oʻqilmadi), kontrast, ekran oʻqiruvchi |
| **Tashqi standart** (SRC-132) | tamoyillar, darajalar, **9 yangi mezon**, sonlar (24×24, 44×44, 3:1) | Telegram haqida **hech narsa** (va aytishi ham kerak emas) |

---

## 4. Tasdiqlangan asosiy da’volar (E2)

1. FAQ da qulaylikka bagʻishlangan **bironta savol ham, boʻlim ham
   yoʻq**; 27 atama qidirildi. [SRC-004]
2. API indeksida qulaylik havolasi **yoʻq**, «accessible» soʻzi ham
   **yoʻq**. [SRC-119]
3. «All inputs and images should contain **labels for accessibility
   purposes**.» [SRC-010]
4. `colorScheme`: «Either **"light"** or **"dark"**»; «Mini Apps always
   receive data about the user’s current color theme **in real time**».
   [SRC-010]
5. `safeAreaInset` — «notches or navigation bars»; `contentSafeAreaInset`
   — «free from overlapping Telegram UI elements»; `viewportHeight`
   pastki elementlarni mahkamlashda **ishlatilmasligi** kerak. [SRC-010]
6. `isVersionAtLeast(version)`: «Returns **true** if the user’s app
   supports a version … **equal to or higher**». [SRC-010]
7. `requestFullscreen` dagi yagona «contrast» eslatmasi **status bar**
   rangi haqida. [SRC-010]
8. «minimizing animations and visual effects on **low-performance
   devices**» — **ishlash**, qulaylik emas. [SRC-010]
9. WCAG 2.2 — **W3C Recommendation, 12 December 2024**. [SRC-132]
10. Tamoyillar: Perceivable («must be presentable to users in ways they
    **can perceive**»), Understandable, Robust («including **assistive
    technologies**»). **Operable ta’rifi oʻqilmadi.** [SRC-132]
11. Darajalar: «**A (lowest), AA, and AAA (highest)**»; AAA ham
    «**not be accessible to individuals with all types** … of
    disability». [SRC-132]
12. **Toʻqqizta** yangi mezon (2.4.11, 2.4.12, 2.4.13, 2.5.7, 2.5.8,
    3.2.6, 3.3.7, 3.3.8, 3.3.9) va **4.1.1 Parsing** — «**removed**»,
    «Obsolete and removed». [SRC-132]
13. 2.5.8: «at least **24 by 24 CSS pixels**» (AA); istisnolar:
    Spacing, Equivalent, Inline, User Agent Control, Essential;
    2.5.5: «at least **44 by 44 CSS pixels**» (AAA). [SRC-132]
14. 2.4.11: «not **entirely hidden** due to author-created content»;
    2.4.13: «contrast ratio of at least **3:1**» va «**2 CSS pixel**
    thick perimeter». [SRC-132]
15. 2.5.7: «**single pointer without dragging**, unless dragging is
    **essential**». [SRC-132]
16. 3.3.8: «A **cognitive function test** (such as **remembering a
    password** …) is **not required**…»; yoʻllar: Alternative,
    Mechanism, Object Recognition, Personal Content; 2-eslatma:
    «**password managers**», «**copy and paste**». [SRC-132]
17. 3.3.7: «**auto-populated**, or available for the user to
    **select**»; 3.2.6: «in the **same order** relative to other page
    content». [SRC-132]
18. Lugʻat: CSS piksel — «visual angle of about **0.0213 degrees**». [SRC-132]

---

## 5. `NOT VERIFIED` va **NOT FOUND** (VR-059)

| № | Band | Qidirilgan atamalar / sabab | Qatlam |
|---|---|---|---|
| 1 | `HapticFeedback` metodlari, degradatsiya qoidasi | sahifaning **74 981 belgisi oʻqilmadi** | SRC-010 |
| 2 | Ekran oʻqiruvchi qoʻllab-quvvatlashi | screen reader · VoiceOver · TalkBack · Narrator · NVDA | **hammasi** |
| 3 | «Reduce motion» sozlamasi | reduce motion · animations | **hammasi** |
| 4 | Shrift/masshtab chegaralari | font size · text size · zoom · scale | SRC-004 |
| 5 | Faqat klaviatura bilan toʻliq ishlash | keyboard · focus | **hammasi** |
| 6 | WCAG **Operable** tamoyilining ta’rifi | 39 962–89 962 **oʻqilmadi** | SRC-132 |
| 7 | Telegram interfeysining WCAG ga **mosligi** | — | **faqat E1** |

**NOT FOUND (§15 «mavjudligini tekshir»):**
- **ovozli boshqaruv** (`voice control`, `dictation`) — topilmadi;
- **oʻzbek klaviatura maketlari** — Telegram hujjatlarida **mavzu
  sifatida yoʻq** (OS darajasi; eng yaqin Telegram mavzusi — til
  paketlari, →M33).

---

## 6. Ikki metodologik xulosa

### 6.1 Manba **Telegramniki emas** — shuning uchun alohida qoida
SRC-132 — **W3C** hujjati. §5.4 ga koʻra u Tier A emas, shuning uchun:
- undan **Telegram haqida bitta ham da’vo** olinmadi;
- u faqat **oʻlchov mezoni** sifatida ishlatildi (M40-018 — jadvalda
  **savollar**, javoblar emas);
- registrda `tier=B` va `publisher=W3C` deb yozildi, izohda esa
  «**Telegram manbasi emas**» ogohlantirishi bor.

> Taqqoslash: M29 da **TON hujjatlari** aynan shu tartibda
> ishlatilgan — oʻz mavzusining rasmiy manbasi, lekin Telegram
> haqidagi da’vo uchun **yaroqsiz**.

### 6.2 «Hujjat jim» ≠ «funksiya yoʻq» — endi **eng katta miqyosda**
M37 da bu qoida bitta bayroq uchun (`invert_media`), M38 da bitta
sahifa uchun (`content-protection`) ishlatilgan edi. Bu yerda u
**butun mavzuga** tegishli: **27 atama**, **uch qatlam**, **nol
natija** — va shunga qaramay «Telegramda qulaylik yoʻq» deb
**yozilmadi**, chunki buni faqat **E1** koʻrsatadi (M40-004).

---

## 7. Oʻqilmagan / kuzatilmagan narsalar (halol roʻyxat)

- **`bots/webapps` ning 74 981 belgisi** — haptika, `ThemeParams` toʻliq
  roʻyxati, degradatsiya qoidasi shu yerda (M43 uchun ham kerak).
- **WCAG 2.2 ning 39 962–89 962 va 179 924–269 706 oraliqlari** —
  Operable tamoyili va «Understanding» boʻlimi.
- **`api/colors`, `api/themes`, `api/wallpapers`, `api/effects`,
  `api/reactions`** — indeksda koʻrindi, **oʻqilmadi** (M16/M26 mavzusi).
- **Ochiq manba kodi (E3)** — Android/iOS/Desktop repozitoriylarida
  `contentDescription`, `accessibilityLabel` kabi atributlarni
  qidirish **bajarilmadi** (→M48 bilan birga qilinsa samaraliroq).
- **E1 umuman yoʻq** (O-09) — bu modul uchun eng katta boʻshliq;
  mashqlar aynan shu boʻshliqni yopish uchun yozilgan.
- **Skrinshot yoʻq**: qulaylik tekshiruvi ilova oynasini va chat
  nomlarini koʻrsatadi (H7), E1 esa hali olinmagan.

---

## 8. Manbalar roʻyxati

| SRC | URL | Nima uchun |
|---|---|---|
| SRC-004 | `https://telegram.org/faq` | **manfiy natija** — 27 atama |
| SRC-010 | `https://core.telegram.org/bots/webapps` | yagona qulaylik talabi, `colorScheme`, xavfsiz hududlar |
| SRC-056 | `https://core.telegram.org/api/transcribe` | transkript stubi (→M22) |
| SRC-119 | `https://core.telegram.org/api` | **manfiy natija** — qulaylik maqolasi yoʻq |
| SRC-132 | `https://www.w3.org/TR/WCAG22/` | **tashqi standart** (W3C; Telegram manbasi **emas**) |

**Limitlar:** LIM-219 (24×24) · LIM-220 (44×44) · LIM-221 (fokus 3:1) ·
LIM-222 (9 yangi / 1 olib tashlangan) · LIM-223 (CSS piksel 0,0213°) —
**hammasi WCAG dan**, Telegramdan **emas**.
