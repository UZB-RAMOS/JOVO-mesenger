# M21 — test (10 savol)

1. Telegram ishlab chiquvchilarga qanday uch xil API ni taklif qiladi (+ toʻrtinchisi)?
2. Bot API ning asosiy texnik qulayligi nimada?
3. TDLib qanday vazifalarni oʻz zimmasiga oladi va lokal ma’lumot qanday himoyalanadi?
4. `api_id` va `api_hash` qayerdan olinadi va ular bilan qanday muomala qilinadi?
5. API ni suiiste’mol qilganda nima boʻladi?
6. Rasmiy boʻlmagan mijoz orqali kirgan akkauntlarga nima qilinadi?
7. API ToS «ghost mode» haqida nima deydi?
8. Telegram ma’lumotlaridan AI model oʻqitish mumkinmi?
9. Ilova nomi va logotipi boʻyicha qanday qoidalar bor?
10. `FLOOD_WAIT_%d` va `420 FLOOD` farqi nimada?

---

## Javoblar kaliti

1. **Bot API**, **Telegram API (MTProto)** va **TDLib**; qoʻshimcha ravishda **Gateway API**
   (SMS oʻrniga tasdiqlash kodlari). [M21-001]
2. **MTProto shifrlashni bilish shart emas** — **oraliq server** barcha shifrlash va aloqani
   bajaradi, siz sodda **HTTPS** interfeysi bilan ishlaysiz. Bundan tashqari botga
   qoʻshimcha telefon raqami kerak emas. [M21-002]
3. Tarmoq tafsilotlari, **shifrlash** va **lokal ma’lumot saqlash**. Lokal ma’lumot
   **foydalanuvchi bergan kalit** bilan shifrlanadi. [M21-004]
4. `my.telegram.org` → «API development tools». Ular **parol darajasidagi sir**: git ga
   qoʻshilmaydi, skrinshotga tushmaydi, faqat muhit oʻzgaruvchisida saqlanadi. ToS 2.1 ga
   koʻra **har bir ilova oʻzinikini** olishi shart. [M21-005, M21-009]
5. Flood, spam yoki **soxta obunachi/koʻrish sonlari** uchun — **abadiy ban**. Barcha API
   mijoz kutubxonalari nazorat ostida. [M21-006]
6. Ular **avtomatik ravishda kuzatuv ostiga** olinadi (ToS buzilishining oldini olish
   uchun). [M21-006]
7. Bu **taqiqlangan**: xabarlarning «oʻqildi» holatini buzish aniq misol sifatida
   keltirilgan. Shuningdek roziliksiz amallar, oʻz-oʻzini yoʻq qiluvchi kontentni saqlab
   qolish, «oxirgi faollik» va «yozmoqda» holatlariga aralashish ham taqiqlangan. [M21-007]
8. **Yoʻq.** ToS 1.5: Telegram platformasidan olingan ma’lumotlardan AI va mashinani
   oʻrgatish modellarini **oʻqitish, sozlash yoki ishlab chiqish taqiqlanadi**. [M21-008]
9. Nomda **«Telegram» boʻlmasligi** kerak (istisno: oldidan «Unofficial»); rasmiy
   **logotip ishlatilmaydi**; foydalanuvchi ilovangiz Telegram API dan foydalanishini
   **koʻrinarli** joyda bilishi shart. [M21-009]
10. **`FLOOD_WAIT_%d`** — «%d soniya kuting» degan koʻrsatma; **420 FLOOD** — metodni
    oʻsha parametrlar bilan chaqirishga ruxsat etilgan **maksimal urinishlar soni** oshib
    ketgani. [M21-011]

**Baholash:** 9–10 — ilgʻor · 6–8 — oʻrta · 0–5 — `guide.md` ni qaytadan oʻqing.
