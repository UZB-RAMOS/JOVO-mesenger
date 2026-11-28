# M03 — Feature cards (Chatlar va Xabarlar)

> Tekshirilgan: hujjatlar **2026‑11‑24** · imlo: prompt section 10 (oʻ/gʻ).
> Bu modul asosan **E2** (`telegram.org/faq` [SRC-004], `telegram.org/privacy` [SRC-006]) — Stage 1’da chatlar maxfiylik uchun ochilmadi (E1 yoʻq).
> Shaxsiy suhbat mazmuni bu faylda **yoʻq** (H7).

## Asosiy (home) kartalar

### M03-001 · Saqlangan xabarlar (Saved Messages)
Shaxsiy "ikkinchi miya" — qaydlar, xatchoʻplar va forward qilingan xabarlar uchun maxsus joy. [E2|SRC-004] Bulutda saqlanadi, barcha qurilmada koʻrinadi. **Bogʻliq:** M50 (produktivlik), M09 (bulut).

### M03-002 · Xabarni tahrirlash (Message Editing)
Oʻz xabaringizni **istalgan chatda** tahrirlash mumkin (bosib turib → Edit). [E2|SRC-004] Vaqt chegarasi FAQ’da koʻrsatilmagan (NOT VERIFIED). Tahrirlangan xabar "edited" belgisini oladi.

### M03-003 · Xabarni oʻchirish (Message Deletion) `[DOC-ONLY harakat]`
Bir-bir suhbatda yuborgan **va olgan** har qanday xabarni **ikkala tomon uchun**
oʻchirish mumkin va bunda **vaqt chegarasi yoʻq** — bu imkoniyat **5.5-versiyadan**
beri bor. [E2|SRC-004, SRC-006 §10.2] Guruhda — faqat oʻz xabaringiz; adminlar
**ommaviy oʻchirish** vositalariga ega. [E2|SRC-004]

**Uchta 48 soatni aralashtirmaslik kerak** (RT-B1 tuzatishi, VR-058):

| Qoida | Nimaga tegishli | Manba |
|---|---|---|
| **Vaqt chegarasi yoʻq** | **bir-bir** chatda ikkala tomon uchun oʻchirish | SRC-006 §10.2 (3-band) |
| **48 soat** | **bulutli chatlarda** umuman «barcha ishtirokchilar uchun» oʻchirishni tanlash oynasi | SRC-006 §10.2 (2-band) |
| **48 soat** | superguruh/kanalda oʻchirilgan yoki tahrirlangan xabarning **asl nusxasi admin jurnalida** saqlanishi — **oʻchirish oynasi emas** | SRC-006 §10.2 (4-band) |

**Ziddiyat ochiq qayd etiladi (§5.7):** §10.2 bulutli chatlar uchun 48 soatlik
oynani beradi, bir-bir chatlar esa bulutli chatlarning **bir qismi**. Sahifa
48 soatlik oyna bir-bir chatlarga **hali ham tegishlimi** yoki **yoʻqmi** —
buni **ochiq aytmaydi**. Loyiha **aniqroq** bandni (3-band: «vaqt chegarasi
yoʻq») ustun deb oladi, chunki u bir-bir chatni **nomma-nom** koʻrsatadi va
versiya bilan sanalgan. Jonli xatti-harakat **kuzatilmagan**. [NOT VERIFIED·E5]

Yashirin chatda oʻchirish — ilova narigi tarafga ham **oʻchirish buyrugʻini**
yuboradi. [E2|SRC-006 §10.2 (1-band)]

> **Manba qaydi:** `telegram.org/privacy` **oʻzbek tilida** xizmat qiladi
> (registrda: «served Uzbek»). Shuning uchun §10.2 dan **soʻzma-soʻz
> inglizcha** iqtibos keltirilmaydi — bandlar **raqami bilan** koʻrsatiladi
> va mazmuni qayta bayon qilinadi.

### M03-004 · Avto‑oʻchirish: global va per‑chat (Auto‑Delete) **home**
Har qanday chat info sahifasida `Auto‑Delete` ni tanlang: **24 soat / 7 kun / 1 oy** yoki boshqa muddat; keyin xabarlar **hamma uchun** oʻchadi. [E2|SRC-004] Yangi chatlar uchun **global** sozlama ham bor. [E2|SRC-004] **Bogʻliq:** M02 (maxfiylik), M39 (ma’lumot).

