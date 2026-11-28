# M18 — amaliy mashqlar

**Qoida (H6, H14):** bu moduldagi mashqlar **kuzatish** va **diagnostika** uchun. Hech bir
mashq bloklashni chetlab oʻtishga, noma’lum proksi qoʻshishga yoki tashkilot nazoratini
aylanib oʻtishga qaratilmagan. Men proksi qoʻshmayman va proksi havolasini ochmayman.

---

## Boshlangʻich — «Ulanish sozlamalarini bilib olish»

**Maqsad:** ulanish holatini topish va oʻzgartirmasdan tushunish.

1. `Settings › Advanced` ni oching va **Connection type** qatorining oʻng tomonidagi joriy
   holatni oʻqing.
2. Qatorni bosing — **Proxy settings** oynasi ochiladi.
3. Toʻrtta tanlovni (IPv6, proksisiz, tizim proksisi, oʻz proksingiz) va pastdagi izohni
   oʻqing.
4. **Hech narsani oʻzgartirmasdan** `Close` bosing.
5. Saqlangan proksilar roʻyxati boʻshmi yoki toʻlami — yozib qoʻying (faqat **soni**,
   manzillarini emas).

**Kutilgan natija:** ulanish turini va proksi holatini bilib olasiz; hech narsa oʻzgarmaydi.

**Qanday tekshiriladi:** `Connection type` qatoridagi yozuv oʻzgarmagan boʻlishi kerak.

**Nega manzillar yozilmaydi?** Proksi manzili, `secret` va parol — maxfiy ma’lumot (H1).

---

## Oʻrta — «Tarmoq muammosi qayerda?»

**Maqsad:** muammoni ilova, tarmoq yoki server orasida ajratish.

1. Telegram «Connecting…» holatida qotganda, avval **brauzerda** istalgan saytni oching —
   internet ishlayaptimi?
2. Telefoningizdagi **mobil internetni** kompyuterga ulab koʻring (boshqa tarmoq).
3. Ikkala holatda ham ishlamasa — `Connection type` da proksi **yoqilgan** emasligini
   tekshiring.
4. Faqat **fayllar** yuklanmayotgan boʻlsa, buni alohida belgilang: bu odatda boshqa
   muammo (fayl boshqa DC da — M18-008).
5. Natijani jadvalga yozing: tarmoq / ilova / fayl.

**Kutilgan natija:** muammo manbasi aniqlanadi: (1–2) tarmoq, (3) sozlama, (4) fayl-DC.

**Qanday tekshiriladi:** boshqa tarmoqda ishlasa — muammo tarmoqda, Telegramda emas.

---

## Ilgʻor — «DC va transport nima qilayotganini tushunish»

**Maqsad:** hujjatdagi texnik faktlarni amaliy kuzatishga bogʻlash. **Hech qanday sozlama
oʻzgartirilmaydi.**

1. `api/datacenter` hujjatini oʻqing va quyidagilarni oʻz soʻzingiz bilan yozing:
   nega birinchi ulanish **tasodifiy** manzilga boradi, va `PHONE_MIGRATE_X` bilan
   `NETWORK_MIGRATE_X` farqi nimada (M18-007).
2. Telegramga **kirish** jarayonini kuzating (yangi qurilmada yoki test akkauntda): kirish
   bosqichida qisqa uzilish boʻlsa, bu migratsiya boʻlishi mumkin — hujjatga koʻra
   yoʻnaltirishlarning **95% i** shu bosqichda.
3. Katta faylni yuklab oling va yuklash tezligini kuzating; CDN haqidagi savol-javobni
   (M18-010) oʻqing — CDN faqat **shifrlangan** ma’lumot oladi.
4. `mtproto/mtproto-transports` dagi toʻrt transportni solishtiring va qaysi biri eng kam
   qoʻshimcha bayt talab qilishini yozing (M18-005).
5. **Xulosa yozing:** nega Telegram IP manzillarini qoʻlda roʻyxatga olish ishonchsiz
   (M18-006).

**Kutilgan natija:** beshta yozma javob — bu modulni haqiqatan tushunganingizni koʻrsatadi.

**Qanday tekshiriladi:** javoblaringizni `features.md` dagi tegishli kartalar bilan
solishtiring.

**Eslatma (H6):** agar mintaqangizda Telegram bloklangan boʻlsa, bu qoʻllanma yechim
bermaydi. Rasmiy yoʻl — Telegramning oʻz hujjatlari va rasmiy e’lonlari.
