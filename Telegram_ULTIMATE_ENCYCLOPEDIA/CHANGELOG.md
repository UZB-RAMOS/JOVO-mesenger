# CHANGELOG

## 2026-11-28 — M40 (Qulaylik, chuqur) tugatildi → **B8 YAKUNLANDI**
- `40_ACCESSIBILITY/`: features.md (M40-001…M40-032, **13/13 seed**), guide, practical (4 mashq, hammasi T0), quiz (10 + kalit), checklist, references.
- **Loyihadagi eng katta manfiy natija:** FAQ (99,95 % verbatim) da **27 atama** qidirildi — **nol natija**; API indeksida qulaylik maqolasi **yoʻq**. Xulosa esa «hujjat jim», **«funksiya yoʻq» emas** (VR-065).
- **Yagona hujjatlangan talab** — Mini App dizayn qoidasi: «All inputs and images should contain labels for accessibility purposes» (ishlab chiquvchiga qaratilgan).
- **Yangi manba turi:** WCAG 2.2 (W3C Recommendation, 12.12.2024) **tashqi oʻlchov mezoni** sifatida — toʻrt tamoyil, A/AA/AAA, **9 yangi** mezon, **4.1.1 Parsing olib tashlangan**, 24×24 / 44×44 / 3:1 / 0,0213°. **Undan Telegram daʼvosi olinmadi** (tier=B, publisher=W3C).
- **Oʻlchov moduli:** M40-018 (savollar jadvali) va M40-030 (10 qadamli test roʻyxati) — javoblar **E1** bilan keladi (O-09).
- Halol chegaralar: `bots/webapps` ning **74 981 belgisi** va WCAG ning **39 962–89 962** oraligʻi **oʻqilmadi**; **E1 yoʻq**; ikki **NOT FOUND** (ovozli boshqaruv, oʻzbek klaviatura maketlari).
- Registrlar: **SRC-132** (yagona yangi), **LIM-219…LIM-223**. QA topgan ikki xato tuzatildi: `sources.csv` da **yopilmagan qoʻshtirnoq** va M39 dagi kirill harflar.
- **B8 (M36–M40) yakunlandi:** 5 modul, **131 karta**, SRC-112…SRC-132, LIM-190…LIM-223.

## 2026-11-28 — M39 (Maʼlumot boshqaruvi va migratsiya) tugatildi (core, E2)
- **Toʻrt qatlam oʻqildi:** foydalanuvchi (FAQ, SRC-004) · **huquqiy** (privacy SRC-006, tos SRC-017) · API (`api/takeout` SRC-128, `api/import` SRC-129, `api/channel` SRC-130) · **hudud** (`tos/eu-dsa` SRC-131). Yettitasi **toʻliq** oʻqildi, FAQ **99,95 % verbatim**.
- `39_DATA_MIGRATION/`: features.md (M39-001…M39-027, **11/11 seed**), guide, practical (4 mashq), quiz (10 + kalit), checklist, references.
- **YANGI QOIDA VR-066 — til va hudud qatlami:** inglizcha FAQ da «What about GDPR?» **bor**, oʻzbekcha Maxfiylik siyosatida GDPR/DSA **umuman yoʻq**, DSA uchun **alohida sahifa** bor. «Hujjatda yoʻq» xulosasiga endi **til va hudud** qoʻshiladi.
- **H15:** `telegram.org/privacy` **ingliz tilida ochilmadi** (`?setln=en` bir xil oʻzbekcha matn) → barcha iqtiboslar **oʻzbekcha**, inglizcha matn **tekshirilmagan** (M39-023).
- **Eksport:** FAQ da «export» **yoʻq**; menyu yoʻli faqat Maxfiylik siyosatining 12-bandida (**Desktop**). Takeout bayroqlari «**exactly the data the user chose**»; **tuzoq** — `message_megagroups` ni `message_chats` bilan **birga** qoʻymasa, migratsiya qilingan supergruppalar **tushmaydi**; bekor qilish — `finishTakeoutSession` **`success` bayrogʻisiz**.
- **Migratsiya:** trigger — **amal**, aʼzo soni **emas**; natijada **ikki chat** (`migrated_to` ↔ `migrated_from_chat_id`), mijoz tarixlarni **birlashtiradi**; **nima yoʻqolishi hujjatlanmagan**. Egalik — **2SV paroli** majburiy, chiqib ketish orqali **7 kun / darhol**.
- **Oʻchirish:** «hammasi oʻchadi» **yarim haqiqat** — suhbatdoshlarda «their **copy**» qoladi; **18 oy** faolsizlik (LIM-212) va **12 oy** metamaʼlumot (LIM-213) — **boshqa-boshqa** mexanizm.
- **Joylashuv:** Oʻzbekistondan roʻyxatdan oʻtganlar maʼlumoti **Niderlandiyada**; kalitlar **turli yurisdiksiyalarda**.
- **† seed tasdiqlandi:** `tos/eu-dsa` **haqiqiy sahifa** — EDSR vakili, `@EURegulation`, `dsa-report`, «fewer than **45 million**» (2026-08, LIM-218), tavsiya algoritmlari **yoʻq**.
- **H1:** `tdata` ochilmadi va «nusxalang» maslahati berilmadi; FAQ da bu soʻz **yoʻq**.
- Registrlar: **SRC-128…SRC-131**, **LIM-212…LIM-218**; **VR-056 tufayli** 48 soat (LIM-175/176) va 200 000 (LIM-001) **takrorlanmadi**. Stublar: M02, M03, M05, M06, M09, M19, M36.

## 2026-11-28 — M38 (Ijtimoiy aloqalar) tugatildi (core, E2)
- **Uch qatlam (VR-061):** FAQ (SRC-004, **99,95 % verbatim** — 133 187 belgidan ≈66 tasi oʻqilmadi) · sakkizta API maqolasi **toʻliq** (SRC-120…SRC-127) · indeks (SRC-119) **manfiy dalil** uchun.
- `38_SOCIAL_INTERACTIONS/`: features.md (M38-001…M38-026, **12/12 seed**), guide, practical (4 mashq — faqat oʻqish/kuzatish), quiz (10 + kalit), checklist, references.
- **Asosiy texnik topilma:** kanal izohi = **bogʻlangan guruhga avto-forward qilingan postning treadi**. Natijalari: izohlar guruhda yashaydi; bitta postning izohi **forward xabarini oʻchirib** yopiladi; mention filtri **a’zo boʻlmagan izohchilarni** ham qaytaradi.
- **Maxfiylik topilmasi:** muhokama guruhini ulash **guruh tarixini ochadi** (`togglePreHistoryHidden` **oldin** chaqiriladi) — sozlama emas, **shart**.
- **Yangi naqsh:** **jamoalar** — M36 ning teskarisi (FAQ **bor**, API maqolasi **yoʻq**). Qoida: xulosa doim **qatlam nomi bilan** yoziladi.
- **Halol qayd:** `api/content-protection` da **bironta ogohlantirish yoʻq** va asosiy jumla **mijozga** qaratilgan → himoyaning **kuchi** haqida da’vo qilinmadi, **M45** ga qoldirildi.
- **Yangi uy modullari:** himoyalangan kontent (`noforwards`) va **fakt-tekshiruv** yorliqlari endi **M38** da; scam/fake/verified esa **M35** da qoldi (takrorlanmadi).
- **NOT FOUND:** raqamli farovonlik († seed) — FAQ da ham, indeksda ham yoʻq.
- Registrlar: **SRC-120…SRC-127** (8 yangi), **LIM-206…LIM-211** (6 yangi; beshtasi konfiguratsiya kaliti, bittasi haqiqiy son — **80 ms**). Stublar: M02, M05, M06, M15, M17, M24, M26, M27, M35.
- **Skrinshot yoʻq** — izohlar va bloklanganlar roʻyxati boshqa odamlarning ismlarini koʻrsatadi (H7); izoh yozish T2, bloklash/shikoyat T3.

