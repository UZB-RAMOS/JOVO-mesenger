# Toliq checklist (barcha modullar)

> **GENERATSIYA QILINGAN FAYL — qolda tahrirlamang.**
> Manba: 50 modul checklist.md fayllari
> Yigilgan: 2026-11-28 20:14 · Loyiha: Telegram ULTIMATE ENCYCLOPEDIA (MASTER PROMPT v2.0, section 16)
> Toldirilmagan (PENDING) modullar bu yerda "skelet" deb belgilanadi va mazmun hisoblanmaydi.
## 01_ACCOUNT_PROFILE

## M01 — Modul checklisti

- [x] Har bir asosiy seed uchun karta yoki NOT FOUND / stub→Mxx / NOT VERIFIED qayd etilgan (features.md)
- [~] Platforma matritsasi toʻliq — Windows E1; Android/iOS/Web ba’zi kartalarda NOT VERIFIED (missing_features.md)
- [x] Dalil teglari mavjud; E5 faqat NOT VERIFIED ichida
- [ ] Skrinshotlar — **saqlanmadi** (G0 standart: faqat kuzatish). Sabab qayd etilgan.
- [~] Limitlar — username qoidasi bor; son limitlari (akkaunt/bio) NOT VERIFIED (limits.csv boʻsh)
- [x] Darslik: Boshlangʻich / Oʻrta / Ilgʻor (guide.md)
- [x] Mashqlar (3 bosqich) — kutilgan natija + tekshirish bilan; oʻzgartiradiganlar foydalanuvchi uchun (practical_examples.md)
- [x] Test ≥ 8 savol + javob kaliti (quiz.md)
- [x] references.md toʻliq; TG/faq oʻqildi (SRC-004)
- [~] QA Q1–Q12 — qisman (quyida)
- [x] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md yangilandi

### QA holati (Q1–Q12)
- Q1 standart fayllar mavjud va boʻsh emas — ✅
- Q2 seedlar kartalangan/stub — ✅
- Q3 dalil teglari; E5 faqat NOT VERIFIED — ✅
- Q4 SRC-### registrda hal boʻladi (SRC-004/005) — ✅
- Q5 URL’lar sources.csv da; TG/faq 200 tasdiqlandi — ✅ (deactivate/privacy keyin)
- Q6 skrinshot — saqlanmadi (sabab bor) — N/A
- Q7 TODO/TBD/boʻsh katak yoʻq — ✅ (NOT VERIFIED — qonuniy status)
- Q8 imlo (yangi alifbo) — ✅ (eski oʻ/gʻ/sh/ch ishlatilmadi)
- Q9 sir/PII skani — modul fayllarida PII yoʻq (H7) — ✅
- Q10 havolalar/takror — ✅ (uy moduliga havola, takror yoʻq)
- Q11 kod bloklari — M01’da kod yoʻq — N/A
- Q12 test ≥8 + kalit; mashq kutilgan natija bilan — ✅

### Hali ochiq (M01 toʻliq FINAL uchun)
- M01-013 (Profile Color/Background/Links) E1 yoki E2 bilan tasdiqlash
- limits.csv: username/bio/akkaunt sonlari
- krossplatforma (Android/iOS/Web) E2
- telegram.org/privacy (E2)


## 02_PRIVACY_SECURITY

## M02 — Modul checklisti

- [x] Asosiy seedlar kartalangan yoki stub/NOT VERIFIED (features.md: M02-001..025)
- [~] Platforma matritsasi — Windows E1 + E2 (siyosat); krossplatforma yoʻllar qisman NOT VERIFIED
- [x] Dalil teglari; E5 faqat NOT VERIFIED ichida
- [ ] Skrinshotlar — saqlanmadi (G0 standart). Sabab qayd etilgan.
- [~] Limitlar — metadata 12 oy, auto‑delete 18 oy qayd; boshqa sonlar keyin (limits.csv)
- [x] Darslik: Boshlangʻich / Oʻrta / Ilgʻor (guide.md)
- [x] Mashqlar (3 bosqich) kutilgan natija + tekshirish bilan (practical_examples.md)
- [x] Test ≥ 8 (10 ta) + kalit (quiz.md)
- [x] references.md; TG/privacy + TG/faq oʻqildi
- [x] Har boshqaruv uchun "nima himoyalanadi / himoyalanmaydi" yozilgan (section talabi)
- [~] QA Q1–Q12 (quyida)
- [ ] **Mustaqil review (section 11.3)** — M02 yuqori xavfli modul: alohida tekshiruvchi yoki red‑team pass **PENDING** (tavsiya etiladi)

### QA holati (Q1–Q12)
- Q1 fayllar bor/boʻsh emas ✅ · Q2 seedlar ✅ · Q3 teglar ✅ · Q4 SRC registrda (004/006) ✅
- Q5 URL sources.csv da; TG/privacy+faq 200 ✅ · Q6 skrinshot N/A (sabab bor)
- Q7 TODO/boʻsh yoʻq ✅ · Q8 imlo yangi alifbo ✅ (grepda tekshiriladi) · Q9 PII yoʻq ✅
- Q10 havola/takror ✅ (uy moduliga havola) · Q11 kod yoʻq N/A · Q12 test+mashq ✅

### Hali ochiq (FINAL uchun)
- Mustaqil review (11.3) oʻtkazish
- CORE/api/end-to-end, srp, passkeys (E3) bilan M34 texnik ulash
- Exceptions (Always/Never) va Biometric/Suspicious login E1 bilan tasdiqlash
- limits.csv (session soni, exception soni va h.k.)


## 03_CHATS_MESSAGES

## M03 — Modul checklisti

- [x] Asosiy seedlar kartalangan yoki stub/NOT VERIFIED (features.md: M03-001..023)
- [~] Platforma matritsasi — asosan E2 (krossplatforma umumiy); E1 yoʻq (chatlar ochilmadi)
- [x] Dalil teglari; E5 faqat NOT VERIFIED ichida
- [ ] Skrinshotlar — yoʻq (chatlar ochilmadi; maxfiylik)
- [~] Limitlar — 48 soat (oʻchirish), 7 kun (oʻqish vaqti) qayd; tahrir vaqt chegarasi NOT VERIFIED
- [x] Darslik: Boshlangʻich / Oʻrta / Ilgʻor (guide.md)
- [x] Mashqlar (3 bosqich); oʻzgartiradiganlar Saqlangan/test‑akkaunt uchun (practical_examples.md)
- [x] Test ≥ 8 (10 ta) + kalit (quiz.md)
- [x] references.md; TG/faq + TG/privacy oʻqildi
- [~] QA Q1–Q12 (quyida)

### QA holati (Q1–Q12)
- Q1 fayllar bor/boʻsh emas ✅ · Q2 seedlar ✅ · Q3 teglar ✅ · Q4 SRC (004/006) ✅
- Q5 URL sources.csv da; 200 ✅ · Q6 skrinshot N/A (chatlar ochilmadi)
- Q7 TODO/boʻsh yoʻq ✅ · Q8 imlo+kirill grepda tekshirildi ✅ · Q9 PII yoʻq ✅
- Q10 havola/takror ✅ · Q11 kod yoʻq N/A · Q12 test+mashq ✅

### Hali ochiq (FINAL uchun)
- E1: Saqlangan xabarlar/test‑akkaunt orqali (ruxsat bilan)
- Tahrir vaqt chegarasi, qoralama sinxroni, jim yuborish, link‑preview, no‑forwards (oddiy chat)
- Media/fayl detallari → M09; reaksiya → M26


## 04_CHAT_ORGANIZATION

## M04 — Modul checklisti

- [x] Asosiy seedlar kartalangan yoki stub/NOT VERIFIED (features.md: M04-001..011)
- [~] Platforma matritsasi — E1 (papka‑bar, Windows) + E2 (asosan xulosa); krossplatforma NOT VERIFIED
- [x] Dalil teglari; xulosa manbalar aniq "tasdiqlanmagan" belgilangan
- [ ] Skrinshotlar — saqlanmadi (G0 standart)
- [~] Limitlar — pin/papka sonlari **tasdiqlanmagan** (limits.csv ga qoʻshilmadi)
- [x] Darslik: Boshlangʻich / Oʻrta / Ilgʻor (guide.md)
- [x] Mashqlar (3 bosqich); amallar mahalliy/qaytariladigan (practical_examples.md)
- [x] Test ≥ 8 (10 ta) + kalit (quiz.md)
- [x] references.md; TG/faq oʻqildi (papka qismi xulosa — qayd etilgan)
- [~] QA Q1–Q12 (quyida)

### QA holati (Q1–Q12)
- Q1 fayllar bor/boʻsh emas ✅ · Q2 seedlar ✅ · Q3 teglar ✅ · Q4 SRC (004) ✅
- Q5 URL sources.csv da; 200 ✅ · Q6 skrinshot N/A
- Q7 TODO/boʻsh yoʻq ✅ · Q8 imlo+kirill grep ✅ · Q9 PII yoʻq ✅
- Q10 havola/takror ✅ · Q11 kod yoʻq N/A · Q12 test+mashq ✅

### Hali ochiq (FINAL uchun)
- E1 bilan tasdiqlash: papka filtrlari, ulashish havolasi, avto‑arxiv, pin/papka soni, mark‑as‑unread
- FAQ **verbatim** bilan papka iboralari (hozir xulosadan)
- CORE/api/folders (E3) texnik asos


## 05_GROUPS_SUPERGROUPS

## M05 — Modul checklisti

- [x] Asosiy seedlar kartalangan yoki stub/NOT VERIFIED (features.md: M05-001..018)
- [~] Platforma matritsasi — E2 (faq); E1 yoʻq (guruh yaratilmadi); krossplatforma umumiy
- [x] Dalil teglari; xulosa manbalar aniq "tasdiqlanmagan" belgilangan
- [ ] Skrinshotlar — yoʻq (guruh yaratilmadi)
- [x] Limitlar — **a’zo 200 000** limits.csv (LIM-001, verbatim)
- [x] Darslik: Boshlangʻich / Oʻrta / Ilgʻor (guide.md)
- [x] Mashqlar (3 bosqich) — faqat **test‑akkaunt** (H14, [TEST-ACCT])
- [x] Test ≥ 8 (10 ta) + kalit (quiz.md)
- [x] references.md; TG/faq oʻqildi
- [~] QA Q1–Q12 (quyida)

### QA holati (Q1–Q12)
- Q1 fayllar bor/boʻsh emas ✅ · Q2 seedlar ✅ · Q3 teglar ✅ · Q4 SRC (004) + LIM-001 ✅
- Q5 URL sources.csv da; 200 ✅ · Q6 skrinshot N/A
- Q7 TODO/boʻsh yoʻq ✅ · Q8 imlo+kirill grep ✅ · Q9 PII yoʻq ✅
- Q10 havola/takror ✅ · Q11 kod yoʻq N/A · Q12 test+mashq ✅

### Hali ochiq (FINAL uchun)
- E1 (test‑akkaunt): guruh yaratish, admin, taklif, topics, moderatsiya
- FAQ verbatim yoki CORE/api/channels (E3): superguruh chegarasi, ban, Slow Mode, anonim admin
- Invite Links kengaytirish (home) — vaqtincha havola, QR, limit


## 06_CHANNELS

## M06 — Modul checklisti

- [x] Asosiy seedlar kartalangan yoki stub/NOT VERIFIED (features.md: M06-001..017)
- [~] Platforma matritsasi — E2 (faq_channels); E1 yoʻq (kanal yaratilmadi)
- [x] Dalil teglari; verbatim/xulosa ajratilgan
- [ ] Skrinshotlar — yoʻq (kanal yaratilmadi)
- [x] Limitlar — cheksiz obunachi (LIM-002), 200 qoʻlda taklif (LIM-003)
- [x] Darslik: Boshlangʻich / Oʻrta / Ilgʻor (guide.md)
- [x] Mashqlar (3 bosqich) — faqat **test‑akkaunt** ([TEST-ACCT], H14)
- [x] Test ≥ 8 (10 ta) + kalit (quiz.md)
- [x] references.md; TG/faq_channels oʻqildi (koʻpi verbatim)
- [~] QA Q1–Q12 (quyida)

### QA holati (Q1–Q12)
- Q1 fayllar bor/boʻsh emas ✅ · Q2 seedlar ✅ · Q3 teglar ✅ · Q4 SRC (007/004) + LIM-002/003 ✅
- Q5 URL sources.csv da; 200 ✅ · Q6 skrinshot N/A
- Q7 TODO/boʻsh yoʻq ✅ · Q8 imlo+kirill ✅ · Q9 PII yoʻq ✅
- Q10 havola/takror ✅ · Q11 kod yoʻq N/A · Q12 test+mashq ✅

### Hali ochiq (FINAL uchun)
- E1 (test‑akkaunt): kanal yaratish, admin, muhokama guruhi, imzo
- Egalikni oʻtkazish, rejalashtirilgan/jim postlar, tavsif qadamlari (verbatim/E1)
- CORE/api/channels (E3) texnik


## 07_BOTS_AUTOMATION

## M07 — Modul checklisti

- [x] Asosiy seedlar kartalangan yoki stub/NOT VERIFIED (features.md: M07-001..015)
- [~] Platforma matritsasi — bot API krossplatforma (server‑side); E1 yoʻq
- [x] Dalil teglari; verbatim/xulosa ajratilgan
- [ ] Skrinshotlar — yoʻq (bot yaratilmadi)
- [x] Limitlar — buyruq 32 belgi (LIM-004)
- [x] Darslik: Boshlangʻich / Oʻrta / Ilgʻor (guide.md)
- [x] Mashqlar (3 bosqich); bot foydalanuvchi tomonidan, token berilmaydi (H1, [TEST-ACCT])
- [x] Test ≥ 8 (10 ta) + kalit (quiz.md)
- [x] references.md; CORE/bots + /features oʻqildi
- [x] **Kod (§14.2):** grammY (TS) + aiogram (Python) echo; `.env.example` placeholder; xatolik + retry_after; mock test (`test_echo.py`); deploy eslatmasi (examples/README.md)
- [x] Sirlar: token faqat env; kodda token yoʻq (H1)
- [~] QA Q1–Q12 (quyida)

### QA holati (Q1–Q12)
- Q1 fayllar bor/boʻsh emas ✅ · Q2 seedlar ✅ · Q3 teglar ✅ · Q4 SRC (008/009) + LIM-004 ✅
- Q5 URL sources.csv da; 200 ✅ · Q6 skrinshot N/A
- Q7 TODO/boʻsh yoʻq ✅ · Q8 imlo+kirill normalize ✅ · Q9 sir/PII skani — token yoʻq, placeholder ✅
- Q10 havola/takror ✅ · Q11 kod bloklari: echo misollari **mock bilan** tekshirilgan; `tsc`/`py_compile` QA bosqichida — hozir UNTESTED belgisi bilan · Q12 test+mashq ✅

### Hali ochiq (FINAL uchun)
- CORE/bots/api (E2): base URL, getUpdates/setWebhook, rate limit sonlari
- Privacy detallari (/setprivacy, re‑add) verbatim
- Kodni `tsc --noEmit` / `python -m py_compile` bilan yuritish (tooling boʻlsa)
- Rivojlangan: scale/DB/queue → M42


## 08_MINI_APPS

## M08 — Modul checklisti

- [x] Asosiy seedlar kartalangan yoki stub/NOT VERIFIED (features.md: M08-001..013)
- [~] Platforma matritsasi — Web App krossplatforma; E1 yoʻq
- [x] Dalil teglari; verbatim/xulosa ajratilgan (validatsiya = xulosa)
- [ ] Skrinshotlar — yoʻq (Mini App yaratilmadi)
- [x] Limitlar — CloudStorage 1024/128/4096 (LIM-005/006/007)
- [x] Darslik: Boshlangʻich / Oʻrta / Ilgʻor (guide.md)
- [x] Mashqlar (3 bosqich); token berilmaydi (H1, [TEST-ACCT])
- [x] Test ≥ 8 (10 ta) + kalit (quiz.md)
- [x] references.md; CORE/bots/webapps oʻqildi
- [x] **Kod (§14.2):** `examples/validate_initdata.(js|py)` — server initData HMAC validatsiyasi, auth_date yangiligi, timing‑safe solishtirish; README (algoritm + ishlatish). Token faqat env (H1)
- [~] QA Q1–Q12 (quyida)

### QA holati (Q1–Q12)
- Q1 fayllar bor/boʻsh emas ✅ · Q2 seedlar ✅ · Q3 teglar ✅ · Q4 SRC (010) + LIM-005/006/007 ✅
- Q5 URL sources.csv da; 200 ✅ · Q6 skrinshot N/A
- Q7 TODO/boʻsh yoʻq ✅ · Q8 imlo+kirill normalize ✅ · Q9 sir/PII — token yoʻq, env ✅
- Q10 havola/takror ✅ · Q11 kod: validatsiya mantiqi standart kutubxona; **UNTESTED** (grammy/py oʻrnatilmagan) · Q12 test+mashq ✅

