# M25 — test (10 savol)

1. Nega M25 moduli **qoʻlda** yozilmaydi?
2. Registrdagi qiymat qanday **uch** koʻrinishda boʻlishi mumkin?
3. 62 yozuvdan nechtasida **aniq son yoʻq** va nega?
4. Guruhga nechta a’zo sigʻadi, kanalga nechta obunachi?
5. LIM-003 («kanal egasi 200 obunachini taklif qiladi») — bu obunachilar chegarasimi?
6. Fayl oʻlchami chegarasi qancha va Premium bilan qanday oʻzgaradi?
7. `E1` dalil darajasi bilan belgilangan chegaralar nega **alohida** kartada beriladi?
8. `E6` nima va registrda nechta shunday yozuv bor?
9. Registrga yangi chegara qoʻshishning toʻgʻri tartibi qanday?
10. **Sigʻim** chegarasi va **tezlik** chegarasining farqi nimada?

---

## Javoblar kaliti

1. Chunki section 15 ga koʻra M25 — **generatsiya** moduli: barcha raqamlar
   `ASSETS/limits.csv` da yashaydi va `generate_limits_module.ps1` ularni kartalarga
   aylantiradi. Shunda bir fakt **bir joyda** tuzatiladi; qoʻlda tahrir keyingi
   generatsiyada yoʻqoladi. [M25-001]
2. **Aniq son** (512, 2 GB, 200 000) · **server sozlamasi** (`config:…` / `appConfig:…`,
   son `NOT VERIFIED`) · **diapazon yoki tavsif** (`1-5`, `-100..100`, `5-7`). [M25-001]
3. **17 ta.** Hujjat chegaraning **borligini** aytadi, lekin sonni bermaydi — u mijozga
   `help.getConfig` / `help.getAppConfig` orqali **serverdan** keladi va oʻzgarishi
   mumkin. [M25-003]
4. Guruh — **200 000** a’zo (LIM-001); kanal — **cheksiz** obunachi (LIM-002).
5. **Yoʻq.** Obunachilar soni cheksiz; 200 — egasi **qoʻlda taklif** qila oladigan
   obunachilar soni. Bu registrda `notes` orqali ajratilgan (LIM-003).
6. **2 GB** bir fayl uchun; Telegram Premium bilan **4 GB** (LIM-008, LIM-009).
7. Chunki E1 — **hujjatda yoʻq**, ilovada **kuzatilgan** qiymat: u platformaga
   (bu yerda Windows) va **versiyaga** (7.4.6 x64) bogʻliq, shuning uchun eskirishi
   mumkin. Registrda `accessed_on` sanasi shu uchun saqlanadi. [M25-024]
8. **E6** — **eskirgan** hujjatdan olingan qiymat: amaldagi hujjatda takrorlanmagan.
   Registrda **1 ta** shunday yozuv bor (LIM-026, ovoz paketi oʻlchami — 7.0 dan
   oldingi hujjatdan). U tarixiy ma’lumot, joriy xatti-harakat uchun asos emas. [M25-025]
9. (1) chegarani **manba bilan** topish → (2) manba `sources.csv` da roʻyxatdan
   oʻtgan boʻlishi (aks holda QA **Q4** FAIL) → (3) `limits.csv` ga qator →
   (4) uy modulida karta → (5) generatorni ishga tushirish → (6) `assemble_final.ps1`
   va `qa_check.ps1`. [M25-026]
10. **Sigʻim** chegarasi kutish bilan **oʻtmaydi** (200 000 a’zo — bu devor);
    **tezlik** chegarasi esa vaqt bilan **oʻtadi** (`FLOOD_WAIT_X`, `SLOWMODE_WAIT_X`).
    Ikkinchisi 420 xato kodi bilan keladi. [M24-002, M24-011]
