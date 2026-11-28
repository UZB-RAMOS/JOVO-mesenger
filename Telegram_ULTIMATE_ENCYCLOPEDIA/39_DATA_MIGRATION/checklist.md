# M39 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-28 · **Partiya:** B8 (4/5)

- [x] Har seed uchun karta yoki qayd — **11/11 seed qoplandi**
  - [x] **Maʼlumot eksporti (Desktop)** → M39-001 … M39-005
        (menyu yoʻli, takeout bayroqlari, oʻrash, limitlar)
  - [x] **Import †** → M39-006 … M39-008 (oqim + **uch manfiy natija**)
  - [x] Zaxira strategiyasi (bulutda nima, lokalda nima) → M39-015,
        M39-024, M39-025 · xotira tomoni → **M09**
  - [x] Maʼlumot koʻchirish huquqi → M39-020 · **EU DSA †** → **M39-021**
        (sahifa **mavjud**, † seed **tasdiqlandi**)
  - [x] Yangi qurilmaga oʻtish → M39-025
  - [x] **Oddiy guruh → supergruppa migratsiyasi** → M39-009 … M39-011,
        M39-013
  - [x] Bot/kanal egaligini oʻtkazish `[DOC-ONLY]` → **M39-012**
  - [x] Maʼlumot saqlash va oʻchirish oqibatlari `[DOC-ONLY]` →
        M39-014 … M39-018
  - [x] **`tdata` nima (hech qachon oʻqilmaydi)** → **M39-024** (H1)
  - [x] Sinxronlangan kontaktlarni oʻchirish → **M36-020** (stub)
  - [x] Xotira tozalash → **M09** (stub)
- [x] **VR-056 oldindan tekshiruvi:** `module=M39` → **0** limit;
      **SRC-006 allaqachon** M39 ni koʻrsatardi, **SRC-017** ham registrda
      edi → ikkalasi **qayta ishlatildi**. **Takroriy limit tekshiruvi
      ham bajarildi**: 48 soat (LIM-175/176) va 200 000 (LIM-001)
      **yangidan yozilmadi**
- [x] **Toʻrt qatlam oʻqildi:** foydalanuvchi (FAQ) · **huquqiy**
      (privacy, tos) · API (takeout, import, channel) · **hudud**
      (tos/eu-dsa). Huquqiy qatlam bu modulda **eng koʻp** javob berdi
- [x] **VR-053:** sakkizta manbadan **yettitasi toʻliq**, FAQ **99,95 %
      verbatim**. Qisqartma **ishlatilmadi**
- [x] **VR-059 — har manfiy xulosa qidirilgan atamalar bilan:** **6**
      band + FAQ dagi **6** ta soʻz (`export`, `import`, `tdata`,
      `retention`, `supergroup`, `deleted forever`)
- [x] **YANGI QOIDA VR-066 — til va hudud qatlami:** bir xil savolga
      **oʻzbekcha** va **inglizcha** sahifalar **boshqa-boshqa** javob
      beradi (GDPR/DSA misoli). Xulosaga endi **til** ham qoʻshiladi
- [x] **H15 halolligi:** `telegram.org/privacy` **ingliz tilida
      ochilmadi** (`?setln=en` bir xil matn qaytardi) — barcha iqtiboslar
      **oʻzbekcha** ekani va inglizcha matn **tekshirilmagani** kartada
      ham, `references.md` da ham **ochiq** yozildi
- [x] **H1 bajarildi:** `tdata` **ochilmadi, roʻyxatlanmadi,
      nusxalanmadi**; «koʻchirish uchun `tdata` ni nusxalang» degan
      maslahat **berilmadi**
- [x] **Takrorlanish tekshiruvi (§10):** sarlavhada chegara jadvali;
      **yetti** stub (M02, M03, M05, M06, M09, M19, M36) — xabar
      oʻchirish oynalari **M03** ga, chat turlari **M05/M06** ga
      yoʻnaltirildi
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat
      `NOT VERIFIED`** ichida (**6** band)
