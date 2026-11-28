# M07 — Test (Botlar)

> ≥8 savol + kalit. Dalil: CORE/bots [SRC-008] (verbatim) + /bots/features [SRC-009]. Imlo: prompt section 10 (oʻ/gʻ).

1. Bot akkaunti uchun telefon raqami kerakmi?
   a) ha · b) yoʻq
2. Botning onlayn/last seen holati bormi?
   a) yoʻq, "bot" yorligʻi bor · b) ha
3. Tokenga ega odam nima qila oladi?
   a) hichnima · b) botni **toʻliq boshqaradi**
4. Token qayerda saqlanadi?
   a) kodda · b) env (.env), xavfsiz joyda
5. Bot API nima?
   a) HTTPS interfeys · b) email xizmati
6. Buyruq maksimal necha belgi?
   a) 32 · b) 100 · c) cheksiz
7. Inline rejim qanday ishlaydi?
   a) `/start` · b) istalgan chatda `@username` + kalit soʻz
8. Inline klaviatura tugmasi bosilsa?
   a) chatga xabar yuboradi · b) xabar yubormaydi (callback_query)
9. Privacy mode default holatda guruhda bot nimani koʻradi?
   a) hamma xabarni · b) faqat tegishli xabarlarni
10. Botni kim yaratadi (bu loyihada)?
    a) assistent · b) foydalanuvchi (BotFather orqali)

## Javob kaliti
1‑b [E2|SRC-008] · 2‑a [E2|SRC-008] · 3‑b (verbatim) [E2|SRC-008] · 4‑b [E2|SRC-008] · 5‑a [E2|SRC-008] · 6‑a (32) [E2|SRC-009] (LIM-004) · 7‑b [E2|SRC-009] · 8‑b [E2|SRC-009] · 9‑b [E2|SRC-008] · 10‑b (H1/H14)

**Izoh (3):** verbatim: "Everyone who has your token will have full control over your bot."
