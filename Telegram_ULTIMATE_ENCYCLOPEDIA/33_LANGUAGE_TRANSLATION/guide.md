# M33 — LANGUAGE & TRANSLATION SYSTEMS · qoʻllanma

**Tekshirilgan:** hujjatlar 2026-11-27 · **Dalil:** E2
**Kartalar:** `features.md` (M33-001 … M33-024) · **Manbalar:** `references.md`

> **Doira.** Tilni **almashtirish** — M16-015 da. Bu modul til paketi
> **texnologiyasi**, xabar tarjimasi, Bot API lokalizatsiyasi va rasmiy
> tarjima platformasini yozadi.

---

## Boshlangʻich — ikki «til» ni ajratish

Telegramda «til» soʻzi **ikki boshqa tizimni** anglatadi. Ularni
aralashtirish — bu mavzudagi eng koʻp uchraydigan xato.

| | Interfeys tili | Xabar tarjimasi |
|---|---|---|
| Nima tarjima qiladi | **ilovaning oʻz matnlari** (tugmalar, sozlamalar) | **boshqa odamlarning** xabarlari |
| Qanday keladi | **til paketi** (langpack) | `messages.translateText` soʻrovi |
| Kim tarjima qiladi | **jamoa** — tarjima platformasida | **server** |
| Premium kerakmi | **yoʻq** | matn uchun **yoʻq**, uslub va real vaqt uchun **ha** |
| Qayerda sozlanadi | `Settings › Language` (M16-015) | chat ustidagi taklif yoki chat menyusi |

### Tarjima haqidagi eng koʻp uchraydigan xato

> «Telegramda tarjima — Premium funksiyasi.»

Bu **notoʻgʻri**. Hujjat aniq ajratadi (M33-011):

| Kim | Nimani oladi |
|---|---|
| Premiumsiz | tarjima qilingan **matn** |
| Premium | matn **+ uslub** (qalin, kursiv, havolalar) **va** real vaqtli rejim |

Bundan tashqari **kanal avtotarjimasi** umuman Premiumga bogʻlanmagan: kanal
uni yoqsa, tarjima **barcha** obunachilarga, Premiumsizlarga ham ishlaydi
(M33-016). Hujjatda tasvirlangan **yagona** Premiumsiz avtomatik tarjima —
shu.

### Tarjima taklifi qachon chiqadi
Mijoz tilni **qurilmaning oʻzida** aniqlaydi (matn serverga **yuborilmaydi**)
va taklif **uch shart** bir vaqtda bajarilganda chiqadi (M33-013):

- kamida **8** xabar tahlil qilingan;
- tili aniqlangan ulush kamida **35%**;
- aniqlanganlar ichida chet tilidagilar kamida **65%**.

«Chet tili» = tizim tili **emas** + ilova tili **emas** + siz chiqarib
tashlamagan til.

**Eslatma:** bu mantiq faqat **Premium** akkauntda ishlaydi.

---

## Oʻrta — til paketi qanday ishlaydi

### Nega ilovani yangilamasdan tarjima oʻzgaradi
Tarjima platformasi «no updates required» deb yozadi (M33-020) — va buning
mexanizmi til paketidir:

1. mijoz `langpack.getLangPack` bilan paketni oladi;
2. keyin faqat **oʻzgarishlarni** oladi: `langpack.getDifference` +
   `from_version` (M33-002, M33-006);
3. server `updateLangPack` yuboradi — yoki farq juda katta boʻlsa
   `updateLangPackTooLong`, va mijoz paketni **qaytadan** oladi.

Ya’ni **ilova** emas, **til paketi** yangilanadi.

### Har til haqida nima ma’lum
`langPackLanguage` obyekti (M33-003) **toʻliqlik darajasini** ham beradi:

| Maydon | Nima uchun qiziq |
|---|---|
| `official` / `beta` | til rasmiymi yoki sinovdami |
| `rtl` | oʻngdan chapga yoziladimi |
| `strings_count` | paketda **nechta** qator bor |
| `translated_count` | **nechtasi** tarjima qilingan |
| `translations_url` | tilning platformadagi sahifasi |
| `native_name` | tilning **oʻz** nomi |

Shu ikki son (`strings_count` va `translated_count`) — «bu til qanchalik
tayyor?» degan savolning **yagona rasmiy** javobi.

### Koʻplik shakllari
Bitta qatorda **oltita** shakl boʻlishi mumkin: `zero`, `one`, `two`, `few`,
`many` (hammasi **ixtiyoriy**) va `other` (**majburiy**) — M33-005.

Qaysi shakllar kerakligini tilning `plural_code` i belgilaydi. Mijoz
shaklni **qanday** tanlashi esa hujjatlanmagan (M33-008).

### Tarjima qilinmaydigan tillar — nozik joy
Ikki narsani aralashtirmaslik kerak (M33-014, M33-015):

| Sozlama | Nimaga ta’sir qiladi | API da bormi |
|---|---|---|
| «Bu tilni tarjima qilmaslik» | **til** | maydon nomi **hujjatlanmagan** |
| `translations_disabled` | **butun chat** | **bor** — `togglePeerTranslations` |

