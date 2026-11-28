# M19 — TELEGRAM DESKTOP · funksiya kartalari

**Tekshirilgan:** **Telegram Desktop 7.4.6 x64 (Windows), 2026-11-26 — faqat-oʻqish inspeksiya (E1)**
· rasmiy manbalar 2026-11-26
**Asosiy manbalar:** E1 (ilova) · SRC-043 (`desktop.telegram.org`), SRC-044 (`github.com/telegramdesktop/tdesktop`)

> **H1 qoidasi:** `tdata` papkasi **ochilmadi, roʻyxatga olinmadi va nusxalanmadi** —
> unda jonli seans kalitlari saqlanadi (M19-011).

---

### M19-001 · Rasmiy yuklab olish manbalari
**Modul:** M19 · **Egasi (home):** M19 · **Xavf:** T0 · **Holat:** DRAFT

Rasmiy sayt (`desktop.telegram.org`) quyidagi variantlarni taklif qiladi: [E2|SRC-043]

| Platforma | Variantlar |
|---|---|
| **Windows** | x64 oʻrnatuvchi · **portativ** versiya · 32-bitli variant (portativ bilan) |
| **macOS** | oddiy yuklab olish · **Mac App Store** |
| **Linux** | x64 · **Flatpak** · **Snap** |
| Qoʻshimcha | **Beta** versiya havolasi |

**Qoida (H6/H12):** ilova **faqat shu manbalardan** yoki platformaning rasmiy doʻkonidan
olinadi. Uchinchi tomon «modifikatsiyalari» oʻrnatilmaydi va tavsiya qilinmaydi (→ M48).

**Platformalar**

| | Windows | macOS | Linux | Android | iOS |
|---|---|---|---|---|---|
| Mavjudligi | AVAILABLE·E2\|SRC-043 | AVAILABLE·E2\|SRC-043 | AVAILABLE·E2\|SRC-043 | — (M19 emas) | — |

**Rasmiy manbalar:** SRC-043 · **Bogʻliq:** M48 (ochiq kod), M45 (soxta ilovalar)

---

### M19-002 · Portativ versiya
**Xavf:** T2 (**ma’lumot joylashuvi oʻzgaradi**) · **Holat:** DRAFT

Windows uchun **portativ** variant mavjud — oʻrnatishni talab qilmaydi. [E2|SRC-043]

**Muhim xavfsizlik eslatmasi:** portativ nusxada barcha ma’lumot (shu jumladan **`tdata`**)
ilova papkasining yonida yotadi. Ya’ni USB diskda olib yurilsa yoki umumiy kompyuterda
qoldirilsa, **jonli seans** boshqalarga ochiq qoladi (M19-011, M45).

**Rasmiy manbalar:** SRC-043 · **Bogʻliq:** **M45**, M02 (seanslar)

---

### M19-003 · Litsenziya va ochiq kod →M48
Telegram Desktop **ochiq kodli**: sayt dasturning **GPL v3** litsenziyasi ostida ekanini
aytadi, repozitoriya esa litsenziyani **GPLv3 + OpenSSL istisnosi** deb aniqlashtiradi. [E2|SRC-043] [E3|SRC-044]

Repozitoriya tavsifi: bu — **rasmiy** Telegram desktop mijozining **toʻliq manba kodi va
qurish yoʻriqnomasi**; u Telegram API va MTProto protokoliga asoslangan. [E3|SRC-044]

Toʻliq tahlil, qurish va uchinchi tomon mijozlari masalasi — **M48**.

---

### M19-004 · Tizim talablari va qurilma variantlari
**Xavf:** T0 · **Holat:** DRAFT

Repozitoriyada keltirilgan rasmiy build variantlari: [E3|SRC-044]
- **Windows 7 va undan yuqori (64 bit)** — portativ varianti bilan;
- **Windows 7 va undan yuqori (32 bit)** — portativ varianti bilan;
- **Linux** uchun statik build (64 bit), **glibc < 2.28** uchun alohida build, hamda 32 bit.

**Amaliy ma’no:** eski kompyuterda ham rasmiy variant bor — uchinchi tomon «yengil»
mijozlariga ehtiyoj yoʻq.

**Rasmiy manbalar:** SRC-044 · **Bogʻliq:** M48, M24

---

