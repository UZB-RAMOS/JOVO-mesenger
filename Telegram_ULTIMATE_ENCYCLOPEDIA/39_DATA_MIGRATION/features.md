# M39 — DATA MANAGEMENT & MIGRATION · funksiya kartalari

**Tekshirilgan (§5.5):** Telegram Desktop **v7.4.6 x64** (Windows 11 Home
10.0.26300) · hujjatlar oʻqilgan sana: **2026-11-28**
**Dalil:** E2 (FAQ, Maxfiylik siyosati, API maqolalari, EU DSA sahifasi) · **E1 yoʻq** (O-09)
**Yangi manbalar:** SRC-128 … SRC-131 · **Qayta ishlatilgan:** SRC-004, SRC-006, SRC-017, SRC-119
**Limitlar:** LIM-212 … LIM-218 (+ qayta ishlatilgan LIM-001, LIM-175, LIM-176)

> **`[DOC-ONLY]` ogohlantirishi.** Bu modulda **hech narsa eksport
> qilinmadi**, **import qilinmadi**, **migratsiya bajarilmadi**,
> **akkaunt oʻchirilmadi** va **`tdata` ochilmadi** (H1). Eksport — T2,
> akkaunt oʻchirish va egalikni oʻtkazish — **T3**.
>
> ## Doira: M39 va qoʻshni modullar
>
> | Mavzu | Uy moduli |
> |---|---|
> | Xotira, kesh, avtomatik yuklash | **M09** |
> | `tdata` nima va nega ochilmaydi | **M19** (bu yerda **qoida** sifatida eslatiladi) |
> | Xabarni oʻchirish oynalari (48 soat va h.k.) | **M03** |
> | Guruh turlari, rollar, invayt havolalari | **M05** |
> | Kanal egaligini oʻtkazish (foydalanuvchi tomoni) | **M06** |
> | Sinxronlangan kontaktlarni oʻchirish | **M36-020** |
> | 2SV paroli (egalik oʻtkazishda talab qilinadi) | **M02 / M34** |
> | **Maʼlumot eksporti (takeout) va import** | **M39** |
> | **Oddiy guruh → supergruppa migratsiyasi** | **M39** |
> | **Akkaunt oʻchirish oqibatlari va saqlash muddatlari** | **M39** |
> | **Maʼlumot joylashuvi va huquqlar (EU DSA)** | **M39** |
>
> ## Metodologiya: bu modulda **toʻrtinchi qatlam** ochildi
>
> | Qatlam | Manba | Nimani berdi |
> |---|---|---|
> | **Foydalanuvchi** | `telegram.org/faq` (SRC-004) | akkaunt oʻchirish oqibatlari, raqam almashtirish, GDPR sarlavhasi |
> | **Huquqiy** | `telegram.org/privacy` (SRC-006), `tos` (SRC-017) | **saqlash muddatlari**, **eksport menyusi**, maʼlumot **joylashuvi** |
> | **API** | `api/takeout` (SRC-128), `api/import` (SRC-129), `api/channel` (SRC-130) | takeout seansi, import oqimi, migratsiya mexanikasi |
> | **Hudud/til** | `tos/eu-dsa` (SRC-131) | **EU vakili**, shikoyat yoʻli, 45 mln ostonasi |
>
> **Yangi hodisa:** bu modulda qatlamlar **tilga va hududga** qarab ham
> boʻlindi — FAQ da «What about **GDPR**?» sarlavhasi **bor**, oʻzbekcha
> Maxfiylik siyosatida esa **GDPR ham, DSA ham umuman yoʻq** (M39-022).

---

## A. Maʼlumot eksporti (takeout)

### M39-001 · Eksport **FAQ da yoʻq** — u Maxfiylik siyosatida
**Qidirilgan atamalar (VR-059):** `export` · `archive` (maʼlumot maʼnosida) ·
`download` (maʼlumot maʼnosida) — FAQ ning **99,95 %** verbatim matnida
**topilmadi**. [E2|SRC-004]

