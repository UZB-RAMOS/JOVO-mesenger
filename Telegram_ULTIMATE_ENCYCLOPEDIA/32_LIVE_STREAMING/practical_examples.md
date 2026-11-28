# M32 — Amaliy mashqlar

> **H13 / H14 / H1.** Bu mashqlarning **hech biri** men tomonidan bajarilmadi.
> Efir yoqish boshqa odamlarga koʻrinadigan amal (**T2**), yozib olish
> **boshqalarning** ovozini bulutga saqlaydi (**H7**), RTMP kaliti esa
> **sir** (**H1**). Shuning uchun:
> - mashqlar **oʻz test kanalingizda** yoki **oʻzingiz yolgʻiz** bajariladi;
> - pullik izoh yuborilmaydi;
> - RTMP kaliti hech qayerga yozilmaydi va skrinshotga olinmaydi.

---

## 1-mashq (boshlangʻich) · Rejalashtirish oynasini **sinab koʻrish**

**Maqsad:** M32-002 va M32-003 ni amalda tasdiqlash.

**Qadamlar**
1. **Test kanali** yarating (yoki oʻzingiz yolgʻiz boʻlgan guruh).
2. Video chat/livestreamni **rejalashtiring** va vaqtni **1 daqiqa** keyinga
   qoʻying.
3. Interfeys **nimani koʻrsatadi**: «eslat» tugmasi paydo boʻldimi? Guruhda
   xizmat xabari chiqdimi?
4. Belgilangan vaqtni **kutib koʻring** — efir **oʻzi boshlandimi**?
5. Endi vaqtni **9 kun** keyinga qoʻyishga harakat qiling. Ilova **ruxsat
   berdimi**?

**Kutilgan natija**
- 4-qadam: efir **boshlanmaydi** — hujjat buni ochiq aytadi (M32-003).
- 5-qadam: **rad etiladi yoki tanlab boʻlmaydi** — oyna **8 kun** bilan
  cheklangan (M32-002, LIM-133).

**Tekshirish usuli:** `features.md` M32-002, M32-003. Agar 5-qadamda 9 kun
**qabul qilinsa**, bu qimmatli **E1 kuzatuv** — `REPORTS/verification_report.md`
ga yozib qoʻyish kerak (hujjat bilan ziddiyat, §5.7).

---

## 2-mashq (oʻrta) · **Notiq havolasi** va mikrofon siyosati

**Maqsad:** M32-008 va M32-013 ni tekshirish — admin qilmasdan gapirish
huquqini berish.

**Qadamlar**
1. Test kanalida (**ommaviy** qilib qoʻying — M32-009 sababi) efirni boshlang.
2. Efir sozlamalarida **ikki xil havola** bormi, tekshiring: «tinglovchi» va
   «notiq» (yoki «speaker» / «listener»).
3. Har ikki havolani **matn sifatida** solishtiring — ular farq qiladimi?
4. Kanalni **yopiq** (private) qilib qoʻying va havolani qayta eksport
   qilishga harakat qiling.
5. `join_muted` ga oʻxshash sozlamani toping («new participants join muted»)
   va uning **standart** holatini yozib oling.

**Kutilgan natija**
- 2–3-qadam: notiq havolasi `can_self_unmute` flagi bilan yasaladi, ya’ni
  **boshqa** havola boʻlishi kerak (M32-008).
- 4-qadam: **ishlamaydi** — havola yopiq guruh/kanalda ishlatilmaydi (M32-009).
- 5-qadam: standart holat **hujjatlanmagan** (M32-013) — shuning uchun bu
  kuzatuv loyihaga **yangi ma’lumot** qoʻshadi.

**Tekshirish usuli:** M32-008, M32-009, M32-013. 5-qadam natijasini
`ASSETS/limits.csv` ga emas, `REPORTS/verification_report.md` ga yozing
(bu son emas, **holat**).

