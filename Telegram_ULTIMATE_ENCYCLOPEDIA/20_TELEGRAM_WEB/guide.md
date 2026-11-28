# M20 — TELEGRAM WEB

**Tekshirilgan:** rasmiy manbalar 2026-11-26 · **brauzerda kirilmadi**
**Manbalar:** SRC-045 … SRC-048 · **Kartalar:** `features.md` (M20-001 … M20-014)

> Bu modulda **E1 yoʻq va skrinshot yoʻq**: Telegram Webga kirish yangi seans yaratadi (T2),
> kirish sahifasida esa **QR kod** boʻladi — u kirish kaliti, suratga olinmaydi (H1).

---

## Boshlangʻich: qaysi «Telegram Web» ekanini aniqlang

Telegramning **ikkita** rasmiy veb-mijozi bor va ular **bir xil emas**: [E2|SRC-045, SRC-046]

| | Web A | Web K |
|---|---|---|
| Manzil | `web.telegram.org/a` | `web.telegram.org/k` |
| Repozitoriya | `Ajaxy/telegram-tt` | `morethanwords/tweb` |
| Kelib chiqishi | Telegram tanlovida **1-oʻrin** [E3\|SRC-047] | **Webogram** asosida [E3\|SRC-048] |
| Litsenziya | GPL v3 | GPL v3 |

Muammo yoki savol boʻlganda **qaysi birini** ishlatayotganingizni ayting — javob boshqacha
boʻlishi mumkin.

## Oʻrta: xavfsizlik — bu modulning asosiy mavzusi

1. **Veb seansi = yangi seans.** Brauzerda kirsangiz, akkauntingizga yana bitta faol seans
   qoʻshiladi. Uni istalgan vaqtda boshqa qurilmadan tugatish mumkin (M02).
2. **QR kodga ehtiyot boʻling.** U — kirish kaliti. Hech kimning QR kodini skanerlamang va
   oʻzingiznikini hech kimga koʻrsatmang (M45).
3. **Yorliqni yopish — chiqish emas.** Umumiy kompyuterda ishni tugatgach, ilovadan
   **chiqing**, soʻng boshqa qurilmadan seanslar roʻyxatini tekshiring.
4. **Maxfiy oyna** ishlatish yaxshi odat: brauzer yopilganda ma’lumot qolmaydi.
5. **Brauzer keshi.** Web A koʻp bosqichli keshlash va PWA ishlatadi — ya’ni ma’lumotning
   bir qismi brauzeringizda qoladi; umumiy kompyuterda uni tozalang. [E3|SRC-047]

## Ilgʻor: texnik asos va self-hosting

1. **Web A** oʻzining **Teact** freymvorkida yozilgan va MTProto uchun **GramJS** ning
   maxsus versiyasidan foydalanadi; WebSockets, Web Workers, **WebAssembly**, PWA, ovoz
   yozish va media oqimi ishlatiladi. Ya’ni brauzerda **toʻliq mijoz** ishlaydi. [E3|SRC-047]
2. **Web K** `pnpm` bilan quriladi va **Docker** konteynerlari bilan ishga tushirilishi
   mumkin. [E3|SRC-048]
3. **Self-hosting sharti:** Web A ni ishga tushirish uchun `my.telegram.org` dan
   **`API ID` va `API hash`** olinadi va `.env` ga yoziladi. Bu qiymatlar — **shaxsiy
   sirlar**: repozitoriyaga yuklanmaydi, skrinshotga tushmaydi (H1). API shartlari — **M21**. [E3|SRC-047]
4. **Brauzer mosligi** uchun rasmiy roʻyxat topilmadi; texnik talablardan (WebAssembly,
   Web Workers) zamonaviy brauzer kerakligi **xulosa** sifatida chiqadi — bu dalil emas
   (`NOT VERIFIED`). [E3|SRC-047]

---

## Keng tarqalgan xatolar va professional maslahatlar

- **Xato:** «Telegram Web» deb bitta narsani tushunish. Ikkitasi bor va ular farq qiladi.
- **Xato:** begona kompyuterda yorliqni yopib ketish — seans ochiq qoladi (M20-007).
- **Xato:** kimdir yuborgan QR kodni skanerlash. Bu — akkauntni berish (M20-005, M45).
- **Xato:** veb-mijozni «cheklangan sayt» deb hisoblash. U MTProto ni brauzerda bajaradi,
  ovoz yozadi va media uzatadi (M20-009).
- **Maslahat:** umumiy kompyuterda **maxfiy oyna** + ishdan keyin **chiqish** + boshqa
  qurilmadan **seanslarni tekshirish** — uchta qadam, bir daqiqa vaqt.
- **Maslahat:** veb-mijozni PWA sifatida oʻrnatsangiz, u alohida oynada ochiladi — lekin
  bu baribir **brauzer seansi**.

## Bogʻliq modullar

- Seanslar va 2SV → **M02** · Autentifikatsiya oqimi va QR login → **M34**
- Tahdid modeli (QR firibgarligi) → **M45** · Bildirishnomalar → **M17**
- Desktop mijozi → **M19** · Ochiq kod va mijozlar ekotizimi → **M48**
- API shartlari va `api_hash` → **M21** · Saqlash va kesh → **M09**
