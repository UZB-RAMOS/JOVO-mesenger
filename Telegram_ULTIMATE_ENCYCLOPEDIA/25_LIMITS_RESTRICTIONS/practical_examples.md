# M25 — amaliy mashqlar

**Qoida (H14):** mashqlarni **siz** bajarasiz. Bu modulning mashqlari **registrni
toʻldirishga** qaratilgan: hozir `NOT VERIFIED` boʻlgan **17** server sozlamasining
haqiqiy qiymatlarini topish.

> **Taqiqlangan:** chegaralarni chetlab oʻtishga urinish (H6), spam yuborib FLOOD ni
> sinash, boshqa odamlarning guruhlarida tajriba qilish.

---

## Boshlangʻich — «Uch xil qiymatni ajratish»

**Maqsad:** registrni oʻqishni oʻrganish.

1. `features.md` dagi **M25-003** kartasini oching (17 server sozlamasi).
2. **M25-002** statistikasiga qarang: 62 yozuvdan **45** tasi aniq son, **17** tasi
   server sozlamasi.
3. Uchta yozuvni tanlab, har biri **qaysi** turga kirishini aytib bering: LIM-001,
   LIM-019, LIM-046.

**Javoblar:** LIM-001 — aniq son (200 000) · LIM-019 — server sozlamasi
(`config:story_expiring_limit`) · LIM-046 — diapazon va **E1** (1–5 oynacha).

**Foyda:** bundan keyin «limit qancha?» degan savolga **uch xil** javob berishni
bilasiz.

---

## Oʻrta — «Mahkamlangan chatlar chegarasini oʻlchash» (LIM-012)

**Maqsad:** hujjatdagi sonni **oʻz hisobingizda** tasdiqlash.
**Shart:** bepul hisob (Premiumda son ikki barobar).

1. Chatlarni birma-bir mahkamlang (M04). · **T1**
2. Ilova **toʻxtatgan** joyda sanab qoʻying.
3. Natijani LIM-012 bilan solishtiring (**5**).
4. Mahkamlashni bekor qiling. · **T1**

**Kutilgan natija:** son toʻgʻri chiqadi yoki **farq** topiladi — ikkinchi holat ham
qimmatli: u registr yangilanishi kerakligini bildiradi.
**Qaytarish:** mahkamlashni bekor qilish — bitta bosish.

---

## Oʻrta — «Tez javoblar chegarasini topish» (LIM-017, LIM-018)

**Maqsad:** `appConfig:quick_replies_limit` ning **haqiqiy** sonini topish.
**Shart:** Telegram Business imkoniyatlari mavjud hisob (M11).

1. Tez javob yorliqlarini birma-bir qoʻshing. · **T1**
2. Ilova **xato** bergan joyda toʻxtang: hujjatda bu `400 QUICK_REPLIES_TOO_MUCH`
   deb yozilgan (M25-006 izohlari).
3. Sonni yozib oling: bu **LIM-017** ning qiymati.
4. Xuddi shuni bitta yorliq ichidagi **xabarlar** soni bilan takrorlang (LIM-018,
   `REPLY_MESSAGES_TOO_MUCH`).

**Natijani qanday qayd etish:** `limits.csv` da `value` ni almashtirmang — **yangi**
qator qoʻshing (`evidence=E1`, `accessed_on` sanasi bilan) yoki `notes` ga
«E1: <son> (sana)» deb yozing. Shunda hujjat va kuzatish **ajratilgan** qoladi.

---

## Oʻrta — «Transkripsiya kvotasini oʻlchash» (LIM-054, LIM-055)

**Maqsad:** bepul haftalik transkripsiya sonini va maksimal davomiylikni topish
(M22-003).

1. Ovozli xabarlarni birma-bir transkripsiya qiling. · **T1**
2. Kvota tugaganda ilova **nechta urinish qolganini** va **qachon tiklanishini**
   koʻrsatadi (hujjatga koʻra bu ma’lumot javobda bor).
3. Uzun ovozli xabarni sinab, davomiylik chegarasini toping.

**Kutilgan natija:** LIM-054 va LIM-055 uchun **aniq sonlar**.

---

## Ilgʻor — «Registrga yangi chegara qoʻshish» (toʻliq oqim)

**Maqsad:** M25-026 dagi oqimni bir marta oxirigacha bajarish.

1. Istalgan rasmiy sahifada **yangi** chegara toping (masalan `faq_channels` da).
2. Manba `sources.csv` da bormi? Boʻlmasa — avval **manba** qoʻshiladi (QA **Q4** aks
   holda FAIL beradi). · **T1**
3. `limits.csv` ga qator qoʻshing: `lim_id` ketma-ket, barcha 12 maydon toʻldiriladi. · **T1**
4. Uy modulida kartani kengaytiring yoki yangi karta yozing. · **T1**
5. Generatorni ishga tushiring:

```powershell
.\_SYSTEM\tools\generate_limits_module.ps1 -ProjectRoot .
```

6. `assemble_final.ps1` va `qa_check.ps1` ni ishga tushiring.

**Kutilgan natija:** yangi chegara **uch joyda** paydo boʻladi — registr, M25 kartasi
va `FINAL/TELEGRAM_LIMITS_REFERENCE.md` — **qoʻlda** hech qayerga yozmasdan.

**Nega bu muhim:** bu loyihaning «bir fakt — bir joy» qoidasini amalda koʻrsatadi.

---

## Ilgʻor — «Chegara va kutishni ajratish»

**Maqsad:** **sigʻim** chegarasi va **tezlik** chegarasini farqlash (M24-002).

1. Oʻzingiz admin boʻlgan test guruhida slowmode ni yoqing (M05). · **T1**
2. Ketma-ket ikki xabar yuboring — `SLOWMODE_WAIT_X` ni koʻrasiz.
3. Savolga javob bering: bu **sigʻim** chegarasimi yoki **tezlik**?

**Javob:** tezlik. Sigʻim chegarasi (masalan 200 000 a’zo) **kutish bilan** oʻtmaydi,
tezlik chegarasi esa **vaqt bilan** oʻtadi.
