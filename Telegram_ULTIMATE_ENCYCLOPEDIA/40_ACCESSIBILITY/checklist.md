# M40 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2 — **oʻlchov moduli**) · **Sana:** 2026-11-28 ·
**Partiya:** B8 (5/5 — **B8 yakunlandi**)

- [x] Har seed uchun karta yoki qayd — **13/13 seed qoplandi**
  - [x] Ekran oʻqiruvchilar (TalkBack, VoiceOver, **Narrator/NVDA †**) →
        **M40-019** (`NOT VERIFIED` — faqat E1 yopadi)
  - [x] Kontrast va mavzular → **M16** (stub, M40-020) + Mini App ranglari M40-005
  - [x] Shrift va interfeys masshtabi → **M16/M22** (stub, M40-021)
  - [x] Kamaytirilgan animatsiya → **M40-022** (hujjatda **mutlaqo yoʻq**;
        eng yaqin jumla **ishlash** haqida)
  - [x] Faqat klaviatura bilan ishlash → **M40-023** (→M19 stub)
  - [x] Taglavha va transkriptlar → **M22** (stub, M40-024); subtitle **topilmadi**
  - [x] Haptika → **M40-007** (**yarim oʻqilgan**, halol qayd)
  - [x] **Ovozli boshqaruv †** → **M40-026: NOT FOUND**
  - [x] Kognitiv qulaylik → **M40-027** (faqat WCAG qatlamida: 3.3.7, 3.2.6, 3.3.8)
  - [x] **Oʻzbek klaviatura maketlari †** → **M40-028: NOT FOUND** (OS darajasi, →M33)
  - [x] Test roʻyxati → **M40-030** (10 qadam; **loyiha yozdi**, manbadan emas)
  - [x] Mini App qulayligi → **M43** (stub, M40-029) + yagona talab M40-003
  - [x] **WCAG 2.2 †** → **M40-009 … M40-017** (tashqi standart sifatida)
- [x] **VR-056 oldindan tekshiruvi:** `module=M40` → **0**; `used_in_modules`
      da M40 → **0**; lekin **SRC-010 va SRC-056 allaqachon registrda** edi →
      **qayta ishlatildi**, takroriy SRC **yaratilmadi** (yangi manba — **bitta**)
- [x] **§5.4 qoidasi — Telegram boʻlmagan manba alohida belgilandi:**
      SRC-132 (W3C) `tier=B`, `publisher=W3C`, izohda «**Telegram manbasi
      emas**»; undan **bitta ham** Telegram da’vosi olinmadi
- [x] **VR-053:** `bots/webapps` (114 934) va WCAG (269 706) **toʻliq
      oʻqilmadi** — oraliqlar `references.md` §2 da **aniq** yozildi.
      Qisqartma yana xato berdi (`isVersionAtLeast` ni «yoʻq» dedi) →
      **ishlatilmadi**
- [x] **VR-059 — har manfiy xulosa qidirilgan atamalar bilan:** FAQ da
      **27 atama**, Mini App sahifasida **7 atama**; jami **7 bandli**
      daftar + **2 ta NOT FOUND**
- [x] **VR-065 eng katta miqyosda qoʻllandi:** uch qatlamda **nol
      natija**, lekin «Telegramda qulaylik yoʻq» deb **yozilmadi** —
      faqat «**hujjat jim**» (M40-003, M40-004)
- [x] **Takrorlanish tekshiruvi (§10):** sarlavhada chegara jadvali;
      **olti** stub (M16, M19, M22, M33, M43, M08) — matn masshtabi va
      transkripsiya **M22** da qoldi, qisqartmalar **M19** da
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat
      `NOT VERIFIED`** ichida
- [x] Limitlar registrda: **LIM-219 … LIM-223** (5 yozuv) — **hammasi
      WCAG dan**, izohlarida «Telegram chegarasi emas» deb yozilgan
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor + §5.5 shtampi
- [x] Mashqlar: **4 ta** — **1-mashq** nishon oʻlchamini oʻlchaydi,
      **2-mashq** faqat klaviatura bilan yuborishni sinaydi,
      **3-mashq** ekran oʻqiruvchi bilan **M40-019 ni yopadi**,
      **4-mashq** WCAG 3.3.8 ni kirish oqimiga qoʻllaydi
- [x] Quiz: **10 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: VR-056 · hajm/oraliq jadvali · qatlamlar ·
      18 tasdiqlangan da’vo · daftar · ikki metodologik xulosa ·
      **oʻqilmagan narsalar**
- [ ] Skrinshotlar — **yoʻq**: E1 umuman olinmagan (**O-09**), ilova
      oynasi esa chat nomlarini koʻrsatadi (H7)
- [ ] QA Q1–Q12 — modul oxirida
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida
- [ ] **B8 checkpoint hisoboti (A.4)** — M36…M40 uchun

## Bu modulning xususiyati

**Loyihadagi eng katta manfiy natija.** Uch qatlamda **27 atama**
qidirildi va **bittasi ham** topilmadi; API indeksida qulaylik maqolasi
**umuman yoʻq**. Shunga qaramay xulosa «Telegramda qulaylik yoʻq»
**emas**, balki «**hujjat jim**» — farqni saqlash bu loyihaning asosiy
intizomi (M40-004).

**Yagona hujjatlangan talab** — Mini App dizayn qoidasi: «All inputs and
images should contain **labels for accessibility purposes**» — va u
**Telegram mijoziga emas, ishlab chiquvchiga** qaratilgan (M40-003).

**Yangi manba turi:** birinchi marta **Telegram boʻlmagan** standart
(W3C WCAG 2.2) **oʻlchov mezoni** sifatida keltirildi — undan Telegram
haqida da’vo olinmasligi alohida yozildi (§6.1).

**Modulning qiymati — javoblar emas, savollar:** M40-018 jadvali va
M40-030 roʻyxati **E1** bilan toʻldirilishi kerak. **O-09** hal boʻlsa,
bu modul **bitta seansda** jiddiy toʻladi.

## Krossmodul ulanishlar
M02 / M34 (kirish, 2SV, passkey — WCAG 3.3.8) · M16 (mavzu, kontrast,
masshtab) · M19 (klaviatura qisqartmalari, Desktop) · M22 (matn
masshtabi, transkripsiya) · M33 (til paketlari, oʻzbek matni) ·
M37 (media izohi, spoiler — koʻrish/eshitish) · M43 (Mini App
muhandisligi) · M48 (ochiq manba kodidan E3 dalil) ·
M20 (Web A/K da fokus va klaviatura).