### M03-005 · Matn formati (Text Formatting)
Xabar maydonida matnni belgilab: **qalin (bold)**, *kursiv (italic)*, tagchiziq (underline), ustchiziq (strikethrough), **spoiler** (yashirin), `monospace`, havola (link), iqtibos (quote). [E2|SRC-004] **Bogʻliq:** bot formati → M07.

### M03-006 · Rejalashtirilgan xabarlar (Scheduled Messages)
Matn yozib, **Send** tugmasini bosib turib → `Schedule Message`; "Send When Online" varianti ham bor. [E2|SRC-004] **Bogʻliq:** M50.

### M03-007 · Qadab qoʻyish (Pinned Messages)
Xabarni chat tepasiga qadab qoʻyish mumkin. [E2|SRC-004 (FAQ xulosa)] Guruh/kanalda qadab qoʻyish → M05/M06.

### M03-008 · Qoralama (Drafts)
Yuborilmagan qoralama bulutda saqlanadi ("Delete All Cloud Drafts" mavjud). [E2|SRC-004] Qurilmalararo aniq sinxron xatti‑harakati FAQ’da tasdiqlanmagan (NOT VERIFIED).

### M03-009 · Yetkazish holati / belgilar (Check Marks)
Bitta belgi — xabar **Telegram bulutiga yetkazildi**; ikkita belgi — **oʻqildi**. [E2|SRC-004] Bir‑bir va kichik guruhlarda oʻqilgan aniq vaqtini koʻrish mumkin; kichik guruhda oʻqish vaqti **7 kun** saqlanadi. [E2|SRC-004]

### M03-010 · Forward va forward maxfiyligi (Forwarding)
Xabarni boshqa chatga forward qilish mumkin; "forwarded messages" maxfiyligi forwardda ismga havolani yashiradi (→M02). [E2|SRC-004] Yashirin chatdan forward **mumkin emas**. [E2|SRC-004] Oddiy chatlarda kontent saqlashni cheklash (no‑forwards) — guruh/kanal sozlamasi → M05/M06 (NOT VERIFIED bu yerda).

### M03-011 · Jim yuborish va spoiler (Silent / Spoiler)
Jim (ovozsiz) yuborish va spoiler (yashirin matn/media) — xabar maydoni/menyu orqali. Spoiler matn: [E2|SRC-004]. Jim yuborish: NOT VERIFIED (FAQ’da aniq yoʻq).

### M03-012 · Havola oldindan koʻrinishi (Link Previews)
Havola yuborilganda oldindan koʻrinish (preview) paydo boʻladi; uni oʻchirish/sozlash mumkin (†). Umumiy: [E2|SRC-004 format boʻlimi]; batafsil sozlamalar NOT VERIFIED.

## Stub kartalar (uyi boshqa modul)
- **M03-013 Guruh chatlari → M05** (bu yerda faqat kirish)
- **M03-014 Yashirin chatlar → M02** (E2E)
- **M03-015 Ovozli/video (round) xabarlar** — yuborish bor; batafsil media → M37/M09 (NOT VERIFIED detallar)
- **M03-016 Hujjat/audio/foto xabarlar → M09** (fayllar)
- **M03-017 Soʻrovnoma/viktorina/reaksiya → M26**
- **M03-018 Joylashuv/kontakt ulashish → M36**
- **M03-019 Xabar tarjimasi → M33**
- **M03-020 Qidiruv/filtrlar → M15**
- **M03-021 Media sifati/siqish → M09**
- **M03-022 Bildirishnomalar → M17**
- **M03-023 Mention/hashtag** — matn ichida; ijtimoiy → M38, qidiruv → M15

---
**Seed qamrovi:** M03 home seedlari (Saved, Edit, Delete, Auto‑Delete, Format, Scheduled, Pin, Draft, Check marks, Forward) kartalangan; qolganlari uy moduliga stub. NOT VERIFIED → `REPORTS/missing_features.md`.
