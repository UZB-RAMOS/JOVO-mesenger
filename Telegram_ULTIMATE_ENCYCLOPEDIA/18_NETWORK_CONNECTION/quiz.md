# M18 — test (10 savol)

1. `Connection type` oynasida qanday toʻrtta tanlov bor?
2. Telegram qanday ikki xil proksini qoʻllab-quvvatlaydi va ularning parametrlari nimada farq qiladi?
3. SOCKS5 proksi havolasini birovga yuborish nega xavfli?
4. Proksi operatori nimani koʻradi va nimani koʻrmaydi?
5. MTProto ning toʻrtta transporti qaysilar?
6. Qaysi transport obfuskatsiya bilan birga, provayder bloklariga qarshi deb keltirilgan?
7. DC larning IP va portlari haqida hujjat nima deydi?
8. `PHONE_MIGRATE_X` va `NETWORK_MIGRATE_X` qachon qaytariladi?
9. Fayl notoʻgʻri DC dan soʻralsa nima boʻladi?
10. CDN lar fayllarni almashtira oladimi?

---

## Javoblar kaliti

1. **Try connecting through IPv6** (belgi), **Disable proxy**, **Use system proxy settings**,
   **Use custom proxy**. Pastda `Add proxy` tugmasi ham bor. [M18-001, E1]
2. **MTProxy** — Telegramning oʻz turi, `server`, `port` va **`secret`** bilan;
   **SOCKS5** — umumiy standart, `server`, `port` va ixtiyoriy `user`/`pass` bilan. [M18-002]
3. Chunki havola parametrlarni **oʻz ichida** olib yuradi — SOCKS5 holatida **parol ham
   havolada** boʻladi. [M18-003]
4. **Koʻrmaydi:** xabar mazmunini (MTProto shifrlangan). **Koʻradi:** siz uning serveriga
   ulanayotganingizni, ulanish vaqti va hajmini. Shuning uchun proksi — maxfiylik emas,
   ulanish vositasi. [M18-004]
5. **Abridged**, **Intermediate**, **Padded intermediate**, **Full**. [M18-005]
6. **Padded intermediate** — hujjatda obfuskatsiya yoqilgan holda, provayder bloklarini
   chetlab oʻtish uchun moʻljallangani aytilgan. [M18-005]
7. Ular **tez-tez oʻzgaradi** — proksi serverlar yuklamasi va foydalanuvchi joylashuviga
   qarab. Shuning uchun statik IP roʻyxati ishonchsiz. [M18-006]
8. Birinchisi — telefon raqami **boshqa DC da roʻyxatdan oʻtgan** boʻlsa; ikkinchisi — yangi
   foydalanuvchi uchun **IP boʻyicha eng yaqin DC** ga yoʻnaltirishda. Yoʻnaltirishlarning
   95% i kirish bosqichida. [M18-007]
9. **`FILE_MIGRATE_X`** xatosi qaytadi — fayl faqat oʻzi saqlangan DC dan olinadi (`dc_id`). [M18-008]
10. **Yoʻq.** CDN lar faqat **shifrlangan** ma’lumot oladi, uni ocha olmaydi va almashtira
    olmaydi; muammo boʻlsa fayl toʻgʻridan-toʻgʻri Telegram serveridan keladi. [M18-010]

**Baholash:** 9–10 — ilgʻor · 6–8 — oʻrta · 0–5 — `guide.md` ni qaytadan oʻqing.
