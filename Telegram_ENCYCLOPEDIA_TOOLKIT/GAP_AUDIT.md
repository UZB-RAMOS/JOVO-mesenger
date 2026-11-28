# MASTER PROMPT v2.0 — talablar auditi va yetishmayotgan narsalar

**Sana:** 2026-11-25 · **Bajaruvchi:** Claude Code · **Rejim:** faqat-oʻqish (T0) — Telegramda hech narsa oʻzgartirilmadi, hech qanday fayl oʻchirilmadi yoki ustiga yozilmadi (H9).

---

## 1. Qisqa xulosa

| Savol | Javob |
|---|---|
| `telegarm demo` papkasida ensiklopediya loyihasi bormi? | **Yoʻq.** Bu papka — **JOVO Messenger** kod loyihasi (NestJS + React monorepo), ensiklopediya emas. [E1] |
| Ensiklopediya qayerda? | `C:\Users\ACER\OneDrive\Documents\Telegram_ULTIMATE_ENCYCLOPEDIA` — mavjud va faol. [E1] |
| U qaysi bosqichda? | Stage 2 · **B1 + B2 tugagan (M01–M10)**, B3 (M11) keyingi. 50 modul papkasi bor, shundan **10 tasi toʻldirilgan, 40 tasi skelet**. [E1] |
| Prompt talablaridan nima yetishmayapti? | 4 ta vosita, 6 ta shablon, `FINAL/` ning 25 hujjati, 3 ta REPORTS fayli, MASTER_PROMPT nusxasi — quyida. |
| Bugun nima yaratildi? | 4 ta ishlaydigan vosita + 6 ta shablon (`telegarm demo\Telegram_ENCYCLOPEDIA_TOOLKIT\`) va shu audit. |

> **Muhim:** yetishmayotgan narsalarni *qaysi papkaga* oʻrnatish kerakligi hal qilinmagan — siz `telegarm demo` dedingiz, lekin loyiha `Documents` da. Vositalar koʻchma qilib yozildi: `-ProjectRoot` parametri bilan istalgan papkaga ishlaydi.

---

## 2. Mavjud loyihaning holati (§8.3 audit)

| Narsa | Holat | Dalil |
|---|---|---|
| 50 modul papkasi + `screenshots/`, `examples/`, `workflows/`, `solutions/` | ✅ toʻliq (§8.1 ga mos) | E1 |
| M01–M10 mazmuni (guide, features, practical, quiz, references, checklist) | ✅ yozilgan (2,3–8,3 KB) | E1 |
| M11–M50 | ⬜ skelet (~140 bayt, `Status: PENDING`) | E1 |
| `STATE.md`, `README.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md`, `CLAUDE.md`, `.gitignore` | ✅ bor | E1 |
| `_SYSTEM/RULES_DIGEST.md` (Appendix B) | ✅ bor | E1 |
| Registrlar: `sources.csv` (11), `limits.csv` (14), `image_sources.csv` (0), `shortcuts.csv` (0), `glossary_uz.md` | ✅ bor (sarlavhalar + yozuvlar) | E1 |
| `REPORTS/`: environment, inspection_report, ap_inventory, checkpoint_B1/B2, missing_features | ✅ bor | E1 |
| Stage 1 (G1) | ✅ oʻtgan — `inspection_report.md` 8,1 KB, `ap_inventory.csv` 4,2 KB | E1 |
| Skrinshotlar | 0 ta (G0: saqlashga rozilik berilmagan — faqat kuzatish) | E1 |

---

## 3. Yetishmayotgan narsalar va bugungi holat

| # | Prompt bandi | Talab | Avvalgi holat | Bugun |
|---|---|---|---|---|
| 1 | §8.1, §11.1 | `_SYSTEM/tools/qa_check` | **yoʻq edi** (STATE da «PowerShell fallback» deb yozilgan, lekin fayl mavjud emas) | ✅ `tools/qa_check.ps1` — Q1–Q12, ishga tushirildi |
| 2 | §8.1, §9.3 | `_SYSTEM/tools/redact` | yoʻq edi | ✅ `tools/redact.ps1` — qattiq toʻldirish/blur + metadata tozalash |
| 3 | §8.1, §9.3 | `_SYSTEM/tools/annotate` | yoʻq edi | ✅ `tools/annotate.ps1` — qizil 3 px ramka, raqamli doira, strelka |
| 4 | §16 | FINAL hujjatlarini **generatsiya** qiluvchi vosita | yoʻq edi | ✅ `tools/assemble_final.ps1` — 25 hujjat + `image_sources.md` |
| 5 | §8.1 | `_SYSTEM/templates/` | **boʻsh** | ✅ 6 shablon (A.1, A.2, A.3, A.4, A.7 + recommended_configuration) |
| 6 | §16 | `FINAL/` 25 hujjat | **boʻsh** | ⬜ generatsiya tayyor; mazmun M11–M50 tugagach toʻliq boʻladi (hozir 10 modul bilan ham chiqadi) |
| 7 | §7.1 | `REPORTS/recommended_configuration.md` (konfiguratsiya yoʻli, G1 dan keyin) | 89 bayt — boʻsh qoliq | ⬜ shablon tayyor; mazmun `ap_inventory.csv` dan yoziladi (CONFIDENTIAL — `telegarm demo` git reposiga yozilmaydi) |
| 8 | §11, A.3 | `REPORTS/verification_report.md` | 59 bayt — boʻsh qoliq | ⬜ shablon tayyor (VR + red-team + versiya oʻzgarishi jadvali) |
| 9 | §11.1 Q9 | `REPORTS/security_scan.md` | 53 bayt — boʻsh qoliq | ✅ skaner ishga tushirildi: **0 ta topilma** (quyida) |
| 10 | §0.1 | `REPORTS/open_questions.md` — ziddiyatlar jurnali | 92 bayt — boʻsh, lekin **2 ta ochiq ziddiyat bor** | ⬜ §6 da roʻyxatlandi |
| 11 | §17.2 | `_SYSTEM/MASTER_PROMPT.md` — verbatim nusxa | **placeholder** (286 bayt) | ⬜ prompt chatga matn sifatida berilgan: §17.2 boʻyicha uni siz saqlashingiz kerak (yoki ayting — yozib beraman) |
| 12 | §15 | M11–M50 modullari | skelet | ⬜ Stage 2 B3–B10 (har javobda bitta modul, §17) |
| 13 | §5.6 | `shortcuts.csv` (uy moduli M19) | faqat sarlavha | ⬜ B4 da toʻladi |
| 14 | §11.3 | M02 uchun mustaqil review | PENDING (STATE da qayd) | ⬜ sub-agent bilan bajariladi |

---

## 4. QA natijasi (bugun, `qa_check.ps1`, reform imlo rejimi)

```
modul papkasi: 50 · toldirilgan: 10 · skeleton (PENDING): 40
Q1  standart fayllar     PASS   barcha 6 fayl har bir modulda bor
Q2  seed qoplamasi       MANUAL 40 skelet modulda qoplama yoʻq
Q3  dalil teglari        PASS   har bir toʻldirilgan modulda [E#] bor, qoralama E5 yoʻq
Q4  registr havolalari   PASS   barcha SRC/LIM/IMG id registrda topildi
Q5  URL registratsiyasi  WARN   12 ta URL references.md da bor, sources.csv da yoʻq
Q6  rasmlar              PASS   (registrda 0 yozuv — skrinshot olinmagan)
Q7  placeholderlar       PASS   TODO/TBD/lorem/XXX yoʻq
Q8  imlo                 FAIL   4 ta faylda eski apostrof qoldigʻi
Q9  sir/PII              PASS   token/telefon/email/IP/api_hash topilmadi
Q10 nisbiy havolalar     PASS
Q11 kod bloklari         PASS
Q12 test va kalit        PASS   10/10 modulda ≥ 8 savol + javob kaliti
XULOSA: FAIL=1 WARN=1 MANUAL=1 PASS=9
```

**Q8 tafsiloti (tuzatish kerak):** `_SYSTEM/legacy_map.md` (1), `_SYSTEM/MASTER_PROMPT.md` (4), `ASSETS/glossary_uz.md` (9), `ASSETS/image_sources.md` (1).
**Q5 tafsiloti:** `core.telegram.org/api/end-to-end`, `/api/srp`, `/api/passkeys`, `/api/folders`, `/api/channels`, `telegram.org/safety` va boshqalar — `references.md` da keltirilgan, lekin `sources.csv` da SRC-id olmagan.

---

## 5. Muhit oʻzgarishi — E1 qayta tekshirish zarur (§12)

| Narsa | STATE dagi qiymat | Bugun oʻlchangan | Xulosa |
|---|---|---|---|
| Telegram Desktop (fayl versiyasi) | 7.4.4.0 | **7.4.6.0** (`%APPDATA%\Telegram Desktop\Telegram.exe`, 2026-11-25 16:25 da yangilangan) | **oʻzgargan** → E1 elementlar qayta tekshirilishi kerak |
| Jarayon | ishlayapti | ishlayapti | — |
| OS | Windows 11 Home 10.0.26300 | bir xil | — |
| Node / git / Python | v24.20.0 / 2.53.0 / yoʻq | bir xil | Python yoʻq → QA PowerShell da |

**Qayta tekshirilishi kerak boʻlgan E1 elementlar:** Stage 1 inventarizatsiyasi (`ap_inventory.csv` — Settings tuzilmasi, My Account A/B, Privacy and Security D/E) va M01/M02/M04 kartalaridagi Windows yoʻllari. Bu faqat-oʻqish ish, lekin Telegram oynasiga kirish (computer-use) talab qiladi.

---

## 6. Ochiq ziddiyatlar (§0.1 — jim hal qilinmaydi)

1. **Imlo standarti.** Prompt §10: `oʻ`, `gʻ` (U+02BB) + `sh`, `ch`. Loyihada esa 2026-11-24 dan beri **yangi islohot alifbosi** (`ö`, `ğ`, `ş`, `ç`) ishlatilmoqda (STATE.md, glossary_uz.md). Ikkisi bir vaqtda boʻlishi mumkin emas. Men bugun yozgan fayllar prompt §10 standartida. **Qaror kerak.**
2. **`.gitignore` va REPORTS.** `.gitignore` da `REPORTS/` bor (toʻgʻri, §8.4), lekin bu papkada hozircha git repo yoʻq — ya’ni maxfiy fayllar faqat `.gitignore` bilan himoyalanmaydi. `telegarm demo` esa **git repo** — maxfiy REPORTS fayllari u yerga koʻchirilsa, repoga tushib ketishi mumkin.
3. **MASTER_PROMPT.md** hali ham placeholder (§17.2 boʻyicha asl matnni fayl sifatida saqlash kerak).

---

## 7. Keyingi qadamlar (tartib bilan)

1. Papka qarorini qabul qilish (quyidagi savol) — soʻng vositalar `_SYSTEM/tools/` ga, shablonlar `_SYSTEM/templates/` ga koʻchiriladi.
2. Q8 (4 fayl) va Q5 (12 URL → `sources.csv`) tuzatish.
3. Telegram 7.4.6 uchun E1 qayta tekshiruvi (faqat-oʻqish) + `verification_report.md` ni toʻldirish.
4. `recommended_configuration.md` ni `ap_inventory.csv` asosida yozish (konfiguratsiya yoʻli, §7.1) — CR lar faqat `APPROVE CR-###` bilan.
5. Stage 2 B3: M11 TELEGRAM_BUSINESS (har javobda bitta modul).
6. M11–M50 tugagach: `assemble_final.ps1` → `FINAL/` 25 hujjat → QA qayta.

---

## 8. Bugun yaratilgan fayllar

```
telegarm demo\Telegram_ENCYCLOPEDIA_TOOLKIT\
  GAP_AUDIT.md                      <- shu hujjat
  README.md
  tools\qa_check.ps1                 Q1-Q12 sifat darvozasi (faqat-oʻqish)
  tools\redact.ps1                   §9.3/9.4 qaytarilmas redaksiya
  tools\annotate.ps1                 §9.3 annotatsiya uslubi
  tools\assemble_final.ps1           §16 FINAL generatori (H9 arxiv + Q9 bloklash)
  templates\feature_card.md          A.1
  templates\change_request.md        A.2
  templates\verification_record.md   A.3
  templates\checkpoint_report.md     A.4
  templates\module_checklist.md      A.7
  templates\recommended_configuration.md  §7.1 konfiguratsiya yoʻli
```

Barcha vositalar sintaksis tekshiruvidan oʻtdi va haqiqiy ma’lumotda sinovdan oʻtkazildi: `qa_check` mavjud loyihada ishladi, `assemble_final` 25 hujjatni quruq rejimda (`-WhatIf`) tayyorladi, `redact` + `annotate` sinov rasmida tekshirildi (telefon raqami toʻliq berkitildi, ramka va raqamli doira chizildi).

---

## 9. Audit yozilgandan keyin bajarilganlar (2026-11-25, shu seansda)

| # | Ish | Natija |
|---|---|---|
| 1 | Loyiha `telegarm demo\Telegram_ULTIMATE_ENCYCLOPEDIA` ga koʻchirildi | 337 fayl; Documents dagi nusxa tegilmadi (H9) |
| 2 | Vositalar va shablonlar `_SYSTEM/tools` va `_SYSTEM/templates` ga oʻrnatildi | 5 vosita + 6 shablon |
| 3 | Imlo prompt section 10 ga oʻgirildi | 79 fayl; zaxira `_ARCHIVE/orthography_*`; Q8 PASS |
| 4 | Manbalar tekshirildi va registrga kiritildi | SRC-012..SRC-022; Q5 PASS |
| 5 | `core.telegram.org/api/channels` soft-404 aniqlandi | SRC-020 "DO NOT CITE"; M05/M06 tuzatildi |
| 6 | REPORTS toʻldirildi | verification_report (VR-001..VR-015), security_scan, open_questions, recommended_configuration, change_requests (CR-001..CR-006 PROPOSED) |
| 7 | **M11 TELEGRAM_BUSINESS** yozildi | M11-001..M11-015, 16/16 seed, LIM-015..LIM-018 |
| 8 | `FINAL/` generatsiya qilindi | 25 hujjat (eng kattasi 143 KB) + `ASSETS/image_sources.md` |
| 9 | QA qayta ishga tushirildi | **FAIL=0 · WARN=0 · MANUAL=1 · PASS=11** (`REPORTS/qa_2026-11-25.csv`) |

**Bajarilmagan (sabab bilan):**
- E1 qayta tekshiruvi va skrinshotlar — **computer-use ruxsati berilmadi** (VR-001, O-09).
- `_SYSTEM/MASTER_PROMPT.md` hali placeholder — section 17.2 boʻyicha asl matnni fayl sifatida siz saqlaysiz.
- M12–M50 — Stage 2 davom etadi (har javobda bitta modul).
- M02 mustaqil review va B1/B2 red-team oʻtishi (section 11.2, 11.3).