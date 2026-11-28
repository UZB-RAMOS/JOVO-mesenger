# M18 — NETWORK & CONNECTION

**Tekshirilgan:** **Telegram Desktop 7.4.6 x64 (Windows), 2026-11-26 — ilovada koʻrildi (E1)**
**Manbalar:** E1 · SRC-039, SRC-040, SRC-041, SRC-042 · **Kartalar:** `features.md` (M18-001 … M18-014)

> **Modul qoidasi (H6):** bu yerda tarmoq **qanday ishlashi** tushuntiriladi. Bloklashni
> chetlab oʻtish yoʻriqnomasi, noma’lum proksi tavsiyasi yoki tashkilot nazoratini aylanib
> oʻtish koʻrsatmasi **berilmaydi**.

---

## Boshlangʻich: ulanish sozlamalari qayerda

1. `Settings › Advanced › Connection type` ni oching — joriy holat shu yerda koʻrinadi. [E1]
2. Oynada toʻrt tanlov bor: **IPv6 orqali urinish**, **proksisiz**, **tizim proksisi** va
   **oʻz proksingiz**. [E1 · IMG-0003]
3. Proksi qoʻshish uchun **Add proxy** tugmasi bor — bu **forma**, ya’ni ehtiyot bilan
   ishlatiladigan joy (men uni ochmadim).
4. Agar hech narsa oʻzgartirmoqchi boʻlmasangiz — **Close** bilan chiqing.

## Oʻrta: proksi nima va nimaga aralashadi

1. **Ikki xil proksi** bor: **MTProxy** (Telegramning oʻzi uchun, `secret` kaliti bilan) va
   **SOCKS5** (umumiy standart, login/parol bilan). [E2|SRC-041]
2. **Proksi havolasi** `t.me` yoki `tg://` koʻrinishida boʻladi va **parametrlarni oʻz ichida
   olib yuradi** — SOCKS5 holatida **parol ham havolada** boʻladi. Shuning uchun proksi
   havolasini birovga yuborish = parolni yuborish. [E2|SRC-041]
3. **Proksi maxfiylik vositasi emas.** Mazmun MTProto bilan shifrlangan boʻlib qoladi, lekin
   siz **begona serverga** ulanasiz — u ulanish faktini, vaqtini va hajmini biladi.
   Noma’lum ommaviy proksilar ishlatilmaydi (M18-004).
4. **Chatda kelgan proksi havolasini bosmang** — bu oʻz trafigingizga begona serverni
   qoʻyish demakdir (M45).

## Ilgʻor: MTProto transportlari va data markazlar

1. **Toʻrt transport:** *abridged* (eng ixcham), *intermediate* (4 baytli moslashuv),
   *padded intermediate* (toʻldirishli — hujjatda obfuskatsiya bilan birga, provayder
   bloklariga qarshi deb keltirilgan) va *full* (CRC bilan). Serverni ularni **sarlavha**
   boʻyicha ajratadi. [E2|SRC-039]
2. **DC lar:** serverlar bir necha data markazga boʻlingan; roʻyxat konfiguratsiya orqali
   olinadi va **IP hamda portlar tez-tez oʻzgaradi**. Shuning uchun «Telegram IP larini
   roʻyxatga olaman» degan yondashuv ishonchsiz. [E2|SRC-040]
3. **Migratsiya:** birinchi ulanishda mijoz tasodifiy manzilga ulanadi, keyin server uni
   kerakli DC ga yoʻnaltiradi (`PHONE_MIGRATE_X` yoki `NETWORK_MIGRATE_X`). Yoʻnaltirishlarning
   **95% i** aynan kirish bosqichida yuz beradi. [E2|SRC-040·LIM-048]
4. **Fayllar DC ga bogʻlangan:** notoʻgʻri DC dan soʻralsa `FILE_MIGRATE_X` qaytadi. [E2|SRC-040]
5. **Kalitlar DC lar orasida koʻchirilmaydi** — har bir yangi DC bilan shifrlangan ulanish
   noldan quriladi. Bu xavfsizlik uchun muhim fakt. [E2|SRC-040]
6. **CDN** faqat **shifrlangan** ma’lumot oladi: uni ocha olmaydi va almashtira olmaydi;
   muammo boʻlsa fayl toʻgʻridan-toʻgʻri Telegram serveridan keladi. [E2|SRC-042]

---

## Diagnostika tartibi (qisqacha)

| Belgi | Avval nimani tekshirish |
|---|---|
| «Connecting…» uzoq turadi | tarmoq; keyin `Connection type` (proksi yoqilganmi?) |
| Faqat **fayllar** yuklanmayapti | fayl boshqa DC da boʻlishi mumkin (`FILE_MIGRATE_X`) |
| Kirishda uzilish | DC migratsiyasi — normal xulq, qayta urinib koʻring |
| Proksi bilan sekin | proksi serveri yuklangan; **noma’lum proksini almashtirmang** |

Toʻliq nosozliklar qoʻllanmasi — **M24**.

## Keng tarqalgan xatolar va professional maslahatlar

- **Xato:** proksini «maxfiylik» vositasi deb oʻylash. U — **ulanish** vositasi (M18-004).
- **Xato:** chatdan kelgan proksi havolasini bosish. Bu — begona serverni trafigingizga
  qoʻshish (M18-003).
- **Xato:** proksi havolasini (ayniqsa SOCKS5 ni) doʻstga yuborish — parol ham ketadi.
- **Xato:** Telegram IP larini qoʻlda firewallga yozish — ular oʻzgaruvchan (M18-006).
- **Maslahat:** sekin internetda **avtomatik media yuklashni** kanal va guruhlar uchun
  oʻchiring (M18-011 → M09).
- **Maslahat:** ulanish muammosida avval **boshqa tarmoqda** sinab koʻring — shunda muammo
  tarmoqdami yoki ilovadami ekani darhol ayon boʻladi.

## Bogʻliq modullar

- MTProto va shifrlash → **M41** · Infratuzilma, CDN, MTProxy serverlari → **M44**
- Nosozliklar → **M24** · Fayllar va saqlash → **M09** · Sozlamalar → **M16**
- Tahdid modeli va havola xavfsizligi → **M45** · Autentifikatsiya oqimi → **M34**
- Telegram Web → **M20**
