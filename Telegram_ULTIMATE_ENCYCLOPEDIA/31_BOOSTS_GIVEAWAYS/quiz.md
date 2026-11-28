# M31 — Nazorat savollari (quiz)

10 savol · javob kaliti va qisqa izoh oxirida.

---

**1.** Boost berish uchun nima **shart**?
a) kanal admini boʻlish · b) **Telegram Premium obunasi** · c) 50 ta obunachi ·
d) hech narsa

**2.** Rasmiy hujjatlarda «N-daraja uchun nechta boost kerak» jadvali bormi?
a) ha, `api/boost` da · b) ha, `api/config` da · c) **yoʻq** · d) ha, Premium FAQ da

**3.** Birovga Premium **sovgʻa qilgan** foydalanuvchi nechta qoʻshimcha slot
oladi (hujjatlangan standart)?
a) 1 · b) **3** · c) 4 · d) 10

**4.** Boost **storylarga** qanday ta’sir qiladi?
a) daraja 5 dan keyin story ochiladi · b) **har boost — kuniga +1 story** ·
c) ta’sir qilmaydi · d) faqat Premium egalariga

**5.** Slotni boshqa kanalga darhol oʻtkazsa, API nima qaytaradi?
a) `BOOST_NOT_MODIFIED` · b) `PREMIUM_ACCOUNT_REQUIRED` ·
c) **420 `FLOOD_WAIT_X`** · d) hech narsa, oʻtadi

**6.** Giveawayda davlatlar roʻyxatining hujjatlangan maksimumi qancha?
a) 5 · b) **10** · c) 31 · d) cheklanmagan

**7.** Giveaway muddatining hujjatlangan maksimumi (standart)?
a) 7 kun · b) 14 kun · c) **31 kun (2 678 400 s)** · d) 1 yil

**8.** Stars giveawayda gʻoliblar soni obunachilar sonidan **koʻp** boʻlsa?
a) giveaway boshlanmaydi · b) hamma Stars tarqatiladi ·
c) **qolgan Stars yaratuvchiga qaytarilishi mumkin** · d) kanal jarimaga tortiladi

**9.** Giveaway gʻolibi kanalga nechta boost olib keladi (standart)?
a) 1 · b) 3 · c) **4** · d) 8

**10.** Superguruhda `boosts_unrestrict` qiymatining diapazoni qanday?
a) 0–100 · b) **1–8 (0 — oʻchirish)** · c) 1–50 · d) cheklanmagan

---

## Javob kaliti

| № | Javob | Izoh | Karta |
|---|---|---|---|
| 1 | **b** | Premiumsiz akkaunt `PREMIUM_ACCOUNT_REQUIRED` oladi | M31-001, M31-003 |
| 2 | **c** | Daraja chegarasi hujjatlanmagan; faqat `next_level_boosts` aytadi | M31-006 |
| 3 | **b** | `boosts_per_sent_gift` standarti 3; qabul qiluvchi 1 ta oladi | M31-002 |
| 4 | **b** | Story darajaga emas, **boost soniga** bogʻlanadi — modulda yagona shunday mexanika | M31-008 |
| 5 | **c** | `cooldown_until_date` tugamaguncha 420 xato; muddat uzunligi hujjatlanmagan | M31-004 |
| 6 | **b** | `giveaway_countries_max` standarti 10; `additional_peers` ham 10 | M31-015 |
| 7 | **c** | `giveaway_period_max` = 2 678 400 soniya | M31-016 |
| 8 | **c** | `messageActionPrizeStars` ning `unclaimed` flagi; shart aynan shu holat | M31-021 |
| 9 | **c** | `giveaway_boosts_per_premium` = 4; bu boostlar obuna davomida qotib qoladi | M31-018 |
| 10 | **b** | `channels.setBoostsToUnblockRestrictions` parametri | M31-009 |

**Eslatma:** 3, 6, 7, 9-savollardagi sonlar — **hujjatlangan standart**
qiymatlar (`api/config`), jonli qiymat emas. «Jonli qiymat qancha?» degan savol
har safar `NOT VERIFIED` javobini oladi (VR-046).
