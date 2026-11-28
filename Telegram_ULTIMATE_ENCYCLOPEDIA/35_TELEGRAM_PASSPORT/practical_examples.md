# M35 — Amaliy mashqlar

> **`[DOC-ONLY]` va H1 — bu modulda eng qat’iy.** Mashqlarning **hech
> biri** hujjat yuklashni, koʻrsatishni yoki tavsiflashni talab qilmaydi.
> Passport ma’lumoti **toʻldirilmaydi**, verifikatsiya uchun **ariza
> berilmaydi**, `@VerifyBot` ga **yozilmaydi**, 2SV paroli
> **oʻzgartirilmaydi**.
>
> **H6.** Fishing mashqi faqat **tanib olish** uchun; soxta soʻrov yoki
> sahifa **yasalmaydi**.
>
> Men bu mashqlarning hech birini bajarmadim.

---

## 1-mashq (boshlangʻich) · Ikki «tasdiqlash» ni ajratish

**Maqsad:** Passport va verifikatsiyani chalkashtirmaslik (M35-001, M35-019).

**Qadamlar**
1. Quyidagi jadvalni **xotiradan** toʻldirishga harakat qiling, soʻng
   kartalar bilan solishtiring:

   | Savol | Passport | Verifikatsiya |
   |---|---|---|
   | Kimga/nimaga tegishli? | | |
   | Kim koʻradi natijani? | | |
   | Foydalanuvchi akkauntiga beriladimi? | | |
   | Nima uchun kerak? | | |

2. Endi oʻz Telegramingizda **tasdiqlangan** uch kanalni toping (masalan
   rasmiy yangilik kanallari) va belgisi **qayerda** koʻrinishini yozib
   oling: info sahifasida? chat roʻyxatida? qidiruv natijasida?
3. Shu uch kanalning **nomini** oʻzgartirish mumkinmi, deb oʻylab
   koʻring — nega?

**Kutilgan natija:** 2-qadam M35-021 ning «info pages, chat lists and
search results» jumlasini tasdiqlaydi. 3-qadam javobi: **mumkin emas** —
«can’t change its name or short link», avval `/unverify` kerak.

**Tekshirish usuli:** M35-001, M35-019, M35-021.

> **Ariza bermang.** `@VerifyBot` ga yozish — **T2** amal va bu loyihada
> bajarilmaydi.

---

## 2-mashq (oʻrta) · **Parol xavfi** ni hisoblash

**Maqsad:** M35-010 ni tushunish — eng qimmat amaliy fakt.

**Qadamlar**
1. `Settings › Privacy and Security` ni **oching va oʻqing** (T0).
2. **Two-Step Verification** holatini yozib oling: yoqilganmi?
3. Shu sahifada **Telegram Passport** bandi bormi? Bor boʻlsa —
   **ochmang**, faqat **borligini** yozib oling.
4. Endi savolga javob yozing: agar 2SV ni **oʻchirsangiz**, Passport
   ma’lumotiga nima boʻladi?
5. Javobni M35-010 bilan solishtiring.

**Kutilgan natija:** 4-qadam javobi — ma’lumot **butunlay yoʻqoladi**
(«all Telegram Passport data is **lost**»), chunki `passport_secret`
parol bilan shifrlangan va serverda deshifrlash **imkoni yoʻq**.

**Tekshirish usuli:** M35-009, M35-010, M35-013.

> **Parolni oʻchirmang va oʻzgartirmang.** Bu **T3** amal (M02-015) va
> mashq **faqat hisob-kitob**. 3-qadamda Passport bandini **ochmang** —
> u yerda hujjat maydonlari boʻlishi mumkin (H1).

---

## 3-mashq (ilgʻor) · Uchinchi tomon ikonkasini **farqlash**

**Maqsad:** M35-022 — rasmiy belgi va uchinchi tomon ikonkasini
aralashtirmaslik.

**Qadamlar**
1. M35-022 dan ikki farqni yozib oling: rasmiy belgi **kim** qoʻyadi va
   uchinchi tomon ikonkasi **qayerda** turadi.
2. Oʻz chat roʻyxatingizda nom **oldida** qoʻshimcha ikonka boʻlgan
   chat bormi, qarab chiqing.
3. Agar topsangiz: profilini **oching** va «detailed explanation»
   boʻlimini oʻqing — **kim** verifikatsiya qilgan?
4. Hisoblang: shu ikonka **Telegramning** rasmiy tasdigʻini bildiradimi?
5. Natijani yozib oling: nechta chat rasmiy belgili, nechtasi uchinchi
   tomon ikonkali?

**Kutilgan natija:** 4-qadam javobi — **yoʻq**: «**Only Telegram** is
able to assign the official verification checkmark» va uchinchi tomon
«completely different icons» ishlatadi.

**Tekshirish usuli:** M35-022.

**Qoʻshimcha (loyihaga foydali):** agar 3-qadamda **haqiqiy** uchinchi
tomon verifikatorini topsangiz, bu M35-026 ning **7-bandini** yopadi
(«kim verifikator ekani hujjatlanmagan») — natijani
`REPORTS/verification_report.md` ga yozib qoʻying, **chat nomini
yozmasdan** (H7).

---

## 4-mashq (ixtiyoriy) · SCAM/FAKE yorligʻini **qidirish**

**Maqsad:** M35-023 ning manfiy natijasini **tekshirish** — ilovada
yorliq bormi?

**Qadamlar**
1. Ilovada notanish odamdan kelgan xabar boʻlsa, **chatni ochmasdan**
   roʻyxatda qanday koʻrinishini kuzating.
2. Birorta chatda **«SCAM»** yoki **«FAKE»** yozuvini koʻrdingizmi?
3. Koʻrsangiz: u **qayerda** turadi (nom yonida? profilda?) va
   **qanday** matn bilan tushuntirilgan?
4. Natijani M35-023 bilan solishtiring: rasmiy hujjat bu yorliqni
   **ta’riflamaydi**.

**Kutilgan natija:** yorliq ilovada **boʻlishi mumkin** — va agar
koʻrsangiz, bu **qimmatli E1 kuzatuv**, chunki hujjat uni yopmaydi.
Natijani `REPORTS/verification_report.md` ga yozing: **qayerda**
koʻrindi, **qanday** matn bilan — lekin **chat nomi va mazmunini
yozmasdan** (H7).

> **Firibgar bilan yozishmang** va havolalarini bosmang. Kuzatish
> **roʻyxat darajasida** yetarli. Xabar qilish yoʻli: `@NoToScam`
> (M35-023).

---

## Nima qilinmaydi (va nega)

| Amal | Nega mashq emas |
|---|---|
| Passport ga hujjat yuklash | **H1** — hujjat koʻrilmaydi va yozilmaydi |
| Passport bandini ochib maydonlarni koʻrish | hujjat ma’lumoti boʻlishi mumkin (**H1**) |
| 2SV ni oʻchirish yoki oʻzgartirish | **T3** — va Passport ma’lumotini **yoʻqotadi** |
| Verifikatsiya uchun ariza berish | **T2** — `@VerifyBot` ga yozish |
| `/unverify` yuborish | **T2**, va qaytarish uzoq |
| Xizmatga Passport ma’lumoti yuborish | **H1** + qaytarib olinmaydi (M35-015) |
| Soxta Passport soʻrovi yasash | **H6** — hujum materiali |
| Boshqa odamning «tasdiqlangan» holatini yozib olish | **H7** |
