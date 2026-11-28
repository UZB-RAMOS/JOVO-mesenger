# M34 — Amaliy mashqlar

> **H1 — eng qat’iy qoida shu modulda.** Mashqlarning **hech biri**
> kod, parol, tiklash e-pochtasi, passkey yoki token **koʻrsatishni**
> talab qilmaydi. Hech qayerga **kirilmaydi**, hech qanday QR
> **skanerlanmaydi**, vidjet **oʻrnatilmaydi**, Gateway hisobi
> **ochilmaydi**.
>
> **H6.** Fishing mashqi **tanib olish** uchun; soxta sahifa yoki
> xabar **yasalmaydi**.
>
> Men bu mashqlarning hech birini bajarmadim.

---

## 1-mashq (boshlangʻich) · Kirish kanalini **aniqlash**

**Maqsad:** M34-003 ni amalda koʻrish — kod **qanday** keladi.

**Qadamlar (hisobga kirmasdan)**
1. Telegram Desktop da `Settings › Privacy and Security › Active sessions`
   ni **oching va oʻqing** (T0) — hech narsani **tugatmang**.
2. Oʻz telefoningizdagi Telegramda **777000** (xizmat xabarlari) chatini
   toping. **Oʻqing, lekin skrinshot olmang** va kodlarni **koʻchirmang**.
3. Eski xabarlardan koʻrib chiqing: oldingi kirishlarda kod **qaysi
   kanal** bilan kelgan? (xizmat xabari? SMS? qoʻngʻiroq?)
4. M34-003 jadvalidan shu kanalning **konstruktor nomini** toping.

**Kutilgan natija:** koʻp holatda `sentCodeTypeApp` — ya’ni kod
**boshqa seansga xizmat xabari** sifatida kelgan, SMS emas.

**Tekshirish usuli:** `features.md` M34-003.

> **Diqqat:** 777000 chatidagi **kodlarni** hech qayerga yozmang.
> Ular hali ham **amal qilishi** mumkin emas, lekin qoida qoida (H1).

---

## 2-mashq (oʻrta) · **7 kunlik avtotasdiq** ni tekshirish

**Maqsad:** M34-010 ning amaliy xavfini oʻz koʻzingiz bilan koʻrish.

**Qadamlar**
1. `Settings › Privacy and Security › Active sessions` ni oching.
2. Roʻyxatdagi **har** seans uchun yozib oling (**faqat son va turi**,
   qurilma nomi va joylashuvini **yozmang** — H7):
   - nechta seans bor;
   - qaysi biri **«tasdiqlanmagan»** (unconfirmed) deb belgilangan;
   - eng eski seans **qancha** vaqtdan beri turgan.
3. Hisoblang: agar bugun notanish kirish boʻlsa va siz xabarni
   **koʻrmasangiz**, u **qachon** oʻzi tasdiqlanadi?
4. Natijani M34-010 dagi standart bilan solishtiring.

**Kutilgan natija:** 3-qadam javobi — **7 kun** (604 800 soniya,
hujjatlangan standart). Ya’ni «keyin koʻraman» **xavfli** odat.

**Tekshirish usuli:** M34-010, LIM-164.

**Qoʻshimcha (ixtiyoriy):** roʻyxatda notanish seans **boʻlsa**, uni
**oʻzingiz** tugating (bu **T2**, men bajarmayman) — va faqat **oʻsha
bittasini**, «barchasini tugatish» emas (u **T3**).

---

## 3-mashq (ilgʻor) · Vidjet tasdiqlashini **ajratish**

**Maqsad:** M34-027 dagi chalkashlikka tushmaslik — ishlab chiquvchilar
uchun eng qimmat mashq.

**Qadamlar (kod yozmasdan, faqat tahlil)**
1. Quyidagi jadvalni toʻldiring:

   | Savol | Javobingiz |
   |---|---|
   | Sayt `id_token` oldi — qaysi usul? | |
   | Sayt `hash` va `auth_date` oldi — qaysi usul? | |
   | `id_token` ni **nima** bilan tekshirasiz? | |
   | `hash` ni **nima** bilan tekshirasiz? | |
   | HMAC kaliti **nima**? | |
   | Tasdiqlash **qayerda** bajariladi? | |

