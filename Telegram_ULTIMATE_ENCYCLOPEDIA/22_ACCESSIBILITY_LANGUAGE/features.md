# M22 — ACCESSIBILITY & LANGUAGE (foydalanuvchi darajasi) · funksiya kartalari

**Tekshirilgan:** rasmiy hujjatlar 2026-11-26 · E1 havolalari M16 va M19 dan
**Asosiy manbalar:** SRC-056 (`api/transcribe`), SRC-011 (`faq_premium`),
SRC-057 (`api/translation` — asosan M33 uchun)

> **Modul doirasi (section 15).** Bu yerda **foydalanuvchi darajasidagi** qulaylik
> masalalari yoritiladi. Chuqur material (ekran oʻquvchilar, WCAG, kognitiv qulaylik,
> test checklisti) — **M40**. Til almashtirish — **M16**, tarjima texnologiyasi — **M33**.

---

### M22-001 · Manba holati: rasmiy «accessibility» sahifasi topilmadi
**Modul:** M22 · **Egasi (home):** M22 · **Xavf:** T0 · **Holat:** DRAFT

`telegram.org/accessibility` manzili tekshirildi: u **alohida sahifa emas** — umumiy
sahifaga yoʻnaltiradi (sarlavha «Telegram Messenger»). [E2 · manfiy natija]

**Natija:** qulaylik (accessibility) boʻyicha **rasmiy, markazlashgan hujjat yoʻq**.
Shuning uchun bu modulning bir qismi **`NOT VERIFIED`** boʻlib qoladi va dalil
quyidagi uch manbadan yigʻiladi:
1. **E1** — ilovada koʻrilgan sozlamalar (M16, M19);
2. **E2** — alohida funksiyalarning hujjatlari (transkripsiya, tarjima);
3. **M40** — platforma darajasidagi chuqur tahlil (keyingi partiyalarda).

**Rasmiy manbalar:** — · **Bogʻliq:** **M40**, M16, M19

---

### M22-002 · Ovozli xabar transkripsiyasi — qanday ishlaydi
**Xavf:** T0 · **Holat:** DRAFT · **Bu modulning uy funksiyasi**

**Nima bu?** Ovozli xabarni **matnga aylantirish**: eshitish imkoniyati cheklangan
foydalanuvchilar uchun ham, ovoz chiqarib tinglash noqulay boʻlgan holatlar uchun ham
asosiy qulaylik vositasi.

**Texnik oqim:** [E2|SRC-056]
1. Transkripsiya **soʻraladi** (`messages.transcribeAudio`).
2. Javobda **`pending`** belgisi boʻlishi mumkin — ya’ni matn hali tayyorlanmoqda.
3. Tayyor boʻlgan sari matn **yangilanishlar** bilan keladi (bir xil `transcription_id`
   bilan); `pending` belgisi ish tugamaguncha turadi.
4. Natijani foydalanuvchi **«yaxshi» yoki «yomon»** deb baholashi mumkin
   (`messages.rateTranscribedAudio`).

**Amaliy ma’no:** matn darhol toʻliq chiqmasligi **normal** — u bosqichma-bosqich
toʻldiriladi. Baholash tugmasi esa tizimni yaxshilashga xizmat qiladi.

**Platformalar**

| | Protokol | Windows | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-056 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** SRC-056 · **Bogʻliq:** M03, M10, **M40**

---

### M22-003 · Transkripsiya Premiumsiz ham bor — lekin kvota bilan
**Xavf:** T0 · **Holat:** DRAFT · **Muhim nuans**

Koʻpchilik «ovozni matnga aylantirish faqat Premiumda» deb biladi. Hujjat buni
**aniqlashtiradi**: [E2|SRC-056]

- **Premiumsiz** foydalanuvchilar **haftasiga** ma’lum sondagi xabarni transkripsiya
  qila oladi (`transcribe_audio_trial_weekly_number`); [LIM-054]