## 2026-11-28 — M37 (Media yaratish va tahrirlash) tugatildi (core, E2)
- **Uch qatlam oʻqildi (VR-061):** FAQ (SRC-004) · API maqolalari `api/files` (SRC-113), `api/gifs` (SRC-114) · konstruktor/metod sahifalari `documentAttributeVideo` (SRC-115), `documentAttributeAudio` (SRC-116), `messages.sendMedia` (SRC-117), `constructor/message` (SRC-118); havolalar `core.telegram.org/api` indeksidan olindi (SRC-119, VR-044).
- `37_MEDIA_CREATION/`: features.md (M37-001…M37-023, **13/13 seed**), guide, practical (4 mashq — hammasi Saqlangan xabarlarda yoki faqat oʻqish), quiz (10 + kalit), checklist, references.
- **YANGI QOIDA VR-062 — «maydon topilgani uning maqsadini tasdiqlamaydi».** `invert_media` bayrogʻi bor, **ikkala** sahifada **bir xil** tavsif, va u **faqat webpage preview** haqida: «caption», «media», «above the media» soʻzlari **yoʻq** → «izoh media ustida» **NOT VERIFIED** (M37-018).
- **VR-053 beshinchi marta:** `api/files` qisqartmasi `ttl_seconds`, `spoiler` va self-destruct ni «yoʻq» dedi — verbatim matn **uchalasini ham** topdi. Sahifaning oxirgi ≈16 000 belgisi **oʻqilmadi** va bu references.md §7 da ochiq yozildi (PhotoSize turlari — M09 uchun qarz).
- **Texnik tuzatuv:** «GIF» = **ovozsiz MPEG4 (h264)**, serverda oʻgiriladi, `documentAttributeAnimated#11b58939` (M37-011). Ovozli xabar = audio + `voice` bayrogʻi, `waveform` «bitpacked **5-bit** values» (LIM-199). Doira video = `round_message` bayrogʻi. `duration`: videoda **int → double** (layer 225), audioda **hamon int**.
- **Yagona hujjatlangan oʻzaro ta’sir:** «Custom video covers aren’t supported in **self-destructing messages**» (M37-009 ↔ M37-017).
- **Uch manfiy natija (VR-059, qidirilgan atamalar bilan):** tahrirchi asboblari · media spoileri FAQ da · pleyer tezligi va PiP. `core.telegram.org/api` indeksida thumbnail, TTL, pleyer va media tahrirlash uchun **maqola umuman yoʻq**.
- Registrlar: **SRC-113…SRC-119** (7 yangi), **LIM-199…LIM-205** (7 yangi). Stublar: M03, M09, M12, M14, M19, M21, M22, M27.
- **Skrinshot yoʻq** — media yuborish T2, «View Once» T3, chatdagi media H7.
- **JOVO demo ilovasi (ensiklopediyadan alohida):** shu modulning funksiyalari `apps/` da bajarildi — ovozli xabar, doira video, rasm/video tahrirchisi, spoiler media, oʻz-oʻzini oʻchiradigan media, izoh joylashuvi, pleyer tezligi va PiP, GIF, drag-and-drop. Batafsil: `docs/M37_MEDIA_IMPLEMENTATION.md`.

## 2026-11-25 — M10 (Telegram Premium) tugatildi -> B2 YAKUNLANDI
- telegram.org/faq_premium E2: 16 Premium funksiya indeksi; obuna (App Store/Google Play/@PremiumBot); sovg'a 3/6/12 oy; narx regionga qarab; bekor oqibati ("bepul funksiya avvalgidek qoladi" verbatim); reklamasiz (verbatim); platformalar.
- Bekor bo'limidan BEPUL limitlar ochildi: pin 5 (LIM-012), bio 70 (LIM-013), username 10 (LIM-014) -> M04 pin NOT VERIFIED hal bo'ldi.
- `10_TELEGRAM_PREMIUM/`: features.md (M10-001..009, indeks + obuna mexanikasi), guide, practical (DOC-ONLY, H13), quiz (10+kalit), checklist, references. H13: obuna/sovg'a/to'lov men bajarmayman.
- **B2 (M06-M10) tugadi.** TOOL: internal-caps qoidasi 2+ ketma-ket katta harfga cheklandi (CamelCase @PremiumBot saqlanadi); iOS/macOS himoyalangan.
- QA (M10): mojibake 0, imlo 0, kirill 0, artefakt 0.