### Hali ochiq (FINAL uchun)
- initData validatsiya algoritmini **verbatim** tasdiqlash (hozir xulosa)
- Replay himoya, sessiya dizayni, CSP, TON Connect → M43
- Kodni `tsc`/`py_compile` bilan yuritish; integratsiya testi (mock)


## 09_FILES_CLOUD

## M09 — Modul checklisti

- [x] Asosiy seedlar kartalangan yoki stub/NOT VERIFIED (features.md: M09-001..013)
- [~] Platforma matritsasi — E2 (faq/premium); E1 qisman (Settings/Advanced Stage 1)
- [x] Dalil teglari; verbatim/xulosa ajratilgan
- [ ] Skrinshotlar — saqlanmadi (G0 standart)
- [x] Limitlar — fayl 2/4 GB (LIM-008/009), GIF 200 (LIM-010), <100 MB (LIM-011)
- [x] Darslik: Boshlangʻich / Oʻrta / Ilgʻor (guide.md)
- [x] Mashqlar (3 bosqich); kesh tozalash = T2 (foydalanuvchi/CR)
- [x] Test ≥ 8 (10 ta) + kalit (quiz.md)
- [x] references.md; TG/faq + faq_premium oʻqildi
- [~] QA Q1–Q12 (quyida)

### QA holati (Q1–Q12)
- Q1 fayllar bor/boʻsh emas ✅ · Q2 seedlar ✅ · Q3 teglar ✅ · Q4 SRC (004/011) + LIM-008..011 ✅
- Q5 URL sources.csv da; 200 ✅ · Q6 skrinshot N/A
- Q7 TODO/boʻsh yoʻq ✅ · Q8 imlo+kirill normalize ✅ · Q9 PII yoʻq ✅
- Q10 havola/takror ✅ · Q11 kod yoʻq N/A · Q12 test+mashq ✅

### Hali ochiq (FINAL uchun)
- "send as file" / original sifat — **verbatim** (hozir NOT VERIFIED)
- Auto‑download boshqaruvi, Storage Usage yoʻllari — E1 (test/Advanced)
- Fayl/media detallari → M37; eksport → M39


## 10_TELEGRAM_PREMIUM

## M10 — Modul checklisti

- [x] Asosiy seedlar kartalangan (features.md: M10-001..009) — indeks + obuna mexanikasi
- [~] Platforma matritsasi — Android/iOS/macOS/Desktop/Web (E2); E1 yoʻq
- [x] Dalil teglari; verbatim/xulosa ajratilgan
- [ ] Skrinshotlar — yoʻq (Premium sahifasi ochilmadi; H13)
- [x] Limitlar — pin 5 (LIM-012), bio 70 (LIM-013), username 10 (LIM-014); 4 GB (LIM-009), GIF 200 (LIM-010)
- [x] Darslik: Boshlangʻich / Oʻrta / Ilgʻor (guide.md)
- [x] Mashqlar (3 bosqich) — faqat hujjat/koʻrib chiqish; toʻlov foydalanuvchi (H13)
- [x] Test ≥ 8 (10 ta) + kalit (quiz.md)
- [x] references.md; TG/faq_premium oʻqildi
- [x] **H13:** obuna/sovgʻa/toʻlov — men bajarmayman; faqat hujjat
- [~] QA Q1–Q12 (quyida)

### QA holati (Q1–Q12)
- Q1 fayllar bor/boʻsh emas ✅ · Q2 seedlar ✅ · Q3 teglar ✅ · Q4 SRC (011) + LIM-009..014 ✅
- Q5 URL sources.csv da; 200 ✅ · Q6 skrinshot N/A
- Q7 TODO/boʻsh yoʻq ✅ · Q8 imlo+kirill normalize ✅ · Q9 PII yoʻq ✅
- Q10 havola/takror ✅ (indeks, home modulga havola) · Q11 kod yoʻq N/A · Q12 test+mashq ✅

### Hali ochiq (FINAL uchun)
- Aniq narx, "Doubled Limits" toʻliq itemlari (t.me/premium/3)
- Premium shartlari (TG/tos) E2
- **Generatsiya:** toʻliq PREMIUM ONLY jadvali barcha modul tugaganda (hozir 16 funksiya indeks)


## 11_TELEGRAM_BUSINESS

## M11 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-25 · **E1 yoʻq** (computer-use ruxsati berilmadi)

- [x] Har bir seed uchun karta yoki qayd bor (16/16):
      Business Account → M11-001 · Business Location → M11-003 · Opening Hours → M11-002 ·
      Business Profile → M11-001 + M01 · Quick Replies → M11-004 · Greeting → M11-005 ·
      Away → M11-006 · Chat Links → M11-008 · Business Chatbots / Connected Bots → M11-009 ·
      Automated Responses → MERGED (M11-005 + M11-006) · Business Permissions → M11-009 (qisman,
      NOT VERIFIED) · Customer Support → M11-015 · Business Settings / Features Availability /
      Premium Requirements → M11-014
- [x] Platforma matritsasi har bir kartada toʻliq (holatlar koʻchirilmagan; platforma qatorlari
      halol ravishda `NOT VERIFIED·E5`, protokol qatori E2)
- [x] Dalil teglari bor; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [ ] Skrinshotlar — **yoʻq**: computer-use ruxsati berilmadi (sabab kartalarda yozilgan)
- [x] Limitlar `limits.csv` ga yozildi: LIM-015, LIM-016, LIM-017, LIM-018
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor (`guide.md`)
- [x] Mashqlar (3 daraja) kutilgan natija va tekshirish usuli bilan; hammasi foydalanuvchi uchun yozilgan (H14)
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; Tier-A URL lar 2026-11-25 da tekshirildi (HTTP 200) va `sources.csv` da
- [x] Ziddiyat qayd etildi (section 5.7): Business = Premium ichidami yoki alohida obunami → VR-014, open_questions O-08
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi

### Ochiq ishlar
1. E1: har bir platformadagi aniq menyu yoʻli.
2. Tez javoblar va tanishtiruv uchun aniq sonli chegaralar.
3. Ulangan bot ruxsatlari → M42 bilan birga.
4. Narx va mintaqaviy mavjudlik (verbatim).


## 12_STORIES_SOCIAL

## M12 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-25 · **E1:** faqat ilova versiyasi (7.4.6 x64)

- [x] Har bir seed uchun karta yoki qayd bor (17/17 + 3 ta qoʻshimcha topilma):
      Personal/Group/Channel Stories → M12-001 · Create → M12-002 · Photos/Videos → MERGED (M12-002) ·
      Story Privacy → M12-006 · Duration/Expiration → M12-003 · Captions → M12-009 + `NOT VERIFIED` ·
      Stickers → M12-010 · Reactions → M12-008 · Links → M12-010 · Viewers → M12-007 ·
      Archives → M12-003 · Highlights → M12-004 · Editing → M12-005 · Statistics → M12-015 →M46 ·
      Boost Requirements → M12-016 →M31 · † live stories → M12-011 · † story albums → M12-012.
      **Qoʻshimcha:** stealth mode (M12-013), boshqalarning storylarini yashirish (M12-014), repost (M12-009).
- [x] Platforma matritsasi har bir kartada; holatlar koʻchirilmagan (platformalar halol `NOT VERIFIED·E5`)
- [x] Dalil teglari bor; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [ ] Skrinshotlar — **yoʻq**: story interfeysi maxfiylik sababli ochilmadi (sabab kartalarda)
- [x] Limitlar `limits.csv` da: LIM-019, LIM-020, LIM-021, LIM-022 (hammasi server sozlamasi, aniq son NOT VERIFIED)
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar (3 daraja), hammasi foydalanuvchi uchun yozilgan (H14)
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-023 tekshirildi (HTTP 200)
- [x] Egalik xaritasi: statistika →M46, boostlar →M31, reaksiyalar uyi →M26, jonli translyatsiya →M32 (takror tushuntirish yoʻq)
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi

### Ochiq ishlar
1. Story **muddati** (soat) va boshqa server sozlamalaridagi aniq sonlar.
2. Foydalanuvchi darajasidagi maxfiylik variantlari (M02 bilan birga).
3. Desktop da stories qoʻllab-quvvatlash darajasi (E1).
4. Live stories toʻliq oqimi (M32).


## 13_CALLS_COMMUNICATION

## M13 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-25 · **E1:** faqat ilova versiyasi va menyu bandlari

- [x] Har bir seed uchun karta yoki qayd bor (14/14 + 7 ta qoʻshimcha topilma):
      Voice/Video Calls → M13-001 · Group Calls → M13-004 · Voice/Video Chats → M13-005 ·
      Screen Sharing → M13-008 · Camera/Microphone/Noise Suppression → M13-016 (`NOT VERIFIED`) ·
      Call Privacy → →M02 · Peer-to-Peer → M13-003 · Call History → M13-016 (`NOT VERIFIED`) ·
      Call Notifications → M13-016 →M17 · Call Links → M13-006 · Group Call Management → M13-009 ·
      † call-encryption verification → M13-002.
      **Qoʻshimcha:** konferensiya va migratsiya, qoʻngʻiroq ichidagi xabarlar va reaksiyalar,
      pullik izoh/xayriya, RTMP, stream mode, qayta ulanish mantigʻi.
- [x] Platforma matritsasi har bir kartada; holatlar koʻchirilmagan
- [x] Dalil teglari bor; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [x] **E6 ishlatildi:** SRC-025 eskirgan hujjat sifatida belgilandi (2020-08-14 chegarasi)
- [ ] Skrinshotlar — **yoʻq**: qoʻngʻiroq interfeysi ochilmadi (qoʻngʻiroq — tashqi harakat, H14)
- [x] Limitlar `limits.csv` da: LIM-023 … LIM-028
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + texnik qoʻshimcha (nega 4 emoji yetarli)
- [x] Mashqlar (3 daraja), hammasi foydalanuvchi va test guruhi uchun yozilgan (H14)
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-024/025/026 2026-11-25 da tekshirildi (HTTP 200)
- [x] Egalik xaritasi: qoʻngʻiroq maxfiyligi →M02, bildirishnomalar →M17, translyatsiya →M32,
      reaksiyalar →M26, Stars →M27, live story →M12 (takror tushuntirish yoʻq)
- [x] **H1 qoidasi yozildi:** RTMP stream key — sir, hech qayerda koʻrsatilmaydi
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi

### Ochiq ishlar
1. Ilova interfeysi sozlamalari (kamera, mikrofon, shovqin bosish, qoʻngʻiroqlar tarixi) — E1.
2. Server sozlamalaridagi aniq sonlar (LIM-023, LIM-024, LIM-025).
3. Guruh qoʻngʻirogʻidagi ishtirokchilar soni chegarasi — manba topilmadi.
4. Konferensiya blokcheyn E2E tafsilotlari → M41/M45.


## 14_STICKERS_EMOJI

## M14 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-25 · **E1:** faqat ilova versiyasi

- [x] Har bir seed uchun karta yoki qayd bor (14/14 + 5 ta qoʻshimcha topilma):
      Static → M14-002 · Animated → M14-003 · Video → M14-004 · Custom Sticker Packs → M14-001 + M14-007 ·
      Emoji Packs / Custom Emoji / Premium Emoji → M14-005 · GIF Search → M14-016 (`NOT VERIFIED`) ·
      Sticker Search → M14-011 · Sticker Management → M14-008 + M14-010 · Favorites → M14-009 ·
      Sticker Creation → M14-007 · Emoji Reactions → →M26 · Emoji Status → →M01.
      **Qoʻshimcha:** adaptiv emoji, emoji kalit soʻzlari, takliflar, maxsus roʻyxatlar,
      biriktirilgan va mask stikerlar.
- [x] Platforma matritsasi kartalarda; holatlar koʻchirilmagan
- [x] Dalil teglari bor; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [x] **Manfiy natija qayd etildi:** `api/animated-stickers` soft-404 (SRC-030, iqtibos qilinmaydi)
- [ ] Skrinshotlar — **yoʻq**: stiker panelida shaxsiy toʻplamlar koʻrinadi (H7)
- [x] Limitlar `limits.csv` da: LIM-029 … LIM-037
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar (3 daraja), hammasi foydalanuvchi uchun yozilgan (H14); toʻlov yoʻq (H13)
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-027/028/029 2026-11-25 da tekshirildi (HTTP 200)
- [x] Egalik xaritasi: reaksiyalar →M26, emoji status →M01, saqlangan GIF limiti →M09,
      biznes tanishtiruvi →M11, media muharriri →M37 (takror tushuntirish yoʻq)
- [x] Krossmodul bogʻlanish topildi: salomlashuv stikeri ↔ **M11-007** (biznes tanishtiruvi ustun)
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi

### Ochiq ishlar
1. GIF qidiruvi uchun manba topish (TG/faq yoki E1).
2. Sevimlilar/yaqinda ishlatilganlar aniq sonlari (LIM-035, LIM-036).
3. Bitta toʻplamdagi maksimal stiker soni — manba topilmadi.
4. Ilova ichidagi muharrir qaysi versiyadan boshlab mavjud.


## 15_SEARCH_DISCOVERY

## M15 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-25 · **E1:** faqat ilova versiyasi

- [x] Har bir seed uchun karta yoki qayd bor (14/14 + 3 ta qoʻshimcha topilma):
      Global Search → M15-001 · Chat Search → M15-009 · Message Search → M15-002 + M15-007 ·
      Username Search → M15-014 (qisman) · Public Groups/Channels → M15-003 + M15-010 ·
      Bots Search → M15-004 · Media Search → M15-006 + M15-007 · Hashtag Search → M15-009 ·
      Search Filters → M15-007 · Search Operators → M15-014 (`NOT VERIFIED`) · Search History →
      M15-014 (`NOT VERIFIED`) · Similar Channels → M15-003 · Contact Discovery → M15-012 + M15-013 ·
      † public-posts search → M15-005 + M15-010.
      **Qoʻshimcha:** qidiruv hisoblagichlari, Downloads tabining lokalligi, homiylik natijalari.
- [x] Platforma matritsasi kartalarda; holatlar koʻchirilmagan
- [x] Dalil teglari bor; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [x] **Manfiy natijalar qayd etildi:** `api/hashtags`, `api/similar`, `api/usernames`,
      `api/public-posts` — hammasi soft-404 (VR-020)
- [ ] Skrinshotlar — **yoʻq**: qidiruv natijalarida shaxsiy chatlar koʻrinadi (H7)
- [x] Limitlar `limits.csv` da: LIM-038, LIM-039, LIM-040
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar (3 daraja); pullik qadam **ixtiyoriy** va ogohlantirish bilan (H13)
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-031, SRC-032 tekshirildi (HTTP 200)
- [x] Egalik xaritasi: maxfiylik →M02, kontaktlar →M01, Stars →M27, reklama →M30,
      storylar →M12, kanallar →M06 (takror tushuntirish yoʻq)
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi
- [ ] **B3 checkpoint hisoboti** (section 13.2) va **red-team oʻtishi** (section 11.2)

### Ochiq ishlar
1. Qidiruv tarixi va operatorlari uchun manba (TG/faq yoki E1).
2. Pullik post qidiruvining narxi va bepul slotlar soni (LIM-039).
3. Desktopda qaysi tablar mavjudligi (E1).


## 16_SETTINGS_PERSONALIZATION

## M16 — modul checklisti

**Holat:** DONE (core, **E1 + E2**) · **Sana:** 2026-11-25
**Alohida:** loyihadagi **birinchi E1 moduli** va **birinchi skrinshot** (IMG-0001)

- [x] Har bir seed uchun karta yoki qayd bor (16/16 + 6 ta qoʻshimcha topilma):
      Language → M16-015 · Theme / Light-Dark-System → M16-002 · Accent Colors → M16-003 ·
      Chat Background → M16-006 · Chat Themes → M16-005 · Font Size → M16-008 (`NOT VERIFIED`) ·
      Interface Scale → M16-008 · Animations → M16-011 · Stickers/Emoji Settings → M16-009 ·
      Sound Settings → →M17 · Appearance → M16-002 + M16-013 · Advanced Settings → M16-014 + M16-016 ·
      Data Settings → M16-016 · † power-saving → M16-011 · † tray/autostart → M16-012.
      **Qoʻshimcha (E1):** Your name color, Font family, Adaptive layout, Chat list quick action,
      system spell checker, ANGLE backend.