- har bir bunday xabarning **maksimal davomiyligi** ham cheklangan
  (`transcribe_audio_trial_duration_max`, soniyalarda); [LIM-055]
- javobda **nechta urinish qolgani** va **hisoblagich qachon tiklanishi** koʻrsatiladi
  (`trial_remains_num`, `trial_remains_until_date`).

**Premium tomoni:** `faq_premium` roʻyxatida **Voice-to-Text Conversion** Premium
imkoniyati sifatida sanalgan — ya’ni Premiumda bu **cheksiz**. [E2|SRC-011]

**Xulosa (ikki manbani birlashtirib):** transkripsiya **hammaga** ochiq, lekin
Premiumsiz — **haftalik bepul kvota** bilan. Aniq sonlar server sozlamasida va
hujjatda koʻrsatilmagan → `NOT VERIFIED·E5`.

**Limitlar:** LIM-054, LIM-055 · **Rasmiy manbalar:** SRC-056, SRC-011 · **Bogʻliq:** **M10**

---

### M22-004 · Video xabarlar uchun transkripsiya
**Xavf:** T0 · **Holat:** DRAFT

`faq_premium` dagi Premium imkoniyatlari roʻyxatida alohida qator bor:
**«Voice-to-Text for Video Messages»** — ya’ni dumaloq video xabarlar ham matnga
aylantiriladi. [E2|SRC-011]

**Dalil chegarasi:** bu — **roʻyxatdagi nom**; uning ishlash tafsiloti (kvota, davomiylik,
qaysi platformalarda) bu manbalarda ochilmagan → `NOT VERIFIED·E5`.

**Rasmiy manbalar:** SRC-011 · **Bogʻliq:** M10, M13 (video xabarlar), M37

---

### M22-005 · Guruh boostlari va cheksiz transkripsiya →M31
`faq_premium` dagi guruh **boost darajalari** roʻyxatida yuqori darajalarda
**«Unlimited Voice-to-Text Conversion»** imkoniyati koʻrsatilgan. [E2|SRC-011]

Ya’ni transkripsiya kvotasi **guruh boostlari** orqali ham kengayishi mumkin.
Boost mexanikasi va darajalar — **M31**.

---

### M22-006 · Matn oʻlchami va interfeys masshtabi →M16
**Xavf:** T1 · **Holat:** DRAFT

**E1 bilan aniqlangan (Telegram Desktop 7.4.6):** [E1 · M16-008]
- `Settings › Default interface scale` — slayder bilan butun interfeys kattaligi;
- `Chat Settings › Font family` — shrift **oilasi**;
- **alohida «font size» sozlamasi topilmadi**.

**Qulaylik nuqtai nazaridan:** koʻrish qiyinchiligi boʻlgan foydalanuvchi uchun
Desktopda asosiy vosita — **interfeys masshtabi**. Mobil ilovalarda matn oʻlchami
alohida sozlanadimi — `NOT VERIFIED·E5` (M40 da tekshiriladi).

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** **M16**, **M40**

---

### M22-007 · Klaviatura navigatsiyasi →M19
**Xavf:** T0 · **Holat:** DRAFT

Telegram Desktopda **59 ta** klaviatura qisqartmasi roʻyxatga olingan va ular
`ASSETS/shortcuts.csv` da saqlanadi (M19-006). [E1]

**Qulaylik ma’nosi:** sichqonchasiz ishlash imkoniyati **mavjud va keng** — chat
almashtirish, qidiruv, papkalar, arxiv, kontaktlar, media boshqaruvi hammasi
klaviaturadan bajariladi.

**Tekshirilishi kerak:** **Tab bilan fokus harakati** (klassik klaviatura navigatsiyasi)
va fokus koʻrsatkichining koʻrinishi — bu qisqartmalardan **boshqa** narsa va hali
tekshirilmagan → `NOT VERIFIED·E5` (M40).

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** **M19**, **M40**, M23