### M19-005 · Yangilanishlar
**Xavf:** T1/T2 · **Holat:** DRAFT

**Yoʻl:** `Settings › Advanced › Version and updates` [E1]

| Element | Ma’nosi |
|---|---|
| **Update automatically** | avtomatik yangilanish kaliti |
| **Version …** | joriy versiya (inspeksiya paytida **7.4.6 x64**) |
| **Install beta versions** | beta versiyalarni oʻrnatish kaliti |
| **Check for updates** | qoʻlda tekshirish |

**Tavsiya:** avtomatik yangilanish **yoqiq** qolsin — xavfsizlik tuzatishlari shu yoʻl bilan
keladi (M45). Beta versiyalar — sinov uchun, asosiy ish akkaunti uchun emas.

**Platformalar**

| | Windows | macOS/Linux | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | **AVAILABLE·E1** | NOT VERIFIED·E5 | — | — | — |

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** M16, M45

---

### M19-006 · Klaviatura qisqartmalari (uy kartasi)
**Xavf:** T0 · **Holat:** DRAFT

**Yoʻl:** `Settings › Chat Settings › Keyboard shortcuts` [E1 · IMG-0004]

Sahifada **qidiruv maydoni** bor — qisqartmani nomi boʻyicha topish mumkin. Roʻyxat
guruhlarga boʻlingan: oyna, qidiruv, navigatsiya, mahkamlangan chatlar, akkauntlar,
papkalar, chat amallari, yuborish, media.

**Toʻliq roʻyxat `ASSETS/shortcuts.csv` da** — **59 ta yozuv**, hammasi E1 (7.4.6 x64).
Eng koʻp ishlatiladiganlari:

| Amal | Windows |
|---|---|
| Xabar qidirish | `Ctrl+F` |
| Oldingi / keyingi chat | `Ctrl+PgUp` / `Ctrl+PgDown` (yoki `Alt+↑` / `Alt+↓`) |
| Saqlangan xabarlar | `Ctrl+0` |
| Mahkamlangan chat #1…#8 | `Ctrl+1` … `Ctrl+8` |
| Arxivlangan chatlar | `Ctrl+9` |
| Kontaktlar roʻyxati | `Ctrl+J` |
| Keyingi / oldingi papka | `Ctrl+Shift+↓` / `Ctrl+Shift+↑` |
| Chat menyusi / chat koʻrinishi | `Ctrl+\` / `Ctrl+]` |
| Ilovani qulflash | `Ctrl+L` |
| Yopilgan oynani qayta ochish | `Ctrl+Shift+T` |

[E1 · barcha qatorlar `shortcuts.csv` da]

![Keyboard shortcuts sahifasi: qidiruv maydoni (1) va oyna buyruqlari guruhi (2)](screenshots/19_keyboard_shortcuts_win_v7.4.6_001.png)

**Platformalar**

| | Windows | macOS | Linux | Android | iOS |
|---|---|---|---|---|---|
| Mavjudligi | **AVAILABLE·E1** | NOT VERIFIED·E5 | NOT VERIFIED·E5 | — | — |

> macOS va Linux ustunlari `shortcuts.csv` da **`NOT VERIFIED`** deb qoldirildi — ular
> boshqa platformada tekshirilishi kerak (odatda `Cmd` almashinuvi boʻladi, lekin bu
> **taxmin**, dalil emas).

**Skrinshotlar:** IMG-0004 · **Rasmiy manbalar:** — (E1) · **Bogʻliq:** M23 (power user), M16

---

### M19-007 · Bir xil qisqartmaning ikki ma’nosi (kontekst)
**Xavf:** T0 · **Holat:** DRAFT

Roʻyxatda bir nechta qisqartma **ikki marta** uchraydi — ular **kontekstga qarab** ishlaydi: [E1]

| Qisqartma | Birinchi ma’no | Ikkinchi ma’no |
|---|---|---|
| **`Ctrl+R`** | **Mark chat as read** (chatni oʻqilgan deb belgilash) | **Record Voice Message** (ovozli xabar yozish) |
| **`Ctrl+1` … `Ctrl+8`** | **Mahkamlangan chat** #1…#8 | **Papka** (`All Chats` = `Ctrl+1`, `Folder #1` = `Ctrl+2` …) |

