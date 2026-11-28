# Telegram Ultimate Encyclopedia (Uzbek Latin)

Telegram’ning 50 modullik, **dalilga asoslangan** (evidence-first) entsiklopediyasi va kursi — oʻzbek tilida (lotin). Windows / Telegram Desktop birlamchi; Android, iOS, Web ikkilamchi.

## Holat
- **Bosqich:** Stage 0 tugadi → Stage 1 (G0 + computer-use kutilmoqda).
- **Progress:** `PROGRESS_CHECKLIST.md`.
- **Joriy vaziyat:** `STATE.md`.

## Asosiy qoidalar (qisqa)
Toʻliq operatsion qoidalar: `_SYSTEM/MASTER_PROMPT.md` · qisqa digest: `_SYSTEM/RULES_DIGEST.md` / `CLAUDE.md`.
- **Evidence-first:** har bir faktik qatorda `[E#|SRC-###]` tegi. Noma’lum → `NOT VERIFIED`.
- **Faqat-oʻqish (T0) standart.** Oʻzgartirishlar faqat `APPROVE CR-###` bilan. T3 hech qachon bajarilmaydi (faqat hujjatlanadi).
- **Sirlar yoʻq:** login kodlari, parollar, tokenlar, `tdata` — hech qachon oʻqilmaydi/saqlanmaydi.
- **Shaxsiy ma’lumotlar yoʻq:** modul fayllarida foydalanuvchi qiymatlari boʻlmaydi (ular faqat `REPORTS/`).

## Papka tuzilmasi
```
_SYSTEM/   MASTER_PROMPT.md, RULES_DIGEST.md, legacy_map.md, tools/, templates/
_PRIVATE/  redaktsiyalanmagan skrinshotlar (hech qachon nashr etilmaydi)
_ARCHIVE/  eskirgan versiyalar (timestamp bilan)
ASSETS/    sources.csv, image_sources.csv, limits.csv, shortcuts.csv, glossary_uz.md, diagrams/
REPORTS/   environment, inspection, change_requests, ... (CONFIDENTIAL; gitignored)
NN_*/      50 modul: guide.md, features.md, practical_examples.md, quiz.md, references.md, checklist.md
FINAL/     generatsiya qilingan yakuniy hujjatlar (section 16)
```

## Sessiyani davom ettirish
`_SYSTEM/RULES_DIGEST.md` va `STATE.md` ni oʻqing, Telegram versiyasini qayta tekshiring, `STATE.md` dagi "next_action" dan davom eting (Appendix C.2).