---

### M22-008 · Ekran oʻquvchilar (screen readers)
**Xavf:** — · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

Android TalkBack, iOS VoiceOver, Windows Narrator/NVDA bilan ishlash darajasi
**bu manbalarda tasvirlanmagan** va ilovada sinalmagan.

**Nega sinalmadi?** Ekran oʻquvchini yoqish — tizim darajasidagi oʻzgarish (T2 dan ham
kengroq ta’sir) va u butun ish stolining xulqini oʻzgartiradi; bu inspeksiya doirasidan
tashqarida.

**Keyingi qadam:** **M40** da — platforma hujjatlari (E2) yoki foydalanuvchi sinovi.

**Bogʻliq:** **M40**

---

### M22-009 · Media izohlari va subtitrlar
**Xavf:** — · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

Promptdagi «Captions» seedi ikki ma’noni anglatishi mumkin: **media tagidagi izoh**
(caption) yoki **video subtitri**. Birinchisi — M03/M37 doirasidagi oddiy funksiya;
ikkinchisi (avtomatik subtitr) **bu manbalarda topilmadi**.

**Keyingi qadam:** M37 (media) va M40 bilan birga aniqlanadi.

**Bogʻliq:** M03, M37, **M40**

---

### M22-010 · Matnni ovozga aylantirish (TTS)
**Xavf:** — · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

Telegramning oʻz ichida matnni ovozga aylantirish funksiyasi bor-yoʻqligi rasmiy
manbalarda **topilmadi**. Operatsion tizimning TTS vositalari bundan alohida.

**Eslatma:** transkripsiya (ovoz → matn) **bor** (M22-002), lekin teskari yoʻnalish
(matn → ovoz) tasdiqlanmagan.

**Bogʻliq:** **M40**

---

### M22-011 · Interfeys tili →M16 / M33
`Settings › Language` boʻlimi mavjud va joriy til oʻng tomonda koʻrsatiladi. [E1 · M16-015]
Tilni almashtirish — **M16**; til paketlari texnologiyasi, tarjima platformasi va
mahalliylashtirish — **M33**.

---

### M22-012 · Xabarlarni tarjima qilish →M33
**Xavf:** T0 · **Holat:** DRAFT (stub)

Telegram chat xabarlarini tarjima qilishni qoʻllaydi; **Premium** foydalanuvchilar
**real vaqtda chat tarjimasini** yoqishi mumkin. Tarjima qilingan matnda **uslub
belgilari** (qalin, kursiv, havola) faqat Premium uchun toʻgʻri joylashtiriladi. [E2|SRC-057]

Kanallar uchun **avtomatik tarjima** boost darajasiga bogʻliq. [E2|SRC-057] → **M31**

Toʻliq tavsif, shu jumladan real vaqt rejimining **aniq shartlari** — **M33**.

**Rasmiy manbalar:** SRC-057 · **Bogʻliq:** **M33**, M10, M31

---

## Seed qoplamasi (section 15)
Text Scaling → M22-006 →M16 · Accessibility settings → M22-001 (**rasmiy sahifa yoʻq**) →M40 ·
Keyboard Navigation → M22-007 →M19 · Screen Reader Support → M22-008 (`NOT VERIFIED`) →M40 ·
Captions → M22-009 (`NOT VERIFIED`) · Voice Transcription → **M22-002 + M22-003 (uy)** ·
Text-to-Speech → M22-010 (`NOT VERIFIED`) · Application/Interface Language → M22-011 →M16/M33 ·
Translation → M22-012 →M33.
**Qoʻshimcha topilgan:** transkripsiyaning **Premiumsiz haftalik kvotasi** (M22-003),
video xabarlar transkripsiyasi (M22-004), boost orqali cheksiz transkripsiya (M22-005),
tarjimada uslub belgilarining Premium sharti (M22-012).