**Amaliy ma’no:** `Ctrl+R` ni chat ochiq holda bosish **ovoz yozishni** boshlab yuborishi
mumkin. Papka qisqartmalari esa papkalaringiz bor-yoʻqligiga qarab ishlaydi.

**Tekshirilishi kerak:** qaysi kontekstda qaysi biri ustun turishi hujjatda yozilmagan →
`NOT VERIFIED·E5`.

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** M23

---

### M19-008 · Qisqartmalar roʻyxatidan topilgan yangi funksiyalar
**Xavf:** T0 · **Holat:** DRAFT

Qisqartmalar sahifasi **funksiyalar katalogi** vazifasini ham oʻtaydi. 7.4.6 da quyidagi
amallar koʻrindi — ular loyihaning boshqa modullarida hali yozilmagan: [E1]

| Amal | Qisqartma | Qaysi modulga tegishli |
|---|---|---|
| **Apply AI style to text** | belgilanmagan | M03 / M42 — `NOT VERIFIED`, funksiya tavsifi topilmadi |
| **Open article editor** | belgilanmagan | M03 — `NOT VERIFIED` |
| **Stash or restore message** | `Ctrl+S` | M03 (qoralama saqlash) — `NOT VERIFIED` |
| **Toggle link preview** | belgilanmagan | M03 (havola koʻrinishi) |
| **Silent send / Schedule / Just send** | belgilanmagan | M03 (jim va rejalashtirilgan yuborish) |
| **Group/Channel Recent Actions** | belgilanmagan | M05 (admin jurnali) |

**Keyingi qadam:** bu amallar uchun rasmiy tavsif izlanadi; topilmasa, ular tegishli
modullarda `NOT VERIFIED` sifatida qoladi.

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** M03, M05, M42

---

### M19-009 · Koʻp oyna bilan ishlash
**Xavf:** T0 · **Holat:** DRAFT

Qisqartmalar roʻyxatida **«Close the window»** (`Ctrl+W` va `Ctrl+F4`) hamda **«Reopen
closed window»** (`Ctrl+Shift+T`) amallari bor — bu Desktop ilovaning **bir nechta oyna**
bilan ishlashini koʻrsatadi. [E1]

**Tekshirilishi kerak:** chatni alohida oynada ochishning aniq usuli (sichqoncha amali yoki
menyu) — inspeksiya paytida sinalmadi → `NOT VERIFIED·E5`.

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** M23

---

### M19-010 · Tizim integratsiyasi →M16
Tray ikonkasi, vazifalar paneli ikonkasi, bir rangli ikonka, **tizim bilan ishga tushirish**,
oynalarni tiklash va Windows «Send to» menyusi — hammasi `Settings › Advanced › System
integration` da. [E1 · IMG-0001]
Toʻliq tavsif — **M16-012**; bildirishnomalarning Windows bilan integratsiyasi — **M17-008**.

---

### M19-011 · `tdata` — nima va nega unga tegilmaydi
**Xavf:** **T3 doirasidagi material — faqat hujjat** · **Holat:** DRAFT

**Nima bu?** Telegram Desktop oʻzining lokal ma’lumotlarini (shu jumladan **avtorizatsiya
kalitlari** va kesh) `tdata` nomli papkada saqlaydi. Windowsda u ilova papkasi yonida
(portativ variantda) yoki foydalanuvchi profilida boʻladi.

**Nega bu xavfli?** `tdata` — bu **jonli seans**. Uni nusxalagan odam **parol ham, SMS kod
ham soʻramasdan** sizning akkauntingizga kirishi mumkin. Shuning uchun:

- men `tdata` ni **ochmayman, roʻyxatga olmayman, nusxalamayman va skrinshotga tushirmayman** (H1);
- uni **hech kimga yubormang** — «loglar kerak» degan soʻrov odatda firibgarlik (M45);
- umumiy kompyuterda portativ nusxani **qoldirmang** (M19-002);
- qurilma yoʻqolsa, birinchi ish — **boshqa qurilmadan seansni tugatish** (M02).

> Bu karta **ongli ravishda** texnik tafsilotsiz yozilgan: qanday nusxalash yoki qanday
> ishlatish boʻyicha koʻrsatma berilmaydi (H6).

**Rasmiy manbalar:** — (loyiha qoidasi) · **Bogʻliq:** **M02**, **M45**, M39