- [x] Platforma matritsasi: Windows **AVAILABLE·E1**, qolganlari halol `NOT VERIFIED·E5`
- [x] Dalil teglari bor; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [x] **Skrinshot olindi, kesildi, annotatsiyalandi va indekslandi** — IMG-0001
      (`16_system_integration_win_v7.4.6_001.png`); xom nusxa `_PRIVATE/raw/` dan **oʻchirildi** (section 9.3)
- [x] Skrinshotda shaxsiy ma’lumot yoʻq: faqat sozlamalar paneli kesib olindi (H7)
- [x] Limitlar `limits.csv` da: LIM-041, LIM-042
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + texnik qism (mavzu va fon)
- [x] Mashqlar (3 daraja); oʻzgartiradigan qadamlar **T1** va qaytarish usuli bilan
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-034/035/036 tekshirildi (HTTP 200); E1 manbasi alohida qator
- [x] **Foydalanuvchining joriy qiymatlari modul fayllariga yozilmadi** (section 8.4)
- [x] Egalik xaritasi: bildirishnomalar →M17, qisqartmalar →M19, saqlash →M09, proksi →M18,
      til →M33, qulaylik →M22/M40, eksport →M39, eksperimental →M49
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi

### Ochiq ishlar
1. Shrift kattaligi sozlamasi Desktopda bormi (M22/M40 bilan).
2. Interfeys masshtabi slayderining oraligʻi.
3. Boshqa platformalardagi yoʻllar (E1 yoki foydalanuvchi skrinshoti).
4. Mavzu fayli formati — tdesktop manbasidan (E3, M48).


## 17_NOTIFICATIONS

## M17 — modul checklisti

**Holat:** DONE (core, **E1 + E2**) · **Sana:** 2026-11-26 · **Skrinshot:** IMG-0002

- [x] Har bir seed uchun karta yoki qayd bor (10/10 + 7 ta qoʻshimcha topilma):
      Private/Group/Channel Notifications → M17-003 · Muted Chats → M17-011 →M04 ·
      Custom Notification Sounds → M17-010 · Notification Exceptions → M17-003 ·
      Desktop Notifications → M17-001 + M17-008 · Mobile Notifications → M17-016 (`NOT VERIFIED`) ·
      Notification Previews / Message Preview → M17-002 · Badge Counter → M17-007 ·
      Notification Scheduling → M17-016 (`NOT VERIFIED`) · **† Windows focus rejimi → M17-008 (E1 bilan tasdiqlandi)**.
      **Qoʻshimcha:** reaksiya bildirishnomalari, hodisalar, qoʻngʻiroq marshrutlash, ekrandagi
      joy va son, push shifrlash, bildirishnoma tuzilmasi, xizmat bildirishnomalari.
- [x] Platforma matritsasi: Windows **AVAILABLE·E1**, qolganlari halol `NOT VERIFIED·E5`
- [x] Dalil teglari bor; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [x] **Skrinshot:** IMG-0002 — kesildi (faqat sozlamalar paneli), annotatsiyalandi,
      indekslandi; xom nusxa oʻchirildi (section 9.3)
- [x] **H7 hurmat qilindi:** istisnolar roʻyxati (chat nomlari koʻrinadigan ekran) ochilmadi
- [x] Limitlar `limits.csv` da: LIM-043 … LIM-047
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar (3 daraja), qaytarish usullari bilan
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-037, SRC-038 tekshirildi (HTTP 200)
- [x] Egalik xaritasi: ovozsiz chatlar filtri →M04, reaksiyalar →M26, qoʻngʻiroqlar →M13,
      seanslar →M02, tahdid modeli →M45, push texnikasi →M41/M44
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi

### Ochiq ishlar
1. Mobil bildirishnomalar UI si va rejalashtirish (user-provided E1).
2. Desktopda maxsus tovush tanlash yoʻli.
3. «Use Windows notifications» yoqilganda joy/son sozlamalarining ta’siri (mashq 3.4 natijasi).
4. Tovush chegaralarining aniq sonlari (appConfig).


## 18_NETWORK_CONNECTION

## M18 — modul checklisti

**Holat:** DONE (core, **E1 + E2**) · **Sana:** 2026-11-26 · **Skrinshot:** IMG-0003

- [x] Har bir seed uchun karta yoki qayd bor (11/11 + 6 ta qoʻshimcha topilma):
      Proxy Settings → M18-001 · SOCKS5 / MTProto Proxy → M18-002 · Connection Type →
      M18-001 + M18-005 · Data Usage → M18-012 (`NOT VERIFIED`) · Network Settings → M18-001 ·
      Automatic Media Download → M18-011 →M09 · Connection Diagnostics / Problems → M18-013 →M24 ·
      Web Connectivity → M18-006 + M18-010 · Server-Side Restrictions → M18-014.
      **Qoʻshimcha:** proksi havolalari va parol xavfi, transportlar, DC migratsiyasi,
      fayl–DC bogʻliqligi, kalitlarning koʻchirilmasligi, CDN savoli.
- [x] Platforma matritsasi: Windows **AVAILABLE·E1**, qolganlari `NOT VERIFIED·E5`
- [x] Dalil teglari bor; mantiqiy xulosa **ochiq ravishda** «dalil emas (E5)» deb belgilandi (M18-004)
- [x] **Skrinshot:** IMG-0003 — proksi roʻyxati **boʻsh** edi, shuning uchun unda server manzili yoʻq;
      kesildi, annotatsiyalandi, indekslandi, xom nusxa oʻchirildi (section 9.3)
- [x] **H1:** `secret` va proksi paroli hech qayerda koʻrsatilmadi
- [x] **H6:** bloklashni chetlab oʻtish koʻrsatmasi yoʻq; noma’lum proksi tavsiya qilinmadi;
      tashkilot nazoratini aylanib oʻtish rad etildi (M18-014 da ochiq yozilgan)
- [x] **4.2:** `Add proxy` formasi ochilmadi; oyna `Close` bilan yopildi
- [x] Limitlar: LIM-048 (migratsiyalarning 95% i kirish bosqichida). Boshqa foydalanuvchi
      uchun son chegarasi bu manbalarda uchramadi
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + diagnostika jadvali
- [x] Mashqlar (3 daraja) — hammasi **kuzatish va diagnostika**, hech biri chetlab oʻtish emas
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-039…SRC-042 tekshirildi (HTTP 200)
- [x] Egalik xaritasi: MTProto →M41, infratuzilma →M44, nosozliklar →M24, fayllar →M09,
      sozlamalar →M16, Telegram Web →M20, tahdid modeli →M45
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi

### Ochiq ishlar
1. Data Usage (trafik statistikasi) mobil ilovada bormi.
2. `Proxy settings` dagi ⋮ menyusi va `Add proxy` formasining maydonlari.
3. MTProxy self-hosting uchun rasmiy repozitoriya (M48).
4. Boshqa platformalardagi yoʻllar (user-provided E1).


## 19_TELEGRAM_DESKTOP

## M19 — modul checklisti

**Holat:** DONE (core, **E1 + E2 + E3**) · **Sana:** 2026-11-26 · **Skrinshot:** IMG-0004
**Alohida:** `ASSETS/shortcuts.csv` **toʻldirildi** (59 yozuv) — registr endi `FINAL/TELEGRAM_SHORTCUTS_REFERENCE.md` ni toʻldiradi

- [x] Har bir seed uchun karta yoki qayd bor (18/18 + 4 ta qoʻshimcha topilma):
      Installation → M19-001 · Updates → M19-005 · Login / QR Login → →M34 · Multiple
      Accounts → M19-014 →M01 · Multiple Windows → M19-009 · **Keyboard Shortcuts → M19-006
      (uy)** · Drag and Drop / File Management → M19-015 (`NOT VERIFIED`) · Downloads →
      M19-012 →M09 · Desktop Notifications → →M17 · Local Storage / Cache → M19-012 →M09 ·
      Interface Settings → →M16 · Advanced Settings → M19-013 · Troubleshooting → M19-013 →M24 ·
      Log Files → M19-013 (`NOT VERIFIED`) · Portable Versions → M19-002 · Desktop Limitations →
      M19-016 · † Windows specifics → M19-001 + M19-010.
      **Qoʻshimcha:** litsenziya va buildlar, qisqartmalar ziddiyati, roʻyxatdan topilgan
      yangi funksiyalar, `tdata` kartasi.
- [x] Platforma matritsasi: Windows **AVAILABLE·E1**, qolganlari `NOT VERIFIED·E5`
- [x] **E3 ishlatildi:** rasmiy repozitoriya (litsenziya va build variantlari)
- [x] Dalil teglari bor; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [x] **Skrinshot:** IMG-0004 — kesildi, annotatsiyalandi, indekslandi, xom nusxa oʻchirildi
- [x] **H1 bajarildi:** `tdata` ochilmadi, roʻyxatga olinmadi, nusxalanmadi; M19-011 da
      **texnik tafsilotsiz** ogohlantirish yozildi (H6)
- [x] **shortcuts.csv** toʻldirildi (59 yozuv, E1); macOS/Linux halol `NOT VERIFIED`
- [x] Limitlar: LIM-049 (6 ta akkaunt sloti), LIM-050 (8 ta mahkamlangan chat qisqartmasi)
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar (3 daraja); `tdata` ga tegadigan mashq **yoʻq**
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-043, SRC-044 tekshirildi (HTTP 200)
- [x] Egalik xaritasi: sozlamalar →M16, bildirishnomalar →M17, tarmoq →M18, fayllar →M09,
      eksport →M39, diagnostika →M49/M24, akkauntlar →M01, ochiq kod →M48
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi

### Ochiq ishlar
1. macOS va Linux qisqartmalari (registrdagi boʻsh ustunlar).
2. «Apply AI style to text», «Open article editor», «Stash or restore message» tavsifi.
3. Drag and drop, alohida oynada chat ochish, log fayllari joylashuvi.
4. Desktop cheklovlarining toʻliq roʻyxati (M12, M14, M18 bilan).


## 20_TELEGRAM_WEB

## M20 — modul checklisti

**Holat:** DONE (core, **E2 + E3**) · **Sana:** 2026-11-26 · **E1 yoʻq (ataylab)**

- [x] Har bir seed uchun karta yoki qayd bor (12/12 + 4 ta qoʻshimcha topilma):
      Web A → M20-001 + M20-002 · Web K → M20-001 + M20-003 · Browser Login → M20-005 ·
      QR Authentication → M20-005 · Browser Notifications → M20-010 (`NOT VERIFIED`) ·
      Multiple Accounts → M20-011 (`NOT VERIFIED`) · Media Handling → M20-009 ·
      Chat Management → M20-011 (`NOT VERIFIED`) · Web Storage → M20-008 ·
      Browser Compatibility → M20-012 (`NOT VERIFIED`) · Web Limitations → M20-013 (`NOT VERIFIED`) ·
      Privacy and Security → M20-006 + M20-007.
      **Qoʻshimcha:** litsenziya, Web A ning tanlov tarixi va texnik asosi, Web K ning
      Webogram merosi, self-hosting va `API hash` sharti.
- [x] Platforma matritsasi: Web A va Web K uchun alohida ustunlar
- [x] Dalil teglari bor; brauzer mosligi boʻyicha **xulosa** ochiq ravishda
      `NOT VERIFIED·E5` deb belgilandi (M20-012)
- [x] **Skrinshot yoʻq va bu ataylab:** kirish sahifasida QR kod boʻladi (H1, section 9.4);
      sabab `features.md` boshida va `references.md` da yozilgan
- [x] **T2 hurmat qilindi:** brauzerda **kirilmadi** — kirish yangi seans yaratadi (section 6.4)
- [x] **H1:** QR kod va `API hash` boʻyicha qat’iy qoidalar yozildi
- [x] Limitlar: bu modulda foydalanuvchi uchun son chegarasi topilmadi
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar (3 daraja); kirish **foydalanuvchi** tomonidan, ogohlantirish bilan
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-045…SRC-048 tekshirildi (HTTP 200)
- [x] Egalik xaritasi: seanslar →M02, QR login oqimi →M34, firibgarlik →M45,
      bildirishnomalar →M17, Desktop →M19, ochiq kod →M48, API shartlari →M21
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi
- [ ] **B4 checkpoint hisoboti** va **red-team oʻtishi** (section 11.2, 13.2)

### Ochiq ishlar
1. Kirish va chiqish qadamlari (foydalanuvchi redaksiyalangan skrinshot bersa — Guided Mode).
2. Brauzer bildirishnomalari, koʻp akkaunt va media interfeysi.
3. Brauzer mosligi va veb cheklovlarining rasmiy roʻyxati.


## 21_DEVELOPER_PLATFORM

## M21 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-26 · **B5 ning birinchi moduli**

- [x] Har bir seed uchun karta yoki qayd bor (18/18 + 4 ta qoʻshimcha topilma):
      Telegram APIs → M21-001 · Bot API → M21-002 →M07 · MTProto → M21-003 →M41 ·
      TDLib → M21-004 · Telegram Login → M21-013 →M34 · Mini Apps API → M21-014 →M08 ·
      Passport → →M35 · Payment APIs → →M27 · API Authentication → M21-005 ·
      API Methods/Objects → M21-010 →M41 · API Errors → M21-010 · Rate Limits → M21-011 ·
      Developer Documentation → M21-001 · SDKs → M21-015 · Testing/Deployment → M21-015
      (`NOT VERIFIED`) · API terms → M21-007…M21-009 · `api_id`/`api_hash` → M21-005 ·
      † Gateway API → M21-012.
      **Qoʻshimcha:** ban va kuzatuv qoidalari, AI scraping taqiqi, brend qoidalari,
      userbotlar boʻyicha rasmiy asos.
- [x] Dalil teglari bor; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [x] **H1 bajarildi:** `api_id`, `api_hash` va token hech qayerda koʻrsatilmadi;
      `my.telegram.org` ga **kirilmadi**; mashqlarda faqat placeholder ishlatiladi
- [x] **H6 bajarildi:** userbot yozish oʻrgatilmaydi — sababi **rasmiy manba bilan**
      asoslandi (M21-006, M21-016)
- [x] **H13:** Gateway bilan bogʻliq hech qanday xizmat ulanmadi va toʻlanmadi
- [x] Limitlar `limits.csv` da: LIM-051, LIM-052, LIM-053
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + «qaysi API kerak» jadvali
- [x] Mashqlar (3 daraja); sirlarni saqlash mashqi **haqiqiy kalitsiz**
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-049…SRC-055 tekshirildi (HTTP 200)
- [x] Egalik xaritasi: botlar →M07/M42, Mini Apps →M08/M43, MTProto →M41, toʻlovlar →M27,
      Passport →M35, autentifikatsiya →M34, ochiq kod →M48, sinov →M49, limitlar →M25
- [x] **QA qoidasi yangilandi:** rasmiy `@telegram.org` manzili endi PII sifatida
      belgilanmaydi (allowlist; `recover@telegram.org` M21-006 da keltirilgan)
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi

### Ochiq ishlar
1. Rasmiy SDK lar roʻyxati va sinov muhiti tartibi (M42, M49).
2. Bot API ning lokal (self-hosted) serveri (M42, M44).
3. `telegram.org/tos/gateway` ning toʻliq mazmuni (M27/M34 bilan).
4. Gateway narxini keyingi partiyada qayta tekshirish (section 5.5).


## 22_ACCESSIBILITY_LANGUAGE

## M22 — modul checklisti

**Holat:** DONE (core, E2 + E1 havolalari) · **Sana:** 2026-11-26
**Doira:** foydalanuvchi darajasi; chuqur material **M40** ga qoldirildi (section 15)

- [x] Har bir seed uchun karta yoki qayd bor (9/9 + 4 ta qoʻshimcha topilma):
      Text Scaling → M22-006 →M16 · Accessibility settings → M22-001 (**rasmiy sahifa yoʻq**) ·
      Keyboard Navigation → M22-007 →M19 · Screen Reader Support → M22-008 (`NOT VERIFIED`) →M40 ·
      Captions → M22-009 (`NOT VERIFIED`) · **Voice Transcription → M22-002 + M22-003 (uy)** ·
      Text-to-Speech → M22-010 (`NOT VERIFIED`) · Interface Language → M22-011 →M16/M33 ·
      Translation → M22-012 →M33.
      **Qoʻshimcha:** Premiumsiz haftalik kvota, video xabarlar transkripsiyasi, boost
      orqali cheksiz transkripsiya, tarjimada uslub belgilarining Premium sharti.
- [x] Dalil teglari bor; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [x] **Manfiy natija qayd etildi:** `telegram.org/accessibility` alohida sahifa emas
- [x] **Muhim nuans tuzatildi:** «transkripsiya faqat Premiumda» degan keng tarqalgan
      fikr ikki manbani solishtirib aniqlashtirildi (M22-003)
- [x] Takror tushuntirish yoʻq: masshtab →M16, qisqartmalar →M19, tarjima →M33,
      chuqur qulaylik →M40 (faqat stub va havola)
