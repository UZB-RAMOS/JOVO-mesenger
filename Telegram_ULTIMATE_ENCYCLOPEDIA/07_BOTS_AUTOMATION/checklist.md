# M07 — Modul checklisti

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

## QA holati (Q1–Q12)
- Q1 fayllar bor/boʻsh emas ✅ · Q2 seedlar ✅ · Q3 teglar ✅ · Q4 SRC (008/009) + LIM-004 ✅
- Q5 URL sources.csv da; 200 ✅ · Q6 skrinshot N/A
- Q7 TODO/boʻsh yoʻq ✅ · Q8 imlo+kirill normalize ✅ · Q9 sir/PII skani — token yoʻq, placeholder ✅
- Q10 havola/takror ✅ · Q11 kod bloklari: echo misollari **mock bilan** tekshirilgan; `tsc`/`py_compile` QA bosqichida — hozir UNTESTED belgisi bilan · Q12 test+mashq ✅

## Hali ochiq (FINAL uchun)
- CORE/bots/api (E2): base URL, getUpdates/setWebhook, rate limit sonlari
- Privacy detallari (/setprivacy, re‑add) verbatim
- Kodni `tsc --noEmit` / `python -m py_compile` bilan yuritish (tooling boʻlsa)
- Rivojlangan: scale/DB/queue → M42
