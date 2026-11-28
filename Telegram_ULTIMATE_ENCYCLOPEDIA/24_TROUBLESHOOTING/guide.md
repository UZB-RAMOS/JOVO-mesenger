# M24 — TROUBLESHOOTING (foydalanuvchi darslligi)

**Tekshirilgan:** rasmiy manbalar 2026-11-26 · **Kartalar:** `features.md` (M24-001 … M24-022)
**Manbalar:** SRC-004, SRC-005, SRC-052, SRC-058, SRC-059, SRC-060, SRC-061, SRC-062
**Yechimlar:** [`solutions/`](solutions/) — 8 muammo, har biri olti qismli

> **Halol boshlanish:** Telegramning nosozliklar boʻyicha hujjati **ikki qavatda**
> yashaydi. Foydalanuvchi qavati — `telegram.org/faq` ichidagi **Troubleshooting**
> boʻlimi va alohida **Spam FAQ**. Texnik qavat — `core.telegram.org/api/errors` va
> `api/auth`. Koʻp savollarga javob **faqat texnik qavatda** bor, shuning uchun bu
> modulda ikkisi birlashtirilgan. [E2|SRC-004, SRC-058, SRC-052, SRC-059]

---

## Boshlangʻich: nosozlikni qidirishning tartibi

**Birinchi savol har doim bitta:** bu **menda**, **tarmoqda** yoki **serverda**?
Telegram bu savolga aniq javob beradi, chunki xato **raqamlangan**: [E2|SRC-052]

- **400** — soʻrovda xato (demak menda);
- **401** — seans yaroqsiz (qaytadan kirish kerak);
- **403** — suhbatdosh ruxsat bermayapti (masalan bloklagan);
- **420** — chastota chegarasi (kutish kerak);
- **500** — server (kutish kerak, xabar berish mumkin);
- **303** — soʻrov **boshqa DC** ga yuborilishi kerak (tarmoq/marshrut).

Shuning uchun M24 ning birinchi maslahati: **xato matnini yozib oling**. U eng
qimmatli diagnostika ma’lumoti.

## Oʻrta: eng koʻp uchraydigan toʻrt muammo

### 1. Kirish kodi kelmayapti
Kod **oʻn xil** yoʻl bilan kelishi mumkin va tanlovni **server** qiladi. [E2|SRC-059]
Eng koʻp oʻtkazib yuborilgan variant — kod **SMS da emas, Telegram ichida**: agar yaqinda
boshqa qurilmada ishlatgan boʻlsangiz, u «Telegram» nomli, **koʻk belgili** chatda
turadi. [E2|SRC-004]

Yana ikki fakt koʻpchilikni hayron qoldiradi:
- qoʻngʻiroq bilan kod ba’zi operatorlarda **yoʻq** yoki **2SV** talab qiladi; [E2|SRC-004]
- **statsionar** raqamlar qoʻllab-quvvatlanmaydi. [E2|SRC-004]

Va eng muhimi: **kodni hech kimga yubormang** — server uni forward qilinganda
**avtomatik bekor qiladi**. [E2|SRC-059]
→ [`solutions/01`](solutions/01_kirish_kodi_kelmadi.md)

### 2. Akkaunt cheklangan
Bu yerda M24 ning asosiy hissasi bor: **ikki xil** holat mavjud va ular aralashtirilsa,
notoʻgʻri narsa qilinadi.

| | **Limited** | **Frozen** |
|---|---|---|
| Nega | spam shikoyatlari | jiddiy ToS buzilishi |
| Yozish | **kontaktlarga** mumkin | hech kimga mumkin emas |
| Vaqt | kutish **yordam beradi** | kutish **zarar qiladi** (akkaunt oʻchiriladi) |
| Qayerga | **@SpamBot** | **ilova ichidan** apellatsiya |

[E2|SRC-058, SRC-004, SRC-059] → [`solutions/02`](solutions/02_akkaunt_cheklandi.md)

### 3. Bildirishnoma kelmaydi
Uch qavat: Telegram → tizim → **ishlab chiqaruvchi quvvat boshqaruvi**. Rasmiy FAQ
uchinchi qavatdagi ikki aybdorni **nomi bilan** sanaydi (Huawei, Xiaomi) va aniq yoʻlni
beradi. [E2|SRC-004] → [`solutions/03`](solutions/03_bildirishnoma_kelmaydi.md) · uy moduli **M17**

### 4. Xabar ketmaydi
Uchta boshqa sabab: **cheklov**, **pullik xabar** (Stars) yoki **slowmode**. Belgilari
oʻxshash, yechimlari butunlay boshqa. [E2|SRC-004, SRC-052, SRC-058]
→ [`solutions/06`](solutions/06_xabar_ketmaydi.md)

## Ilgʻor: kam ma’lum, lekin tez-tez uchraydigan mexanizmlar

- **`AUTH_KEY_DUPLICATED`** — bitta seans ikki parallel ulanishdan soʻrov yuborsa, server
  seansni **bekor qiladi**. «Oʻz-oʻzidan chiqib ketdi» holatining tipik sababi. [E2|SRC-052]
- **`future_auth_token`** — kodsiz kirish normal: mijoz oldingi chiqishdan qolgan tokenni
  (koʻpi bilan **20 ta**) ishlatadi. [E2|SRC-059 · LIM-061]
- **Yangi seans tasdigʻi** — «bu sizmi?» bannerini e’tiborsiz qoldirsangiz, seans
  **avtomatik** tasdiqlanadi. [E2|SRC-059]
- **Kunlik urinish chegarasi** — har raqam uchun kuniga cheklangan kirish urinishi
  (hujjatda «masalan, 5»); undan keyin **keyingi kungacha** FLOOD. [E2|SRC-059 · LIM-059]
- **2SV bilan akkauntni oʻchirish** 1 **haftaga** kechiktiriladi va bekor qilinishi
  mumkin. [E2|SRC-052 · LIM-062]

## Qoʻllab-quvvatlash: nega sekin va qanday tezlashtirish

Javob sekin keladi, chunki qoʻllab-quvvatlash **koʻngillilarga** tayanadi — Telegram
kuniga oʻn minglab savol oladi. [E2|SRC-004, SRC-061] Shuning uchun **aniq** yozilgan
murojaat tezroq javob oladi: qurilma, OS, ilova versiyasi, **aniq xato matni**, qachon
boshlangani va nimani sinab koʻrganingiz.

**Hech qachon yozilmaydigan narsa:** kirish kodi, 2SV paroli, tiklash kodlari. Telegram
ularni **hech qachon soʻramaydi**. [E2|SRC-004] → [`solutions/08`](solutions/08_qollab_quvvatlash.md)

## Nima bu modulda YOʻQ

- **Bloklashni chetlab oʻtish** (H6): proksi/VPN faqat «ishlayaptimi» deb tekshirish
  uchun eslatiladi, konfiguratsiya — M18 da, chetlab oʻtish koʻrsatmasi **berilmaydi**.
- **Akkauntni oʻchirish, chiqish, raqam almashtirish** — **T3**: men bajarmayman
  (M24-022).
- **Ishlab chiquvchi darajasidagi debug** (loglar tahlili, test DC lar) — **M49**.
- **Limitlarning toʻliq roʻyxati** — **M25** (`limits.csv` dan generatsiya qilinadi).
