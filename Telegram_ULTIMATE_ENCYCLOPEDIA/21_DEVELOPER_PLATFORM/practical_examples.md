# M21 — amaliy mashqlar

**Qoida (H1, H6, H14):** bu mashqlarda **`api_hash` yoki bot tokeni koʻrsatilmaydi** va
**userbot yozilmaydi**. Men `my.telegram.org` ga kirmayman va sizning kalitlaringizni
soʻramayman. Kod namunalari sirlarni faqat **muhit oʻzgaruvchisidan** oladi.

---

## Boshlangʻich — «Qaysi API kerakligini hal qilish»

**Maqsad:** loyihangiz uchun toʻgʻri yoʻlni tanlash va buni asoslash.

1. Oʻzingizning (yoki xayoliy) loyihangizni bir jumlada yozing. Masalan: «guruhga
   kelgan savollarga avtomatik javob beradigan yordamchi».
2. `features.md` dagi M21-001 jadvalidan foydalanib, toʻgʻri API ni tanlang.
3. Tanlovingizni **uch sabab** bilan asoslang (masalan: telefon raqami kerak emas,
   MTProto bilish shart emas, Payments API bor).
4. Agar «foydalanuvchi akkaunti kerak» degan xulosaga kelsangiz — **toʻxtang** va
   M21-006 ni qayta oʻqing: nega bu yoʻl xavfli?

**Kutilgan natija:** yozma qaror va uch sabab.

**Qanday tekshiriladi:** savolga javob bering — «agar ertaga 10 000 foydalanuvchi
qoʻshilsa, bu yoʻl ishlaydimi?»

---

## Oʻrta — «Sirlarni toʻgʻri saqlash»

**Maqsad:** `api_hash` va tokenni xavfsiz saqlash odatini shakllantirish.
**Diqqat:** bu mashqda hech qanday haqiqiy kalit **chatga yoki hujjatga** yozilmaydi.

1. Loyiha papkangizda `.env.example` fayl yarating va unga **faqat placeholder** yozing:
   ```
   API_ID=<API_ID>
   API_HASH=<API_HASH>
   BOT_TOKEN=<BOT_TOKEN>
   ```
2. `.gitignore` ga `.env` ni qoʻshing va buni `git status` bilan tasdiqlang.
3. Kodda qiymatlarni **faqat** muhit oʻzgaruvchisidan oqizing (hech qachon toʻgʻridan-toʻgʻri
   matn sifatida emas).
4. Loglaringizni tekshiring: token yoki hash **hech qachon** logga chiqmasligi kerak.
5. Agar kalit tasodifan git ga tushgan boʻlsa: uni **bekor qiling** (bot uchun — BotFather
   orqali, bu T3 va faqat siz bajarasiz) va yangisini oling. Faylni oʻchirish **yetarli
   emas** — u tarixda qoladi.

**Kutilgan natija:** `.env` git da koʻrinmaydi; `.env.example` da faqat placeholderlar.

**Qanday tekshiriladi:** `git status` da `.env` boʻlmasligi va `git log -p` da kalit
chiqmasligi.

---

## Ilgʻor — «Xatolar va rate limitni toʻgʻri qayta ishlash»

**Maqsad:** `FLOOD_WAIT` va boshqa xatolarga chidamli kod yozish mantigʻini tushunish.

1. `/api/errors.json` ni oching va **beshta** xatoni tanlang (masalan `AUTH_KEY_UNREGISTERED`,
   `FLOOD_WAIT_%d`, slowmode xatosi).
2. Har biri uchun **uch savol**ga javob yozing: qachon chiqadi? foydalanuvchiga nima deb
   koʻrsatiladi? dastur nima qilishi kerak (kutish, qayta urinish, toʻxtash)?
3. `FLOOD_WAIT_%d` uchun **kutish mantigʻini** loyihalang: aynan koʻrsatilgan soniya kutish
   + keyingi urinishlarda ortib boruvchi kechikish.
4. `420 FLOOD` holatini alohida ajrating: bu — urinishlar soni oshib ketgani (M21-011).
5. **Lokalizatsiya:** har bir xato uchun oʻzbekcha matn yozing (hujjat buni talab qiladi).
6. Kodni **mock** bilan sinang — haqiqiy token bilan Telegram metodlariga murojaat
   qilmang (section 14.2).

**Kutilgan natija:** beshta xato uchun qayta ishlash jadvali va oʻzbekcha matnlar.

**Qanday tekshiriladi:** mock testda `FLOOD_WAIT_5` qaytganda dastur **5 soniya** kutishi
kerak, darhol qayta urinmasligi.

**Eslatma (H6):** bu mashqlarning hech birida foydalanuvchi akkaunti avtomatlashtirilmaydi.
Avtomatlashtirish kerak boʻlsa — Bot API (M07, M42).
