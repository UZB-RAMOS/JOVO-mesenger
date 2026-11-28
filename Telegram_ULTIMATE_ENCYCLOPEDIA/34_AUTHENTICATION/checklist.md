# M34 — Modul tekshiruv roʻyxati

**Holat:** DONE (core, E2) · **Sana:** 2026-11-27 · **Partiya:** B7 (4/5)
**§11.3 mustaqil review:** talab qilinadi — pastga qarang

- [x] Har seed uchun karta yoki qayd — **12/12 seed qoplandi**
  - [x] Kirish kodi kanallari → M34-003, M34-004 (**oʻn** kanal)
  - [x] QR login → M34-012, M34-013, M34-014
  - [x] 2SV (SRP) sharhi → M34-015 … M34-018
  - [x] Passkeylar → M34-019 … M34-023
  - [x] Tiklash → M34-009 (e-pochta), M34-018 (parol)
  - [x] Seanslar → M34-001, M34-010
  - [x] Telegram Login widget va URL authorization → M34-024 … M34-030
  - [x] Mini App `initData` → **M43** (stub, M34-034)
  - [x] Bot deep-link autentifikatsiyasi → M34-028, M34-034
  - [x] API avtorizatsiyasi sharhi (kredensialsiz) → M34-001, M34-011
  - [x] Gateway API † → M34-031, M34-032
  - [x] Login fishingi naqshlari va himoya → M34-033 (**himoyaviy**)
- [x] **VR-056 qoidasi qoʻllanildi:** registr **oldindan** tekshirildi →
      **besh** manba allaqachon M34 ni koʻrsatgan edi; takroriy SRC
      **yaratilmadi** (`references.md` da jadval bilan)
- [x] **Takrorlanish tekshiruvi (§10):** sarlavhada M02/M24/M45/M21 bilan
      chegara jadvali; M02 «qayerda yoqiladi», M34 «ichida nima boʻladi».
      Tasdiqlandi: M02 ning `features.md` fayli SRC-013/SRC-014 ni
      **hech bir joyda keltirmagan** → protokol qatlami takrorlanmaydi
- [x] Dalil teglari: har faktda `[E2|SRC-###]`; **E5 faqat `NOT VERIFIED`**
      ichida (**16** band, M34-035 da jadval bilan; mustaqil review 18 dan 16 ga qisqartirdi)
- [x] Limitlar registrda: **LIM-154 … LIM-174** (21 yozuv)
- [x] Manbalar registrda: **SRC-099 … SRC-103** (5 yangi);
      SRC-013, SRC-014, SRC-054, SRC-059, SRC-087 **qayta ishlatildi**
- [x] **VR-053 qoidasi:** har sahifa uchun hajm va oʻqilgan oraliq qayd
      etildi; `api/config` ning qisqartirilgan qismidan **qiymat olinmadi**
- [x] Qoʻllanma: Boshlangʻich / Oʻrta / Ilgʻor
- [x] Mashqlar: **4 ta**, hammasi **kredensialsiz** va **kirishsiz**;
      fishing mashqi **faqat tanib olish** (H6)
- [x] Quiz: **12 savol** + javob kaliti + izoh
- [x] `references.md` toʻliq: VR-056 oldindan tekshiruvi, metodologiya
      jadvali, **uzilgan havola** topilmasi, tasdiqlangan roʻyxat,
      16 bandli NOT VERIFIED, oʻqilmagan havolalar
- [ ] Skrinshotlar — **yoʻq**. Sabab: butun modul kredensiallar bilan
      ishlaydi (**H1**); `Active sessions` roʻyxatida qurilma nomi va
      joylashuv boʻladi (**H7**); 777000 chatida **kodlar** boʻladi (**H1**)
