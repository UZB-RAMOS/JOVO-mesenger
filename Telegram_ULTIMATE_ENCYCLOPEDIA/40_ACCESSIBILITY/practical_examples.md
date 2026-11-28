# M40 — Amaliy mashqlar

> **T0.** Bu moduldagi mashqlarning **hammasi faqat oʻqish va
> kuzatish**: sozlama oʻzgartirilmaydi, xabar yuborilmaydi. Ikkitasi
> **tizim** sozlamalariga tegadi (ekran oʻqiruvchi, «reduce motion») —
> ular **sizning** qurilmangizda, Telegramda emas, va mashqdan keyin
> **qaytarib qoʻyiladi**.
>
> Men bu mashqlarning hech birini bajarmadim (O-09).

---

## 1-mashq (boshlangʻich) · Nishon oʻlchamini **oʻlchang** (2.5.8)

**Maqsad:** WCAG ning **24×24 CSS piksel** mezonini Telegram
interfeysiga qoʻllash (M40-013).

**Qadamlar**
1. Telegram Desktop da istalgan chatni oching (**faqat qarang**).
2. Quyidagi uch elementni tanlang: **reaksiya tugmasi** · **xabar
   menyusi (⋮)** · **papka reykasidagi** bir band.
3. Ekranni **200 %** kattalashtiring (Windows: Lupa yoki skrinshotni
   tahrirchida kattalashtiring) va har elementning **balandligi va
   kengligini** piksel bilan oʻlchang.
4. Jadvalga yozing:

   | Element | Kenglik × balandlik | 24×24 dan kattami? |
   |---|---|---|
   | Reaksiya tugmasi | | |
   | Xabar menyusi | | |
   | Papka bandi | | |

5. **Hech narsani bosmang** — faqat oʻlchang.

**Kutilgan natija:** uchta son. **Qanday chiqsa ham** bu **yangi E1
dalil**, chunki hujjat bu haqda **hech narsa** demaydi.

**Eslatma:** CSS piksel ≠ qurilma pikseli. WCAG uni «visual angle of
about **0.0213 degrees**» deb ta’riflaydi (LIM-223) — shuning uchun
masshtab koeffitsiyentini ham yozib qoʻying.

**Tekshirish usuli:** M40-013, M40-018.

---

## 2-mashq (oʻrta) · **Faqat klaviatura** bilan xabar yuborib koʻring

**Maqsad:** 2.4.11 (fokus toʻsilmasligi) va umumiy klaviatura
ishlashini tekshirish (M40-014, M40-023).

**Qadamlar**
1. **Saqlangan xabarlar** ni oching (hech kim koʻrmaydi).
2. Sichqonchani **chetga suring** va unga **tegmang**.
3. Faqat `Tab`, `Shift+Tab`, oʻq tugmalari va `Enter` bilan:
   chatlar roʻyxatiga oʻting → Saqlangan xabarlarni toping → yozuv
   maydoniga oʻting → qisqa matn yozing → yuboring.
4. Har qadamda ikki savolga javob yozing:
   - **fokus koʻrinadimi** (halqa, rang, ramka)?
   - fokus **biror panel ostida qolib ketmadimi** (2.4.11)?
5. Bajarib boʻlmagan qadam boʻlsa — **qaysi** qadam ekanini yozing.

**Kutilgan natija:** toʻliq yoki qisman bajariladi. **Qisman** boʻlsa,
aynan **qaysi** qadam toʻxtatgani — bu modulning eng qimmatli
natijalaridan biri.

> **Saqlangan xabarlarda** yuborish T2 emas — hech kim koʻrmaydi.

**Tekshirish usuli:** M40-023, M40-030 (2-qadam).

---

## 3-mashq (ilgʻor) · **Ekran oʻqiruvchi** bilan birinchi uchrashuv

**Maqsad:** M40-019 ning `NOT VERIFIED` holatini **E1** bilan yopish.

**Qadamlar**
1. Windows da **Narrator** ni yoqing (`Ctrl+Win+Enter`) yoki **NVDA**
   ni ishga tushiring. Ovoz balandligini pasaytiring.
2. Telegram oynasiga oʻting va **faqat quloq bilan** kuzating:

   | Element | Ekran oʻqiruvchi nima deydi? |
   |---|---|
   | Chatlar roʻyxatidagi qator | |
   | Kiruvchi xabar pufagi | |
   | Rasm biriktirmasi | |
   | Ovozli xabar | |
   | «Yuborish» tugmasi | |

3. **Nomsiz** («button», «graphic» kabi) e’lon qilingan elementlarni
   alohida belgilang — ular **eng muhim topilma**.
4. Narrator/NVDA ni **oʻchiring** (`Ctrl+Win+Enter`).
5. Natijani **ilova versiyasi, OS versiyasi va sana** bilan
   `REPORTS/verification_report.md` ga yozing.

**Kutilgan natija:** aralash. Ba’zi elementlar nomlangan, ba’zilari
yoʻq. **Har ikki holat ham** dalil.

> **Chatlarni ovoz bilan oʻqitib, mazmunini hech qayerga
> koʻchirmang** — H7 (boshqa odamlarning xabarlari).

**Tekshirish usuli:** M40-019, M40-031 (2-band).

---

## 4-mashq (ixtiyoriy) · Kirish mezoni: **parol menejeri ishlaydimi** (3.3.8)

**Maqsad:** WCAG 3.3.8 ni Telegramning kirish oqimiga qoʻllash
(M40-016).

**Qadamlar (hech narsa oʻzgartirmasdan)**
1. `Settings › Privacy and Security` ni **oching va oʻqing** (T0).
2. Quyidagi savollarga **hujjat va interfeys** asosida javob bering:

   | Savol | Javob |
   |---|---|
   | Bulut paroli (2SV) **esda saqlashni** talab qiladimi? | |
   | Parol maydoniga **parol menejeri** toʻldira oladimi? | |
   | Kirish kodini **nusxalash** mumkinmi? | |
   | Passkey varianti bormi (esda saqlashsiz)? | |

3. **Parolni kiritmang va oʻzgartirmang** — T3 (H1: kodlar va parollar
   bilan ishlamaymiz).
4. Javoblarni WCAG 3.3.8 ning ruxsat etilgan yoʻllari bilan
   solishtiring: **Alternative · Mechanism · Object Recognition ·
   Personal Content**.

**Kutilgan natija:** **passkey** mavjudligi (M34-021 da hujjatlangan)
«Alternative» yoʻliga mos keladi. Parol menejeri va nusxa-koʻchirish
esa standartning **2-eslatmasida** aynan misol sifatida keltirilgan.

**Tekshirish usuli:** M40-016, M02, M34.

---

## Nima qilinmaydi (va nega)

| Amal | Nega mashq emas |
|---|---|
| 2SV parolini kiritish yoki oʻzgartirish | **T3** · **H1** |
| Kirish kodini oʻqish yoki koʻchirish | **H1** |
| Chat mazmunini ekran oʻqiruvchi bilan yozib olish | **H7** |
| Telegram sozlamalarini oʻzgartirish (mavzu, masshtab) | **T1/T2** — CR kerak |
| Boshqa odamga xabar yuborib, javob tezligini oʻlchash | **T2** · **H7** |
| Uchinchi tomon «qulaylik» plaginlarini oʻrnatish | **H6/H12** |
| Natijani «Telegram WCAG ga mos» deb umumlashtirish | **H4** — bitta qurilmadagi kuzatuv **mezonga mos** degani emas |
