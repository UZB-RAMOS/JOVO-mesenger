# M11 — TELEGRAM BUSINESS

**Tekshirilgan:** rasmiy hujjatlar 2026-11-25 · ilovada tekshirilmagan (E1 yoʻq) ·
**Manbalar:** SRC-019, SRC-021 · **Kartalar:** `features.md` (M11-001 … M11-015)

Telegram Business — oddiy akkauntni mijozlar bilan ishlashga moslashtiruvchi funksiyalar toʻplami:
ish vaqti, manzil, tez javoblar, avtomatik xabarlar, maxsus tanishtiruv, biznes havolalari va
ulangan botlar. [E2|SRC-019]

> **Diqqat:** bu modulda ilovadan olingan dalil (E1) yoʻq — computer-use ruxsati berilmadi.
> Menyu yoʻllari `NOT VERIFIED` deb belgilangan; ularni ilovada koʻrgandan keyin yangilaymiz.

---

## Boshlangʻich: nimadan boshlash kerak

1. **Business boʻlimini toping.** Sozlamalarda «Telegram Business» tugmasi boʻlishi kerak;
   u bosilganda funksiyalar roʻyxati ochiladi. [E2|SRC-019]
2. **Ish vaqtini kiriting.** Bu eng koʻp foyda beradigan birinchi qadam: mijoz sizning qachon
   javob berishingizni koʻradi. Koʻpi bilan 28 ta vaqt oraligʻi (LIM-015). [E2|SRC-019]
3. **Salomlashuv xabarini yozing.** Birinchi marta yozgan odam darhol javob oladi. [E2|SRC-019]
4. **Yoʻqlik xabarini yoqing.** Ish vaqtidan tashqarida avtomatik javob ketadi. [E2|SRC-019]

**Shu toʻrt qadamdan keyin** mijoz hech qachon javobsiz qolmaydi — bu Business ning asosiy foydasi.

## Oʻrta: kundalik ishni tezlashtirish

1. **Tez javoblar toʻplamini tuzing.** Har bir takrorlanadigan savol uchun yorliq: narx, manzil,
   yetkazib berish, ish vaqti. Yorliqda bir nechta xabar boʻlishi mumkin — matn, rasm, fayl. [E2|SRC-019]
2. **Biznes tanishtiruvini sozlang.** Siz bilan hali chati boʻlmagan odam profilni ochganda
   nimani koʻrishini oʻzingiz belgilaysiz. [E2|SRC-019]
3. **Manzilni qoʻshing** — agar jismoniy nuqtangiz boʻlsa. Matnli manzil majburiy (96 belgigacha),
   xarita nuqtasi ixtiyoriy. **Uy manzilini kiritmang:** xarita nuqtasi qoʻshilsa, joylashuv
   yaqin atrofdagi foydalanuvchilarga ham koʻrsatiladi. [E2|SRC-019·LIM-016]
4. **Papka teglari** bilan mijoz chatlarini ajrating (toʻliq tavsif — M04).

## Ilgʻor: oʻlchash va avtomatlashtirish

1. **Har bir marketing kanaliga alohida biznes havolasi yarating** (Instagram, vizitka QR,
   sayt tugmasi). Har bir havolada koʻrishlar hisoblagichi bor — qaysi kanal ishlayotgani
   shundan koʻrinadi. [E2|SRC-019]
2. **Oldindan tayyorlangan matnni havolaga joylang:** mijoz havolani bosganda xabar maydoni
   toʻldirilgan holda ochiladi, ya’ni u nima yozishni oʻylab oʻtirmaydi. Matn havola ichida emas,
   serverda saqlanadi. [E2|SRC-019]
3. **Bot ulang** — takrorlanadigan ishni bot bajaradi. Bot sizning nomingizdan javob yozadi,
   shuning uchun faqat oʻzingiz yozgan yoki toʻliq ishonadigan botni ulang. Ulangan botlar
   Premiumsiz ham ishlaydi. [E2|SRC-019]
4. **Reklama qilsangiz,** homiylik xabarlarini qayta yoqish tugmasini eslang — Premium ularni
   yashiradi, oʻz reklamangizni koʻrish uchun esa yoqish kerak. [E2|SRC-019]

---

## Keng tarqalgan xatolar va professional maslahatlar

- **Xato:** ish vaqtini kiritmay yoʻqlik xabarini yoqish. Natija: xabar notoʻgʻri vaqtda ketadi.
  Avval ish vaqti (M11-002), keyin yoʻqlik xabari (M11-006).
- **Xato:** manzil sifatida uy manzilini kiritish. Manzil ommaviy ma’lumot. [E2|SRC-019]
- **Xato:** notanish botni ulash. Bot shaxsiy yozishmalarni koʻradi va sizning nomingizdan yozadi.
- **Xato:** barcha marketing kanallari uchun bitta havola. Alohida havola — alohida hisoblagich.
- **Maslahat:** salomlashuv xabarida javob vaqtini aniq yozing («1 soat ichida») — bu shikoyatlarni kamaytiradi.
- **Maslahat:** tez javoblar faqat shaxsiy chatlarda ishlaydi, guruhda emas. [E2|SRC-019]

## Obuna haqida ogohlantirish

Ikki rasmiy manba Business ning qanday olinishini **har xil** tasvirlaydi: biri Premium ichida
deydi, ikkinchisi alohida obuna deydi (M11-014). Shuning uchun bu qoʻllanma narx yoki obuna modeli
haqida qat’iy da’vo qilmaydi. Toʻlov bilan bogʻliq hech bir amalni men bajarmayman (H13).

## Bogʻliq modullar

- Premium funksiyalari va obuna mexanikasi → **M10**
- Bot asoslari → **M07** · ilgʻor bot muhandisligi → **M42**
- Papkalar va teglar → **M04** · Stories → **M12** · Emoji status → **M01**
- Joylashuv va maxfiylik → **M36**, **M02** · Reklama → **M30** · Statistika → **M46**