- [x] **§11.3 MUSTAQIL REVIEW BAJARILDI** (2026-11-27, VR-059): mustaqil
      tekshiruvchi **152** da’voni manbalarga qarshi tekshirdi →
      **144 PASS / 8 FAIL** (3 jiddiy, 5 mayda). **Barcha 16 son toʻgʻri**,
      SRC-059/SRC-087 oʻrtasida **atribusiya xatosi yoʻq**, toʻrtta
      xavfsizlik da’vosi **soʻzma-soʻz tasdiqlandi**. Sakkiz tuzatish
      **qoʻllandi**; tafsilot `REPORTS/verification_report.md` (VR-059)
- [ ] QA Q1–Q12 — modul oxirida
- [ ] STATE.md, PROGRESS_CHECKLIST.md, CHANGELOG.md — modul oxirida

## §11.3 — mustaqil review talabi

M34 promptning **mustaqil review** talab qiladigan oltita modulidan biri
(02, 27, 29, **34**, 35, 45). Talab: «have a separate reviewer — a
sub-agent with **no access to your reasoning** — check every claim
against its source».

**Review doirasi:** `features.md` ning **barcha** 35 kartasi, alohida
diqqat bilan:
1. **sonlar** (100 000, 2048, 32, 5–7, 20, 30 s, 604 800, 5, 10 000, 60,
   4–8, 30–3600, 10, $0.01);
2. **kim nimani talab qiladi** (Premium/rasmiy ilova/admin cheklovlari);
3. **himoyaviy da’volar** — ayniqsa M34-005 (forward bekor qilinishi),
   M34-021 (passkey 2SV ni almashtirmaydi), M34-022 (RP ID);
4. **atribusiya** — qaysi fakt qaysi SRC dan (B3 dagi RT-08 sinfidagi xato);
5. **M34-015 ning halol qaydi** — «parol hech qachon yuborilmaydi»
   jumlasi sahifada **yoʻq** ekani toʻgʻri koʻrsatilganmi.

## Bu modulning xususiyati

**Loyihadagi eng katta modul:** 35 karta, 44 KB — chunki u **oltita**
rasmiy sahifani (plus `api/config`) birlashtiradi va ularning hech biri
boshqa modulda mazmun bilan ishlatilmagan edi.

**Eng muhim himoyaviy fakt:** forward qilingan kod **server tomonidan
bekor qilinadi** (M34-005) — lekin **qoʻlda koʻchirilgan** kod bekor
boʻlmaydi. Shuning uchun «kodni aytmaslik» qoidasi **avtomatik himoyaga
tayanmaydi**.

**Eng muhim amaliy ogohlantirish:** yangi seans **7 kundan keyin oʻzi
tasdiqlanadi** (M34-010) — «keyin koʻraman» xavfli odat.

**Eng muhim ishlab chiquvchi topilmasi:** «Telegram bilan kirish» **ikki**
boshqa usulga ega (OIDC va legacy) va Telegramning **oʻz havolasi uzilgan**
(M34-027) — ya’ni ishlab chiquvchi tasdiqlash algoritmini topa olmaydi
yoki notoʻgʻri versiyani oladi.

**Yangi manba-sifati xato turi:** **anchor koʻchib ketishi** — sahifa bor,
HTTP 200, sarlavha toʻgʻri, lekin havoladagi **boʻlim yoʻq**. Oldingi
ikki tur (soft-404, yoʻnaltirish tuzogʻi) buni **topmaydi**.

## Krossmodul ulanishlar
M02-015…M02-022 (sozlamalar — 8 stub) · M24-003…M24-009 (nosozliklar) ·
M45 (tahdid modeli) · M21-012 (Gateway tanishtiruvi) · M43 (`initData`) ·
M07/M42 (bot tomoni, `LoginUrl`) · M13-002 (emoji tasdiqi — bir xil gʻoya) ·
M19 (Desktop QR, `tdata`) · M20 (Web QR) · M27 (Gateway toʻlovi) ·
M47 (sayt integratsiyasi) · M41/M48 (mijoz kodi — E3 nomzodi) ·
M49 (test DC) · M01 (roʻyxatdan oʻtish, raqam).
