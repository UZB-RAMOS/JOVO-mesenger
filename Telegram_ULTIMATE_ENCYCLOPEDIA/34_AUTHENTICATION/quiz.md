# M34 — Nazorat savollari (quiz)

12 savol · javob kaliti va qisqa izoh oxirida.

---

**1.** Kirish kodini Telegram chatiga **forward** qilsangiz nima boʻladi?
a) hech narsa · b) **server kodni avtomatik bekor qiladi** ·
c) akkaunt bloklanadi · d) kod ikki marta ishlaydi

**2.** Kod yetkazishning nechta kanali hujjatlangan?
a) 3 · b) 5 · c) **10** · d) cheklanmagan

**3.** Kirish kodi necha raqamdan iborat?
a) faqat 5 · b) faqat 6 · c) **5 dan 7 gacha** · d) 4 dan 8 gacha

**4.** Tasdiqlanmagan yangi seans qancha vaqtdan keyin **oʻzi**
tasdiqlanadi (hujjatlangan standart)?
a) 24 soat · b) 48 soat · c) **7 kun** · d) oʻzi tasdiqlanmaydi

**5.** `future_auth_token` nima imkon beradi?
a) parolni tiklash · b) **chiqib ketgan qurilmadan kodsiz qayta kirish** ·
c) QR kod yasash · d) seansni uzaytirish

**6.** 2SV da parol serverga yuboriladimi?
a) ha, shifrlangan holda · b) **yoʻq — SRP 6a da `g_a` va `M1` yuboriladi** ·
c) faqat birinchi marta · d) hujjat aytmaydi

**7.** SRP da PBKDF2 necha iteratsiya ishlatadi?
a) 1 000 · b) 10 000 · c) **100 000** · d) 1 000 000

**8.** Passkey bilan kirganda 2SV paroli soʻraladimi?
a) yoʻq, passkey uni almashtiradi ·
b) **ha — «they will still have to enter it»** ·
c) faqat birinchi kirishda · d) hujjat aytmaydi

**9.** Passkey uchun RP ID qanday?
a) har ilova oʻzi tanlaydi · b) **majburan `telegram.org`** ·
c) `t.me` · d) belgilanmagan

**10.** QR login tokeni qancha yashaydi?
a) 10 soniya · b) **~30 soniya** · c) 5 daqiqa · d) muddatsiz

**11.** Eski (legacy) login vidjetida `hash` qanday tekshiriladi?
a) RSA imzo bilan · b) JWKS bilan ·
c) **HMAC-SHA-256, kalit `SHA256(bot_token)`** · d) oddiy solishtirish bilan

**12.** Gateway API da bitta tasdiqlash kodi qancha turadi?
a) bepul · b) **$0.01** · c) $0.10 · d) narx berilmagan

---

## Javob kaliti

| № | Javob | Izoh | Karta |
|---|---|---|---|
| 1 | **b** | «will automatically invalidate login codes if they are sent … by forwarding». **Lekin qoʻlda koʻchirilgan kod bekor boʻlmaydi** — shuning uchun qoida: hech qanday shaklda aytmaslik | M34-005 |
| 2 | **c** | `sentCodeTypeApp` dan `sentCodeTypeFirebaseSms` gacha; tanlovni **server** qiladi | M34-003 |
| 3 | **c** | «a sequence of 5 to 7 decimal digits»; xizmat akkaunti 777000 | M34-005 |
| 4 | **c** | `authorization_autoconfirm_period` standarti 604 800 soniya — «keyin koʻraman» xavfli odat | M34-010 |
| 5 | **b** | 20 tagacha token saqlanadi; 2SV **bu yoʻlni ham yopadi** | M34-008 |
| 6 | **b** | Protokol parolni yubormaydi. **Qayd:** sahifa «hech qachon yuborilmaydi» jumlasini oʻzi yozmaydi — bu xulosa | M34-015 |
| 7 | **c** | HMAC-SHA512 bilan 100 000 iteratsiya; tub son 2048-bit | M34-016 |
| 8 | **b** | Passkey 2SV ni **almashtirmaydi**; `SESSION_PASSWORD_NEEDED` qaytishi mumkin | M34-021 |
| 9 | **b** | Server boshqa RP ID bilan passkey yaratishni **taqiqlaydi** — fishingga chidamliligi shundan | M34-022 |
| 10 | **b** | «usually 30 seconds»; muddati tugasa QR **avtomatik** yangilanadi | M34-013 |
| 11 | **c** | Maydonlar **alifbo tartibida**, `\n` bilan ajratiladi. Yangi (OIDC) usul esa **JWKS + iss + aud + exp** — ikkisini aralashtirish tasdiqlashni buzadi | M34-026, M34-027 |
| 12 | **b** | «$0.01 per verification code», SMS dan «up to 50x cheaper»; oʻz raqamingizga **bepul** | M34-031 |

**Eslatma:** 4 va 9-savoldagi qiymatlar (`authorization_autoconfirm_period`,
`settings_display_passkeys`, `passkeys_account_passkeys_max`) —
`api/config` dagi **standart** qiymatlar, **jonli** emas (VR-046).
8-savolda `SESSION_PASSWORD_NEEDED` xatosi nazarda tutilgan.