---

### M19-012 · Lokal xotira, yuklab olish yoʻli va kesh →M09
`Settings › Advanced › Data and storage` da: **Download path** (standart papka),
**Manage local storage**, **Downloads** va **«Ask download path for each file»** kaliti bor. [E1]
Kesh, saqlash hajmi va tozalash — **M09**; avtomatik media yuklash — **M18-011**.

---

### M19-013 · Loglar, eksport va eksperimental sozlamalar
**Xavf:** T2 · **Holat:** DRAFT

`Settings › Advanced` oxirida **Export Telegram data** (→ **M39**) va **Experimental
settings** (→ **M49**) bor. [E1]

**Log fayllari:** Desktop qayerda log yozishi inspeksiya paytida **tekshirilmadi** →
`NOT VERIFIED·E5`. Nosozlik haqida xabar berishda log yuborishdan **oldin** uni tozalash
kerak (M49); logda hech qachon token yoki kalit boʻlmasligi shart (H1).

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** **M39**, **M49**, M24

---

### M19-014 · Koʻp akkaunt →M01
Qisqartmalar roʻyxatida **«Account #1» … «Account #6»** qatorlari bor (standart holatda
qisqartma belgilanmagan) — ya’ni Desktop ilovasida **6 tagacha** akkaunt slotini
qisqartma bilan almashtirish koʻzda tutilgan. [E1·LIM-049]

**Diqqat:** bu — qisqartmalar roʻyxatidagi slotlar soni. Akkauntlarning haqiqiy chegarasi
rasmiy hujjatda tasdiqlanmagan → `NOT VERIFIED·E5`. Toʻliq tavsif — **M01**.

**Limitlar:** LIM-049 · **Bogʻliq:** **M01**

---

### M19-015 · Drag and drop va fayl boshqaruvi
**Xavf:** — · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

Promptdagi seedlar (**Drag and Drop**, **File Management**) inspeksiya paytida
**sinalmadi** — ular chat ochishni va fayl yuborishni talab qiladi (H14). Shuning uchun
ular hozircha `NOT VERIFIED`.

**Keyingi qadam:** test akkaunt yoki Saqlangan xabarlar bilan tekshirish (foydalanuvchi mashqi).

**Bogʻliq:** M09, M37

---

### M19-016 · Desktop cheklovlari
**Xavf:** T0 · **Holat:** DRAFT · **Dalil darajasi: qisman `NOT VERIFIED·E5`**

**E1 bilan aniqlangan cheklov:** Desktop sozlamalarida **shrift kattaligi** alohida
sozlamasi yoʻq (faqat interfeys masshtabi va shrift oilasi) — M16-008. [E1]

**Tekshirilishi kerak:** Desktopda stories joylash, mask stikerlar, mobil-maxsus funksiyalar
va trafik statistikasi bormi — bular `NOT VERIFIED` (M12, M14, M18-012).

**Bogʻliq:** M12, M14, M18, M22

---

## Seed qoplamasi (section 15)
Installation → M19-001 · Updates / Application Updates → M19-005 · Login / QR Login →
→**M34** (autentifikatsiya oqimi; Desktopda koʻrilmadi) · Multiple Accounts → M19-014 →M01 ·
Multiple Windows → M19-009 · **Keyboard Shortcuts → M19-006 (uy; `shortcuts.csv` toʻldirildi)** ·
Drag and Drop / File Management → M19-015 (`NOT VERIFIED`) · Downloads → M19-012 →M09 ·
Desktop Notifications → →M17 · Local Storage / Cache → M19-012 →M09 · Interface Settings →
→M16 · Advanced Settings → M19-013 + M16-014 · Troubleshooting → M19-013 →M24 ·
Log Files → M19-013 (`NOT VERIFIED`) · Portable Versions → M19-002 · Desktop Limitations →
M19-016 · † Windows specifics (standalone vs Store build, tray, autostart, `tg://`) →
M19-001 + M19-010 →M16-012 (`tg://` havolalari → M47/M18-003).
**Qoʻshimcha topilgan:** litsenziya va build variantlari (M19-003, M19-004), qisqartmalar
ziddiyati (M19-007), qisqartmalar roʻyxatidan topilgan **yangi funksiyalar** (M19-008),
`tdata` xavfsizlik kartasi (M19-011).