Yagona hujjatlangan yoʻl — **Maxfiylik siyosatining 12-bandida**:

> «**Sozlamalar > Kengaytirilgan sozlamalar > Telegram maʼlumotlarini
> eksport qilish**» [E2|SRC-006]

Shart: avval **Telegram Desktop** kompyuterga oʻrnatiladi. **Mobil
eksport varianti sahifada tasvirlanmagan.** [E2|SRC-006]

> **Ikki xulosa:** (1) eksport **Desktop funksiyasi** sifatida
> hujjatlangan; (2) uni **foydalanuvchi hujjati emas, huquqiy hujjat**
> tushuntiradi — ya’ni oddiy foydalanuvchi FAQ dan buni **topa olmaydi**.

**Rasmiy manbalar:** SRC-006, SRC-004 · **Bogʻliq:** M19, M09

---

### M39-002 · Takeout seansi — **aynan tanlangan maʼlumot**
```
account.initTakeoutSession#8ef3eab0 flags:# contacts:flags.0?true
  message_users:flags.1?true message_chats:flags.2?true
  message_megagroups:flags.3?true message_channels:flags.4?true
  files:flags.5?true file_max_size:flags.5?long = account.Takeout;
```
[E2|SRC-128]

Sahifaning qat’iy talabi:

> «The flags passed to `account.initTakeoutSession` must enable
> **exactly the data the user chose** to export.» [E2|SRC-128]

`file_max_size` — «always populated when `files` is populated», ya’ni
fayllar soʻralsa **hajm chegarasi majburiy**; **soni esa foydalanuvchi
tanlaydi**, hujjatda raqam **yoʻq**. [E2|SRC-128]

**Rasmiy manbalar:** SRC-128 · **Bogʻliq:** M21

---

### M39-003 · Har soʻrov **oʻraladi** va seans **ataylab yopiladi**
| Nima | Konstruktor |
|---|---|
| Oʻrash | `invokeWithTakeout#aca9fd2e {X:Type} takeout_id:long query:!X = X` |
| Oraliq boʻyicha sahifalash | `invokeWithMessagesRange#365275f2` |
| Yakunlash | `account.finishTakeoutSession#1d2652ee flags:# success:flags.0?true` |

[E2|SRC-128]

> «each query must be wrapped using `invokeWithTakeout`, with the id
> returned by `account.initTakeoutSession`» [E2|SRC-128]

**Bekor qilish — alohida holat:** «When **aborting** an export, invoke
`account.finishTakeoutSession` **without** setting the `success` flag.»
Ya’ni «muvaffaqiyatli» va «bekor qilindi» **bitta metod**, **bitta
bayroq** bilan ajratiladi. [E2|SRC-128]

**Rasmiy manbalar:** SRC-128

---

### M39-004 · Eng oson eʼtibordan qoladigan tafsilot — **migratsiya bilan bogʻ**
Sahifa alohida ogohlantiradi: `message_megagroups` bayrogʻi
`message_chats` bilan **birga** qoʻyilishi kerak — **oddiy guruhdan
migratsiya qilingan supergruppalarni** olish uchun. [E2|SRC-128]

> Ya’ni «men faqat oddiy guruhlarimni eksport qilaman» desangiz,
> **ilgari oddiy guruh boʻlgan**, keyin supergruppaga aylangan chatlar
> **tushib qoladi**. Bu — M39-009 (migratsiya) ning **eksportdagi
> aks-sadosi**.

**Rasmiy manbalar:** SRC-128 · **Bogʻliq:** M39-009

---

### M39-005 · Limitlar, xatolar va **bitta kutilgan xato topilmadi**
| Nima | Qiymat |
|---|---|
| Sahifalash | koʻp joyda **`limit=100`** (storylar, profil rasmlari, top peerlar, saqlangan musiqa, treadlar) [LIM-215] |
| Custom emoji | «at most **100 IDs** per request» |
| Hisoblash soʻrovi | `limit=1` |

