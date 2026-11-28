# M21 — Rasmiy manbalar (References)

> Tier A. `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-049 | https://core.telegram.org/ | Uchta API ning taqsimoti, Bot API ning oraliq serveri, TDLib va Gateway tavsifi, Widgetlar | Oʻqildi 2026-11-26 (HTTP 200, «Telegram APIs») |
| SRC-050 | https://core.telegram.org/api/terms | API Terms of Service: maxfiylik, asosiy funksiyalarga aralashish taqiqi («ghost mode»), **AI uchun ma’lumot yigʻish taqiqi**, shaffoflik va brend qoidalari | Oʻqildi 2026-11-26 (HTTP 200, «Telegram API Terms of Service») |
| SRC-051 | https://core.telegram.org/api/obtaining_api_id | `api_id`/`api_hash` olish qadamlari; **nazorat, ban va kuzatuv** ogohlantirishlari | Oʻqildi 2026-11-26 (HTTP 200, «Creating your Telegram Application») |
| SRC-052 | https://core.telegram.org/api/errors | Xato kodi va turi, `errors.json` bazasi, lokal tekshiruv va lokalizatsiya talabi, `420 FLOOD` va `FLOOD_WAIT_%d` | Oʻqildi 2026-11-26 (HTTP 200, «Error handling») |
| SRC-053 | https://core.telegram.org/tdlib | TDLib afzalliklari: krossplatforma, koʻp tilli, 24 000+ bot, tartib kafolati, lokal shifrlash | Oʻqildi 2026-11-26 (HTTP 200, «Telegram Database Library») |
| SRC-054 | https://core.telegram.org/gateway | Gateway API: narx ($0,01), SMS bilan taqqoslash, bepul sinov muhiti | Oʻqildi 2026-11-26 (HTTP 200). **Marketing sahifasi** — narxlar oʻzgaruvchan |
| SRC-055 | https://telegram.org/tos/gateway | Gateway xizmatining shartlari | Tekshirildi 2026-11-26 (HTTP 200, «Terms of Service for Telegram Gateway»). Mazmuni **M27/M34** bilan birga ochiladi |

## Tasdiqlangan (E2)
Uchta API ning vazifasi va bepulligi · Bot API da oraliq server va HTTPS interfeysi, botga
telefon raqami kerak emasligi · TDLib ning krossplatformaligi, koʻp tilliligi, **24 000+
faol bot**, yangilanishlar tartibi kafolati va **foydalanuvchi kaliti bilan lokal shifrlash** ·
`api_id` olish qadamlari va `my.telegram.org` · **API kutubxonalarining nazorat ostida
ekani**, flood/spam/soxta sonlar uchun **abadiy ban**, rasmiy boʻlmagan mijozlar orqali
kirgan akkauntlarning **kuzatuvga olinishi** · ToS 1.3/1.4 (asosiy funksiyalarga aralashish
taqiqi, **«ghost mode»**), ToS 1.5 (**AI uchun ma’lumot yigʻish taqiqi**), ToS 2.1–2.4
(oʻz `api_id`, shaffoflik, nomda «Telegram» taqiqi, logotip taqiqi) · xato kodi va turi,
`errors.json`, lokalizatsiya talabi · `420 FLOOD` va `FLOOD_WAIT_%d` · Gateway narxi va
bepul sinov muhiti.

## Tekshirilishi kerak (NOT VERIFIED)
- Rasmiy **SDK lar** roʻyxati va sinov muhiti (test DC) tartibi → **M49**, **M42**.
- Joylashtirish (deployment) boʻyicha rasmiy tavsiyalar → **M42**.
- Gateway narxining joriy holati (marketing sahifasi — section 5.5 boʻyicha qayta tekshiriladi).
- `telegram.org/tos/gateway` ning toʻliq mazmuni (faqat sarlavha tasdiqlandi).
- Bot API ning **lokal serveri** (self-hosted Bot API) → **M42**, **M44**.

Hammasi `REPORTS/missing_features.md` da qayd etilgan.
