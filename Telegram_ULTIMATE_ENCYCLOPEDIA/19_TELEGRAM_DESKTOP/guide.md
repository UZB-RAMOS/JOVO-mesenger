# M19 — TELEGRAM DESKTOP

**Tekshirilgan:** **Telegram Desktop 7.4.6 x64 (Windows), 2026-11-26 — ilovada koʻrildi (E1)**
**Manbalar:** E1 · SRC-043, SRC-044 · **Kartalar:** `features.md` (M19-001 … M19-016)
**Qisqartmalar registri:** `ASSETS/shortcuts.csv` — **59 ta yozuv** (E1)

---

## Boshlangʻich: toʻgʻri oʻrnatish va yangilash

1. **Faqat rasmiy manbadan** oling: `desktop.telegram.org` yoki platformaning rasmiy
   doʻkoni (Mac App Store, Flatpak, Snap). [E2|SRC-043]
2. Windowsda ikki variant bor: **oʻrnatuvchi** va **portativ**. Portativ — USB uchun qulay,
   lekin xavfli (quyida). [E2|SRC-043]
3. **Avtomatik yangilanishni yoqiq qoldiring**: `Settings › Advanced › Version and updates`.
   Xavfsizlik tuzatishlari shu yoʻl bilan keladi. [E1]
4. Beta versiyalarni faqat sinov uchun yoqing.

## Oʻrta: klaviatura bilan tez ishlash

`Settings › Chat Settings › Keyboard shortcuts` — bu sahifada **qidiruv** bor, ya’ni
qisqartmani nomi boʻyicha topish mumkin. [E1 · IMG-0004]

**Eng foydali oʻnlik:**

| Amal | Qisqartma |
|---|---|
| Xabar qidirish | `Ctrl+F` |
| Oldingi / keyingi chat | `Ctrl+PgUp` / `Ctrl+PgDown` |
| Saqlangan xabarlar | `Ctrl+0` |
| Mahkamlangan chat #1…#8 | `Ctrl+1` … `Ctrl+8` |
| Arxiv | `Ctrl+9` |
| Kontaktlar | `Ctrl+J` |
| Papkalar orasida | `Ctrl+Shift+↓` / `Ctrl+Shift+↑` |
| Chat menyusi | `Ctrl+\` |
| Ilovani qulflash | `Ctrl+L` |
| Yopilgan oynani qaytarish | `Ctrl+Shift+T` |

[E1 · toʻliq roʻyxat `ASSETS/shortcuts.csv`]

**Ikki ogohlantirish:** [E1]
- **`Ctrl+R`** ikki ma’noga ega: chat roʻyxatida — «oʻqilgan deb belgilash», chat ichida —
  **ovozli xabar yozish**. Ehtiyot boʻling.
- **`Ctrl+1`…`Ctrl+8`** mahkamlangan chatlar **yoki** papkalar uchun ishlatiladi — sizda
  papkalar bor-yoʻqligiga qarab.

## Ilgʻor: ochiq kod, portativlik va `tdata`

1. **Ochiq kod.** Telegram Desktop **GPL v3** (repozitoriyada: GPLv3 + OpenSSL istisnosi)
   ostida; manba kodi va qurish yoʻriqnomasi GitHubda. [E2|SRC-043] [E3|SRC-044]
2. **Build variantlari:** Windows 7+ (64 va 32 bit, portativ bilan), Linux uchun statik
   buildlar (shu jumladan eski `glibc` uchun). [E3|SRC-044]
3. **`tdata` — eng muhim xavfsizlik tushunchasi.** Bu papkada **jonli seans kalitlari**
   turadi: uni nusxalagan odam parolsiz va kodsiz akkauntingizga kiradi. Shuning uchun:
   - uni hech kimga yubormang (hatto «texnik yordam» soʻrasa ham — bu firibgarlik belgisi);
   - portativ nusxani umumiy kompyuterda qoldirmang;
   - qurilma yoʻqolsa — boshqa qurilmadan **seansni tugating** (M02).
   Men bu papkani ochmayman va nusxalamayman (H1). [M19-011]
4. **Qisqartmalar sahifasi — funksiyalar katalogi.** 7.4.6 da u orqali «Apply AI style to
   text», «Open article editor», «Stash or restore message» kabi amallar borligi aniqlandi —
   ularning rasmiy tavsifi hali topilmagan (`NOT VERIFIED`). [E1]

---

## Keng tarqalgan xatolar va professional maslahatlar

- **Xato:** Telegramni tasodifiy saytdan yoki «modifikatsiya» koʻrinishida yuklab olish.
  Faqat rasmiy manba (M19-001, M45).
- **Xato:** portativ nusxani ish kompyuterida yoki USB da qoldirish — bu jonli seans
  (M19-002).
- **Xato:** «loglarimni yuboring» deganlarga `tdata` ni berish. Bu — akkauntni berish
  bilan teng (M19-011).
- **Xato:** chat ichida `Ctrl+R` bosib, tasodifan ovoz yozishni boshlash (M19-007).
- **Maslahat:** eng koʻp yozadigan 8 ta chatni **mahkamlang** — ular `Ctrl+1`…`Ctrl+8`
  bilan ochiladi (M19-006).
- **Maslahat:** ishni tark etganda `Ctrl+L` bilan ilovani qulflang (M19-006).
- **Maslahat:** avtomatik yangilanishni oʻchirmang; eski versiyada tuzatilmagan zaifliklar
  qoladi (M19-005, M45).

## Bogʻliq modullar

- Sozlamalar → **M16** · Bildirishnomalar → **M17** · Tarmoq va proksi → **M18**
- Fayllar, kesh va saqlash → **M09** · Eksport → **M39** · Diagnostika → **M49**, **M24**
- Koʻp akkaunt → **M01** · Seanslar va xavfsizlik → **M02**, **M45**
- Ochiq kod va uchinchi tomon mijozlari → **M48** · Power-user ish oqimlari → **M23**
