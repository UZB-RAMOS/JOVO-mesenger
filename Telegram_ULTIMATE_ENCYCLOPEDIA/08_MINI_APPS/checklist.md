# M08 — Modul checklisti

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

## QA holati (Q1–Q12)
- Q1 fayllar bor/boʻsh emas ✅ · Q2 seedlar ✅ · Q3 teglar ✅ · Q4 SRC (010) + LIM-005/006/007 ✅
- Q5 URL sources.csv da; 200 ✅ · Q6 skrinshot N/A
- Q7 TODO/boʻsh yoʻq ✅ · Q8 imlo+kirill normalize ✅ · Q9 sir/PII — token yoʻq, env ✅
- Q10 havola/takror ✅ · Q11 kod: validatsiya mantiqi standart kutubxona; **UNTESTED** (grammy/py oʻrnatilmagan) · Q12 test+mashq ✅

## Hali ochiq (FINAL uchun)
- initData validatsiya algoritmini **verbatim** tasdiqlash (hozir xulosa)
- Replay himoya, sessiya dizayni, CSP, TON Connect → M43
- Kodni `tsc`/`py_compile` bilan yuritish; integratsiya testi (mock)
