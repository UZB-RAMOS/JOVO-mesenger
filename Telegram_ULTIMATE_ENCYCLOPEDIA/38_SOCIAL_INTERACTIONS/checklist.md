# M38 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-28 · **Partiya:** B8 (3/5)

- [x] Har seed uchun karta yoki qayd — **12/12 seed qoplandi**
  - [x] Izohlar va treadlar → **M38-001 … M38-008** (uy moduli)
  - [x] Mentionlar → **M38-009 … M38-011** (uy moduli)
  - [x] Hashtaglar · **cashtag †** → **M38-012** (cashtag **FAQ da ham yoʻq**)
  - [x] Jamoalar (guruh + topic + kanal) → **M38-013, M38-014**;
        topiclar → **M05** (stub, M38-015)
  - [x] **Kanalga shaxsiy xabar †** → **M38-016** (Direct Messages,
        Stars haqi, Suggested Posts)
  - [x] Referal/invayt havolalari → **M05** (stub)
  - [x] **Ommaviy post qidiruvi †** → **M15**; indeksda **havola yoʻq**
        (M38-012 da qayd etildi)
  - [x] Oʻxshash kanallar → **M15** (stub, M38-023 + Premium farqi)
  - [x] Moderatsiya (antispam) → **M38-017**
  - [x] Bloklash va shikoyat `[DOC-ONLY]` → **M38-018**, **M38-019**
  - [x] Ishonch signallari → **M38-020** (fakt-tekshiruv, **yangi uy**),
        **M38-021** (scam/fake/verified → M35 stub),
        **M38-022** (himoyalangan kontent, **yangi uy**)
  - [x] Ijtimoiy maxfiylik → **M02** (stub) · **Raqamli farovonlik †** →
        **M38-024: NOT FOUND**
- [x] **VR-056 oldindan tekshiruvi:** `module=M38` → **0** limit;
      **SRC-106 va SRC-109 allaqachon** M38 ni koʻrsatib turgan edi
      (M35 yozgan) → **qayta ishlatildi**
- [x] **VR-061 — uch qatlam**, va bu safar **teskari natija**: FAQ bor,
      API yoʻq (jamoalar). `references.md` §6.1 da tushuntirildi
- [x] **VR-053 — dalil sifati eng yuqori:** sakkizta API sahifasi
      **toʻliq**, FAQ **99,95 % verbatim** (133 187 belgidan faqat ≈66
      tasi oʻqilmadi). Shuning uchun manfiy xulosalar **kuchli**
- [x] **VR-059 — har «topilmadi» qidirilgan atamalar bilan**: **8** band
      (`references.md` §5), shundan **bittasi NOT FOUND** (farovonlik)
- [x] **VR-062 qoʻllandi:** `invert_media` naqshi kabi, bu yerda ham
      «hujjat jim» ≠ «funksiya kuchli» — himoyalangan kontent **mijozga
      qoʻyilgan qoida** sifatida yozilgan (M38-022)
- [x] **Takrorlanish tekshiruvi (§10):** sarlavhada chegara jadvali;
      **toʻqqiz** stub (M02, M05, M06, M15, M17, M24, M26, M27, M35) —
      scam/fake/verified **takrorlanmadi**, M35 ga yoʻnaltirildi
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat
      `NOT VERIFIED`** ichida (**7** band + 1 NOT FOUND)
- [x] Limitlar registrda: **LIM-206 … LIM-211** (6 yozuv; beshtasi
      **konfiguratsiya kaliti**, bittasi haqiqiy son — **80 ms**)
- [x] Manbalar: **SRC-120 … SRC-127** (8 yangi, hammasi **indeksdan**
      olindi — VR-044); SRC-004, SRC-106, SRC-109, SRC-119 qayta ishlatildi
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar: **4 ta** — hammasi **faqat oʻqish** yoki kuzatish;
      **3-mashq** «qaysi qatlamda yoʻq» koʻnikmasini oʻrgatadi,
      **4-mashq** hujjatning **jimligini** oʻlchashni koʻrsatadi
- [x] Quiz: **10 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: VR-056 · hajm/oraliq jadvali · uch qatlam ·
      16 tasdiqlangan da’vo · 8 bandli daftar · ikki metodologik xulosa ·
      **oʻqilmagan narsalar roʻyxati**
- [ ] Skrinshotlar — **yoʻq**: izohlar va bloklanganlar roʻyxati
      **boshqa odamlarning** ismlarini koʻrsatadi (H7); izoh yozish T2,
      bloklash/shikoyat T3
- [ ] QA Q1–Q12 — modul oxirida
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

## Bu modulning xususiyati

**Eng muhim texnik topilma:** kanal izohlari **alohida mexanizm emas** —
bu **bogʻlangan guruhga avto-forward qilingan postning treadi**. Shundan
uchta amaliy natija kelib chiqadi: izohlar **guruhda** yashaydi; bitta
postning izohini **forward xabarini oʻchirib** yopish mumkin; izoh
yozgan odam **guruh a’zosi boʻlmasa ham** mention roʻyxatiga tushadi
(M38-004, M38-006, M38-011).

**Eng muhim maxfiylik topilmasi:** muhokama guruhini ulash **guruh
tarixini ochishni talab qiladi** (`togglePreHistoryHidden` **oldin**
chaqiriladi) — bu sozlama emas, **shart** (M38-005).

**Eng muhim metodologik topilma:** **jamoalar** — M36 ning **teskarisi**.
FAQ **tushuntiradi**, API indeksida esa **havola yoʻq**. Ikki holatni
bir xil soʻz bilan atash **ma’lumot yoʻqotadi** (M38-014).

**Eng halol qayd:** `api/content-protection` da **bironta ogohlantirish
yoʻq**, asosiy jumla esa **mijozga** qaratilgan. Shuning uchun himoyaning
**kuchi** haqida da’vo qilinmadi — bu **M45** ga qoldirildi (M38-022).

## Krossmodul ulanishlar
M02 (bloklash va maxfiylik sozlamalari) · M03 (javob berish, matn
entitylari) · M05 (topiclar, admin jurnali, invayt havolalari,
`toggleJoinToSend`) · M06 (kanal, Direct Messages, Suggested Posts) ·
M12 (story bloklash roʻyxati, story himoyasi) · M15 (oʻxshash kanallar,
qidiruv) · M17 (mention bildirishnomalari, `@replies`) ·
M24 (cheklangan akkaunt, shikoyat natijasi) · M26 (reaksiyalar) ·
M27 (Stars haqi) · M35 (scam/fake/verified, verifikatsiya) ·
M45 (himoyalangan kontentning tahdid modeli).
