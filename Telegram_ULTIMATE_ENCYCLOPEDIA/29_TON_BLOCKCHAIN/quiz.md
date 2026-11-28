# M29 — test (10 savol)

1. Telegramning rasmiy hujjatlarida TON **qaysi toʻrt** joyda uchraydi?
2. Nanogram nima va API dagi sonni qanday oʻqish kerak?
3. `tg://ton` havolasi nimani ochadi?
4. Kanal daromadini yechishning rasmiy ketma-ketligi qanday?
5. Kolleksiya sovgʻasini NFT ga chiqarish uchun nima kerak?
6. «Hosted» sovgʻada egalik kimda qoladi va buni qaysi maydon koʻrsatadi?
7. `api/config` sahifasidagi sonlar **joriy narxmi**? Nega?
8. Standart konfiguratsiyada Stars sotib olish va yechib olish kurslari qanday?
9. Profilda noyob sovgʻa koʻrinsa, u **egalikni isbotlaydimi**?
10. Nega bu modulda TON narxi, hamyon tanlash va soliq haqida hech narsa yoʻq?

---

## Javoblar kaliti

1. **Daromadni yechish** (TON hamyoniga) · **kolleksiya sovgʻasini NFT ga
   chiqarish** · **hosted sovgʻalar** · **Fragment kolleksiyalari** (username va
   telefon raqami egaligi). [M29-001 · SRC-071, SRC-079, SRC-080]
2. Nanogram — Gramning **1/1 000 000 000** qismi; `starsTonAmount` miqdorni shu
   birlikda beradi. API dagi sonni **milliardga boʻlib** oʻqish kerak.
   [M29-002 · LIM-079]
3. **TON balansi** sahifasini: toʻldirish tugmasi, **TON tranzaksiyalari tarixi** va
   **statistika**. `tg://settings/ton` bilan bir xil. [M29-003 · SRC-041]
4. Balans → **2SV paroli** (SRP) → metod **Fragment** sahifasiga havola qaytaradi →
   foydalanuvchi **TON hamyoni manzilini** kiritadi. Reklama daromadi uchun ham shu
   metod, **`ton` flagi** bilan. [M29-004 · SRC-071]
5. **2SV paroli** va (agar qoʻyilgan boʻlsa) **`can_export_at`** sanasining kelishi.
   Metod Fragment sahifasiga havola beradi. [M29-005 · SRC-079]
6. Egalik **TON hamyonida** qoladi — uni **`owner_address`** koʻrsatadi;
   **`host_id`** esa sovgʻani **koʻrsatayotgan** profil. Oʻtkazish, sotish va
   chiqarish **egada**. [M29-006 · SRC-079]
7. **Yoʻq.** Bular **standart (default)** qiymatlar: hujjat kalit ishlash vaqtida
   mavjud boʻlmasa standart obyektdagi qiymat ishlatilishini yozadi. **Jonli server
   qiymati boshqa boʻlishi mumkin** va kurs bozorga qarab oʻzgaradi.
   [M29-008 · SRC-087]
8. Standart qiymatlar: `stars_usd_sell_rate_x1000` = **1410**,
   `stars_usd_withdraw_rate_x1000` = **1300** — ya’ni standart konfiguratsiyada
   **yechish kursi pastroq**. Bu M27-013 va M28-019 ning **uchinchi** tasdigʻi.
   [M29-009 · LIM-086, LIM-087]
9. **Yoʻq.** Hosted sovgʻada egalik TON hamyonida qoladi, profil esa faqat
   **koʻrsatadi** — shuning uchun profil yoki skrinshot egalikni **isbotlamaydi**.
   [M29-006, M29-013 · SRC-079]
10. Ikki sabab: **H13** — loyiha pul amallarini bajarmaydi va moliyaviy maslahat
    bermaydi; **dalil qoidasi** — rasmiy Telegram hujjatida yoʻq narsa yozilmaydi.
    Hamyon ochish, narx va soliq Telegram hujjatlaridan **tashqarida**.
    [M29-012]
