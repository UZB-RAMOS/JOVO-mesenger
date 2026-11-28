# Telegram Encyclopedia — vositalar toʻplami (TOOLKIT)

MASTER PROMPT v2.0 talab qiladigan, lekin loyihada **mavjud boʻlmagan** vositalar va shablonlar.
Hammasi koʻchma: `-ProjectRoot` parametri bilan istalgan ensiklopediya papkasiga ishlaydi.

Toʻliq audit va yetishmayotganlar roʻyxati: [GAP_AUDIT.md](GAP_AUDIT.md)

> **Eslatma:** bu papka — nusxa. Ishchi nusxa loyiha ichida: `..\Telegram_ULTIMATE_ENCYCLOPEDIA\_SYSTEM\tools` va `..\_SYSTEM\templates`. Oʻzgartirishni oʻsha yerda qiling, soʻng bu yerga nusxalang.

## Vositalar

| Fayl | Prompt bandi | Nima qiladi | Yozadimi? |
|---|---|---|---|
| `tools/qa_check.ps1` | §11.1 (Q1–Q12) | Sifat darvozasi: standart fayllar, dalil teglari, registr havolalari, URL lar, rasmlar, placeholderlar, imlo, sir/PII skaneri, havolalar, kod bloklari, test | **Yoʻq** (faqat-oʻqish; ixtiyoriy CSV hisobot) |
| `tools/redact.ps1` | §9.3, §9.4 | Skrinshotda shaxsiy sohalarni qaytarilmas berkitish (solid/blur) + metadata tozalash | Faqat yangi chiqish fayli |
| `tools/annotate.ps1` | §9.3 | Qizil 3 px ramka, raqamli doiralar, strelka | Faqat yangi chiqish fayli |
| `tools/assemble_final.ps1` | §16 | `FINAL/` dagi 25 hujjatni modullar va registrlardan generatsiya qiladi | Ha — eski fayllarni avval `_ARCHIVE/` ga koʻchiradi (H9) |

### Misollar

```powershell
# QA — hamma modul
.\tools\qa_check.ps1 -ProjectRoot "C:\...\Telegram_ULTIMATE_ENCYCLOPEDIA"

# QA — bitta modul, klassik imlo standarti bilan
.\tools\qa_check.ps1 -ProjectRoot "C:\...\Telegram_ULTIMATE_ENCYCLOPEDIA" -Module 11 -Orthography classic

# FINAL — avval quruq rejim, keyin haqiqiy generatsiya
.\tools\assemble_final.ps1 -ProjectRoot "C:\...\Telegram_ULTIMATE_ENCYCLOPEDIA" -WhatIf
.\tools\assemble_final.ps1 -ProjectRoot "C:\...\Telegram_ULTIMATE_ENCYCLOPEDIA"

# Skrinshot quvuri: redaksiya -> annotatsiya
.\tools\redact.ps1   -In _PRIVATE\raw\01_raw.png -Out tmp\01_clean.png -Rect "18,38,240,30","18,96,300,24"
.\tools\annotate.ps1 -In tmp\01_clean.png -Out 01_ACCOUNT_PROFILE\screenshots\01_lastseen_win_v7.4.6_001.png -Box "120,240,260,34" -Circle "100,250,1"
```

## Shablonlar

| Fayl | Prompt bandi |
|---|---|
| `templates/feature_card.md` | Appendix A.1 — funksiya kartasi |
| `templates/change_request.md` | Appendix A.2 — CR (T2 oʻzgarishlar uchun) |
| `templates/verification_record.md` | Appendix A.3 — VR, red-team, versiya oʻzgarishi |
| `templates/checkpoint_report.md` | Appendix A.4 — partiya hisoboti |
| `templates/module_checklist.md` | Appendix A.7 — modul checklisti |
| `templates/recommended_configuration.md` | §7.1 — konfiguratsiya yoʻli (CONFIDENTIAL) |

## Eslatmalar

- Skriptlar **PowerShell 5.1** uchun yozilgan (bu kompyuterda Python yoʻq) va UTF-8 BOM bilan saqlangan — BOM boʻlmasa PowerShell 5.1 oʻzbekcha harflarni buzadi.
- `qa_check.ps1` hech narsa yozmaydi; `assemble_final.ps1` faqat `FINAL/` va `ASSETS/image_sources.md` ga yozadi va avval `_ARCHIVE/` ga nusxa oladi (H9).
- `assemble_final.ps1` yozishdan oldin generatsiya qilingan matnni sir/PII namunalari bilan tekshiradi va topilsa **toʻxtaydi**.
- Maxfiy fayllar (`REPORTS/`, `_PRIVATE/`) hech qachon `FINAL/` ga qoʻshilmaydi (§8.4).
