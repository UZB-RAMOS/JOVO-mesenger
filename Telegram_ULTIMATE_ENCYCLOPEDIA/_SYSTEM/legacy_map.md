# Legacy map

> Eski papka (Telegram_Course/, eski ENCYCLOPEDIA) topilmadi. Adopt qilinadigan narsa yoʻq.

---

## `..\Telegram_ENCYCLOPEDIA_TOOLKIT\` — koʻchma vositalar nusxasi (§8.3 auditi, 2026-11-27)

**Nima:** `_SYSTEM/tools/` va `_SYSTEM/templates/` ning **koʻchma nusxasi**
(`-ProjectRoot` parametri bilan istalgan ensiklopediya papkasida ishlaydi) +
oʻz `README.md` va `GAP_AUDIT.md` fayllari. Jami **14 fayl**.

**Holati:** meros emas — 2026-11-25 da shu loyiha uchun yozilgan nusxa.
Uning `README.md` ning oʻzi «ishchi nusxa loyiha ichida» deb yozadi.

**Xaritalash:**

| TOOLKIT | Kanonik joy (§8.1) |
|---|---|
| `tools/*.ps1` | `_SYSTEM/tools/*.ps1` |
| `templates/*.md` | `_SYSTEM/templates/*.md` |
| `README.md`, `GAP_AUDIT.md` | — (nusxaning oʻz hujjati) |

**2026-11-27 da topilgan drift (muhim):** `tools/assemble_final.ps1` nusxasi
**eski** edi (17 109 bayt) — unda **VR-031 tuzatishi yoʻq**, ya’ni u
`workflows/` va `solutions/` havolalarini FINAL da **uzib qoʻyadi**.
Shu nusxani yurgizgan odam tuzatilgan nuqsonni **qaytarib keltirardi**.

**Bajarildi:** eski nusxa `_ARCHIVE/toolkit_assemble_final_*_pre-VR031.ps1`
ga saqlandi (H9), soʻng ishchi nusxadan **sinxronlandi**. Shu bilan birga
TOOLKIT da **yoʻq** boʻlgan ikki yangi vosita koʻchirildi:
`generate_limits_module.ps1` (M25) va `generate_ap_settings_report.ps1`.

**Qoida (yangi):** vosita **faqat** `_SYSTEM/tools/` da tahrir qilinadi; TOOLKIT
har modul oxirida sinxronlanadi. Ikki nusxa **jimgina** ajralib ketishi —
loyihada koʻrilgan eng xavfli naqsh (generatorning oʻzi 4 marta nuqson bergan).
