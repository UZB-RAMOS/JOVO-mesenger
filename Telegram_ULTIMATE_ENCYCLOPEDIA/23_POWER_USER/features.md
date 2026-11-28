# M23 — POWER USER · retsept kartalari

**Sana:** 2026-11-26 · **Dalil:** bu modulda **yangi dalil yigʻilmaydi**
**Manbalar:** boshqa modullarning kartalari (quyida har bir retseptda koʻrsatilgan)

> **Modulning qoidasi (section 15).** Bu yerda **yangi funksiya tushuntirilmaydi**.
> Har bir karta — **retsept**: bir necha modulda hujjatlangan funksiyalarni birlashtirib,
> aniq natijaga olib boruvchi ish oqimi. Har bir da’vo **oʻz uy modulida** dalil bilan
> yozilgan; bu yerda faqat **havola** beriladi (section 15.0, takror tushuntirish yoʻq).
>
> **Dalil teglari meros qilib olinadi:** `[E# · <uy kartasi>]` shakli «bu da’vo oʻsha
> kartada shu darajada tasdiqlangan» degan ma’noni beradi. M23 da yangi manba oʻqilmagan.
>
> Toʻliq, bosqichma-bosqich ish oqimlari — [`workflows/`](workflows/) papkasida.

---

### M23-001 · Sichqonchasiz ish kuni
**Daraja:** oʻrta · **Qaysi modullardan quriladi:** M19 (qisqartmalar), M15 (qidiruv), M04 (papkalar)

Telegram Desktopda **59 ta** qisqartma roʻyxatga olingan (M19-006, `ASSETS/shortcuts.csv`). [E1 · M19-006]
Ulardan oʻnta asosiysini oʻzlashtirsangiz, kundalik ishning katta qismi klaviaturadan
bajariladi.

**Retsept:** [`workflows/01_klaviatura_kuni.md`](workflows/01_klaviatura_kuni.md)
**Ehtiyot:** `Ctrl+R` kontekstga qarab ikki xil ishlaydi (M19-007).

---

### M23-002 · «Inbox zero» — papka asosidagi tartib
**Daraja:** oʻrta · **Modullar:** M04 (papkalar, arxiv), M17 (bildirishnomalar), M15 (oʻqilmaganlar)

Papkalar, arxiv va bildirishnoma toifalari birgalikda ishlatilganda chat roʻyxati
«kiruvchi qutisi» kabi boshqariladi.

**Retsept:** [`workflows/02_inbox_zero.md`](workflows/02_inbox_zero.md)
**Qisqartmalar:** `Ctrl+1…8` (papkalar yoki mahkamlanganlar), `Ctrl+9` (arxiv),
`Ctrl+Shift+↑/↓` (papkalar orasida) — M19-006. [E1 · M19-006]

---

### M23-003 · Saqlangan xabarlar — «ikkinchi miya»
**Daraja:** boshlangʻich · **Modullar:** M03 (Saqlangan xabarlar, teglar), M15 (qidiruv), M09 (fayllar)

`Ctrl+0` bilan ochiladigan Saqlangan xabarlar — shaxsiy bulutli daftar. [E1 · M19-006] Unga havola,
fayl, qoralama va eslatma tashlanadi, keyin qidiruv orqali topiladi.

**Retsept:** [`workflows/03_saqlangan_xabarlar.md`](workflows/03_saqlangan_xabarlar.md)

---

### M23-004 · Bildirishnoma dietasi
**Daraja:** boshlangʻich · **Modullar:** M17 (toifalar, istisnolar, badge), M04 (ovozsiz chatlar)

Bildirishnomalar uch qavatda boshqariladi: umumiy → toifa → alohida chat istisnosi
(M17-003). Shovqinni kamaytirishning eng tez yoʻli — toifalarni oʻchirib, faqat
muhimlarini istisno qilish. [E1 · M17-002, M17-003]

**Retsept:** [`workflows/04_bildirishnoma_dietasi.md`](workflows/04_bildirishnoma_dietasi.md)

---

### M23-005 · Hamma narsani topish (qidiruv retseptlari)
**Daraja:** oʻrta · **Modullar:** M15 (tablar, filtrlar, hisoblagichlar), M09 (fayllar)

Global qidiruv **tablarga** boʻlingan va har biri boshqacha ishlaydi; Media/Links/Files
tablari **boʻsh soʻrov** bilan ham toʻladi (M15-006). [E2|SRC-031 · M15-006]

**Retsept:** [`workflows/05_qidiruv_retseptlari.md`](workflows/05_qidiruv_retseptlari.md)
**Ehtiyot:** Posts tabi **pullik** (M15-005) — uni tasodifan ishlatib yubormang. [E2|SRC-031 · M15-005]

---

