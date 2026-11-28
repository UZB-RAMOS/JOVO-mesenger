# M28 — test (12 savol)

1. Olingan sovgʻa bilan qanday **uch** yoʻl bor?
2. Sovgʻani Starsga aylantirsa nima boʻladi va qancha Stars olinadi?
3. Qaysi sovgʻalarni Starsga **umuman** aylantirib boʻlmaydi?
4. `hide_name` flagi sovgʻani **anonim** qiladimi?
5. Sovgʻa sotib olishga toʻsqinlik qiladigan toʻrt holat qaysi?
6. Kolleksiya sovgʻasiga koʻtarilganda atributlar qanday tanlanadi?
7. Crafting uchun nechta sovgʻa birlashtiriladi va natija kafolatlanganmi?
8. Sotuvda (resale) egasiga qancha tushadi?
9. Nega yangi kolleksiya sovgʻasini **darhol** sotib yoki chiqarib boʻlmaydi?
10. «Hosted» sovgʻa nima — egalik kimda qoladi?
11. Ijodkor mukofotlarini yechish uchun qancha kutiladi?
12. ToS ga koʻra kanalda koʻrsatilgan balans **sizning pulingizmi**?

---

## Javoblar kaliti

1. **Profilda qoldirish** (mahkamlash, toʻplamga qoʻshish) · **Starsga aylantirish**
   (sovgʻa yoʻq qilinadi) · **kolleksiya sovgʻasiga koʻtarish**.
   [M28-001, M28-004, M28-006 · SRC-079]
2. Sovgʻa **butunlay yoʻq qilinadi** (permanently destroy) va balansga
   `convert_stars` qoʻshiladi — bu har doim **sotib olish narxidan kam**. Shuningdek
   bu amal **Star rating** ni **tushiradi**. [M28-004 · SRC-079, SRC-071]
3. **Auksionda** olingan sovgʻalar. Shuningdek vaqt oynasi
   (`stargifts_convert_period_max`) **oʻtgan** yoki `convert_stars` **nol** boʻlsa
   ham aylantirilmaydi. [M28-004 · LIM-091]
4. **Yoʻq.** Ismingiz **profilda** yashiriladi, lekin **qabul qiluvchi** sovgʻani kim
   yuborganini **koʻradi**. [M28-003 · SRC-079]
5. `sold_out` (tugagan) · `limited_per_user` + `per_user_remains <= 0` (sizning
   chegarangiz tugagan) · `locked_until_date` (vaqt kelmagan) · `require_premium`
   (**Premium** kerak). Beshinchisi: `auction` flagi boʻlsa, oddiy yoʻl bilan
   olinmaydi. [M28-003 · SRC-079]
6. **Tasodifiy** (chosen randomly). Oldindan **koʻrish** (preview) mumkin, lekin
   tanlab olish **mumkin emas**; atribut turlari — model, naqsh, fon.
   [M28-006 · SRC-079]
7. **1 dan 4 tagacha** bir xil turdagi kolleksiya sovgʻasi. Natija
   **kafolatlanmagan**: har bir sovgʻaning `craft_chance_permille` ulushi
   **yigʻiladi** va muvaffaqiyat **ehtimollik** bilan hal boʻladi.
   [M28-008 · LIM-088]
8. Narx × `*_resale_commission_permille` / **1000**. Stars va TON uchun **alohida**
   komissiya parametrlari bor. [M28-009 · LIM-096, LIM-097]
9. **Vaqt eshiklari** (date gates) sababli: `can_resell_at` (sotish),
   `can_craft_at` (crafting), `can_export_at` (TON ga chiqarish). Har biri aniq
   **sanadan** boshlab ruxsat beradi. [M28-008, M28-009, M28-013 · SRC-079]
10. TON blokcheynidagi sovgʻa **egalikni oʻtkazmasdan** Telegram profiliga
    bogʻlanadi: `host_id` — koʻrsatuvchi profil, `owner_address` — **haqiqiy ega**
    (TON hamyoni). Oʻtkazish, sotish va chiqarish **egada** qoladi.
    [M28-014 · SRC-079]
11. **Gram** mukofotlari — **2 kun**, **Star** mukofotlari — **21 kun**.
    [M28-017 · LIM-089, LIM-090]
12. **Yoʻq.** ToS ga koʻra u **sizga tegishli pul emas** va Telegram uni sizning
    nomingizdan **saqlamaydi**; koʻrsatilgan miqdor **indikativ**, Telegram esa
    **moliya tashkiloti yoki saqlovchi emas**. Yechilmagan mukofotlarga **tugash
    sanasi** qoʻyilishi mumkin. [M28-018 · SRC-081]