2. Internetdan «Telegram login widget verify hash» qidiring va topilgan
   qoʻllanma **qaysi** usulni koʻrsatayotganini aniqlang.
3. Shu qoʻllanma **qaysi yilga** tegishli? Unda `client_id` yoki
   `data-auth-url` bor?
4. Xulosa yozing: topilgan qoʻllanma **bugungi** oqimga mos keladimi?

**Kutilgan natija**
- `id_token` → **OIDC**, tekshiruv **JWKS + `iss` + `aud` + `exp`**;
- `hash` → **legacy**, tekshiruv **HMAC-SHA-256**, kalit
  **`SHA256(bot_token)`**;
- tasdiqlash **har doim serverda**;
- 2-qadamdagi koʻp qoʻllanma **legacy** usulni koʻrsatadi — chunki
  Telegramning oʻz havolasi ham **uzilgan** (M34-027).

**Tekshirish usuli:** M34-024, M34-025, M34-026, M34-027.

> **Token yozmang.** Tahlil qogʻozda bajariladi; `<BOT_TOKEN>`
> oʻrinbosari ishlatiladi (§14.2).

---

## 4-mashq (ilgʻor) · Fishing naqshini **tanib olish**

**Maqsad:** M34-033 ni ishlatish koʻnikmasi. **Hech narsa yasalmaydi** —
faqat **tahlil** (H6).

**Qadamlar**
1. Quyidagi besh holatni oʻqing va har biri uchun **qaysi himoya
   ishlaydi** degan savolga javob yozing (kartaga havola bilan):

   | № | Holat |
   |---|---|
   | 1 | «Qoʻllab-quvvatlash xizmati» yozib, akkauntni tiklash uchun **kodni soʻraydi** |
   | 2 | Kanal «mukofot» beradi va **QR kodni skanerlashni** soʻraydi |
   | 3 | Chatdagi havola «Telegram bilan avtomatik kiring» deydi |
   | 4 | Sayt «Telegram bilan kirish» tugmasini qoʻygan, lekin **serverda tekshirmaydi** |
   | 5 | Notanish shahardan kirish xabari keldi, siz uni **bir hafta** keyin oʻqidingiz |

2. Har holat uchun **bitta** amaliy javob yozing (nima qilish kerak).
3. 1-holat uchun qoʻshimcha savol: agar kodni **forward** qilsangiz nima
   boʻladi? Agar **qoʻlda koʻchirib** yozsangiz-chi? Farqi nimada?

**Kutilgan natija**
1 → M34-005 (forward bekor boʻladi, **qoʻlda koʻchirilgani yoʻq**) ·
2 → M34-014 (QR **sizning** seansingiz bilan begona qurilmani kiritadi) ·
3 → M34-030 (mijoz **ilova ichidan** kelgan deep link ni qabul qilmaydi) ·
4 → M34-025/M34-026 (tasdiqlash **serverda** shart) ·
5 → M34-010 (**7 kun** — seans allaqachon oʻzi tasdiqlangan).

**Tekshirish usuli:** M34-033 jadvali.

> **Soxta xabar yoki sahifa yasamang.** Mashq **tanib olish** uchun;
> hujum materiali yaratish bu loyihada **taqiqlangan** (H6).

---

## Nima qilinmaydi (va nega)

| Amal | Nega mashq emas |
|---|---|
| Kod, parol yoki tiklash e-pochtasini koʻrsatish | **H1** — sir |
| QR kodni skanerlash yoki koʻrsatish | **T2** + seans yaratadi |
| Passkey yaratish | **T2**, qurilma kaliti bilan ishlaydi |
| Barcha seanslarni tugatish | **T3** — men bajarmayman |
| Parolni almashtirish yoki reset qilish | **T3** |
| Vidjetni haqiqiy saytda sinash | token kerak (§14.2) |
| Gateway hisobi ochish | **pul** (H13) va shartnoma |
| Soxta login sahifasi yasash | **H6** — hujum materiali |
