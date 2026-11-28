# M19 — test (10 savol)

1. Telegram Desktop qaysi rasmiy manbalardan olinadi va Windows uchun qanday ikki variant bor?
2. Telegram Desktop qaysi litsenziya ostida tarqatiladi?
3. Rasmiy build variantlari qaysi tizimlarni qamraydi?
4. `tdata` papkasida nima saqlanadi va nega unga tegilmaydi?
5. Portativ versiyaning asosiy xavfi nimada?
6. Qisqartmalar sahifasining oddiy roʻyxatdan farqi nima?
7. `Ctrl+R` qanday ikki amalni bildiradi?
8. `Ctrl+1` … `Ctrl+8` nimani ochadi?
9. Qisqartmalar roʻyxatida nechta akkaunt sloti koʻrsatilgan?
10. Yopilgan oynani qaytarish va ilovani qulflash qisqartmalari qanday?

---

## Javoblar kaliti

1. **`desktop.telegram.org`** yoki platformaning rasmiy doʻkoni (Mac App Store, Flatpak,
   Snap). Windows uchun: **oʻrnatuvchi** va **portativ** versiya. [M19-001]
2. **GPL v3** — sayt shunday deydi; repozitoriya buni **GPLv3 + OpenSSL istisnosi** deb
   aniqlashtiradi. [M19-003]
3. **Windows 7 va undan yuqori** (64 va 32 bit, portativ variantlari bilan) hamda **Linux**
   uchun statik buildlar (eski `glibc` uchun alohida variant ham bor). [M19-004]
4. Unda ilovaning lokal ma’lumotlari va **avtorizatsiya kalitlari** — ya’ni **jonli seans** —
   saqlanadi. Uni nusxalagan odam parol va kod soʻramasdan akkauntga kirishi mumkin. [M19-011]
5. Portativ nusxada barcha ma’lumot (`tdata` bilan birga) ilova papkasi yonida yotadi —
   USB yoki umumiy kompyuterda qolsa, seans ochiq qoladi. [M19-002]
6. Unda **qidiruv maydoni** bor: qisqartmani nomi boʻyicha topish mumkin. Shuning uchun u
   ayni paytda **funksiyalar katalogi** vazifasini ham oʻtaydi. [M19-006, M19-008]
7. Chat roʻyxatida — **«Mark chat as read»**; chat ichida — **«Record Voice Message»**.
   Kontekstga bogʻliq. [M19-007]
8. Kontekstga qarab: **mahkamlangan chat #1…#8** yoki **papkalar** (`All Chats` = `Ctrl+1`,
   `Folder #1` = `Ctrl+2` …). [M19-007]
9. **Oltita** — «Account #1» dan «Account #6» gacha (standart holatda qisqartma
   belgilanmagan). Akkauntlarning haqiqiy chegarasi bu bilan tasdiqlanmaydi. [M19-014, LIM-049]
10. Yopilgan oynani qaytarish — **`Ctrl+Shift+T`**; ilovani qulflash — **`Ctrl+L`**. [M19-006]

**Baholash:** 9–10 — ilgʻor · 6–8 — oʻrta · 0–5 — `guide.md` ni qaytadan oʻqing.
