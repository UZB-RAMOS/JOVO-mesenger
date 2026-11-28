# M20 — Rasmiy manbalar (References)

> Tier A + E3. `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-045 | https://web.telegram.org/a/ | Telegram Web A ning rasmiy manzili | Tekshirildi 2026-11-26 (HTTP 200). `telegram.org/dl/weba` shu manzilga olib boradi. **Kirilmadi** |
| SRC-046 | https://web.telegram.org/k/ | Telegram Web K ning rasmiy manzili | Tekshirildi 2026-11-26 (HTTP 200, «Telegram Web»). `telegram.org/dl/webk` shu manzilga olib boradi. **Kirilmadi** |
| SRC-047 | https://github.com/Ajaxy/telegram-tt | Web A: tanlov tarixi, Teact, GramJS, WebAssembly/PWA, qurish qadamlari, `API ID`/`API hash` sharti, bogʻliqliklar | Oʻqildi 2026-11-26 (HTTP 200; README raw orqali). Dalil darajasi **E3** |
| SRC-048 | https://github.com/morethanwords/tweb | Web K: Webogram merosi, `pnpm` va Docker bilan qurish, bogʻliqliklar | Oʻqildi 2026-11-26 (HTTP 200; README raw orqali). Dalil darajasi **E3** |
| SRC-038 | https://core.telegram.org/api/push-updates | Veb push shifrlash (P-256 ECDH) va `SESSION_REVOKE` | M17 da qayd etilgan |

## Tasdiqlangan (E2 / E3)
Ikkita rasmiy veb-mijozning mavjudligi va manzillari · `dl/weba` hamda `dl/webk`
havolalarining ishlashi · ikkalasining **GPL v3** litsenziyasi · Web A ning tanlovda
birinchi oʻrin olgani va rasmiy mijozga aylangani · Teact freymvorki va GramJS ning maxsus
versiyasi · WebSockets, Web Workers, **WebAssembly**, koʻp bosqichli keshlash va **PWA**,
ovoz yozish, media oqimi · Web K ning **Webogram** asosida ekani · `pnpm`/Docker bilan
qurish · Web A uchun `my.telegram.org` dan **`API ID` va `API hash`** talab qilinishi ·
veb push uchun P-256 ECDH va `SESSION_REVOKE` (SRC-038).

## Nima uchun E1 yoʻq
Telegram Webga kirish **yangi seans yaratadi** (T2) va Stage-0 da «standart: faqat hujjat»
deb kelishilgan (section 6.4). Kirish sahifasida **QR kod** boʻladi — u kirish kaliti,
shuning uchun skrinshotga olinmaydi (H1, section 9.4). Shu sababli bu modulda ekran
tasviri ham yoʻq.

## Tekshirilishi kerak (NOT VERIFIED)
- Kirish ekranining qadamlari va chiqish tugmasining joyi (A va K da alohida).
- **Brauzer bildirishnomalari** sozlanishi.
- **Koʻp akkaunt**, chatlarni boshqarish va media imkoniyatlari interfeysi.
- **Brauzer mosligi** rasmiy roʻyxati (topilmadi).
- **Veb cheklovlari** rasmiy roʻyxati (topilmadi) — har bir modulning Web ustuni alohida
  tekshiriladi.

Hammasi `REPORTS/missing_features.md` da qayd etilgan.
