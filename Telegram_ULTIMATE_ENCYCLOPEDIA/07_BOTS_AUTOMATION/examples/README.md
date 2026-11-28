# M07 — Kod misollari (echo bot)

> §14.2 standarti: token faqat `.env`da; `.env.example` placeholder bilan; xatolik + rate‑limit (`retry_after`) ishlovi; mock test; deploy eslatmasi. Haqiqiy Telegram metodi real token bilan **chaqirilmaydi** (test‑muhit/mock).

## Fayllar
- `.env.example` → `.env` ga nusxalang, `BOT_TOKEN` ni @BotFather dan oling (hech kimga bermang).
- `grammy-echo.ts` — Node.js 18+ / `grammy@^1.30.0` (TypeScript).
- `aiogram_echo.py` — Python 3.10+ / `aiogram>=3.13,<4`.
- `test_echo.py` — mock test (pytest + pytest‑asyncio), real API chaqirmaydi.

## Ishga tushirish
```bash
# Node (grammY)
npm i grammy
# .env da BOT_TOKEN bölsin; keyin:
npx tsx grammy-echo.ts

# Python (aiogram)
pip install "aiogram>=3.13,<4" pytest pytest-asyncio
export BOT_TOKEN=...   # yoki .env
python aiogram_echo.py

# Test (real Telegram’siz)
pytest test_echo.py
```

## Deploy eslatmasi
- Long polling — bitta instans; oddiy. Koʻp yuk/scale uchun **webhook** (HTTPS, sekret token) → M42.
- Token env’da (secrets manager); konteyner/VPS/serverless. Tokenni image/logʻga yozmang.
- Holat: 2026‑11‑25. Versiyalar oʻzgarsa, rasmiy SDK hujjatini tekshiring.

> UNTESTED belgisi: bu misollar real Telegram’ga ulanmasdan mock bilan tekshirilgan; `tsc --noEmit` / `py_compile` tooling boʻlsa, QA bosqichida yuritiladi.