- [ ] Skrinshot — **yoʻq**: bu modulda yangi ekran koʻrilmadi (M16/M19 dagi E1 ishlatildi)
- [x] Limitlar `limits.csv` da: LIM-054, LIM-055 (ikkalasi ham server sozlamasi)
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar (3 daraja); ulardan ikkitasi loyihaning **`NOT VERIFIED`** elementlarini
      yopishga xizmat qiladi (kvota sonlari va klaviatura chegaralari)
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-056, SRC-057 tekshirildi (HTTP 200)
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi

### Ochiq ishlar (hammasi M40 ga yoʻnaltirilgan)
1. Ekran oʻquvchilar va Tab navigatsiyasi.
2. Subtitrlar va TTS.
3. Mobil ilovalarda matn oʻlchami.
4. Transkripsiya kvotasining aniq sonlari (foydalanuvchi mashqi natijasi yordam beradi).


## 23_POWER_USER

## M23 — modul checklisti

**Holat:** DONE (retsept moduli) · **Sana:** 2026-11-26
**Doira:** section 15 — «Recipes that combine features through links; no new feature
explanations» + `workflows/` papkasi

- [x] Har bir seed uchun karta bor (14/14): Keyboard Shortcuts → M23-001 ·
      Advanced Search → M23-005 · Message Scheduling → M23-007 ·
      Chat Folder Optimization → M23-002 · Saved Messages Organization → M23-003 ·
      Multiple Accounts → M23-011 · Media Organization → M23-009 ·
      Chat Export → M23-010 · Notification Optimization → M23-004 ·
      Message Formatting → M23-008 · Customization → M23-012 ·
      Desktop Workflow → M23-013 · Privacy Optimization → M23-006 ·
      Productivity Workflows → M23-014
- [x] **Yangi funksiya tushuntirilmadi** — har bir karta uy moduliga havola qiladi
      (section 11, section 15.0)
- [x] **`workflows/` papkasi toʻldirildi — 6 ta toʻliq retsept**, har biri
      Maqsad / Qadamlar / Nima tejaydi / Xavf / Tekshirish / Qaytarish tuzilmasida:
      01 klaviatura kuni · 02 inbox zero · 03 saqlangan xabarlar ·
      04 bildirishnoma dietasi · 05 qidiruv retseptlari · 06 maxfiylik auditi
- [x] `features.md` dagi barcha `workflows/...` havolalari mavjud faylga ishora qiladi (Q10)
- [x] **Yangi SRC yaratilmadi** va bu `references.md` da ochiq yozildi
- [x] Har bir retseptda **xavf** boʻlimi bor; pullik Posts tabi (M15-005) va ommaviy
      seans tugatish (T3) alohida ogohlantirildi
- [x] H1 eslatmasi: Saqlangan xabarlarda parol/kod/hujjat rasmi saqlanmasligi
- [x] H6 eslatmasi: avtomatlashtirish faqat bot API orqali, userbot yoʻq
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + «Nima bu modulda YOʻQ»
- [x] Mashqlar: 6 ta (2 boshlangʻich, 2 oʻrta, 2 ilgʻor); barchasi T0/T1
- [x] Test: 10 savol + javoblar kaliti
- [ ] Skrinshot — **yoʻq**: bu modulda yangi ekran koʻrilmadi (M16/M17/M19 dagi E1)
- [x] QA Q1–Q12: **FAIL=0 WARN=0 MANUAL=1 PASS=11** (`REPORTS/qa_2026-11-26_M23.csv`)
- [x] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilandi
- [x] FINAL/ qayta generatsiya qilindi (25 hujjat; POWER_USER_GUIDE 19 KB)
- [x] **Generator nuqsoni topildi va tuzatildi (VR-031):** `workflows/` havolalari FINAL
      da uzilgan edi; `assemble_final.ps1` endi barcha nisbiy yoʻllarni qoida boʻyicha
      qayta yozadi (roʻyxat emas) — M24 ning `solutions/` papkasi ham avtomatik ishlaydi
- [x] **Meros dalil teglari (VR-032):** `[E# · <uy kartasi>]` shakli joriy etildi, 13 teg


## 24_TROUBLESHOOTING

## M24 — modul checklisti

**Holat:** DONE (core, E2 + E4) · **Sana:** 2026-11-26
**Doira:** foydalanuvchi darajasidagi nosozliklar; ishlab chiquvchi debug → **M49**,
limitlar roʻyxati → **M25**

- [x] Kartalar M24-001 … M24-022 (22 ta), 16/16 seed qoplandi (`features.md` oxirida xarita)
- [x] **`solutions/` papkasi: 8 muammo + tuzilma fayli**, har biri **olti qismli**:
      Belgi / Tezkor tekshiruv / Sabab / Yechim / Oldini olish / «Bu sizning holatingiz emas, agar…»
- [x] Olti qismli tuzilma `solutions/00_OQISH_TARTIBI.md` da ochiq ta’riflandi
- [x] Har bir faktik qator dalil tegi bilan; E5 `NOT VERIFIED` dan tashqarida yoʻq
- [x] **Yangi manbalar:** SRC-058 … SRC-062 (beshta) registrda
- [x] **Yangi limitlar:** LIM-059 … LIM-062 registrda
- [x] **Asosiy hissa (VR-033):** **Limited ≠ Frozen** — ikki holat ikki rasmiy manbadan
      solishtirildi; muzlatilgan akkauntning **oʻchirilish muddati** texnik hujjatdan
      topildi (foydalanuvchi FAQ sida bu yoʻq)
- [x] **Manba sifati ochiq belgilandi (VR-034):** rasmiy FAQ havola qilgan bildirishnoma
      qoʻllanmasi **2017** sanali → tier B / E4; faqat umumiy maslahatlari ishlatildi
- [x] H1: hech bir yechimda kod/parol soʻralmaydi; «Telegram hech qachon soʻramaydi»
      qoidasi alohida karta (M24-020)
- [x] H6: bloklashni chetlab oʻtish koʻrsatmasi **yoʻq** (M18 bilan bir xil qoida)
- [x] H7: `telegram.org/support` formasi **toʻldirilmadi**; shaxsiy ma’lumotni
      foydalanuvchi oʻzi kiritadi
- [x] T3 ochiq sanab oʻtildi: oʻchirish, chiqish, raqam almashtirish, ommaviy seans
      tugatish — bajarilmaydi (M24-022)
- [x] Mashqlarda **taqiqlangan** «mashqlar» alohida roʻyxat bilan rad etildi
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + «Nima bu modulda YOʻQ»
- [x] Test: 12 savol + javoblar kaliti
- [x] `references.md` da «Nega SRC-062 tier B» va `NOT VERIFIED` roʻyxati bor
- [ ] Skrinshot — **yoʻq**: nosozlik holatlari ataylab yuzaga keltirilmadi
- [x] QA Q1–Q12: **FAIL=0 WARN=0 MANUAL=1 PASS=11** (`REPORTS/qa_2026-11-26_M24.csv`) — birinchi urinishda toza
- [x] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilandi
- [x] FINAL/ qayta generatsiya qilindi (25 hujjat; yigʻma ensiklopediya 476 KB)
- [x] **VR-031 tuzatishi oʻzini oqladi:** `solutions/` havolalari FINAL da **avtomatik**
      toʻgʻri yozildi (M23 da qoidaga oʻtkazilgan generator) — Q10 birinchi urinishda PASS


## 25_LIMITS_RESTRICTIONS

## M25 — modul checklisti

**Holat:** DONE (generatsiya moduli) · **Sana:** 2026-11-26
**Doira:** section 15 — chegaralar registri; `features.md` **generatsiya qilinadi**

- [x] **Generator yozildi:** `_SYSTEM/tools/generate_limits_module.ps1` (UTF-8 BOM bilan)
- [x] `features.md` **toʻliq generatsiya qilindi**: 62 limit → **26 karta**
      (M25-001 … M25-026), 20 kategoriya + statistika + server sozlamalari +
      rejaga bogʻliq + E1 + E6 + yangilash tartibi
- [x] Qoʻlda fakt **yozilmadi**; faylda «qoʻlda tahrirlamang» ogohlantirishi bor
- [x] H9: generator eski `features.md` ni `_ARCHIVE/m25_features_*.md` ga nusxalaydi
- [x] Registr yaxlitligi: barcha 62 yozuvda 12 maydon toʻliq; `src_id` lar
      `sources.csv` da (QA **Q4** tasdiqlaydi)
- [x] **Uch qiymat turi** ajratildi: aniq son (45), server sozlamasi (17),
      diapazon/tavsif
- [x] **Chalkashlik ushlandi:** LIM-003 — kanal **obunachilari** chegarasi emas, egasi
      **qoʻlda taklif** qiladigan son (quiz 5-savol)
- [x] E6 yozuvi (LIM-026) alohida kartada va «joriy xatti-harakat uchun asos emas»
      izohi bilan
- [x] E1 yozuvlari (LIM-046, 049, 050) alohida kartada; **faqat Windows** ekani qayd etildi
- [x] Darslik: uch qiymat turi, eng koʻp soʻraladigan chegaralar jadvali, server
      sozlamalari bilan ishlash, sigʻim ↔ tezlik farqi
- [x] Mashqlar: 6 ta, ulardan **toʻrttasi** registrdagi `NOT VERIFIED` sonlarni
      toʻldirishga qaratilgan (LIM-012, LIM-017, LIM-018, LIM-054, LIM-055)
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md`: 26 manba → limit xaritasi, «nega limitlar sahifasi yoʻq»,
      `NOT VERIFIED` roʻyxati
- [x] H6: chegaralarni chetlab oʻtish koʻrsatmasi **yoʻq**
- [ ] Skrinshot — **yoʻq**: bu modulda yangi ekran koʻrilmadi
- [x] QA Q1–Q12: **FAIL=0 WARN=0 MANUAL=1 PASS=11** (`REPORTS/qa_2026-11-26_B5.csv`)
- [x] **Q3 generatorda tuzatildi (VR-036):** jadvalning «Dalil» ustuni endi haqiqiy
      teg beradi — `[E2 · SRC-031]` koʻrinishida (markdown jadvalda `|` ishlatilmaydi,
      shuning uchun `·` ajratgichi); 66 teg
- [x] **B5 red-team:** 14 PASS / 0 FAIL + metodologiya tuzatishi (VR-035)
- [x] **B5 checkpoint:** `REPORTS/checkpoint_B5.md`
- [x] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilandi; FINAL/ qayta
      generatsiya qilindi (25 hujjat; yigʻma ensiklopediya 519 KB)


## 26_INTERACTIVE_MESSAGING

## M26 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-26 · **Partiya:** B6 boshlandi
**Doira:** reaksiyalar (**uy moduli**), soʻrovnoma va viktorina, cheklistlar,
effektlar, dice, oʻyin platformasiga kirish

- [x] Kartalar M26-001 … M26-027 (27 ta); 17/17 seed qoplandi (`features.md` oxirida xarita)
- [x] **Reaksiyalar uy moduli sifatida yopildi:** M03, M05, M06, M10, M12, M13, M14,
      M17 dan keladigan havolalar uchun toʻliq tushuntirish shu yerda (section 11)
- [x] Har bir faktik qator dalil tegi bilan; `NOT VERIFIED` dan tashqarida E5 yoʻq
- [x] Jadval ichidagi teglar `·` ajratgichi bilan (VR-036 qoidasi)
- [x] **Yangi manbalar:** SRC-063 … SRC-068 (6 ta) registrda
- [x] **Manfiy natija:** SRC-069 (`api/polls`) va SRC-070 (`api/games`) soft-404 deb
      belgilandi — **DO NOT CITE** (M26-027)
- [x] **Yangi limitlar:** LIM-063 … LIM-074 (12 ta: 3 aniq son + 9 server sozlamasi)
- [x] **Eng qimmatli topilmalar:** obunachi-only soʻrovnomada **24 soat** a’zolik
      sharti (LIM-063) · davlat cheklovi **telefon raqamidan** hisoblanishi ·
      ochiq javobli soʻrovnomalar · oʻqilmagan ovozlar mexanizmi · bitta a’zoning
      barcha reaksiyalarini oʻchirish · cheklistlarda bajarilgan holatning saqlanishi
- [x] **«Nima serverda» jadvali** darslikda: dice natijasi, davlat kodi, reaksiya
      hisobi, standart reaksiya, pullik reaksiya maxfiyligi
- [x] H13: pullik reaksiya **yuborilmadi** va mashqlarda ham yoʻq; toʻlov → M27
- [x] H6: cheklovlarni chetlab oʻtish koʻrsatmasi yoʻq
- [x] H7: mashqlar **faqat** oʻz test guruhida; boshqalarning chatlarida taqiqlandi
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + «Nima serverda» + «Nima YOʻQ»
- [x] Mashqlar: 9 ta (T1 va ikkita T2); toʻrttasi registrdagi `NOT VERIFIED`
      sonlarni toʻldirishga qaratilgan
- [x] Test: 12 savol + javoblar kaliti
- [x] `references.md`: 6 manba + 2 soft-404 + tasdiqlanganlar va `NOT VERIFIED` roʻyxati
- [ ] Skrinshot — **yoʻq**: E1 keyingi bosqichga qoldirildi (sabab `references.md` da)
- [x] QA Q1–Q12: **FAIL=0 WARN=0 MANUAL=1 PASS=11** (`REPORTS/qa_2026-11-26_M26.csv`)
- [x] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilandi; FINAL/ qayta
      generatsiya qilindi (25 hujjat; yigʻma ensiklopediya 559 KB)
- [x] **Generator nuqsoni topildi va tuzatildi (VR-039):** M26 limitlari M25 da
      kategoriya kartasiga tushmagan edi; endi roʻyxatda boʻlmagan modul ham
      avtomatik karta oladi (M25-022) va skript ogohlantiradi


## 27_PAYMENTS_TELEGRAM_STARS

## M27 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-26 · **Partiya:** B6
**Doira:** Stars, toʻlov oqimi, pullik media va xabarlar, obunalar, qaytarimlar,
pul yechish; **hech qanday toʻlov bajarilmadi**

- [x] Kartalar M27-001 … M27-025 (25 ta); 20/20 seed qoplandi (`features.md` oxirida xarita)
- [x] **H13 qat’iy qoʻllandi:** Stars sotib olinmadi, toʻldirilmadi, sovgʻa qilinmadi,
      obuna ochilmadi, pul yechilmadi, hamyon ulanmadi, reklama toʻlovi qilinmadi
- [x] **H1:** 2SV paroli va vaqtinchalik toʻlov paroli soʻralmadi va koʻrsatilmadi;
      bu talab M27-009 va M27-012 kartalarida ochiq yozildi
- [x] Mashqlarda **pul sarflaydigan mashq yoʻq** — barchasi T0 yoki hujjat bilan ishlash
- [x] **Yangi manbalar:** SRC-071 … SRC-076 (6 ta) registrda
- [x] **Manfiy natija:** SRC-077 (`api/invoices`), SRC-078 (`api/stars-transactions`)
      soft-404 → **DO NOT CITE** (M27-025)
- [x] **Yangi limitlar:** LIM-075 … LIM-087 (13 ta: 6 aniq son + 7 server sozlamasi)
- [x] **Ikki manbadan tasdiqlangan fakt:** pullik xabarda **85%** (API formulasi +
      ToS soni) → LIM-076
- [x] **Eng muhim foydalanuvchi ogohlantirishlari karta sifatida yozildi:**
      xaridlar **yakuniy** (M27-019) · hisob oʻchirilsa balans **yoʻqoladi** (M27-019) ·
      Telegram Starsni **ushlab qolishi** mumkin (M27-020) · **mintaqaviy cheklov**
      (M27-002)
- [x] **Kam ma’lum topilmalar:** sotib olish kursi **≠** yechib olish kursi (M27-013) ·
      Star rating **tushishi** mumkin (M27-006) · obuna **faqat 30 kun** (M27-017) ·
      karta ma’lumoti Telegramda **saqlanmaydi** (M27-009) · forma **10 daqiqa** va
      takroriy bosish tranzaksiyani **takrorlamaydi** (M27-008)
- [x] Egalik xaritasi: sovgʻalar →M28, TON →M29, reklama →M30, giveaway →M31,
      pullik reaksiya →M26, Bot API toʻlovi →M07 (takror tushuntirish yoʻq)
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + pul kirish/chiqish jadvali +
      xato kodlari jadvali
- [x] Test: 12 savol + javoblar kaliti
- [x] `references.md`: 6 manba + 2 soft-404 + «bots/payments oʻqilmadi» qaydi +
      `NOT VERIFIED` roʻyxati
- [ ] Skrinshot — **yoʻq**: kuzatuv toʻlov oqimini ochishni talab qiladi (H13)
- [x] QA Q1–Q12: **FAIL=0 WARN=0 MANUAL=1 PASS=11** (`REPORTS/qa_2026-11-26_M27.csv`)
- [x] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilandi; FINAL/ qayta
      generatsiya qilindi
- [x] **VR-039 tuzatishi ishladi:** generator M27 ni roʻyxatda topmay **ogohlantirish**
      berdi va limitlarni umumiy nom bilan kartaga qoʻydi; keyin M27 kategoriya nomi
      qoʻshildi -> M25 da 28 karta


## 28_GIFTS_COLLECTIBLES

## M28 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-26 · **Partiya:** B6
**Doira:** sovgʻalar, kolleksiya sovgʻalari, bozor va auksionlar, Fragment
kolleksiyalari, ijodkor mukofotlari

- [x] Kartalar M28-001 … M28-020 (20 ta); 17/17 seed qoplandi (`features.md` oxirida xarita)
- [x] **H13 qat’iy qoʻllandi:** sovgʻa sotib olinmadi, aylantirilmadi, crafting
      qilinmadi, auksionda qatnashilmadi, sotilmadi, oʻtkazilmadi, TON ga
      chiqarilmadi; mashqlarda ham pul sarflaydigan topshiriq yoʻq
- [x] **H1:** TON ga chiqarish 2SV parolini talab qilishi qayd etildi va parol
      soʻralmadi (M28-013)
- [x] **Yangi manbalar:** SRC-079, SRC-080, SRC-081 (3 ta) registrda
- [x] **Manfiy natijalar:** SRC-082 … SRC-085 (**4 soft-404**) va SRC-086
      (**yoʻnaltirish tuzogʻi** — yangi tur) → DO NOT CITE (M28-020)
- [x] **Yangi limitlar:** LIM-088 … LIM-097 (10 ta: 3 aniq son + 7 server sozlamasi)
- [x] **Metodologiya yangilandi (VR-044):** manzilni **taxmin qilish** oʻrniga manba
      sahifadagi **havolani** olish; sarlavha tekshiruvi **yetarli emas**
- [x] **Ikki manbadan tasdiqlangan fakt (VR-043):** Stars kursining
      kafolatlanmasligi — API parametrlari + ijodkor ToS si
- [x] **Eng muhim foydalanuvchi ogohlantirishlari karta sifatida:** aylantirish
      sovgʻani **yoʻq qiladi** va narxdan **kam** beradi (M28-004) · koʻtarish
      atributlari **tasodifiy** (M28-006) · crafting **kafolatlanmagan** (M28-008) ·
      `hide_name` **anonimlik emas** (M28-003) · balans **sizning pulingiz emas**
      (M28-018) · mukofotlar **2/21 kun** kutadi (M28-017)
- [x] **Vaqt eshiklari** alohida tushuntirildi: `can_resell_at`, `can_craft_at`,
      `can_export_at` (darslikda jadval bilan)
- [x] Xavfsizlik: **himoyalangan taklif** va chatdagi **qoʻlda savdo** farqi
      (M28-011 → M45)
- [x] Egalik xaritasi: TON →M29, Stars va toʻlov →M27, giveaway →M31,
      emoji status →M01, mavzu/palitra →M16, reklama →M30 (takror tushuntirish yoʻq)
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + iqtisodiyot jadvali + huquqiy qatlam
- [x] Mashqlar: 8 ta, barchasi **T0** yoki hujjat bilan ishlash
- [x] Test: 12 savol + javoblar kaliti
- [x] `references.md`: 3 yangi manba + 2 qayta ishlatilgan + 4 soft-404 +
      yoʻnaltirish tuzogʻi + `NOT VERIFIED` roʻyxati
- [ ] Skrinshot — **yoʻq**: kuzatuv sovgʻa sotib olishni talab qiladi (H13)
- [x] QA Q1–Q12: **FAIL=0 WARN=0 MANUAL=1 PASS=11** (`REPORTS/qa_2026-11-26_M28.csv`)
- [x] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilandi; FINAL/ qayta
      generatsiya qilindi; M25 ga **M28 kategoriyasi** qoʻshildi (29 karta, 97 limit)


## 29_TON_BLOCKCHAIN

## M29 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-26 · **Partiya:** B6
**Doira:** Telegramning TON bilan integratsiyasi; TON blokcheynining oʻzi **emas**

- [x] Kartalar M29-001 … M29-013 (13 ta); 13/13 seed qoplandi (`features.md` oxirida xarita)
- [x] **H13 qat’iy qoʻllandi:** hamyon ulanmadi, TON yuborilmadi/qabul qilinmadi,
      NFT import qilinmadi, hech narsa sotib olinmadi; mashqlarda ham bunday
      topshiriq **yoʻq**
- [x] **H1:** TON ga chiqarish va daromadni yechish 2SV parolini talab qilishi qayd
      etildi; parol soʻralmadi (M29-004, M29-005)
- [x] **Moliyaviy maslahat berilmadi:** narx prognozi, hamyon tanlash, ayirboshlash
      va soliq maslahati ataylab **yoʻq** (M29-012 jadval bilan tushuntiradi)
- [x] **Doira ochiq belgilandi:** TON protokoli, hamyon ilovalari va birjalar
      Telegram hujjatlaridan tashqarida → yozilmadi
- [x] **Yangi manba:** SRC-087 (`api/config`) registrda
- [x] **Manba havoladan olindi (VR-044 qoidasi):** `api/config` manzili taxmin
      qilinmadi — u `api/stars` dagi havolalardan topildi
- [x] **Yangi limitlar:** LIM-098 … LIM-102 (5 ta, **standart qiymat** sifatida
      belgilangan)
- [x] **Mavjud limitlar yangilandi (qiymat almashtirilmadi, izoh qoʻshildi):**
      LIM-086 (sell 1410), LIM-087 (withdraw 1300), LIM-097 (900 promille)
- [x] **Metodologiya topilmasi (VR-046):** `api/config` **standart qiymatlar**
      obyektini beradi → loyihada uch daraja ajratildi (aniq son / standart qiymat /
      jonli qiymat); `references.md` da jadval bilan yozildi
- [x] **Uchinchi tasdiq:** kurs farqi endi uch manbadan — texnik (SRC-071), huquqiy
      (SRC-081), raqamli (SRC-087) → M29-009
- [x] **Eng muhim xavfsizlik fakti:** hosted sovgʻada egalik **TON hamyonida**
      qoladi — profil yoki skrinshot **egalikni isbotlamaydi** (M29-006, M29-013)
- [x] Egalik xaritasi: Stars va toʻlov →M27, sovgʻalar →M28, reklama →M30,
      username →M01, API tiplari →M41, tahdid modeli →M45 (takror tushuntirish yoʻq)
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + «Nima YOʻQ»
- [x] Mashqlar: 7 ta, barchasi **T0** yoki hujjat bilan ishlash (bittasi 2SV yoqish
      tavsiyasi — **T2**, foydalanuvchi oʻzi bajaradi)
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md`: yangi manba + 5 qayta ishlatilgan + **standart qiymatlar
      qatlami** jadvali + `NOT VERIFIED` roʻyxati (6 band)
