# 03 — Bildirishnoma kelmaydi

> **Manba haqida halol ogohlantirish:** rasmiy FAQ bu mavzu uchun batafsil qoʻllanmaga
> havola beradi, lekin oʻsha qoʻllanma **2017-yil 11-fevral** sanali va Android 5–9
> hamda GCM davriga tegishli. Shuning uchun uning platforma qadamlari **tarixiy** deb
> belgilanadi (tier B). [E4|SRC-062] Zamonaviy, tekshirilgan Desktop qatlami — **M17**.

## 1. Belgi
Xabar keladi, lekin ovoz/banner **yoʻq**; yoki ilova ochilganda xabarlar «birdan»
paydo boʻladi.

## 2. Tezkor tekshiruv (T0)
1. **Internet bormi?** Aviarejim, mobil internet ruxsati, Wi-Fi firewall, VPN. [E4|SRC-062]
2. **Chat ovozsiz qilinganmi?** Chat profilida bildirishnoma holatini koʻring. [E2|SRC-004]
3. **Boshqa qurilmada oʻqilganmi?** Koʻp qurilmada ishlatilsa, xabar oʻsha yerda
   oʻqilgan boʻlishi mumkin. [E4|SRC-062]
4. **Chiqib ketganmisiz?** Tizimdan chiqilgan boʻlsa bildirishnoma **umuman**
   kelmaydi. [E4|SRC-062]

## 3. Sabab
Bildirishnoma **uch qavatli**: Telegram sozlamasi → tizim (OS) sozlamasi → ishlab
chiqaruvchi quvvat boshqaruvi. Uchinchi qavat eng kam ma’lum va eng koʻp aybdor.

**Android:** rasmiy FAQ **Huawei va Xiaomi** qurilmalarining «yovuz task killer»
xizmatlarini **nomi bilan** sanaydi va ularni chetlab oʻtish yoʻlini beradi:
Huawei — `Phone Manager App > Protected Apps`, Xiaomi — `Services > Security >
Permissions > Autostart`. Shuningdek **Google Play Services** oʻrnatilgan boʻlishi
shart va quvvat tejash dasturlarida Telegram **oq roʻyxatda** boʻlishi kerak;
`Importance` esa **«High»** yoki undan yuqori. [E2|SRC-004]

**iOS:** FAQ aniq bir «hiyla» beradi — ilovani toʻliq yopish, tizim sozlamalarida
ogohlantirish uslubini **NONE** qilish, ilovani qayta ochish va uslubni **banner** ga
qaytarish. [E2|SRC-004]

**Desktop:** bu yerda qatlamlar boshqacha: Telegramning oʻz sozlamalari, Windows
bildirishnomalari va **Focus rejimi** (M17-008), badge hisoblagichi (M17-007).
Toʻliq va **E1 bilan tekshirilgan** tavsif — M17 da.

## 4. Yechim
1. **Telegram qavati:** `Settings › Notifications and Sounds` — asosiy kalit, toifa,
   chat istisnosi (M17-003). · **T1**
2. **OS qavati:** tizim sozlamalarida Telegram bildirishnomalariga ruxsat. · **T1**
3. **Quvvat qavati (Android):** Telegramni oq roʻyxatga qoʻshing; Huawei/Xiaomi uchun
   yuqoridagi aniq yoʻllar. [E2|SRC-004] · **T1**
4. **Ilova va OS yangilanishi** — ikkisi ham oxirgi versiyada boʻlsin. [E4|SRC-062] · **T1**
5. **Xotira:** Androidda ichki xotirada joy boʻlishi kerak (SD karta hisoblanmaydi). [E4|SRC-062] · **T1**
6. Desktopda: `Respect system Focus mode` holatini tekshiring (M17-008). · **T1**

## 5. Oldini olish
- Bildirishnomani **toifa** darajasida boshqaring, chatlarni birma-bir ovozsiz qilib
  chiqmang (M17-003 → M23-004).
- Yangi telefon olganda **birinchi** ish: quvvat tejash oq roʻyxati.
- Ovozsiz chatlarni umumiy hisobga qoʻshmaslik badgeni ma’noli qiladi (M17-007).

## 6. Bu sizning holatingiz emas, agar…
- …bildirishnoma **keladi**, lekin matn koʻrinmasa → bu sozlama: `Preview` oʻchirilgan
  (M17-002), nosozlik emas.
- …**hech qanday** xabar kelmasa va ilova «Connecting…» da tursa →
  [`04_ulanish_yoq.md`](04_ulanish_yoq.md).
- …faqat **bitta** chatdan kelmasa → oʻsha chat ovozsiz qilingan (M04).
