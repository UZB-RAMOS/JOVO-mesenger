# M33 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-27 · **Partiya:** B7 (3/5)

- [x] Har seed uchun karta yoki qayd — **10/10 seed qoplandi**
  - [x] Interfeys til paketlari → M33-002 … M33-008
  - [x] Tarjima platformasi † (**URL havoladan olindi**) → M33-020, M33-022
  - [x] Xabar tarjimasi → M33-010, M33-011
  - [x] Avtotarjima va butun chat tarjimasi † (**Premium doirasi tekshirildi**) → M33-012, M33-013, M33-016
  - [x] «Tarjima qilinmasin» tillari → M33-014 (**API maydoni hujjatlanmagan**)
  - [x] Bot API `language_code` → M33-017, M33-018, M33-019
  - [x] MTProto til paketi metodlari † → M33-002 (**sxemadan**, maqola yoʻq)
  - [x] Oʻngdan chapga (RTL) qoʻllab-quvvatlash → M33-009
  - [x] Oʻzbek lokalizatsiyasi va hissa qoʻshish † → M33-021, M33-023
  - [x] Ovozli transkripsiya → **M22-002** (stub, takrorlanmadi)
- [x] **Takrorlanish tekshiruvi (§10):** modul sarlavhasida M16/M22 bilan
      chegara **jadval** bilan yozildi; «ikki qatlam» farqi alohida
      tushuntirildi; M22-011/M22-012 va M16-015 ga stub berildi
- [x] Platforma matritsasi: **krossplatforma da’vo yoʻq** — modul API va
      platforma darajasida; UI yoʻllari berilmadi
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat `NOT VERIFIED`**
      ichida (16 band, `references.md` da **ikki jadval** bilan sanalgan)
- [ ] Skrinshotlar — **yoʻq**: platformaga kirilmadi (T2/H1), interfeys tili
      oʻzgartirilmadi (H3). Brauzerda faqat **ommaviy** sahifa koʻrildi va
      skrinshot **olinmadi** (shaxsiy ma’lumot yoʻq, lekin kerak ham emas)
- [x] Limitlar registrda: **LIM-150 … LIM-153** (4 **yangi** yozuv)
- [x] Mavjud limitlar qayta ishlatildi: **LIM-056, LIM-057, LIM-058** (tarjima taklifi shartlari — M22 da allaqachon roʻyxatga olingan, takroriy qator **oʻchirildi**, VR-056) va **LIM-117**
      (`channel_autotranslation_level_min` = 3) — takroriy qator **yaratilmadi**
- [x] Manbalar registrda: **SRC-096, SRC-097, SRC-098**; SRC-057 qayta oʻqildi
- [x] **VR-053 qoidasi qoʻllanildi:** uch katta sahifa uchun oʻqilgan belgi
      oraligʻi qayd etildi; `bots/api` da **43 belgi** oʻqilmagani halol yozildi
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar: **4 ta** (3 bosqich + ixtiyoriy), har birida kutilgan natija
      va tekshirish usuli; **hisobga kirmaydigan** va **tilni
      oʻzgartirmaydigan** shaklda yozildi
- [x] Quiz: **10 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: metodologiya jadvali, manfiy natija,
      tasdiqlangan roʻyxat, **16 bandli NOT VERIFIED**, oʻzbek tili uchun
      alohida boʻlim, oʻqilmagan havolalar
- [ ] QA Q1–Q12 — modul oxirida yuritiladi
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

## Bu modulning xususiyati

**Ikki qatlamni ajratish** — modulning asosiy hissasi. «Til» Telegramda
**interfeys tili** (til paketi) va **xabar tarjimasi** degan ikki boshqa
tizim; ular turli metodlar, turli Premium shartlari va turli yangilanish
mexanizmlariga ega. Koʻp manbada bu ikkisi aralashtiriladi.

**Eng muhim tuzatish:** «tarjima — Premium funksiyasi» degan tasavvur
**notoʻgʻri**. Matn **hammaga**, uslub (entity) va real vaqt **Premiumga**;
kanal avtotarjimasi esa **umuman** Premiumga bogʻlanmagan (M33-011, M33-016).

**Eng muhim manfiy natija:** til paketi uchun **rasmiy maqola yoʻq**
(M33-001). Texnologiya **sxemadan** olindi — nomlar bor, **proza yoʻq**,
shuning uchun **yetti** band `NOT VERIFIED` (M33-008).

**Ishlab chiquvchi uchun eng amaliy topilma:** Bot API da `language_code`
**ikki joyda ikki xil** formatda — `User` da IETF tag, metodlarda ikki
harfli ISO 639-1. `uz-UZ` ni toʻgʻridan-toʻgʻri berib boʻlmaydi (M33-017).

**Halol qarz:** oʻzbek til paketining holati **aniqlanmadi** — platformaning
tillar roʻyxati hisobga kirishni talab qiladi va kirilmadi (M33-023). Yopish
yoʻli mashq sifatida yozildi.

## Krossmodul ulanishlar
M16-015 (tilni almashtirish) · M22-002/011/012 (transkripsiya, qulaylik) ·
M31-007 (avtotarjima boost darajasi) · M10 (Premium) · M06 (kanal) ·
M07/M42 (bot lokalizatsiyasi) · M11 (biznes javoblar tili) · M14 (emoji
kalit soʻzlari) · M20 (WebK/WebA tarjima loyihalari) · M21 (API shartlari) ·
M40 (RTL va qulaylik) · M41/M48 (mijoz kodi — E3 nomzodi) · M46 (statistika).
