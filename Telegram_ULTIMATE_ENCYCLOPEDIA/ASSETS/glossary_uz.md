# Glossary & Imlo standarti (Oʻzbek)

## Imlo standarti — MASTER PROMPT section 10 (Oʻ oʻ, Gʻ gʻ, Sh, Ch)
Bu loyihada **prompt section 10 standarti** ishlatiladi (foydalanuvchi qarori, 2026‑11‑25; avvalgi
islohot alifbosi qarori shu sanada bekor qilindi va 73 ta fayl avtomatik oʻgirildi).

**Majburiy belgilar:**
| Belgi | Kod | Misol |
|---|---|---|
| `oʻ` / `Oʻ` | U+02BB (modifier letter turned comma) | koʻp, Oʻzbek |
| `gʻ` / `Gʻ` | U+02BB | tugʻilgan, Gʻalaba |
| `sh`, `ch` | oddiy ikki harf | shaxsiy, chek |
| `ng` | oddiy ikki harf | keng |
| tutuq belgisi `’` | U+2019 | ma’lumot, a’zo |

**Taqiqlangan:** `o'`, `g'` (U+0027), `o‘`, `g‘` (U+2018), `oʼ`, `gʼ` (U+02BC), kirill harflari,
islohot harflari (`ö`, `ğ`, `ş`, `ç`, `ı`) va aralash yozuv. QA bularni FAIL deb belgilaydi
(`_SYSTEM/tools/qa_check.ps1 -Orthography classic`).

**Avtomatik oʻgirish:** `_SYSTEM/tools/normalize_orthography.ps1` — islohot harflarini va eski
apostroflarni section 10 shakliga keltiradi; inline kod, kod bloklari va URL larga tegmaydi;
oʻzgartirishdan oldin `_ARCHIVE/orthography_<vaqt>/` ga zaxira oladi.

**Alifbo islohoti haqida (ma’lumot uchun, loyihada ishlatilmaydi):** OʻRQ‑1184 qonuni (2026)
bosqichma‑bosqich joriy etilmoqda [SRC-001], [SRC-002]; rasmiy matn alohida tasdiqlanishi kerak
[SRC-003]. Loyiha standarti oʻzgarishi uchun promptning section 10 bandi yangilanishi shart.

**Cheklov:** Sistema fayllari (CSV sarlavhalari, papka nomlari, kod identifikatorlari), inglizche UI
atamalari — ingliz tilida. Telegram UI yorliqlari ilovada koʻringanicha (ayni paytda English) +
rasmiy inglizche nom.

> Eslatma: `CHANGELOG.md` ataylab oʻgirilmadi — unda oldingi mojibake hodisalarining tarixiy
> misollari bor va ular asl holida qolishi kerak.

## Terminlar lugʻati
Birinchi uchrashuvda: *Oʻzbekche atama (English Original)*.

| Oʻzbek | English | Izoh | Manba |
|---|---|---|---|
| ikki bosqichli tasdiqlash | Two-Step Verification (2SV) | Bulutli parol | TG/privacy |
| faol seanslar | Active Sessions | Kiritilgan qurilmalar | TG/faq |
| maxfiylik | Privacy | | |
| yashirin chat | Secret Chat (E2E) | Uchdan-uchgacha shifrlash | CORE/api/end-to-end |
| kirish kodi | Login Code | Hech qachon oʻqilmaydi (H1) | |