- [ ] Skrinshot — **yoʻq**: kuzatuv hamyon yoki TON balansini talab qiladi (H13)
- [x] QA Q1–Q12: **FAIL=0 WARN=0 MANUAL=1 PASS=11** (`REPORTS/qa_2026-11-26_M29.csv`)
- [x] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilandi; FINAL/ qayta
      generatsiya qilindi; M25 ga **M29 kategoriyasi** qoʻshildi (30 karta, 102 limit)
- [x] **Yangi ochiq ish O-10** qayd etildi (`REPORTS/open_questions.md`): registrdagi
      barcha config kalitlarini `api/config` standartlari bilan toʻldirish


## 30_TELEGRAM_ADVERTISING

## M30 — modul checklisti

**Holat:** DONE (core, E2) · **Sana:** 2026-11-26 · **Partiya:** B6 (oxirgi modul)
**Doira:** homiylik xabarlarining texnik qoidalari, Ad platformasi qoidalari,
daromad ulashish

- [x] Kartalar M30-001 … M30-018 (18 ta); 16/16 seed qoplandi (`features.md` oxirida xarita)
- [x] **H13:** reklama sotib olinmadi, Ad platformasiga kirilmadi, toʻlov qilinmadi;
      mashqlarda byudjet yoki narx maslahati **yoʻq**
- [x] **H7:** boshqa odamlarning kanallari ochilmadi; mashq **rasmiy sinov kanalini**
      (`t.me/SecretAdTestChannel`) ishlatadi — bu hujjatda berilgan
- [x] **Yangi manbalar:** SRC-088, SRC-089, SRC-090 registrda
- [x] **SRC-090 ning URL i havoladan olindi** (VR-044 qoidasi), taxmin qilinmadi
- [x] **Manfiy natija:** SRC-091 (soft-404) va SRC-092 (**yoʻnaltirish tuzogʻi**)
      → DO NOT CITE; `promote.telegram.org` esa **haqiqiy** yoʻnaltirish deb
      ajratildi (M30-018)
- [x] **Yangi limitlar:** LIM-103 … LIM-110 (8 ta, barchasi **aniq son** yoki sana)
- [x] **Oʻqilmagan manba ochiq qayd etildi:** `ads.telegram.org/tos` — havoladan
      topildi, lekin oʻqilmadi va undan da’vo olinmadi
- [x] **Eng muhim tahlil (M30-009):** **50%** uch manbada bir xil, lekin ToS uch
      shart qoʻyadi (haqiqiy koʻrishlar · ogohlantirmasdan oʻzgarishi · xizmat
      uchun toʻlov emas) → «joriy ragʻbat, kafolat emas»
- [x] **Foydalanuvchi huquqlari alohida yozildi:** shikoyat qilish, «Sponsor info»,
      tasdiq soʻroqi, reklamalarni yashirish (**Premium**)
- [x] **Reklamachi qoidalari toʻliq:** 160 belgi, bitta havola, tahririyat
      taqiqlari, manzil talablari, **12 toifa** taqiqlangan kontent
- [x] Krossmodul: boostlar →M31 (LIM-109), Stars →M27, TON/Gram →M29,
      statistika →M46, Premium →M10, uchinchi tomon mijozlari →M48/M20,
      qidiruv →M15 (takror tushuntirish yoʻq)
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + raqamlar jadvali + maxfiylik qatlami
- [x] Mashqlar: 7 ta, barchasi **T0** yoki matn yozish (hech narsa yuborilmaydi)
- [x] Test: 12 savol + javoblar kaliti
- [x] `references.md`: 3 yangi + 3 qayta ishlatilgan + 2 manfiy natija +
      «oʻqilmagan manba» qaydi + `NOT VERIFIED` roʻyxati (5 band)
- [ ] Skrinshot — **yoʻq**: sinov kanalini kuzatish foydalanuvchiga qoldirildi
- [x] QA Q1–Q12: **FAIL=0 WARN=0 MANUAL=1 PASS=11** (`REPORTS/qa_2026-11-27_M30.csv`)
- [x] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilandi; FINAL/ qayta
      generatsiya qilindi; M25 ga **M30 kategoriyasi** qoʻshildi (31 karta, 110 limit)
- [ ] **B6 checkpoint hisoboti va red-team oʻtishi** (keyingi qadam)


## 31_BOOSTS_GIVEAWAYS

## M31 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-27 · **Partiya:** B7 (1/5)

- [x] Har seed uchun karta yoki qayd — **8/8 seed qoplandi**
  - [x] Boost mexanikasi → M31-001…M31-005
  - [x] Darajalar va ochiladigan imkoniyatlar → M31-006, M31-007
  - [x] Kanal/guruhni boost qilish → M31-003, M31-009
  - [x] Story-boost talabi → M31-008 (uy moduli M12)
  - [x] Premium gift code lar → M31-019
  - [x] Giveawaylar (qoidalar, sovrinlar, suiiste’mol) → M31-013…M31-023
  - [x] Boost havolalari → M31-005 (format **NOT VERIFIED**)
  - [x] Boost statistikasi → M31-024 (stub, uy moduli M46)
- [x] Platforma matritsasi: **krossplatforma da’vo yoʻq** — modul API
      darajasida yozilgan, UI yoʻllari berilmagan (shuning uchun ustunlar
      koʻchirilmadi)
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat `NOT VERIFIED`**
      ichida (6 ta joy, `references.md` da jadval bilan sanalgan)
- [ ] Skrinshotlar — **yoʻq**, sababi `references.md` da yozilgan
      (H13/H7/H1). Foydalanuvchi mashqi E1 keltirishi mumkin
- [x] Limitlar registrda: **LIM-111 … LIM-131** (21 yozuv)
- [x] Manbalar registrda: **SRC-093, SRC-094, SRC-095**
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar (3 bosqich) — kutilgan natija va tekshirish usuli bilan;
      **pul sarflaydigan mashq yoʻq** (H13), oʻz kanalida bajariladi
- [x] Quiz: **10 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: yangi/qayta ishlatilgan manbalar, tasdiqlangan
      roʻyxat, **NOT VERIFIED jadvali**, oʻqilmagan havolalar
- [ ] QA Q1–Q12 — modul oxirida yuritiladi
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

### Bu modulning xususiyati

**Barcha sonlar standart qiymatlar.** M31 ning 21 limitidan **18 tasi**
`api/config` ning standart obyektidan keladi — ya’ni hujjatlangan, lekin
**jonli emas**. Loyihaning uch darajali qoidasi (VR-046) shu modulda eng koʻp
ishlatildi.

**Eng muhim manfiy natija:** daraja chegaralari (nechta boost = nechanchi
daraja) **hech bir rasmiy sahifada yoʻq** (M31-006). Bu internetda keng
tarqalgan jadvallarning **manbasi yoʻqligini** koʻrsatadi.

### Krossmodul ulanishlar
M12 (story limiti) · M16 (rang, fon, emoji status) · M22/M33 (transkripsiya,
avtotarjima) · M14 (maxsus emoji) · M05 (slowmode, huquqlar) · M06 (kanal) ·
M10 (Premium va sovgʻa) · M27 (toʻlov, Stars) · M28 (sovgʻa, Fragment) ·
M30 (reklamani oʻchirish) · M45 (soxta giveaway) · M46 (statistika).


## 32_LIVE_STREAMING

## M32 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-27 · **Partiya:** B7 (2/5)

- [x] Har seed uchun karta yoki qayd — **9/9 seed qoplandi**
  - [x] Kanal/guruhdagi live streamlar → M32-001, M32-016
  - [x] Rejalashtirilgan streamlar → M32-002, M32-003, M32-004
  - [x] **Yozib olish** → M32-005, M32-006 (uy kartasi)
  - [x] Ekran ulashish → **M13-008** (stub, takrorlanmadi)
  - [x] RTMP † → M32-019 (kalit va `revoke`); mexanika **M13-013**
  - [x] **Modaratsiya va Q&A** → M32-010, M32-011, M32-012, M32-013
  - [x] Ishtirokchi/koʻruvchi limitlari → M32-016, M32-017
  - [x] **Tadbir ish oqimlari** → M32-020 (10 qadam)
  - [x] Live storylar † → M32-023 (stub, uy moduli **M12**)
- [x] **Takrorlanish tekshiruvi (§10):** modul sarlavhasida M13 bilan chegara
      **jadval** bilan yozildi; M13 ning 6 kartasiga stub berildi, mazmuni
      koʻchirilmadi
- [x] Platforma matritsasi: **krossplatforma da’vo yoʻq** — modul API
      darajasida; UI yoʻllari berilmadi, shuning uchun ustunlar koʻchirilmadi
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat `NOT VERIFIED`**
      ichida (9 ta joy, `references.md` da jadval bilan sanalgan)
- [ ] Skrinshotlar — **yoʻq**, sababi `references.md` da (T2/H7/H1/H13).
      **Alohida ogohlantirish:** RTMP oynasini skrinshotga olish **taqiqlanadi**
      (kalit oshkor boʻladi — §9.4)
- [x] Limitlar registrda: **LIM-132 … LIM-149** (18 yozuv)
- [x] Mavjud limitlar **boyitildi**: LIM-023 (128), LIM-024 (10),
      LIM-025 (35 000) — `value` oʻzgartirilmadi (O-10 naqshi)
- [x] Manbalar: **yangi SRC yoʻq**; SRC-026 **toʻliq qayta oʻqildi** (VR-053)
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar: **4 ta** (3 bosqich + ixtiyoriy RTMP xavfsizligi mashqi),
      har birida kutilgan natija va tekshirish usuli; **yolgʻiz** bajariladi
- [x] Quiz: **10 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: qayta oʻqish sababi, boyitilgan registr,
      tasdiqlangan roʻyxat, **9 bandli NOT VERIFIED jadvali**, oʻqilmagan havolalar
