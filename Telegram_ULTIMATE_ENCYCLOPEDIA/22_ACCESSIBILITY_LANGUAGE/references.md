# M22 — Rasmiy manbalar (References)

> Tier A + E1 havolalari. `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-056 | https://core.telegram.org/api/transcribe | Transkripsiya oqimi (`pending`, yangilanishlar, baholash) va **Premiumsiz haftalik kvota** hamda davomiylik chegarasi | Oʻqildi 2026-11-26 (HTTP 200, «Voice message transcription») |
| SRC-011 | https://telegram.org/faq_premium | Premium roʻyxatida **Voice-to-Text Conversion** va **Voice-to-Text for Video Messages**; boost darajalarida **Unlimited Voice-to-Text** | Avval M10 da oʻqilgan; 2026-11-26 da shu bandlar boʻyicha qayta tekshirildi |
| SRC-057 | https://core.telegram.org/api/translation | Xabarlarni tarjima qilish, **real vaqt tarjimasi Premium uchun**, uslub belgilari, kanallar uchun avtotarjima | Oʻqildi 2026-11-26 (HTTP 200, «Message translation»). Uy moduli — **M33** |
| **E1** | — (ilova) | Interfeys masshtabi va shrift oilasi (M16-008), 59 ta qisqartma (M19-006) | Telegram Desktop 7.4.6 x64, 2026-11-26 |

**Tekshirilgan, lekin alohida sahifa emas:** `telegram.org/accessibility` — umumiy
sahifaga yoʻnaltiradi (sarlavha «Telegram Messenger»). Shuning uchun qulaylik boʻyicha
**rasmiy markazlashgan hujjat yoʻq** deb qayd etildi (M22-001).

## Tasdiqlangan (E2)
Transkripsiya oqimi: soʻrov, `pending` holati, yangilanishlar bilan toʻldirilishi, bir xil
`transcription_id`, natijani **baholash** · Premiumsiz foydalanuvchilar uchun **haftalik
son** va **maksimal davomiylik** chegarasi hamda qolgan urinishlar/tiklanish sanasi ·
Premium roʻyxatida Voice-to-Text va video xabarlar uchun varianti · boost darajalarida
cheksiz transkripsiya · tarjimada Premium sharti va kanallar uchun avtotarjima.

## Tasdiqlangan (E1, boshqa modullardan)
Desktopda alohida «font size» sozlamasi **yoʻq**; `Default interface scale` va
`Font family` bor (M16-008) · 59 ta klaviatura qisqartmasi (M19-006).

## Tekshirilishi kerak (NOT VERIFIED)
- **Ekran oʻquvchilar** (TalkBack, VoiceOver, Narrator/NVDA) bilan ishlash darajasi → **M40**.
- **Tab bilan fokus navigatsiyasi** va fokus koʻrsatkichi → **M40**.
- **Avtomatik subtitrlar** bor-yoʻqligi → M37/M40.
- **Matnni ovozga aylantirish (TTS)** Telegram ichida bormi → M40.
- Mobil ilovalarda **matn oʻlchami** alohida sozlanadimi → M40.
- Transkripsiya kvotasining **aniq sonlari** (LIM-054, LIM-055 — server sozlamasi).
- Video xabarlar transkripsiyasining tafsilotlari.

Hammasi `REPORTS/missing_features.md` da qayd etilgan.