> **Boshqa odamni chaqirmang.** Mashq **yolgʻiz** bajariladi: havolalarni
> yasash va solishtirish yetarli (H7).

---

## 3-mashq (ilgʻor) · Yozib olish va **kechikishni** oʻlchash

**Maqsad:** M32-005, M32-006 va M32-017/M32-018 ni tekshirish.

### A qismi — yozib olish
1. Oʻz test kanalida efirni boshlang (**yolgʻiz**, boshqa hech kim yoʻq).
2. Yozib olishni yoqing. Interfeys **nima soʻraydi**: faqat ovozmi yoki
   video ham? Vertikal/gorizontal tanlovi bormi?
3. **Ogohlantirish bormi?** Ekranda «yozib olinmoqda» indikatori chiqdimi?
4. Yozib olishni toʻxtatib, efirni tugating. **Saqlangan xabarlarni** oching.
5. Yozuv keldimi? Formati va davomiyligi qanday?

**Kutilgan natija:** 2-qadam `video` va `video_portrait` parametrlariga mos
keladi (M32-005); 5-qadam «sent to the admin’s Saved Messages» ni tasdiqlaydi.
**3-qadam — eng qimmatlisi:** hujjat ogohlantirish haqida **hech narsa
demaydi** (M32-006), shuning uchun sizning kuzatuvingiz bu boʻshliqni yopadi.

### B qismi — kechikish (hisob-kitob, efirsiz)
6. M32-018 dagi formulani oʻz qogʻozingizda hisoblang:
   `time_ms = (last_timestamp_ms / 1000 * 1000) - 2000`.
7. Savol: tomoshabin **eng kam** qancha kechikish bilan koʻradi?
8. M32-017 dagi chegaralarga qarab ayting: **30 kishilik** kanal efirida
   tomoshabinlarning koʻpi qaysi rejimda?

**Kutilgan natija:** 7-qadam — kamida **2000 ms** (standart bufer,
LIM-143); 8-qadam — **stream rejimi**, ya’ni buferli (LIM-139).

**Tekshirish usuli:** M32-017, M32-018.

> **Yozuvni keyin oʻchirishni eslang.** U Saqlangan xabarlarda **qoladi** va
> avtomatik oʻchmaydi (M32-005). Oʻchirish — **T3** (xabarni oʻchirish), ya’ni
> buni **oʻzingiz** bajarasiz.

---

## 4-mashq (ixtiyoriy) · RTMP kalitini **xavfsiz** koʻrish

**Maqsad:** H1 ni amalda mashq qilish.

**Qadamlar**
1. Efir sozlamalarida RTMP rejimini **tanlang** (lekin tashqi dasturni
   ulamang).
2. Ekranda **URL va kalit** paydo boʻladi. **Hech qayerga koʻchirmang.**
3. Shu oynada **«qayta tiklash» (revoke)** tugmasini **toping** — lekin
   bosmang.
4. Oynani yoping va efirni tugating.

**Kutilgan natija:** 3-qadamda tugma bor — bu `revoke = boolTrue`
parametrining interfeysdagi koʻrinishi (M32-019).

**Nega muhim:** kalit tasodifan koʻrinib qolsa, **yagona** hujjatlangan
yechim — shu tugma. Uning qayerda turganini **oldindan** bilish kerak.

> **Skrinshot olmang.** Bu oynada kalit bor; u skrinshotda qolsa, kalit
> **oshkor** boʻladi (H1 · §9.4).

---

## Nima qilinmaydi (va nega)

| Amal | Nega mashq emas |
|---|---|
| Odamlarni efirga chaqirish | boshqalarning ovozi va ismi (H7) |
| Yozib olingan efirni ulashish | yozuvda boshqa odamlar bor (H7) |
| RTMP kalitini yozib qoʻyish | kalit **sir** (H1) |
| Pullik izoh yuborish | pul sarflaydi (H13) |
| Birovning efirini kuzatish | boshqa odamlarning chatlari ochilmaydi (H7) |
