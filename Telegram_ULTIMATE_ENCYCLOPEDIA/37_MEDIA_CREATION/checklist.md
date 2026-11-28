# M37 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-28 · **Partiya:** B8 (2/5)

- [x] Har seed uchun karta yoki qayd — **13/13 seed qoplandi**
  - [x] Rasm tahrirchisi → **M37-001** (bor, **asboblari hujjatlanmagan**), M37-002
  - [x] Video tahrirchisi: **qirqish** → M37-008 · **muqova** → M37-009 · **ovozsiz** → M37-010
  - [x] Ovoz yozish → M37-003, **M37-004** (`voice` + `waveform`)
  - [x] Doira video xabar → **M37-006**, M37-007
  - [x] GIF → **M37-011** (ovozsiz MPEG4), M37-012, M37-013, M37-014
  - [x] Spoiler media † → **M37-015** (API da bor, FAQ da **yoʻq**)
  - [x] Oʻz-oʻzini oʻchiradigan media † → **M37-016**, **M37-017**
  - [x] Izoh media ustida † → **M37-018** (*asosiy manfiy topilma*)
  - [x] Media pleyer (tezlik, PiP †) → **M37-019** (uch qatlamda ham **yoʻq**)
  - [x] Drag and drop → **M37-020** (stub →**M19**, egasi M19)
  - [x] Story tahrirchisi → **M12** (stub, M37-021)
  - [x] Stiker yaratish → **M14** (stub, SRC-027 qayta ishlatildi)
  - [x] Media sifati → **M09** (stub; M37-002 da «SD» va «As a file»)
- [x] **VR-056 oldindan tekshiruvi:** `module=M37` → **0** limit;
      `used_in_modules` da M37 → **1** (SRC-027) → **qayta ishlatildi**,
      takroriy SRC **yaratilmadi**
- [x] **VR-061 — UCH QATLAM oʻqildi:** FAQ (SRC-004) · API maqolalari
      (SRC-113, SRC-114) · konstruktor/metod sahifalari (SRC-115…SRC-118).
      Har qatlamning **nima bermagani** `references.md` §3 da jadval bilan
- [x] **VR-053 — qisqartma yana xato berdi:** `api/files` xulosasi
      `ttl_seconds`, `spoiler` va self-destruct ni «yoʻq» dedi; **verbatim
      matn uchalasini ham topdi**. Bu **uchinchi** marta shu naqsh
      (M35, M36, M37) → qoida kuchaytirildi: **manfiy xulosa faqat
      verbatim matndan**
- [x] **VR-059 — har «topilmadi» xulosasi qidirilgan atamalar bilan**:
      jami **9** band (`references.md` §5)
- [x] **Takrorlanish tekshiruvi (§10):** sarlavhada chegara jadvali;
      **sakkiz** stub (M03, M09, M12, M14, M19, M21, M22, M27) — mazmun
      koʻchirilmadi
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat
      `NOT VERIFIED`** ichida (**9** band, M37-022 da jadval bilan)
- [x] Limitlar registrda: **LIM-199 … LIM-205** (7 yozuv)
- [x] Manbalar: **SRC-113 … SRC-119** (7 yangi; SRC-119 — **indeks**,
      VR-044 qoidasi boʻyicha havolalar shundan olindi);
      SRC-004, SRC-027, SRC-056 **qayta ishlatildi**
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar: **4 ta** — hammasi **Saqlangan xabarlarda** yoki **faqat
      oʻqish** rejimida; **2-mashq** 9-qarzni, **4-mashq** 1-qarzni
      yopishi mumkin; **3-mashq** uch qatlamni solishtirishni oʻrgatadi
- [x] Quiz: **10 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: VR-056 tekshiruvi · hajm/oraliq jadvali ·
      uch qatlam · 18 tasdiqlangan da’vo · 9 bandli NOT VERIFIED ·
      **oʻqilmagan qismlar roʻyxati**
- [ ] Skrinshotlar — **yoʻq**: media yuborish **T2**, «View Once» **T3**,
      chatdagi media esa boshqalarning mazmuni (**H7**).
      `image_sources.csv` ga yozuv qoʻshilmadi
- [ ] QA Q1–Q12 — modul oxirida
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

## Bu modulning xususiyati

**Birinchi marta: maydon topildi, sahifa toʻliq oʻqildi — lekin baribir
`NOT VERIFIED`.** `invert_media` bayrogʻi **mavjud**, ikkala sahifada ham
(metod va konstruktor) **bir xil** tavsifga ega, va bu tavsif **faqat
webpage preview** haqida. «Izoh media ustida» iborasi **hech qayerda
yoʻq**. Shuning uchun keng tarqalgan tushuntirish bu loyihada
**qabul qilinmadi** — ehtimollik dalil emas (M37-018).

**Eng muhim texnik tuzatuv:** «GIF» Telegramda **GIF emas** — u
**ovozsiz MPEG4 (h264)**, va yuklangan GIF faylni **server oʻzi**
oʻgiradi (M37-011).

**Eng nozik versiya farqi:** `documentAttributeVideo.duration` ilgari
`int` edi, joriy qatlamda **`double`**; `documentAttributeAudio.duration`
esa **hamon `int`** (M37-007, M37-004).

**Eng foydali amaliy cheklov:** maxsus video muqovasi **oʻz-oʻzini
oʻchiradigan xabarlarda ishlamaydi** — bu hujjatlangan **yagona** oʻzaro
ta’sir (M37-009, M37-017).

## Krossmodul ulanishlar
M03 (izoh matni, albom `grouped_id`, auto-delete) · M09 (sifat, siqish,
xotira, eskizlar) · M12 (story tahrirchisi, video story `preload_prefix_size`) ·
M13 (video qoʻngʻiroq) · M14 (stiker yaratish) · M17 (`media_unread`) ·
M19 (drag and drop, Desktop) · M21 (fayl yuklash mexanikasi) ·
M22 (transkripsiya) · M25 (izoh uzunligi, GIF limiti) · M27 (pullik media) ·
M02 (Maxfiy chat va self-destruct farqi).
