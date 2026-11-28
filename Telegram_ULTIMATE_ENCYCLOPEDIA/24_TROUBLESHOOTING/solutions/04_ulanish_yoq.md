# 04 — «Connecting…» da qolib ketdi

## 1. Belgi
Sarlavhada **«Connecting…»** yoki **«Waiting for network»** uzoq turadi; xabarlar
yuborilmaydi va yangilari kelmaydi.

## 2. Tezkor tekshiruv (T0)
1. Boshqa ilovada internet ishlayaptimi? (brauzer, boshqa messenjer)
2. **Proksi yoqilganmi?** Yoqilgan boʻlsa — proksi serveri oʻchgan boʻlishi mumkin
   (M18-001, M18-002).
3. **VPN** yoqiqmi? Rasmiy maslahat: VPN yoki boshqa ilovalar Telegramning ulanishini
   cheklamayotganini tekshiring. [E4|SRC-062]

## 3. Sabab
Telegram bir nechta **ma’lumot markazi** (DC) bilan ishlaydi va mijoz ularga bir nechta
**transport** orqali ulanadi (M18-004, M18-005). «Connecting…» — mijoz **DC ga yetib
bora olmayotgani** belgisi: tarmoq, firewall, proksi yoki transport bloklangan.

Qoʻshimcha mexanizm: ba’zi soʻrovlar **boshqa DC ga yoʻnaltiriladi** (303 SEE_OTHER:
`PHONE_MIGRATE_X`, `FILE_MIGRATE_X`, `NETWORK_MIGRATE_X`, `USER_MIGRATE_X`) — yoʻnaltirish
toʻsilsa, ilova «ulanmoqda» holatida qoladi. [E2|SRC-052]

**Alohida belgi:** `AUTH_KEY_DUPLICATED` (406) — bitta seans **ikki parallel TCP
ulanishi** orqali soʻrov yuborganda chiqadi; server seansni **bekor qiladi** va qaytadan
kirish kerak boʻladi. [E2|SRC-052] Bu odatda nostandart mijoz yoki buzilgan nusxa belgisi.

## 4. Yechim
1. **Tarmoqni almashtiring:** Wi-Fi ↔ mobil internet. · **T0**
2. Proksi yoqiq boʻlsa — uni **oʻchirib** sinab koʻring (M18-002). · **T1**
3. Ilovani **qayta ishga tushiring**; Desktopda ilovani toʻliq yopib qayta oching
   (M19-009). · **T1**
4. Tashkilot tarmogʻida boʻlsangiz — **firewall** cheklovi boʻlishi mumkin; rasmiy
   maslahat: tarmoq administratoriga murojaat qilish. [E4|SRC-062] · **T0**
5. Barcha qurilmalarda bir xil muammo boʻlsa — bu **tarmoq**, Telegram emas.

> **H6:** bu bobda **bloklashni chetlab oʻtish** usullari berilmaydi. Proksi/VPN faqat
> **ishlayotganini tekshirish** uchun eslatiladi (M18 dagi bir xil qoida).

## 5. Oldini olish
- Proksi ishlatsangiz — **zaxira** usulni biling (M18).
- Desktopning **portativ** nusxasi USB dan ishlaganda tarmoq profili boshqa boʻlishi
  mumkin (M19-002).

## 6. Bu sizning holatingiz emas, agar…
- …ilova ulangan, lekin **fayllar** yuklanmasa → bu **fayl DC si** masalasi
  (`FILE_MIGRATE_X`, M18-007, M09). [E2|SRC-052]
- …faqat **qoʻngʻiroq** sifati yomon boʻlsa → M13 (relay va P2P).
- …«Connecting…» emas, balki **kirish** ekranida boʻlsangiz →
  [`01_kirish_kodi_kelmadi.md`](01_kirish_kodi_kelmadi.md).
