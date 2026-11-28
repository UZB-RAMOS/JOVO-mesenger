# M19 — Rasmiy manbalar (References)

> Tier A + E1 + E3. `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| **E1** | — (ilova) | Klaviatura qisqartmalarining **toʻliq roʻyxati** (59 yozuv), yangilanish boʻlimi, tizim integratsiyasi, lokal xotira sozlamalari, eksport va eksperimental sozlamalar havolalari | **Telegram Desktop 7.4.6 x64 (Windows), 2026-11-26.** Faqat-oʻqish; hech narsa oʻzgartirilmadi; `tdata` **ochilmadi** (H1). Skrinshot: **IMG-0004** |
| SRC-043 | https://desktop.telegram.org/ | Rasmiy yuklab olish variantlari: Windows x64 va 32 bit, **portativ**, macOS va Mac App Store, Linux + Flatpak/Snap, beta; **GPL v3** eslatmasi | Oʻqildi 2026-11-26 (HTTP 200, «Telegram Desktop») |
| SRC-044 | https://github.com/telegramdesktop/tdesktop | Rasmiy manba kodi va qurish yoʻriqnomasi; litsenziya **GPLv3 + OpenSSL istisnosi**; build variantlari (Windows 7+ 64/32, Linux statik, eski glibc) | Oʻqildi 2026-11-26 (HTTP 200). Dalil darajasi **E3** (rasmiy manba kodi) |

## Registr: `ASSETS/shortcuts.csv`
Bu modul **shortcuts.csv** ning uy moduli (section 15.0). Toʻldirildi: **59 ta yozuv**,
hammasi **E1** (Telegram Desktop 7.4.6 x64). `macos` va `linux` ustunlari halol ravishda
**`NOT VERIFIED`** deb qoldirildi — ular shu platformalarda koʻrilishi kerak.
`TELEGRAM_SHORTCUTS_REFERENCE.md` shu registrdan generatsiya qilinadi.

## Tasdiqlangan (E1)
Qisqartmalar sahifasida **qidiruv** borligi · oyna buyruqlari (`Ctrl+W`, `Ctrl+F4`, `Ctrl+L`,
`Ctrl+M`, `Ctrl+Q`, `Ctrl+Shift+T`) · qidiruv (`Ctrl+F` va media tugmalari) · navigatsiya
(`Ctrl+PgUp/PgDown`, `Alt+↑/↓`, `Ctrl+Alt+Home/End`, `Ctrl+0`) · mahkamlangan chatlar
`Ctrl+1…8` · **Account #1…#6** slotlari · papkalar `Ctrl+1…8` va `Ctrl+Shift+↑/↓` ·
arxiv `Ctrl+9` · kontaktlar `Ctrl+J` · `Ctrl+R` ning **ikki ma’nosi** · chat menyusi
`Ctrl+\` va chat koʻrinishi `Ctrl+]` · `Ctrl+S` (stash) · media tugmalari ·
«Apply AI style to text», «Open article editor», «Toggle link preview», «Silent send»,
«Schedule», «Group/Channel Recent Actions» amallarining **mavjudligi** · yangilanish boʻlimi
va versiya qatori.

## Tasdiqlangan (E2 / E3)
Rasmiy yuklab olish manbalari va variantlari · portativ versiyaning mavjudligi · GPL v3 /
GPLv3 + OpenSSL istisnosi · rasmiy repozitoriyaning mazmuni · build variantlari roʻyxati.

## Tekshirilishi kerak (NOT VERIFIED)
- macOS va Linux **qisqartmalari** (registrda boʻsh).
- `Ctrl+R` va `Ctrl+1…8` da **qaysi kontekst ustun** turishi.
- **Drag and drop**, fayl boshqaruvi, chatni alohida oynada ochish usuli.
- **Log fayllari** joylashuvi.
- «Apply AI style to text», «Open article editor», «Stash or restore message» ning rasmiy tavsifi.
- Akkauntlarning haqiqiy chegarasi (slotlar soni 6 ta boʻlsa-da, hujjat tasdigʻi yoʻq).
- Desktopdagi boshqa cheklovlar (stories, mask stikerlar, trafik statistikasi).

Hammasi `REPORTS/missing_features.md` da qayd etilgan.