[E2|SRC-128]

**Xatolar:** `TAKEOUT_FILE_EMPTY` · `LOCATION_INVALID` · `VERSION_INVALID` ·
`LOCATION_NOT_AVAILABLE` · `FILE_REFERENCE_*` · `CHANNEL_PRIVATE`. [E2|SRC-128]

**Manfiy natija (VR-059):** **`TAKEOUT_INIT_DELAY`** — ya’ni «eksportni
boshlash uchun kutish kerak» degan mashhur xato — bu sahifada
**umuman eslatilmagan**, kutish muddati ham **berilmagan**. Shuning uchun
«Telegram eksportni 24 soat kutadi» kabi da’volar bu loyihada
**qilinmaydi**. [NOT VERIFIED·E5] (M39-026, 1-band)

**Limitlar:** LIM-215 · **Rasmiy manbalar:** SRC-128

---

## B. Import

### M39-006 · Besh qadamli oqim
| № | Metod | Nima qiladi |
|---|---|---|
| 1 | `messages.checkHistoryImport#43fe19f3` | eksport faylining **birinchi 100 qatorini** tekshiradi; `pm`, `group`, `title` qaytaradi [LIM-214] |
| 2 | `messages.checkHistoryImportPeer#5dc60f03` | foydalanuvchiga koʻrsatiladigan **`confirm_text`** ni qaytaradi |
| 3 | `messages.initHistoryImport#34090c3b` | faylni va **`media_count`** ni yuboradi, **`id`** oladi |
| 4 | `messages.uploadImportedMedia#2a862092` | mediani **bittalab** yuklaydi |
| 5 | `messages.startHistoryImport#b43df344` | importni **boshlaydi** |

[E2|SRC-129]

Import qilingan xabarlar `messageFwdHeader` da **`imported`** bayrogʻi
bilan belgilanadi. [E2|SRC-129]

**Limitlar:** LIM-214 · **Rasmiy manbalar:** SRC-129

---

### M39-007 · Kim import qila oladi — **«Typically» soʻziga eʼtibor**
> «**Typically**, history imports are allowed for private chats with a
> **mutual contact** or supergroups with **`change_info`** administrator
> rights.» [E2|SRC-129]

> **Diqqat:** «**Typically**» — bu **qat’iy qoida emas**. Hujjat
> shartlarni **toʻliq** sanamaydi, ya’ni amalda boshqacha boʻlishi
> mumkin. Shuning uchun bu loyihada «import faqat oʻzaro kontakt bilan
> mumkin» deb **yozilmaydi**.

**Rasmiy manbalar:** SRC-129

---

### M39-008 · Import haqida **uchta** manfiy natija
| Savol | Javob |
|---|---|
| Qaysi ilovalardan import qilinadi? | **nomlanmagan** — sahifa faqat «foreign chat apps» deydi |
| Fayl **formati** qanday? | **berilmagan** — faqat «chat export file» iborasi |
| Xato kodlari? | sahifada **bitta ham** yoʻq |

[E2|SRC-129]

**Qidirilgan atamalar (VR-059):** `IMPORT_FORMAT_UNRECOGNIZED` ·
`IMPORT_ID_INVALID` · `PREVIEW_PART_TOO_BIG` — **topilmadi**. [E2|SRC-129]

> FAQ tomonida ham **«import» soʻzi yoʻq** (99,95 % verbatim). «migrate»
> bor, lekin **boshqa maʼnoda**: «It is easy to **migrate existing
> groups** to Telegram by sending people an **invite link**» — ya’ni
> odamlarni koʻchirish, **tarixni emas**. [E2|SRC-004]

**Rasmiy manbalar:** SRC-129, SRC-004

---

## C. Oddiy guruh → supergruppa migratsiyasi

