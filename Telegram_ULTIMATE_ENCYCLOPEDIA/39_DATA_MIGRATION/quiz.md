# M39 — Nazorat savollari (quiz)

10 savol · javob kaliti va qisqa izoh oxirida.

---

**1.** Telegram maʼlumotlarini eksport qilish qayerda hujjatlangan?
a) FAQ da · b) **Maxfiylik siyosatining 12-bandida (Desktop menyusi)** ·
c) `api/files` da · d) hech qayerda

**2.** Takeout seansida `message_megagroups` bayrogʻini nega
`message_chats` bilan **birga** qoʻyish kerak?
a) tezlik uchun · b) **ilgari oddiy guruh boʻlgan supergruppalar tushib qolmasligi uchun** ·
c) kanallarni olish uchun · d) fayl hajmi uchun

**3.** Eksport **bekor qilinganda** nima qilinadi?
a) hech narsa · b) `account.cancelTakeout` chaqiriladi ·
c) **`finishTakeoutSession` `success` bayrogʻisiz chaqiriladi** · d) seans oʻzi tugaydi

**4.** Oddiy guruh supergruppaga **qachon** avtomatik oʻtadi?
a) 200 aʼzodan oshganda · b) 7 kundan keyin ·
c) **admin faqat supergruppada mavjud amalni bajarmoqchi boʻlganda** · d) hech qachon

**5.** Migratsiyada aʼzolar, adminlar va invayt havolalariga nima boʻladi?
a) hammasi saqlanadi · b) hammasi yoʻqoladi ·
c) **hujjat bu haqda umuman gapirmaydi — NOT VERIFIED** · d) faqat adminlar saqlanadi

**6.** Egalikni oʻtkazish uchun nima talab qilinadi?
a) elektron pochta tasdiqlash · b) **akkauntda sozlangan 2SV paroli** ·
c) 30 kun kutish · d) hech narsa

**7.** Akkauntni oʻchirgandan keyin suhbatdoshingizdagi xabarlaringiz
nima boʻladi?
a) ular ham oʻchadi · b) **ularda nusxasi qoladi** ·
c) 48 soatdan keyin oʻchadi · d) anonimlashtiriladi

**8.** «18 oy» va «12 oy» nimani anglatadi?
a) ikkisi ham akkaunt uchun · b) ikkisi ham metamaʼlumot uchun ·
c) **18 oy — akkauntning faolsizlik muddati, 12 oy — metamaʼlumotning saqlash muddati** ·
d) 18 oy — eksport, 12 oy — import

**9.** Oʻzbekistondan roʻyxatdan oʻtgan foydalanuvchining maʼlumoti
qayerda saqlanadi?
a) Oʻzbekistonda · b) **Niderlandiyadagi data-markazlarda** ·
c) Dubayda · d) hujjat aytmaydi

**10.** GDPR va DSA qaysi sahifalarda eslatiladi?
a) hamma sahifada · b) **inglizcha FAQ da GDPR bor; oʻzbekcha Maxfiylik siyosatida ikkalasi ham yoʻq; DSA uchun alohida sahifa bor** ·
c) faqat Xizmat shartlarida · d) hech qayerda

---

## Javob kaliti

| № | Javob | Izoh | Karta |
|---|---|---|---|
| 1 | **b** | FAQ da «export» soʻzi **umuman yoʻq** (99,95 % verbatim); menyu yoʻli faqat huquqiy hujjatda | M39-001 |
| 2 | **b** | Hujjat aynan shu holat uchun ogohlantiradi — eksportdagi eng oson tuzoq | M39-004 |
| 3 | **c** | Bitta metod, bitta bayroq: `success` **bor** — yakunlandi, **yoʻq** — bekor qilindi | M39-003 |
| 4 | **c** | «if an admin tries to execute an action that is **only supported by supergroups**»; aʼzo soni trigger **emas** | M39-009 |
| 5 | **c** | Sahifada **yoʻqolish haqida bitta jumla ham yoʻq**; yagona matn — mijozga tarixni **birlashtirish** koʻrsatmasi | M39-011 |
| 6 | **b** | «requires a valid **2FA password**»; chiqib ketish orqali oʻtkazishda **7 kun** (kanal/supergruppa) | M39-012 |
| 7 | **b** | «they will still have **their copy** of the messages you sent them» — «hammasi oʻchadi» yarim haqiqat | M39-015 |
| 8 | **c** | LIM-212 ↔ LIM-213 — ikki **boshqa** mexanizm, aralashtirish xato beradi | M39-016, M39-017 |
| 9 | **b** | Maxfiylik siyosati 4.1; shifrlash kalitlari esa **turli yurisdiksiyalarda** | M39-019 |
| 10 | **b** | Bitta savol, **ikki til** — ikki boshqa javob; bu VR-066 qoidasining sababi | M39-022 |

**Eslatma:** 5, 10 va 1-savollar bu modulning saboqini beradi —
**qaysi qatlamda** va endi **qaysi tilda** yoʻqligini aytmasdan
«hujjatlanmagan» deyish **ma’lumot yoʻqotadi**.