- [x] Limitlar registrda: **LIM-212 … LIM-218** (7 yangi) +
      **3 qayta ishlatilgan** (LIM-001, LIM-175, LIM-176)
- [x] Manbalar: **SRC-128 … SRC-131** (4 yangi; `tos/eu-dsa` **soft-404
      emasligi** alohida tekshirildi); SRC-004, SRC-006, SRC-017,
      SRC-119 qayta ishlatildi
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor + §5.5 shtampi
- [x] Mashqlar: **4 ta** — **1-mashq** eksport oynasini **ochib oʻqishni**
      (yubormasdan) oʻrgatadi va O-09 qarzini yopishi mumkin;
      **3-mashq** til qatlamini sinaydi; **4-mashq** eksport tuzogʻini
      qogʻozda hisoblatadi
- [x] Quiz: **10 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: VR-056 · hajm jadvali · **toʻrt qatlam** ·
      17 tasdiqlangan da’vo · 6 bandli daftar · ikki metodologik xulosa ·
      **oʻqilmagan narsalar**
- [ ] Skrinshotlar — **yoʻq**: eksport oynasi chat nomlarini koʻrsatadi
      (H7), eksportning oʻzi **T2**, `tdata` esa **H1**
- [ ] QA Q1–Q12 — modul oxirida
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

## Bu modulning xususiyati

**Eng amaliy topilma (oʻzbek oʻquvchisi uchun):** Oʻzbekistondan
roʻyxatdan oʻtgan foydalanuvchining maʼlumoti **Niderlandiyadagi**
data-markazlarda saqlanadi, shifrlash kalitlari esa «**turli
yurisdiksiya hududlaridagi**» boshqa markazlarda (M39-019).

**Eng oson eʼtibordan qoladigan tuzoq:** eksportda `message_megagroups`
ni `message_chats` bilan **birga** qoʻymasangiz, **ilgari oddiy guruh
boʻlgan** supergruppalar **tushib qoladi** (M39-004).

**Eng muhim «yarim haqiqat» tuzatildi:** «akkauntni oʻchirsam hammasi
oʻchadi» — **notoʻgʻri**. Oʻchadigani **sizning** nusxangiz;
suhbatdoshlarda «their **copy** of the messages» **qoladi** (M39-015).

**Eng muhim yangi qoida (VR-066):** qatlam endi **til va hudud**
boʻyicha ham boʻlinadi — inglizcha FAQ da «What about **GDPR**?»
sarlavhasi **bor**, oʻzbekcha Maxfiylik siyosatida esa GDPR ham, DSA ham
**umuman yoʻq**, DSA uchun esa **alohida sahifa** mavjud (M39-021,
M39-022).

**Eng halol qayd:** Maxfiylik siyosatini **ingliz tilida oʻqib
boʻlmadi** — `?setln=en` **bir xil oʻzbekcha** matn qaytardi, shuning
uchun barcha iqtiboslar **oʻzbekcha** va inglizcha matn
**tekshirilmagan** (M39-023).

## Krossmodul ulanishlar
M01 (akkaunt oʻchirish, raqam almashtirish) · M02 (2SV, faolsizlik
muddati, maxfiylik) · M03 (xabar oʻchirish oynalari, LIM-175/176) ·
M05 (guruh turlari, 200/200 000, invayt havolalari) · M06 (kanal
egaligi) · M09 (xotira, kesh, fayl hajmi) · M19 (`tdata`, Desktop
eksporti) · M21 (API va `invokeWithTakeout`) · M24 (akkauntni qaytarib
boʻlmasligi) · M30/M38 (DSA shikoyati va moderatsiya) ·
M36-020 (sinxronlangan kontaktlar) · M41 (data-markazlar) ·
M45 (maʼlumot joylashuvi va metamaʼlumot tahdid modeli).
