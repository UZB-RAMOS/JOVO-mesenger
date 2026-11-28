# 01 — Kirish kodi kelmayapti

## 1. Belgi
Telefon raqami kiritildi, lekin SMS kelmadi; ekranda hisoblagich tugadi yoki
«kodni qayta yuborish» tugmasi paydo boʻldi.

## 2. Tezkor tekshiruv (T0, 2 daqiqa)
1. **Raqam xalqaro formatdami?** `+(davlat kodi)(operator kodi)(raqam)` — bu rasmiy
   FAQ ning birinchi maslahati. [E2|SRC-004]
2. **Telegram ilovasini tekshiring, SMS ni emas.** Agar yaqinda boshqa qurilmada
   (yoki shu qurilmadagi boshqa ilovada) Telegramdan foydalangan boʻlsangiz, kod
   **SMS oʻrniga Telegram ichida** — «Telegram» nomli, koʻk belgili tasdiqlangan
   chatda keladi. [E2|SRC-004] Texnik jihatdan bu `auth.sentCodeTypeApp`: kod
   **barcha boshqa kirgan seanslarga** xizmat xabari sifatida yuboriladi. [E2|SRC-059]
3. **Raqam mobilmi?** Telegram **statsionar (landline) raqamlarni qoʻllab-quvvatlamaydi**. [E2|SRC-004]

## 3. Sabab
Kodni yetkazishning **oʻn xil** usuli bor va tanlovni **server** qiladi:
Telegram xabari, SMS, qoʻngʻiroq, flash-qoʻngʻiroq, javobsiz qoʻngʻiroq,
e’pochta kodi, Fragment SMS, Firebase SMS, bir soʻzli SMS, bir iboradan SMS. [E2|SRC-059]

Shuning uchun «SMS kelmadi» degani «kod kelmadi» degani **emas**: kod boshqa kanalga
ketgan boʻlishi mumkin.

**Ikki muhim nuans:**
- **Qoʻngʻiroq bilan kod** ba’zi operatorlarda **ishlamaydi** yoki **ikki bosqichli
  tasdiqlash yoqilgan** boʻlishini talab qiladi. [E2|SRC-004]
- **Firebase SMS** faqat **rasmiy mobil ilovalarda** ishlaydi; ya’ni ba’zi holatlarda
  SMS yoki qoʻngʻiroq bilan kodni **faqat rasmiy ilova** oladi. Uchinchi tomon va
  nomobil rasmiy ilovalar boshqa usullardan foydalanadi. [E2|SRC-059]

**Chastota chegarasi:** har bir raqam uchun **kuniga cheklangan** urinish bor
(hujjatda «masalan, 5, lekin bu oʻzgarishi mumkin»); undan keyin **keyingi kungacha**
FLOOD xatosi qaytadi. [E2|SRC-059 · LIM-059] Shuning uchun **qayta-qayta soʻrash
muammoni kuchaytiradi**.

**Alohida holat — pullik kirish:** ba’zi davlat/operatorlarda SMS tasdiqlash qimmat
boʻlgani uchun server `auth.sentCodePaymentRequired` qaytarishi mumkin: bunda kirish
uchun **Premium obunasi** talab qiladigan maxsus oqim ishlatiladi (faqat rasmiy
mijozlarda). [E2|SRC-059]

## 4. Yechim
1. **Kuting** — ekrandagi hisoblagich tugashini. Keyin «qayta yuborish» **bir marta**
   bosiladi: u kodni **boshqa** usul bilan yuboradi (`next_type`). [E2|SRC-059] · **T0**
2. Hisoblagich har safar uzayadi — **ketma-ket bosmang** (LIM-059). · **T0**
3. Boshqa qurilmada Telegram ochiq boʻlsa — **«Telegram» chatini** oching. · **T0**
4. Rasmiy boʻlmagan mijozdan kirmoqchi boʻlsangiz — **rasmiy ilovadan** urinib
   koʻring (Firebase cheklovi). · **T1**
5. Yordam: rasmiy FAQ kirish muammolari uchun **web forma** beradi (`telegram.org/support`)
   va X da **@smstelegram** rasmiy akkauntini koʻrsatadi. [E2|SRC-004, SRC-060] · **T2**
   (formaga shaxsiy ma’lumot **siz** kiritasiz — loyiha buni bajarmaydi, H7)

## 5. Oldini olish
- Telegram **ishlaydigan** raqamga bogʻlanganiga ishonch hosil qiling. Rasmiy FAQ buni
  **ogohlantirish** bilan yozadi: Telegram orqali kod olish **yangi raqamga oʻtishning
  oʻrnini bosmaydi** — aks holda akkauntni **butunlay** yoʻqotish xavfi bor. [E2|SRC-004]
- **Kirish e’pochtasi** sozlangan boʻlsa, kod shu manzilga ham kelishi mumkin; manzilni
  yoʻqotmang (uni tiklash alohida oqim). [E2|SRC-059]
- **Kodni hech kimga yubormang va skrinshot qilmang:** server kodni **avtomatik bekor
  qiladi**, agar u boshqa chatga forward qilinsa yoki xabar ichida yuborilsa; mijoz esa
  skrinshot/forwardda kodni darhol bekor qilishi kerak. Kod — `777000` xizmat
  foydalanuvchisidan kelgan **5–7 raqamli** ketma-ketlik. [E2|SRC-059 · LIM-060]
  Ya’ni «kodni doʻstimga yubordim, endi ishlamayapti» — **normal** xatti-harakat.

## 6. Bu sizning holatingiz emas, agar…
- …kod **keldi**, lekin keyin parol soʻralsa → bu **2SV** (ikki bosqichli tasdiqlash),
  `SESSION_PASSWORD_NEEDED`. Parolni faqat **siz** bilasiz. [E2|SRC-059]
- …kod **muddati tugagan** deb yozsa (`PHONE_CODE_EXPIRED`) → yangi kod soʻraladi. [E2|SRC-052]
- …akkaunt **cheklangan** boʻlsa → [`02_akkaunt_cheklandi.md`](02_akkaunt_cheklandi.md).
- …telefon **yoʻqolgan** boʻlsa → [`07_telefon_yoqoldi.md`](07_telefon_yoqoldi.md).