### M23-006 · Maxfiylikni mustahkamlash (30 daqiqalik audit)
**Daraja:** ilgʻor · **Modullar:** M02 (maxfiylik, seanslar), M17-002 (oldindan koʻrish),
M19-011 (`tdata`), M20-007 (umumiy kompyuter)

Maxfiylik sozlamalarini bir martada koʻrib chiqish va qurilma gigiyenasini tekshirish. [E1 · M17-002]

**Retsept:** [`workflows/06_maxfiylik_auditi.md`](workflows/06_maxfiylik_auditi.md)
**Eslatma:** sozlamalarni **siz** oʻzgartirasiz; loyihada tayyor takliflar
`REPORTS/recommended_configuration.md` da CR shaklida turadi.

---

### M23-007 · Xabarlarni rejalashtirish →M03
Rejalashtirilgan va jim yuborish — M03 da hujjatlangan. Power-user qoʻllanishi: hisobot va
eslatmalarni oldindan tayyorlab, kerakli vaqtga qoʻyish; qisqartmalar roʻyxatida
**«Schedule»** va **«Silent send»** amallari bor (M19-008). [E1 · M19-008]

---

### M23-008 · Matn formatlash →M03
Qalin, kursiv, kod, spoiler va havola koʻrinishini boshqarish — M03 da. Power-user
qoʻllanishi: uzun xabarni **kod bloklari** va sarlavhalar bilan tuzilmalash;
qisqartmalar roʻyxatidagi **«Toggle link preview»** bilan havola koʻrinishini oʻchirish
(M19-008). [E1 · M19-008]

---

### M23-009 · Media va fayllarni tartibga solish →M09
Shared media, fayl turlari boʻyicha filtr va yuklab olish menejeri — M09 da. Power-user
qoʻllanishi: **Files** tabini boʻsh soʻrov bilan ochib, butun arxivni koʻrish (M15-006). [E2|SRC-031 · M15-006]

---

### M23-010 · Chatlarni eksport qilish →M39
Eksport — M39 da. Power-user qoʻllanishi: muhim loyiha chatini vaqti-vaqti bilan eksport
qilib, lokal arxivda saqlash. **Eslatma:** eksport faylida shaxsiy ma’lumot boʻladi — uni
umumiy diskda qoldirmang.

---

### M23-011 · Koʻp akkaunt gigiyenasi →M01
Akkauntlar oʻrtasida almashish — M01 da; Desktop qisqartmalar roʻyxatida **6 ta akkaunt
sloti** koʻrsatilgan (M19-014, LIM-049). [E1 · M19-014] Power-user qoidasi: **ish va shaxsiy** akkauntni
ajratish, har biriga alohida papka toʻplami va bildirishnoma rejimi.

**Retsept:** [`workflows/02_inbox_zero.md`](workflows/02_inbox_zero.md) ning 5-qismi.

---

### M23-012 · Koʻrinishni ish uslubiga moslash →M16
Mavzu, urgʻu rangi, interfeys masshtabi va «Adaptive layout for wide screens» — M16 da.
Power-user qoʻllanishi: keng monitorda adaptiv maketni yoqish, uzoq ishlashda tungi
mavzu va kattaroq masshtab (M16-002, M16-008). [E1 · M16-002, M16-008]

---

### M23-013 · Desktop ish oqimi →M19
Koʻp oyna (`Ctrl+W`, `Ctrl+Shift+T`), tray va avtoishga tushirish, ilovani qulflash
(`Ctrl+L`) — M19 da. Power-user qoidasi: ishdan turganda **`Ctrl+L`**; umumiy kompyuterda
avtoishga tushirishni **oʻchirish** (M19-010 →M16-012). [E1 · M19-010]

---

### M23-014 · Keyingi bosqich →M50
Bu modul **kundalik** retseptlarni beradi. Toʻliq, oʻlchanadigan ish oqimlari —
maqsad, vaqt tejash, xavf, tekshirish va qaytarish bilan — **M50** da
(`50_PRODUCTIVITY_WORKFLOWS`).

---

## Qoplama (section 15)
Keyboard Shortcuts → M23-001 →M19 · Advanced Search → M23-005 →M15 · Message Scheduling →
M23-007 →M03 · Chat Folder Optimization → M23-002 →M04 · Saved Messages Organization →
M23-003 →M03 · Multiple Accounts → M23-011 →M01 · Media Organization → M23-009 →M09 ·
Chat Export → M23-010 →M39 · Notification Optimization → M23-004 →M17 · Message Formatting →
M23-008 →M03 · Customization → M23-012 →M16 · Desktop Workflow → M23-013 →M19 ·
Privacy Optimization → M23-006 →M02 · Productivity Workflows → M23-014 →M50.

**Ish oqimlari papkasi:** [`workflows/`](workflows/) — 6 ta toʻliq retsept.
