# M24 — TROUBLESHOOTING · nosozlik kartalari

**Sana:** 2026-11-26 · **Dalil:** E2 (rasmiy FAQ va API hujjatlari) + E4 (bitta eskirgan rasmiy havola)
**Manbalar:** SRC-004, SRC-005, SRC-052, SRC-058, SRC-059, SRC-060, SRC-061, SRC-062
**Limitlar:** LIM-059 … LIM-062 · **Yechimlar:** [`solutions/`](solutions/) (8 muammo + tuzilma)

> **Modulning qoidasi.** Bu yerda **belgi → sabab → yechim** zanjiri yoziladi.
> Funksiyalarning oʻzi uy modullarida tushuntirilgan; bu yerda ular **buzilganda**
> nima boʻlishi koʻrsatiladi. Har bir muammoning **toʻliq** olti qismli tahlili —
> [`solutions/`](solutions/) papkasida.

---

### M24-001 · Nosozlik qidirishning uch qoidasi
Loyihada qabul qilingan tartib (metodologiya, dalil talab qilmaydi):

1. **Belgi ≠ sabab.** Bir xil belgi bir necha sababdan kelib chiqadi — «xabar
   ketmaydi» uchta boshqa holat (M24-009, M24-010, M24-011).
2. **Eng arzon tekshiruv birinchi.** Hech narsani oʻzgartirmaydigan tekshiruvlar (T0)
   sozlamani oʻzgartirishdan (T1/T2) **oldin** bajariladi.
3. **Har bir qadam qaytariladigan boʻlsin.** Qaytarilmaydigan amallar (chiqish,
   oʻchirish, raqam almashtirish) **oxirgi** variant va ular loyihada bajarilmaydi.

**Bogʻliq:** [`solutions/00_OQISH_TARTIBI.md`](solutions/00_OQISH_TARTIBI.md)

---

### M24-002 · Xato kodlari taksonomiyasi (eng muhim diagnostika vositasi)
Telegram serveri xatoni **raqam** va **matn** bilan qaytaradi (`AUTH_KEY_UNREGISTERED`
koʻrinishida). Toʻliq roʻyxat mashina oʻqiydigan `errors.json` da. [E2|SRC-052]

| Kod | Ma’nosi | Eng tipik misollar |
|---|---|---|
| **303** SEE_OTHER | soʻrov **boshqa DC** ga yuborilishi kerak | `PHONE_MIGRATE_X`, `FILE_MIGRATE_X`, `NETWORK_MIGRATE_X`, `USER_MIGRATE_X` |
| **400** BAD_REQUEST | soʻrovda xato | `PHONE_NUMBER_INVALID`, `PHONE_CODE_EXPIRED`, `API_ID_INVALID`, `PHONE_NUMBER_OCCUPIED` |
| **401** UNAUTHORIZED | seans yaroqsiz | `AUTH_KEY_UNREGISTERED`, `USER_DEACTIVATED`, `SESSION_REVOKED`, `SESSION_EXPIRED` |
| **403** FORBIDDEN | maxfiylik buzilishi (masalan **bloklangan** odamga yozish) | — |
| **404** NOT_FOUND | mavjud boʻlmagan obyekt | — |
| **406** NOT_ACCEPTABLE | xato **koʻrsatilmaydi**: server `updateServiceNotification` bilan matnni oʻzi yuboradi | `AUTH_KEY_DUPLICATED` (istisno) |
| **420** FLOOD | chastota chegarasi | `FLOOD_WAIT_X`, `FLOOD_PREMIUM_WAIT_X`, `SLOWMODE_WAIT_X`, `2FA_CONFIRM_WAIT_X` |
| **500** INTERNAL | server xatosi | — |

**Amaliy qiymati:** xato kodi **kim aybdor** ekanini aytadi — 400 siz, 401 seans,
403 suhbatdosh, 420 vaqt, 500 server. [E2|SRC-052]

**Nuans:** 406 ni ilova **koʻrsatmasligi** kerak — toʻgʻri matn alohida xizmat
yangilanishi bilan keladi. Shuning uchun ba’zi xatolar «gʻalati oynacha» koʻrinishida
chiqadi. [E2|SRC-052]

**Rasmiy manbalar:** SRC-052 · **Bogʻliq:** M18 (DC), M21 (API), M25 (limitlar)

---

