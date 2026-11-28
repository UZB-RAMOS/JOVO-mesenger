# M20 — amaliy mashqlar

**Qoida (H1, H14):** men brauzerda Telegramga **kirmadim** va kirmayman. Quyidagi mashqlarda
kirish **siz** tomonidan bajariladi — bu yangi seans yaratadi (T2). QR kodni hech kimga
koʻrsatmang va skrinshotga olmang.

---

## Boshlangʻich — «Ikkala mijozni solishtirish (kirmasdan)»

**Maqsad:** A va K farqini kirish talab qilmasdan koʻrish.

1. Brauzerda `web.telegram.org/a` ni oching va **kirmasdan** kirish ekranining koʻrinishini
   kuzating (QR kodni **suratga olmang**).
2. Endi `web.telegram.org/k` ni oching va solishtiring.
3. Ikkala ekranning **farqlarini** yozing: tugmalar, matn, QR kodning joyi.
4. Har ikkisining repozitoriyasini oching va **litsenziyasini** tekshiring (ikkalasi GPL v3).
5. Xulosa yozing: qaysi biri sizga qulayroq koʻrinadi?

**Kutilgan natija:** ikkita mijozning farqli ekani amalda koʻrinadi.

**Qanday tekshiriladi:** manzil qatoridagi `/a` yoki `/k` — ayni shu farq.

**Ogohlantirish:** bu mashqda **kirish shart emas**. Ekranni koʻrish yetarli.

---

## Oʻrta — «Umumiy kompyuter uchun xavfsiz tartib»

**Maqsad:** veb seansini xavfsiz boshlash va **toʻgʻri** yakunlash.
**Shart:** oʻzingizning kompyuteringizda mashq qiling, keyin bu tartibni begona
kompyuterda qoʻllang.

1. Brauzerning **maxfiy (incognito)** oynasini oching.
2. Telegram Webga kiring (telefon + kod yoki QR — QR ni faqat **oʻz** telefoningizdan
   skanerlang).
3. Bir necha xabar oʻqing, soʻng **ilovadan chiqing** (yorliqni yopish emas!).
4. Telefoningizdan `Settings › Privacy and Security › Active sessions` ni oching va veb
   seansi **yoʻqolganini** tekshiring.
5. Agar seans qolgan boʻlsa — uni oʻsha yerdan tugating (M02).

**Kutilgan natija:** (4) seanslar roʻyxatida brauzer seansi boʻlmaydi; (5) qolgan boʻlsa,
tugatilgandan keyin brauzerdagi Telegram darhol chiqib ketadi (`SESSION_REVOKE`, M17-015).

**Qanday tekshiriladi:** seanslar roʻyxatidagi qurilmalar sonini oldin va keyin sanang.

**Maxfiylik:** seanslar roʻyxatida brauzer nomi va joylashuv koʻrinadi — skrinshot olmang.

---

## Ilgʻor — «Veb-mijozni oʻzingizda ishga tushirish» (ixtiyoriy, texnik)

**Maqsad:** ochiq kodli mijozni lokal muhitda qurish va API shartlarini tushunish.

1. `Ajaxy/telegram-tt` yoki `morethanwords/tweb` repozitoriyasini klonlang.
2. README dagi qadamlarni oʻqing: Web A uchun `npm`, Web K uchun `pnpm` (yoki Docker).
3. Web A uchun `my.telegram.org` dan **`API ID` va `API hash`** oling.
4. **Muhim:** bu qiymatlarni `.env` fayliga yozing va `.env` ni **hech qachon** git ga
   qoʻshmang. Ularni skrinshotga olmang, chatga tashlamang (H1).
5. Lokal serverni ishga tushiring va **kirmasdan** kirish ekranini koʻring.
6. API shartlarini oʻqing (**M21**) — oʻz mijozingizni tarqatish qoidalari bor.

**Kutilgan natija:** lokal muhitda rasmiy mijozning ishga tushishi va API hisobga olish
tartibini tushunish.

**Qanday tekshiriladi:** brauzerda lokal manzil (`localhost`) ochilsa va kirish ekrani
chiqsa — qurish muvaffaqiyatli.

**Qat’iy qoida:** `API hash` — parol darajasidagi sir. U sizning hisobingizga bogʻlangan;
boshqa odamga bersangiz, u sizning nomingizdan mijoz yarata oladi (M21, M45).