Ikkinchisi muhim xususiyatga ega: u serverda saqlanadi va **barcha
qurilmalarga** tarqaladi, ya’ni bir joyda rad etsangiz, boshqa qurilmada
taklif qayta chiqmaydi.

---

## Ilgʻor — bot lokalizatsiyasi va qarzlar

### Bot ishlab chiquvchilari uchun eng muhim ogohlantirish
Bot API da `language_code` **ikki joyda ikki xil** formatda (M33-017):

| Qayerda | Format | Misol |
|---|---|---|
| `User.language_code` | **IETF language tag** | `uz-UZ` boʻlishi mumkin |
| Metod parametrlari | **ikki harfli ISO 639-1** | `uz` |

> Shuning uchun foydalanuvchidan kelgan qiymatni `setMyCommands` ga
> **toʻgʻridan-toʻgʻri berib boʻlmaydi** — avval `uz-UZ` dan `uz` ajratib
> olinadi. Hujjat bu ziddiyatni **izohlamaydi**.

### Buyruqlar qanday tanlanadi
Telegram **birinchi topilgan** roʻyxatni qaytaradi va har bosqichda **avval
tilli**, keyin **tilsiz** variantni tekshiradi. Shaxsiy chatda **6** qadam,
guruhda **12** qadam (M33-018).

**Amaliy natija:** `botCommandScopeDefault` ni til bilan **bir marta**
qoʻyish koʻp holatda yetarli — u zanjirning oxirgi ikki bosqichi.

**Bot profilini ham lokalizatsiya qilish mumkin:** nom, tavsif va qisqa
tavsif har til uchun alohida; **boʻsh satr** yuborish shu til uchun maxsus
qiymatni **oʻchiradi** (M33-019).

### Rasmiy tarjimon boʻlish
FAQ toʻrt talab qoʻyadi (M33-021): `@TelegramAuditions` ga murojaat ·
tilning **inglizcha** nomi bilan hashtag (oʻzbek tili uchun **#Uzbek**) ·
platformadagi iboralarga **havolalar** · va «read the **Style Guide**
carefully **before** you apply».

Style Guide beshta tamoyilga asoslanadi: **Consistent · Natural · Default ·
Beautiful · MUST FIT** (M33-022). Oxirgisi eng qiyini — matn ajratilgan
joyga **sigʻishi shart**, aks holda kesiladi («Like thi…»).

**Oʻzbek tili uchun:** oʻzbekcha atamalar inglizchadan koʻpincha uzunroq
(«Sozlamalar» ← «Settings»), shuning uchun 5-tamoyil eng koʻp mehnat talab
qiladi.

### Oʻzbek tilining holati — halol javob
**Aniqlanmadi** (M33-023). Platformadagi tillar roʻyxati «Other languages…»
ostida yashirilgan va u **hisobga kirishni** talab qiladi; loyiha qoidasi
boʻyicha foydalanuvchi hisobiga kirilmaydi (H1, T2).

**Bilganimiz:** `telegram.org/faq` **veb-sahifasi** oʻzbek tilida bor
(`?setln=uz`, «Oʻzbek»). **Lekin** veb-sahifa tili va **ilova** til paketi —
ikki boshqa narsa.

**Qanday aniqlash mumkin:** ilovada `Settings › Language` roʻyxatini
**oʻqish** (T0 kuzatuv), yoki `langpack.getLanguages` natijasida
`lang_code = uz` qatorini topish — u yerda `official`, `beta`,
`strings_count` va `translated_count` **hammasi** boʻladi. Ikkisi ham
`practical_examples.md` da mashq sifatida yozilgan.

### Nima hujjatlanmagan (bu modulning qarzlari)
**Sxemada proza yoʻq** (M33-008) — shuning uchun yettita band
`NOT VERIFIED`:

1. `lang_pack` qiymati nima boʻlishi kerak;
2. `base_lang_code` meros mexanikasi;
3. mijoz koʻplik kategoriyasini **qanday** tanlaydi;
4. `plural_code` qiymatlari;
5. **maxsus / norasmiy** til paketi qoʻllab-quvvatlanadimi;
6. `strings_count` aynan nimani sanaydi;
7. `rtl` flagi interfeysda **nimani** oʻzgartiradi.

Bundan tashqari: `translateText` ning **`tone`** parametri sxemada bor,
lekin tushuntirilmagan (M33-010); real vaqtli tarjimada **guruhlash
chegarasi** yoʻq (M33-012); kanal avtotarjimasida **asl matn** saqlanadimi
aytilmagan (M33-016); va yangi til **qanday** rasmiy maqom olishi
hujjatlanmagan (M33-021).

Bu bandlarning javobi faqat **rasmiy mijoz kodida** (E3) boʻlishi mumkin —
`tdesktop`, `Telegram-iOS`. Bu modulda kod **oʻqilmadi**; nomzodlar —
**M41, M48**.