### M24-003 · Kirish kodi **oʻn xil** yoʻl bilan keladi (va tanlovni server qiladi)
Kod turlari: Telegram xabari (`sentCodeTypeApp`), SMS, qoʻngʻiroq, flash-qoʻngʻiroq,
javobsiz qoʻngʻiroq, e’pochta kodi, Fragment SMS, Firebase SMS, bir soʻzli SMS
(`SmsWord`), bir iboradan SMS (`SmsPhrase`). [E2|SRC-059]

**Eng muhim ikkita:**
- `sentCodeTypeApp` — kod **barcha boshqa kirgan seanslarga** xizmat xabari sifatida
  yuboriladi. Rasmiy FAQ buni foydalanuvchi tilida tasdiqlaydi: kod «Telegram» nomli,
  **koʻk belgili** tasdiqlangan chatda keladi. [E2|SRC-059, SRC-004]
- `sentCodeTypeFirebaseSms` — **faqat rasmiy mobil ilovalar** uchun. Demak ba’zi
  holatlarda SMS/qoʻngʻiroq bilan kodni **faqat rasmiy ilova** oladi; uchinchi tomon
  ilovalari boshqa usullardan foydalanadi. [E2|SRC-059]

Kod kelmasa `timeout` dan keyin `auth.resendCode` **boshqa** usulni (`next_type`)
ishlatadi. [E2|SRC-059]

**Rasmiy FAQ ikki qoʻshimcha shart beradi:** qoʻngʻiroq bilan kod ba’zi operatorlarda
**mavjud emas** yoki **2SV yoqilgan** boʻlishini talab qiladi; Telegram akkaunti
**faqat mobil** raqamga bogʻlanadi — **statsionar raqamlar qoʻllab-quvvatlanmaydi**. [E2|SRC-004]

**Yechim:** [`solutions/01_kirish_kodi_kelmadi.md`](solutions/01_kirish_kodi_kelmadi.md)
**Rasmiy manbalar:** SRC-059, SRC-004 · **Bogʻliq:** M34 (autentifikatsiya), M01

---

### M24-004 · Kodni forward qilsangiz, server uni **bekor qiladi**
Telegram serverlari kirish kodini **avtomatik bekor qiladi**, agar foydalanuvchi uni
boshqa chatga **forward** qilsa yoki xabar ichida **yuborsa**. Mijoz esa kodni
**skrinshot** olinganda yoki forward qilinganda **darhol** bekor qilishi kerak
(`account.invalidateSignInCodes`). [E2|SRC-059]

**Kod qanday aniqlanadi:** `777000` xizmat foydalanuvchisidan kelgan **matnli** xabar
ichidagi **5–7 oʻnlik raqam** ketma-ketligi (orada yoki oxirida tiretchalar boʻlishi
mumkin). [E2|SRC-059 · LIM-060]

**Nega bu karta muhim:** «kodni doʻstimga yubordim, endi ishlamayapti» — bu **nosozlik
emas**, himoya mexanizmi. Va u loyihaning **H1** qoidasini (kodlarga tegmaslik)
texnik jihatdan asoslaydi.

**Limitlar:** LIM-060 · **Rasmiy manbalar:** SRC-059 · **Bogʻliq:** M45, M02

---

### M24-005 · Har bir raqam uchun **kunlik** urinish chegarasi
Har bir telefon raqami uchun **kuniga** cheklangan kirish urinishi bor — hujjat
«masalan, **5**, lekin bu oʻzgarishi mumkin» deb yozadi; chegaradan keyin API
**keyingi kungacha** FLOOD xatosi qaytaradi. [E2|SRC-059 · LIM-059]

**Amaliy xulosa:** «kodni qayta yuborish» ni ketma-ket bosish muammoni **hal qilmaydi**,
balki kunni **yoʻq qiladi**.

**Qoʻshimcha fakt (ishlab chiquvchilar uchun):** `api_id` roʻyxatdan oʻtkazilgan raqam
bilan kirishda chegaralar **kengroq**. [E2|SRC-059]

**Limitlar:** LIM-059 · **Rasmiy manbalar:** SRC-059 · **Bogʻliq:** M21, M25

---

### M24-006 · Pullik kirish: ba’zi davlatlarda SMS uchun Premium talab qilinishi
Rasmiy mijozlar `auth.sentCodePaymentRequired` javobini olishi mumkin: foydalanuvchi
davlati/operatorida SMS tasdiqlash **qimmat** boʻlgani uchun kirish/roʻyxatdan oʻtishni
davom ettirish uchun **Telegram Premium** obunasi sotib olinishi kerak — bu oqim
**faqat rasmiy mijozlarda** mavjud. [E2|SRC-059]

