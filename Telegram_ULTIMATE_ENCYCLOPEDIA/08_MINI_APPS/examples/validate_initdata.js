// Mini App initData validatsiyasi — SERVER tomonida (Node.js 18+, bogʻliqliksiz).
// Hujjatlangan algoritm (core.telegram.org/bots/webapps). Token faqat env'dan.
// DIQQAT: initDataUnsafe'ga ishonmang; faqat shu tekshiruvdan oʻtgan maʼlumotга ishoning.
import crypto from "node:crypto";

/**
 * @param {string} initData  window.Telegram.WebApp.initData (xom satr)
 * @param {string} botToken  @BotFather tokeni (env'dan)
 * @param {number} maxAgeSec  auth_date yangiligi (default 24 soat)
 */
export function validateInitData(initData, botToken, maxAgeSec = 86400) {
  const params = new URLSearchParams(initData);
  const hash = params.get("hash");
  if (!hash) return { ok: false, reason: "no hash" };
  params.delete("hash"); // hash data-check-string'ga kirmaydi

  const dataCheckString = [...params.entries()]
    .map(([k, v]) => `${k}=${v}`)
    .sort()                // alfavit boʻyicha
    .join("\n");

  // secret_key = HMAC_SHA256(bot_token, key="WebAppData")
  const secret = crypto.createHmac("sha256", "WebAppData").update(botToken).digest();
  const computed = crypto.createHmac("sha256", secret).update(dataCheckString).digest("hex");

  // Taymingga chidamli solishtirish
  const a = Buffer.from(computed, "hex");
  const b = Buffer.from(hash, "hex");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { ok: false, reason: "bad hash" };
  }

  const authDate = Number(params.get("auth_date") || 0);
  if (maxAgeSec && authDate && Date.now() / 1000 - authDate > maxAgeSec) {
    return { ok: false, reason: "expired" };
  }
  const userRaw = params.get("user");
  return { ok: true, user: userRaw ? JSON.parse(userRaw) : null, authDate };
}
