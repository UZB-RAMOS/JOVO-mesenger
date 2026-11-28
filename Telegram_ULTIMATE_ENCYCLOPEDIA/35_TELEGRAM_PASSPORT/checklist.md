# M35 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-27 · **Partiya:** B7 (5/5 — **oxirgi**)
**§11.3 mustaqil review:** talab qilinadi — pastga qarang

- [x] Har seed uchun karta yoki qayd — **9/9 seed qoplandi**
  - [x] Passport nima → M35-001
  - [x] Shifrlash dizayni → M35-009 … M35-013, M35-017
  - [x] Hujjat turlari → M35-006 (**13** tur + maydonlar jadvali)
  - [x] Xizmatlar qanday soʻraydi → M35-003 … M35-007
  - [x] Bot API `PassportData` → M35-018
  - [x] **Funksiya hali amaldami** (§15 ning alohida talabi) → **M35-002**
  - [x] Verifikatsiya belgilari va **uchinchi tomon** verifikatsiyasi † → M35-019 … M35-022
  - [x] Yosh / shaxs tekshiruvi † → **M35-024** (manfiy natija)
  - [x] Scam / fake yorliqlari → **M35-023** (manfiy natija)
- [x] **VR-056 oldindan tekshiruvi:** registrda `module=M35` → **0**,
      `used_in_modules` da M35 → **0**. M35 **haqiqatan** boʻsh sahifadan
      boshlandi (M34 dan farqli); Passport boshqa modullarda faqat **stub**
      (M21-013, M02-023)
- [x] **Takrorlanish tekshiruvi (§10):** sarlavhada chegara jadvali;
      E2E umumiy qamrovi **M02-023** da qoldi, 2SV protokoli **M34-015** da,
      «frozen» akkaunt **M24-008** da, tahdid modeli **M45** da
