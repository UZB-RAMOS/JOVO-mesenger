# M18 — modul checklisti

**Holat:** DONE (core, **E1 + E2**) · **Sana:** 2026-11-26 · **Skrinshot:** IMG-0003

- [x] Har bir seed uchun karta yoki qayd bor (11/11 + 6 ta qoʻshimcha topilma):
      Proxy Settings → M18-001 · SOCKS5 / MTProto Proxy → M18-002 · Connection Type →
      M18-001 + M18-005 · Data Usage → M18-012 (`NOT VERIFIED`) · Network Settings → M18-001 ·
      Automatic Media Download → M18-011 →M09 · Connection Diagnostics / Problems → M18-013 →M24 ·
      Web Connectivity → M18-006 + M18-010 · Server-Side Restrictions → M18-014.
      **Qoʻshimcha:** proksi havolalari va parol xavfi, transportlar, DC migratsiyasi,
      fayl–DC bogʻliqligi, kalitlarning koʻchirilmasligi, CDN savoli.
- [x] Platforma matritsasi: Windows **AVAILABLE·E1**, qolganlari `NOT VERIFIED·E5`
- [x] Dalil teglari bor; mantiqiy xulosa **ochiq ravishda** «dalil emas (E5)» deb belgilandi (M18-004)
- [x] **Skrinshot:** IMG-0003 — proksi roʻyxati **boʻsh** edi, shuning uchun unda server manzili yoʻq;
      kesildi, annotatsiyalandi, indekslandi, xom nusxa oʻchirildi (section 9.3)
- [x] **H1:** `secret` va proksi paroli hech qayerda koʻrsatilmadi
- [x] **H6:** bloklashni chetlab oʻtish koʻrsatmasi yoʻq; noma’lum proksi tavsiya qilinmadi;
      tashkilot nazoratini aylanib oʻtish rad etildi (M18-014 da ochiq yozilgan)
- [x] **4.2:** `Add proxy` formasi ochilmadi; oyna `Close` bilan yopildi
- [x] Limitlar: LIM-048 (migratsiyalarning 95% i kirish bosqichida). Boshqa foydalanuvchi
      uchun son chegarasi bu manbalarda uchramadi
- [x] Darsliklar: Boshlangʻich / Oʻrta / Ilgʻor + diagnostika jadvali
- [x] Mashqlar (3 daraja) — hammasi **kuzatish va diagnostika**, hech biri chetlab oʻtish emas
- [x] Test: 10 savol + javoblar kaliti
- [x] `references.md` toʻliq; SRC-039…SRC-042 tekshirildi (HTTP 200)
- [x] Egalik xaritasi: MTProto →M41, infratuzilma →M44, nosozliklar →M24, fayllar →M09,
      sozlamalar →M16, Telegram Web →M20, tahdid modeli →M45
- [ ] QA Q1–Q12 — modul yozilgandan keyin ishga tushiriladi
- [ ] `STATE.md`, `PROGRESS_CHECKLIST.md`, `CHANGELOG.md` yangilanadi

## Ochiq ishlar
1. Data Usage (trafik statistikasi) mobil ilovada bormi.
2. `Proxy settings` dagi ⋮ menyusi va `Add proxy` formasining maydonlari.
3. MTProxy self-hosting uchun rasmiy repozitoriya (M48).
4. Boshqa platformalardagi yoʻllar (user-provided E1).