**Loyiha pozitsiyasi (H13):** men obuna sotib olmayman. Bu holat **qayd etiladi** va
qarorni **siz** qabul qilasiz.

**Rasmiy manbalar:** SRC-059 · **Bogʻliq:** M10 (Premium), M27 (toʻlovlar)

---

### M24-007 · **Limited** akkaunt — spam shikoyatlaridan keyin
Foydalanuvchilar **«Report spam»** bossa, xabarlar **moderatorlar** koʻrigiga tushadi;
shikoyat oʻrinli deb topilsa akkaunt **vaqtincha** cheklanadi. [E2|SRC-058]

**Cheklangan akkaunt nima qila oladi:** raqamini **kontakt sifatida saqlab olgan**
odamlarga yozadi; va **sizga birinchi yozgan** har kimga javob bera oladi. [E2|SRC-058]

**Muddat:** birinchi marta — odatda **bir necha kun**; takrorlansa uzayadi; davom
etilsa **butunlay** yoʻqolishi mumkin. «Tezroq ochib bering» iltimosi **bajarilmaydi**. [E2|SRC-058]

**Apellatsiya:** xato deb hisoblasangiz — **@SpamBot**. [E2|SRC-058]

**Alohida holat:** hali hech kimga yozmagan **yangi** akkaunt ham cheklanishi mumkin —
raqamning **oldingi egasi** faoliyati yoki raqam **virtual/VOIP** boʻlgani uchun; bu
holatda ham **@SpamBot**. [E2|SRC-058]

**Yechim:** [`solutions/02_akkaunt_cheklandi.md`](solutions/02_akkaunt_cheklandi.md)
**Rasmiy manbalar:** SRC-058, SRC-004 · **Bogʻliq:** M02, M05

---

### M24-008 · **Frozen** akkaunt — va undagi **oʻchirish muddati**
Rasmiy FAQ: boshqa foydalanuvchilarning shikoyatlari sababli akkaunt **muzlatiladi**;
muzlatilganda chatlarni **oʻqish** mumkin, lekin **yozish va kontent joylash mumkin
emas**. Apellatsiya **ilova ichidan** beriladi; xato boʻlsa akkaunt muzdan
chiqariladi. [E2|SRC-004]

Texnik hujjat buni aniqlashtiradi va **eng muhim faktni** qoʻshadi: muzlatish **jiddiy
ToS buzilishlari** uchun qoʻllanadi, muzlatilgan akkaunt **faqat-oʻqish** rejimida
boʻladi va **ma’lum muddatdan keyin oʻchiriladi** — apellatsiya berilib, qabul
qilinmasa. [E2|SRC-059]

Belgilar: `FROZEN_METHOD_INVALID` (420) va `FROZEN_PARTICIPANT_MISSING` (400); server
`freeze_since_date`, `freeze_until_date` va `freeze_appeal_url` qiymatlarini beradi. [E2|SRC-059]

**Amaliy xulosa:** muzlatilgan akkauntda **kutish strategiyasi ishlamaydi** — vaqt
akkauntga qarshi ishlaydi.

**Rasmiy manbalar:** SRC-004, SRC-059 · **Bogʻliq:** M02, M45

---

### M24-009 · **Limited ≠ Frozen** (koʻp qoʻllanmalar aralashtirib yuboradigan joy)

| | **Limited** | **Frozen** |
|---|---|---|
| Sabab | spam shikoyatlari [E2 · SRC-058] | jiddiy ToS buzilishi [E2 · SRC-059] |
| Oʻqish | mumkin | mumkin [E2 · SRC-004] |
| Yozish | **kontaktlarga** mumkin [E2 · SRC-058] | **hech kimga** mumkin emas [E2 · SRC-004] |
| Muddat | bir necha kun, uzayishi mumkin [E2 · SRC-058] | muddat tugaganda **akkaunt oʻchiriladi** [E2 · SRC-059] |
| Apellatsiya | **@SpamBot** [E2 · SRC-058] | **ilova ichidan** [E2 · SRC-004] |
| Shoshilinchlik | past — kutish ishlaydi | **yuqori** — kutish zarar qiladi |

Bu jadval M24 ning asosiy hissasi: ikkala holat **boshqa** kanal va **boshqa**
tezlikni talab qiladi.

**Rasmiy manbalar:** SRC-058, SRC-004, SRC-059

---

