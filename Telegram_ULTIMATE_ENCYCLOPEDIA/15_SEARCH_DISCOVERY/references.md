# M15 — Rasmiy manbalar (References)

> Tier A. `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-031 | https://core.telegram.org/api/search | Qidiruv filtrlari, hisoblagichlar, global qidiruvning 10 ta tabi, **pullik post qidiruvi**, hashtag va global hashtag qidiruvi | Oʻqildi 2026-11-25 (HTTP 200, «Search and filters»). 15 boʻlim |
| SRC-032 | https://core.telegram.org/api/contacts | Telefon raqamini tekshirish va uning maxfiylik hamda chastota chegarasi, kontaktlar ichida qidirish, homiylik qilingan natijalar | Oʻqildi 2026-11-25 (HTTP 200, «Contact list»). 9 boʻlim |

**Tekshirilgan, lekin mavjud emas** (soft-404 — iqtibos keltirilmaydi, `REPORTS/verification_report.md` VR-020):
`api/hashtags` · `api/similar` · `api/usernames` · `api/public-posts`.

## Tasdiqlangan (E2)
Global qidiruvning tab tuzilmasi · Chats tabida har chatdan bitta xabar · Channels tabida
qoʻshilgan va **oʻxshash kanallar** · Apps tabida faqat asosiy Mini App ga ega botlar va MAU
hisoblagichi · **Posts tabining pulligi**: Premium uchun kunlik bepul miqdor, keyin Stars,
qoʻlda ishga tushirish, qolgan slotlarni oldindan soʻrash, keshlangan soʻrovlarning bepulligi ·
Media/Links/Files/Music/Voice tablarining filtrga asoslanishi va boʻsh soʻrov bilan toʻlishi ·
musiqa uchun maxsus inline bot (server sozlamasida) · filtrlarning galereya uchun ishlatilishi ·
xabarlarni yuklamasdan **hisoblagich** olish · hashtag/cashtag bosilganda chat ichida qidiruv ·
global hashtag qidiruvi ommaviy kanal postlari **va** ommaviy storylarni qamrashi ·
Downloads tabining **lokal** ekani · telefon raqamini tekshirish, bir xil xato (akkaunt yoʻq /
maxfiylik), **3 soniyalik** chastota chegarasi · global qidiruvda **homiylik qilingan natijalar**
va ularning joylashuv tartibi.

## Tekshirilishi kerak (NOT VERIFIED)
- **Qidiruv tarixi** va **qidiruv operatorlari** — bu hujjatlarda yoʻq (M15-014).
- Pullik post qidiruvining **aniq narxi** va kunlik bepul slotlar soni (LIM-039).
- Username boʻyicha alohida qidiruv usuli (hozircha Chats tabi orqali).
- Har bir platformadagi **aniq menyu yoʻllari** va qaysi tablar Desktopda bor — E1 kerak.

Hammasi `REPORTS/missing_features.md` da qayd etilgan.