### M39-009 · Migratsiya **aʼzo soniga bogʻliq emas**
> «To upgrade a basic group to a supergroup, **`messages.migrateChat`**
> can be used.» [E2|SRC-130]

**Avtomatik triggeri:**

> «Clients should **automatically migrate** basic groups to supergroups
> if an admin tries to execute an action that is **only supported by
> supergroups**.» [E2|SRC-130]

> **Ya’ni trigger — amal, son emas.** Sahifada aʼzo soni boʻyicha
> avtomatik migratsiya **yozilmagan**; yagona sonlar — oddiy guruh
> **200** [LIM-216] va supergruppa **200 000** [LIM-001] chegaralari. [E2|SRC-130]

**Limitlar:** LIM-216, LIM-001 · **Rasmiy manbalar:** SRC-130 · **Bogʻliq:** M05

---

### M39-010 · Migratsiyadan keyin **ikki chat qoladi**
| Nima | Qayerda koʻrinadi |
|---|---|
| Eski chat | `chat.migrated_to` (`flags.6?InputChannel`) |
| Yangi supergruppa | `channelFull` da **`migrated_from_chat_id`** va **`migrated_from_max_id`** |
| Foydalanuvchiga | eski chatdan `updateNewMessage` + **`messageActionChatMigrateTo`** |

[E2|SRC-130]

**Mijozning vazifasi:** yangi xabarlar **faqat** supergruppaga yuboriladi,
tarixni koʻrsatishda esa mijoz **ikki chatning xabarlarini
birlashtiradi**. [E2|SRC-130]

**Manfiy natija:** `chatFull.migrated_to` sahifada **yoʻq**, va
`messageActionChannelMigrateFrom` **umuman eslatilmagan**. [E2|SRC-130]

**Rasmiy manbalar:** SRC-130

---

### M39-011 · **Nima yoʻqolishi hujjatlanmagan**
Sahifada migratsiyada **nimadir yoʻqolishi** haqida **bitta ham jumla
yoʻq**: aʼzolar, adminlar, invayt havolalari va tarix taqdiri
**yozilmagan**. [E2|SRC-130]

**Qidirilgan atamalar (VR-059):** `lost` · `kept` · `preserved` ·
`members` · `admins` · `invite link` — faqat mijozga qaratilgan
**birlashtirish** koʻrsatmasi topildi, u esa **saqlanish kafolati emas**. [E2|SRC-130]