- [x] Platforma matritsasi: **krossplatforma da’vo yoʻq** — modul API va
      qoida darajasida; interfeys koʻrinishi **NOT VERIFIED** (M35-026 #6)
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat `NOT VERIFIED`**
      ichida (**7** band, M35-026 da jadval bilan)
- [x] **VR-059 qoidasi qoʻllanildi:** uchta manfiy natija **qidirilgan
      atamalar** bilan yozildi — bekor qilish (**7** atama), SCAM/FAKE
      (**10** atama), yosh/shaxs (**14** atama)
- [x] **VR-053 qoidasi:** har sahifa uchun hajm va oʻqilgan oraliq qayd
      etildi. **Qisqartma yana xato berdi:** `bots/api` uchun vosita
      «PassportData: Absent» dedi — **inkor etildi**, boʻlim soʻzma-soʻz
      topildi (shu naqsh **ikkinchi marta**)
- [x] Limitlar registrda: **LIM-177 … LIM-189** (13 yozuv; LIM-188 va LIM-189 mustaqil review dan keyin)
- [x] Manbalar registrda: **SRC-104 … SRC-111** (8 yangi; SRC-108…SRC-111 mustaqil review dan keyin — VR-061; SRC-105 va
      SRC-106 **havoladan** olindi — VR-044); SRC-097, SRC-004, SRC-058,
      SRC-015 **qayta ishlatildi**
- [x] Hujjatdagi **uch nomuvofiqlik** §5.7 boʻyicha **ikkisi ham** yozildi
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar: **4 ta**, hammasi **hujjatsiz va arizasiz**; ikki mashq
      loyihaga **E1** keltirishi va M35-026 ning 2 va 7-bandlarini yopishi
      mumkin
- [x] Quiz: **12 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: VR-056 oldindan tekshiruvi, metodologiya
      jadvali, **faollik signallari**, tasdiqlangan roʻyxat, 7 bandli
      NOT VERIFIED (**qidirilgan atamalar bilan**), nomuvofiqliklar,
      oʻqilmagan havolalar
- [ ] Skrinshotlar — **yoʻq va boʻlmaydi**. Sabab: Passport maydonlarini
      ochish **hujjat ma’lumotini** koʻrsatadi (**H1**, `[DOC-ONLY]`).
      Bu modulda skrinshot **taqiqlangan**, «olinmadi» emas
- [ ] **§11.3 MUSTAQIL REVIEW** — bajarilishi shart
- [ ] QA Q1–Q12 — modul oxirida
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

## §11.3 — mustaqil review doirasi

M35 promptning review talab qiladigan oltita modulidan biri
(02, 27, 29, 34, **35**, 45). Tekshiruvchiga alohida diqqat kerak:

1. **Sonlar:** 13 tur · 10 MB · 32–255 · 32 bayt / 239 · 100 000 · 8 va
   32 bayt tuz · 8 bayt barmoq izi · kalit 32 / IV 16 · `v=1` · 2/7
   platforma · 2 maqola · 1 Wikipedia.
2. **Atribusiya:** `api/passport` ↔ `passport/encryption` ↔ `telegram.org/verify`
   ↔ `bots/api` — toʻrt manba oʻrtasida chalkashlik ehtimoli yuqori.
3. **Eng muhim foydalanuvchi da’vosi:** «parol oʻchirilsa **hammasi
   yoʻqoladi**» — soʻzma-soʻz tekshirilishi kerak.
4. **Manfiy natijalar (eng xavfli yoʻnalish):** M35-015, M35-023, M35-024 —
   ular **haqiqatan** yoʻqmi, yoki **bor** va oʻtkazib yuborilganmi?
   (M34 da aynan shu yoʻnalishda **bitta** xato topilgan edi — F1.)
5. **M35-002 ning ehtiyotkor xulosasi** — «tirik, lekin faol qoʻllab-
   quvvatlanishi aytib boʻlmaydi» — haddan oshmaganmi yoki yetarlimi?
6. **Verifikatsiya chegaralari:** «not an endorsement» · «Only Telegram» ·
   nom qotishi — uchtasi ham soʻzma-soʻzmi?

## Bu modulning xususiyati

**Uch manfiy natija — modulning asosiy hissasi.** Oʻqilgan rasmiy
sahifalarda **yoʻq** ekani tasdiqlangan uch narsa: **xizmat ruxsatini
bekor qilish** · **SCAM/FAKE yorliqlarining ta’rifi** · **yosh/shaxs
tekshiruvi**. Uchtasi ham **qidirilgan atamalar** bilan yozildi, ya’ni
ular dalil sifatida ishlatilishi mumkin.

**Eng muhim foydalanuvchi fakti:** «If the password is disabled, **all**
Telegram Passport data is **lost**» (M35-010). Bu M02-015 (2SV
sozlamasi) kartasida **koʻrinmaydi** — shuning uchun bu yerda alohida
ogohlantirish sifatida yozildi va M02 ga bogʻlandi.

**Eng muhim amaliy ogohlantirish:** Passport orqali berilgan hujjat
**qaytarib olinmaydi** — «bekor qilish» mexanizmi hujjatlanmagan va
ma’lumot **xizmatda** qoladi (M35-015).

**Eng koʻp chalkashtiriladigan joy:** Passport va verifikatsiya —
**butunlay boshqa** narsalar; hamda rasmiy koʻk belgi va **uchinchi
tomon ikonkasi** — ular ham boshqa («Only Telegram»).

## Krossmodul ulanishlar
M02-015 (2SV — **parol xavfi**), M02-023 (E2E qamrovi) ·
M21-013 (API lar jadvali) · M34-015/016 (SRP, **bir xil** 100 000
iteratsiya), M34-023 (nonce taqqoslashi), M34-031 (Gateway — raqam
tasdiqlash) · M24-007/008 (limited/frozen) · M38 (ishonch signallari) ·
M39 (ma’lumotni oʻchirish) · M07/M42 (bot tomoni, `verifyuser`) ·
M41/M48 (ochiq kod — E3 nomzodi) · M45 (tahdid modeli, fishing).