### M24-010 · Xabar uchun **Stars** soʻralishi — nosozlik emas
Ba’zi foydalanuvchilar **kontaktlarida boʻlmagan** odamlardan kelgan xabar uchun
**Telegram Stars** da kichik toʻlov oladi — bu **Star Message** va u spamni kamaytirish
uchun. Qancha Stars kerakligi **yuborishdan oldin** koʻrinadi; qabul qiluvchi javob
bersa, toʻlovni **qaytarishi** mumkin. [E2|SRC-004]

**Toʻlamaslikning rasmiy yoʻllari:** oʻsha odam sizga **birinchi** yozishini kutish yoki
sizni **kontaktga qoʻshishini** soʻrash. [E2|SRC-004]

**Loyiha qoidasi (H13):** toʻlov oynasi chiqsa — **bekor qilinadi** va qayd etiladi.

**Rasmiy manbalar:** SRC-004 · **Bogʻliq:** M27 (Stars), M02 (maxfiylik)

---

### M24-011 · Slowmode va FLOOD — «kuting» xatolari
- `SLOWMODE_WAIT_X` — guruhda slowmode yoqilgan: keyingi xabargacha **X soniya**. [E2|SRC-052]
- `FLOOD_WAIT_X` — umumiy chastota chegarasi: **X soniya** kutish. [E2|SRC-052]
- `FLOOD_PREMIUM_WAIT_X` — xuddi shunday, lekin **Premium** bilan bu cheklov
  olib tashlanadi. [E2|SRC-052]
- `2FA_CONFIRM_WAIT_X` — 2SV bilan himoyalangan **faol** akkauntni oʻchirish soʻralganda:
  xavfsizlik uchun **1 hafta** kechikadi va jarayon **bekor qilinishi** mumkin. [E2|SRC-052 · LIM-062]

**Nuans:** xato matnidagi `%d` — **soniya**, daqiqa emas. [E2|SRC-052]

**Limitlar:** LIM-062 · **Rasmiy manbalar:** SRC-052 · **Bogʻliq:** M05, M25

---

### M24-012 · Bildirishnoma nosozliklari — uch qavat va ikkita nomi aytilgan aybdor
Rasmiy FAQ **Huawei** va **Xiaomi** qurilmalarining vazifa oʻchiruvchi xizmatlarini
**nomi bilan** sanaydi va aniq yoʻlni beradi: Huawei — `Phone Manager App › Protected
Apps`, Xiaomi — `Services › Security › Permissions › Autostart`. Shuningdek **Google
Play Services** oʻrnatilgan boʻlishi, quvvat tejash dasturida Telegram **oq roʻyxatda**
boʻlishi va `Importance` **«High»** yoki undan yuqori boʻlishi talab qilinadi. [E2|SRC-004]

iOS uchun FAQ aniq ketma-ketlik beradi: ilovani yopish → tizimda ogohlantirish uslubini
**NONE** → ilovani ochish → uslubni **banner** ga qaytarish. [E2|SRC-004]

**Manba haqida halol qayd:** FAQ batafsil qoʻllanmaga havola qiladi, lekin u
**2017-02-11** sanali va Android 5–9, GCM davriga tegishli; shuning uchun uning
platforma qadamlari **tarixiy** deb belgilanadi (tier B). [E4|SRC-062]

**Yechim:** [`solutions/03_bildirishnoma_kelmaydi.md`](solutions/03_bildirishnoma_kelmaydi.md)
**Rasmiy manbalar:** SRC-004, SRC-062 · **Bogʻliq:** **M17** (uy moduli), M16-012

---

### M24-013 · Kontaktlar koʻrinmasligi — rasmiy «ism oʻzgartirish» hiylasi
Rasmiy FAQ ketma-ketlik beradi: oxirgi versiya → ilovani **qayta ishga tushirish** →
telefon kontaktidagi **ismni vaqtincha oʻzgartirish** (keyin qaytarish) → yordam
bermasa **qayta kirish**. [E2|SRC-004]

**Ikkinchi fakt:** Telegram telefon kitobi bilan **doimiy sinxronlanadi**, shuning uchun
kontaktni faqat Telegramdan oʻchirsangiz u **qaytib keladi** — toʻliq oʻchirish uchun
**telefon kontaktlaridan ham** oʻchirish kerak. [E2|SRC-004]

**Yechim:** [`solutions/05_kontaktlar_korinmaydi.md`](solutions/05_kontaktlar_korinmaydi.md)
**Rasmiy manbalar:** SRC-004 · **Bogʻliq:** M01, M02, M36