- [ ] QA Q1–Q12 — modul oxirida yuritiladi
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

### Bu modulning xususiyati

**Yangi manba yoʻq, lekin eng koʻp yangi fakt.** M32 ning deyarli butun
mazmuni **bitta** sahifadan (SRC-026) chiqdi — lekin uning **oldin
oʻqilmagan** qismidan. Birinchi oʻqishda vosita sahifaning yarmini
**qisqartma** sifatida bergan va qisqartma «yozib olish hujjatlanmagan»
degan **yolgʻon manfiy** natija bergan edi (VR-053).

**Metodologiya oqibati:** katta sahifalar `offset` bilan **qismlab** oʻqiladi
va «hujjatlanmagan» xulosasi **faqat** soʻzma-soʻz matndan chiqariladi.

**Eng muhim amaliy topilma:** taklif havolasining `can_self_unmute` flagi —
mehmonni **admin qilmasdan** notiq qilish imkoni (M32-008).

**Eng muhim ogohlantirish:** **Q&A kerak boʻlsa RTMP ishlatilmaydi** —
RTMP qoʻl koʻtarishni butunlay oʻchiradi (M32-010).

### Krossmodul ulanishlar
M13 (qoʻngʻiroq mexanikasi — 6 stub) · M12 (live story) · M03 (Saqlangan
xabarlar, pin) · M05 (admin huquqlari, taklif havolalari) · M06 (kanal) ·
M09 (yozuv hajmi) · M17 (xizmat bildirishnomasi) · M23 (ish oqimlari) ·
M24 (qayta ulanish xatolari) · M27 (pullik izohlar) · M41/M44 (`tgcalls`
manba kodi — E3 nomzodi) · M45 (kalit oshkor boʻlishi) · M46 (statistika).


## 33_LANGUAGE_TRANSLATION

## M33 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-27 · **Partiya:** B7 (3/5)

- [x] Har seed uchun karta yoki qayd — **10/10 seed qoplandi**
  - [x] Interfeys til paketlari → M33-002 … M33-008
  - [x] Tarjima platformasi † (**URL havoladan olindi**) → M33-020, M33-022
  - [x] Xabar tarjimasi → M33-010, M33-011
  - [x] Avtotarjima va butun chat tarjimasi † (**Premium doirasi tekshirildi**) → M33-012, M33-013, M33-016
  - [x] «Tarjima qilinmasin» tillari → M33-014 (**API maydoni hujjatlanmagan**)
  - [x] Bot API `language_code` → M33-017, M33-018, M33-019
  - [x] MTProto til paketi metodlari † → M33-002 (**sxemadan**, maqola yoʻq)
  - [x] Oʻngdan chapga (RTL) qoʻllab-quvvatlash → M33-009
  - [x] Oʻzbek lokalizatsiyasi va hissa qoʻshish † → M33-021, M33-023
  - [x] Ovozli transkripsiya → **M22-002** (stub, takrorlanmadi)
- [x] **Takrorlanish tekshiruvi (§10):** modul sarlavhasida M16/M22 bilan
      chegara **jadval** bilan yozildi; «ikki qatlam» farqi alohida
      tushuntirildi; M22-011/M22-012 va M16-015 ga stub berildi
- [x] Platforma matritsasi: **krossplatforma da’vo yoʻq** — modul API va
      platforma darajasida; UI yoʻllari berilmadi
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat `NOT VERIFIED`**
      ichida (16 band, `references.md` da **ikki jadval** bilan sanalgan)
- [ ] Skrinshotlar — **yoʻq**: platformaga kirilmadi (T2/H1), interfeys tili
      oʻzgartirilmadi (H3). Brauzerda faqat **ommaviy** sahifa koʻrildi va
      skrinshot **olinmadi** (shaxsiy ma’lumot yoʻq, lekin kerak ham emas)
- [x] Limitlar registrda: **LIM-150 … LIM-153** (4 **yangi** yozuv)
- [x] Mavjud limitlar qayta ishlatildi: **LIM-056, LIM-057, LIM-058** (tarjima taklifi shartlari — M22 da allaqachon roʻyxatga olingan, takroriy qator **oʻchirildi**, VR-056) va **LIM-117**
      (`channel_autotranslation_level_min` = 3) — takroriy qator **yaratilmadi**
- [x] Manbalar registrda: **SRC-096, SRC-097, SRC-098**; SRC-057 qayta oʻqildi
- [x] **VR-053 qoidasi qoʻllanildi:** uch katta sahifa uchun oʻqilgan belgi
      oraligʻi qayd etildi; `bots/api` da **43 belgi** oʻqilmagani halol yozildi
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar: **4 ta** (3 bosqich + ixtiyoriy), har birida kutilgan natija
      va tekshirish usuli; **hisobga kirmaydigan** va **tilni
      oʻzgartirmaydigan** shaklda yozildi
- [x] Quiz: **10 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: metodologiya jadvali, manfiy natija,
      tasdiqlangan roʻyxat, **16 bandli NOT VERIFIED**, oʻzbek tili uchun
      alohida boʻlim, oʻqilmagan havolalar
- [ ] QA Q1–Q12 — modul oxirida yuritiladi
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

### Bu modulning xususiyati

**Ikki qatlamni ajratish** — modulning asosiy hissasi. «Til» Telegramda
**interfeys tili** (til paketi) va **xabar tarjimasi** degan ikki boshqa
tizim; ular turli metodlar, turli Premium shartlari va turli yangilanish
mexanizmlariga ega. Koʻp manbada bu ikkisi aralashtiriladi.

**Eng muhim tuzatish:** «tarjima — Premium funksiyasi» degan tasavvur
**notoʻgʻri**. Matn **hammaga**, uslub (entity) va real vaqt **Premiumga**;
kanal avtotarjimasi esa **umuman** Premiumga bogʻlanmagan (M33-011, M33-016).

**Eng muhim manfiy natija:** til paketi uchun **rasmiy maqola yoʻq**
(M33-001). Texnologiya **sxemadan** olindi — nomlar bor, **proza yoʻq**,
shuning uchun **yetti** band `NOT VERIFIED` (M33-008).

**Ishlab chiquvchi uchun eng amaliy topilma:** Bot API da `language_code`
**ikki joyda ikki xil** formatda — `User` da IETF tag, metodlarda ikki
harfli ISO 639-1. `uz-UZ` ni toʻgʻridan-toʻgʻri berib boʻlmaydi (M33-017).

**Halol qarz:** oʻzbek til paketining holati **aniqlanmadi** — platformaning
tillar roʻyxati hisobga kirishni talab qiladi va kirilmadi (M33-023). Yopish
yoʻli mashq sifatida yozildi.

### Krossmodul ulanishlar
M16-015 (tilni almashtirish) · M22-002/011/012 (transkripsiya, qulaylik) ·
M31-007 (avtotarjima boost darajasi) · M10 (Premium) · M06 (kanal) ·
M07/M42 (bot lokalizatsiyasi) · M11 (biznes javoblar tili) · M14 (emoji
kalit soʻzlari) · M20 (WebK/WebA tarjima loyihalari) · M21 (API shartlari) ·
M40 (RTL va qulaylik) · M41/M48 (mijoz kodi — E3 nomzodi) · M46 (statistika).


## 34_AUTHENTICATION

## M34 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-27 · **Partiya:** B7 (4/5)
**§11.3 mustaqil review:** talab qilinadi — pastga qarang

- [x] Har seed uchun karta yoki qayd — **12/12 seed qoplandi**
  - [x] Kirish kodi kanallari → M34-003, M34-004 (**oʻn** kanal)
  - [x] QR login → M34-012, M34-013, M34-014
  - [x] 2SV (SRP) sharhi → M34-015 … M34-018
  - [x] Passkeylar → M34-019 … M34-023
  - [x] Tiklash → M34-009 (e-pochta), M34-018 (parol)
  - [x] Seanslar → M34-001, M34-010
  - [x] Telegram Login widget va URL authorization → M34-024 … M34-030
  - [x] Mini App `initData` → **M43** (stub, M34-034)
  - [x] Bot deep-link autentifikatsiyasi → M34-028, M34-034
  - [x] API avtorizatsiyasi sharhi (kredensialsiz) → M34-001, M34-011
  - [x] Gateway API † → M34-031, M34-032
  - [x] Login fishingi naqshlari va himoya → M34-033 (**himoyaviy**)
- [x] **VR-056 qoidasi qoʻllanildi:** registr **oldindan** tekshirildi →
      **besh** manba allaqachon M34 ni koʻrsatgan edi; takroriy SRC
      **yaratilmadi** (`references.md` da jadval bilan)
- [x] **Takrorlanish tekshiruvi (§10):** sarlavhada M02/M24/M45/M21 bilan
      chegara jadvali; M02 «qayerda yoqiladi», M34 «ichida nima boʻladi».
      Tasdiqlandi: M02 ning `features.md` fayli SRC-013/SRC-014 ni
      **hech bir joyda keltirmagan** → protokol qatlami takrorlanmaydi
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat `NOT VERIFIED`**
      ichida (**16** band, M34-035 da jadval bilan; mustaqil review 18 dan 16 ga qisqartirdi)
- [x] Limitlar registrda: **LIM-154 … LIM-174** (21 yozuv)
- [x] Manbalar registrda: **SRC-099 … SRC-103** (5 yangi);
      SRC-013, SRC-014, SRC-054, SRC-059, SRC-087 **qayta ishlatildi**
- [x] **VR-053 qoidasi:** har sahifa uchun hajm va oʻqilgan oraliq qayd
      etildi; `api/config` ning qisqartirilgan qismidan **qiymat olinmadi**
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar: **4 ta**, hammasi **kredensialsiz** va **kirishsiz**;
      fishing mashqi **faqat tanib olish** (H6)
- [x] Quiz: **12 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: VR-056 oldindan tekshiruvi, metodologiya
      jadvali, **uzilgan havola** topilmasi, tasdiqlangan roʻyxat,
      16 bandli NOT VERIFIED, oʻqilmagan havolalar
- [ ] Skrinshotlar — **yoʻq**. Sabab: butun modul kredensiallar bilan
      ishlaydi (**H1**); `Active sessions` roʻyxatida qurilma nomi va
      joylashuv boʻladi (**H7**); 777000 chatida **kodlar** boʻladi (**H1**)
- [x] **§11.3 MUSTAQIL REVIEW BAJARILDI** (2026-11-27, VR-059): mustaqil
      tekshiruvchi **152** da’voni manbalarga qarshi tekshirdi →
      **144 PASS / 8 FAIL** (3 jiddiy, 5 mayda). **Barcha 16 son toʻgʻri**,
      SRC-059/SRC-087 oʻrtasida **atribusiya xatosi yoʻq**, toʻrtta
      xavfsizlik da’vosi **soʻzma-soʻz tasdiqlandi**. Sakkiz tuzatish
      **qoʻllandi**; tafsilot `REPORTS/verification_report.md` (VR-059)
- [ ] QA Q1–Q12 — modul oxirida
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

### §11.3 — mustaqil review talabi

M34 promptning **mustaqil review** talab qiladigan oltita modulidan biri
(02, 27, 29, **34**, 35, 45). Talab: «have a separate reviewer — a
sub-agent with **no access to your reasoning** — check every claim
against its source».

**Review doirasi:** `features.md` ning **barcha** 35 kartasi, alohida
diqqat bilan:
1. **sonlar** (100 000, 2048, 32, 5–7, 20, 30 s, 604 800, 5, 10 000, 60,
   4–8, 30–3600, 10, $0.01);
2. **kim nimani talab qiladi** (Premium/rasmiy ilova/admin cheklovlari);
3. **himoyaviy da’volar** — ayniqsa M34-005 (forward bekor qilinishi),
   M34-021 (passkey 2SV ni almashtirmaydi), M34-022 (RP ID);
4. **atribusiya** — qaysi fakt qaysi SRC dan (B3 dagi RT-08 sinfidagi xato);
5. **M34-015 ning halol qaydi** — «parol hech qachon yuborilmaydi»
   jumlasi sahifada **yoʻq** ekani toʻgʻri koʻrsatilganmi.

### Bu modulning xususiyati

**Loyihadagi eng katta modul:** 35 karta, 44 KB — chunki u **oltita**
rasmiy sahifani (plus `api/config`) birlashtiradi va ularning hech biri
boshqa modulda mazmun bilan ishlatilmagan edi.

**Eng muhim himoyaviy fakt:** forward qilingan kod **server tomonidan
bekor qilinadi** (M34-005) — lekin **qoʻlda koʻchirilgan** kod bekor
boʻlmaydi. Shuning uchun «kodni aytmaslik» qoidasi **avtomatik himoyaga
tayanmaydi**.

**Eng muhim amaliy ogohlantirish:** yangi seans **7 kundan keyin oʻzi
tasdiqlanadi** (M34-010) — «keyin koʻraman» xavfli odat.

**Eng muhim ishlab chiquvchi topilmasi:** «Telegram bilan kirish» **ikki**
boshqa usulga ega (OIDC va legacy) va Telegramning **oʻz havolasi uzilgan**
(M34-027) — ya’ni ishlab chiquvchi tasdiqlash algoritmini topa olmaydi
yoki notoʻgʻri versiyani oladi.

**Yangi manba-sifati xato turi:** **anchor koʻchib ketishi** — sahifa bor,
HTTP 200, sarlavha toʻgʻri, lekin havoladagi **boʻlim yoʻq**. Oldingi
ikki tur (soft-404, yoʻnaltirish tuzogʻi) buni **topmaydi**.

### Krossmodul ulanishlar
M02-015…M02-022 (sozlamalar — 8 stub) · M24-003…M24-009 (nosozliklar) ·
M45 (tahdid modeli) · M21-012 (Gateway tanishtiruvi) · M43 (`initData`) ·
M07/M42 (bot tomoni, `LoginUrl`) · M13-002 (emoji tasdiqi — bir xil gʻoya) ·
M19 (Desktop QR, `tdata`) · M20 (Web QR) · M27 (Gateway toʻlovi) ·
M47 (sayt integratsiyasi) · M41/M48 (mijoz kodi — E3 nomzodi) ·
M49 (test DC) · M01 (roʻyxatdan oʻtish, raqam).


## 35_TELEGRAM_PASSPORT

## M35 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-27 · **Partiya:** B7 (5/5 — **oxirgi**)
**§11.3 mustaqil review:** talab qilinadi — pastga qarang

- [x] Har seed uchun karta yoki qayd — **9/9 seed qoplandi**
  - [x] Passport nima → M35-001
  - [x] Shifrlash dizayni → M35-009 … M35-013, M35-017
  - [x] Hujjat turlari → M35-006 (**13** tur + maydonlar jadvali)
  - [x] Xizmatlar qanday soʻraydi → M35-003 … M35-007
  - [x] Bot API `PassportData` → M35-018
  - [x] **Funksiya hali amaldami** (§15 ning alohida talabi) → **M35-002**
  - [x] Verifikatsiya belgilari va **uchinchi tomon** verifikatsiyasi † → M35-019 … M35-022
  - [x] Yosh / shaxs tekshiruvi † → **M35-024** (manfiy natija)
  - [x] Scam / fake yorliqlari → **M35-023** (manfiy natija)
- [x] **VR-056 oldindan tekshiruvi:** registrda `module=M35` → **0**,
      `used_in_modules` da M35 → **0**. M35 **haqiqatan** boʻsh sahifadan
      boshlandi (M34 dan farqli); Passport boshqa modullarda faqat **stub**
      (M21-013, M02-023)
- [x] **Takrorlanish tekshiruvi (§10):** sarlavhada chegara jadvali;
      E2E umumiy qamrovi **M02-023** da qoldi, 2SV protokoli **M34-015** da,
      «frozen» akkaunt **M24-008** da, tahdid modeli **M45** da
