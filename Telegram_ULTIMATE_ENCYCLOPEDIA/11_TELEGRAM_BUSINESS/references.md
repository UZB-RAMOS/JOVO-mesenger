# M11 — Rasmiy manbalar (References)

> Tier A. `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-019 | https://core.telegram.org/api/business | Ish vaqti, manzil, tez javoblar, salomlashuv/yoʻqlik xabarlari, tanishtiruv, biznes havolalari, ulangan botlar, reklama tugmasi, funksiyalar roʻyxati | Oʻqildi 2026-11-25 (HTTP 200, «Telegram Business»). Protokol darajasidagi hujjat — funksiya mavjudligini tasdiqlaydi, menyu yoʻllarini emas. |
| SRC-021 | https://telegram.org/tos/business | Obuna shartlari: takroriy toʻlov, bekor qilish, soliq va komissiya, Apple ID / Google Play orqali boshqarish | Oʻqildi 2026-11-25 (HTTP 200, «Terms of Service for Telegram Business»). |
| SRC-009 | https://core.telegram.org/bots/features | Bot tomoni (business bots) — ruxsatlar va ish oqimi | Oʻqildi 2026-11-25. Business bot tafsilotlari **M42** da ochiladi. |

## Tasdiqlangan (E2)
Biznes akkaunt tushunchasi va 11 ta funksiya identifikatori · ish vaqti 28 oraliq (LIM-015) ·
`open_now` ni server toʻldiradi · manzil 96 belgi, majburiy matn + ixtiyoriy nuqta (LIM-016) ·
xarita nuqtasi yaqin atrofdagilarga koʻrsatiladi · `BUSINESS_ADDRESS_ACTIVE` xatosi ·
tez javoblar faqat shaxsiy chatlarda · yorliq va xabar chegaralari serverdan (LIM-017, LIM-018) ·
salomlashuv xabari birinchi yozganlarga · yoʻqlik xabari oflayn/ish vaqtidan tashqari ·
tanishtiruv oʻchirilsa tasodifiy standart koʻrsatiladi · biznes havolasi matni serverda saqlanadi
va koʻrishlar hisoblagichi bor · ulangan botlar Premiumsiz ham mavjud · reklamani qayta yoqish tugmasi ·
obunaning takroriy toʻlov tabiati (SRC-021).

## Tekshirilishi kerak (NOT VERIFIED)
- **Business = Premium mi yoki alohida obunami** — SRC-019 va SRC-021 ziddiyati (M11-014, VR-014).
- Har bir platformada **aniq menyu yoʻli** — E1 kerak (computer-use ruxsati berilmadi).
- Tez javoblar va xabarlar **aniq soni** (`quick_replies_limit`, `quick_reply_messages_limit`).
- Biznes tanishtiruvi sarlavha/tavsif **uzunlik chegaralari** (konstruktor sahifasida).
- Ulangan bot **ruxsat turlari** → M42.
- Narx va mintaqaviy mavjudlik — rasmiy sahifadan verbatim olinishi kerak.

Hammasi `REPORTS/missing_features.md` da qayd etilgan.
