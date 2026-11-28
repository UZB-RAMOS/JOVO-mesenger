# M24 — amaliy mashqlar

**Qoida (H14):** mashqlarni **siz** bajarasiz. Bu modulda koʻp mashq ataylab
**simulyatsiya** emas: akkauntni cheklanishiga yoki muzlatilishiga olib keladigan
harakatlar **hech qachon** sinab koʻrilmaydi.

> **Taqiqlangan «mashqlar» (ochiq yozib qoʻyaman):** spam yuborib cheklovni sinash,
> notanishlarni guruhga qoʻshish, kodni birovga yuborish, barcha seanslarni tugatish,
> akkauntni oʻchirish. Bular T3 yoki ToS buzilishi.

---

## Boshlangʻich — «Xato matnini ushlash» daftari

**Maqsad:** diagnostikaning asosiy odatini oʻrnatish.
**Vaqt:** bir hafta, kuniga 0 daqiqa (faqat hodisa boʻlganda).

1. Telefon yoki Desktopda bir sahifali eslatma yarating (yoki Saqlangan xabarlar,
   M23-003).
2. Telegramda **har qanday** xato oynachasi chiqsa — matnini **soʻzma-soʻz** yozib
   qoʻying va vaqtini belgilang.
3. Hafta oxirida har bir xatoni M24-002 jadvalidagi **kodga** moslashtiring.

**Kutilgan natija:** xatolarning koʻpi **420** (kutish) yoki **403** (suhbatdosh)
boʻlib chiqadi — ya’ni «ilova buzilgan» degan taxmin koʻpincha notoʻgʻri.
**Qanday tekshiriladi:** daftarda kamida bitta yozuv boʻlsa, mashq bajarilgan.
**Qaytarish:** hech narsa oʻzgarmaydi (T0).

---

## Boshlangʻich — «Kod qayerdan keladi» tekshiruvi (xavfsiz variant)

**Maqsad:** M24-003 ni oʻz koʻzingiz bilan tasdiqlash — **kirmasdan**.

1. Boshqa qurilmada Telegram ochiq boʻlsa, **«Telegram»** nomli xizmat chatini oching.
2. Oʻtmishda kelgan xizmat xabarlariga qarang: ular `42777` raqamli, **tasdiqlangan**
   chatdan kelganini koʻrasiz (M24-020). [E2|SRC-004]
3. **Hech qanday kod soʻramang va hech narsa yozmang** — bu faqat kuzatish (T0).

**Kutilgan natija:** rasmiy xizmat chatining koʻrinishini **oldindan** bilib qoʻyasiz;
firibgar yozsa, farqni darhol sezasiz.
**Nega muhim:** Telegram **hech qachon** 2SV paroli yoki kodni soʻramaydi. [E2|SRC-004]

---

## Oʻrta — «Bildirishnoma qavatlarini ajratish»

**Maqsad:** muammo qaysi qavatda ekanini **aniqlash** (tuzatish emas).

1. Oʻzingizga test xabari yuboring: Saqlangan xabarlar → bildirishnoma kelmaydi
   (bu normal). Shuning uchun **boshqa qurilmadan** oʻzingizga yozing yoki doʻstingizdan
   soʻrang.
2. Telefon ekrani **qulflangan** holatda sinab koʻring — ba’zi muammolar faqat
   shunda koʻrinadi.
3. Bildirishnoma kelmasa, uch qavatni **ketma-ket** tekshiring (M24-012):
   Telegram sozlamasi → tizim sozlamasi → quvvat/autostart.
4. Androidda ishlab chiqaruvchi Huawei yoki Xiaomi boʻlsa — rasmiy yoʻlni oching va
   Telegram roʻyxatda **bor-yoʻqligini** koʻring. [E2|SRC-004]

**Kutilgan natija:** aybdor qavat aniqlanadi.
**Qaytarish:** faqat kuzatish; oʻzgartirish qilsangiz (T1) har biri bitta kalit.

---

## Oʻrta — «Slowmode ni xavfsiz koʻrish»

**Maqsad:** `SLOWMODE_WAIT_X` ni haqiqiy koʻrish, hech kimni bezovta qilmasdan.

1. **Oʻzingiz admin boʻlgan** test guruhida slowmode ni yoqing (M05). · **T1**
2. Oʻzingizga ketma-ket ikki xabar yuboring.
3. Ikkinchisida ilova **qancha soniya** kutish kerakligini aytadi. [E2|SRC-052]
4. Slowmode ni oʻchirib qoʻying. · **T1**

**Kutilgan natija:** «kuting» xatolari **cheklov emas, sozlama** ekani koʻrinadi
(M24-011).
**Ogohlantirish:** boshqa odamlarning guruhida bu mashq **qilinmaydi**.

---

## Ilgʻor — «Seans tasdigʻini sinash» (xavfsiz, bitta qurilmada)

**Maqsad:** M24-018 ni koʻrish: yangi kirishda boshqa qurilmalarga **ogohlantirish**
kelishi.

**Shart:** sizda **ikkinchi** qurilma yoki Desktop boʻlishi kerak va siz allaqachon
unda kirgan boʻlishingiz kerak. **Yangi seans ochish — T2**, shuning uchun bu mashqni
faqat oʻzingiz xohlasangiz bajarasiz.

1. Mavjud qurilmada Telegramni ochiq qoldiring.
2. Boshqa (oʻzingizning) qurilmada kirsangiz, birinchi qurilmada **«bu sizmi?»**
   bannerini koʻrasiz. [E2|SRC-059]
3. **«Ha»** deb tasdiqlang (bu sizning seansingiz).
4. E’tibor bering: **hech narsa qilmasangiz** ham seans **avtomatik** tasdiqlanadi —
   shuning uchun bu bannerni e’tiborsiz qoldirmaslik kerak. [E2|SRC-059]

**Kutilgan natija:** xavfsizlik mexanizmining ishlashini koʻrasiz va kelgusida notanish
banner chiqsa **«Yoʻq»** bosishni bilasiz.

---

## Ilgʻor — «Qoʻllab-quvvatlashga murojaat qoralamasi»

**Maqsad:** murojaatni **yuborishdan oldin** toʻgʻri yozishni oʻrganish.

1. [`solutions/08`](solutions/08_qollab_quvvatlash.md) dagi jadvaldan **qaysi kanal**
   kerakligini aniqlang.
2. Qoralamani Saqlangan xabarlarda yozing: qurilma, OS, ilova versiyasi, aniq xato
   matni, qachon boshlangan, nimani sinab koʻrgansiz.
3. Qoralamani **qayta oʻqing** va tekshiring: ichida **kod, parol yoki tiklash
   ma’lumoti yoʻqmi?** Bor boʻlsa — **oʻchiring** (H1).
4. Yuborishni **siz** hal qilasiz; `telegram.org/support` formasiga shaxsiy
   ma’lumotni **siz** kiritasiz (H7). [E2|SRC-060]

**Kutilgan natija:** bitta, toʻliq, sir ichmagan murojaat.
