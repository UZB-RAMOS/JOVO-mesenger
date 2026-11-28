# M21 — DEVELOPER PLATFORM

**Tekshirilgan:** rasmiy hujjatlar 2026-11-26
**Manbalar:** SRC-049 … SRC-055 · **Kartalar:** `features.md` (M21-001 … M21-016)

Telegramda **uchta** ishlab chiqish yoʻli bor va ular bir-birini almashtirmaydi. Toʻgʻri
yoʻlni tanlash — bu modulning asosiy maqsadi. [E2|SRC-049]

---

## Boshlangʻich: qaysi API sizga kerak?

| Maqsadingiz | Toʻgʻri yoʻl | Nega |
|---|---|---|
| Xabarlarga javob beradigan dastur, avtomatlashtirish | **Bot API** | eng oson: MTProto ni bilish shart emas, oraliq server hammasini qiladi [E2\|SRC-049] |
| Oʻz messenjeringiz (mijoz) | **TDLib** | tarmoq, shifrlash va lokal saqlash tayyor [E2\|SRC-053] |
| Protokol darajasida toʻliq nazorat | **Telegram API (MTProto)** | eng koʻp mehnat va mas’uliyat [E2\|SRC-049] |
| SMS oʻrniga tasdiqlash kodlari | **Gateway API** | kod Telegram ichida yetkaziladi [E2\|SRC-054] |

**Qoida:** avtomatlashtirish kerak boʻlsa — **har doim Bot API**. Foydalanuvchi akkauntini
avtomatlashtirish (userbot) **tavsiya qilinmaydi** va buning rasmiy sababi bor (quyida).

## Oʻrta: `api_id` va xavfsizlik

1. **`api_id` va `api_hash`** `my.telegram.org` dagi «API development tools» boʻlimidan
   olinadi. [E2|SRC-051]
2. **`api_hash` — parol darajasidagi sir.** U sizning hisobingizga bogʻlangan: git ga
   qoʻshilmaydi, skrinshotga tushmaydi, chatga yozilmaydi. Faqat **muhit oʻzgaruvchisi**
   orqali ishlatiladi. [H1]
3. ToS 2.1: **har bir ilova oʻz `api_id` sini oladi** — birovnikini ishlatish taqiqlangan. [E2|SRC-050]
4. **Xatolarni toʻgʻri qayta ishlang:** har bir xatoda kod va tur boʻladi; toʻliq roʻyxat
   `/api/errors.json` da; foydalanuvchiga **lokalizatsiya qilingan** matn koʻrsatiladi. [E2|SRC-052]
5. **`FLOOD_WAIT_%d`** kelganda — aynan shuncha soniya kuting. `420 FLOOD` esa urinishlar
   soni oshib ketganini bildiradi. [E2|SRC-052]

## Ilgʻor: qoidalar — texnikadan muhimroq

Rasmiy **API Terms of Service** uch narsani aniq taqiqlaydi: [E2|SRC-050]

1. **Asosiy funksiyalarga aralashish.** Jumladan: foydalanuvchi **bilmasdan** uning nomidan
   amal bajarish, oʻz-oʻzini yoʻq qiluvchi kontentni saqlab qolish, «oxirgi faollik» ni
   buzish, **«ghost mode»** (oʻqilgan holatini yashirish), «yozmoqda» holatini toʻsish.
2. **AI uchun ma’lumot yigʻish.** Telegramdan olingan ma’lumot bilan sun’iy intellekt
   modellarini oʻqitish, sozlash yoki ishlab chiqish **taqiqlangan**.
3. **Brend va chalkashlik.** Ilova nomida «Telegram» boʻlmasligi kerak (faqat «Unofficial»
   bilan birga mumkin), rasmiy logotip ishlatilmaydi, va foydalanuvchi ilovangiz Telegram
   API dan foydalanishini **koʻrinarli** joyda bilishi shart.

Va eng muhimi — **oqibatlar**: [E2|SRC-051]
- barcha API mijoz kutubxonalari **nazorat ostida**;
- flood, spam yoki soxta obunachi/koʻrish sonlari uchun — **abadiy ban**;
- **rasmiy boʻlmagan mijoz orqali kirgan har qanday akkaunt avtomatik kuzatuvga olinadi**.

Shuning uchun bu ensiklopediya userbot yozishni oʻrgatmaydi (M21-016, H6).

---

## Gateway API haqida qisqacha

SMS oʻrniga Telegram orqali tasdiqlash kodlari; rasmiy sahifaga koʻra yetkazilgan kod
**$0,01** turadi va SMS **50 barobargacha** qimmat boʻlishi mumkin; **bepul sinov muhiti**
bor. [E2|SRC-054·LIM-051·LIM-052] Narxlar marketing sahifasidan — ular oʻzgarishi mumkin,
shuning uchun har safar qayta tekshiriladi (section 5.5). Toʻlov bilan bogʻliq hech bir
amalni men bajarmayman (H13).

## Keng tarqalgan xatolar va professional maslahatlar

- **Xato:** userbot yozib «qoʻlda qilgandan tez» deb oʻylash — bu kuzatuv va ban xavfi
  (M21-006).
- **Xato:** birovning `api_id` sini ishlatish — ToS 2.1 ni buzadi (M21-009).
- **Xato:** `api_hash` ni repozitoriyaga tushirib yuborish. Uni **muhit oʻzgaruvchisiga**
  chiqaring va `.env` ni `.gitignore` ga qoʻshing.
- **Xato:** `FLOOD_WAIT` ni e’tiborsiz qoldirib qayta urinish — bu holat yomonlashadi.
- **Xato:** ilovani «Telegram Pro» deb nomlash — brend qoidasini buzadi (M21-009).
- **Maslahat:** mijoz qurmoqchi boʻlsangiz **TDLib** dan boshlang: shifrlash va lokal
  saqlash tayyor, lokal ma’lumot esa sizning kalitingiz bilan shifrlanadi (M21-004).
- **Maslahat:** har bir xato turini `/api/errors.json` dan tekshirib, foydalanuvchiga
  tushunarli matn koʻrsating (M21-010).

## Bogʻliq modullar

- Bot asoslari → **M07** · Ilgʻor bot muhandisligi → **M42** · Mini Apps → **M08**, **M43**
- MTProto va protokol → **M41** · Tarmoq va DC lar → **M18**, **M44**
- Toʻlovlar va Stars → **M27** · Passport → **M35** · Statistika → **M46**
- Autentifikatsiya va Login Widget → **M34** · Ochiq kod va mijozlar → **M48**
- Sinov va diagnostika → **M49** · Limitlar → **M25** · Xavfsizlik → **M45**
