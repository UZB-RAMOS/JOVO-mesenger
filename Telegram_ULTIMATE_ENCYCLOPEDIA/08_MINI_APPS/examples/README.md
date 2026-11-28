# M08 — Kod misollari (Mini App initData validatsiyasi)

> Eng muhim xavfsizlik namunasi: Mini App’dan kelgan foydalanuvchi ma’lumotini **server tomonida** tekshirish. `initDataUnsafe` ishonchli emas — faqat `validate_*` dan oʻtgan ma’lumotga ishoning. Token faqat env (`BOT_TOKEN`), hech qachon frontendda.

## Fayllar
- `validate_initdata.js` — Node.js 18+ (standart `node:crypto`, bogʻliqliksiz).
- `validate_initdata.py` — Python 3.10+ (standart `hmac/hashlib`).

## Algoritm (hujjatlangan)
1. `initData` satridan `hash`ni ajrating (u tekshiruv satriga kirmaydi).
2. Qolgan `key=value` larni **alfavit boʻyicha** saralab, `\n` bilan birlashtiring → `data_check_string`.
3. `secret_key = HMAC_SHA256(bot_token, key="WebAppData")`.
4. `HMAC_SHA256(data_check_string, secret_key)` ni hex qilib, `hash` bilan **taymingga chidamli** solishtiring.
5. Qoʻshimcha: `auth_date` yangiligini tekshiring (eski ma’lumotdan himoya).

## Ishlatish (Node)
```js
import { validateInitData } from "./validate_initdata.js";
const res = validateInitData(req.body.initData, process.env.BOT_TOKEN);
if (!res.ok) return res.status(401).end();
// res.user ishonchli
```

## Ishlatish (Python)
```python
from validate_initdata import validate_init_data
data = validate_init_data(init_data, os.environ["BOT_TOKEN"])
if data is None:
    abort(401)
# data["user"] ishonchli
```

> Holat: 2026‑11‑25. Algoritm `core.telegram.org/bots/webapps` validatsiya boʻlimiga asoslangan (bu boʻlim xulosadan olingani uchun **verbatim bilan qayta tasdiqlang**). Replay himoyasi, sessiya, CSP → **M43**. UNTESTED: real Telegram’siz; standart kutubxona mantiqi.
