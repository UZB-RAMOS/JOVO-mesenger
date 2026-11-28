"""Mini App initData validatsiyasi — SERVER tomonida (Python 3.10+, standart kutubxona).
Hujjatlangan algoritm (core.telegram.org/bots/webapps). Token faqat env'dan.
DIQQAT: initDataUnsafe'ga ishonmang; faqat shu tekshiruvdan oʻtgan maʼlumotga ishoning."""
import hashlib
import hmac
import json
import time
from urllib.parse import parse_qsl


def validate_init_data(init_data: str, bot_token: str, max_age_sec: int = 86400):
    """Haqiqiy bo'lsa dict qaytaradi, aks holda None."""
    pairs = dict(parse_qsl(init_data, strict_parsing=True))
    received_hash = pairs.pop("hash", None)  # hash data-check-string'ga kirmaydi
    if not received_hash:
        return None

    data_check_string = "\n".join(f"{k}={v}" for k, v in sorted(pairs.items()))

    # secret_key = HMAC_SHA256(bot_token, key="WebAppData")
    secret_key = hmac.new(b"WebAppData", bot_token.encode(), hashlib.sha256).digest()
    computed = hmac.new(secret_key, data_check_string.encode(), hashlib.sha256).hexdigest()

    if not hmac.compare_digest(computed, received_hash):
        return None

    auth_date = int(pairs.get("auth_date", "0"))
    if max_age_sec and auth_date and time.time() - auth_date > max_age_sec:
        return None  # eski maʼlumot

    user = json.loads(pairs["user"]) if "user" in pairs else None
    return {"user": user, "auth_date": auth_date}