---

### M24-014 · Qayta kirish **Secret Chat** larni yoʻq qiladi (qaytarilmaydi)
Secret Chat lar yaratilgan **ikki qurilma** oʻrtasida tuziladi: ular **bulutda emas** va
boshqa qurilmada ochilmaydi. Bundan tashqari ular **joriy seansga** bogʻlangan — chiqib
qayta kirsangiz, **barcha** Secret Chat lar yoʻqoladi. [E2|SRC-004]

Shuning uchun M24 da «qayta kirish» har doim **oxirgi** qadam va u **ogohlantirish
bilan** beriladi.

**Rasmiy manbalar:** SRC-004 · **Bogʻliq:** M02 (E2E), M03

---

### M24-015 · Telefon yoʻqolganda: **ikki** butunlay boshqa yoʻl
Rasmiy FAQ masalani ajratadi: [E2|SRC-004]
- **boshqa qurilmada Telegram bor:** 2SV ni yoqish → eski seansni tugatish → operatorga
  SIM uchun murojaat;
- **yoʻq:** avval **operator** (SIM bloklash, yangi SIM) → keyin kirib eski seansni
  tugatish.

FAQ asosni ham ochiq aytadi: hozircha **telefon raqami** foydalanuvchini aniqlashning
yagona yoʻli, qoʻshimcha ma’lumot yigʻilmaydi — ya’ni **raqam kimda boʻlsa, akkaunt
ham shunda**. [E2|SRC-004]

**Yechim:** [`solutions/07_telefon_yoqoldi.md`](solutions/07_telefon_yoqoldi.md)
**Rasmiy manbalar:** SRC-004 · **Bogʻliq:** M02, M34, M45

---

### M24-016 · `AUTH_KEY_DUPLICATED` — parallel ulanish seansni oʻldiradi
Agar nomediya DC bitta **avtorizatsiyalangan seans** ikki alohida TCP ulanishidan
(bir xil yoki boshqa IP dan) parallel soʻrov yuborayotganini aniqlasa,
**406 AUTH_KEY_DUPLICATED** qaytaradi. Server seansni **allaqachon bekor qilgan**
boʻladi — yangi kalit yaratib **qaytadan kirish** kerak. [E2|SRC-052]

Server `tmp_sessions` qiymati bilan bir nechta parallel asosiy seansga **ruxsat
berishi** mumkin; media DC lardagi fayl uzatish seanslari bu cheklovdan **ozod**. [E2|SRC-052]

**Amaliy belgi:** rasmiy boʻlmagan yoki buzilgan mijoz ishlatilganda seans
«oʻz-oʻzidan chiqib ketadi» — sabab odatda shu.

**Rasmiy manbalar:** SRC-052 · **Bogʻliq:** M18, M21, M48

---

### M24-017 · Kodsiz kirish: `future_auth_token`
`auth.logOut` chaqirilganda server **kelgusi kirish tokenini** qaytarishi mumkin va
mijoz uni lokal bazada saqlaydi; bazada **koʻpi bilan 20 ta** token boʻladi (eskilari
chiqarib tashlanadi). Keyingi kirishda bu tokenlar `auth.sendCode` ga uzatiladi va mos
token topilsa: 2SV yoʻq boʻlsa seans **kod yuborilmasdan** avtorizatsiya qilinadi;
2SV bor boʻlsa `SESSION_PASSWORD_NEEDED` qaytadi va **faqat parol** soʻraladi. [E2|SRC-059 · LIM-061]

**Nega bu karta kerak:** «nega menga kod kelmadi, lekin kirib ketdim?» degan savolning
javobi shu — nosozlik emas.

**Limitlar:** LIM-061 · **Rasmiy manbalar:** SRC-059

---

### M24-018 · Yangi seans tasdigʻi va avtomatik tasdiqlash
Kirgandan keyin **boshqa** seanslar `updateNewAuthorization` yangilanishini oladi;
`unconfirmed` belgisi bor boʻlsa, mijoz foydalanuvchidan **«bu sizmi?»** deb soʻrashi
kerak. «Yoʻq» bosilsa oʻsha seans **chiqariladi**; hech narsa qilinmasa, seans
**avtomatik** tasdiqlanadi (`authorization_autoconfirm_period`). [E2|SRC-059]

**Xavfsizlik xulosasi:** «bu sizmi?» bannerini **e’tiborsiz qoldirish** — notanish
seansni tasdiqlash bilan barobar.