- [x] Platforma matritsasi: **krossplatforma da’vo yoʻq** — modul API va
      qoida darajasida; interfeys koʻrinishi **NOT VERIFIED** (M35-026 #6)
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat `NOT VERIFIED`**
      ichida (**7** band, M35-026 da jadval bilan)
- [x] **VR-059 qoidasi qoʻllanildi:** uchta manfiy natija **qidirilgan
      atamalar** bilan yozildi — bekor qilish (**7** atama), SCAM/FAKE
      (**10** atama), yosh/shaxs (**14** atama)
- [x] **VR-053 qoidasi:** har sahifa uchun hajm va oʻqilgan oraliq qayd
      etildi. **Qisqartma yana xato berdi:** `bots/api` uchun vosita
      «PassportData: Absent» dedi — **inkor etildi**, boʻlim soʻzma-soʻz
      topildi (shu naqsh **ikkinchi marta**)
- [x] Limitlar registrda: **LIM-177 … LIM-189** (13 yozuv; LIM-188 va LIM-189 mustaqil review dan keyin)
- [x] Manbalar registrda: **SRC-104 … SRC-111** (8 yangi; SRC-108…SRC-111 mustaqil review dan keyin — VR-061; SRC-105 va
      SRC-106 **havoladan** olindi — VR-044); SRC-097, SRC-004, SRC-058,
      SRC-015 **qayta ishlatildi**
- [x] Hujjatdagi **uch nomuvofiqlik** §5.7 boʻyicha **ikkisi ham** yozildi
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar: **4 ta**, hammasi **hujjatsiz va arizasiz**; ikki mashq
      loyihaga **E1** keltirishi va M35-026 ning 2 va 7-bandlarini yopishi
      mumkin
- [x] Quiz: **12 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: VR-056 oldindan tekshiruvi, metodologiya
      jadvali, **faollik signallari**, tasdiqlangan roʻyxat, 7 bandli
      NOT VERIFIED (**qidirilgan atamalar bilan**), nomuvofiqliklar,
      oʻqilmagan havolalar
- [ ] Skrinshotlar — **yoʻq va boʻlmaydi**. Sabab: Passport maydonlarini
      ochish **hujjat ma’lumotini** koʻrsatadi (**H1**, `[DOC-ONLY]`).
      Bu modulda skrinshot **taqiqlangan**, «olinmadi» emas
- [ ] **§11.3 MUSTAQIL REVIEW** — bajarilishi shart
- [ ] QA Q1–Q12 — modul oxirida
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

### §11.3 — mustaqil review doirasi

M35 promptning review talab qiladigan oltita modulidan biri
(02, 27, 29, 34, **35**, 45). Tekshiruvchiga alohida diqqat kerak:

1. **Sonlar:** 13 tur · 10 MB · 32–255 · 32 bayt / 239 · 100 000 · 8 va
   32 bayt tuz · 8 bayt barmoq izi · kalit 32 / IV 16 · `v=1` · 2/7
   platforma · 2 maqola · 1 Wikipedia.
2. **Atribusiya:** `api/passport` ↔ `passport/encryption` ↔ `telegram.org/verify`
   ↔ `bots/api` — toʻrt manba oʻrtasida chalkashlik ehtimoli yuqori.
3. **Eng muhim foydalanuvchi da’vosi:** «parol oʻchirilsa **hammasi
   yoʻqoladi**» — soʻzma-soʻz tekshirilishi kerak.
4. **Manfiy natijalar (eng xavfli yoʻnalish):** M35-015, M35-023, M35-024 —
   ular **haqiqatan** yoʻqmi, yoki **bor** va oʻtkazib yuborilganmi?
   (M34 da aynan shu yoʻnalishda **bitta** xato topilgan edi — F1.)
5. **M35-002 ning ehtiyotkor xulosasi** — «tirik, lekin faol qoʻllab-
   quvvatlanishi aytib boʻlmaydi» — haddan oshmaganmi yoki yetarlimi?
6. **Verifikatsiya chegaralari:** «not an endorsement» · «Only Telegram» ·
   nom qotishi — uchtasi ham soʻzma-soʻzmi?

### Bu modulning xususiyati

**Uch manfiy natija — modulning asosiy hissasi.** Oʻqilgan rasmiy
sahifalarda **yoʻq** ekani tasdiqlangan uch narsa: **xizmat ruxsatini
bekor qilish** · **SCAM/FAKE yorliqlarining ta’rifi** · **yosh/shaxs
tekshiruvi**. Uchtasi ham **qidirilgan atamalar** bilan yozildi, ya’ni
ular dalil sifatida ishlatilishi mumkin.

**Eng muhim foydalanuvchi fakti:** «If the password is disabled, **all**
Telegram Passport data is **lost**» (M35-010). Bu M02-015 (2SV
sozlamasi) kartasida **koʻrinmaydi** — shuning uchun bu yerda alohida
ogohlantirish sifatida yozildi va M02 ga bogʻlandi.

**Eng muhim amaliy ogohlantirish:** Passport orqali berilgan hujjat
**qaytarib olinmaydi** — «bekor qilish» mexanizmi hujjatlanmagan va
ma’lumot **xizmatda** qoladi (M35-015).

**Eng koʻp chalkashtiriladigan joy:** Passport va verifikatsiya —
**butunlay boshqa** narsalar; hamda rasmiy koʻk belgi va **uchinchi
tomon ikonkasi** — ular ham boshqa («Only Telegram»).

### Krossmodul ulanishlar
M02-015 (2SV — **parol xavfi**), M02-023 (E2E qamrovi) ·
M21-013 (API lar jadvali) · M34-015/016 (SRP, **bir xil** 100 000
iteratsiya), M34-023 (nonce taqqoslashi), M34-031 (Gateway — raqam
tasdiqlash) · M24-007/008 (limited/frozen) · M38 (ishonch signallari) ·
M39 (ma’lumotni oʻchirish) · M07/M42 (bot tomoni, `verifyuser`) ·
M41/M48 (ochiq kod — E3 nomzodi) · M45 (tahdid modeli, fishing).


## 36_LOCATION_CONTACTS

## M36 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-27 · **Partiya:** B8 (1/5)

- [x] Har seed uchun karta yoki qayd — **10/10 seed qoplandi**
  - [x] Joylashuv ulashish → M36-001, M36-003
  - [x] Jonli joylashuv (muddat, toʻxtatish, maxfiylik) → M36-001…M36-008
  - [x] Venue † → **M36-010** (sxemada bor, **maqolasi yoʻq**)
  - [x] «Yaqin atrofdagilar» † (**mavjudligi tekshirildi**) → **M36-011**
  - [x] Biznes joylashuvi → **M11** (stub, M36-023)
  - [x] Mini App joylashuvi → **M08/M43** (stub, M36-023)
  - [x] Kontakt ulashish → M36-013, M36-017 · xabar turi **M03-018**
  - [x] vCard † → **M36-021** (manfiy natija)
  - [x] Kontakt import/sync mexanikasi → M36-013…M36-020
  - [x] Kontakt maxfiyligi → **M02** (stub) · mexanikasi M36-015, M36-016
  - [x] Kontakt eslatmalari † → **M36-018** (API da bor, FAQ da yoʻq)
- [x] **VR-056 oldindan tekshiruvi:** `module=M36` → **0**,
      `used_in_modules` da M36 → **0**. **SRC-032 allaqachon registrda**
      edi (M15/M01/M02 uchun) → **qayta ishlatilgan** sifatida yozildi,
      takroriy SRC **yaratilmadi**
- [x] **VR-061 qoidasi — UCH QATLAM oʻqildi** va bu modulning asosiy
      hissasi: FAQ **muddatlarni** berdi, API **mexanikani**, sxema
      **maqolasiz obyektlarni**. Har qatlamning nima **bermaganini**
      `references.md` jadvali koʻrsatadi
- [x] **Takrorlanish tekshiruvi (§10):** sarlavhada chegara jadvali;
      **toʻqqiz** stub berildi (M02, M03, M07, M08, M11, M12, M15, M26,
      M39) — mazmun koʻchirilmadi
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat
      `NOT VERIFIED`** ichida (**10** band, M36-022 da jadval bilan)
- [x] **VR-059 qoidasi:** har «topilmadi» xulosasi **qidirilgan
      atamalar** bilan yozildi (jami **5** manfiy natija)
- [x] **VR-053 qoidasi:** har sahifa uchun hajm va oʻqilgan oraliq qayd
      etildi. **Qisqartma yana xato berdi** — sxemada `updatePeerLocated`
      ni «yoʻq» dedi, u **bor** edi (shu naqsh **toʻrtinchi marta**)
- [x] Limitlar registrda: **LIM-190 … LIM-198** (9 yozuv)
- [x] Manbalar: **SRC-112** (1 yangi, **havoladan** — VR-044);
      SRC-032, SRC-096, SRC-004 **qayta ishlatildi**
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar: **4 ta** — hammasi **Saqlangan xabarlarda** yoki
      **faqat oʻqish** rejimida; **3-mashq uch qatlamni solishtirishni**
      oʻrgatadi, **4-mashq** M36-011 ni **yopishi mumkin**
- [x] Quiz: **10 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: VR-056 tekshiruvi · **uch qatlam
      jadvali** · tasdiqlangan roʻyxat · 10 bandli NOT VERIFIED
      (**qidirilgan atamalar bilan**) · ikki uch-qatlamli xulosa ·
      oʻqilmagan havolalar
- [ ] Skrinshotlar — **yoʻq**: joylashuv ulashish **T2**, kontaktlar
      roʻyxatida **boshqa odamlarning ismlari** (H7). Mashqlar
      **skrinshotsiz** yozildi
- [ ] QA Q1–Q12 — modul oxirida
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

### Bu modulning xususiyati

**VR-061 qoidasining birinchi toʻliq qoʻllanishi — va u darhol natija
berdi.** Agar faqat API qatlami oʻqilganda edi, **jonli joylashuvning
muddatlari** (15 daqiqa / 1 soat / 8 soat) **butunlay yoʻqolardi** —
API `period` uchun **hech qanday son bermaydi**. Agar faqat FAQ
oʻqilganda edi, **venue** va **«yaqin atrofdagilar»** koʻrinmasdi.

**Eng muhim tuzatuvchi topilma:** «Telegramda jonli joylashuv maksimal
**8 soat**» degan keng tarqalgan da’vo **notoʻliq** — bu **interfeys**
varianti, **API chegarasi emas**, va toʻrtinchi variant
(«toʻxtatguncha») umuman chegara qoʻymaydi (M36-002).

**Eng muhim amaliy tuzoq:** Telegramda kontaktni oʻchirish **yetarli
emas** — telefon kitobidan ham oʻchirmasa, «Telegram **stays in sync**
and will **add the contact back**» (M36-020).

**Ikki uch-qatlamli xulosa:** venue **ishlaydi** lekin `provider`
qiymatlari **hech qayerda**; «yaqin atrofdagilar» **e’lon qilingan**
lekin **tushuntirilmagan** va **eslatilmagan** → amaldagi holat
`NOT VERIFIED`, va bu **halol** javob.

### Krossmodul ulanishlar
M03-018 (joylashuv/kontakt xabar turi) · M02 (raqam maxfiyligi,
`inputPrivacyKeyAddedByPhone`) · M01-E (kontaktlar boʻlimi) ·
M11 (biznes joylashuvi) · M08-013 / M43 (Mini App joylashuvi) ·
M12 (story joy tegi, `mediaAreaVenue`) · M07 / M26 (inline venue,
`keyboardButtonRequestGeoLocation`) · M15 (`inputMessagesFilterGeo`,
kontakt qidirish) · M17 (`GEO_LIVE_PENDING`) · M39 (takeout —
`contacts.getSaved`) · M45 (joylashuv oshkor boʻlishi) ·
M06 (geo-kanallar).


## 37_MEDIA_CREATION

## M37 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-28 · **Partiya:** B8 (2/5)

- [x] Har seed uchun karta yoki qayd — **13/13 seed qoplandi**
  - [x] Rasm tahrirchisi → **M37-001** (bor, **asboblari hujjatlanmagan**), M37-002
  - [x] Video tahrirchisi: **qirqish** → M37-008 · **muqova** → M37-009 · **ovozsiz** → M37-010
  - [x] Ovoz yozish → M37-003, **M37-004** (`voice` + `waveform`)
  - [x] Doira video xabar → **M37-006**, M37-007
  - [x] GIF → **M37-011** (ovozsiz MPEG4), M37-012, M37-013, M37-014
  - [x] Spoiler media † → **M37-015** (API da bor, FAQ da **yoʻq**)
  - [x] Oʻz-oʻzini oʻchiradigan media † → **M37-016**, **M37-017**
  - [x] Izoh media ustida † → **M37-018** (*asosiy manfiy topilma*)
  - [x] Media pleyer (tezlik, PiP †) → **M37-019** (uch qatlamda ham **yoʻq**)
  - [x] Drag and drop → **M37-020** (stub →**M19**, egasi M19)
  - [x] Story tahrirchisi → **M12** (stub, M37-021)
  - [x] Stiker yaratish → **M14** (stub, SRC-027 qayta ishlatildi)
  - [x] Media sifati → **M09** (stub; M37-002 da «SD» va «As a file»)
- [x] **VR-056 oldindan tekshiruvi:** `module=M37` → **0** limit;
      `used_in_modules` da M37 → **1** (SRC-027) → **qayta ishlatildi**,
      takroriy SRC **yaratilmadi**
- [x] **VR-061 — UCH QATLAM oʻqildi:** FAQ (SRC-004) · API maqolalari
      (SRC-113, SRC-114) · konstruktor/metod sahifalari (SRC-115…SRC-118).
      Har qatlamning **nima bermagani** `references.md` §3 da jadval bilan
- [x] **VR-053 — qisqartma yana xato berdi:** `api/files` xulosasi
      `ttl_seconds`, `spoiler` va self-destruct ni «yoʻq» dedi; **verbatim
      matn uchalasini ham topdi**. Bu **uchinchi** marta shu naqsh
      (M35, M36, M37) → qoida kuchaytirildi: **manfiy xulosa faqat
      verbatim matndan**
- [x] **VR-059 — har «topilmadi» xulosasi qidirilgan atamalar bilan**:
      jami **9** band (`references.md` §5)
- [x] **Takrorlanish tekshiruvi (§10):** sarlavhada chegara jadvali;
      **sakkiz** stub (M03, M09, M12, M14, M19, M21, M22, M27) — mazmun
      koʻchirilmadi
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat
      `NOT VERIFIED`** ichida (**9** band, M37-022 da jadval bilan)
- [x] Limitlar registrda: **LIM-199 … LIM-205** (7 yozuv)
- [x] Manbalar: **SRC-113 … SRC-119** (7 yangi; SRC-119 — **indeks**,
      VR-044 qoidasi boʻyicha havolalar shundan olindi);
      SRC-004, SRC-027, SRC-056 **qayta ishlatildi**
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar: **4 ta** — hammasi **Saqlangan xabarlarda** yoki **faqat
      oʻqish** rejimida; **2-mashq** 9-qarzni, **4-mashq** 1-qarzni
      yopishi mumkin; **3-mashq** uch qatlamni solishtirishni oʻrgatadi
- [x] Quiz: **10 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: VR-056 tekshiruvi · hajm/oraliq jadvali ·
      uch qatlam · 18 tasdiqlangan da’vo · 9 bandli NOT VERIFIED ·
      **oʻqilmagan qismlar roʻyxati**
- [ ] Skrinshotlar — **yoʻq**: media yuborish **T2**, «View Once» **T3**,
      chatdagi media esa boshqalarning mazmuni (**H7**).
      `image_sources.csv` ga yozuv qoʻshilmadi
- [ ] QA Q1–Q12 — modul oxirida
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

### Bu modulning xususiyati

**Birinchi marta: maydon topildi, sahifa toʻliq oʻqildi — lekin baribir
`NOT VERIFIED`.** `invert_media` bayrogʻi **mavjud**, ikkala sahifada ham
(metod va konstruktor) **bir xil** tavsifga ega, va bu tavsif **faqat
webpage preview** haqida. «Izoh media ustida» iborasi **hech qayerda
yoʻq**. Shuning uchun keng tarqalgan tushuntirish bu loyihada
**qabul qilinmadi** — ehtimollik dalil emas (M37-018).

**Eng muhim texnik tuzatuv:** «GIF» Telegramda **GIF emas** — u
**ovozsiz MPEG4 (h264)**, va yuklangan GIF faylni **server oʻzi**
oʻgiradi (M37-011).

**Eng nozik versiya farqi:** `documentAttributeVideo.duration` ilgari
`int` edi, joriy qatlamda **`double`**; `documentAttributeAudio.duration`
esa **hamon `int`** (M37-007, M37-004).

**Eng foydali amaliy cheklov:** maxsus video muqovasi **oʻz-oʻzini
oʻchiradigan xabarlarda ishlamaydi** — bu hujjatlangan **yagona** oʻzaro
ta’sir (M37-009, M37-017).

### Krossmodul ulanishlar
M03 (izoh matni, albom `grouped_id`, auto-delete) · M09 (sifat, siqish,
xotira, eskizlar) · M12 (story tahrirchisi, video story `preload_prefix_size`) ·
M13 (video qoʻngʻiroq) · M14 (stiker yaratish) · M17 (`media_unread`) ·
M19 (drag and drop, Desktop) · M21 (fayl yuklash mexanikasi) ·
M22 (transkripsiya) · M25 (izoh uzunligi, GIF limiti) · M27 (pullik media) ·
M02 (Maxfiy chat va self-destruct farqi).


## 38_SOCIAL_INTERACTIONS

## M38 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-28 · **Partiya:** B8 (3/5)

- [x] Har seed uchun karta yoki qayd — **12/12 seed qoplandi**
  - [x] Izohlar va treadlar → **M38-001 … M38-008** (uy moduli)
  - [x] Mentionlar → **M38-009 … M38-011** (uy moduli)
  - [x] Hashtaglar · **cashtag †** → **M38-012** (cashtag **FAQ da ham yoʻq**)
  - [x] Jamoalar (guruh + topic + kanal) → **M38-013, M38-014**;
        topiclar → **M05** (stub, M38-015)
  - [x] **Kanalga shaxsiy xabar †** → **M38-016** (Direct Messages,
        Stars haqi, Suggested Posts)
  - [x] Referal/invayt havolalari → **M05** (stub)
  - [x] **Ommaviy post qidiruvi †** → **M15**; indeksda **havola yoʻq**
        (M38-012 da qayd etildi)
  - [x] Oʻxshash kanallar → **M15** (stub, M38-023 + Premium farqi)
  - [x] Moderatsiya (antispam) → **M38-017**
  - [x] Bloklash va shikoyat `[DOC-ONLY]` → **M38-018**, **M38-019**
  - [x] Ishonch signallari → **M38-020** (fakt-tekshiruv, **yangi uy**),
        **M38-021** (scam/fake/verified → M35 stub),
        **M38-022** (himoyalangan kontent, **yangi uy**)
  - [x] Ijtimoiy maxfiylik → **M02** (stub) · **Raqamli farovonlik †** →
        **M38-024: NOT FOUND**
- [x] **VR-056 oldindan tekshiruvi:** `module=M38` → **0** limit;
      **SRC-106 va SRC-109 allaqachon** M38 ni koʻrsatib turgan edi
      (M35 yozgan) → **qayta ishlatildi**
- [x] **VR-061 — uch qatlam**, va bu safar **teskari natija**: FAQ bor,
      API yoʻq (jamoalar). `references.md` §6.1 da tushuntirildi
- [x] **VR-053 — dalil sifati eng yuqori:** sakkizta API sahifasi
      **toʻliq**, FAQ **99,95 % verbatim** (133 187 belgidan faqat ≈66
      tasi oʻqilmadi). Shuning uchun manfiy xulosalar **kuchli**
- [x] **VR-059 — har «topilmadi» qidirilgan atamalar bilan**: **8** band
      (`references.md` §5), shundan **bittasi NOT FOUND** (farovonlik)
- [x] **VR-062 qoʻllandi:** `invert_media` naqshi kabi, bu yerda ham
      «hujjat jim» ≠ «funksiya kuchli» — himoyalangan kontent **mijozga
      qoʻyilgan qoida** sifatida yozilgan (M38-022)
- [x] **Takrorlanish tekshiruvi (§10):** sarlavhada chegara jadvali;
      **toʻqqiz** stub (M02, M05, M06, M15, M17, M24, M26, M27, M35) —
      scam/fake/verified **takrorlanmadi**, M35 ga yoʻnaltirildi
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat
      `NOT VERIFIED`** ichida (**7** band + 1 NOT FOUND)
- [x] Limitlar registrda: **LIM-206 … LIM-211** (6 yozuv; beshtasi
      **konfiguratsiya kaliti**, bittasi haqiqiy son — **80 ms**)
- [x] Manbalar: **SRC-120 … SRC-127** (8 yangi, hammasi **indeksdan**
      olindi — VR-044); SRC-004, SRC-106, SRC-109, SRC-119 qayta ishlatildi
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar: **4 ta** — hammasi **faqat oʻqish** yoki kuzatish;
      **3-mashq** «qaysi qatlamda yoʻq» koʻnikmasini oʻrgatadi,
      **4-mashq** hujjatning **jimligini** oʻlchashni koʻrsatadi
- [x] Quiz: **10 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: VR-056 · hajm/oraliq jadvali · uch qatlam ·
      16 tasdiqlangan da’vo · 8 bandli daftar · ikki metodologik xulosa ·
      **oʻqilmagan narsalar roʻyxati**
- [ ] Skrinshotlar — **yoʻq**: izohlar va bloklanganlar roʻyxati
      **boshqa odamlarning** ismlarini koʻrsatadi (H7); izoh yozish T2,
      bloklash/shikoyat T3
- [ ] QA Q1–Q12 — modul oxirida
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

### Bu modulning xususiyati

**Eng muhim texnik topilma:** kanal izohlari **alohida mexanizm emas** —
bu **bogʻlangan guruhga avto-forward qilingan postning treadi**. Shundan
uchta amaliy natija kelib chiqadi: izohlar **guruhda** yashaydi; bitta
postning izohini **forward xabarini oʻchirib** yopish mumkin; izoh
yozgan odam **guruh a’zosi boʻlmasa ham** mention roʻyxatiga tushadi
(M38-004, M38-006, M38-011).

**Eng muhim maxfiylik topilmasi:** muhokama guruhini ulash **guruh
tarixini ochishni talab qiladi** (`togglePreHistoryHidden` **oldin**
chaqiriladi) — bu sozlama emas, **shart** (M38-005).

**Eng muhim metodologik topilma:** **jamoalar** — M36 ning **teskarisi**.
FAQ **tushuntiradi**, API indeksida esa **havola yoʻq**. Ikki holatni
bir xil soʻz bilan atash **ma’lumot yoʻqotadi** (M38-014).

**Eng halol qayd:** `api/content-protection` da **bironta ogohlantirish
yoʻq**, asosiy jumla esa **mijozga** qaratilgan. Shuning uchun himoyaning
**kuchi** haqida da’vo qilinmadi — bu **M45** ga qoldirildi (M38-022).

### Krossmodul ulanishlar
M02 (bloklash va maxfiylik sozlamalari) · M03 (javob berish, matn
entitylari) · M05 (topiclar, admin jurnali, invayt havolalari,
`toggleJoinToSend`) · M06 (kanal, Direct Messages, Suggested Posts) ·
M12 (story bloklash roʻyxati, story himoyasi) · M15 (oʻxshash kanallar,
qidiruv) · M17 (mention bildirishnomalari, `@replies`) ·
M24 (cheklangan akkaunt, shikoyat natijasi) · M26 (reaksiyalar) ·
M27 (Stars haqi) · M35 (scam/fake/verified, verifikatsiya) ·
M45 (himoyalangan kontentning tahdid modeli).


## 39_DATA_MIGRATION

## M39 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-28 · **Partiya:** B8 (4/5)

- [x] Har seed uchun karta yoki qayd — **11/11 seed qoplandi**
  - [x] **Maʼlumot eksporti (Desktop)** → M39-001 … M39-005
        (menyu yoʻli, takeout bayroqlari, oʻrash, limitlar)
  - [x] **Import †** → M39-006 … M39-008 (oqim + **uch manfiy natija**)
  - [x] Zaxira strategiyasi (bulutda nima, lokalda nima) → M39-015,
        M39-024, M39-025 · xotira tomoni → **M09**
  - [x] Maʼlumot koʻchirish huquqi → M39-020 · **EU DSA †** → **M39-021**
        (sahifa **mavjud**, † seed **tasdiqlandi**)
  - [x] Yangi qurilmaga oʻtish → M39-025
  - [x] **Oddiy guruh → supergruppa migratsiyasi** → M39-009 … M39-011,
        M39-013
  - [x] Bot/kanal egaligini oʻtkazish `[DOC-ONLY]` → **M39-012**
  - [x] Maʼlumot saqlash va oʻchirish oqibatlari `[DOC-ONLY]` →
        M39-014 … M39-018
  - [x] **`tdata` nima (hech qachon oʻqilmaydi)** → **M39-024** (H1)
  - [x] Sinxronlangan kontaktlarni oʻchirish → **M36-020** (stub)
  - [x] Xotira tozalash → **M09** (stub)
- [x] **VR-056 oldindan tekshiruvi:** `module=M39` → **0** limit;
      **SRC-006 allaqachon** M39 ni koʻrsatardi, **SRC-017** ham registrda
      edi → ikkalasi **qayta ishlatildi**. **Takroriy limit tekshiruvi
      ham bajarildi**: 48 soat (LIM-175/176) va 200 000 (LIM-001)
      **yangidan yozilmadi**
- [x] **Toʻrt qatlam oʻqildi:** foydalanuvchi (FAQ) · **huquqiy**
      (privacy, tos) · API (takeout, import, channel) · **hudud**
      (tos/eu-dsa). Huquqiy qatlam bu modulda **eng koʻp** javob berdi
- [x] **VR-053:** sakkizta manbadan **yettitasi toʻliq**, FAQ **99,95 %
      verbatim**. Qisqartma **ishlatilmadi**
- [x] **VR-059 — har manfiy xulosa qidirilgan atamalar bilan:** **6**
      band + FAQ dagi **6** ta soʻz (`export`, `import`, `tdata`,
      `retention`, `supergroup`, `deleted forever`)
- [x] **YANGI QOIDA VR-066 — til va hudud qatlami:** bir xil savolga
      **oʻzbekcha** va **inglizcha** sahifalar **boshqa-boshqa** javob
      beradi (GDPR/DSA misoli). Xulosaga endi **til** ham qoʻshiladi
- [x] **H15 halolligi:** `telegram.org/privacy` **ingliz tilida
      ochilmadi** (`?setln=en` bir xil matn qaytardi) — barcha iqtiboslar
      **oʻzbekcha** ekani va inglizcha matn **tekshirilmagani** kartada
      ham, `references.md` da ham **ochiq** yozildi
- [x] **H1 bajarildi:** `tdata` **ochilmadi, roʻyxatlanmadi,
      nusxalanmadi**; «koʻchirish uchun `tdata` ni nusxalang» degan
      maslahat **berilmadi**
- [x] **Takrorlanish tekshiruvi (§10):** sarlavhada chegara jadvali;
      **yetti** stub (M02, M03, M05, M06, M09, M19, M36) — xabar
      oʻchirish oynalari **M03** ga, chat turlari **M05/M06** ga
      yoʻnaltirildi
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat
      `NOT VERIFIED`** ichida (**6** band)
- [x] Limitlar registrda: **LIM-212 … LIM-218** (7 yangi) +
      **3 qayta ishlatilgan** (LIM-001, LIM-175, LIM-176)
- [x] Manbalar: **SRC-128 … SRC-131** (4 yangi; `tos/eu-dsa` **soft-404
      emasligi** alohida tekshirildi); SRC-004, SRC-006, SRC-017,
      SRC-119 qayta ishlatildi
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor + §5.5 shtampi
- [x] Mashqlar: **4 ta** — **1-mashq** eksport oynasini **ochib oʻqishni**
      (yubormasdan) oʻrgatadi va O-09 qarzini yopishi mumkin;
      **3-mashq** til qatlamini sinaydi; **4-mashq** eksport tuzogʻini
      qogʻozda hisoblatadi
- [x] Quiz: **10 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: VR-056 · hajm jadvali · **toʻrt qatlam** ·
      17 tasdiqlangan da’vo · 6 bandli daftar · ikki metodologik xulosa ·
      **oʻqilmagan narsalar**
- [ ] Skrinshotlar — **yoʻq**: eksport oynasi chat nomlarini koʻrsatadi
      (H7), eksportning oʻzi **T2**, `tdata` esa **H1**
- [ ] QA Q1–Q12 — modul oxirida
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

### Bu modulning xususiyati

**Eng amaliy topilma (oʻzbek oʻquvchisi uchun):** Oʻzbekistondan
roʻyxatdan oʻtgan foydalanuvchining maʼlumoti **Niderlandiyadagi**
data-markazlarda saqlanadi, shifrlash kalitlari esa «**turli
yurisdiksiya hududlaridagi**» boshqa markazlarda (M39-019).

**Eng oson eʼtibordan qoladigan tuzoq:** eksportda `message_megagroups`
ni `message_chats` bilan **birga** qoʻymasangiz, **ilgari oddiy guruh
boʻlgan** supergruppalar **tushib qoladi** (M39-004).

**Eng muhim «yarim haqiqat» tuzatildi:** «akkauntni oʻchirsam hammasi
oʻchadi» — **notoʻgʻri**. Oʻchadigani **sizning** nusxangiz;
suhbatdoshlarda «their **copy** of the messages» **qoladi** (M39-015).

**Eng muhim yangi qoida (VR-066):** qatlam endi **til va hudud**
boʻyicha ham boʻlinadi — inglizcha FAQ da «What about **GDPR**?»
sarlavhasi **bor**, oʻzbekcha Maxfiylik siyosatida esa GDPR ham, DSA ham
**umuman yoʻq**, DSA uchun esa **alohida sahifa** mavjud (M39-021,
M39-022).

**Eng halol qayd:** Maxfiylik siyosatini **ingliz tilida oʻqib
boʻlmadi** — `?setln=en` **bir xil oʻzbekcha** matn qaytardi, shuning
uchun barcha iqtiboslar **oʻzbekcha** va inglizcha matn
**tekshirilmagan** (M39-023).

### Krossmodul ulanishlar
M01 (akkaunt oʻchirish, raqam almashtirish) · M02 (2SV, faolsizlik
muddati, maxfiylik) · M03 (xabar oʻchirish oynalari, LIM-175/176) ·
M05 (guruh turlari, 200/200 000, invayt havolalari) · M06 (kanal
egaligi) · M09 (xotira, kesh, fayl hajmi) · M19 (`tdata`, Desktop
eksporti) · M21 (API va `invokeWithTakeout`) · M24 (akkauntni qaytarib
boʻlmasligi) · M30/M38 (DSA shikoyati va moderatsiya) ·
M36-020 (sinxronlangan kontaktlar) · M41 (data-markazlar) ·
M45 (maʼlumot joylashuvi va metamaʼlumot tahdid modeli).


## 40_ACCESSIBILITY

## M40 — Modul tekshiruv roʻyxati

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

### Bu modulning xususiyati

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

### Krossmodul ulanishlar
M02 / M34 (kirish, 2SV, passkey — WCAG 3.3.8) · M16 (mavzu, kontrast,
masshtab) · M19 (klaviatura qisqartmalari, Desktop) · M22 (matn
masshtabi, transkripsiya) · M33 (til paketlari, oʻzbek matni) ·
M37 (media izohi, spoiler — koʻrish/eshitish) · M43 (Mini App
muhandisligi) · M48 (ochiq manba kodidan E3 dalil) ·
M20 (Web A/K da fokus va klaviatura).


## 41_INTERNAL_ARCHITECTURE

## M41 - INTERNAL ARCHITECTURE

> Status: PENDING (skeleton). To be filled per _SYSTEM/MASTER_PROMPT.md section 7.2.
> File: checklist.md



## 42_ADVANCED_BOT_ENGINEERING

## M42 - ADVANCED BOT ENGINEERING

> Status: PENDING (skeleton). To be filled per _SYSTEM/MASTER_PROMPT.md section 7.2.
> File: checklist.md



## 43_ADVANCED_MINI_APPS

## M43 - ADVANCED MINI APPS

> Status: PENDING (skeleton). To be filled per _SYSTEM/MASTER_PROMPT.md section 7.2.
> File: checklist.md



## 44_NETWORK_INFRASTRUCTURE

## M44 - NETWORK INFRASTRUCTURE

> Status: PENDING (skeleton). To be filled per _SYSTEM/MASTER_PROMPT.md section 7.2.
> File: checklist.md



## 45_ADVANCED_SECURITY

## M45 - ADVANCED SECURITY

> Status: PENDING (skeleton). To be filled per _SYSTEM/MASTER_PROMPT.md section 7.2.
> File: checklist.md



## 46_ANALYTICS_STATISTICS

## M46 - ANALYTICS STATISTICS

> Status: PENDING (skeleton). To be filled per _SYSTEM/MASTER_PROMPT.md section 7.2.
> File: checklist.md



## 47_EXTERNAL_INTEGRATIONS

## M47 - EXTERNAL INTEGRATIONS

> Status: PENDING (skeleton). To be filled per _SYSTEM/MASTER_PROMPT.md section 7.2.
> File: checklist.md



## 48_OPEN_SOURCE_CLIENTS

## M48 - OPEN SOURCE CLIENTS

> Status: PENDING (skeleton). To be filled per _SYSTEM/MASTER_PROMPT.md section 7.2.
> File: checklist.md



## 49_TESTING_DEBUGGING

## M49 - TESTING DEBUGGING

> Status: PENDING (skeleton). To be filled per _SYSTEM/MASTER_PROMPT.md section 7.2.
> File: checklist.md



## 50_PRODUCTIVITY_WORKFLOWS

## M50 - PRODUCTIVITY WORKFLOWS

> Status: PENDING (skeleton). To be filled per _SYSTEM/MASTER_PROMPT.md section 7.2.
> File: checklist.md