> Shuning uchun «migratsiyada hech narsa yoʻqolmaydi» degan keng
> tarqalgan da’vo bu loyihada **qilinmaydi** → `NOT VERIFIED`
> (M39-026, 3-band). [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-130

---

### M39-012 · Egalikni oʻtkazish — **2SV paroli majburiy** `[DOC-ONLY]`
```
messages.editChatCreator#f743b857 peer:InputPeer user_id:InputUser
  password:InputCheckPasswordSRP
```
> «this method requires a valid **2FA password** to be configured on the
> account» [E2|SRC-130]

**Chiqib ketish orqali oʻtish:** `messages.getFutureChatCreatorAfterLeave`
— yangi ega **7 kundan keyin** (kanal/supergruppa) yoki **darhol**
(oddiy guruh) egalikni oladi [LIM-217]. [E2|SRC-130]

**Manfiy natijalar:** oxirgi kirish vaqti yoki akkaunt yoshi talablari
**eslatilmagan**; **xato kodlari ham berilmagan**; sahifa
`channels.editCreator` ni **hujjatlamaydi**. [E2|SRC-130]

> **Qoida (H2/T3):** egalikni oʻtkazish **bajarilmaydi** — u parol
> talab qiladi va **qaytarilmas**.

**Limitlar:** LIM-217 · **Rasmiy manbalar:** SRC-130 · **Bogʻliq:** M06, M02

---

### M39-013 · Toʻrt turdagi chat — **sonlar bilan** →M05/M06 (stub)
| Tur | Yaratish | Chegara |
|---|---|---|
| Oddiy guruh | `messages.createChat` | «**200 members** at max» [LIM-216] |
| Supergruppa | `channels.createChannel` + `megagroup` | «up to **200,000** members each» [LIM-001] |
| Kanal | `channels.createChannel` + `broadcast` | «**unlimited** number of subscribers» |
| Gigagroup | `channels.convertToGigagroup` (**faqat bir tomonga**) | «can become **much bigger** … (e.g. >200,000)» |

[E2|SRC-130]

**Gigagroup qoidalari:** faqat adminlar yozadi, ishtirokchi chegarasi
olib tashlanadi, **foydalanuvchilarni taklif qilib boʻlmaydi**. [E2|SRC-130]

**Limitlar:** LIM-216, LIM-001 · **Rasmiy manbalar:** SRC-130 · **Bogʻliq:** M05, M06

---

## D. Oʻchirish va saqlash muddatlari

### M39-014 · Akkauntni oʻchirish `[DOC-ONLY]` — FAQ nima deydi
> «Deleting your account **permanently removes** all your messages and
> contacts.» [E2|SRC-004]
> «All groups and channels that you’ve created are **orphaned** and left
> without a creator but **admins retain their rights**.» [E2|SRC-004]
> «This action must be **confirmed via your Telegram account** and
> **cannot be undone**.» [E2|SRC-004]

**Eng amaliy tafsilot:** «Note that you’ll receive the code **via
Telegram, not SMS**.» [E2|SRC-004]

> Ya’ni oʻchirishni tasdiqlash kodi **ilovaning oʻziga** keladi —
> akkauntga kira olmayotgan odam uchun bu **muhim cheklov**.

Maxfiylik siyosati ham shuni aytadi: «barcha xabar, media, kontaktlar va
boshqa maʼlumotlar oʻchirib tashlanadi», «keyin bu amalni bekor qilish
imkonsiz». [E2|SRC-006]

**Rasmiy manbalar:** SRC-004, SRC-006 · **Bogʻliq:** M01, M24

---

### M39-015 · Oʻchirishdan keyin **nima qoladi**
> «your contacts will still be able to chat in the groups that you have
> created, and they will still have **their copy of the messages** you
> sent them.» [E2|SRC-004]
> «If you sign up again, you will appear as a **new user** and will not
> get your history, contacts or groups back.» [E2|SRC-004]
> «People, who have your **phone number** in their contacts, **will be
> notified**.» [E2|SRC-004]

Maxfiylik siyosati buni mexanika bilan tushuntiradi: bulut chatidan
oʻchirgan xabaringizning **nusxasi** suhbatdoshning tarixida **u
oʻchirmaguncha** qoladi (10.2). [E2|SRC-006]

> **Xulosa:** «hammasi oʻchadi» — **yarim haqiqat**. Oʻchadigan narsa —
> **sizning** nusxangiz; **boshqalardagi** nusxalar qoladi.

**Rasmiy manbalar:** SRC-004, SRC-006 · **Bogʻliq:** M03

---

### M39-016 · Avtomatik oʻchirish — **18 oy** (standart)
> «If you stop using Telegram and don’t come online for at least
> **18 months**, your account will be deleted along with all messages,
> media, contacts and every other piece of data.» [E2|SRC-004]

Maxfiylik siyosati 10.4: «kamida **18 oy**» va muddatni
**Sozlamalarda oʻzgartirish mumkin**; **boshqa variantlar roʻyxati
sahifada berilmagan** [LIM-212]. [E2|SRC-006]

**Limitlar:** LIM-212 · **Rasmiy manbalar:** SRC-004, SRC-006 · **Bogʻliq:** M01, M02

---

### M39-017 · **12 oy** — bu boshqa narsa
Maxfiylik siyosati 5.2: suiisteʼmolga qarshi **metamaʼlumot** (IP manzil,
qurilmalar, username oʻzgarishlari tarixi) «maksimal **12 oy**»
saqlanishi mumkin [LIM-213]. [E2|SRC-006]

> **Aralashtirmang:** **18 oy** — akkauntning **faolsizlik** muddati;
> **12 oy** — **metamaʼlumotning** saqlash muddati. Ikkisi boshqa-boshqa
> mexanizm (LIM-212 ↔ LIM-213).

**Limitlar:** LIM-213 · **Rasmiy manbalar:** SRC-006 · **Bogʻliq:** M02, M45

---

### M39-018 · Xabar oʻchirish oynalari →**M03** (stub)
Maxfiylik siyosati 10.2 toʻrt holatni ajratadi: bulut chatlarida hamma
uchun oʻchirish **48 soat** ichida [LIM-175]; **bir-bir** chatlarda
**5.5-versiyadan** beri **chegara yoʻq**; supergruppa/kanalda oʻchirilgan
va tahrirlangan xabarlarning asli **admin jurnalida 48 soat** turadi
[LIM-176]; maxfiy chatda oʻchirish **boshqa qurilmaga buyruq yuboradi**. [E2|SRC-006]

> Toʻliq tushuntirish — **M03-003** da (u yerda uch xil «48 soat»
> aralashtirilgani VR-058 da tuzatilgan). Bu yerda **takrorlanmaydi**.

**Limitlar:** LIM-175, LIM-176 · **Bogʻliq:** M03

---

## E. Maʼlumot joylashuvi, huquqlar va hudud

### M39-019 · **Oʻzbekistondan roʻyxatdan oʻtganlarning maʼlumoti qayerda**
Maxfiylik siyosati 4.1: Oʻzbekistondan roʻyxatdan oʻtgan foydalanuvchilar
maʼlumoti **Niderlandiyadagi** data-markazlarda saqlanadi; markazlar
ichidagi serverlar va tarmoqlar **Telegramga tegishli**. [E2|SRC-006]

Shifrlash kalitlari esa «**turli yurisdiksiya hududlaridagi** bir nechta
boshqa data-markazda» saqlanadi (3.3.1). [E2|SRC-006]

> Bu — oʻzbek oʻquvchisi uchun modulning **eng amaliy** fakti:
> maʼlumot **mamlakat ichida emas**, va kalitlar **boshqa
> yurisdiksiyalarda** taqsimlangan.

**Rasmiy manbalar:** SRC-006 · **Bogʻliq:** M41, M45

---

### M39-020 · Huquqlar: nusxa olish va **koʻchirish**
Maxfiylik siyosati 9.1 (1-band): saqlanayotgan **barcha shaxsiy
maʼlumotlarning nusxasini soʻrash** va uni **boshqa nazoratchiga
oʻtkazish** huquqi. Amalda bu huquq **12-banddagi Desktop eksporti**
orqali bajariladi (M39-001). [E2|SRC-006]

Boshqa huquqlar 12-banddagi kontaktlar orqali amalga oshiriladi (9.2);
sahifa milliy maʼlumot himoyasi organlarini **nomlamaydi**. [E2|SRC-006]

**Rasmiy manbalar:** SRC-006

---

### M39-021 · EU DSA sahifasi — **† seed tasdiqlandi**
`telegram.org/tos/eu-dsa` **haqiqiy sahifa** (soft-404 emas, 8 415 belgi,
toʻliq oʻqildi): «User guidance for the EU Digital Services Act». [E2|SRC-131]

| Nima | Qiymat |
|---|---|
| EU vakili | **EDSR** — «Telegram’s representative pursuant to **Article 13**», Bryussel manzili, elektron pochta va telefon bilan; soʻrovlar **ingliz va fransuz** tilida |
| Foydalanuvchi uchun yagona nuqta | **`@EURegulation`** boti — «accepts communications from users as a **single point of contact**» |
| Noqonuniy kontent haqida xabar | `telegram.org/dsa-report`; «We may have to **dismiss your report**» (maʼlumot yetarli boʻlmasa) |
| Tavsiya algoritmlari | «Telegram does **not** use content recommendation algorithms to amplify trending content» |
| Hajm | «As of **August 2026** … **significantly fewer than 45 million** average monthly active recipients» [LIM-218] |

[E2|SRC-131]

**Shikoyat ustidan apellyatsiya:** rasmiy tartib **tasvirlanmagan**;
sahifa faqat «If we made a mistake, we will **lift or update** your
restriction» deydi. **Shaffoflik hisobotlari** bu sahifada
**eslatilmagan**. [E2|SRC-131]

**Limitlar:** LIM-218 · **Rasmiy manbalar:** SRC-131 · **Bogʻliq:** M30, M38, M24

---

### M39-022 · **Til va hudud qatlami** — bu modulning metodologik topilmasi
| Qatlam | GDPR/DSA bormi? |
|---|---|
| **FAQ** (ingliz) | **GDPR bor** — alohida sarlavha: «What about GDPR?» va sana: «came into force in Europe on **May 25, 2018**» [E2|SRC-004] |
| **Maxfiylik siyosati** (oʻzbek) | **GDPR ham, DSA ham, DPO ham, EU vakili ham YOʻQ** — faqat «amaldagi qonunchilik» va «milliy organlar» [E2|SRC-006] |
| **Xizmat shartlari** (oʻzbek) | DSA, EU vakili, shaffoflik hisoboti — **eslatilmagan** [E2|SRC-017] |
| **EU DSA sahifasi** | **toʻliq** mavjud va oʻzini **`/tos/eu`** ning qismi deb ataydi [E2|SRC-131] |

> **Saboq:** ilgari qatlamlar **FAQ ↔ API ↔ sxema** boʻyicha boʻlingan
> edi. Bu yerda ular **til va hudud** boʻyicha ham boʻlinadi: bir xil
> savolga **oʻzbekcha** sahifa va **inglizcha** sahifa **boshqa-boshqa**
> javob beradi. Shuning uchun «Telegram hujjatida bu yoʻq» degan
> xulosaga **qaysi til va qaysi hudud** sahifasi ekanini **qoʻshish
> kerak** (VR-066).

**Rasmiy manbalar:** SRC-004, SRC-006, SRC-017, SRC-131

---

### M39-023 · Maxfiylik siyosatini **ingliz tilida oʻqib boʻlmadi**
`telegram.org/privacy` **oʻzbekcha** qaytdi (41 357 belgi). Sahifaning
oʻzi «English» havolasini koʻrsatadi, lekin
`telegram.org/privacy?setln=en` **bayt-bayt bir xil** oʻzbekcha matnni
qaytardi. [E2|SRC-006]

> **Oqibati (H15):** bu modulda Maxfiylik siyosatidan olingan **barcha
> iqtiboslar oʻzbekcha**; **inglizcha rasmiy matn tekshirilmagan**.
> Agar ikki til orasida farq boʻlsa, bu **hozircha aniqlanmagan**
> (M39-026, 5-band). [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-006

---

## F. `tdata`, qurilma va raqam almashtirish

### M39-024 · `tdata` — FAQ da **umuman yoʻq**, qoida esa qat’iy
**Qidirilgan atama:** `tdata` — FAQ ning **99,95 %** verbatim matnida
**topilmadi**; `local` soʻzi faqat «local IT regulations» kabi
**boshqa** maʼnolarda uchraydi. [E2|SRC-004]

> **Loyiha qoidasi (H1):** `tdata` papkasi **hech qachon** ochilmaydi,
> roʻyxatlanmaydi, nusxalanmaydi, arxivlanmaydi va skrinshot
> qilinmaydi — unda **jonli seans kalitlari** turadi. Texnik
> tushuntirish **M19** da.

> **Amaliy natija:** «Telegramni koʻchirish uchun `tdata` ni nusxalang»
> degan maslahat bu loyihada **berilmaydi**. Qurilma almashtirishning
> hujjatlangan yoʻli — **oddiy kirish** (M39-025).

**Rasmiy manbalar:** SRC-004 · **Bogʻliq:** M19, M45

---

### M39-025 · Qurilma va raqam almashtirish — **nima qoladi**
| Amal | FAQ nima deydi |
|---|---|
| Raqamni almashtirish | «keep **everything**, including all your contacts, messages, and media from the Telegram cloud, as well as **all your Secret Chats on all devices**» [E2|SRC-004] |
| Ogohlantirish | «make sure you have **access to your connected phone number** – otherwise you risk **losing access** to your account» [E2|SRC-004] |
| Yangi qurilmaga kirish | «Just use the **same phone number** to log in on all devices» [E2|SRC-004] |
| Chiqib ketish (log out) | «you will keep all your **cloud messages**. However, you will **lose all your Secret Chats**» [E2|SRC-004] |

> **Diqqat:** raqam almashtirishda Maxfiy chatlar **qoladi**, chiqib
> ketishda esa **yoʻqoladi**. Ikkisi bir xil koʻringani bilan
> **natijasi teskari**.

**Rasmiy manbalar:** SRC-004 · **Bogʻliq:** M01, M02

---

## G. Qarzlar va hisobot

### M39-026 · `NOT VERIFIED` roʻyxati (6 band)
| № | Nima aniqlanmadi | Qidirilgan atamalar | Qaysi qatlamda yoʻq |
|---|---|---|---|
| 1 | Takeout **kutish muddati** (`TAKEOUT_INIT_DELAY`) | takeout init delay · wait · retry | **API** (sahifada umuman yoʻq) |
| 2 | Import **formati** va **qaysi ilovalar** | format · WhatsApp · app name | **API** («foreign chat apps» dan boshqa hech narsa) |
| 3 | Migratsiyada **nima yoʻqoladi** | lost · kept · members · admins · invite link | **API** (sahifa jim) |
| 4 | Egalikni oʻtkazish **xato kodlari** va qoʻshimcha shartlari | error · recent login · account age | **API** |
| 5 | Maxfiylik siyosatining **inglizcha** matni | `?setln=en` **ishlamadi** | **til qatlami** |
| 6 | DSA shikoyati boʻyicha **apellyatsiya tartibi** | appeal · redress · complaint | **EU sahifasi** (faqat «we will lift or update») |

---

### M39-027 · Qaysi savolga qaysi qatlam javob berdi
| Savol | FAQ | Maxfiylik siyosati | API | EU sahifasi |
|---|---|---|---|---|
| Maʼlumotni qanday eksport qilaman? | **yoʻq** | **menyu yoʻli** | mexanika | — |
| Eksport nimani qamraydi? | — | umumiy | **bayroqlar** | — |
| Import qanday ishlaydi? | **yoʻq** | — | **oqim** | — |
| Guruh supergruppaga qanday oʻtadi? | **yoʻq** | — | **metod va trigger** | — |
| Akkaunt oʻchsa nima boʻladi? | **toʻliq** | mexanika | — | — |
| Maʼlumotim qayerda saqlanadi? | — | **Niderlandiya** | — | — |
| Faolsizlik muddati? | **18 oy** | **18 oy** | — | — |
| EU da kimga murojaat qilaman? | — | **yoʻq** | — | **EDSR, @EURegulation** |
| `tdata` nima? | **yoʻq** | **yoʻq** | — | — |

> **Saboq:** bu modulda **bitta ham savolga toʻrt qatlamning hammasi**
> javob bermadi. Eng koʻp javobni **huquqiy** qatlam berdi — oldingi
> modullarda esa u deyarli ishlatilmagan edi.
