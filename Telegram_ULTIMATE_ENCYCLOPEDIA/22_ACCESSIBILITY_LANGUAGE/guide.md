# M22 — ACCESSIBILITY & LANGUAGE (foydalanuvchi darajasi)

**Tekshirilgan:** rasmiy hujjatlar 2026-11-26 · E1 M16 va M19 dan
**Manbalar:** SRC-056, SRC-011, SRC-057 · **Kartalar:** `features.md` (M22-001 … M22-012)

> **Halol boshlanish:** Telegramda qulaylik (accessibility) boʻyicha **rasmiy markazlashgan
> hujjat yoʻq** — `telegram.org/accessibility` alohida sahifa emas. Shuning uchun bu
> modulning bir qismi `NOT VERIFIED` va chuqur material **M40** ga qoldirildi. [M22-001]

---

## Boshlangʻich: bugun ishlatish mumkin boʻlgan vositalar

1. **Ovozni matnga aylantiring.** Ovozli xabarni tinglash noqulay boʻlsa (yoki eshitish
   qiyin boʻlsa), transkripsiya tugmasidan foydalaning. Matn **bosqichma-bosqich**
   toʻldirilishi normal. [E2|SRC-056]
2. **Interfeysni kattalashtiring.** Desktopda `Settings › Default interface scale` —
   butun ilova kattalashadi. Alohida «matn oʻlchami» sozlamasi **yoʻq**. [E1 · M16-008]
3. **Shrift oilasini almashtiring.** `Chat Settings › Font family` — ba’zi shriftlar
   oʻqishni osonlashtiradi. [E1]
4. **Tilni sozlang.** `Settings › Language` — interfeys tili (M16, M33).

## Oʻrta: transkripsiya qanday ishlaydi va qancha bepul

**Jarayon:** soʻrov yuboriladi → javob **tayyorlanmoqda** holatida kelishi mumkin →
matn yangilanishlar bilan toʻldiriladi → natijani **«yaxshi/yomon»** deb baholash mumkin. [E2|SRC-056]

**Kvota (eng muhim nuans):** [E2|SRC-056]
- **Premiumsiz** foydalanuvchi **haftasiga** ma’lum sondagi xabarni oʻgira oladi, va
  har bir xabarning **davomiyligi** ham cheklangan;
- javobda **nechta urinish qolgani** va hisoblagich **qachon tiklanishi** koʻrsatiladi;
- **Premium** da esa bu imkoniyat cheksiz (`faq_premium` roʻyxatida). [E2|SRC-011]

Ya’ni «transkripsiya faqat Premiumda» degan keng tarqalgan fikr **toʻliq toʻgʻri emas** —
bepul kvota bor. Aniq sonlar server sozlamasida (`NOT VERIFIED`).

**Qoʻshimcha:** **video xabarlar** uchun ham transkripsiya Premium roʻyxatida bor
(M22-004), guruh **boostlari** esa yuqori darajalarda **cheksiz transkripsiya** beradi
(M22-005 → M31). [E2|SRC-011]

## Ilgʻor: klaviatura va hali javobsiz savollar

**Klaviatura:** Desktopda **59 ta** qisqartma bor — chat almashtirish, qidiruv, papkalar,
arxiv, kontaktlar, media boshqaruvi. Toʻliq roʻyxat `ASSETS/shortcuts.csv` da (M19). [E1]

**Hali tekshirilmagan (halol roʻyxat):**
- **Tab bilan fokus harakati** va fokus koʻrsatkichi (qisqartmalardan boshqa narsa);
- **ekran oʻquvchilar** (TalkBack, VoiceOver, Narrator/NVDA) bilan ishlash darajasi;
- **avtomatik subtitrlar**;
- **matnni ovozga aylantirish** (TTS) Telegram ichida bormi;
- mobil ilovalarda **matn oʻlchami** alohida sozlanadimi.

Bularning hammasi **M40** da — platforma hujjatlari va foydalanuvchi sinovi bilan.

---

## Keng tarqalgan xatolar va professional maslahatlar

- **Xato:** «transkripsiya faqat Premiumda» deb oʻylab, bepul kvotadan foydalanmaslik
  (M22-003).
- **Xato:** transkripsiya matni toʻliq chiqmaganda «ishlamadi» deb xulosa qilish — u
  **bosqichma-bosqich** toʻldiriladi (M22-002).
- **Xato:** Desktopda «font size» sozlamasini qidirib vaqt yoʻqotish — u yoʻq, oʻrniga
  **interfeys masshtabi** bor (M22-006).
- **Maslahat:** transkripsiyani baholang («yaxshi/yomon») — bu tizimni yaxshilaydi.
- **Maslahat:** koʻrish qiyinchiligi boʻlsa, masshtab **va** shrift oilasini birga
  sozlang; Desktopda bu ikkisi bir-birini toʻldiradi.
- **Maslahat:** sichqonchani ishlatish qiyin boʻlsa, `shortcuts.csv` dagi 10 ta asosiy
  qisqartmani oʻrganing (M19-006).

## Bogʻliq modullar

- Chuqur qulaylik tahlili (ekran oʻquvchilar, WCAG, kognitiv qulaylik) → **M40**
- Sozlamalar va masshtab → **M16** · Klaviatura qisqartmalari → **M19**
- Til paketlari va tarjima texnologiyasi → **M33** · Premium imkoniyatlari → **M10**
- Boostlar (cheksiz transkripsiya) → **M31** · Media va video xabarlar → **M13**, **M37**
