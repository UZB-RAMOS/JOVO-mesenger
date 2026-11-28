# M16 — Rasmiy manbalar (References)

> Tier A + E1. `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| **E1** | — (ilova) | Sozlamalar tuzilmasi, mavzular, ranglar, fon, stiker/emoji va xabar sozlamalari, quvvat tejash, tizim integratsiyasi, oyna sarlavhasi, unumdorlik, til, versiya | **Telegram Desktop 7.4.6 x64 (Windows), 2026-11-25.** `Settings`, `Chat Settings`, `Battery and Animations`, `Advanced` sahifalari faqat-oʻqish koʻrildi; Power Saving oynasi `Cancel` bilan yopildi. Skrinshot: **IMG-0001** |
| SRC-034 | https://core.telegram.org/api/themes | Mavzu yaratish, yangilash, havola (slug) orqali ulashish va oʻrnatish; chat mavzulari va kolleksion sovgʻa mavzulari | Oʻqildi 2026-11-25 (HTTP 200, «Telegram themes») |
| SRC-035 | https://core.telegram.org/api/colors | Palitra ID si, xabar va profil palitralari, yashirin palitralar, fon naqshi emojisi | Oʻqildi 2026-11-25 (HTTP 200, «Accent colors») |
| SRC-036 | https://core.telegram.org/api/wallpapers | Fonning uch turi, blur (450×450, radius 12), parallaks, naqsh talablari, intensivlik ±100, toʻldirish turlari, kanal fonlari va boost | Oʻqildi 2026-11-25 (HTTP 200, «Chat wallpapers») |

**Tekshirilgan, lekin mavjud emas** (soft-404): `api/animations`, `api/settings`.

## Tasdiqlangan (E1 — ilovada koʻrilgan)
Sozlamalarning 10 ta boʻlimi · 4 ta mavzu (Classic/Day/Tinted/Night) · 9 ta tayyor urgʻu rangi +
maxsus rang + «System accent color» · «Your name color», «Auto-night mode», «Font family» ·
«Custom themes» boʻlimi · «Chat wallpaper» (galereya/fayl) va «Adaptive layout for wide screens» ·
«Chat list quick action» · «Stickers and emoji» ning 7 ta boshqaruvi · «Messages» ning
Enter/Ctrl+Enter, ikki marta bosish, javob va reaksiya tugmalari, kanal surish sozlamalari ·
«Keyboard shortcuts» va «Archive settings» havolalari · Power Saving oynasidagi 5 guruh +
«Save Power on Low Battery» · «Window title bar» ning 3 ta belgisi · «System integration» ning
6 ta belgisi (tray, taskbar, monoxrom, avtoishga tushirish, oynalarni tiklash, «Send to») ·
«Performance» (apparat dekodlash, ANGLE) · «Use system spell checker» · «Version and updates»
(avtoyangilanish, **7.4.6 x64**, beta) · «Export Telegram data» va «Experimental settings» ·
«Data and storage» (ulanish turi, yuklab olish yoʻli, lokal xotira, avtomatik yuklash).

## Tasdiqlangan (E2 — hujjatlardan)
Mavzu yuklash/yaratish/yangilash va deep link · mavzu formatining ilovaga bogʻliqligi · chat
mavzulari (emoji asosida) va kolleksion sovgʻa mavzusining bitta chat cheklovi · palitra ID,
ikki xil palitra, yashirin palitralar, fon naqshi emojisi · fonning uch turi, blur 450×450 /
radius 12, parallaks, naqshning shaffofligi, intensivlik ±100, toʻldirish turlari · kanal
fonlari uchun boost sharti.

## Tekshirilishi kerak (NOT VERIFIED)
- **Shrift kattaligi** (font size) — Desktopda alohida sozlama topilmadi; mobil ilovalarda bormi?
- Boshqa platformalardagi **menyu yoʻllari** (macOS, Android, iOS, Web).
- «Default interface scale» slayderining **qiymatlar oraligʻi**.
- `Experimental settings` ichidagi variantlar — ataylab ochilmadi (M49 bilan).
- Mavzu fayli formatining texnik tavsifi (`.tdesktop-theme`) — tdesktop manbasida (E3, M48).

Hammasi `REPORTS/missing_features.md` da qayd etilgan.
