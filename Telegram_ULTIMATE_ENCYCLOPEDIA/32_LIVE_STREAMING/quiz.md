# M32 — Nazorat savollari (quiz)

10 savol · javob kaliti va qisqa izoh oxirida.

---

**1.** Rejalashtirilgan efir belgilangan vaqtda nima qiladi?
a) avtomatik boshlanadi · b) **boshlanmaydi — qoʻlda boshlanadi** ·
c) 10 daqiqa kutib boshlanadi · d) obunachilar ovoz berishi kerak

**2.** Efirni rejalashtirish oynasi qanday?
a) 1 daqiqa – 1 kun · b) **10 soniya – 8 kun** · c) 1 soat – 30 kun ·
d) cheklanmagan

**3.** Yozib olish tugaganda yozuv qayerga boradi?
a) qurilma xotirasiga · b) kanal postiga ·
c) **adminning Saqlangan xabarlariga** · d) hech qayerga, faqat efirda koʻrinadi

**4.** Qoʻl koʻtarish (Q&A) qaysi holatda **ishlamaydi**?
a) superguruh video chatida · b) kanal livestreamida ·
c) **RTMP rejimidagi efir va live storylarda** · d) hamma joyda ishlaydi

**5.** Taklif havolasining `can_self_unmute` flagi nima beradi?
a) havolani bir martalik qiladi · b) **havola orqali kirgan odam gapira oladi** ·
c) adminlik huquqi beradi · d) yozib olishni yoqadi

**6.** Majburan jim qilingan ishtirokchiga `muted = boolFalse` yuborilsa?
a) darhol ochiladi · b) efirdan chiqariladi ·
c) **unga faqat oʻzini ochish huquqi qaytariladi** · d) hech narsa oʻzgarmaydi

**7.** Kanal livestreamida koʻruvchi soni chegarasi qanday?
a) 1000 · b) 200 · c) **hujjatga koʻra cheklanmagan (∞)** · d) 100 000

**8.** Kanal livestreamida server tinglovchilarni stream rejimiga qachon
oʻtkazadi (hujjatdagi chegara)?
a) 1000 ishtirokchidan keyin · b) **~30 ishtirokchidan keyin** ·
c) 100 ishtirokchidan keyin · d) har doim

**9.** Stream rejimidagi standart ijro buferi qancha?
a) 500 ms · b) 1000 ms · c) **2000 ms** · d) 5000 ms

**10.** RTMP stream kaliti oshkor boʻlib qolsa, hujjatlangan yechim nima?
a) efirni tugatish · b) **`revoke = boolTrue` bilan kalitni qayta tiklash** ·
c) kanalni yopiq qilish · d) Telegram qoʻllab-quvvatlashiga yozish

---

## Javob kaliti

| № | Javob | Izoh | Karta |
|---|---|---|---|
| 1 | **b** | «This will not automatically start the call»; `startScheduledGroupCall` kerak. Belgilangan vaqtdan oldin ham, keyin ham boshlash mumkin | M32-003 |
| 2 | **b** | «at least 10 seconds and at most 8 days into the future» | M32-002 |
| 3 | **c** | «sent to the admin's Saved Messages» — ya’ni bulutda qoladi va qoʻlda oʻchiriladi | M32-005 |
| 4 | **c** | U yerda **bitta** nashriyotchi boʻladi; konferensiyalarda ham yoʻq | M32-010 |
| 5 | **b** | Faqat adminlar bu flagni qoʻyadi; mehmonni admin qilish shart emas | M32-008 |
| 6 | **c** | «it sets can_self_unmute» — darhol ochilmaydi | M32-011 |
| 7 | **c** | «livestreams allow ∞ participants»; 1000 limiti **video ishtirokchilarga** tegishli | M32-016 |
| 8 | **b** | Superguruhda 1000, test DC da 100; chegaralar **server tomonidan** boshqariladi | M32-017 |
| 9 | **c** | Segment 1000 ms, bufer 2000 ms — ya’ni eng kam kechikish 2 soniya | M32-018 |
| 10 | **b** | «To invalidate the previous stream key and generate a new one» | M32-019 |

**Eslatma:** 7-savoldagi **1000** va konferensiyadagi **200** — `api/config`
dagi **standart** qiymatlar (`groupcall_video_participants_max`,
`conference_call_size_limit`), jonli qiymat emas. 8-savoldagi chegaralar esa
hujjatning oʻzi aytganidek «server-controlled and may change» (VR-046).