**Rasmiy manbalar:** SRC-059 · **Bogʻliq:** M02, M17-015 (`SESSION_REVOKE`)

---

### M24-019 · Qoʻllab-quvvatlash: qaysi kanal, nega sekin
Rasmiy kanallar: ilovada `Settings › Ask a question`; **kira olmaganda**
`telegram.org/support` formasi; X da **@smstelegram**; matbuot uchun **@PressBot**. [E2|SRC-004, SRC-060]

**Nega javob sekin:** FAQ ochiq yozadi — qoʻllab-quvvatlash **koʻngillilarga** tayanadi. [E2|SRC-004]
Alohida sahifa buni batafsil tushuntiradi: Telegram kuniga **oʻn minglab** savol oladi
va javoblarni butun dunyo boʻylab koʻngilli jamoa (**Telegram Support Force**) beradi;
jamoaga qoʻshilishda ingliz tili talab qilinadi. [E2|SRC-061]

**Maxfiylik qaydi:** `telegram.org/support` formasi **toʻliq ism, e’pochta va telefon
raqami** soʻraydi. Loyiha bu formani **sizning nomingizdan toʻldirmaydi** (H7, T2). [E2|SRC-060]

**Yechim:** [`solutions/08_qollab_quvvatlash.md`](solutions/08_qollab_quvvatlash.md)
**Rasmiy manbalar:** SRC-004, SRC-060, SRC-061

---

### M24-020 · Soxta «yordam» ni qanday ajratish
Rasmiy xizmat bildirishnomalari **faqat** ikki tasdiqlangan chatdan keladi:
**«Telegram»** (raqam `42777`) va **@AbuseNotifications** (raqam `4240005`). [E2|SRC-004]

Va eng muhim jumla: **Telegram sizdan 2SV parolini yoki tasdiqlash kodlarini hech
qachon soʻramaydi.** [E2|SRC-004]

FAQ yana aniqlashtiradi: X da yagona rasmiy yordam akkaunti — **@smstelegram**;
Facebook yoki boshqa platformada «biz Telegramdanmiz» deganlar — **Telegram emas**. [E2|SRC-004]

**Rasmiy manbalar:** SRC-004 · **Bogʻliq:** **M45** (tahdid modeli), M02

---

### M24-021 · Desktopning texnik nosozliklari →M16, M19
Grafika va unumdorlik muammolarida tartib: **apparat dekodlash** va **ANGLE graphics
backend** variantlari (M16-014), soʻng loglar va diagnostika (M19-013). Bu yerda
takrorlanmaydi — uy modullarida E1 bilan yozilgan. [E1 · M16-014, M19-013]

**Bogʻliq:** M16, M19, M49 (tahlil va debug)

---

### M24-022 · Akkauntni oʻchirish — bu nosozlik yechimi **emas**
`telegram.org/deactivate` sahifasi akkauntni oʻchirish uchun; faol boʻlmagan akkauntlar
esa ma’lum muddatdan keyin **oʻzi oʻchadi**. [E2|SRC-005, SRC-004]

**Loyiha qoidasi:** oʻchirish va deaktivatsiya — **T3**, men hech qachon bajarmayman.
Bu karta faqat **chalkashlikni** oldini olish uchun: koʻpchilik «hammasini oʻchirib
qaytadan boshlayman» deydi va qaytarilmaydigan qadam qoʻyadi.

**Rasmiy manbalar:** SRC-005, SRC-004 · **Bogʻliq:** M01, M39 (eksport — oʻchirishdan **oldin**)

---

## Qoplama (section 15)
Login Problems → M24-003 + M24-005 · Code Not Received → M24-003 + M24-004 ·
Account Limited → M24-007 · Account Frozen/Banned → M24-008 + M24-009 ·
Messages Not Sending → M24-010 + M24-011 (+ `solutions/06`) ·
Notification Issues → M24-012 →M17 · Connection Problems → `solutions/04` →M18 ·
Contact Sync Issues → M24-013 · Secret Chat Loss → M24-014 ·
Lost Phone / Account Recovery → M24-015 · Session Problems → M24-016 + M24-018 ·
Error Codes → M24-002 · Support Contact → M24-019 · Scam «support» → M24-020 ·
Desktop/Graphics Issues → M24-021 →M16/M19 · Account Deletion confusion → M24-022.

**Yechimlar papkasi:** [`solutions/`](solutions/) — 8 muammo, har biri **olti qismli**.