## 2026-11-25 — M09 (Fayllar va bulut) tugatildi (core, E2)
- telegram.org/faq + faq_premium E2 (ko'pi verbatim): bulutga asoslangan, "unlimited cloud storage" bepul; fayl 2 GB (bepul)/4 GB (Premium) (LIM-008/009); har fayl turi; keshni tozalash bulutga ta'sir qilmaydi; <100 MB (LIM-011); yashirin chat media device-specific; GIF 200 (LIM-010); tezroq yuklab olish (Premium).
- `09_FILES_CLOUD/`: features.md (M09-001..013, Compression/Original Quality home), guide, practical, quiz (10+kalit), checklist, references.
- TOOL: normalize_uz.ps1 yaxshilandi — internal-caps artefaktlarni (kirill-uppercase-suffiks "...ADA") ham tuzatadi: backtick kod va proper-noun (iOS/macOS/BotFather...) himoyalanadi. Root cause: ba'zan uppercase kirill suffiks yoziladi.
- QA: mojibake 0, internal-caps 0, imlo 0, kirill 0.

## 2026-11-25 — M08 (Mini Apps) tugatildi (core, E2 + kod)
- core.telegram.org/bots/webapps E2 (ko'pi verbatim): Mini App=Telegram ichida veb-sahifa; 7 ishga tushirish usuli; initData (validate), initDataUnsafe ("should not be trusted"); ThemeParams; BottomButton (eski MainButton, 7.10); HapticFeedback; CloudStorage 1024/128/4096 (LIM-005/006/007); viewport; isVersionAtLeast.
- `08_MINI_APPS/`: features.md (M08-001..013), guide, practical, quiz (10+kalit), checklist, references.
- **Kod (§14.2):** `examples/validate_initdata.(js|py)` — SERVER initData HMAC validatsiyasi (secret=HMAC(token,"WebAppData"), hash tekshiruvi, auth_date yangiligi, timing-safe) + README. Token faqat env. initDataUnsafe'ga ishonilmaydi.
- QA: mojibake 0, imlo 0; 5 ta kirill-suffiks katta-harf xatosi (normalize tool bug) qo'lda tuzatildi.

## 2026-11-25 — M07 (Botlar) tugatildi (core, E2 + kod)
- core.telegram.org/bots + /bots/features E2 (ko'pi verbatim): bot=telefonsiz akkaunt; token "store securely" + "full control"; Bot API HTTPS; buyruq /keyword <=32 (LIM-004); inline @username; reply/inline klaviatura; privacy mode default.
- `07_BOTS_AUTOMATION/`: features.md (M07-001..015), guide, practical, quiz (10+kalit), checklist, references.
- **Kod (§14.2):** `examples/` — grammY (TS) + aiogram (Python) echo-bot, `.env.example` (placeholder), xatolik+retry_after ishlovi, mock test (`test_echo.py`), deploy README. Token faqat env; kodda token yo'q (H1). Kod UNTESTED (grammy/python o'rnatilmagan).
- Integrity: oldingi mojibake hodisasidan keyin M01-M06 tekshirildi -> 1 ta (M03 "iÅŸlatiş") topildi va tuzatildi. normalize_uz.ps1 ASCII-only qilib ishonchli.
- QA (M07): mojibake 0, imlo 0, kirill 0, token yo'q.

## 2026-11-24 — M06 (Kanallar) tugatildi (core, E2) — B2 boshlandi
- telegram.org/faq_channels E2 (ko'pi verbatim): kanal=broadcast cheksiz obunachi (LIM-002); ommaviy/yopiq ("closed societies"); har admin alohida ruxsat; muhokama guruhi->izoh; post o'chsa hammada yo'qoladi; ko'rish hisoblagichi (taxminiy); qo'lda taklif 200 (LIM-003).
- `06_CHANNELS/`: features.md (M06-001..017, Discussion/Linked home + [TEST-ACCT]), guide, practical (test-akkaunt), quiz (10+kalit), checklist, references.
- INTSIDENT: normalize_uz.ps1 (fayl sifatida) PowerShell 5.1 tomonidan BOM'siz ANSI o'qilib, UTF-8 harflarni buzdi (mojibake "Ã¶") + massiv alignment buzildi. HAL: M06 fayllari qayta yozildi; vosita FAQAT-ASCII (char-kodlardan) qilib qayta yozildi + ReadAllText aniq UTF-8.
- QA (M06 rewrite): mojibake 0, imlo 0, kirill 0, PII 0.

## 2026-11-24 — M05 (Guruhlar) tugatildi -> B1 YAKUNLANDI
- telegram.org/faq (guruh) E2: a'zo limiti **200 000 VERBATIM** (LIM-001 limits.csv); qolgan guruh faktlari FAQ XULOSASIDAN (tasdiqlanmagan belgilandi).
- `05_GROUPS_SUPERGROUPS/` [TEST-ACCT]: features.md (M05-001..018: Create/Members/Types/Public-Private/Admins/Invite Links(home)/Join Requests/Restrictions/Anti-Spam/Topics/Recent Actions/Ownership + stublar), guide, practical (test-akkaunt), quiz (10+kalit), checklist, references.
- **B1 (M01-M05) tugadi.**
- Infratuzilma: `_SYSTEM/tools/normalize_uz.ps1` yaratildi (o'/g'->ö/ğ, kirill->lotin, suffiks registri; ORDINAL solishtirish). Kashfiyot: PowerShell `-ne` case-insensitive bo'lgani uchun avval faqat-registr tuzatishlar saqlanmas edi.
- QA (M05): imlo 0, kirill 0, PII 0.

## 2026-11-24 — M04 (Chatlarni tartiblash) tugatildi (core)
- E1 (Stage 1): papka-bar (All chats/Private/Groups/Channels/Unread/Edit) + Settings > Chat Folders. E2 (faq): papka qismi FAQ XULOSASIDAN keldi (verbatim emas) -> iboralar/sonlar "tasdiqlanmagan" belgilandi.
- `04_CHAT_ORGANIZATION/`: features.md (M04-001..011: Folders, tabs, Folder filters, Shareable folders, Archive, Pin, Unread, Mute-filter, Selection + M16/tag stublar), guide, practical_examples, quiz (10+kalit), checklist, references.
- QA: imlo 0, kirill 0, PII 0. Ba'zi sh/ch sliplar tuzatildi. OCHIQ: pin/papka sonlari E1 bilan, umumiy sh/ch orfografiya sweep Stage 3'da.

## 2026-11-24 — M03 (Chatlar va Xabarlar) tugatildi (core, E2)
- telegram.org/faq (xabarlar) + privacy E2: tahrir (vaqt chegarasi yo'q), o'chirish (bir-bir ikkala tomon; "hamma uchun" 48 soat), auto-delete (24s/7k/1oy + global), format (bold/italic/spoiler/monospace/link), scheduled, pin, check-belgilar (1=yetkazildi, 2=o'qildi; kichik guruh 7 kun), forward.
- `03_CHATS_MESSAGES/`: features.md (M03-001..023, home kartalar + stublar), guide, practical_examples, quiz (10+kalit), checklist, references.
- E1 yo'q (chatlar maxfiylik uchun ochilmadi) — E2 asosida; keyin Saved/test-akkaunt orqali E1 qo'shish mumkin.
- QA: imlo (o'/g') 56->0, kirill (да) 3->0, PII 0.

## 2026-11-24 — M02 (Maxfiylik va Xavfsizlik) tugatildi (core)
- telegram.org/privacy o'qildi (SRC-006, o'zbekcha keldi) — E2: bulut vs E2E, metadata 12 oy, 2SV email, o'chirish siyosati, qonun idoralari (IP+telefon, sud so'rovi).
- `02_PRIVACY_SECURITY/`: features.md (M02-001..025: 12 maxfiylik boshqaruvi + xavfsizlik 2SV/passkey/passcode/sessions + Secret Chat/E2E "nima himoyalanadi" jadvali + metadata/qonun), guide, practical_examples (3 bosqich), quiz (10+kalit), checklist, references.
- QA: imlo 0, kirill (mixed-script) 6 ta topildi va tuzatildi -> 0, PII 0.
- OCHIQ: mustaqil review (11.3 — M02 yuqori xavfli), CORE/api/end-to-end+srp+passkeys (E3, M34 bilan), Exceptions/Biometric E1.

## 2026-11-24 — M01 (Akkaunt va Profil) tugatildi (core)
- telegram.org/faq o'qildi (SRC-004) + deactivate (SRC-005) — E2 faktlar: username qoidasi, akkaunt o'chirish, self-destruct default 18 oy, raqam o'zgartirish, bir necha akkaunt, 2SV.
- `01_ACCOUNT_PROFILE/`: features.md (M01-001..018, A-F; E1+E2), guide.md, practical_examples.md (3 bosqich), quiz.md (10 savol+kalit), checklist.md (QA Q1-Q12), references.md, ACCOUNT_PROFILE_COMPLETE_GUIDE.md, ACCOUNT_PROFILE_CHECKLIST.md.
- QA: imlo yangi alifboga tozalandi (eski o'/g' -> ö/ğ, grep 0 ta); PII skani toza (modul fayllarida telefon/email/token yo'q).
- Ochiq (FINAL uchun): M01-013 (Profile Color/Background/Links), limits.csv, krossplatforma (Android/iOS/Web) E2, telegram.org/privacy.

## 2026-11-24 — Imlo o'zgarishi + Stage 2 (B1) boshlandi
- Imlo standarti **yangi islohot alifbosi**ga o'tkazildi (Ö Ğ Ş Ç; ng saqlanadi; tutuq ’). Dalil: O‘RQ-1184 (2026) — SRC-001..003. Yangilandi: `ASSETS/glossary_uz.md`, `_SYSTEM/RULES_DIGEST.md`, `CLAUDE.md`, `ASSETS/sources.csv`.
- G1 PASSED. Stage 2 B1 start: `01_ACCOUNT_PROFILE/guide.md` (3 bosqichli darslik, E1) va `features.md` (M01-001..004: Username, Profile photo, Bio, Birthday — Windows E1).
- Boshqa platformalar hozircha NOT VERIFIED (E2/user-provided E1 bilan to'ldiriladi). M01 IN PROGRESS.

## 2026-11-24 — Stage 1 inspect (faqat-oʻqish)
- Computer-use ruxsati berildi (full tier). Telegram Desktop **7.4.4 x64** (UI = fayl), til **English** tasdiqlandi.
- Faqat-oʻqish inventarizatsiya: Settings tuzilmasi, My Account (A/B maydonlari), Privacy and Security (D xavfsizlik + 12 ta privacy boshqaruvi + self-destruct 24 oy).
- Yozildi: `REPORTS/inspection_report.md` (coverage matrix A-F + recommended-config preview + G1 savollari), `REPORTS/ap_inventory.csv` (34 qator), `REPORTS/missing_features.md`.
- Shaxsiy maʼlumotlar yozilmadi (H7). Hech narsa bosilmadi/oʻzgartirilmadi; edit-profil formasi ochilmadi. **G1 da toʻxtaldi.**

## 2026-11-24 — Stage 0 bootstrap
- Muhit faqat-oʻqish aniqlandi (`REPORTS/environment.md`): Windows 11, Telegram Desktop 7.4.4.0 (standalone, ishlab turibdi), Node 24, git 2.53, Python yoʻq.
- Loyiha skeleti yaratildi: 50 modul papkasi (har biri 6 standart fayl + `screenshots/`; dev modullarda `examples/`; M23 `workflows/`, M24 `solutions/`).
- Registrlar sarlavhalar bilan: `sources.csv`, `image_sources.csv`, `limits.csv`, `shortcuts.csv`, `glossary_uz.md`, `image_sources.md`.
- Boshqaruv fayllari: `STATE.md`, `README.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md`, `.gitignore`, `_SYSTEM/RULES_DIGEST.md`, `CLAUDE.md`, `_SYSTEM/legacy_map.md`.
- REPORTS stublari (CONFIDENTIAL): `inspection_report.md`, `ap_inventory.csv`, `change_requests.md`, `recommended_configuration.md`, `verification_report.md`, `missing_features.md`, `open_questions.md`, `security_scan.md`.
- `_SYSTEM/MASTER_PROMPT.md`: placeholder (prompt matn sifatida kelgani uchun — asl verbatim nusxa kutilmoqda).
- Telegramda **hech qanday oʻzgarish** qilinmadi. `tdata` ochilmadi.

## 2026-11-25
### Added
- `_SYSTEM/tools/qa_check.ps1` - QA Q1-Q12 (faqat-oʻqish; -Module, -Orthography, -Csv parametrlari).
- `_SYSTEM/tools/redact.ps1`, `annotate.ps1` - section 9.3 skrinshot quvuri (sinovdan oʻtkazilgan).
- `_SYSTEM/tools/assemble_final.ps1` - section 16: FINAL/ 25 hujjat + ASSETS/image_sources.md generatsiyasi; H9 arxiv, Q9 bloklash.
- `_SYSTEM/tools/normalize_orthography.ps1` - islohot alifbosi -> section 10 imlosi.
- `_SYSTEM/templates/` - A.1, A.2, A.3, A.4, A.7 va recommended_configuration shablonlari.
- `REPORTS/gap_audit_2026-11-25.md` - prompt talablari auditi.
- Modul **M11 TELEGRAM_BUSINESS** (M11-001..M11-015).
- Manbalar SRC-012..SRC-022; limitlar LIM-015..LIM-018.

### Changed
- Loyiha papkasi: `Documents\...` -> `telegarm demo\Telegram_ULTIMATE_ENCYCLOPEDIA` (nusxa; eski joy tegilmadi).
- Imlo standarti: islohot alifbosi -> MASTER PROMPT section 10 (`oʻ`, `gʻ`, `sh`, `ch`, `’`). 79 fayl.
- CLAUDE.md va _SYSTEM/RULES_DIGEST.md 10-qoidasi yangilandi; ASSETS/glossary_uz.md qayta yozildi.
- M05/M06/M02/M04/M08/M10 `references.md`: rejalashtirilgan URL lar endi SRC-id bilan va tekshirilgan holat bilan.

### Fixed
- `core.telegram.org/api/channels` soft-404 sifatida belgilandi (SRC-020, "DO NOT CITE").
- QA soxta topilmalari: Q7 (checklist ichidagi "TODO/TBD" qoidasi), Q8 (macOS/iOS), Q4/Q5 (shablonlar va kod ichidagi misol URL lar).

### Known issues
- Computer-use ruxsati berilmadi -> **E1 dalil yoʻq**: Stage 1 qayta tekshiruvi (VR-001), M11 menyu yoʻllari va skrinshotlar kutilmoqda.
- `_SYSTEM/MASTER_PROMPT.md` hali placeholder (section 17.2).
### 2026-11-25 (davomi)
- Modul **M13 CALLS_COMMUNICATION** (M13-001..M13-016): 1:1 E2E qoʻngʻiroqlar, 4 emoji bilan kalit tasdigʻi, P2P/relay, guruh qoʻngʻiroqlarining uch turi, ekran ulashish, mute mantigʻi, qoʻngʻiroq ichidagi xabar va reaksiyalar, Stars xayriyalari, RTMP, stream mode, qayta ulanish.
- Manbalar SRC-024, SRC-025 (**E6 - eskirgan**), SRC-026; limitlar LIM-023..LIM-028.
- Loyihada **birinchi marta E6 dalil darajasi** ishlatildi (section 5.1).- Modul **M14 STICKERS_EMOJI** (M14-001..M14-016): uch format (WebP / .TGS / .WEBM), aniq oʻlcham va davomiylik talablari, maxsus emoji va Premium sharti, adaptiv emoji, toʻplamlarni boshqarish, AI asosidagi qidiruv, emoji kalit soʻzlari, mask stikerlar.
- Manbalar SRC-027..SRC-029; SRC-030 soft-404 deb belgilandi. Limitlar LIM-029..LIM-037.- Modul **M15 SEARCH_DISCOVERY** (M15-001..M15-014): global qidiruvning 10 ta tabi, **pullik post qidiruvi** (Stars), oʻxshash kanallar, Mini App tabi, hashtag va global hashtag qidiruvi, telefon raqami boʻyicha qidiruvning maxfiylik va chastota chegarasi, homiylik natijalari.
- Manbalar SRC-031..SRC-033; limitlar LIM-038..LIM-040.
- **B3 red-team oʻtishi:** 16 da'vodan 15 tasi tasdiqlandi, 1 tasi (RT-08, «333 emoji» iqtiboси) tuzatildi -> LIM-027 manbasi SRC-033 ga oʻzgartirildi.
- **B3 partiyasi yakunlandi:** `REPORTS/checkpoint_B3.md`.- Modul **M16 SETTINGS_PERSONALIZATION** (M16-001..M16-016): sozlamalar tuzilmasi, 4 mavzu, urgʻu ranglari va palitralar, maxsus mavzular va mavzu havolasi, chat mavzulari, fon turlari, interfeys masshtabi, stiker/emoji va xabar sozlamalari, quvvat tejash, tizim integratsiyasi, oyna sarlavhasi, unumdorlik, til, yangilanishlar.
- **Birinchi E1 moduli** (VR-022) va **birinchi skrinshot** (IMG-0001). Skrinshot quvuri (kesish -> annotatsiya -> indeks -> xom nusxani oʻchirish) toʻliq sinovdan oʻtdi.
- Manbalar SRC-034..SRC-036; limitlar LIM-041, LIM-042.- Modul **M17 NOTIFICATIONS** (M17-001..M17-016): global sozlamalar, oldindan koʻrish (Name/Text), chat toifalari va istisnolar, reaksiya bildirishnomalari, badge counter, **Windows bildirishnomalari va Focus rejimi**, ekrandagi joy va son, maxsus tovushlar, push texnikasi, push shifrlash, xizmat bildirishnomalari (SESSION_REVOKE).
- **IMG-0002** (ikkinchi skrinshot) · manbalar SRC-037, SRC-038 · limitlar LIM-043..LIM-047.- Modul **M18 NETWORK_CONNECTION** (M18-001..M18-014): proksi sozlamalari (E1), MTProxy va SOCKS5 parametrlari, proksi havolalaridagi parol xavfi, MTProto transportlari, DC lar va migratsiya, fayl-DC bogʻliqligi, kalitlarning DC lar orasida koʻchirilmasligi, CDN va senzura savoli, diagnostika jadvali.
- **IMG-0003** · manbalar SRC-039..SRC-042 · LIM-048. H6 boʻyicha chetlab oʻtish koʻrsatmasi berilmadi.- Modul **M19 TELEGRAM_DESKTOP** (M19-001..M19-016): rasmiy yuklab olish va portativ variant, litsenziya va buildlar, yangilanishlar, **klaviatura qisqartmalari (uy moduli)**, kontekstga bogʻliq qisqartmalar, koʻp oyna, `tdata` xavfsizlik kartasi, loglar va eksport havolalari, Desktop cheklovlari.
- **`ASSETS/shortcuts.csv` toʻldirildi (59 yozuv, E1)** · **IMG-0004** · manbalar SRC-043, SRC-044 (E3) · LIM-049, LIM-050.- Modul **M20 TELEGRAM_WEB** (M20-001..M20-014): ikkita rasmiy veb-mijoz (A va K), ularning texnik asosi va litsenziyasi, brauzerda kirish va QR xavfi, veb seansi, umumiy kompyuter tartibi, brauzerdagi saqlash va PWA, self-hosting hamda API hash sharti.
- Manbalar SRC-045..SRC-048 (E3). **E1 ataylab yoʻq** (T2 + H1).
- **B4 yakunlandi:** `REPORTS/checkpoint_B4.md` · red-team **16 PASS / 0 FAIL** (VR-028).- Modul **M21 DEVELOPER_PLATFORM** (M21-001..M21-016): uchta API va Gateway, Bot API ning oraliq serveri, TDLib imkoniyatlari, `api_id`/`api_hash` qoidalari, **API ToS** (ghost mode taqiqi, AI scraping taqiqi, brend qoidalari), suiiste'mol uchun ban va kuzatuv, xatolar va FLOOD rate limitlari, Gateway narxi.
- Manbalar SRC-049..SRC-055 · limitlar LIM-051..LIM-053 · QA Q9 allowlist yangilandi.- Modul **M22 ACCESSIBILITY_LANGUAGE** (M22-001..M22-012): transkripsiya oqimi va **Premiumsiz haftalik kvota**, video xabarlar transkripsiyasi, boost orqali cheksiz transkripsiya, matn oʻlchami va klaviatura navigatsiyasi (E1 havolalari), ekran oʻquvchilar va TTS boʻyicha halol `NOT VERIFIED`.
- Manbalar SRC-056, SRC-057 · limitlar LIM-054..LIM-058 (uchtasi M33 uchun oldindan).

### 2026-11-26 (davomi)
- Modul **M23 POWER_USER** (M23-001..M23-014): sichqonchasiz ish kuni, «inbox zero», Saqlangan xabarlar «ikkinchi miya» sifatida, bildirishnoma dietasi, qidiruv retseptlari, 30 daqiqalik maxfiylik auditi + yetti havola kartasi (rejalashtirish, formatlash, media, eksport, koʻp akkaunt, koʻrinish, desktop oqimi) va M50 ga oʻtish.
- **`workflows/` papkasi:** 6 ta toʻliq ish oqimi fayli; har biri Maqsad / Qadamlar / Nima tejaydi / Xavf / Tekshirish / Qaytarish boʻlimlariga ega.
- **Yangi manba yoʻq:** section 15 boʻyicha bu modulda yangi funksiya tushuntirilmaydi va yangi SRC qaydi yaratilmadi; har bir da'vo uy moduliga havola qiladi.
- **`_SYSTEM/tools/assemble_final.ps1` tuzatildi (VR-031):** nisbiy havolalarni qayta yozish roʻyxatdan qoidaga oʻtkazildi — tashqi URL, langar, ildiz va `../` dan tashqari barcha nisbiy yoʻllar `../<modul>/` bilan boshlanadi. Zaxira: `_ARCHIVE/assemble_final_2026-11-26_pre-Q10fix.ps1`.
- **Meros dalil tegi shakli (VR-032):** `[E# · <uy kartasi>]` — retsept modullari uchun standart; Q3 gatesi oʻz kuchida qoldi.
- FINAL qayta generatsiya qilindi: 25 hujjat · yigʻma ensiklopediya 441 KB · `TELEGRAM_POWER_USER_GUIDE.md` 19 KB.
- Modul **M24 TROUBLESHOOTING** (M24-001..M24-022): xato kodlari taksonomiyasi (303/400/401/403/404/406/420/500), kirish kodining oʻn turi va Firebase cheklovi, kodning avtomatik bekor qilinishi (`777000`, 5–7 raqam), kunlik urinish chegarasi, pullik kirish, **limited va frozen holatlarining farqi**, Star Message, slowmode va FLOOD, bildirishnoma uch qavati (Huawei/Xiaomi), kontaktlar sinxronizatsiyasi, Secret Chat yoʻqolishi, telefon yoʻqolganda ikki yoʻl, `AUTH_KEY_DUPLICATED`, `future_auth_token`, seans tasdigʻi, qoʻllab-quvvatlash kanallari va soxta «yordam».
- **`solutions/` papkasi:** 8 muammo fayli, har biri olti qismli (Belgi / Tezkor tekshiruv / Sabab / Yechim / Oldini olish / «Bu sizning holatingiz emas, agar…») + `00_OQISH_TARTIBI.md` tuzilma fayli.
- Manbalar SRC-058..SRC-062 · limitlar LIM-059..LIM-062 · VR-033 (limited ≠ frozen), VR-034 (rasmiy FAQ 2017-yilgi qoʻllanmaga havola qiladi → tier B).
- Modul **M25 LIMITS_RESTRICTIONS** (M25-001..M25-026): **generatsiya qilingan** modul — 62 limit 20 kategoriyaga boʻlindi, qiymatning uch turi (aniq son 45 / server sozlamasi 17 / diapazon) ajratildi, E1 va E6 yozuvlari alohida kartalarda, registrni yangilash tartibi hujjatlashtirildi.
- **Yangi vosita:** `_SYSTEM/tools/generate_limits_module.ps1` — `limits.csv` dan M25 ni generatsiya qiladi (H9 bilan arxivlash). PowerShell 5.1 ning U+2019 muammosi uchun `@TU@` joker ishlatiladi.
- **B5 yakunlandi:** `REPORTS/checkpoint_B5.md` · red-team **14 PASS / 0 FAIL** (VR-035) · metodologiya tuzatishi: raqamli da'volar mingliklar ajratgichi bilan ham qidiriladi.
- **Dalil tegining jadval shakli (VR-036):** markdown jadval ichida `[E2 · SRC-031]`, oddiy matnda `[E2|SRC-031]`; `generate_limits_module.ps1` da `Get-Tag` funksiyasi tegni bir joyda yasaydi.
### 2026-11-26 (B6 boshlandi)
- Modul **M26 INTERACTIVE_MESSAGING** (M26-001..M26-027): reaksiyalarning uch turi va uchta chegarasi, `big` flag, 15–30 s short-poll, pullik (Stars) reaksiyalar va yetakchilar jadvali hamda maxfiyligi, kanal nomidan reaksiya, admin moderatsiyasi (a'zoning barcha reaksiyalarini oʻchirish), reaksiya bildirishnomalari va `REACT_HIDDEN`, soʻrovnoma va viktorina, **ochiq javobli** soʻrovnomalar, uchta ovoz berish cheklovi (**24 soat** a'zolik, davlat **raqamdan**), oʻqilmagan ovozlar, cheklistlar (Premium, birgalikda), animatsion effektlar (1:1), dice (natija serverda), HTML5 oʻyin platformasi.
- Manbalar SRC-063..SRC-068 · limitlar LIM-063..LIM-074 · **soft-404:** SRC-069 (`api/polls`), SRC-070 (`api/games`) — DO NOT CITE (VR-037).
- **VR-038:** M26 da E1 ataylab yigʻilmadi (H7, H13, test guruhi yoʻq) — modul toʻliq E2 asosida.
- **`generate_limits_module.ps1` tuzatildi (VR-039):** `catOrder` da nomi yoʻq modul limitlari jimgina tushib qolardi; endi ular umumiy nom bilan karta oladi va skript ogohlantirish chiqaradi. M26 kategoriyasi qoʻshildi (M25-022).
- Modul **M27 PAYMENTS_TELEGRAM_STARS** (M27-001..M27-025): Stars nima va nima emas, mintaqaviy cheklov, balans va tranzaksiyalar, daromad statistikasi, sotib olish va sovgʻa, **Star rating** (va uni tushiradigan harakatlar), toʻlovning olti bosqichi, Stars formasining 10 daqiqasi va idempotentlik, karta ma'lumotining Telegramda saqlanmasligi, hisob-faktura maxfiyligi, bot uchun 10 soniyalik pre-checkout, pul yechish (2SV → Fragment → TON), **sotib olish ≠ yechib olish kursi**, reklama uchun 30% chegirma, pullik media, pullik xabarlar va **85%** qoidasi, **faqat 30 kunlik** obuna, qaytarimlar, ToS ogohlantirishlari, nanogram.
- Manbalar SRC-071..SRC-076 · limitlar LIM-075..LIM-087 · **soft-404:** SRC-077, SRC-078 (DO NOT CITE).
- **VR-040** (85% ikki manbadan), **VR-041** (kurs farqi), **VR-042** (soft-404 toʻrtinchi marta).
- Modul **M28 GIFTS_COLLECTIBLES** (M28-001..M28-020): sovgʻa yuborish va chegaralar, `hide_name` nuansi, **aylantirish sovgʻani yoʻq qiladi**, kolleksiyaga koʻtarish (**tasodifiy** atributlar), **crafting** (1–4, ehtimollik), **auksionlar**, bozor va komissiyalar, **himoyalangan takliflar**, oʻtkazish, **TON ga NFT sifatida chiqarish**, **hosted** sovgʻalar, toʻplamlar va mahkamlash, Fragment username va telefon kolleksiyalari, ijodkor mukofotlari (**2 / 21 kun**) va ToS ogohlantirishlari.
- Manbalar SRC-079..SRC-081 · limitlar LIM-088..LIM-097 · **soft-404:** SRC-082..SRC-085 · **yoʻnaltirish tuzogʻi:** SRC-086.
- **VR-043** (kurs kafolatlanmasligi — ikkinchi manba), **VR-044** (yoʻnaltirish tuzogʻi; manzilni taxmin qilmaslik qoidasi), **VR-045** (4 soft-404).
- Modul **M29 TON_BLOCKCHAIN** (M29-001..M29-013): TON integratsiyasining toʻrt joyi, **nanogram** va sonlarni oʻqish, `tg://ton` balans sahifasi, daromadni yechish (2SV → Fragment → hamyon), NFT ga chiqarish, **hosted** sovgʻalarda egalikning ajralishi, Fragment kolleksiyalari, **standart konfiguratsiya qiymatlari**, kurs farqining uchinchi tasdigʻi, TON bilan toʻlanadigan amallar, `messageActionGiftTon`, doiradan tashqari mavzular va xavfsizlik kartasi.
- **Yangi manba SRC-087** (`api/config`) · limitlar LIM-098..LIM-102 · LIM-086/087/097 izohlari yangilandi.
- **VR-046** (api/config standart qiymatlar qatlami → uch daraja: aniq son / standart / jonli; yangi ochiq ish O-10), **VR-047** (M29 doirasi ataylab cheklandi).
- **O-10 bajarildi (VR-048):** `ASSETS/limits.csv` dagi 40 config kalitidan **38** tasiga `api/config` standart qiymati izoh sifatida qoʻshildi (qiymat almashtirilmadi); 2 tasi topilmadi va ochiq qayd etildi. Pullik xabardagi **85%** endi toʻrtinchi marta tasdiqlangan (`commission_permille`=850).
- **`generate_limits_module.ps1`:** M25-003 kartasiga **«Standart (SRC-087)»** ustuni qoʻshildi; jadvalning kod-span buzilishi tuzatildi (PowerShell satrida ikkilangan teskari apostrof).
- **Registr yaxlitligi tuzatildi (VR-048 qoʻshimchasi):** LIM-053 va LIM-059 izohlari CSV da **kesilgan** edi (qoʻshtirnoq + vergul), LIM-036 va LIM-039 esa **takrorlangan**. Tuzatildi va yangi qoida qabul qilindi: registr `Import-Csv` bilan tekshiriladi.
- `FINAL/TELEGRAM_LIMITS_REFERENCE.md` ga **standart (SRC-087)** ustuni qoʻshildi (16 KB).
- Modul **M30 TELEGRAM_ADVERTISING** (M30-001..M30-018): homiylik xabarining joylari va keshi, tuzilishi va «Sponsor info», tasdiq soʻroqi va domen istisnolari, video reklamalarning vaqt mantigʻi, qidiruvdagi homiylik natijalari, koʻrish/bosish hisobi, shikoyat va yashirish (Premium), **160 belgi** va havola qoidalari, **12 toifa** taqiqlangan kontent, manzil talablari, **50%** daromad ulashish va uning uch sharti, Stars bilan reklama (**0.02 USD**), Starsning **3 yillik** muddati, boost **50**, uchinchi tomon ilovalari majburiyati, sinov kanali.
- Manbalar SRC-088..SRC-090 · limitlar LIM-103..LIM-110 · **soft-404:** SRC-091 · **yoʻnaltirish tuzogʻi:** SRC-092.

## 2026-11-27

### Qoʻshildi
- `REPORTS/gap_audit_2026-11-27.md` — MASTER PROMPT v2.0 talablarining fayl tizimi
  bilan solishtirilishi (§8.1 · §11 · §16).
- `REPORTS/ACCOUNT_PROFILE_SETTINGS_REPORT.md` (CONFIDENTIAL) — §16 jadvalining
  yetishmayotgan **yagona** hujjati. Registrdan generatsiya qilinadi.
- `_SYSTEM/tools/generate_ap_settings_report.ps1` — yangi vosita (§8.2: qoʻlda
  fakt yozilmaydi).
- `REPORTS/checkpoint_B6.md` — B6 (M26–M30) partiya hisoboti.
- `REPORTS/verification_report.md`: **VR-049** (B6 red-team, 18/18 PASS),
  **VR-050** (`api/poll` holati), **VR-051** (yetishmayotgan deliverable + 3 ta
  PowerShell saboqi), **VR-052** (O-01 ni ochiq qoldirish sababi).
- **M31 BOOSTS_GIVEAWAYS** moduli: 24 karta, 8/8 seed, qoʻllanma, 3 bosqichli
  mashqlar, 10 savolli quiz, references, checklist.
- `ASSETS/sources.csv`: SRC-093, SRC-094, SRC-095.
- `ASSETS/limits.csv`: LIM-111 … LIM-131 (21 yozuv).
- `PROGRESS_CHECKLIST.md`: «Joriy sonlar» jadvali.

### Oʻzgardi
- `_SYSTEM/tools/generate_limits_module.ps1` — `catOrder` ga **M31** qoʻshildi
  (VR-039 himoyasi: nomi yoʻq modul ogohlantirish beradi, jimgina tushmaydi).
- `25_LIMITS_RESTRICTIONS/features.md` qayta generatsiya: **131 limit / 32 karta**.
- `FINAL/` — 25 hujjat qayta yigʻildi; yigʻma ensiklopediya **776 KB**.
- `STATE.md` — B7 ga oʻtdi; `next_action` = M32 LIVE_STREAMING.

### Oʻzgarmadi (ataylab)
- `_SYSTEM/MASTER_PROMPT.md` — placeholder. Sababi VR-052 da: prompt **matn**
  sifatida berilgan, qayta terilgan fayl «verbatim» kafolatini bermaydi.
- CR-001…CR-006 — `PROPOSED`. Hech qanday sozlama **oʻzgartirilmadi** (H3).
- Telegram ilovasida **hech narsa bajarilmadi**: boost berilmadi, giveaway
  ochilmadi, gift code ishlatilmadi, toʻlov qilinmadi (H13 · `[DOC-ONLY]`).

## 2026-11-27 (ikkinchi seans qismi)

### Qoʻshildi
- **M32 LIVE_STREAMING** moduli: 23 karta, 9/9 seed, qoʻllanma, **4** mashq,
  10 savolli quiz, references, checklist.
- `ASSETS/limits.csv`: LIM-132 … LIM-149 (18 yozuv).
- `REPORTS/verification_report.md`: **VR-053** (yangi xato turi —
  qisqartirilgan oʻqish yolgʻon manfiy natija beradi), **VR-054** (uch limit
  boyitildi), **VR-055** (SRC-003 `tier=GOV` ataylab qoldirildi).
- `REPORTS/qa_2026-11-27_M32.csv`.

### Oʻzgardi
- **SRC-026** (`api/group-calls`): `accessed_on` → 2026-11-27. Sahifa
  **toʻliq** qayta oʻqildi (`offset` bilan). Manba oʻzgarmadi — **oʻqish
  chuqurligi** oʻzgardi.
- **LIM-023, LIM-024, LIM-025** izohlari standart qiymatlar bilan boyitildi
  (**128** / **10** / **35 000**). `value` ustuni **oʻzgartirilmadi**.
- `_SYSTEM/tools/generate_limits_module.ps1` — `catOrder` ga **M32** qoʻshildi.
- `25_LIMITS_RESTRICTIONS/features.md`: **149 limit / 33 karta**.
- `FINAL/` qayta yigʻildi: 25 hujjat, yigʻma ensiklopediya **826 KB**.
- `STATE.md`, `PROGRESS_CHECKLIST.md` — M33 ga oʻtdi; sonlar yangilandi.

### Tuzatildi
- **Q8 haqiqiy nuqson topdi:** M32 `references.md` ga **kirill «ва»**
  tushib qolgan edi va FINAL ga ham oʻtgan edi → lotin «va» ga tuzatildi,
  FINAL qayta yigʻildi, QA **FAIL=0**.
- `PROGRESS_CHECKLIST.md` ning birinchi qatori `perl -0` tahriri sababli
  buzilgan edi (jadval qatorlari sarlavha ustiga yozilib ketdi) → tiklandi,
  buzilgan nusxa `_ARCHIVE/PROGRESS_damaged_*.md` da.

### Oʻzgarmadi (ataylab)
- Telegram ilovasida **hech narsa bajarilmadi**: efir yoqilmadi, yozuv
  olinmadi, RTMP kaliti **soʻralmadi va koʻrilmadi** (H1), pullik izoh
  yuborilmadi (H13).
- M13 ning kartalari **qayta tekshirilmadi** — ular sahifaning soʻzma-soʻz
  oʻqilgan bosh qismiga tayanadi; keyingi red-team da koʻriladi (VR-053).
- CR-001…CR-006 — `PROPOSED`. O-01 — placeholder (VR-052).

## 2026-11-27 (uchinchi seans qismi)

### Qoʻshildi
- **M33 LANGUAGE_TRANSLATION** moduli: 24 karta, 10/10 seed, qoʻllanma,
  **4** mashq, 10 savolli quiz, references, checklist.
- `ASSETS/sources.csv`: **SRC-096** (`core.telegram.org/schema`, layer 225),
  **SRC-097** (`bots/api`, Bot API 10.5), **SRC-098**
  (`translations.telegram.org` — URL **havoladan** olindi, VR-044).
- `ASSETS/limits.csv`: LIM-150 … LIM-153 (4 yangi yozuv).
- `REPORTS/verification_report.md`: **VR-056** (registrda takroriy limit —
  topildi va tuzatildi, yangi qoida qabul qilindi).
- `REPORTS/qa_2026-11-27_M33.csv`.

### Oʻzgardi
- **LIM-056, LIM-057, LIM-058** izohlariga M33-013 uy kartasiga havola va
  `api/translation` aniqlashtirishlari qoʻshildi. **Qiymatlar
  oʻzgartirilmadi.**
- `25_LIMITS_RESTRICTIONS/features.md`: **153 limit / 33 karta**.
- `FINAL/` qayta yigʻildi: 25 hujjat, yigʻma ensiklopediya **879 KB**.
- `STATE.md`, `PROGRESS_CHECKLIST.md` — M34 ga oʻtdi; sonlar yangilandi
  (33/50 modul, 554 karta, 98 manba, 153 limit).

### Tuzatildi
- **Registrda takroriy limit (VR-056):** M33 uchun yozilgan uchta limit
  (tarjima taklifining **8/35%/65%** shartlari) registrda **allaqachon**
  bor edi (LIM-056…058, M22 da yozilgan, `module = M33`). Takroriy qatorlar
  **oʻchirildi**, qolganlari qayta raqamlandi, havolalar olti faylda
  qayta xaritalandi. **Yangi qoida:** modul boshlanishida registr
  `module = Mxx` boʻyicha **oldindan** tekshiriladi.
- **Q4 oʻlik havola topdi:** VR-056 matnidagi tarixiy id (oʻchirilgan
  limit raqami) `TELEGRAM_FINAL_REPORT.md` da yechilmas havola boʻlib
  chiqdi → matn qayta yozildi, FINAL qayta yigʻildi, QA **FAIL=0**.
- `generate_limits_module.ps1` dan vaqtincha qoʻshilgan **M34** kategoriyasi
  olib tashlandi (modul hali yozilmagan).

### Oʻzgarmadi (ataylab)
- **Oʻzbek til paketining holati — `NOT VERIFIED`.** Tarjima platformasining
  tillar roʻyxati **hisobga kirishni** talab qiladi; kirish yangi seans
  yaratadi (T2) va kodlarni talab qiladi (H1) — **kirilmadi**.
- Interfeys tili **oʻzgartirilmadi** (H3), tarjima **taklif qilinmadi**,
  bot yaratilmadi va haqiqiy token ishlatilmadi (§14.2).
- CR-001…CR-006 — `PROPOSED`. O-01 — placeholder (VR-052).

## 2026-11-27 (toʻrtinchi seans qismi)

### Qoʻshildi
- **M34 AUTHENTICATION** moduli — **loyihadagi eng katta**: 35 karta,
  12/12 seed, qoʻllanma, 4 mashq, 12 savolli quiz, references, checklist.
- `ASSETS/sources.csv`: **SRC-099 … SRC-103**.
- `ASSETS/limits.csv`: LIM-154 … LIM-174 (21 yozuv) + **LIM-175, LIM-176**
  (M03 ning ikki yangi «48 soat» fakti).
- `REPORTS/verification_report.md`: **VR-057** (B1 red-team — qarz yopildi),
  **VR-058** (M03-003 tuzatishi), **VR-059** (§11.3 mustaqil review).
- `REPORTS/qa_2026-11-27_M34.csv`.

### Tuzatildi — §11.3 mustaqil review natijasida (VR-059)
Mustaqil tekshiruvchi **152 da’voni** manbalarga qarshi tekshirdi:
**144 PASS / 8 FAIL**. **Barcha 16 raqamli qiymat toʻgʻri**, atribusiya
xatosi **yoʻq**, toʻrtta xavfsizlik da’vosi **soʻzma-soʻz** tasdiqlandi.
Sakkiz tuzatish qoʻllandi:
- **F1** M34-023: «passkey va 2SV birga boʻlishi ochiq aytilmagan» bandi
  **oʻchirildi** — sahifa buni **uch marta** yozadi va M34-021 keltiradi.
- **F2** M34-027: «archived» jumlasi **yangi** sahifaga qayta nisbat berildi.
- **F3** M34-027: «`bots/telegram-login` oʻqilmadi» izohi **olib tashlandi** —
  `/widgets/login` **302** bilan aynan unga yoʻnaltiradi.
- **F4** M34-035: `authorization_ttl_days` daftardan **chiqarildi** (u
  **tasdiqlangan** topilma). Daftar **18 → 16** band.
- **F5** M34-002: qayta yuborish **qoidasi hujjatlangan**, faqat qiymati yoʻq.
- **F6** M34-003: `sentCodeType*` **oʻn bitta**; oʻn birinchisi kanal emas.
- **F7** M34-032: `code_entered` maydoni sababli boʻshliq **toraytirildi**.
- **F8** M34-023: `PASSKEY_CREDENTIAL_NOT_FOUND` uchun **haqiqiy** jumla.

### Tuzatildi — B1 red-team natijasida (VR-057, VR-058)
- **SRC-005** (`telegram.org/deactivate`): **HTTP 302** → kirish formasi;
  qator qayta yozildi, manba **faqat kirish nuqtasi** sifatida keltiriladi.
- **SRC-101** (`/widgets/login`): **302** deb belgilandi va yakuniy manzil
  qayd etildi — aks holda keyingi tekshiruv **boshqa joyga** tushardi.
- **SRC-001, SRC-002, SRC-003, SRC-022**: `http_status` **boʻsh** edi →
  «tekshirilmagan manba» qaydi qoʻyildi (VR-057 tozalashi).
- **M03-003**: **uchta «48 soat»** aralashtirilgan edi → uchta qoida
  jadval bilan ajratildi, ziddiyat §5.7 boʻyicha **ochiq** yozildi.

### Oʻzgardi
- `_SYSTEM/tools/generate_limits_module.ps1` — `catOrder` ga **M34**.
- `25_LIMITS_RESTRICTIONS/features.md`: **176 limit / 34 karta**.
- `FINAL/` qayta yigʻildi: 25 hujjat, yigʻma ensiklopediya **962 KB**.
- `STATE.md`, `PROGRESS_CHECKLIST.md` — M35 ga oʻtdi; sonlar yangilandi
  (34/50 modul, 590 karta, 103 manba, 176 limit).

### Yangi qoidalar (VR-059)
1. **Yoʻnaltirishli URL** registrda **yoʻnaltirish** deb belgilanadi.
2. **Manba-sifati topilmasi sanalanadi** va qayta tekshiriladi.
3. **«Ortiqcha yoʻq da’vosi»** — yangi xato turi. «Hujjat aytmaydi» deb
   yozishdan oldin sahifada **kalit soʻz qidiruvi** bajariladi va
   qidirilgan soʻz **qayd etiladi**.
4. Boʻsh `http_status` = **tekshirilmagan** manba.

### Oʻzgarmadi (ataylab)
- Telegram ilovasida **hech narsa bajarilmadi**: hech qayerga kirilmadi,
  QR skanerlanmadi, passkey yaratilmadi, vidjet oʻrnatilmadi, Gateway
  hisobi ochilmadi. Kod, parol, tiklash e-pochtasi va tokenlar
  **soʻralmadi va koʻrilmadi** (H1). Fishing qismi **himoyaviy** (H6).
- CR-001…CR-006 — `PROPOSED`. O-01 — placeholder (VR-052).
- Qarzlar: **B2** red-team · **M02, M27, M29** mustaqil review ·
  M13 kartalarini VR-053 nuqtai nazaridan qayta koʻrish.

## 2026-11-27 (beshinchi seans qismi)

### Qoʻshildi
- **M35 TELEGRAM_PASSPORT** moduli (B7 ning oxirgi moduli): 26 karta,
  9/9 seed, qoʻllanma, 4 mashq, 12 savolli quiz, references, checklist.
- `ASSETS/sources.csv`: **SRC-104 … SRC-107** (SRC-105 va SRC-106
  **havoladan** olindi — VR-044).
- `ASSETS/limits.csv`: **LIM-177 … LIM-187** (11 yozuv).
- `REPORTS/verification_report.md`: **VR-060** (B2 red-team — oxirgi
  partiya qarzi yopildi).
- `REPORTS/missing_features.md`: **RT-B2 boʻlimi** — registrda **yoʻq**
  **20** raqamli fakt, har biri **uy moduli** va **manbasi** bilan.
- `REPORTS/qa_2026-11-27_M35.csv`.

### Tuzatildi — B2 red-team natijasida (VR-060)
**Sinf xatosi:** `faq_premium` ning **«Premium tugaganda nima boʻladi»**
boʻlimidagi toʻrt son **bepul limit** sifatida yozilgan edi; aslida ular
**saqlanish chegarasi**:
- **LIM-010** (GIF 200) · **LIM-012** (pin 5) · **LIM-013** (bio 70) ·
  **LIM-014** (username 10) — `subject` qayta nomlandi,
  `applies_to` aniqlashtirildi, `plan` ustuni `free` → **`premium-lapse`**;
  izohlarda **bepul limit `NOT VERIFIED`** deb belgilandi.
- **M14** ning jadvalidagi «**bepul: 200 ta**» ifodasi tuzatildi.
- Kartalar tekshirildi: **M09** va **M10** **toʻgʻri** yozgan edi —
  xato asosan **registrda** edi.

### Oʻzgardi
- `_SYSTEM/tools/generate_limits_module.ps1` — `catOrder` ga **M35**.
- `25_LIMITS_RESTRICTIONS/features.md`: **187 limit / 36 karta**.
- `FINAL/` qayta yigʻildi: 25 hujjat, yigʻma ensiklopediya **1 027 KB**
  (**1 MB dan oshdi**).
- `STATE.md`, `PROGRESS_CHECKLIST.md` — sonlar yangilandi (35/50 modul,
  618 karta, 107 manba, 187 limit); **red-team qarzi qolmadi**.

### Yangi qoida (VR-060)
**«Bekor qilish boʻlimi limit manbasi emas.»** Obunani bekor qilish
boʻlimi **nima saqlanadi** ni aytadi, **nima mumkin** ni emas. Registrga
son olinganda **boʻlim sarlavhasi** ham qayd etiladi.

### Kutilmoqda
- **M35 ning §11.3 mustaqil review i** — hali tugamagan. M34 da u
  **sakkiz** tuzatish chiqargan edi, shuning uchun M35 **toʻliq DONE**
  deb belgilanmadi.
- **B7 checkpoint** hisoboti — review natijasidan keyin yoziladi.

### Oʻzgarmadi (ataylab)
- Telegram ilovasida **hech narsa bajarilmadi**: hujjat **yuklanmadi va
  koʻrsatilmadi**, Passport maydonlari **ochilmadi**, verifikatsiya
  arizasi **berilmadi**, `@VerifyBot` ga **yozilmadi**, 2SV paroli
  **soʻralmadi va oʻzgartirilmadi** (H1 · `[DOC-ONLY]`).
- CR-001…CR-006 — `PROPOSED`. O-01 — placeholder (VR-052).
- Qarzlar: **M02, M27, M29** mustaqil review · M13 kartalarini VR-053
  nuqtai nazaridan qayta koʻrish · SRC-001/002/003/022 `http_status`.

## 2026-11-27 (oltinchi seans qismi) — B7 YAKUNLANDI

### Qoʻshildi
- `REPORTS/verification_report.md`: **VR-061** (§11.3 mustaqil review — M35).
- `REPORTS/checkpoint_B7.md` — **B7 partiya hisoboti** (§13.2).
- **M35-027** · «Yosh tekshiruvi — hujjatlangan» — review natijasida
  **yangi karta**.
- **M35-028** · «SCAM va FAKE — API da hujjatlangan» — review natijasida
  **yangi karta**.
- `ASSETS/sources.csv`: **SRC-108** (`api/age-verification`) ·
  **SRC-109** (`constructor/user`) · **SRC-110** (`constructor/channel`) ·
  **SRC-111** (`api/web-events`).
- `ASSETS/limits.csv`: **LIM-188** (Wikipedia istisnosi) ·
  **LIM-189** (`verify_age_min`).
- `REPORTS/qa_2026-11-27_M35.csv`.

### Tuzatildi — §11.3 mustaqil review natijasida (VR-061)
~155 da’vo tekshirildi: **~143 PASS / 9 FAIL**. **Bironta oʻylab topilgan
fakt yoʻq.** Toʻqqiz tuzatish:
- **F1 (yuqori)** M35-010 ning eng muhim jumlasi **SRC-104** ga nisbat
  berilgan edi → **SRC-105**. U `api/passport` da **bir marta ham** yoʻq.
- **F2 (yuqori)** «Yosh tekshiruvi hujjatlanmagan» **xato** edi →
  **M35-027** qoʻshildi, daftar qayta yozildi.
- **F3** M35-003 **olti → sakkiz** qadam; **ikki qadam** (6 va 8) tushib
  qolgan edi, 6-qadam kartaning oʻz argumentining **asosi**.
- **F4** «SCAM/FAKE ta’rifi hujjatlanmagan» **xato** edi →
  **M35-028** qoʻshildi.
- **F5** `setPassportDataErrors` — **metod**, tur emas; beshinchi tur
  `PassportElementError`.
- **F6** M35-016 sarlavhasi «ikki → **uch** nomuvofiqlik».
- **F7** **LIM-187** ikki faktga qoʻyilgan edi → Wikipedia uchun **LIM-188**.
- **F8** manba sanoqlari: «ikki blog» → **bitta**, «olti sahifa» → **besh**.
- **F9** Wikipedia istisnosi **ikki** joyda ishlaydi — matbuot talabi
  **qat’iy emas**.

### Yangi qoida (VR-061)
**«Hujjatlanmagan» deyishdan oldin IKKI QATLAM tekshiriladi:**
(1) `telegram.org/*` — foydalanuvchiga qaratilgan sahifalar;
(2) `core.telegram.org/api/*`, `/constructor/*`, `/method/*` — **API
ma’lumotnomasi**. Qatlam nomi **qidirilgan atamalar bilan** qayd etiladi.
Sabab: ikki qatlam **boshqa auditoriya** uchun yozilgan.

### Oʻzgardi
- `_SYSTEM/tools/generate_limits_module.ps1` — `catOrder` ga **M35**.
- `25_LIMITS_RESTRICTIONS/features.md`: **189 limit / 36 karta**.
- `FINAL/` qayta yigʻildi: 25 hujjat, yigʻma ensiklopediya **1 039 KB**.
- `STATE.md`, `PROGRESS_CHECKLIST.md` — **B7 yakunlandi**, B8 ga oʻtdi;
  §11.3 review **2/5**; red-team qarzi **yoʻq**.

### B7 yakuniy holati
5/5 modul · **134 karta** · E2=390 · NOT VERIFIED=70 · QA **FAIL=0** ·
**ikki** mustaqil review (M34: 8 FAIL · M35: 9 FAIL — **17 xato,
bironta soxta fakt emas**) · **ikki** red-team qarzi yopildi (B1, B2) ·
**toʻrtta yangi xato turi** aniqlandi.

### Oʻzgarmadi (ataylab)
- Telegram ilovasida **hech narsa bajarilmadi** (B7 ning beshta moduli
  ham kuzatishni taqiqlaydi: pul · T2 · kredensiallar · hujjat).
- CR-001…CR-006 — `PROPOSED`. O-01 — placeholder (VR-052).
- Qarzlar: **M02, M27, M29** mustaqil review · M13 kartalarini VR-053
  nuqtai nazaridan qayta koʻrish · SRC-001/002/003/022 `http_status` ·
  RT-B2 ning 20 yangi soni.

## 2026-11-27 (yettinchi seans qismi) — B8 boshlandi

### Qoʻshildi
- **M36 LOCATION_CONTACTS** moduli: 23 karta, 10/10 seed, qoʻllanma,
  4 mashq, 10 savolli quiz, references, checklist.
- `ASSETS/sources.csv`: **SRC-112** (`api/live-location`, **havoladan**).
- `ASSETS/limits.csv`: **LIM-190 … LIM-198** (9 yozuv).
- `REPORTS/qa_2026-11-27_M36.csv`.

### Oʻzgardi
- **SRC-032, SRC-096, SRC-004** ning `used_in_modules` iga **M36**
  qoʻshildi (qayta ishlatish registrda qayd etildi).
- `_SYSTEM/tools/generate_limits_module.ps1` — `catOrder` ga **M36**.
- `25_LIMITS_RESTRICTIONS/features.md`: **198 limit / 37 karta**.
- `FINAL/` qayta yigʻildi: 25 hujjat, yigʻma ensiklopediya **1 090 KB**.
- `STATE.md`, `PROGRESS_CHECKLIST.md` — M37 ga oʻtdi; sonlar yangilandi
  (36/50 modul, 644 karta, 112 manba, 198 limit).

### Metodologiya: VR-061 qoidasi **birinchi marta toʻliq** qoʻllandi
Uch qatlam oʻqildi va **har biri boshqa narsa berdi**:
- **FAQ** → jonli joylashuvning **muddatlari** (15 daq · 1 soat · 8 soat);
- **API maqolasi** → butun mexanika, lekin `period` uchun **son yoʻq**;
- **sxema** → **maqolasiz** obyektlar (venue, «yaqin atrofdagilar»).

**Agar faqat API oʻqilganda edi, muddatlar butunlay yoʻqolardi.**

### Asosiy topilmalar
- **«Jonli joylashuv maksimal 8 soat» — notoʻliq da’vo:** bu
  **interfeys** varianti, **API chegarasi emas**; toʻrtinchi variant
  («toʻxtatguncha») umuman chegara qoʻymaydi.
- **Venue:** sxemada **oltita** maydon bilan bor, lekin **maqolasi
  yoʻq** → `provider` qiymatlari **hech qayerda**.
- **«Yaqin atrofdagilar»:** sxemada **e’lon qilingan** (layer 225),
  API maqolasi **yoʻq**, FAQ **eslatmaydi**, «deprecated» belgisi
  **yoʻq** → amaldagi holat **`NOT VERIFIED`**.
- **Kontakt import bir martalik amal emas** — `retry_contacts`.
- **`PHONE_NOT_OCCUPIED` ikki holatni bildiradi** — ataylab.
- **Oʻchirish tuzogʻi:** telefon kitobidan ham oʻchirmasa, «Telegram
  **stays in sync** and will **add the contact back**».
- **vCard** formati **hech qayerda hujjatlanmagan**.

### VR-053 toʻrtinchi tasdigʻi
Sxema oʻqilganda vosita **`updatePeerLocated` ni «yoʻq»** dedi — u
**bor** edi. Qisqartmalar **ishlatilmadi**; sxema **toʻqqiz** boʻlakda
toʻliq oʻqildi.

### Oʻzgarmadi (ataylab)
- Joylashuv **ulashilmadi** (T2), jonli joylashuv **yoqilmadi**,
  kontakt **import qilinmadi** (H7 — boshqalarning raqamlari) va
  **oʻchirilmadi** (T3), «yaqin atrofdagilar» **yoqilmadi** (T2).
- CR-001…CR-006 — `PROPOSED`. O-01 — placeholder (VR-052).
