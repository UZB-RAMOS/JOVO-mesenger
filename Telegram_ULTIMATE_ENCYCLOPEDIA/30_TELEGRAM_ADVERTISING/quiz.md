# M30 — test (12 savol)

1. Homiylik xabari **qaysi** joylarda koʻrsatiladi?
2. Mijoz homiylik xabarlari natijasini qancha vaqt keshlaydi?
3. Kanal reklamasi roʻyxatning **qayerida** turadi?
4. Reklama havolasini ochishdan oldin tasdiq soʻraladimi? Istisno bormi?
5. Video reklamalarda video **pauza** qilinsa, taymerlar nima boʻladi?
6. Reklama **koʻrilgan** deb qachon hisoblanadi?
7. Reklamalarni butunlay yashirish uchun nima kerak?
8. Reklama matni uzunligi qancha va matn ichida nechta havolaga ruxsat?
9. Kanal egasi ad daromadining qancha ulushini oladi — va bu **kafolatmi**?
10. Stars reklama uchun ishlatilganda bitta Star qancha turadi?
11. Kontent uchun olingan Stars qancha vaqt amal qiladi?
12. Uchinchi tomon ilovalari uchun qanday majburiyat bor va qachondan?

---

## Javoblar kaliti

1. **Kanalda** (postlardan pastda), **bot chatida** (chat ustida, amal paneli
   koʻrinishida), **toʻliq ekranli videoda** va **global qidiruv** natijalarida.
   Shaxsiy chat va guruhlarda hujjat reklamani tavsiflamaydi.
   [M30-001, M30-004, M30-005 · SRC-088]
2. **5 daqiqa** — `messages.getSponsoredMessages` natijasi shu muddatga
   keshlanishi shart. [M30-001 · LIM-105]
3. **Barcha postlardan pastda**, foydalanuvchi **oxirgi xabardan ham pastga**
   aylantirgandan keyin. [M30-001 · SRC-088]
4. **Ha**, tasdiq soʻroqi **shart**. **Istisno:** host Telegramning oʻz
   domenlariga mos kelsa (`t.me`, `telegram.org`, `telegra.ph`, `graph.org`,
   `fragment.com`, `telesco.pe` va boshqalar) — bunda tasdiq soʻralmaydi va deep
   link ilova ichida ochiladi. [M30-003 · SRC-088]
5. **Barcha taymerlar ham pauza qiladi.** Boshqa videoga oʻtish esa **yangi soʻrov
   yubormaydi** — reklama **pleyerga** bogʻlangan, videoga emas. [M30-004 · SRC-088]
6. Reklamaning **butun matni** ekranda koʻringanda (kanal reklamalarida **tugma
   hisobga olinmaydi**) — shunda `viewSponsoredMessage` chaqiriladi.
   [M30-006 · SRC-088]
7. **Telegram Premium.** Foydalanuvchi yashirishni soʻrasa va Premium boʻlmasa,
   server **`PREMIUM_ACCOUNT_REQUIRED`** xatosini qaytaradi. Shikoyat qilish esa
   hammaga ochiq (`can_report` flagi boʻlsa). [M30-007 · SRC-088]
8. Matn **160 belgi** (boʻshliqlar bilan); matn ichida **koʻpi bilan bitta**
   ixtiyoriy havola va u URL maydonidagi manzil bilan **bir xil** boʻlishi shart.
   URL qisqartirgich va IP manzil **taqiqlangan**. [M30-008 · LIM-103, LIM-104]
9. **50%**. Lekin bu **kafolat emas:** ToS ga koʻra ulush **haqiqiy koʻrishlar** va
   **mos kanallar** uchun; **istalgan vaqtda ogohlantirmasdan oʻzgarishi** mumkin;
   va bu **xizmat uchun toʻlov emas** — Telegramning **ixtiyoriy ragʻbati**, u
   **toʻxtatilishi** mumkin. [M30-009 · LIM-106, SRC-081]
10. **0.02 USD** reklama krediti; bu qiymat aksiyalar yoki bozor sharoitlariga
    qarab **oʻzgarishi** mumkin. [M30-013 · LIM-107]
11. **3 yil** (olingan sanadan). Shu muddatda ishlatilmasa, ular **yoʻqolgan**
    hisoblanadi va balansdan yechiladi. [M30-014 · LIM-108]
12. Kanal kontentini koʻrsatadigan uchinchi tomon ilovalari **2022-yil
    1-yanvardan** rasmiy homiylik xabarlarini **koʻrsatishi shart**, aks holda
    **uzib qoʻyiladi**. API **bepul** qoladi; oʻz monetizatsiyasi **oshkor
    qilinishi** shart. [M30-016 · LIM-110]
